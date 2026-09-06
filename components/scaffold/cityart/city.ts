/* ============================================================
   city.ts — turns a CitySpec into ordered, layered path data.

   THREE ROWS, BACK TO FRONT. A lot is placed by (row, at): `row`
   picks one of three ground depths and `at` is the lot centre's
   offset in SCREEN pixels from the middle of the frame. Everything
   else — world x/y — falls out of the projection, which is why a spec
   reads like a stage direction ("dome at −340 in the middle row")
   rather than like coordinates.

   WHY ROWS AND NOT A SORT. The rows are also the fog units: haze is
   painted between them, and each row carries its own opacity, so the
   back row genuinely sinks. A single depth-sorted list could not do
   that without a per-block opacity attribute on ~200 paths.

   THE HORIZON IS LOW AND THE CITY IS TALL. ROW_S puts the three
   ground lines at screen y 510 / 552 / 583 — the middle one, the
   horizon proper, at 92% of the 600-tall frame. Everything above it
   is building. The copy lives in `.izih-stage`, a sibling ABOVE the
   plate, so there is no ceiling to respect beyond the frame itself:
   masses grow to y = 96, which is 84% of the height.

   THE SKYLINE RULE IS ENFORCED, NOT HOPED FOR.
   `fill` TILES each row left to right — walk the gaps the spec left,
   lay blocks end to end, never leave a third of the frame empty. Its
   height profile is a gaussian centred off-piste (the side the spec's
   own tallest mass sits on, so the skyline, the heat wash and the
   signature all lean the same way) and it is knocked down through the
   middle 500px, so the peak is never in the middle third. The front
   row is tiled with kiosks and sheds only — it must not hide the mid
   row it stands in front of.

   THE CEILING IS ENFORCED TOO. Every lot gets `hmax` = the world
   height at which its BACK-top corner (the highest point a box can
   reach) would touch y = 96. Builders clamp to it, including roof
   ridges, masts, dome finials and crane apexes, so a spec can ask for
   any height and the frame still holds it.

   LIT WINDOWS ARE A SECOND PASS. buildCity draws every lot, measures
   the top of each, then RE-DRAWS the three tallest with `lit` on, so
   one pane in nine burns accent. Re-drawing is free because every lot
   owns its own PRNG (seeded from the city seed and the lot index),
   which is also what keeps SSR byte-identical to CSR.
   ============================================================ */

import {
  ART,
  ISO,
  type Piece,
  type Pt,
  type SlabOpts,
  arch,
  box,
  crane,
  cylinder,
  disc,
  dome,
  fold,
  gable,
  gate,
  groundGrid,
  groundPy,
  ln,
  louvres,
  merge,
  mk,
  p3,
  padRing,
  paneGrid,
  poly,
  portico,
  pylon,
  quad,
  ring,
  road,
  sawtooth,
  signboard,
  slab,
  solar,
  tank,
  chimney,
  tree,
  turbine,
  wall,
} from "./iso";

/* ---------- seeded PRNG: SSR must equal CSR ---------- */

