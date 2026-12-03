"use client";

/* ============================================================
   IzRungRise — three columns and a rising arrow.

   The escalation ladder drawn as what it is: three steps up, each one
   taken only after the one below it has had its window. The glow runs
   left to right on a loop and never lights two columns at once, which
   is the whole rule the section states in words.

   FAKE 3D, NOT A CHART. Every column is one extruded block: a top
   face, a front face and a right face, lit from the upper left, with
   a contact shadow on the ground. No axes, no gridlines, no outlines —
   an outline is what turns a lit solid back into a diagram.

   The faces are mixed from `--tx` and `--surface`, so the block is
   paper-grey on the light theme and ink-grey on the dark one without a
   second set of colours existing anywhere. The only literal colour is
   the accent on the arrow and the travelling light.

   The canvas is 300 x 470, which is the 1.56 portrait the section
   needs to stand beside the ladder. Geometry constants are at the top
   because every face is derived from them: change W or DX and the
   whole block stays square.
   ============================================================ */

const W = 62; /* column width */
const DX = 22; /* depth, to the right */
const DY = -14; /* depth, up the page */
const BASE = 408; /* the ground line */
const COLS = [
  { x: 36, h: 120 },
  { x: 122, h: 196 },
  { x: 208, h: 286 },
];

const top = (x: number, y: number) =>
  `${x},${y} ${x + DX},${y + DY} ${x + W + DX},${y + DY} ${x + W},${y}`;

const side = (x: number, y: number) =>
  `${x + W},${y} ${x + W + DX},${y + DY} ${x + W + DX},${BASE + DY} ${x + W},${BASE}`;

export function IzRungRise() {
  return (
    <div className="izrr">
      <svg
        className="izrr-svg"
        viewBox="0 0 300 470"
        role="img"
        aria-label="Three columns rising left to right with an orange arrow climbing over them: each rung of the escalation ladder is taken after the one below it."
      >
        <defs>
          {/* Front faces are lit from above, so the gradient runs down
              into shadow. One gradient per column would be identical
              three times; the taller block simply shows more of it. */}
          <linearGradient id="izrr-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--izrr-f1)" />
            <stop offset="1" stopColor="var(--izrr-f2)" />
          </linearGradient>
          <linearGradient id="izrr-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--accent)" stopOpacity="0.95" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0.55" />
          </linearGradient>
          <filter id="izrr-soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="izrr-contact" x="-60%" y="-120%" width="220%" height="340%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* the ground each block stands on: a contact shadow, darkest
            where the block meets it and gone within half a width */}
        <g filter="url(#izrr-contact)" className="izrr-ground">
          {COLS.map((c) => (
            <ellipse key={c.x} cx={c.x + W / 2 + DX / 2} cy={BASE + 5} rx={W * 0.72} ry="9" />
          ))}
        </g>

        {COLS.map((c, i) => {
          const y = BASE - c.h;
          return (
            <g className="izrr-col" key={c.x} style={{ ["--i" as string]: i }}>
              {/* the bloom, under the solid, so a lit column reads as
                  glowing rather than as painted orange */}
              <rect
                className="izrr-bloom"
                x={c.x - 6}
                y={y - 6}
                width={W + DX + 12}
                height={c.h + 12}
                rx="10"
                fill="var(--accent)"
                filter="url(#izrr-soft)"
              />

              <rect className="izrr-front" x={c.x} y={y} width={W} height={c.h} fill="url(#izrr-front)" />
              <polygon className="izrr-top" points={top(c.x, y)} fill="var(--izrr-top)" />
              <polygon className="izrr-side" points={side(c.x, y)} fill="var(--izrr-side)" />

              {/* the travelling light: the same three faces again, in
                  accent, faded up and down in turn */}
              <g className="izrr-lit">
                <rect x={c.x} y={y} width={W} height={c.h} fill="url(#izrr-glow)" />
                <polygon points={top(c.x, y)} fill="var(--accent)" opacity="0.72" />
                <polygon points={side(c.x, y)} fill="var(--accent)" opacity="0.5" />
              </g>
            </g>
          );
        })}

        {/* The arrow clears every top face and keeps climbing past the
            last one: the ladder has a rung above the drawing. */}
        <g className="izrr-arrow">
          <path
            d="M20 278 C 70 270, 90 222, 132 182 C 174 140, 196 114, 252 60"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* The head is solved, not eyeballed: the tail arrives on the
              up-right diagonal, so the tip sits 34 units along it and the
              two base corners 15 either side on the perpendicular. An
              arrowhead a few degrees off its own line is the thing that
              makes a drawing look traced. */}
          <polygon points="276,36 262.6,70.6 241.4,49.4" fill="var(--accent)" />
        </g>
      </svg>
    </div>
  );
}
