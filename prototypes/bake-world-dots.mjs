/* ============================================================
   bake-world-dots.mjs — build-time only. NOT shipped.

   Reads public/maps/world-dots.svg (2,790 land cells on a 16.25-unit
   lattice inside viewBox="0 0 2100 1313") and writes the packed land
   field into components/izpages/about/globe-data.ts, between the
   `@generated:land-dots` markers.

   Packing: each circle is quantised to its lattice cell (max residual
   0.2 SVG units ≈ 0.03° of longitude), then `col * 71 + row` is
   written as a fixed-width base-36 triplet. 2,790 points → 8,370
   ASCII characters, which beats shipping an XML parser and a 107 KB
   SVG to the client.

     node prototypes/bake-world-dots.mjs
   ============================================================ */

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SVG = resolve(root, "public/maps/world-dots.svg");
const TARGET = resolve(root, "components/izpages/about/globe-data.ts");

/* must match the constants in globe-data.ts */
const CELL = 16.25;
const X0 = 46.7;
const Y0 = 75;
const ROWS = 71;

const svg = readFileSync(SVG, "utf8");
const re = /<circle\s+cx="([-0-9.]+)"\s+cy="([-0-9.]+)"/g;

const seen = new Set();
const cells = [];
let m;
let maxResidual = 0;
while ((m = re.exec(svg))) {
  const cx = parseFloat(m[1]);
  const cy = parseFloat(m[2]);
  const col = Math.round((cx - X0) / CELL);
  const row = Math.round((cy - Y0) / CELL);
  maxResidual = Math.max(maxResidual, Math.abs(cx - (X0 + col * CELL)), Math.abs(cy - (Y0 + row * CELL)));
  if (col < 0 || row < 0 || row >= ROWS) throw new Error(`cell out of range: ${col},${row}`);
  const v = col * ROWS + row;
  if (seen.has(v)) continue;
  seen.add(v);
  cells.push(v);
}

if (!cells.length) throw new Error("no circles parsed — did the SVG change shape?");
cells.sort((a, b) => a - b);

const packed = cells.map((v) => v.toString(36).padStart(3, "0")).join("");
if (packed.length !== cells.length * 3) throw new Error("a cell overflowed 3 base-36 digits");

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

console.log(`baked ${cells.length} land cells → ${packed.length} chars (max residual ${maxResidual.toFixed(2)} units)`);
