/* ============================================================
   BAKE THE BRAND KIT  —  node lib/scripts/bake-brand-kit.mjs

   One command turns the six master SVGs in public/brand into every
   raster anyone outside the design folder actually asks for: logos for
   a slide, logos for a banner, and — the request that comes round every
   single month — a logo small enough to paste into an email signature.

   WHY THE SVG IS THE MASTER AND THE OLD PNGs ARE NOT.
   The lockups were re-exported as outlined paths in August after the
   live-type versions clipped on Android (see the brand memory). Those
   outlined SVGs are now the only files that are resolution-free AND
   render the same everywhere, so every PNG here is rendered FROM them
   rather than resampled from a 2026 raster. The original glossy-sphere
   rasters are still shipped, under original/, because they are what the
   Google Business Profile and years of decks already carry — but they
   are the archive, not the source.

   EMAIL IS A SEPARATE PROBLEM FROM THE WEB.
   Mail clients do not render SVG. Outlook on Windows ignores CSS sizing
   and uses the file's pixel width, so an email logo has to BE the right
   size rather than be told it. And Outlook's dark mode inverts the
   background behind a transparent PNG without touching the artwork, so
   a transparent dark-ink logo disappears. Hence four email files, not
   one: transparent, white-ink, flattened-on-white, and a square mark.

   Everything is written into public/brand and committed, the way
   bake-lineart and bake-plates do it, so a static export carries the
   kit without this script having to run in CI.
   ============================================================ */

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { zipSync } from "./zip-lib.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");
const BRAND = join(ROOT, "public", "brand");

/* InstaSafe orange and purple, straight off the master SVGs. Written
   down here only so the README the script emits can quote them. */
const ORANGE = "#F06823";
const PURPLE = "#652C8F";

/* ---------- rendering ---------- */

/** The SVGs carry a viewBox and no width/height, so the aspect ratio has
    to come out of the viewBox before we can ask for an exact pixel width. */
function viewBox(file) {
  const m = readFileSync(file, "utf8").match(/viewBox="([\d.\s-]+)"/);
  if (!m) throw new Error(`no viewBox in ${file}`);
  const [, , w, h] = m[1].trim().split(/\s+/).map(Number);
  return { w, h };
}

/** Render one master SVG to an exact pixel width.
    librsvg rasterises at `density` DPI against a 72dpi document, so we
    ask for roughly twice the pixels we want and let lanczos bring it
    down — rendering straight at the target leaves the thin 3px rings in
    the mark visibly ragged. */
async function renderPng(svg, width, { flattenWhite = false } = {}) {
  const vb = viewBox(svg);
  const density = Math.min(2400, Math.max(72, Math.ceil((72 * width * 2) / vb.w)));
  let pipe = sharp(svg, { density }).resize({ width, kernel: "lanczos3" });
  if (flattenWhite) pipe = pipe.flatten({ background: "#ffffff" });
  /* Palette PNG. A logo is a handful of inks plus antialiasing, so 256
     indexed colours is lossless to the eye and roughly a quarter of the
     bytes of truecolour. dither 0 because gradients are not involved and
     dithering only adds noise to a flat fill. */
  return pipe.png({ palette: true, colours: 256, dither: 0, compressionLevel: 9, effort: 10 }).toBuffer();
}

/** Re-encode an existing raster through the same palette squeeze. */
async function squeezePng(src, width) {
  return sharp(src)
    .resize({ width, kernel: "lanczos3", withoutEnlargement: true })
    .png({ palette: true, colours: 256, dither: 0, compressionLevel: 9, effort: 10 })
    .toBuffer();
}

/* ---------- what gets built ---------- */

const LOCKUPS = ["color", "black", "white"];
const MARKS = ["color", "black", "white"];
const LOCKUP_WIDTHS = [400, 800, 1600];
const MARK_WIDTHS = [256, 512, 1024];

/* The glossy-sphere rasters that predate the vector masters. They live in
   brand-src/ rather than public/, where they used to sit under their 2026
   export filenames — which meant the site answered on
   /InstaSafe%20Light%20Bg%20Horizontal%20(2).png. Same name on both sides
   now; the baker only recompresses them. */
const ORIGINALS = [
  "instasafe-lockup-glossy-light.png",
  "instasafe-lockup-glossy-dark.png",
  "instasafe-mark-glossy.png",
];

/* 360px wide is 2× a 180px signature block — the width Gmail, Outlook and
   Apple Mail all render without reflowing a three-line signature. */
const EMAIL_W = 360;

const written = [];
function put(relPath, buf) {
  const abs = join(BRAND, relPath);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, buf);
  written.push([relPath, buf.length]);
  return buf;
}

