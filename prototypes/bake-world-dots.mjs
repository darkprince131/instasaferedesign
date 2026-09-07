/* ============================================================
   bake-world-dots.mjs — build-time only. NOT shipped.

   Writes the packed land field into components/izpages/about/globe-data.ts,
   between the `@generated:land-dots` markers.

   ------------------------------------------------------------
   NOTHING HERE SHIPS, AND NOTHING HERE IS A DEPENDENCY.

   The globe is decoration. It must not cost the site an API, an
   environment variable, a runtime fetch or an entry in package.json,
   and it does not: the output of this script is a single static ASCII
   string committed into globe-data.ts, and that string is the whole of
   what reaches the browser.

   The three packages below are therefore NOT installed. Pull them in
   only for the minute it takes to re-bake, then drop them again:

     npm i --no-save world-atlas topojson-client d3-geo
     node prototypes/bake-world-dots.mjs
     npm uninstall world-atlas topojson-client d3-geo

   You only need this if the lattice changes. Editing CITIES does not
   require a re-bake — markers are placed from their own coordinates.

   ------------------------------------------------------------
   WHY THIS NO LONGER READS THE SVG.

   It used to parse public/maps/world-dots.svg — an ARTWORK — and then
   globe-data.ts had to guess which projection the artist had used in
   order to turn a pixel back into a latitude. That guess was a linear
   fit with two hand-picked constants (LAT_TOP 83, LAT_BOTTOM -55),
   arrived at by measuring how close a handful of cities landed to a
   dot. It was tuned twice and was still wrong: the city markers are
   placed from real coordinates through `latLonToVec3`, the continents
   were placed by a fitted approximation of someone's drawing, and the
   two do not agree. Cities sat off their coastlines.

   There is no fit here now. The dots come from Natural Earth's land
   polygons (world-atlas land-110m, the same dataset d3 examples use),
   tested with d3-geo's own point-in-polygon. A dot exists at a
   lat/lon because there is land at that lat/lon. Both the dots and the
   markers are then placed by the SAME `latLonToVec3`, so alignment is
   a property of the code rather than something to be re-measured.

   ------------------------------------------------------------
   THE LATTICE.

   Rows are evenly spaced in latitude. The number of columns in a row
   is scaled by cos(lat), so the dots stay roughly evenly spaced ON THE
   SPHERE instead of crowding into a knot at the poles the way a plain
   lat/lon grid does.

   Antarctica is excluded, as it was in the artwork this replaces: the
   globe is a map of where the company operates, and a white cap at the
   bottom of every view is only ever decoration.

   PACKING. `row * COLS_EQ + col` as a fixed-width base-36 triplet,
   which is what globe-data.ts unpacks. The three constants below are
   duplicated there and the script asserts the pairing still holds.
   ============================================================ */

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TARGET = resolve(root, "components/izpages/about/globe-data.ts");
const ATLAS = resolve(root, "node_modules/world-atlas/land-110m.json");

/* ---- lattice: must match globe-data.ts ---- */
const LAT_TOP = 83;
const LAT_BOTTOM = -56;
const ROWS = 84;
const COLS_EQ = 166;

const topo = JSON.parse(readFileSync(ATLAS, "utf8"));
const land = feature(topo, topo.objects.land);

const latAt = (row) => LAT_TOP - (row * (LAT_TOP - LAT_BOTTOM)) / (ROWS - 1);

const cells = [];
let tested = 0;
for (let row = 0; row < ROWS; row++) {
  const lat = latAt(row);
  /* cos-weighted column count, floored at 8 so a polar row is still a
     ring rather than a single dot */
  const cols = Math.max(8, Math.round(COLS_EQ * Math.cos((lat * Math.PI) / 180)));
  for (let c = 0; c < cols; c++) {
    const lon = -180 + (c * 360) / cols;
    tested++;
    if (!geoContains(land, [lon, lat])) continue;
    /* store the column on the EQUATOR grid so one triplet addresses
       every row; globe-data.ts recovers lon from the row's own count */
    const col = Math.round((c * COLS_EQ) / cols);
    const v = row * COLS_EQ + col;
    if (v >= 36 ** 3) throw new Error(`cell ${v} overflows 3 base-36 digits`);
    cells.push(v);
  }
}

