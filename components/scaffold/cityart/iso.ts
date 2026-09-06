/* ============================================================
   iso.ts — the projection and the primitive library behind the
   industry hero city art.

   THE PROJECTION IS 2:1 DIMETRIC, AND IT IS THE WHOLE GAME.
   Every point in every primitive goes through `p3()`. Nothing is
   drawn "by eye" in screen space except three deliberate exceptions
   (turbine blades, crane hook block, clock face), which are round
   things whose orientation faces the camera by definition.

       px = OX + (x − y) · KX
       py = OY + (x + y) · KY − z

   KX = cos30 = 0.866025, KY = KX/2 = 0.433013, so both ground axes
   run at atan(0.5) = 26.565° from horizontal and are equally
   foreshortened (0.968), while z is unforeshortened (1.0) — two axes
   alike, one different: dimetric, not isometric.

   Test it with a 100-cube: the top face is a rhombus 173.2 wide and
   86.6 tall, the three vertical edges are 100 long, and the three
   visible faces meet at the near corner at consistent 26.565° /
   90° / 26.565°. Anything that does not project through p3() will
   break that and read as a mistake instantly.

   EVERY PRIMITIVE RETURNS FOUR BUCKETS
     e  visible edges     — silhouette + the three front faces
     h  hidden edges      — far edges, drawn fainter. This is what
                            makes it read as WIREFRAME rather than as
                            a flat line drawing. Never drop it.
     w  window / detail   — grids, floor plates, louvres, dashes
     g  ground lines      — a *copy* of the base edges, offered to the
                            glow layer. Not a fifth stroke: whatever
                            is in `g` is already in `e`.
     l  lit windows       — the 1-in-9 panes that burn accent instead of
                            ink. Only the three tallest masses of a city
                            ask for these (see city.ts), so the towers
                            carry light and nothing else does.
   ============================================================ */

export const ISO = {
  KX: 0.8660254,
  KY: 0.4330127,
  OX: 750,
  OY: 486,
} as const;

/** The art's own coordinate space. CEIL is the highest y any drawn
    point may reach. The copy sits in `.izih-stage` ABOVE the plate, so
    nothing in the plate can ever collide with it and the old 38% ceiling
    was pure loss: it squashed eleven cities into a strip. 96 of 600 puts
    a fully-grown mass at 84% of the frame height — a skyline, not a
    skirting board. */
export const ART = { W: 1500, H: 600, CEIL: 96 } as const;

export type Pt = [number, number];

const r1 = (n: number) => Math.round(n * 10) / 10;

export function p3(x: number, y: number, z: number): Pt {
  return [r1(ISO.OX + (x - y) * ISO.KX), r1(ISO.OY + (x + y) * ISO.KY - z)];
}

/** Screen y of the ground plane at a world footprint corner. */
export function groundPy(x: number, y: number): number {
  return ISO.OY + (x + y) * ISO.KY;
}

/* ---------- path assembly ---------- */

export function poly(pts: Pt[], close = false): string {
  if (pts.length < 2) return "";
  let s = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) s += `L${pts[i][0]} ${pts[i][1]}`;
  return close ? `${s}Z` : s;
}
export function ln(a: Pt, b: Pt): string {
  return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
}
export function quad(a: Pt, b: Pt, c: Pt, d: Pt): string {
  return poly([a, b, c, d], true);
}
/** Screen-space circle, polygonised. For hubs, clock faces, rings that
    face the camera by construction. */
export function disc(c: Pt, rad: number, n = 18): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    pts.push([r1(c[0] + Math.cos(t) * rad), r1(c[1] + Math.sin(t) * rad)]);
  }
  return poly(pts, true);
}

/* ---------- the piece ---------- */

export interface Piece {
  e: string[];
  h: string[];
  w: string[];
  g: string[];
  l: string[];
}
export const mk = (): Piece => ({ e: [], h: [], w: [], g: [], l: [] });
/** Fold `src` into `dst` in place. Composites lean on this hard: a
    building is a handful of primitives sharing one path per layer. */