function hash32(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}
function mulberry32(a: number): () => number {
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- geometry of the stage ---------- */

/** World (x + y) of each row's ground line → screen y 510 / 552 / 583.
    The middle row IS the horizon: 552 of 600 = 92%. */
const ROW_S = [56, 152, 224];
const CEIL_SAFE = ART.CEIL;
/** Screen y of the horizon — where the heat wash is centred. */
export const HORIZON = Math.round(ISO.OY + ROW_S[1] * ISO.KY);

function anchor(row: number, at: number, w: number, d: number) {
  const s = ROW_S[row];
  const u = at / ISO.KX;
  return { x: (s + u) / 2 - w / 2, y: (s - u) / 2 - d / 2 };
}

/** Step `i` of `n` items laid along the street (screen-horizontal). */
function along(cx: number, cy: number, i: number, n: number, gap: number) {
  const u = ((i - (n - 1) / 2) * gap) / (2 * ISO.KX);
  return { x: cx + u, y: cy - u };
}

/* ---------- lots ---------- */

export type BlockType =
  | "slab" | "tower" | "low" | "wall" | "road" | "trees" | "crane" | "oval"
  | "porticoHQ" | "vaults" | "shops" | "signblock" | "datacentre" | "dish"
  | "domeHall" | "clinic" | "atrium" | "parking" | "floorplate" | "mast"
  | "hospital" | "canopy" | "tanks" | "chimneys" | "shed" | "gantry" | "gate"
  | "transformer" | "flag" | "clockTower" | "library" | "hostels" | "board"
  | "floodlights" | "pylons" | "turbines" | "cooling" | "substation" | "solar"
  | "arch";

export interface Lot {
  t: BlockType;
  row: 0 | 1 | 2;
  /** lot centre, in screen px from the middle of the 1500-wide frame */
  at: number;
  w?: number;
  d?: number;
  h?: number;
  /** count — columns, teeth, tanks, pylons, benches… */
  n?: number;
  r?: number;
}

export interface CitySpec {
  lots: Lot[];
  /** back-row filler density */
  fill?: "city" | "sparse" | "none";
  cranes?: number;
}

interface Dims { w: number; d: number; h: number; n: number; r: number }
interface Ctx extends Dims {
  x: number; y: number; cx: number; cy: number;
  /** ceiling budget for a volume drawn from the BACK CORNER (x, y) */
  hmax: number;
  /** ceiling budget for a volume drawn from the CENTRE (cx, cy) — a
      stack, silo, pylon or mast stands half a footprint further
      forward than a box's far corner, which is worth 20–30px of extra
      height it would otherwise throw away */
  hmc: number;
  rnd: () => number;
  /** second pass: this lot is one of the three tallest, light it */
  lit?: boolean;
}

/** slab() with this lot's lit flag folded in. Every window-bearing
    builder goes through it so the second pass needs no other change. */
function sl(
  c: Ctx,
  x: number, y: number, z: number,
  w: number, d: number, h: number,
  o: SlabOpts = {},
): Piece {
  return slab(x, y, z, w, d, h, c.lit ? { ...o, lit: c.rnd } : o);
}

const D0: Dims = { w: 70, d: 62, h: 96, n: 3, r: 20 };
const DEF: Record<BlockType, Partial<Dims>> = {
  slab: { w: 72, d: 62, h: 210 },
  tower: { w: 50, d: 46, h: 320 },
  low: { w: 88, d: 70, h: 40 },
  wall: { w: 6, d: 170, h: 15 },
  road: { w: 620, d: 34 },
  trees: { n: 5, r: 11, w: 300 },
  crane: { h: 140, w: 96 },
  oval: { r: 62 },
  porticoHQ: { w: 128, d: 84, h: 74 },
  vaults: { n: 4, w: 26, d: 26, h: 26 },
  shops: { n: 5, w: 30, d: 34, h: 24 },
  signblock: { w: 78, d: 58, h: 36 },
  datacentre: { w: 152, d: 66, h: 34, n: 5 },
  dish: { r: 20, h: 26 },
  domeHall: { w: 138, d: 88, h: 56, r: 36 },
  clinic: { w: 62, d: 54, h: 46 },
  atrium: { r: 30, h: 68 },
  parking: { w: 112, d: 72, h: 46, n: 3 },
  floorplate: { w: 186, d: 94, h: 92 },
  mast: { h: 116, r: 9 },
  hospital: { w: 152, d: 88, h: 82 },
  canopy: { w: 58, d: 36, h: 18 },
  tanks: { n: 3, r: 15, h: 42 },
  chimneys: { n: 2, r: 8, h: 126 },
  shed: { w: 134, d: 96, h: 38, n: 4 },
  gantry: { w: 140, h: 66 },
  gate: { d: 56 },
  transformer: { w: 74, d: 58, h: 62 },
  flag: { h: 92 },
  clockTower: { w: 40, d: 40, h: 116 },
  library: { w: 98, d: 66, h: 44 },
  hostels: { n: 3, w: 42, d: 46, h: 32 },
  floodlights: { n: 2, h: 74 },
  pylons: { n: 4, h: 106, w: 420 },
  turbines: { n: 3, h: 104, w: 260 },
  cooling: { n: 2, r: 28, h: 70 },
  substation: { w: 100, d: 66, h: 30 },
  solar: { w: 168, d: 96, n: 3, r: 5 },
  board: { w: 48, d: 12, h: 24 },
  arch: { w: 96, d: 16, h: 58 },
};

/** Half the on-screen width of a w x d footprint. */
function screenHalf(w: number, d: number) {
  return ((w + d) * ISO.KX) / 2;
}

/* ---------- one camera-facing exception: the parabolic dish ---------- */
function dishFace(c: Pt, rx: number, ry: number, rot: number, n = 18): string {
  const pts: Pt[] = [];
  const co = Math.cos(rot);
  const si = Math.sin(rot);
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const a = Math.cos(t) * rx;
    const b = Math.sin(t) * ry;
    pts.push([
      Math.round((c[0] + a * co - b * si) * 10) / 10,
      Math.round((c[1] + a * si + b * co) * 10) / 10,
    ]);
  }
  return poly(pts, true);
}

/* ============================================================
   BLOCK BUILDERS
   ============================================================ */

