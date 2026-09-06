/* bake-plates.mjs — turn the traced industry plate SVGs into the files
   the hero actually loads.

   The tracer hands over one SVG per industry (`<name>-plate.svg`) with:
     • a C2PA <metadata> manifest (~8 KB of base64 provenance),
     • a full-bleed <rect> filled with var(--plate-field, #000),
     • five tonal <path>s, class t0 (bright) … t4 (faintest hatch), all
       stroked var(--plate-ink, #fff), inside <g id="ink">, drawn twice —
       once blurred at 30 % for the glow, once crisp.

   The hero loads the plate as an <img>, so CSS custom properties never
   reach it and both var() fallbacks would win: black field, white ink.
   This script therefore:
     1. drops the field rect — the section paints the industry colour
        behind a transparent plate, which is what "recolour" means here;
     2. strips the metadata and the c2pa namespace;
     3. optionally scales the stroke-opacity of t3/t4 (--dim=0.7) for a
        plate that reads too busy at hero scale — the tracer's own
        suggested knob, applied at bake time instead of in CSS;
     4. with --noglow, drops the tracer's blurred duplicate of the ink
        (`<use href="#ink" filter="url(#pg)">` + the filter def), so
        the file is plain geometry. NOT used for the shipped plates:
        the hero uses the plate as a CSS mask and a CDP frame-time
        probe (scratch cdp.mjs pattern, software + GPU raster, nav
        solid, four scroll offsets) showed identical 16–18 ms frames
        with and without the blur. Kept as the escape hatch if a real
        device ever struggles.
   Ink stays white. The hero is white-on-field in both themes.

   Usage:
     node lib/scripts/bake-plates.mjs <dir-with-*-plate.svg> [--dim=0.75] [--noglow]
   Writes public/industries/hero/<industry>.svg and prints the viewBox
   size each one needs in industry-hero-data.ts. */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const args = process.argv.slice(2);
const inDir = args.find((a) => !a.startsWith("--"));
if (!inDir) {
  console.error("usage: node lib/scripts/bake-plates.mjs <dir> [--dim=0.75]");
  process.exit(1);
}
const dimArg = args.find((a) => a.startsWith("--dim="));
const dim = dimArg ? Number(dimArg.slice(6)) : 1;
const noglow = args.includes("--noglow");

const OUT = path.join("public", "industries", "hero");
/* tracer basename → hero basename (the `plate` field in the data file) */
const NAMES = { bfsi: "banking", itites: "it-ites" };

fs.mkdirSync(OUT, { recursive: true });

for (const f of fs.readdirSync(inDir).filter((n) => n.endsWith("-plate.svg")).sort()) {
  const src = fs.readFileSync(path.join(inDir, f), "utf8");
  const base = f.replace(/-plate\.svg$/, "");
  const name = NAMES[base] ?? base;

  let svg = src
    .replace(/<metadata>[\s\S]*?<\/metadata>/, "")
    .replace(/\s+xmlns:c2pa="[^"]*"/, "")
    .replace(/<rect[^>]*fill="var\(--plate-field[^"]*"[^>]*\/>\s*/, "");

  if (noglow) {
    svg = svg
      .replace(/<defs><filter id="pg"[\s\S]*?<\/filter><\/defs>\s*/, "")
      .replace(/<use href="#ink" filter="url\(#pg\)"[^>]*\/>\s*/, "");
  }

  if (dim !== 1) {
    svg = svg.replace(/(<path class="t[34]"[^>]*stroke-opacity=")([\d.]+)(")/g, (_, a, v, b) =>
      `${a}${(Number(v) * dim).toFixed(3)}${b}`,
    );
  }

  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  const out = path.join(OUT, `${name}.svg`);
  fs.writeFileSync(out, svg);
  const gz = zlib.gzipSync(svg).length;
  console.log(
    `${name.padEnd(14)} ${vb[1]}×${vb[2]}  ${(svg.length / 1024).toFixed(0).padStart(4)} KB raw  ${(gz / 1024).toFixed(0).padStart(4)} KB gz`,
  );
}