export function merge(dst: Piece, ...src: Piece[]): Piece {
  for (const p of src) {
    dst.e.push(...p.e);
    dst.h.push(...p.h);
    dst.w.push(...p.w);
    dst.g.push(...p.g);
    dst.l.push(...p.l);
  }
  return dst;
}
export function fold(...ps: Piece[]): Piece {
  const o = mk();
  for (const p of ps) {
    o.e.push(...p.e);
    o.h.push(...p.h);
    o.w.push(...p.w);
    o.g.push(...p.g);
    o.l.push(...p.l);
  }
  return o;
}

/* ============================================================
   BOX — the atom. Near corner is (x+w, y+d): the two faces that
   meet there (+x and +y) plus the top are visible; the far vertical
   at (x, y) and the two rear base edges are hidden.
   ============================================================ */

export interface BoxOpts {
  /** draw the base ring (off for stacked volumes) */
  base?: boolean;
  /** draw the top face loop (off when a roof supplies its own eaves) */
  top?: boolean;
}

export function box(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  o: BoxOpts = {},
): Piece {
  const p = mk();
  const A = (a: number, b: number, c: number) => p3(x + a, y + b, z + c);
  const b00 = A(0, 0, 0);
  const b10 = A(w, 0, 0);
  const b11 = A(w, d, 0);
  const b01 = A(0, d, 0);
  const t00 = A(0, 0, h);
  const t10 = A(w, 0, h);
  const t11 = A(w, d, h);
  const t01 = A(0, d, h);

  if (o.top !== false) p.e.push(poly([t00, t10, t11, t01], true));
  p.e.push(ln(b10, t10), ln(b11, t11), ln(b01, t01));
  p.h.push(ln(b00, t00));

  if (o.base !== false) {
    const gl = poly([b10, b11, b01]);
    p.e.push(gl);
    p.g.push(gl);
    p.h.push(poly([b10, b00, b01]));
  }
  return p;
}

/* ============================================================
   WINDOW GRIDS
   A face is handed in as a parameterisation (u along the face, v up).
   Panes are laid out per FLOOR and inset inside the floor band, so the
   grid stops at every floor line instead of running through it. Over
   20 storeys the panes squeeze down to dots, because at that pitch a
   drawn rectangle is three overlapping strokes.
   ============================================================ */

type At = (u: number, v: number) => Pt;

export function paneGrid(
  at: At,
  u0: number,
  u1: number,
  cols: number,
  z0: number,
  z1: number,
  floorH: number,
  out: string[],
  /** hand in a PRNG and roughly one pane in nine is diverted to `lit`
      instead of `out` — an accent window, not a white one. Seeded, so
      the same tower lights the same rooms on the server and the client. */
  lit?: { out: string[]; rnd: () => number },
): void {
  const floors = Math.max(1, Math.round((z1 - z0) / floorH));
  const fh = (z1 - z0) / floors;
  const cw = (u1 - u0) / cols;
  const dots = floors > 20;
  const padU = cw * (dots ? 0.38 : 0.28);
  const padV = fh * (dots ? 0.4 : 0.3);
  for (let f = 0; f < floors; f++) {
    const a = z0 + f * fh + padV;
    const b = z0 + (f + 1) * fh - padV;
    if (b - a < 0.7) continue;
    for (let c = 0; c < cols; c++) {
      const ua = u0 + c * cw + padU;
      const ub = u0 + (c + 1) * cw - padU;
      const q = quad(at(ua, a), at(ub, a), at(ub, b), at(ua, b));
      (lit && lit.rnd() < 1 / 9 ? lit.out : out).push(q);
    }
  }
}

export interface SlabOpts extends BoxOpts {
  /** panes per visible face; auto from the face width when omitted */
  cols?: number;
  /** world units per storey */
  floorH?: number;
  /** suppress the pane grid */
  win?: boolean;
  /** ruled floor lines across the two visible faces */
  lines?: boolean;
  /** see-through floor plates with desk ticks (call-floor / ward look) */
  desks?: boolean;
  /** a PRNG here turns on lit windows — see paneGrid */
  lit?: () => number;
}