const BUILD: Record<BlockType, (c: Ctx) => Piece> = {
  slab: (c) => sl(c, c.x, c.y, 0, c.w, c.d, Math.min(c.h, c.hmax), { floorH: 13 }),

  tower: (c) => {
    const H = Math.min(c.h, c.hmax - 22);
    const p = sl(c, c.x, c.y, 0, c.w, c.d, H, { floorH: 11 });
    const mh = Math.min(22, c.hmax - H);
    p.e.push(...cylinder(c.cx, c.cy, H, 1.8, 0.9, mh, 6, { base: false, top: false }).e);
    p.w.push(ln(p3(c.cx - 5, c.cy, H + mh * 0.4), p3(c.cx + 5, c.cy, H + mh * 0.4)));
    return p;
  },

  low: (c) =>
    sl(c, c.x, c.y, 0, c.w, c.d, Math.min(c.h, c.hmax), { floorH: 16, cols: 4 }),

  wall: (c) => wall(c.x, c.y, 0, c.d, c.h),

  road: (c) => {
    /* c.w is the road's SCREEN length. Stepping (+u, −u) moves (x − y)
       by 2u, so the span from −u to +u is 4u·KX on screen — hence /4,
       not /2. */
    const u = c.w / (4 * ISO.KX);
    return road(c.cx - u, c.cy + u, c.cx + u, c.cy - u, c.d);
  },

  trees: (c) => {
    const ps: Piece[] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, c.w / Math.max(1, c.n - 1));
      const j = (c.rnd() - 0.5) * 14;
      ps.push(tree(a.x + j, a.y + j * 0.6, 0, c.r * (0.78 + c.rnd() * 0.5)));
    }
    return fold(...ps);
  },

  crane: (c) => crane(c.cx, c.cy, 0, Math.min(c.h, c.hmc / 1.2), c.w),

  oval: (c) => {
    const p = mk();
    const o = poly(ring(c.cx, c.cy, 0, c.r, 26), true);
    p.e.push(o);
    p.g.push(o);
    p.w.push(poly(ring(c.cx, c.cy, 0, c.r * 0.62, 22), true));
    p.w.push(ln(p3(c.cx - c.r * 0.7, c.cy + c.r * 0.7, 0), p3(c.cx + c.r * 0.7, c.cy - c.r * 0.7, 0)));
    return p;
  },

  /* Banking HQ: a hall with a six-column porch and a stair flight. */
  porticoHQ: (c) => {
    const H = Math.min(c.h, c.hmax * 0.7);
    const hd = c.d * 0.6;
    const p = sl(c, c.x, c.y, 0, c.w, hd, H, { floorH: 15, cols: 5 });
    merge(p, portico(c.x + c.w * 0.07, c.y + hd, 0, c.w * 0.86, c.d - hd, H * 0.84, 6));
    for (let s = 0; s < 3; s++) {
      p.e.push(
        ...box(c.x + c.w * 0.12 - s * 4, c.y + c.d + s * 4, 0, c.w * 0.76 + s * 8, 6, 6 - s * 1.6, {
          top: false,
        }).e,
      );
    }
    return p;
  },

  /* Vault kiosks: cubes with a wheel on the camera-facing wall. */
  vaults: (c) => {
    const ps: Piece[] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, screenHalf(c.w, c.d) * 2.5);
      const b = box(a.x - c.w / 2, a.y - c.d / 2, 0, c.w, c.d, c.h);
      const face = p3(a.x, a.y + c.d / 2, c.h * 0.52);
      b.w.push(disc(face, c.w * 0.24, 12));
      b.w.push(disc(face, c.w * 0.1, 8));
      ps.push(b);
    }
    return fold(...ps);
  },

  /* Market street: gabled shopfronts with a fascia band and awnings. */
  shops: (c) => {
    const ps: Piece[] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, screenHalf(c.w, c.d) * 2.2);
      const h = c.h * (0.84 + c.rnd() * 0.4);
      const g = gable(a.x - c.w / 2, a.y - c.d / 2, 0, c.w, c.d, h, c.h * 0.4);
      g.w.push(ln(p3(a.x - c.w / 2, a.y + c.d / 2, h * 0.68), p3(a.x + c.w / 2, a.y + c.d / 2, h * 0.68)));
      g.w.push(ln(p3(a.x - c.w / 2, a.y + c.d / 2, h * 0.44), p3(a.x + c.w / 2, a.y + c.d / 2, h * 0.44)));
      ps.push(g);
    }
    return fold(...ps);
  },

  /* Branch office with its name board out front. */
  signblock: (c) => {
    const H = Math.min(c.h, c.hmax);
    const p = sl(c, c.x, c.y, 0, c.w, c.d, H, { floorH: 15, cols: 4 });
    merge(p, signboard(c.x + c.w * 0.46, c.y + c.d + 13, 0, 42, 21));
    return p;
  },

  datacentre: (c) => {
    const H = Math.min(c.h, c.hmax);
    const p = louvres(c.x, c.y, 0, c.w, c.d, H, 4);
    for (let i = 0; i < c.n; i++) {
      const xx = c.x + (c.w * (i + 0.5)) / c.n - 9;
      p.e.push(...box(xx, c.y + c.d * 0.3, H, 18, 16, 9).e);
    }
    return p;
  },

  dish: (c) => {
    const p = cylinder(c.cx, c.cy, 0, c.r * 0.3, c.r * 0.22, Math.min(c.h, c.hmc - c.r * 1.6), 10);
    const top = p3(c.cx, c.cy, c.h);
    const ctr: Pt = [top[0], top[1] - c.r * 0.75];
    p.e.push(dishFace(ctr, c.r, c.r * 0.68, -0.34));
    p.w.push(dishFace(ctr, c.r * 0.6, c.r * 0.41, -0.34));
    p.e.push(ln(top, ctr));
    p.e.push(ln(ctr, [ctr[0] + c.r * 0.62, ctr[1] - c.r * 0.5]));
    p.w.push(disc([ctr[0] + c.r * 0.62, ctr[1] - c.r * 0.5], 2.6, 8));
    return p;
  },

  /* Secretariat / insurance HQ: colonnade, drum, dome, two wings. */
  domeHall: (c) => {
    const H = Math.min(c.h, c.hmax - c.r * 2.1 - 24);
    const hd = c.d * 0.56;
    const p = sl(c, c.x, c.y, 0, c.w, hd, H, { floorH: 17, cols: 5 });
    const drumR = c.r * 0.82;
    merge(p, cylinder(c.x + c.w / 2, c.y + hd / 2, H, drumR, drumR, 20, 20, { base: false }));
    for (let i = 0; i < 8; i++) {
      const t = (i / 8) * Math.PI * 2 - Math.PI / 4;
      const dx = c.x + c.w / 2 + drumR * Math.cos(t);
      const dy = c.y + hd / 2 + drumR * Math.sin(t);
      p.w.push(ln(p3(dx, dy, H), p3(dx, dy, H + 20)));
    }
    merge(p, dome(c.x + c.w / 2, c.y + hd / 2, H + 20, c.r));
    p.e.push(
      ln(p3(c.x + c.w / 2, c.y + hd / 2, H + 20 + c.r), p3(c.x + c.w / 2, c.y + hd / 2, H + 20 + c.r + 15)),
    );
    /* The colonnade runs the FULL width of the hall front and nearly its
       full height. Anything shorter disappears behind the hall wall and
       the building stops reading as civic. */
    merge(p, portico(c.x + c.w * 0.06, c.y + hd, 0, c.w * 0.88, c.d - hd, H * 0.82, 6));
    for (const s of [-1, 1]) {
      const wx = c.x + (s < 0 ? -c.w * 0.32 : c.w);
      merge(p, sl(c, wx, c.y + hd * 0.1, 0, c.w * 0.32, hd * 0.8, H * 0.5, { floorH: 15, cols: 3 }));
    }
    return p;
  },

  clinic: (c) => {
    const H = Math.min(c.h, c.hmax - 22);
    const p = sl(c, c.x, c.y, 0, c.w, c.d, H, { floorH: 12, cols: 3 });
    const cw = 5;
    const cxm = c.x + c.w / 2;
    const cym = c.y + c.d / 2;
    p.e.push(...box(cxm - cw / 2, cym - cw / 2, H, cw, cw, 20).e);
    p.e.push(...box(cxm - cw * 1.9, cym - cw / 2, H + 7, cw * 3.8, cw, 5.5).e);
    return p;
  },

  atrium: (c) => {
    const H = Math.min(c.h, c.hmc - c.r * 0.8);
    const p = cylinder(c.cx, c.cy, 0, c.r, c.r, H, 22);
    for (let f = 1; f <= 4; f++) {
      p.w.push(poly(ring(c.cx, c.cy, (H * f) / 5, c.r * 0.97, 22), true));
    }
    for (let i = 0; i < 10; i++) {
      const t = (i / 10) * Math.PI * 2 - Math.PI / 4;
      const a = p3(c.cx + c.r * Math.cos(t), c.cy + c.r * Math.sin(t), 0);
      const b = p3(c.cx + c.r * Math.cos(t), c.cy + c.r * Math.sin(t), H);
      (i <= 5 ? p.w : p.h).push(ln(a, b));
    }
    const apex = p3(c.cx, c.cy, H + c.r * 0.7);
    const rp = ring(c.cx, c.cy, H, c.r, 22);
    p.e.push(ln(rp[0], apex), ln(rp[11], apex), ln(rp[5], apex), ln(rp[17], apex));
    return p;
  },

  /* Open parking deck: no cladding, just slabs, posts and a ramp. */
  parking: (c) => {
    const H = Math.min(c.h, c.hmax);
    const p = box(c.x, c.y, 0, c.w, c.d, H, { top: false });
    for (let f = 1; f <= c.n; f++) {
      const zf = (H * f) / c.n;
      p.e.push(poly([p3(c.x + c.w, c.y, zf), p3(c.x + c.w, c.y + c.d, zf), p3(c.x, c.y + c.d, zf)]));
      p.h.push(poly([p3(c.x + c.w, c.y, zf), p3(c.x, c.y, zf), p3(c.x, c.y + c.d, zf)]));
      for (let k = 1; k < 4; k++) {
        const xx = c.x + (c.w * k) / 4;
        p.w.push(ln(p3(xx, c.y + c.d, zf), p3(xx, c.y + c.d, zf - H / c.n)));
      }
    }
    p.w.push(ln(p3(c.x + c.w * 0.15, c.y + c.d, 0), p3(c.x + c.w * 0.62, c.y + c.d, H / c.n)));
    p.w.push(ln(p3(c.x + c.w * 0.15, c.y + c.d, H / c.n), p3(c.x + c.w * 0.62, c.y + c.d, (2 * H) / c.n)));
    return p;
  },

  /* The BPO / ward picture: the floors are the subject, not the skin. */
  floorplate: (c) => {
    const H = Math.min(c.h, c.hmax - 8);
    const p = sl(c, c.x, c.y, 0, c.w, c.d, H, { win: false, desks: true, floorH: H / 6 });
    p.e.push(...box(c.x - 3, c.y - 3, H, c.w + 6, c.d + 6, 5).e);
    return p;
  },

  mast: (c) => {
    const H = Math.min(c.h, c.hmc - 10);
    const p = pylon(c.cx, c.cy, 0, H, { b: c.r, t: c.r * 0.4, levels: 6, arms: 0 });
    for (let i = 0; i < 3; i++) {
      const z = H * (0.5 + i * 0.16);
      const s = i % 2 ? 1 : -1;
      const m = p3(c.cx, c.cy + s * c.r, z);
      p.e.push(dishFace([m[0] + s * 8, m[1] - 3], 8.5, 5.6, s * -0.4, 12));
      p.e.push(ln(m, [m[0] + s * 8, m[1] - 3]));
    }
    return p;
  },

  /* Hospital: gate board, compound wall, ward floors, helipad, canopy. */
  hospital: (c) => {
    const H = Math.min(c.h, c.hmax - 10);
    const p = sl(c, c.x, c.y, 0, c.w, c.d, H, { win: false, desks: true, floorH: H / 4 });
    p.e.push(...box(c.x - 3, c.y - 3, H, c.w + 6, c.d + 6, 4).e);
    const pr = padRing(c.x + c.w * 0.72, c.y + c.d * 0.42, H + 4, Math.min(22, c.w * 0.16));
    p.e.push(...pr.e);
    p.w.push(...pr.w);
    /* ambulance bay canopy on four posts */
    const bx = c.x + c.w * 0.1;
    const by = c.y + c.d + 6;
    merge(p, gable(bx, by, 0, c.w * 0.34, 26, 17, 7));
    p.e.push(...box(c.x + c.w * 0.52, by + 4, 0, 22, 12, 9).e);
    return p;
  },

  canopy: (c) => gable(c.x, c.y, 0, c.w, c.d, c.h, c.h * 0.5),

  board: (c) => signboard(c.cx, c.cy - c.w / 2, 0, c.w, c.h),

  tanks: (c) => {
    const ps: Piece[] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, c.r * 3.1);
      ps.push(tank(a.x, a.y, 0, c.r, Math.min(c.h, c.hmc - c.r)));
    }
    const b = mk();
    const o = poly(ring(c.cx, c.cy, 0, c.r * (1.1 + c.n * 0.75), 24), true);
    b.w.push(o);
    return fold(...ps, b);
  },

  chimneys: (c) => {
    const ps: Piece[] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, c.r * 5.4);
      ps.push(chimney(a.x, a.y, 0, c.r, Math.min(c.h * (i ? 0.78 : 1), c.hmc - c.r)));
    }
    return fold(...ps);
  },

  shed: (c) =>
    sawtooth(c.x, c.y, 0, c.w, c.d, Math.min(c.h, c.hmax - 20), c.n, 16),

  /* Two lattice legs carrying a box girder — a gantry, not a bridge. */
  gantry: (c) => {
    const H = Math.min(c.h, c.hmc - 16);
    const u = c.w / (4 * ISO.KX);
    const ax = c.cx - u;
    const ay = c.cy + u;
    const bx = c.cx + u;
    const by = c.cy - u;
    const p = fold(
      pylon(ax, ay, 0, H, { b: 10, t: 8, levels: 4, arms: 0 }),
      pylon(bx, by, 0, H, { b: 10, t: 8, levels: 4, arms: 0 }),
    );
    /* Box girder: four rails between the leg tops plus cross ties. A
       box() cannot do this — the span runs diagonally across the ground
       plane, not along an axis. */
    for (const dy of [-8, 8]) {
      for (const dz of [0, 11]) {
        p.e.push(ln(p3(ax, ay + dy, H + dz), p3(bx, by + dy, H + dz)));
      }
    }
    const ties = 7;
    for (let i = 0; i <= ties; i++) {
      const t = i / ties;
      const tx = ax + (bx - ax) * t;
      const ty = ay + (by - ay) * t;
      p.w.push(ln(p3(tx, ty - 8, H), p3(tx, ty + 8, H + 11)));
    }
    /* the trolley, parked off-centre */
    merge(p, box(c.cx + u * 0.3 - 7, c.cy - u * 0.3 - 6, H - 15, 14, 12, 15));
    return p;
  },

  arch: (c) => {
    const p = arch(c.x, c.y, 0, c.w, Math.min(c.h, c.hmax - c.w * 0.6), c.d);
    p.e.push(...wall(c.x, c.y - 44, 0, 44, 15).e);
    p.e.push(...wall(c.x, c.y + c.w, 0, 44, 15).e);
    return p;
  },

  gate: (c) => {
    const p = gate(c.x, c.y, 0, c.d);
    p.e.push(...wall(c.x, c.y - 34, 0, 34, 13).e);
    p.e.push(...wall(c.x, c.y + c.d, 0, 34, 13).e);
    return p;
  },

  /* Transformer yard: three tanks of steel, a takeoff gantry, bushings. */
  transformer: (c) => {
    const p = mk();
    for (let i = 0; i < 3; i++) {
      const a = along(c.cx, c.cy, i, 3, 44);
      merge(p, box(a.x - 12, a.y - 12, 0, 24, 24, 26));
      for (let k = 0; k < 3; k++) {
        p.w.push(ln(p3(a.x - 7 + k * 7, a.y + 12, 26), p3(a.x - 7 + k * 7, a.y + 12, 40)));
      }
    }
    const py = pylon(c.cx, c.cy - c.d * 0.42, 0, Math.min(c.h, c.hmc - 12), {
      b: 8, t: 4, levels: 4, arms: 2, armLen: 22,
    });
    return fold(p, py);
  },

  flag: (c) => {
    const H = Math.min(c.h, c.hmc - 24);
    const p = cylinder(c.cx, c.cy, 0, 2.4, 1.2, H, 8);
    const t = p3(c.cx, c.cy, H);
    p.e.push(quad(t, [t[0] + 30, t[1] + 4], [t[0] + 30, t[1] + 17], [t[0], t[1] + 20]));
    p.w.push(ln([t[0] + 3, t[1] + 10], [t[0] + 27, t[1] + 11]));
    p.e.push(...box(c.cx - 9, c.cy - 9, 0, 18, 18, 5).e);
    return p;
  },

  clockTower: (c) => {
    const H = Math.min(c.h, c.hmax - c.w * 0.9);
    const p = sl(c, c.x, c.y, 0, c.w, c.d, H, { floorH: 22, cols: 2 });
    const cxm = c.x + c.w / 2;
    const cym = c.y + c.d / 2;
    const face = p3(cxm, c.y + c.d, H * 0.88);
    p.e.push(disc(face, c.w * 0.3, 14));
    p.w.push(ln(face, [face[0], face[1] - c.w * 0.22]));
    p.w.push(ln(face, [face[0] + c.w * 0.16, face[1] + c.w * 0.08]));
    const bel = box(c.x - 4, c.y - 4, H, c.w + 8, c.d + 8, 9);
    p.e.push(...bel.e);
    p.h.push(...bel.h);
    const dm = dome(cxm, cym, H + 9, c.w * 0.56);
    p.e.push(...dm.e);
    p.h.push(...dm.h);
    return p;
  },

  library: (c) => {
    const H = Math.min(c.h, c.hmax - c.h * 0.5);
    const p = gable(c.x, c.y, 0, c.w, c.d, H, c.h * 0.42);
    paneGrid((u, v) => p3(c.x + u, c.y + c.d, v), 0, c.w, 6, 6, H - 4, H, p.w);
    merge(p, portico(c.x + c.w * 0.3, c.y + c.d, 0, c.w * 0.4, 14, H * 0.62, 4));
    return p;
  },

  hostels: (c) => {
    const ps: Piece[] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, screenHalf(c.w, c.d) * 2.4);
      const g = gable(a.x - c.w / 2, a.y - c.d / 2, 0, c.w, c.d, c.h, c.h * 0.55);
      paneGrid((u, v) => p3(a.x - c.w / 2 + u, a.y + c.d / 2, v), 0, c.w, 4, 0, c.h, c.h / 2, g.w);
      ps.push(g);
    }
    return fold(...ps);
  },

  floodlights: (c) => {
    const ps: Piece[] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, c.w || 260);
      const H = Math.min(c.h, c.hmc - 28);
      const p = pylon(a.x, a.y, 0, H, { b: 7, t: 3, levels: 4, arms: 0 });
      const head = box(a.x - 13, a.y - 5, H, 26, 10, 11);
      p.e.push(...head.e);
      for (let k = 1; k < 4; k++) {
        p.w.push(ln(p3(a.x - 13 + (26 * k) / 4, a.y + 5, H), p3(a.x - 13 + (26 * k) / 4, a.y + 5, H + 11)));
      }
      ps.push(p);
    }
    return fold(...ps);
  },

  /* Transmission line: lattice towers with catenary spans between. */
  pylons: (c) => {
    const ps: Piece[] = [];
    const pts: Pt[][] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, c.w / Math.max(1, c.n - 1));
      const H = Math.min(c.h, c.hmc / 1.16);
      ps.push(pylon(a.x, a.y, 0, H, { b: H * 0.115, t: H * 0.038, levels: 5, arms: 2 }));
      pts.push([
        p3(a.x, a.y - H * 0.3, H * 0.72),
        p3(a.x, a.y + H * 0.3, H * 0.72),
        p3(a.x, a.y - H * 0.3, H * 0.85),
        p3(a.x, a.y + H * 0.3, H * 0.85),
      ]);
    }
    const w = mk();
    for (let i = 0; i + 1 < pts.length; i++) {
      for (let k = 0; k < 4; k++) {
        const a = pts[i][k];
        const b = pts[i + 1][k];
        const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 9];
        w.w.push(poly([a, m, b]));
      }
    }
    return fold(...ps, w);
  },

  turbines: (c) => {
    const ps: Piece[] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, c.w / Math.max(1, c.n - 1));
      const H = Math.min(c.h * (i === 1 ? 1 : 0.86), c.hmc / 1.42);
      ps.push(turbine(a.x, a.y, 0, H, H * 0.34));
    }
    return fold(...ps);
  },

  /* Waisted cooling towers: two stacked frusta, flared rim. */
  cooling: (c) => {
    const ps: Piece[] = [];
    for (let i = 0; i < c.n; i++) {
      const a = along(c.cx, c.cy, i, c.n, c.r * 2.9);
      const H = Math.min(c.h, c.hmc - 10);
      const p = cylinder(a.x, a.y, 0, c.r, c.r * 0.62, H * 0.66, 22, { top: false });
      const up = cylinder(a.x, a.y, H * 0.66, c.r * 0.62, c.r * 0.76, H * 0.34, 22, { base: false });
      p.e.push(...up.e);
      for (let k = 1; k < 4; k++) {
        const t = k / 4;
        p.w.push(poly(ring(a.x, a.y, H * 0.66 * t, c.r * (1 - 0.38 * t), 22), true));
      }
      ps.push(p);
    }
    return fold(...ps);
  },

  substation: (c) => {
    const p = mk();
    for (let i = 0; i < 4; i++) {
      const a = along(c.cx, c.cy, i, 4, 42);
      merge(p, box(a.x - 11, a.y - 11, 0, 22, 22, 20));
      for (let k = 0; k < 3; k++) {
        const ix = a.x - 7 + k * 7;
        p.w.push(ln(p3(ix, a.y + 11, 20), p3(ix, a.y + 11, 38)));
        p.w.push(ln(p3(ix - 3, a.y + 11, 30), p3(ix + 3, a.y + 11, 30)));
      }
    }
    const bus = mk();
    for (let k = 0; k < 2; k++) {
      const yy = c.cy - 14 + k * 22;
      bus.e.push(ln(p3(c.cx - c.w / 2, yy + c.w / 2, 44), p3(c.cx + c.w / 2, yy - c.w / 2, 44)));
    }
    return fold(p, bus);
  },

  solar: (c) => {
    const p = solar(c.x, c.y, 0, c.w, c.d, c.n, c.r);
    p.e.push(...box(c.x + c.w + 8, c.y + c.d * 0.4, 0, 16, 12, 14).e);
    return p;
  },
};

