/* bake-lineart.mjs — turn the traced line-art illustrations into the
   files components/lineart/LineArt.tsx inlines.

   The tracer (trace_illus.py, in the user's zips) hands over one SVG
   per illustration with:
     • a C2PA <metadata> manifest (~8 KB of base64 provenance),
     • a full-bleed <rect> filled with var(--illus-field, #0B0C0E) and a
       <pattern id="grid"> drafting grid over it,
     • five tonal <path>s, class t0 (bright) … t4 (faintest hatch), all
       stroked var(--illus-ink), inside <g id="ink">, drawn twice — once
       blurred at 28 % for the glow, once crisp,
     • an <g id="accent"> group in var(--illus-accent) with a glow filter,
     • OCR'd labels as real <text> in var(--illus-label).

   These are INLINED into the page (fetched and injected, see LineArt.tsx)
   so the page's theme tokens can reach them. Two things follow:

     1. IDs collide. Every plate ships `#ink`, `#grid`, `#glow`, `#soft`,
        `#accent`; two plates on one page and `<use href="#ink">` picks
        the wrong one. Every id is prefixed `la-<slug>-`.
     2. var() inside a presentation attribute is unreliable across
        browsers (illustrations.css carries the same warning), so every
        `stroke="var(--illus-…)"` / `fill="var(--illus-…)"` becomes a
        class — la-ink, la-label, la-accent, la-grid … — and lineart.css
        paints them from iz-system.css tokens. The field rect is dropped:
        the page surface IS the field, which is what makes the plate
        theme-aware.

   The OCR is good but not perfect; FIXES below corrects the labels the
   review sheets showed wrong ("SESSTON", "FLGOR", "30,9000 USERS" — the
   last one also a vanity number, which the site never publishes). Text
   keeps its `textLength`, so a corrected string still fills the same box.

   Usage:
     node lib/scripts/bake-lineart.mjs <dir> [<dir> …]
   Reads every *.svg in the given directories (review PNGs and the tracer
   script are ignored), writes public/lineart/<slug>.svg, prints one
   line per plate with the viewBox and gzip size — paste the sizes into
   components/lineart/plates.ts if a new plate is added. */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const dirs = process.argv.slice(2);
if (!dirs.length) {
  console.error("usage: node lib/scripts/bake-lineart.mjs <dir> [<dir> …]");
  process.exit(1);
}
const OUT = path.join(process.cwd(), "public", "lineart");
fs.mkdirSync(OUT, { recursive: true });

/* label text corrections, exact-match on the <text> content.
   null = drop the label (OCR noise: a stray "oN", "(7,"). */
const FIXES = {
  "armoured-porch": { 209: "2004", pass: "PASS" },
  "browser-chassis": { "(7,": null },
  "know-have-are": { "DIAGRAM 92": "DIAGRAM 02" },
  "master-switch": { "STATUS. REVOKED": "STATUS: REVOKED" },
  "named-cards-vault": { AYLop: "AYLOR" },
  "two-corridors": {
    96: "06",
    36: "06",
    "FLOOR 9S": "FLOOR 05",
    "FLOOR O02": "FLOOR 02",
    FLGOR: "FLOOR",
    JNRESTRICTED: "UNRESTRICTED",
    oN: null,
  },
  "six-dial-control": { "100.": "100", 1007: "100" },
  "phish-dead-end": { "FACTOR OF": "FACTOR 2 OF" },
  "hdr-education": { "30,9000 USERS": "ALL USERS" },
  "hdr-energy": { "FIELD SU8STATION": "FIELD SUBSTATION" },
  "hdr-fintech": { OLicy: "OLICY" },
  "hdr-government": { SESSTON: "SESSION" },
  "hdr-insurance": { OEVICE: "DEVICE", "THIRO PARTY": "THIRD PARTY", RESIDENC: "RESIDENCY" },
  "one-front-desk": { oN: null },
};