export function slab(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  o: SlabOpts = {},
): Piece {
  const p = box(x, y, z, w, d, h, o);
  const floorH = o.floorH ?? 13;
  const lit = o.lit ? { out: p.l, rnd: o.lit } : undefined;

  if (o.win !== false) {
    paneGrid(
      (u, v) => p3(x + w, y + u, z + v),
      0, d, o.cols ?? Math.max(2, Math.round(d / 17)),
      0, h, floorH, p.w, lit,
    );
    paneGrid(
      (u, v) => p3(x + u, y + d, z + v),
      0, w, o.cols ?? Math.max(2, Math.round(w / 17)),
      0, h, floorH, p.w, lit,
    );
  }

  if (o.lines || o.desks) {
    const n = Math.max(1, Math.round(h / floorH));
    const step = h / n;
    const cap = o.desks ? Math.min(n, 9) : n;
    for (let f = 1; f <= cap; f++) {
      const zf = z + f * step;
      if (f < n || o.desks) {
        p.w.push(poly([p3(x + w, y, zf), p3(x + w, y + d, zf), p3(x, y + d, zf)]));
      }
      if (o.desks) {
        /* The far half of each plate goes to the hidden bucket, so a
           floor reads as a plate you can see THROUGH rather than as a
           line ruled across the facade. */
        p.h.push(poly([p3(x + w, y, zf), p3(x, y, zf), p3(x, y + d, zf)]));
        /* Desk rows: three benches to a row, three rows deep, each
           bench a fifth of the floor wide. Shorter than this and the
           floor turns into hatching. */
        for (let ry = 1; ry <= 3; ry++) {
          const yy = y + (d * ry) / 4;
          for (let cx = 0; cx < 3; cx++) {
            const xa = x + w * (0.12 + cx * 0.3);
            const xb = xa + w * 0.2;
            /* A see-through floorplate has no panes to light, so the
               lit bucket takes desks instead — one bench in nine. */
            (lit && lit.rnd() < 1 / 9 ? p.l : p.w).push(ln(p3(xa, yy, zf), p3(xb, yy, zf)));
          }
        }
      }
    }
  }
  return p;
}

/* ============================================================
   ROUND FORMS
   A ground circle of radius r projects to an axis-aligned ellipse
   with semi-axes (KX·√2·r, KY·√2·r). Sampling starts at θ = −45°,
   which is exactly the screen-rightmost point, so the first half of
   the sample array is precisely the front (visible) half and the
   second half is the back (hidden) half — no per-point depth test.
   ============================================================ */

export function ring(x: number, y: number, z: number, r: number, seg = 24): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < seg; i++) {
    const t = -Math.PI / 4 + (i / seg) * Math.PI * 2;
    pts.push(p3(x + r * Math.cos(t), y + r * Math.sin(t), z));
  }
  return pts;
}
const frontHalf = (pts: Pt[]) => pts.slice(0, pts.length / 2 + 1);
const backHalf = (pts: Pt[]) => [...pts.slice(pts.length / 2), pts[0]];

export function cylinder(
  x: number,
  y: number,
  z: number,
  r0: number,
  r1: number,
  h: number,
  seg = 24,
  o: { base?: boolean; top?: boolean } = {},
): Piece {
  const p = mk();
  const b = ring(x, y, z, r0, seg);
  const t = ring(x, y, z + h, r1, seg);
  if (o.top !== false) p.e.push(poly(t, true));
  if (o.base !== false) {
    const gl = poly(frontHalf(b));
    p.e.push(gl);
    p.g.push(gl);
    p.h.push(poly(backHalf(b)));
  }
  p.e.push(ln(b[0], t[0]), ln(b[seg / 2], t[seg / 2]));
  return p;
}

/** Half-sphere: four latitude rings plus eight meridians. The base
    ring splits front/back; meridians whose azimuth points away from
    the camera (cosθ + sinθ < 0) go to the hidden bucket. */
export function dome(x: number, y: number, z: number, r: number): Piece {
  const p = mk();
  const lats = [0, 0.34, 0.62, 0.83];
  lats.forEach((s, i) => {
    const phi = (s * Math.PI) / 2;
    const rr = r * Math.cos(phi);
    const zz = z + r * Math.sin(phi);
    const pts = ring(x, y, zz, rr, 24);
    if (i === 0) {
      const gl = poly(frontHalf(pts));
      p.e.push(gl);
      p.h.push(poly(backHalf(pts)));
    } else {
      p.e.push(poly(pts, true));
    }
  });
  for (let m = 0; m < 8; m++) {
    const th = -Math.PI / 4 + (m / 8) * Math.PI * 2;
    const pts: Pt[] = [];
    for (let k = 0; k <= 6; k++) {
      const phi = (k / 6) * (Math.PI / 2);
      pts.push(
        p3(
          x + r * Math.cos(phi) * Math.cos(th),
          y + r * Math.cos(phi) * Math.sin(th),
          z + r * Math.sin(phi),
        ),
      );
    }
    (Math.cos(th) + Math.sin(th) >= -0.01 ? p.e : p.h).push(poly(pts));
  }
  return p;
}