/* ============================================================
   FILLER SKYLINE
   Tiled, not sprinkled. The old generator dropped candidate blocks on
   a fixed pitch and threw away anything that clashed, which on a 74px
   pitch with ~100px blocks meant it threw away every other one and
   left whole thirds of the frame bare. This one walks the gaps the
   spec left in a row and lays blocks end to end until the gap is used
   up, so "no empty thirds" is a property of the algorithm rather than
   a thing to check afterwards.
   ============================================================ */

/** Lots whose `w` is a SCREEN span rather than a footprint, plus the
    repeaters, need their real on-screen half-width before the tiler can
    know where the gaps are. */
function lotHalf(l: Lot): number {
  const dd: Dims = { ...D0, ...DEF[l.t] };
  const w = l.w ?? dd.w;
  const d = l.d ?? dd.d;
  const n = l.n ?? dd.n;
  const r = l.r ?? dd.r;
  const unit = screenHalf(w, d);
  switch (l.t) {
    case "road": case "trees": case "pylons": case "turbines": case "floodlights":
      return w / 2 + 30;
    case "crane": return w * ISO.KX + 26;
    case "shops": return (unit * 2.2 * (n - 1)) / 2 + unit;
    case "vaults": return (unit * 2.5 * (n - 1)) / 2 + unit;
    case "hostels": return (unit * 2.4 * (n - 1)) / 2 + unit;
    case "tanks": return (r * 3.1 * (n - 1)) / 2 + r * 1.8;
    case "chimneys": return (r * 5.4 * (n - 1)) / 2 + r * 1.8;
    case "cooling": return (r * 2.9 * (n - 1)) / 2 + r * 1.8;
    case "transformer": case "substation": return 74 + unit * 0.4;
    case "oval": return r * ISO.KX * 1.45;
    case "gantry": return w / 2 + 24;
    case "domeHall": return unit + w * 0.32 * ISO.KX;
    case "hospital": return unit + w * 0.18;
    case "gate": case "arch": return unit + 42;
    case "solar": case "porticoHQ": return unit + 14;
    default: return unit;
  }
}