/* ---------- per-label tuning, by index in the file's <text> order ----------
   Decided from the numbered label sheets (scratch label-sheet.mjs) on
   2026-09-06. Three kinds of fix:
     plane  — the OCR always writes a label flat; some sit on a drawn
              surface. "up"/"down" = isometric wall (baseline ±30°, glyphs
              stay vertical, a shear); a number = a mild tilt in degrees
              (a panel face, a card in a bin). The text's left end is the
              anchor; textLength is stretched by 1/cos so the on-screen
              extent still matches the box the OCR measured.
     size   — the OCR box height included the glow, so a bold or lit
              label came out up to 2.7× its neighbours (HARDWARE KEY,
              INFRA, HAVE). Set to the traced neighbour's size. The bottom
              plaques (DPDP · HIPAA, NPCI · PCI DSS …) are 21.
     dy     — a baseline nudge in sheet units, for a label whose corrected
              size left it sitting high or low against its traced neighbour.
     drop   — fragments the OCR kept from words it half-read ("-4", "2)",
              "10", the "95"/"19" of CLNT-0095/0119).
   Indices are the position AFTER the FIXES pass above (which can delete
   labels), i.e. the order in the previously baked file. */
const TUNE = {
  "hdr-nbfc": { plane: { 0: "up", 2: "up", 6: "up", 7: "up" }, size: { 0: 17, 2: 15, 6: 17, 7: 17, 9: 14.1, 15: 21 } },
  "named-cards-vault": { plane: { 4: "up", 5: -18 }, size: { 4: 15, 5: 12 } },
  "armoured-porch": { plane: { 0: "down", 1: "up" }, size: { 0: 20 } },
  "six-dial-control": { plane: { 0: -8, 1: -8, 2: -8, 3: -8, 4: -8, 5: -8, 6: -8, 7: -8, 8: -8, 9: -8 }, size: { 0: 22, 1: 22, 3: 22, 4: 22 } },
  "hdr-fintech": { plane: { 0: "up" }, size: { 0: 14, 6: 21 }, dy: { 0: 4 } },
  "hdr-itites": { drop: [0, 2], plane: { 1: 12 }, size: { 1: 14, 10: 21 }, text: { 1: "CLNT-0139" } },
  "hdr-insurance": { drop: [2] },
  "hdr-energy": { size: { 30: 21, 31: 21 }, dy: { 31: -8 } },
  "hdr-healthcare": { drop: [11], text: { 14: "ACTIVE" }, size: { 23: 21 } },
  "hdr-manufacturing": { size: { 11: 14.1, 13: 21 } },
  "hdr-bpo": { size: { 3: 21 } },
  "hdr-education": { drop: [2], size: { 6: 12.8, 13: 12.8, 16: 21 } },
  "hdr-government": {
    size: { 0: 15, 1: 15, 2: 15, 3: 15, 4: 15, 5: 15, 6: 15, 7: 15, 8: 15, 9: 15, 10: 15, 12: 15, 13: 15, 15: 15, 16: 15, 17: 15, 18: 15, 20: 15, 21: 12.8, 24: 12.8, 25: 12.8, 28: 21 },
  },
  "vault-grade-gate": { size: { 0: 17.9, 3: 17.9 } },
  "know-have-are": { size: { 2: 23 } },
  "platform-cutaway-tower": { size: { 0: 16, 3: 16, 8: 16 } },
  "browser-chassis": { size: { 1: 17, 2: 17, 3: 17, 5: 17, 6: 17 } },
  "phish-dead-end": { size: { 0: 15.4, 4: 15.4, 7: 15.4, 8: 15.4 } },
  "master-switch": { drop: [0] },
  "mfa-everywhere": { size: { 0: 16 } },
  "dark-city": { size: { 0: 16, 1: 16 } },
  "dark-pipeline": { size: { 0: 16 } },
  "access-corridor-city": { size: { 0: 17, 1: 17 } },
  "one-front-desk": { size: { 1: 15.4 } },
};