/* ============================================================
   ROOFS
   ============================================================ */

/** Pitched roof, ridge running along +x at the middle of d. */
export function gable(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  ridge: number,
): Piece {
  const p = box(x, y, z, w, d, h, { top: false });
  const e0 = p3(x, y, z + h);
  const e1 = p3(x + w, y, z + h);
  const e2 = p3(x + w, y + d, z + h);
  const e3 = p3(x, y + d, z + h);
  const r0 = p3(x, y + d / 2, z + h + ridge);
  const r1 = p3(x + w, y + d / 2, z + h + ridge);
  p.e.push(ln(r0, r1), poly([e3, e2]), poly([e2, r1]), poly([r1, e1]), poly([e1, e2]));
  p.e.push(poly([r0, e3]));
  p.h.push(poly([e0, e1]), poly([e0, e3]), poly([r0, e0]));
  return p;
}

/** North-light shed. Teeth run along +y: each tooth is a vertical
    glazed face followed by a long slope back down to the eave. */
export function sawtooth(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  teeth: number,
  rise: number,
): Piece {
  const p = box(x, y, z, w, d, h, { top: false });
  const td = d / teeth;
  const profile = (px: number): Pt[] => {
    const pts: Pt[] = [];
    for (let i = 0; i < teeth; i++) {
      const ya = y + i * td;
      pts.push(p3(px, ya, z + h), p3(px, ya, z + h + rise), p3(px, ya + td, z + h));
    }
    return pts;
  };
  p.e.push(poly(profile(x + w)));
  p.h.push(poly(profile(x)));
  for (let i = 0; i < teeth; i++) {
    const ya = y + i * td;
    p.e.push(ln(p3(x, ya, z + h + rise), p3(x + w, ya, z + h + rise)));
    p.e.push(ln(p3(x, ya + td, z + h), p3(x + w, ya + td, z + h)));
    /* glazing mullions on the vertical light face */
    for (let m = 1; m < 4; m++) {
      const xm = x + (w * m) / 4;
      p.w.push(ln(p3(xm, ya, z + h), p3(xm, ya, z + h + rise)));
    }
  }
  return p;
}

/* ============================================================
   INDUSTRIAL PIECES
   ============================================================ */

export function chimney(x: number, y: number, z: number, r: number, h: number): Piece {
  const p = cylinder(x, y, z, r, r * 0.62, h, 16);
  p.e.push(poly(ring(x, y, z + h * 0.94, r * 0.72, 16), true));
  for (let k = 1; k <= 3; k++) {
    const t = k / 4;
    p.w.push(poly(ring(x, y, z + h * t, r * (1 - 0.38 * t), 16), true));
  }
  return p;
}

/** Silo / storage tank: cylinder with a shallow cone cap. */
export function tank(x: number, y: number, z: number, r: number, h: number): Piece {
  const p = cylinder(x, y, z, r, r, h, 20, { top: true });
  const apex = p3(x, y, z + h + r * 0.55);
  const rp = ring(x, y, z + h, r, 20);
  p.e.push(ln(rp[0], apex), ln(rp[10], apex), ln(rp[5], apex));
  p.h.push(ln(rp[15], apex));
  p.w.push(ln(p3(x + r, y, z), p3(x + r, y, z + h)));
  return p;
}

/** Lattice tower. Four tapering legs, X-braced on every face; the
    two camera-facing faces are visible, the two behind are hidden.
    `arms` crossbeams near the top carry insulator ticks. */