interface FillCfg {
  row: 0 | 1 | 2;
  wlo: number; whi: number;
  dlo: number; dhi: number;
  /** height at the far edge of the skyline / at its peak */
  hlo: number; hhi: number;
  gap: number;
  skip: number;
}

/* Row 2 is deliberately CAPPED LOW in both modes. It stands ~31px of
   screen in front of row 1 and has nothing to hide behind, so anything
   taller than a kiosk there erases the mid-row bases it is meant to
   frame. */
const FILL: Record<"city" | "sparse", FillCfg[]> = {
  city: [
    { row: 0, wlo: 34, whi: 60, dlo: 30, dhi: 50, hlo: 132, hhi: 306, gap: 7, skip: 0.05 },
    { row: 1, wlo: 44, whi: 74, dlo: 38, dhi: 60, hlo: 112, hhi: 286, gap: 13, skip: 0.12 },
    { row: 2, wlo: 40, whi: 68, dlo: 34, dhi: 54, hlo: 20, hhi: 46, gap: 30, skip: 0.32 },
  ],
  sparse: [
    { row: 0, wlo: 36, whi: 62, dlo: 32, dhi: 52, hlo: 96, hhi: 212, gap: 9, skip: 0.09 },
    { row: 1, wlo: 46, whi: 78, dlo: 40, dhi: 62, hlo: 66, hhi: 156, gap: 17, skip: 0.2 },
    { row: 2, wlo: 42, whi: 70, dlo: 36, dhi: 56, hlo: 18, hhi: 40, gap: 34, skip: 0.4 },
  ],
};