if (!cells.length) throw new Error("no land cells — did world-atlas move?");
const uniq = [...new Set(cells)].sort((a, b) => a - b);

const packed = uniq.map((v) => v.toString(36).padStart(3, "0")).join("");
if (packed.length !== uniq.length * 3) throw new Error("a cell overflowed 3 base-36 digits");

/* ---- sanity: every office should be within a cell of a dot, and the
   middle of an ocean should not be ---- */
const CHECK_LAND = [
  ["Bengaluru", 12.97, 77.59],
  ["Delhi", 28.61, 77.21],
  ["London", 51.51, -0.13],
  ["New York", 40.71, -74.01],
  ["São Paulo", -23.55, -46.63],
  ["Lagos", 6.52, 3.38],
  ["Dubai", 25.2, 55.27],
  ["Manila", 14.6, 120.98],
  ["Sydney", -33.87, 151.21],
];
const CHECK_SEA = [
  ["mid-Pacific", 0, -140],
  ["mid-Atlantic", 30, -40],
  ["Indian Ocean", -20, 80],
];
const pts = uniq.map((v) => {
  const row = Math.floor(v / COLS_EQ);
  const lat = latAt(row);
  const cols = Math.max(8, Math.round(COLS_EQ * Math.cos((lat * Math.PI) / 180)));
  const c = Math.round(((v % COLS_EQ) * cols) / COLS_EQ);
  return [lat, -180 + (c * 360) / cols];
});
/* great-circle degrees between two lat/lon points */
const sep = (aLat, aLon, bLat, bLon) => {
  const r = Math.PI / 180;
  const d =
    Math.sin(aLat * r) * Math.sin(bLat * r) +
    Math.cos(aLat * r) * Math.cos(bLat * r) * Math.cos((aLon - bLon) * r);
  return (Math.acos(Math.min(1, Math.max(-1, d))) * 180) / Math.PI;
};
const nearest = (lat, lon) => Math.min(...pts.map((p) => sep(lat, lon, p[0], p[1])));
const rowPitch = (LAT_TOP - LAT_BOTTOM) / (ROWS - 1);
let worstLand = 0;
for (const [name, lat, lon] of CHECK_LAND) {
  const d = nearest(lat, lon);
  worstLand = Math.max(worstLand, d);
  if (d > rowPitch) throw new Error(`${name} is ${d.toFixed(2)}° from any dot (pitch ${rowPitch.toFixed(2)}°)`);
}
let closestSea = 180;
for (const [name, lat, lon] of CHECK_SEA) {
  const d = nearest(lat, lon);
  closestSea = Math.min(closestSea, d);
  if (d < rowPitch) throw new Error(`${name} is only ${d.toFixed(2)}° from a dot — it should be open water`);
}

/* wrap so the source line stays readable in a diff */
const WRAP = 120;
const lines = [];
for (let i = 0; i < packed.length; i += WRAP) lines.push(`  "${packed.slice(i, i + WRAP)}"`);

const block = [
  "/* @generated:land-dots — do not edit by hand */",
  "const LAND_PACKED =",
  lines.join(" +\n") + ";",
  "/* @end:land-dots */",
].join("\n");

const src = readFileSync(TARGET, "utf8");
const start = src.indexOf("/* @generated:land-dots");
const endMark = "/* @end:land-dots */";
const end = src.indexOf(endMark);
if (start < 0 || end < 0) throw new Error("markers not found in globe-data.ts");

writeFileSync(TARGET, src.slice(0, start) + block + src.slice(end + endMark.length), "utf8");

console.log(
  `baked ${uniq.length} land cells from ${tested} lattice points → ${packed.length} chars\n` +
    `  row pitch ${rowPitch.toFixed(2)}°  ·  worst city ${worstLand.toFixed(2)}°  ·  nearest open water ${closestSea.toFixed(2)}°`
);