export function pylon(
  x: number,
  y: number,
  z: number,
  h: number,
  o: { b?: number; t?: number; levels?: number; arms?: number; armLen?: number } = {},
): Piece {
  const p = mk();
  const b = o.b ?? h * 0.11;
  const tw = o.t ?? b * 0.34;
  const L = o.levels ?? 5;
  const hw = (f: number) => b + (tw - b) * f;
  const leg = (sx: number, sy: number, f: number) =>
    p3(x + sx * hw(f), y + sy * hw(f), z + h * f);

  const corners: Array<[number, number, boolean]> = [
    [1, -1, true],
    [1, 1, true],
    [-1, 1, true],
    [-1, -1, false],
  ];
  for (const [sx, sy, vis] of corners) {
    (vis ? p.e : p.h).push(poly([leg(sx, sy, 0), leg(sx, sy, 1)]));
  }
  const faces: Array<[[number, number], [number, number], boolean]> = [
    [[1, -1], [1, 1], true],
    [[1, 1], [-1, 1], true],
    [[-1, -1], [1, -1], false],
    [[-1, -1], [-1, 1], false],
  ];
  for (const [a, c, vis] of faces) {
    const bucket = vis ? p.e : p.h;
    for (let k = 0; k < L; k++) {
      const f0 = k / L;
      const f1 = (k + 1) / L;
      bucket.push(
        ln(leg(a[0], a[1], f0), leg(c[0], c[1], f1)),
        ln(leg(c[0], c[1], f0), leg(a[0], a[1], f1)),
      );
      if (k > 0) bucket.push(ln(leg(a[0], a[1], f0), leg(c[0], c[1], f0)));
    }
  }
  const arms = o.arms ?? 2;
  const al = o.armLen ?? b * 2.6;
  for (let a = 0; a < arms; a++) {
    const za = z + h * (0.72 + 0.13 * a);
    const l = p3(x, y - al, za);
    const rr = p3(x, y + al, za);
    p.e.push(ln(l, rr));
    p.e.push(ln(l, p3(x, y - al * 0.3, za - h * 0.06)));
    p.e.push(ln(rr, p3(x, y + al * 0.3, za - h * 0.06)));
    p.w.push(ln(l, p3(x, y - al, za - h * 0.05)));
    p.w.push(ln(rr, p3(x, y + al, za - h * 0.05)));
  }
  return p;
}

/** Mast + hub + three blades. The rotor faces the camera by
    definition, so the blades are the one screen-space exception. */
export function turbine(x: number, y: number, z: number, h: number, blade: number): Piece {
  const p = cylinder(x, y, z, h * 0.03, h * 0.014, h, 12, { top: false });
  const hub = p3(x, y, z + h);
  p.e.push(disc(hub, 3.2, 12));
  for (let i = 0; i < 3; i++) {
    const a = (-Math.PI / 2) + (i * Math.PI * 2) / 3 + 0.35;
    const tipx = hub[0] + Math.cos(a) * blade;
    const tipy = hub[1] + Math.sin(a) * blade;
    const nx = -Math.sin(a) * 2.6;
    const ny = Math.cos(a) * 2.6;
    p.e.push(
      quad(
        [r1(hub[0] + nx), r1(hub[1] + ny)],
        [r1(tipx + nx * 0.18), r1(tipy + ny * 0.18)],
        [r1(tipx - nx * 0.18), r1(tipy - ny * 0.18)],
        [r1(hub[0] - nx), r1(hub[1] - ny)],
      ),
    );
  }
  return p;
}

/** Tower crane: latticed mast, jib along +x, counter-jib along −x,
    an A-frame apex with tie lines, and a hook block on a fall. */
