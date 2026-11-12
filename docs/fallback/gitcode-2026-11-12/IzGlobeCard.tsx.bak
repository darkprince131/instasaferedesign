"use client";

import { useId } from "react";

import { STAGE, arcTo, globeVars } from "./gitcode-globe";
import { IzGlobe } from "./IzGlobe";

/* ============================================================
   IzGlobeCard — "Put it on the internet."

   THE WHOLE PLANET, with air around it, and the code above it. The
   card beside this one shows a horizon; this one shows all of it,
   and the difference is the argument — "put it on the internet"
   means the whole of it is reachable, so the whole of it is in
   frame. Arcs spring off the surface to reach the code.
   One leaves every half-second or so and it never stops, because
   that is the claim: a server on the internet is not reached once,
   it is reached continuously, by whoever is looking.

   THE ARCS ARE GREAT CIRCLES, not pointers. Each one leaves the
   surface along the sphere's own radius before it turns toward the
   code — see `arcTo` in gitcode-globe.ts for why that single control
   point is the difference between this and seven lines converging on
   a box. Their heights are all different, so the set reads as a
   network rather than as a fan.

   NO LANDING DOTS. The globe already carries ~3,000 of its own and
   they ARE the land. A second dot vocabulary made "a connection" and
   "Brazil" look like the same kind of mark.

   THE LINE IS DRAWN, NOT DASHED. A travelling dash says data is
   flowing along an established route. What this shows is somebody
   REACHING the server, so the arc draws itself, holds while the
   connection stands, and goes.

   Two of the seven are `--deny`. On this page, in this section,
   accent is not InstaSafe — it has not been introduced yet — it is
   ordinary traffic. Two inks say "most of this is fine and some of
   it is not" in a way one ink cannot.
   ============================================================ */

/** Where each arc leaves the surface (degrees clockwise from the top
    of the silhouette) and how far out it springs before it turns.
    Hand-placed, not generated: the spread across the visible rim and
    the variety of heights are the composition. */
const ARCS: { deg: number; lift: number; bad?: boolean }[] = [
  { deg: -100, lift: 11 },
  { deg: -70, lift: 21, bad: true },
  { deg: -42, lift: 13 },
  { deg: -12, lift: 23 },
  { deg: 18, lift: 12 },
  { deg: 48, lift: 20, bad: true },
  { deg: 80, lift: 14 },
];

const PLATE = 20;
const PLATE_CY = 13;
/** where the arcs converge: the plate's lower edge */
const TARGET = { x: STAGE.w / 2, y: PLATE_CY + PLATE / 2 };

export function IzGlobeCard() {
  const uid = useId().replace(/:/g, "");

  return (
    <div className="izgc" style={{ ["--ar" as string]: `${STAGE.w} / ${STAGE.h}` }}>
      <div className="izgc-globe" style={globeVars("whole")}>
        <IzGlobe />
      </div>

      {/* `pointer-events: none` throughout, so the globe underneath
          keeps its own drag and hover. */}
      <svg
        className="izgc-rays"
        viewBox={`0 0 ${STAGE.w} ${STAGE.h}`}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          {/* The arcs glow, faintly. In the reference these are light
              seen from space, and a flat hairline does not read that
              way — but the glow is a blurred COPY under the line, not
              a shadow on it, so the line itself stays a hairline. */}
          <filter id={`izgc-glow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>

        <g className="izgc-arcs">
          {ARCS.map(({ deg, lift, bad }, i) => {
            const d = arcTo("whole", deg, TARGET, lift);
            return (
              <g key={deg} className="izgc-arc" data-bad={bad ? "1" : undefined} style={{ ["--i" as string]: i }}>
                <path className="izgc-halo" d={d} pathLength="1" filter={`url(#izgc-glow-${uid})`} />
                <path className="izgc-line" d={d} pathLength="1" />
              </g>
            );
          })}
        </g>

        {/* The code plate. Square, and the glyph inside is the one
            orange thing in the drawing: it is what everything on the
            surface is reaching for. */}
        <g className="izgc-plate">
          <rect x={STAGE.w / 2 - PLATE / 2} y={PLATE_CY - PLATE / 2} width={PLATE} height={PLATE} rx="2.5" />
          <text x={STAGE.w / 2} y={PLATE_CY + 3.2} textAnchor="middle">
            &lt;/&gt;
          </text>
        </g>
      </svg>
    </div>
  );
}