const EDGE = 772;

function fillLots(spec: CitySpec, rnd: () => number, peakSide: number): Lot[] {
  const mode = spec.fill ?? "city";
  if (mode === "none") return [];
  const peak = peakSide * (330 + rnd() * 170);
  const out: Lot[] = [];

  for (const cfg of FILL[mode]) {
    /* the intervals the spec already owns in this row, widened a little
       so a filler never grows out of a portico or a shed */
    const taken = spec.lots
      .filter((l) => l.row === cfg.row)
      .map((l): [number, number] => {
        const half = lotHalf(l) + 20;
        return [l.at - half, l.at + half];
      })
      .sort((a, b) => a[0] - b[0]);

    const free: Array<[number, number]> = [];
    let cur = -EDGE;
    for (const [a, b] of taken) {
      if (a > cur) free.push([cur, Math.min(a, EDGE)]);
      cur = Math.max(cur, b);
    }
    if (cur < EDGE) free.push([cur, EDGE]);

    for (const [a, b] of free) {
      let at = a;
      /* the walk itself terminates; the guard only bounds a pathological
         spec that leaves a 3000px gap */
      for (let guard = 0; guard < 60; guard++) {
        const w = cfg.wlo + rnd() * (cfg.whi - cfg.wlo);
        const d = cfg.dlo + rnd() * (cfg.dhi - cfg.dlo);
        const half = screenHalf(w, d);
        if (at + half * 2 > b) break;
        const c = at + half;
        at += half * 2 + cfg.gap;
        if (rnd() < cfg.skip) continue;
        const g = Math.exp(-Math.pow((c - peak) / 380, 2));
        /* the middle third stays a shoulder, never the peak */
        const midDamp = Math.abs(c) < 250 ? 0.76 : 1;
        const h = (cfg.hlo + (cfg.hhi - cfg.hlo) * g) * midDamp * (0.84 + 0.32 * rnd());
        out.push({ t: "slab", row: cfg.row, at: Math.round(c), w, d, h });
      }
    }
  }
  return out;
}