export function crane(x: number, y: number, z: number, h: number, jib: number): Piece {
  const p = mk();
  const m = 5;
  for (const [sx, sy, vis] of [
    [1, -1, true],
    [1, 1, true],
    [-1, 1, true],
    [-1, -1, false],
  ] as Array<[number, number, boolean]>) {
    (vis ? p.e : p.h).push(ln(p3(x + sx * m, y + sy * m, z), p3(x + sx * m, y + sy * m, z + h)));
  }
  const L = Math.max(4, Math.round(h / 26));
  for (let k = 0; k < L; k++) {
    const z0 = z + (h * k) / L;
    const z1 = z + (h * (k + 1)) / L;
    p.e.push(ln(p3(x + m, y - m, z0), p3(x + m, y + m, z1)));
    p.e.push(ln(p3(x + m, y + m, z0), p3(x + m, y - m, z1)));
    p.e.push(ln(p3(x + m, y + m, z0), p3(x - m, y + m, z0)));
  }
  const top = z + h;
  const jt = p3(x + jib, y, top);
  const ct = p3(x - jib * 0.36, y, top);
  const hubA = p3(x, y - m, top);
  const hubB = p3(x, y + m, top);
  p.e.push(poly([hubA, jt, hubB]), poly([hubA, ct, hubB]));
  const apex = p3(x, y, top + h * 0.16);
  p.e.push(ln(hubA, apex), ln(hubB, apex), ln(apex, jt), ln(apex, ct));
  const hookX = x + jib * 0.62;
  const hk = p3(hookX, y, top);
  p.e.push(ln(hk, [hk[0], r1(hk[1] + h * 0.34)]));
  p.e.push(
    quad(
      [r1(hk[0] - 3), r1(hk[1] + h * 0.34)],
      [r1(hk[0] + 3), r1(hk[1] + h * 0.34)],
      [r1(hk[0] + 3), r1(hk[1] + h * 0.34 + 5)],
      [r1(hk[0] - 3), r1(hk[1] + h * 0.34 + 5)],
    ),
  );
  return p;
}

/* ============================================================
   CIVIC PIECES
   ============================================================ */

/** A colonnade: plinth, `columns` fluted shafts along the +y face,
    entablature, pediment. Draw a hall behind it to finish the
    building — this piece is the porch, not the block. */
export function portico(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  columns: number,
): Piece {
  /* COLUMN SPACING IS THE WHOLE PROBLEM AT THIS SCALE.
     Neighbouring columns are 0.866·sp apart on screen while a column
     is 2.45·r wide, so anything fatter than r ≈ 0.22·sp merges into a
     picket fence. Slender and clearly separated reads as a colonnade;
     fat and touching reads as a smudge. */
  const sp = w / columns;
  const cr = Math.min(9, sp * 0.22);
  const hp = 7;
  const cy = y + d - 11;
  /* The plinth follows the column line only. A plinth over the whole
     porch footprint reads as a loading dock, not a temple front. */
  const p = box(x - 6, cy - 13, z, w + 12, 26, hp);
  for (let i = 0; i < columns; i++) {
    const cx = x + (i + 0.5) * sp;
    merge(p, cylinder(cx, cy, z + hp, cr * 1.12, cr * 0.92, h, 10, { base: true, top: true }));
    merge(p, box(cx - cr * 1.2, cy - cr * 1.2, z + hp + h, cr * 2.4, cr * 2.4, 3.5));
  }
  const ez = z + hp + h + 3.5;
  merge(p, box(x - 5, cy - 12, ez, w + 10, 24, 8));
  const fy = cy + 12;
  const pz = ez + 8;
  const ph = Math.max(14, w * 0.2);
  p.e.push(
    poly([p3(x - 2, fy, pz), p3(x + w / 2, fy, pz + ph), p3(x + w + 2, fy, pz)], true),
  );
  p.w.push(ln(p3(x + w * 0.24, fy, pz + ph * 0.3), p3(x + w * 0.76, fy, pz + ph * 0.3)));
  return p;
}

/** Two posts and a blank panel. Never carries text — the panel is the
    sign, and lettering at this scale is mud. */
export function signboard(x: number, y: number, z: number, w: number, h: number): Piece {
  const p = mk();
  const post = 11;
  p.e.push(ln(p3(x, y, z), p3(x, y, z + post + h)));
  p.e.push(ln(p3(x, y + w, z), p3(x, y + w, z + post + h)));
  const a = p3(x, y, z + post);
  const b = p3(x, y + w, z + post);
  const c = p3(x, y + w, z + post + h);
  const dd = p3(x, y, z + post + h);
  p.e.push(quad(a, b, c, dd));
  p.w.push(ln(p3(x, y + w * 0.1, z + post + h * 0.6), p3(x, y + w * 0.9, z + post + h * 0.6)));
  p.w.push(ln(p3(x, y + w * 0.1, z + post + h * 0.34), p3(x, y + w * 0.62, z + post + h * 0.34)));
  return p;
}

/** Gate: two piers spanning +y, a lifting boom, and a small blank
    board over the left pier. */
