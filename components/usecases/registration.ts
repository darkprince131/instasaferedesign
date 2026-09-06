/* ============================================================
   Registration — mapping a DOM rectangle onto a photographed screen.

   Every cutout ships a sidecar (public/people/cutouts/cut-NN.json)
   holding the four corners of its device screen in SOURCE PIXELS. The
   photograph is rendered at whatever width the layout gives it, so the
   corners have to be rescaled and then turned into a projective
   transform: the screen quad is a perspective parallelogram, not an
   axis-aligned box, and `top/left/width/height` cannot express it.

   `quadToMatrix3d` returns the CSS matrix3d that maps an element of
   size w x h, positioned at the quad's top-left corner with
   `transform-origin: 0 0`, onto the quad. Standard square-to-quad
   homography (Heckbert), with the first two columns divided by w and h
   so the source is the element's own box rather than a unit square.

   The element keeps its natural pixel size, so text inside it is laid
   out at a readable size and only then transformed — which is why the
   screen content stays crisp instead of being a scaled-up 1px box.
   ============================================================ */

export type Pt = [number, number];

/** [TL, TR, BR, BL] */
export type Quad = [Pt, Pt, Pt, Pt];

/* The sidecars are JSON, so TypeScript widens their tuples to number[].
   Rather than assert the shape away at every import, the type is loose
   here and `screenQuad` does the narrowing once, where it can also
   check that a quad really has four corners. */
export type Sidecar = {
  id: string;
  w: number;
  h: number;
  screens: { corners: number[][]; bbox: number[]; note?: string }[];
  /** present when the device shows its back to camera — nothing to register */
  lidBack?: unknown;
  deviceBack?: unknown;
};

export type Registration = {
  /** where to put the element, in rendered px relative to the image box */
  left: number;
  top: number;
  /** the element's own unrotated size, in px */
  width: number;
  height: number;
  matrix: string;
};

const dist = (a: Pt, b: Pt) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** The nth screen of a sidecar as a checked quad, or null if absent. */
export function screenQuad(side: Sidecar, index = 0): Quad | null {
  const c = side.screens?.[index]?.corners;
  if (!c || c.length !== 4 || c.some((p) => p.length !== 2)) return null;
  return c.map((p) => [p[0], p[1]] as Pt) as Quad;
}

/**
 * @param quad   corners in source pixels, [TL, TR, BR, BL]
 * @param scale  renderedWidth / sourceWidth
 */
export function registerQuad(quad: Quad, scale: number): Registration {
  const p = quad.map(([x, y]) => [x * scale, y * scale] as Pt) as Quad;
  const [tl, tr, br, bl] = p;

  /* The element's own box is the average of the two opposite edges, so
     a strongly skewed quad still gets a sensible layout width to flow
     its children into before the transform tips it over. */
  const w = (dist(tl, tr) + dist(bl, br)) / 2;
  const h = (dist(tl, bl) + dist(tr, br)) / 2;

  /* corners relative to the element's origin (the quad's TL) */
  const d = p.map(([x, y]) => [x - tl[0], y - tl[1]] as Pt) as Quad;
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = d;

  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;

  let a: number, b: number, c: number, dd: number, e: number, f: number, g: number, hh: number;

  if (Math.abs(sx) < 1e-9 && Math.abs(sy) < 1e-9) {
    /* affine: the quad is a parallelogram, no perspective term */
    a = x1 - x0; b = x3 - x0; c = x0;
    dd = y1 - y0; e = y3 - y0; f = y0;
    g = 0; hh = 0;
  } else {
    const dx1 = x1 - x2, dy1 = y1 - y2;
    const dx2 = x3 - x2, dy2 = y3 - y2;
    const den = dx1 * dy2 - dx2 * dy1;
    g = (sx * dy2 - dx2 * sy) / den;
    hh = (dx1 * sy - sx * dy1) / den;
    a = x1 - x0 + g * x1; b = x3 - x0 + hh * x3; c = x0;
    dd = y1 - y0 + g * y1; e = y3 - y0 + hh * y3; f = y0;
  }

  /* columns scaled so the source is a w x h box, not the unit square */
  const m = [
    a / w, dd / w, 0, g / w,
    b / h, e / h, 0, hh / h,
    0, 0, 1, 0,
    c, f, 0, 1,
  ];

  return {
    left: tl[0],
    top: tl[1],
    width: w,
    height: h,
    matrix: `matrix3d(${m.map((n) => Number(n.toFixed(6))).join(",")})`,
  };
}