/* ============================================================
   BUILD
   ============================================================ */

export interface Blk { h: string; e: string; w: string; l: string }
/** The low heat at the horizon: a wide, soft radial wash on the same
    side as the tallest mass. */
export interface Heat { x: number; y: number; rx: number; ry: number }

export interface City {
  grid: string;
  rows: Blk[][];
  glow: string[];
  heat: Heat;
  paths: number;
  /** screen y of the highest drawn point — the tallest mass */
  top: number;
}

/** Screen y of the topmost vertex in a path string. Our paths are only
    M/L/Z, so a regex is enough and there is no parser to keep. */
function topOf(d: string): number {
  let y = Infinity;
  const re = /[ML](-?[\d.]+) (-?[\d.]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const v = Number(m[2]);
    if (v < y) y = v;
  }
  return y;
}

/** Which side of the frame the spec's own tallest hand-placed mass sits
    on. The filler peak, the heat wash and the lit towers all follow it,
    so the picture leans one way instead of three. */
function leanOf(spec: CitySpec): number {
  let best = -1;
  let side = 1;
  for (const l of spec.lots) {
    if (Math.abs(l.at) < 250) continue;
    const h = l.h ?? DEF[l.t].h ?? D0.h;
    if (h > best) {
      best = h;
      side = l.at < 0 ? -1 : 1;
    }
  }
  return side;
}

