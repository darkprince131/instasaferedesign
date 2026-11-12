/* ============================================================
   The shared geometry for the two globe cards.

   ONE STAGE SHAPE, TWO FRAMINGS. The cards are the same size and sit
   side by side, so the stage box is identical — that is what lets
   the pair be compared at a glance. What differs is how much of the
   world each one shows, and that difference carries meaning:

     whole    the card on the left. The entire planet, with air
              around it. Nothing is hidden, which is the point of
              "put it on the internet": the whole of it is reachable
              and the whole of it is in frame.

     horizon  the card on the right. The sphere's centre sits on the
              stage's bottom edge, so only the top half shows and the
              reader is standing on it rather than looking at it. The
              VPN box has to be ON the world, not beside it.

   HOW THE SPHERE'S CENTRE IS KNOWN. AboutGlobe renders a square
   canvas and frames the sphere at ~79% of it (see the camera note in
   that file), so for a globe element W wide the sphere's centre is
   the box's centre and its radius is 0.395 * W. Every number below
   follows from that one relationship: change a framing and the arcs
   still land on the surface.
   ============================================================ */

export type Frame = "whole" | "horizon";

/** The stage, in user units. The cards set `aspect-ratio` from this,
    so the overlay's coordinates and the globe's pixels agree.

    Shorter than it was. At 100x120 the two cards took most of a
    laptop viewport between them and the section stopped being a
    comparison a reader could hold in one look. */
/* HALVED, 2026-11-12. At 100x104 each card came out 510px tall on a
   1440 viewport, so the pair ate a whole laptop viewport and the
   reader had to scroll to compare two things whose whole point is
   being compared side by side. 100x56 lands them at ~275px: still
   the same two framings, now readable in one look. Everything below
   is re-derived from the new height rather than scaled, because a
   sphere cannot be squashed — the globes get smaller instead. */
export const STAGE = { w: 100, h: 56 };

/** Element width as a share of the stage, and where its centre sits.
    `whole` is deliberately small: a planet with space around it
    reads as a planet, and the space above it is where the arcs go. */
const FRAMES: Record<Frame, { w: number; cy: number }> = {
  /* 60 -> 34. The whole planet still has air on every side of it in
     a stage half as tall, which is the only thing this framing has
     to achieve. Smaller also reads as more deliberate: at 60 it was
     a globe filling a box, at 34 it is a planet being looked at. */
  whole: { w: 30, cy: 38 },
  /* 104 -> 82. The sphere's centre still sits on the bottom edge, so
     this is still a horizon rather than a ball; the cap is just
     shallower, which leaves the room the VPN box and the complaints
     need now that there is half as much of it. */
  horizon: { w: 82, cy: STAGE.h },
};

export function globeFor(frame: Frame) {
  const { w, cy } = FRAMES[frame];
  return {
    /** element box, in stage units */
    w,
    left: (STAGE.w - w) / 2,
    top: cy - w / 2,
    /** the sphere inside it */
    cx: STAGE.w / 2,
    cy,
    r: w * 0.395,
  };
}

/** A point on the sphere's rim. `deg` is clockwise from the top, so
    0 is the north pole of the silhouette and ±90 are the sides. */
export function onRim(frame: Frame, deg: number) {
  const g = globeFor(frame);
  const t = ((deg - 90) * Math.PI) / 180;
  return { x: g.cx + g.r * Math.cos(t), y: g.cy + g.r * Math.sin(t) };
}

/**
 * An arc from a point on the surface up to a target.
 *
 * TWO CONTROL POINTS, BOTH PUSHED AWAY FROM THE SPHERE'S CENTRE.
 * That is what makes this a great circle seen from space rather than
 * a line pointing at a box:
 *
 *   · the first sits straight out along the surface normal at the
 *     origin, so the curve LEAVES the ground perpendicular to it;
 *   · the second sits out beyond the midpoint, along the radius
 *     through that midpoint, so the curve BULGES away from the
 *     planet instead of sagging toward it.
 *
 * An earlier version put the second control point directly below the
 * target. Every arc then approached vertically and the set read as a
 * fan converging on a box — which is a diagram of "these point at
 * the server", not a picture of the world reaching it.
 *
 * `lift` scales both pushes. Varying it between arcs is what stops a
 * set of them reading as one shape.
 */
export function arcTo(frame: Frame, deg: number, to: { x: number; y: number }, lift: number) {
  const g = globeFor(frame);
  const p = onRim(frame, deg);
  const t = ((deg - 90) * Math.PI) / 180;
  const o = { x: Math.cos(t), y: Math.sin(t) };

  /* The midpoint of the straight run, pushed out along its own
     radius from the sphere's centre. Normalising by the distance
     keeps the bulge the same size whether the midpoint lands near
     the surface or far above it. */
  const mx = (p.x + to.x) / 2;
  const my = (p.y + to.y) / 2;
  const dx = mx - g.cx;
  const dy = my - g.cy;
  const len = Math.hypot(dx, dy) || 1;

  const c1 = { x: p.x + o.x * lift * 0.9, y: p.y + o.y * lift * 0.9 };
  const c2 = { x: mx + (dx / len) * lift * 1.5, y: my + (dy / len) * lift * 1.5 };

  const n = (v: number) => Math.round(v * 100) / 100;
  return `M${n(p.x)} ${n(p.y)}C${n(c1.x)} ${n(c1.y)} ${n(c2.x)} ${n(c2.y)} ${n(to.x)} ${n(to.y)}`;
}

/** The custom properties a card hands its globe element. */
export function globeVars(frame: Frame): Record<string, string> {
  const g = globeFor(frame);
  return {
    "--gw": `${(g.w / STAGE.w) * 100}%`,
    "--gl": `${(g.left / STAGE.w) * 100}%`,
    "--gt": `${(g.top / STAGE.h) * 100}%`,
  };
}
