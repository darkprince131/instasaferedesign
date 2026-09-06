"use client";

import { Fragment } from "react";
import { buildCity, type City } from "./city";
import { CITY_SPECS, type ArtKey } from "./specs";
import "./cityart.css";

/* ============================================================
   CityArt — the industry hero plate, drawn instead of painted.

   WHY THE CACHE. buildCity is pure and seeded, so it returns the same
   ~200 path strings for a given key every time. Memoising it at module
   scope means the eleven cities are generated at most once per
   process, and — because the seed is the route key and the PRNG is
   mulberry32 — the server's markup and the client's first render are
   byte-identical. No hydration warning, no useEffect, no useId.

   LAYERS, BACK TO FRONT
     1  ground grid          the plate's own grid, in projection
     2  row 0 hidden edges   the far row's ghost lines
     3  heat wash            one wide soft ellipse at the horizon, on
                             the side the tallest mass stands on
     4  row 0 ink            visible edges → detail → lit windows
     5  fog A                field colour, thickest at the far ground
     6  row 1 (middle)       same sub-layers, less faded
     7  fog B                weaker, lower
     8  row 2 (near)         full strength
     9  glow                 a blurred copy of ~9% of the visible
                             edges — the ones along the near ground
                             lines, in --accent-d

   WHY THE WASH SPLITS ROW 0 IN TWO. The heat has to sit ON TOP of the
   ghost wireframe (or the far edges scratch through it and it reads as
   a smudge) and UNDER the crisp white silhouettes (or it fogs them).
   That is a slot between two sub-layers of the same row, so row 0 is
   emitted as two groups with the ellipse between them, at full
   strength — inside the row group the 0.6 row opacity would have eaten
   a third of it.

   The fog sits BETWEEN the rows rather than in one global pass,
   because that is the only way three rows of the same drawing read as
   three distances rather than as one flat elevation.

   THEME. Ink is literal white, like the rest of IzIndustryHero — this
   hero is identical on paper and dark (see industry-hero.css). The one
   token is --accent-d, which is per-data-system, not per-theme.
   ============================================================ */

const CACHE = new Map<ArtKey, City>();
function cityFor(id: ArtKey): City {
  let c = CACHE.get(id);
  if (!c) {
    c = buildCity(CITY_SPECS[id], id);
    CACHE.set(id, c);
  }
  return c;
}

/** Path count for one city — used by the build-time check in
    scripts and quotable in review. */
export function cityPathCount(id: ArtKey): number {
  return cityFor(id).paths;
}

const FOG = [
  [
    [0.42, 0],
    [0.66, 0.34],
    [0.77, 0.55],
    [0.9, 0],
  ],
  [
    [0.62, 0],
    [0.82, 0.26],
    [0.93, 0.34],
    [1, 0.06],
  ],
];

export function CityArt({ id, className }: { id: ArtKey; className?: string }) {
  const c = cityFor(id);
  const uid = `izca-${id}`;

  return (
    <svg
      className={className ? `izca ${className}` : "izca"}
      viewBox="0 0 1500 600"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {FOG.map((stops, i) => (
          <linearGradient key={i} id={`${uid}-fog${i}`} className="izca-fogdef" x1="0" y1="0" x2="0" y2="1">
            {stops.map(([o, a]) => (
              <stop key={o} offset={o} stopOpacity={a} />
            ))}
          </linearGradient>
        ))}
        <radialGradient id={`${uid}-heat`} className="izca-heatdef">
          <stop offset="0" stopOpacity="0.28" />
          <stop offset="0.55" stopOpacity="0.115" />
          <stop offset="1" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-blur`} x="-12%" y="-40%" width="124%" height="180%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
      </defs>

      <g className="izca-grid">
        <path d={c.grid} />
      </g>

      {c.rows.map((row, i) => (
        <Fragment key={i}>
          <g className="izca-row" data-row={i}>
            <g className="izca-h">
              {row.map((b, j) => (b.h ? <path key={j} d={b.h} /> : null))}
            </g>
          </g>

          {i === 0 ? (
            <ellipse
              className="izca-heat"
              cx={c.heat.x}
              cy={c.heat.y}
              rx={c.heat.rx}
              ry={c.heat.ry}
              fill={`url(#${uid}-heat)`}
            />
          ) : null}

          <g className="izca-row" data-row={i}>
            <g className="izca-e">
              {row.map((b, j) => (b.e ? <path key={j} d={b.e} /> : null))}
            </g>
            <g className="izca-w">
              {row.map((b, j) => (b.w ? <path key={j} d={b.w} /> : null))}
            </g>
            <g className="izca-lit">
              {row.map((b, j) => (b.l ? <path key={j} d={b.l} /> : null))}
            </g>
          </g>

          {i < 2 ? (
            <rect className="izca-fog" x="0" y="0" width="1500" height="600" fill={`url(#${uid}-fog${i})`} />
          ) : null}
        </Fragment>
      ))}

      <g className="izca-glow" filter={`url(#${uid}-blur)`}>
        {c.glow.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}

export type { ArtKey };
