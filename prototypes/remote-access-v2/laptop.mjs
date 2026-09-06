/* The laptop, from the same workstation source as the chair (6869965).

   WHY REPLACE THE ORIGINAL. The desk set's laptop is two flat shapes
   and reads as a grey wedge — no thickness, no deck, no hinge. This one
   is drawn as a lid and a deck with real geometry.

   ONLY TWO OF ITS SHAPES ARE USED. The source draws the machine facing
   its own sitter, so its screen, window chrome and folder icons all
   face the camera. Our man sits behind his desk facing the viewer,
   which means his laptop is seen from BEHIND: the lid's outer shell and
   a sliver of deck, and nothing else. Bringing the screen across would
   have put a mirrored desktop on the back of the lid. */

const T = "translate(-39.48 -61.62)";

const LID =
  "M268.8,121l-52.47,30.3a3.77,3.77,0,0,0-1.46,4.08l11.39,43.1c.31,1.18,1.31,1.71,2.23,1.17L282,168.7a2.87,2.87,0,0,0,1.11-3.1l-11.39-43.11c-.41-1.55-1.72-2.24-2.94-1.54Z";

const DECK =
  "M319.89,189.83v-2l-1.65.19-32.61-18.83a4.13,4.13,0,0,0-3.75,0l-50.11,29.12-3.43.41v2.17h0a1.32,1.32,0,0,0,.78,1.14l33.19,19.16a5.68,5.68,0,0,0,5.14,0l51.38-29.86a1.82,1.82,0,0,0,1.05-1.44h0Z";

/* the two shapes' own coordinates with the shared transform folded in
   — getBBox() reports a box that excludes it */
export const LAPTOP_BOX = { x: 175.25, y: 59.06, w: 105.16, h: 101.12 };

/** Places the laptop with the centre of its footprint at (x, y).
 *  `flip` turns it to face the sitter rather than the viewer. */
export function laptop({ x, y, scale = 1, flip = true, id = "laptop" }) {
  const cx = LAPTOP_BOX.x + LAPTOP_BOX.w / 2;
  const by = LAPTOP_BOX.y + LAPTOP_BOX.h;
  const shapes = [
    `<path d="${DECK}" transform="${T}" fill="var(--c-laptop-deck)" data-src="deck"/>`,
    `<path d="${LID}" transform="${T}" fill="var(--c-laptop-lid)" data-src="rgb(73, 72, 85)"/>`,
  ];
  return `<g id="${id}" transform="translate(${x},${y}) scale(${flip ? -scale : scale},${scale}) translate(${-cx},${-by})">${shapes.join("")}</g>`;
}