export function gate(x: number, y: number, z: number, w: number): Piece {
  const p = fold(
    box(x, y, z, 7, 7, 20),
    box(x, y + w - 7, z, 7, 7, 20),
  );
  const bz = z + 12;
  const b0 = p3(x + 3.5, y + 7, bz);
  const b1 = p3(x + 3.5, y + w * 0.86, bz);
  p.e.push(ln(b0, b1));
  p.e.push(ln(p3(x + 3.5, y + 7, bz + 3), p3(x + 3.5, y + w * 0.86, bz + 3)));
  for (let i = 1; i < 5; i++) {
    const t = i / 5;
    const yy = y + 7 + (w * 0.86 - 7) * t;
    p.w.push(ln(p3(x + 3.5, yy, bz), p3(x + 3.5, yy, bz + 3)));
  }
  p.e.push(...box(x - 1, y - 1, z + 20, 9, 9, 3).e);
  return p;
}

/** Ceremonial gate arch: two piers spanning +y with a semicircular
    barrel between them. Drawn as two parallel arcs in the x = const
    plane plus voussoir ties — the campus tell for education. */
export function arch(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  depth: number,
): Piece {
  const pier = w * 0.17;
  const p = fold(
    box(x, y, z, depth, pier, h),
    box(x, y + w - pier, z, depth, pier, h),
  );
  const r = (w - pier * 2) / 2;
  const my = y + w / 2;
  const curve = (px: number): Pt[] => {
    const pts: Pt[] = [];
    for (let i = 0; i <= 14; i++) {
      const t = (i / 14) * Math.PI;
      pts.push(p3(px, my - r * Math.cos(t), z + h * 0.62 + r * 1.02 * Math.sin(t)));
    }
    return pts;
  };
  const front = curve(x + depth);
  p.e.push(poly(front));
  p.h.push(poly(curve(x)));
  for (let i = 0; i <= 14; i += 2) {
    const t = (i / 14) * Math.PI;
    const yy = my - r * Math.cos(t);
    const zz = z + h * 0.62 + r * 1.02 * Math.sin(t);
    p.w.push(ln(p3(x, yy, zz), p3(x + depth, yy, zz)));
  }
  /* entablature and a blank plaque over the crown */
  merge(p, box(x - 2, y - 2, z + h, depth + 4, w + 4, 9));
  merge(p, box(x + depth * 0.2, y + w * 0.34, z + h + 9, depth * 0.6, w * 0.32, 13));
  return p;
}

export function wall(x: number, y: number, z: number, len: number, h: number): Piece {
  const p = box(x, y, z, 5, len, h);
  const piers = Math.max(2, Math.round(len / 34));
  for (let i = 0; i <= piers; i++) {
    const yy = y + (len * i) / piers;
    p.w.push(ln(p3(x + 5, yy, z), p3(x + 5, yy, z + h)));
  }
  return p;
}

export function tree(x: number, y: number, z: number, r: number): Piece {
  const p = mk();
  const base = p3(x, y, z);
  const top = p3(x, y, z + r * 1.35);
  p.e.push(ln(base, top));
  p.e.push(disc([top[0], r1(top[1] - r * 0.5)], r, 14));
  p.e.push(disc([r1(top[0] + r * 0.55), r1(top[1] - r * 1.1)], r * 0.66, 12));
  p.w.push(disc([r1(top[0] - r * 0.5), r1(top[1] - r * 1.0)], r * 0.5, 10));
  return p;
}

/** Two kerb lines and a centre dash, in the ground plane. */
export function road(ax: number, ay: number, bx: number, by: number, wd: number): Piece {
  const p = mk();
  const dx = bx - ax;
  const dy = by - ay;
  const L = Math.hypot(dx, dy) || 1;
  const ox = (-dy / L) * (wd / 2);
  const oy = (dx / L) * (wd / 2);
  /* Deliberately NOT a glow candidate: a road is two lines the full
     width of the frame, and lighting them reads as a highlighter
     stroke rather than as heat at the foot of the buildings. */
  p.e.push(
    poly([p3(ax + ox, ay + oy, 0), p3(bx + ox, by + oy, 0)]),
    poly([p3(ax - ox, ay - oy, 0), p3(bx - ox, by - oy, 0)]),
  );
  for (let i = 0; i < 9; i++) {
    const t0 = (i + 0.2) / 9;
    const t1 = (i + 0.6) / 9;
    p.w.push(
      ln(p3(ax + dx * t0, ay + dy * t0, 0), p3(ax + dx * t1, ay + dy * t1, 0)),
    );
  }
  return p;
}