async function build() {
  if (!existsSync(join(BRAND, "instasafe-lockup-color.svg"))) {
    console.error("public/brand is missing the master SVGs. Nothing to bake.");
    process.exit(1);
  }

  /* --- PNG renders of every master, three sizes each --- */
  for (const ink of LOCKUPS) {
    const svg = join(BRAND, `instasafe-lockup-${ink}.svg`);
    for (const w of LOCKUP_WIDTHS) {
      put(`png/instasafe-lockup-${ink}-${w}.png`, await renderPng(svg, w));
    }
  }
  for (const ink of MARKS) {
    const svg = join(BRAND, `instasafe-mark-${ink}.svg`);
    for (const w of MARK_WIDTHS) {
      put(`png/instasafe-mark-${ink}-${w}.png`, await renderPng(svg, w));
    }
  }

  /* --- the email signature set --- */
  const lockColor = join(BRAND, "instasafe-lockup-color.svg");
  const lockWhite = join(BRAND, "instasafe-lockup-white.svg");
  const markColor = join(BRAND, "instasafe-mark-color.svg");

  /* The drop-in file. Transparent, 360px, for a light signature. */
  put("instasafe-email-logo.png", await renderPng(lockColor, EMAIL_W));
  /* For anyone whose client refuses to resize: already at display size. */
  put("instasafe-email-logo@1x.png", await renderPng(lockColor, EMAIL_W / 2));
  /* White ink, for a signature set on a dark band. */
  put("instasafe-email-logo-white.png", await renderPng(lockWhite, EMAIL_W));
  /* Flattened onto white. This is the one to use when the recipient may
     be on Outlook dark mode: the white rectangle keeps the dark "Cloud.
     Secure. Instant." line readable instead of letting Outlook paint a
     near-black panel behind it. */
  put("instasafe-email-logo-onwhite.png", await renderPng(lockColor, EMAIL_W, { flattenWhite: true }));
  /* Square mark for the compact one-line signature and for avatars. */
  put("instasafe-email-mark.png", await renderPng(markColor, 128));

  /* --- the glossy originals, renamed and squeezed --- */
  for (const name of ORIGINALS) {
    const abs = join(ROOT, "brand-src", name);
    if (!existsSync(abs)) {
      console.warn(`  (skipped ${name}: brand-src/${name} is not in the repo)`);
      continue;
    }
    put(`original/${name}`, await squeezePng(abs, 1600));
  }

  /* --- the README that travels with the kit --- */
  put("README.md", Buffer.from(readme(), "utf8"));

  /* --- the recognition marks, as their OWN zip ---
     Not folded into the logo kit. That file is handed to partners as
     "the InstaSafe logo", and bundling other companies' trademarks into
     it is how one of them ends up on a page nobody cleared. The paths
     are read out of marks.ts so the page and the archive cannot
     disagree about what the set is. */
  const marksSrc = readFileSync(join(ROOT, "components", "izpages", "brand", "marks.ts"), "utf8");
  const markPaths = [...marksSrc.matchAll(/src:\s*"(\/[^"]+)"/g)].map((m) => m[1]);
  if (!markPaths.length) {
    console.error("marks.ts yielded no paths. The regex and the file have gone out of step.");
    process.exit(1);
  }
  const markEntries = [];
  const missing = [];
  /* THE SAME FILE IS LISTED TWICE ON PURPOSE. The Gartner wordmark is
     both an analyst mark and a review-platform mark, and the page shows
     it under both headings. Flattened to a basename that became two zip
     entries called gartner.svg, where the second shadows the first in
     most unzippers. De-duplicated here: identical bytes collapse to one
     entry, and a genuine basename clash between DIFFERENT files keeps
     its folder so neither is lost. */
  const seen = new Map();
  for (const rel of markPaths) {
    const abs = join(ROOT, "public", rel.replace(/^\//, ""));
    if (!existsSync(abs)) {
      missing.push(rel);
      continue;
    }
    const data = readFileSync(abs);
    const base = rel.split("/").pop();
    const prior = seen.get(base);
    if (prior) {
      if (prior.equals(data)) continue;
      markEntries.push({
        name: `instasafe-recognition/${rel.split("/").slice(-2).join("-")}`,
        data,
      });
      continue;
    }
    seen.set(base, data);
    markEntries.push({ name: `instasafe-recognition/${base}`, data });
  }
  /* FAIL rather than ship a zip with a hole in it. A mark renamed or
     deleted under public/logos would otherwise produce an archive that
     is quietly short, and a page linking a 404. */
  if (missing.length) {
    console.error("marks.ts points at files that are not on disk:");
    for (const m of missing) console.error("  " + m);
    process.exit(1);
  }
  markEntries.push({ name: "instasafe-recognition/README.md", data: Buffer.from(marksReadme(markPaths), "utf8") });
  writeFileSync(join(BRAND, "instasafe-recognition-marks.zip"), zipSync(markEntries));

  /* --- one zip of the lot --- */
  const entries = [];
  const walk = (dir, prefix) => {
    for (const f of readdirSync(dir).sort()) {
      const abs = join(dir, f);
      if (f === "vendors" || f.endsWith(".zip")) continue;
      if (statSync(abs).isDirectory()) walk(abs, `${prefix}${f}/`);
      else entries.push({ name: `${prefix}${f}`, data: readFileSync(abs) });
    }
  };
  walk(BRAND, "instasafe-brand/");
  writeFileSync(join(BRAND, "instasafe-brand-kit.zip"), zipSync(entries));

  /* --- report --- */
  const total = written.reduce((n, [, b]) => n + b, 0);
  for (const [p, b] of written) console.log(`  ${p.padEnd(44)} ${(b / 1024).toFixed(1).padStart(7)} KB`);
  const zipKb = statSync(join(BRAND, "instasafe-brand-kit.zip")).size / 1024;
  console.log(`\n${written.length} files, ${(total / 1024).toFixed(0)} KB → ${relative(ROOT, BRAND)}`);
  console.log(`instasafe-brand-kit.zip         ${zipKb.toFixed(0).padStart(4)} KB  (${entries.length} entries)`);
  const mKb = statSync(join(BRAND, "instasafe-recognition-marks.zip")).size / 1024;
  console.log(`instasafe-recognition-marks.zip ${mKb.toFixed(0).padStart(4)} KB  (${markEntries.length} entries)`);
}

function readme() {
  return `# InstaSafe brand assets

Everything in this folder is the current InstaSafe logo. Take what you
need; nothing here needs permission to use in an InstaSafe context.

Download the lot: \`instasafe-brand-kit.zip\`
Online: https://instasafe.com/brand/

## Which file

| You are making | Use |
|---|---|
| A web page, an SVG-capable design tool | \`instasafe-lockup-color.svg\` |
| A slide, a document, a banner | \`png/instasafe-lockup-color-800.png\` |
| An email signature | \`instasafe-email-logo.png\` (set its width to 180px) |
| An email signature on a dark band | \`instasafe-email-logo-white.png\` |
| A signature a recipient may read in Outlook dark mode | \`instasafe-email-logo-onwhite.png\` |
| An avatar, a favicon, a stage badge, a lanyard | \`png/instasafe-mark-color-512.png\` |
| An event backdrop, a pull-up banner, anything printed | the \`.svg\` — it has no resolution to run out of |

Three inks of each: **color** for light backgrounds, **white** for dark
backgrounds and photographs, **black** for single-colour printing, laser
etching and faxes.

## The rules that matter

1. **Do not retype the wordmark.** The lettering is outlined paths, not
   live text. Nothing on a recipient's machine has to have the font, and
   nothing reflows. Re-exporting it with live type is what made the
   lockup clip on Android, so do not do that.
2. **Do not recolour it.** Orange is \`${ORANGE}\`, purple is \`${PURPLE}\`.
   If the logo will not sit on your background, change the background or
   use the white version.
3. **Leave clear space** of at least the height of the \`I\` in InstaSafe
   on all four sides.
4. **Do not stretch it.** Scale both dimensions together.
5. **Do not put the colour logo on a dark background** — use the white
   one. The purple half of the wordmark goes invisible.

## Email signature snippet

\`\`\`html
<a href="https://instasafe.com/">
  <img src="https://instasafe.com/brand/instasafe-email-logo.png"
       width="180" alt="InstaSafe">
</a>
\`\`\`

The file is 360px wide so it stays sharp on a retina screen while
rendering at 180. Keep the \`width\` attribute: Outlook on Windows ignores
CSS width and will otherwise render it at full size.

## original/

The glossy-sphere rasters that predate the vector masters. They are what
the Google Business Profile and older decks carry. Use them only when you
are matching existing material — for anything new, use the files above.

Regenerate this folder with \`node lib/scripts/bake-brand-kit.mjs\`.
`;
}

build();

function marksReadme(paths) {
  return `# Recognition marks

**These are not InstaSafe's marks.** Every file here belongs to the body
that issued it — ISO, the AICPA, NIST, Gartner, DSCI, Deloitte, G2,
Capterra — and each of them sets its own rules for how its mark may be
shown. Check those rules before you publish one. This archive is a
convenience so the right file is easy to find. It is not a licence.

The two things got wrong most often:

- **An award badge names an award and a season, and means only that.**
  Keep the season on it. Do not show a badge for a season we did not
  win, and do not crop the date off one we did.
- **A review-platform mark says nothing on its own.** Put the score, the
  number of reviews and a link to the source beside it.

The set:

${paths.map((p) => `- \`${p}\``).join("\n")}

The live site serves each of these from the path above, which is where
they are maintained. This archive is a copy taken at build time by
\`lib/scripts/bake-brand-kit.mjs\`; the list it reads is
\`components/izpages/brand/marks.ts\`.

Older G2 seasons are kept in \`public/awards/g2/\`, by season. They stay
there on purpose — a stale badge on a deck is a weaker claim than the
current one.

The InstaSafe logo is a separate download: https://instasafe.com/brand/
`;
}