/* mono advance ≈ 0.6em: when the natural run fits the OCR box, let the
   spacing take up the difference instead of stretching the glyphs — a
   plaque is letter-spaced caps, a label is not a rubber band */
function tuneLabels(svg, slug) {
  const t = TUNE[slug] || {};
  let i = -1;
  return svg.replace(/<text ([^>]*)>([^<]*)<\/text>/g, (all, attrs, txt) => {
    i++;
    if (t.drop && t.drop.includes(i)) return "";
    const get = (k) => { const m = attrs.match(new RegExp(` ${k}="([^"]+)"`)); return m ? m[1] : null; };
    const set = (k, v) => { attrs = attrs.match(new RegExp(` ${k}="`)) ? attrs.replace(new RegExp(` ${k}="[^"]*"`), ` ${k}="${v}"`) : attrs + ` ${k}="${v}"`; };
    let x = +get("x"), y = +get("y"), fs = +get("font-size"), tl = +get("textLength");
    if (t.text && t.text[i] != null) txt = t.text[i];
    if (t.size && t.size[i] != null && t.size[i] !== fs) {
      const nfs = t.size[i];
      y = +(y - (fs - nfs) * 0.35).toFixed(1);
      fs = nfs; set("font-size", fs); set("y", y);
    }
    if (t.dy && t.dy[i]) { y = +(y + t.dy[i]).toFixed(1); set("y", y); }
    const plane = t.plane ? t.plane[i] : undefined;
    if (plane !== undefined) {
      let tf, ntl = tl, y0 = y;
      if (typeof plane === "number") {
        ntl = tl / Math.cos((plane * Math.PI) / 180);
        tf = `rotate(${plane} ${x} ${y})`;
      } else {
        const b = plane === "up" ? -0.5 : 0.5;
        const run = Math.max(tl - 0.5 * fs, fs);
        ntl = run / 0.866;
        if (plane === "down") { y0 = +(y - 0.577 * run).toFixed(1); set("y", y0); }
        tf = `translate(${x} ${y0}) matrix(0.866 ${b} 0 1 0 0) translate(${-x} ${-y0})`;
      }
      tl = +ntl.toFixed(1); set("textLength", tl); set("transform", tf);
    }
    const natural = 0.6 * fs * txt.length;
    if (natural <= tl * 1.02) set("lengthAdjust", "spacing");
    return `<text ${attrs}>${txt}</text>`;
  });
}

/* var(--illus-x, …) → class name, by attribute */
const VAR_CLASS = {
  "stroke:ink": "la-ink",
  "fill:ink": "la-ink-fill",
  "stroke:accent": "la-accent",
  "fill:accent": "la-accent-fill",
  "fill:label": "la-label",
  "stroke:label": "la-label-stroke",
  "stroke:grid": "la-grid",
  "stroke:green": "la-green",
  "stroke:field": "la-erase",
};