/** Painted ring on a roof — helipad, tank bund, turning circle. */
export function padRing(x: number, y: number, z: number, r: number): Piece {
  const p = mk();
  p.e.push(poly(ring(x, y, z, r, 20), true));
  p.w.push(poly(ring(x, y, z, r * 0.72, 20), true));
  p.w.push(
    ln(p3(x - r * 0.3, y - r * 0.34, z), p3(x + r * 0.3, y - r * 0.34, z)),
    ln(p3(x - r * 0.3, y + r * 0.34, z), p3(x + r * 0.3, y + r * 0.34, z)),
    ln(p3(x, y - r * 0.34, z), p3(x, y + r * 0.34, z)),
  );
  return p;
}

/** Louvre banding on the +y face of a low box — the data-centre tell. */
export function louvres(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  rows: number,
): Piece {
  const p = box(x, y, z, w, d, h);
  for (let i = 1; i < rows; i++) {
    const zz = z + (h * i) / rows;
    p.w.push(ln(p3(x, y + d, zz), p3(x + w, y + d, zz)));
    p.w.push(ln(p3(x + w, y, zz), p3(x + w, y + d, zz)));
  }
  for (let i = 1; i < 6; i++) {
    const xx = x + (w * i) / 6;
    p.w.push(ln(p3(xx, y + d, z), p3(xx, y + d, z + h)));
  }
  return p;
}

/** Tilted panel field: `rows` benches, each split into `cols` panels. */
export function solar(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  rows: number,
  cols: number,
): Piece {
  const p = mk();
  const rd = d / rows;
  const pd = rd * 0.72;
  const lift = 21;
  for (let i = 0; i < rows; i++) {
    const y0 = y + i * rd;
    const a = p3(x, y0, z);
    const b = p3(x + w, y0, z);
    const c = p3(x + w, y0 + pd, z + lift);
    const dd = p3(x, y0 + pd, z + lift);
    p.e.push(quad(a, b, c, dd));
    for (let k = 1; k < cols; k++) {
      const xx = x + (w * k) / cols;
      p.w.push(ln(p3(xx, y0, z), p3(xx, y0 + pd, z + lift)));
    }
    /* one strut per bench, and the back edge as a hidden line, so the
       benches read as tilted panels rather than as flat ribbons */
    p.h.push(ln(p3(x + w * 0.5, y0 + pd, z + lift), p3(x + w * 0.5, y0 + pd * 0.45, z)));
    p.h.push(ln(p3(x + w * 0.12, y0 + pd, z + lift), p3(x + w * 0.12, y0 + pd * 0.45, z)));
    p.h.push(ln(p3(x + w * 0.88, y0 + pd, z + lift), p3(x + w * 0.88, y0 + pd * 0.45, z)));
  }
  return p;
}

/* ============================================================
   GROUND GRID
   The plate used to carry a baked grid; this draws it in the same
   projection instead. Lines are clipped in SCREEN space so nothing
   climbs into the copy area or runs off the sides.
   ============================================================ */

export function groundGrid(pitch = 46): string {
  /* The ground band moved down with the horizon (city.ts ROW_S): the
     plane now reads from just behind the back row to just past the
     front kerb, instead of climbing half the frame. */
  const TOP = 462;
  const BOT = 650;
  const HALF = 812;
  const sTop = (TOP - ISO.OY) / ISO.KY;
  const sBot = (BOT - ISO.OY) / ISO.KY;
  const dMax = HALF / ISO.KX;
  const parts: string[] = [];
  for (let x = -1400; x <= 1400; x += pitch) {
    const lo = Math.max(sTop - x, x - dMax);
    const hi = Math.min(sBot - x, x + dMax);
    if (hi - lo > 4) parts.push(poly([p3(x, lo, 0), p3(x, hi, 0)]));
  }
  for (let y = -1400; y <= 1400; y += pitch) {
    const lo = Math.max(sTop - y, y - dMax);
    const hi = Math.min(sBot - y, y + dMax);
    if (hi - lo > 4) parts.push(poly([p3(lo, y, 0), p3(hi, y, 0)]));
  }
  return parts.join("");
}
