/* ============================================================
   AboutGlobeStill — the drawn globe.

   THREE JOBS, ONE DRAWING:
     1. the placeholder painted while the WebGL chunk loads, so the
        cities section reserves its space and never reflows;
     2. the whole globe on a phone, where a rotating canvas buys
        nothing and costs a GPU;
     3. the fallback for anyone whose browser has no WebGL.

   It shows the SAME land field as the canvas — the cells of
   public/maps/world-dots.svg, baked into globe-data.ts — under a
   plain orthographic projection computed at module scope. No
   randomness, no hooks, identical on server and client, and the two
   globes cannot disagree about where the continents are.

   The dots are drawn as zero-length subpaths with a round line cap:
   one <path> per size bucket instead of ~1,300 <circle> elements,
   which is the difference between three DOM nodes and thirteen
   hundred in the static HTML. Colours are `.iz` tokens, so it flips
   with the theme like everything else.
   ============================================================ */

import { CITIES, LAND, LAND_COUNT } from "./globe-data";

const R = 150;
const CX = 168;
const CY = 168;

/* The view is centred just east of India: the HQ dot sits near the
   middle of the disc, and Europe, Africa and South-East Asia are all
   on the visible hemisphere at once. */
const LAT0 = 14;
const LON0 = 66;

const rad = (d: number) => (d * Math.PI) / 180;

/** Orthographic projection. `v` > 0 means the point is on the near
    hemisphere; everything behind is dropped rather than drawn faint,
    because a see-through globe reads as a wireframe, not a planet. */
function project(lat: number, lon: number) {
  const p = rad(lat);
  const l = rad(lon - LON0);
  const p0 = rad(LAT0);
  const v = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  const x = Math.cos(p) * Math.sin(l);
  const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
  return { x: CX + x * R, y: CY - y * R, v };
}

/* ---------- the land field ----------
   Three buckets by how square-on the cell faces the viewer. Dots
   shrink toward the limb; without it the edge of the disc is a hard
   ring of full-size dots and the sphere reads as a flat circle. */
const LAND_BUCKETS: [width: number, d: string][] = [
  [1.5, ""],
  [2.2, ""],
  [2.9, ""],
];
{
  const acc = ["", "", ""];
  for (let i = 0; i < LAND_COUNT; i++) {
    const p = project(LAND[i * 2], LAND[i * 2 + 1]);
    if (p.v <= 0.03) continue;
    const b = p.v > 0.66 ? 2 : p.v > 0.33 ? 1 : 0;
    acc[b] += `M${p.x.toFixed(1)} ${p.y.toFixed(1)}h0`;
  }
  for (let b = 0; b < 3; b++) LAND_BUCKETS[b][1] = acc[b];
}

/* ---------- graticule ---------- */
function arcPath(points: { x: number; y: number; v: number }[]) {
  const out: string[] = [];
  let open = false;
  for (const p of points) {
    if (p.v <= 0) {
      open = false;
      continue;
    }
    out.push(`${open ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
    open = true;
  }
  return out.join(" ");
}

const GRATICULE: string[] = [];
for (let lat = -60; lat <= 60; lat += 30) {
  GRATICULE.push(arcPath(Array.from({ length: 181 }, (_, i) => project(lat, -180 + i * 2))));
}
for (let lon = -180; lon < 180; lon += 30) {
  GRATICULE.push(arcPath(Array.from({ length: 91 }, (_, i) => project(-90 + i * 2, lon))));
}

/* ---------- lit cities ---------- */
const MARKS = CITIES.map((c) => ({ ...c, p: project(c.lat, c.lon) })).filter((c) => c.p.v > 0);
const HQ = MARKS.find((c) => c.tier === "hq")!.p;

export function AboutGlobeStill({ label = true }: { label?: boolean }) {
  return (
    <svg
      className="ab-globe-still"
      viewBox="0 0 336 336"
      role="img"
      aria-label="Globe of the world in dots, showing InstaSafe's Bengaluru headquarters, its Bhubaneswar, Mumbai and Delhi offices, and partner-delivered regions across five continents"
    >
      {/* the body of the planet — this is what stops the far-side land
          showing through and turning the sphere into a wire ball */}
      <circle cx={CX} cy={CY} r={R} fill="var(--ab-globe-fill)" />
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--line)" strokeWidth="1" />

      <g fill="none" stroke="var(--ab-globe-grat)" strokeWidth="0.6">
        {GRATICULE.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      <g fill="none" stroke="var(--ab-globe-dot)" strokeLinecap="round">
        {LAND_BUCKETS.map(([w, d], i) => (
          <path key={i} d={d} strokeWidth={w} />
        ))}
      </g>

      {MARKS.map((c) => {
        const hq = c.tier === "hq";
        const office = c.tier === "office";
        return (
          <g key={c.name}>
            {hq ? <circle cx={c.p.x} cy={c.p.y} r="11" fill="none" stroke="var(--orange)" strokeWidth="1" opacity="0.45" /> : null}
            <circle
              cx={c.p.x}
              cy={c.p.y}
              r={hq ? 4.4 : office ? 3.1 : 2.4}
              fill={hq || office ? "var(--orange)" : "var(--ab-globe-mark)"}
              stroke="var(--ab-globe-fill)"
              strokeWidth="0.9"
              opacity={hq ? 1 : office ? 0.95 : 0.85}
            />
          </g>
        );
      })}

      {/* One label only. The HQ is the claim the section makes; naming
          all eleven turns the drawing into a map legend — and the
          legend is printed under the globe anyway. */}
      {label ? (
        <g>
          <line x1={HQ.x + 6} y1={HQ.y} x2={HQ.x + 26} y2={HQ.y - 20} stroke="var(--orange)" strokeWidth="0.8" opacity="0.6" />
          <text x={HQ.x + 30} y={HQ.y - 22} className="ab-globe-still-tag">
            BENGALURU · HQ
          </text>
        </g>
      ) : null}
    </svg>
  );
}