function retag(tag, slug) {
  /* one opening tag: pull the var() colour attrs out into classes,
     namespace ids and references, drop the label font attribute */
  const m = tag.match(/^<([a-zA-Z]+)([\s\S]*?)(\/?)>$/);
  if (!m) return tag;
  const [, name, attrsRaw, selfClose] = m;
  let attrs = attrsRaw;
  const add = [];

  attrs = attrs.replace(
    /\s(stroke|fill)="var\(--illus-([a-z]+),[^"]*\)"/g,
    (all, prop, token) => {
      const cls = VAR_CLASS[`${prop}:${token}`];
      if (!cls) return all;
      add.push(cls);
      return "";
    }
  );
  if (add.includes("la-grid")) {
    /* the pattern path: opacity comes from CSS now, per theme */
    attrs = attrs.replace(/\sstroke-opacity="[^"]*"/, "");
  }
  /* The ink paths sit in <defs> and are drawn through <use>. Document
     selectors never reach a <use>'s cloned content — only INHERITED
     properties flow in — so the colour class goes on the <use> itself
     and the stroke-less clones inherit it. (Measured: with the class
     only on the paths, every plate rendered accent and labels and no
     ink at all.) */
  if (name === "use") add.push("la-ink");
  if (name === "use" && /filter="url\(#/.test(attrs)) add.push("la-halo");
  if (name === "rect" && /fill="url\(#grid\)"/.test(attrs)) add.push("la-gridrect");
  if (name === "g" && /\sfont-family=/.test(attrs)) {
    attrs = attrs.replace(/\sfont-family="[^"]*"/, "");
    add.push("la-labels");
  }

  /* namespace */
  attrs = attrs
    .replace(/\sid="([^"]+)"/g, (_, id) => ` id="la-${slug}-${id}"`)
    .replace(/href="#([^"]+)"/g, (_, id) => `href="#la-${slug}-${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#la-${slug}-${id})`);

  if (add.length) {
    if (/\sclass="/.test(attrs)) {
      attrs = attrs.replace(/\sclass="([^"]*)"/, (_, c) => ` class="${c} ${add.join(" ")}"`);
    } else {
      attrs = ` class="${add.join(" ")}"` + attrs;
    }
  }
  return `<${name}${attrs}${selfClose}>`;
}

const results = [];
for (const dir of dirs) {
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".svg")) continue;
    const slug = file.replace(/\.svg$/, "");
    let s = fs.readFileSync(path.join(dir, file), "utf8");
    const before = s.length;

    /* 1. provenance blob + its namespace */
    s = s.replace(/<metadata>[\s\S]*?<\/metadata>/, "").replace(/\s+xmlns:c2pa="[^"]*"/, "");

    /* 2. the field rect goes; the page paints the field */
    s = s.replace(/<rect width="\d+" height="\d+" fill="var\(--illus-field,[^"]*\)"\/>/, "");

    /* 3. root attributes */
    const vb = s.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
    s = s.replace(
      /^<svg([^>]*)class="illus"([^>]*)>/,
      `<svg$1class="iz-plate-svg"$2 preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">`
    );

    /* 4. labels: fixes, then the per-tag pass */
    const fixes = FIXES[slug] || {};
    s = s.replace(/(<text[^>]*>)([^<]*)(<\/text>)/g, (all, open, txt, close) => {
      if (!(txt in fixes)) return all;
      const to = fixes[txt];
      return to === null ? "" : `${open}${to}${close}`;
    });

    /* 5. every opening tag */
    s = s.replace(/<(?:path|text|g|use|rect|pattern|filter|circle|line|polyline|polygon|ellipse)\b[^>]*>/g, (t) =>
      retag(t, slug)
    );

    /* 6. per-label tuning: planes, sizes, drops (see TUNE) */
    s = tuneLabels(s, slug);

    /* tidy: collapse blank lines left by removed elements */
    s = s.replace(/\n{2,}/g, "\n").trim() + "\n";

    fs.writeFileSync(path.join(OUT, `${slug}.svg`), s);
    const gz = zlib.gzipSync(s).length;
    const labels = (s.match(/<text/g) || []).length;
    results.push({ slug, w: vb[2], h: vb[3], before, after: s.length, gz, labels });
  }
}

results.sort((a, b) => a.slug.localeCompare(b.slug));
for (const r of results) {
  console.log(
    `${r.slug.padEnd(26)} ${String(r.w).padStart(4)}×${String(r.h).padEnd(4)}  ${(r.before / 1024).toFixed(0).padStart(4)} → ${(r.after / 1024).toFixed(0).padStart(4)} KB  gz ${(r.gz / 1024).toFixed(0).padStart(3)} KB  labels ${r.labels}`
  );
}
console.log(`\n${results.length} plates → public/lineart/`);