export function buildCity(spec: CitySpec, seed: string): City {
  const rnd = mulberry32(hash32(seed));
  const lean = leanOf(spec);
  const lots = [...spec.lots, ...fillLots(spec, rnd, lean)];

  if (spec.cranes) {
    for (let i = 0; i < spec.cranes; i++) {
      lots.push({
        t: "crane",
        row: 0,
        at: (i % 2 ? 1 : -1) * (250 + rnd() * 380),
        h: 250 + rnd() * 70,
        w: 96 + rnd() * 46,
      });
    }
  }

  const ordered = [...lots].sort((a, b) => a.row - b.row || a.at - b.at);

  /* Every lot owns a PRNG keyed to its index, so the second pass can
     redraw any single lot and get exactly the same dice. */
  const ctxFor = (l: Lot, i: number, lit: boolean): Ctx => {
    const dd: Dims = { ...D0, ...DEF[l.t] };
    const w = l.w ?? dd.w;
    const d = l.d ?? dd.d;
    const { x, y } = anchor(l.row, l.at, w, d);
    const c: Ctx = {
      x, y,
      cx: x + w / 2,
      cy: y + d / 2,
      w, d,
      h: l.h ?? dd.h,
      n: l.n ?? dd.n,
      r: l.r ?? dd.r,
      hmax: groundPy(x, y) - CEIL_SAFE,
      hmc: groundPy(x + w / 2, y + d / 2) - CEIL_SAFE,
      rnd: mulberry32(hash32(seed + ":" + i + ":" + l.t)),
      lit,
    };
    if (c.hmax < 24) c.hmax = 24;
    if (c.hmc < 24) c.hmc = 24;
    return c;
  };

  const toBlk = (p: Piece): Blk => ({
    h: p.h.join(""),
    e: p.e.join(""),
    w: p.w.join(""),
    l: p.l.join(""),
  });

  const rows: Blk[][] = [[], [], []];
  const glow: string[] = [];
  const seats: Array<{ row: number; k: number; top: number; lot: Lot; i: number }> = [];

  ordered.forEach((l, i) => {
    const p = BUILD[l.t](ctxFor(l, i, false));
    const blk = toBlk(p);
    const k = rows[l.row].push(blk) - 1;
    seats.push({ row: l.row, k, top: blk.e ? topOf(blk.e) : Infinity, lot: l, i });

    /* Glow candidates are the GROUND lines of the two near rows — the
       visible edges nearest the horizon, along the bases closest to the
       viewer, never a centrepiece. Only the first two footprints of a
       composite qualify: lighting every sub-piece put orange rings round
       the feet of each colonnade column. */
    if (l.row > 0 && p.g.length) glow.push(p.g.slice(0, 2).join(""));
  });

  /* ---- second pass: light the three tallest masses ---- */
  let lit = 0;
  for (const st of [...seats].sort((a, b) => a.top - b.top)) {
    if (lit >= 3) break;
    const p = BUILD[st.lot.t](ctxFor(st.lot, st.i, true));
    if (!p.l.length) continue;
    rows[st.row][st.k] = toBlk(p);
    lit++;
  }

  /* ~9% of the visible-edge paths get an accent, blurred copy. */
  const edgeCount = rows.reduce((n, r) => n + r.filter((b) => b.e).length, 0);
  const want = Math.max(4, Math.round(edgeCount * 0.09));
  const picked: string[] = [];
  if (glow.length) {
    const stride = Math.max(1, Math.floor(glow.length / want));
    for (let i = 0; i < glow.length && picked.length < want; i += stride) picked.push(glow[i]);
  }

  let paths = 1 + picked.length;
  let top = Infinity;
  for (const r of rows) {
    for (const b of r) {
      if (b.h) paths++;
      if (b.e) {
        paths++;
        top = Math.min(top, topOf(b.e));
      }
      if (b.w) paths++;
      if (b.l) paths++;
    }
  }

  return {
    grid: groundGrid(46),
    rows,
    glow: picked,
    heat: {
      x: lean > 0 ? Math.round(ART.W * 0.62) : Math.round(ART.W * 0.38),
      y: HORIZON,
      rx: Math.round(ART.W * 0.55),
      ry: Math.round(ART.H * 0.22),
    },
    paths,
    top: Math.round(top),
  };
}

export const ART_BOX = ART;
