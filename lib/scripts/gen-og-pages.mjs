/* ============================================================
   THE PER-PAGE SOCIAL CARDS.

   Run: python prototypes/og/gen_og_kit.py   (draws every scene in the kit)
        node   lib/scripts/gen-og-pages.mjs  (bakes them into cards)

   OUTPUTS — every file below is AN ARTEFACT OF THIS SCRIPT. Do not
   hand-edit them; edit this file, or the kit, and re-run. Which of the
   two destinations a route gets is decided by the route itself, not by
   a list somebody maintains:

     A ROUTE WITH ITS OWN app/<route>/page.tsx uses Next's file
     convention, which needs no metadata at all —
       app/<route>/opengraph-image.png       1200x630
       app/<route>/twitter-image.png         byte-identical copy
       app/<route>/opengraph-image.alt.txt
       app/<route>/twitter-image.alt.txt

     A ROUTE SERVED BY app/[...slug] HAS NO FOLDER to put those in, and
     the file convention has nowhere to hang. Its card is a public asset
     named from metadata instead —
       public/og/pages/<route_slug>.png      1200x630
       public/og/pages/<route_slug>.alt.txt
     plus one generated map, lib/og-cards.ts, which app/[...slug]/
     page.tsx#generateMetadata reads to name the two of them. <route_slug>
     is the kit's own convention (slashes become underscores), so a scene
     file and its card share a stem and neither has to be looked up.

   That second branch is why a missing app/ folder is no longer an error.
   It used to be one because the file convention was the only delivery
   mechanism, and writing a card into a folder Next never renders would
   have shipped a card nobody could see. Now the folder's absence just
   picks the other mechanism.

   WHY PER-PAGE AT ALL. Next's file convention means a route without its
   own opengraph-image silently inherits app/opengraph-image.png — so
   until this script existed every one of these pages shared the
   homepage's doorway card. Many different offers, one picture. The
   illustration kit already draws a scene per page; this makes the share
   surface say which page it is.

   WHY A SIBLING SCRIPT AND NOT A BRANCH INSIDE gen-og-card.mjs. That
   card is a photographic composite on near-black with a dissolve; these
   are flat vector illustrations on bone. They share the type machinery
   (og-lib.mjs) and nothing else. Folding both into one file would mean
   a flag threaded through every constant.

   THE GEOMETRY IS THE KIT'S, NOT A NEW ONE.
     · The scenes are normalised to exactly 1.250 (see fit_vb in
       gen_og_kit.py, which explains why that number). SCENE_W/SCENE_H
       below are the integer pair nearest 61% of the frame that is
       exactly 1.250, so the art is placed at its true aspect — no
       stretch, no crop, and 23px of bone above and below.
     · Where the headline may run is not guessed: each scene file
       carries data-content, the ink's bounding box inside its own
       canvas, and the column stops short of that.

   ONE TYPE SIZE FOR THE WHOLE SET. HEAD_SIZE is solved once, across
   every scene in the manifest, as the largest integer at which every
   approved H1 fits in two balanced lines inside the narrowest available
   column. Fitting each card independently would give the short titles
   56px and the long ones 30px, and the set would stop looking like a
   set — which was exactly the complaint the kit's uniform canvas was
   built to answer. It is solved, not fixed, so a batch of shorter
   titles is allowed to make the whole set bigger; the summary at the
   end prints what it landed on.

   THE EYEBROW IS NOT MONO. The site's mono face, Geist Mono, ships in
   Next only as woff2 — a brotli-compressed container with a transformed
   glyf table, which the little TTF reader in og-lib.mjs cannot open and
   should not grow to. The eyebrow is therefore Geist caps on wide
   tracking, which is the same idiom the site-wide card's tagline uses,
   rather than a monospace fallback nobody chose.

   THE SCENES ARE RASTERISED IN CHROME, NOT IN sharp. The labels INSIDE
   the drawings — ENDPOINT CONTROLS, the OTP digits, GOVERNED SESSION,
   the watermark tiles — are real SVG <text> in the kit's mono stack.
   sharp's librsvg resolves none of that stack on Windows and shipped
   every one of them in Times; see chrome-raster.mjs, which now does
   the rasterising and refuses to run if the stack does not resolve to
   a monospaced face. Chrome also renders the scenes the way the review
   board rendered them, and the board is what was approved.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";

import { p, sharp, loadGeist, textPath, measure } from "./og-lib.mjs";
import { openChrome, MONO_STACK } from "./chrome-raster.mjs";

/* ---------- the frame ---------- */

const W = 1200;
const H = 630;

/* The illustration ground, straight out of gen_scene_kit's palette. The
   card is this colour edge to edge; the scene raster carries the same
   value, so there is no seam to hide. */
const GROUND = "#F7F4EF";
const INK = "#2B2B2E";
const ACCENT = "#F2621A";

/* 730/584 is exactly 1.250 and 60.8% of the frame — the nearest integer
   pair to "61% wide" that needs no resampling of the aspect. 732 would
   want 585.6 and force a 0.07% vertical squash for nothing. */
const SCENE_W = 730;
const SCENE_H = 584;
const SCENE_X = W - SCENE_W;
const SCENE_Y = Math.round((H - SCENE_H) / 2); // 23px of bone, top and bottom

const PAD_L = 72; // the left margin, measured to the ink not the box
const GUTTER = 26; // clear air between the text column and the artwork
const COL_MAX = Math.round(W * 0.46) - PAD_L; // the ~46% column, less its padding

const LOCKUP_W = 150;
const LOCKUP_BOTTOM = H - 56;

const EYEBROW_SIZE = 15;
const EYEBROW_BASE = 96;
const HEAD_LEAD = 1.18;
const STROKE = 0.8; // the stand-in for weight 600, in proportion to HEAD_SIZE

const SCENES = p("prototypes/og/scenes");
const geist = loadGeist();

/* Routes that HAVE an app/ folder but still cannot use Next's file
   convention, and the hand-chosen path each one's PNG goes to instead.
   This is the narrow exception — not the same thing as the catch-all
   routes below, which have no folder at all and are detected, not
   listed. See the comment at the write site for why /blog is here; any
   future route living behind the legacy proxy belongs here too. */
const OFF_CONVENTION = {
  "/blog": ["public", "og", "blog.png"],
};

/** The kit's own naming, from route_slug() in gen_og_kit.py: one flat
    file per route, the nesting carried by an underscore, which is
    unambiguous because every real segment is kebab-case. Reimplemented
    rather than read out of the manifest's `file` so the card is not
    silently renamed the day a scene's filename changes. */
const routeSlug = (slug) => slug.replace(/^\/+|\/+$/g, "").replace(/\//g, "_");

/* ---------- what each drawing shows ----------

   The alt text is the only part of a social card a screen reader gets,
   and "InstaSafe social card" tells a listener nothing. Two sources, in
   this order:

     1. THIS MAP, written by hand against the drawings. It wins, because
        it is the older and more carefully-read copy — the first fifteen
        scenes were described here before the kit had an `alt` field at
        all, and a scene author's one-liner should not silently replace a
        sentence somebody wrote looking at the picture.
     2. The manifest's `alt`, which every scene module now carries, so a
        new lane can ship a described scene without also editing a Node
        file in another directory.

   Empty in both is a hard error naming the slug (see resolveAlt), so a
   new scene still cannot ship with a placeholder for a description. */

const ALT = {
  "/platform":
    "Isometric illustration: a platform plinth carrying four labelled modules — SSO, MFA, " +
    "IAM and a taller, highlighted ZTNA — with access routes running out to four satellite pads.",
  "/solutions":
    "Isometric illustration: three greyed-out, crossed-through stacks on the left converge " +
    "through a single glowing ring into one lit console panel reading IN SCOPE.",
  "/multifactor-authentication":
    "Isometric illustration: a central authentication plinth ringed by six factor satellites — " +
    "email, SMS, a number grid, a hardware key, a six-digit OTP disc and push — each running a " +
    "spoke into the hub.",
  "/zero-trust-features/single-sign-on":
    "Isometric illustration: a laptop showing ONE LOGIN sends a single route into a tall gate " +
    "tower, which fans out to five app tiles — GitHub, AWS, Gmail, Figma and Azure.",
  "/zero-trust-network-access":
    "Isometric illustration: a laptop reading USER DEVICE routes into a ZERO TRUST panel and on " +
    "to an ERP console reading ACCESS GRANTED, while a greyed, crossed-out cluster of servers " +
    "floats unreachable above the flow.",
  "/zero-trust-application-access":
    "Isometric illustration: one application console stands lit on its plinth reading APP and " +
    "OPEN, with a single route arriving from the left, beneath a greyed, crossed-out cluster of " +
    "servers.",
  "/zero-trust-features/device-binding":
    "Isometric illustration: a laptop reading THIS DEVICE with a key sliding into its " +
    "certificate slot, beside a padlocked panel reading BOUND TO and one MAC address.",
  "/zero-trust-features/device-posture-check":
    "Isometric illustration: a laptop mid-SCAN inside two concentric orange halos, next to a " +
    "DEVICE CHECK sheet with three ticked rows — OS, AV and DISK.",
  "/platform/endpoint-controls":
    "Isometric illustration: a laptop on a lit control plinth with a six-segment status strip " +
    "along its front edge, and a greyed, crossed-out unmanaged machine standing behind it.",
  "/awards":
    "Isometric illustration: a three-step podium carrying a trophy on the tallest step, a " +
    "rosette and Gartner nameplate on the first, and a G2 mark on the third.",
  "/instasafe-newsroom":
    "Isometric illustration: an upright front page with an InstaSafe NEWSROOM masthead, a lead " +
    "story and a photo, standing on a plinth in front of two blank sheets.",
  "/blog":
    "Isometric illustration: an upright article page with an orange caret mid-paragraph, sheets " +
    "leaning behind it, and ZTNA, MFA and SDP topic chips along the plinth apron.",
  "/careers":
    "Isometric illustration: three ascending decks with an orange route climbing them step by " +
    "step to a flag planted on the top one.",
  "/resource-center":
    "Isometric illustration: a shelf of five upright volumes of different heights on one " +
    "plinth, with a ticked download sheet on a smaller plinth to its right.",
  "/book-a-demo":
    "Isometric illustration: a SEPTEMBER calendar panel with one date circled in orange, a clock " +
    "beside it, and a laptop reading BOOK A SLOT routed in from the left.",
};

/* ---------- 1. read the kit's output ---------- */

const manifestPath = path.join(SCENES, "manifest.json");
if (!fs.existsSync(manifestPath)) {
  throw new Error(
    `No scenes at ${SCENES}. Run \`python prototypes/og/gen_og_kit.py\` first — ` +
      `the drawings and the approved copy both come from there.`
  );
}
const pages = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

/** Hand-written first, the scene author's second, and nothing third. */
function resolveAlt(g) {
  const alt = (ALT[g.slug] || g.alt || "").trim();
  if (!alt) {
    throw new Error(
      `${g.slug}: no alt text. Either add an entry to the ALT map in this file, or give the ` +
        `scene an alt= in its PAGES entry (prototypes/og/scenes_*.py) and re-run the kit. ` +
        `A social card with no description is unreadable to the people who most need it.`
    );
  }
  return alt;
}
const missing = pages.filter((g) => !(ALT[g.slug] || g.alt || "").trim()).map((g) => g.slug);
if (missing.length) throw new Error(`No alt text written for: ${missing.join(", ")}`);

/* Each scene's ink box, in card pixels. fit_vb pads the canvas with empty
   bone, so the drawing starts well inside its own left edge — that slack
   is real column width and is not thrown away. */
const scenes = pages.map((g) => {
  const svg = fs.readFileSync(path.join(SCENES, g.file), "utf8");
  const vb = /viewBox="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number);
  const dc = /data-content="([^"]+)"/.exec(svg)[1].split(/\s+/).map(Number);
  const inkLeft = SCENE_X + ((dc[0] - vb[0]) / vb[2]) * SCENE_W;
  return { ...g, svg, inkLeft, textMax: Math.min(COL_MAX, inkLeft - GUTTER - PAD_L) };
});

/* ---------- 2. one headline size for the whole set ---------- */

/** Split a title into two lines at the point that minimises the WIDER of
    them. Greedy wrapping fills line one and dumps the remainder, which
    both looks like an accident and fits worse; the balanced break is the
    one that lets the type be biggest, so it is what sets HEAD_SIZE. */
function balance(str, size) {
  const tracking = -size * 0.018;
  const words = str.split(" ");
  let best = { lines: [str], width: measure(geist, str, size, tracking), tracking };
  for (let k = 1; k < words.length; k++) {
    const a = words.slice(0, k).join(" ");
    const b = words.slice(k).join(" ");
    const width = Math.max(measure(geist, a, size, tracking), measure(geist, b, size, tracking));
    if (width < best.width) best = { lines: [a, b], width, tracking };
  }
  return best;
}

/** What actually gets set. A title that fits on one line stays on one
    line — "Grow with InstaSafe." broken across two because the balanced
    split is narrower would be a rule beating a reading. */
function layout(str, size, cap) {
  const tracking = -size * 0.018;
  const one = measure(geist, str, size, tracking);
  return one <= cap ? { lines: [str], width: one, tracking } : balance(str, size);
}

const NARROWEST = Math.min(...scenes.map((s) => s.textMax));
let HEAD_SIZE = 56;
while (HEAD_SIZE > 20 && scenes.some((s) => balance(s.h1, HEAD_SIZE).width > NARROWEST)) {
  HEAD_SIZE -= 1;
}
const LINE_H = Math.round(HEAD_SIZE * HEAD_LEAD);
const CAP_H = HEAD_SIZE * 0.72; // Geist cap height, near enough for optical centring

/* ---------- 3. the lockup, once ----------

   The bone-ground cards need the INK lockup, not the white one the
   site-wide card uses. It is recoloured rather than used raw: the file
   paints pure #000, which next to a #2B2B2E headline reads as a colder,
   heavier mark. Rasterise large, trim to the real letterforms so PAD_L
   is measured off the ink and not off viewBox padding, then keep only
   the alpha and pour the headline's own ink through it. */
const lockupMask = await sharp(p("public/brand/instasafe-lockup-black.svg"), { density: 700 })
  .trim({ threshold: 1 })
  .resize({ width: LOCKUP_W })
  .ensureAlpha()
  .png()
  .toBuffer();
const lkMeta = await sharp(lockupMask).metadata();
const lockup = await sharp({
  create: { width: lkMeta.width, height: lkMeta.height, channels: 3, background: INK },
})
  .joinChannel(await sharp(lockupMask).extractChannel("alpha").raw().toBuffer(), {
    raw: { width: lkMeta.width, height: lkMeta.height, channels: 1 },
  })
  .png()
  .toBuffer();
const LOCKUP_TOP = LOCKUP_BOTTOM - lkMeta.height;

/* ---------- 4. bake ---------- */

/* Before a single card is composed, prove the renderer can do the one
   thing librsvg could not. If this throws, nothing is written. */
const chrome = await openChrome();
const mono = await chrome.assertMonospace(MONO_STACK);

/* The cards for the catch-all routes. Cleared first, for the same reason
   the thumbnail directory is: a renamed or retired scene must not leave a
   PNG behind that lib/og-cards.ts no longer names, because nothing would
   ever notice it again. */
const PAGES_DIR = p("public", "og", "pages");
fs.mkdirSync(PAGES_DIR, { recursive: true });
for (const f of fs.readdirSync(PAGES_DIR)) {
  if (f.endsWith(".png") || f.endsWith(".alt.txt")) fs.unlinkSync(path.join(PAGES_DIR, f));
}

const rows = [];
const ogCards = []; // { slug, image, alt } — becomes lib/og-cards.ts
let total = 0;

for (const s of scenes) {
  /* Rasterise at 2x and come back down: the kit draws a lot of 0.7-1.2
     unit strokes, and resolving them at double density before resampling
     keeps them as hairlines instead of snapping them to one pixel. The 2x
     is Chrome's deviceScaleFactor, so the page is laid out at the true CSS
     size and only the raster is doubled. */
  const art = await sharp(await chrome.shot(s.svg, SCENE_W, SCENE_H, 2))
    .resize(SCENE_W, SCENE_H, { kernel: "lanczos3" })
    .flatten({ background: GROUND })
    .png()
    .toBuffer();

  const eyebrow = `${s.eyebrow.toUpperCase()} /`;
  const eb = textPath(geist, eyebrow, EYEBROW_SIZE, PAD_L, EYEBROW_BASE, EYEBROW_SIZE * 0.16);

  /* Optically centre the headline block on the frame's midline: the block
     runs from the first line's cap top to the last line's baseline. */
  const { lines, tracking, width } = layout(s.h1, HEAD_SIZE, s.textMax);
  const base1 = Math.round((H + CAP_H - (lines.length - 1) * LINE_H) / 2);
  const head = lines
    .map((ln, i) => textPath(geist, ln, HEAD_SIZE, PAD_L, base1 + i * LINE_H, tracking))
    .map(
      (t) =>
        `<path d="${t.d}" fill="${INK}" stroke="${INK}" stroke-width="${STROKE}" ` +
        `stroke-linejoin="round"/>`
    )
    .join("");

  const overlay =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">` +
    `<path d="${eb.d}" fill="${ACCENT}"/>` +
    head +
    `</svg>`;

  const card = await sharp({ create: { width: W, height: H, channels: 3, background: GROUND } })
    .composite([
      { input: art, left: SCENE_X, top: SCENE_Y },
      { input: lockup, left: PAD_L, top: LOCKUP_TOP },
      { input: Buffer.from(overlay), left: 0, top: 0 },
    ])
    /* Flat vector art has maybe two dozen real colours; a truecolour PNG
       spends 4x the bytes carrying an 8-bit-per-channel gradient nothing
       in the frame uses. 256 entries is far more than the palette needs
       even after the kit's soft glows and the type's antialiasing, so the
       quantiser is not actually approximating anything and no dithering
       is required — dither would only stipple the flat bone. */
    .png({ compressionLevel: 9, effort: 10, palette: true, colours: 256, dither: 0 })
    .toBuffer();

  const meta = await sharp(card).metadata();
  if (meta.width !== W || meta.height !== H) {
    throw new Error(`${s.slug}: composed ${meta.width}x${meta.height}, expected ${W}x${H}`);
  }

  /* ONE ROUTE CANNOT USE THE FILE CONVENTION. Caddy proxies `/blog/*`
     wholesale to the legacy Ghost box, so app/blog/opengraph-image.png
     is never reached by Next in production — Ghost answered it with a
     redirect and then a 404, and the card was dead on the most-shared
     page on the site. Its PNG therefore lives in /public/og/ and
     app/blog/page.tsx names it by hand in `metadata.openGraph`. Writing
     it back into app/blog/ here would silently re-break it, so this is
     a redirect rather than an exception to skip. */
  const alt = resolveAlt(s);
  const row = { slug: s.slug, lines: lines.length, width, col: s.textMax, bytes: card.length };

  if (OFF_CONVENTION[s.slug]) {
    const out = p(...OFF_CONVENTION[s.slug]);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, card);
    total += card.length;
    rows.push({ ...row, where: path.relative(p("."), out).replace(/\\/g, "/") });
    continue;
  }

  const dir = p("app", ...s.slug.split("/").filter(Boolean));
  if (fs.existsSync(path.join(dir, "page.tsx"))) {
    for (const name of ["opengraph-image.png", "twitter-image.png"]) {
      fs.writeFileSync(path.join(dir, name), card);
    }
    for (const name of ["opengraph-image.alt.txt", "twitter-image.alt.txt"]) {
      fs.writeFileSync(path.join(dir, name), alt);
    }
    total += card.length * 2 + alt.length * 2;
    rows.push({ ...row, where: `app${s.slug}/opengraph-image.png` });
    continue;
  }

  /* NO FOLDER: the route is one of the many served by app/[...slug].
     There is nowhere to put an opengraph-image.png that Next would
     associate with it — the file convention is per-segment, and the only
     segment on disk is the catch-all itself, whose image would then be
     claimed by every page it renders. So the card becomes an ordinary
     public asset and generateMetadata names it per route; lib/og-cards.ts,
     written below, is that lookup. */
  const stem = routeSlug(s.slug);
  fs.writeFileSync(path.join(PAGES_DIR, `${stem}.png`), card);
  fs.writeFileSync(path.join(PAGES_DIR, `${stem}.alt.txt`), alt);
  total += card.length + alt.length;
  ogCards.push({ slug: s.slug, image: `/og/pages/${stem}.png`, alt });
  rows.push({ ...row, where: `public/og/pages/${stem}.png` });
}

await chrome.close();

/* ---------- 4b. the same scenes, for the related-rail thumbnails ----------

   IzRelatedRail has always accepted a `thumb` path and drawn a dashed
   placeholder until real art existed. This is that art: the identical
   drawing the social card carries, so a card in a rail and the image that
   appears when the same page is shared are recognisably one thing.

   Both the SVGs and the route map are emitted HERE rather than copied by
   hand, because two hand-maintained copies of a list this long drift the
   first time a scene is renamed, and the failure is silent — the rail
   just quietly falls back to the placeholder on the renamed page. */
const PUB_SCENES = p("public", "og", "scenes");
fs.mkdirSync(PUB_SCENES, { recursive: true });
/* HAND-DRAWN ART THE KIT DOES NOT OWN. gitlab-github.svg was authored by
   hand for the pair of routes that share one page, and the prune below
   deleted it the next time this script ran — silently, because the rail
   just falls back to its dashed placeholder. Anything in here survives
   the prune and must also appear in EXTRA_THUMB, which is the sanctioned
   way to put a non-kit image on a route. */
const KEEP_SCENES = new Set(["gitlab-github.svg"]);
for (const f of fs.readdirSync(PUB_SCENES)) {
  if (f.endsWith(".svg") && !KEEP_SCENES.has(f)) fs.unlinkSync(path.join(PUB_SCENES, f)); // drop art whose scene is gone
}
/* The card and the thumbnail want different crops of the same drawing.
   A social card is 5:4 with air around the subject because it sits beside
   a headline; a rail thumbnail is a 16:9 slot roughly a fifth the size,
   and shown at that crop the artwork became a distant speck floating in
   bone. Each scene carries `data-content` — the ink bounding box inside
   its padded canvas — so the thumbnail is re-framed to 16:9 around the
   ink itself. Nothing is redrawn and nothing is cropped away: only the
   viewBox changes, and the scene's own ground extends past it. */
const THUMB_PAD = 1.08;
for (const s of scenes) {
  const svg = fs.readFileSync(path.join(SCENES, s.file), "utf8");
  const content = /data-content="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(svg);
  if (!content) throw new Error(`${s.file}: no data-content box — cannot frame a thumbnail.`);
  const [x0, y0, x1, y1] = content.slice(1).map(Number);
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  let w = (x1 - x0) * THUMB_PAD;
  let h = (y1 - y0) * THUMB_PAD;
  if (w / h < 16 / 9) w = (h * 16) / 9;
  else h = (w * 9) / 16;
  const vb = `viewBox="${(cx - w / 2).toFixed(3)} ${(cy - h / 2).toFixed(3)} ${w.toFixed(3)} ${h.toFixed(3)}"`;
  const framed = svg.replace(/viewBox="[^"]*"/, vb);
  if (framed === svg) throw new Error(`${s.file}: viewBox not rewritten.`);
  fs.writeFileSync(path.join(PUB_SCENES, s.file), framed);
}

/* ---------- 4b-i. the photography override ----------

   The eight /case-studies/* story pages are PHOTOGRAPHED (2026-09-05,
   docs/case-study-imagery-plan.md). A rail card and a shared link have
   to show what the page shows, so those routes point at the baked
   1200x630 crop of the story's own hero rather than at the isometric
   scene drawn for them. The drawn case-study scenes still build — they
   are simply superseded for these routes, and this map is why a re-run
   of this generator does not quietly restore them.

   EXTRA_THUMB is for a route with no drawn scene at all: the eighth
   story is new and never had one. */
const PHOTO_THUMB = {
  "/case-studies/Zero-trust-for-banking": "/case-studies/banking/hero-og.jpg",
  "/case-studies/Zero-trust-for-IT-sector": "/case-studies/it-sector/hero-og.jpg",
  "/case-studies/Zero-trust-for-logistics": "/case-studies/logistics/hero-og.jpg",
  "/case-studies/Zero-trust-for-real-estate": "/case-studies/real-estate/hero-og.jpg",
  "/case-studies/Zero-trust-for-SAP-Access": "/case-studies/sap-access/hero-og.jpg",
  "/case-studies/Zero-trust-for-ERP-Access": "/case-studies/erp-access/hero-og.jpg",
  "/case-studies/Zero-trust-On-Premise-for-Government-enterprises":
    "/case-studies/government/hero-og.jpg",
};
const EXTRA_THUMB = {
  "/case-studies/zero-trust-for-life-insurance": "/case-studies/life-insurance/hero-og.jpg",
  /* ONE CARD FOR BOTH ROUTES. The GitLab and GitHub pages are the same
     page served at two addresses, so they share a hand-drawn thumbnail:
     the two marks stacked, each owning half the height, divided by the
     kit's own dashed rule. The split IS the message, and both marks keep
     their own ink, because a logo recoloured to the kit's palette stops
     being a logo. It lived as a hand edit to the generated map until
     2026-12-02, when a kit re-run wiped it; it is declared here now, and
     its file is in KEEP_SCENES above. */
  "/solutions/secure-access-for-github": "/og/scenes/gitlab-github.svg",
  "/solutions/secure-access-for-gitlab": "/og/scenes/gitlab-github.svg",
};

const mapBody = [
  ...scenes.map(
    (s) =>
      `  ${JSON.stringify(s.slug)}: ${JSON.stringify(
        PHOTO_THUMB[s.slug] ?? `/og/scenes/${s.file}`
      )},`
  ),
  ...Object.entries(EXTRA_THUMB).map(
    ([slug, url]) => `  ${JSON.stringify(slug)}: ${JSON.stringify(url)},`
  ),
].join("\n");
fs.writeFileSync(
  p("lib", "og-scenes.ts"),
  `/* GENERATED by lib/scripts/gen-og-pages.mjs — do not edit by hand.\n` +
    `   Route -> the isometric scene that route's social card uses, served\n` +
    `   from /public/og/scenes. IzRelatedRail reads this so a rail card and\n` +
    `   a shared link show the same drawing. Re-run the generator after\n` +
    `   adding or renaming a scene.\n` +
    `\n` +
    `   PHOTOGRAPHY OVERRIDE — the eight /case-studies/* story routes do NOT\n` +
    `   point at a drawn scene. They point at the baked 1200x630 crop of the\n` +
    `   story's own hero photograph, because those pages are photographed and\n` +
    `   a shared link that showed an isometric drawing would not match the\n` +
    `   page it opens. The override lives in the generator (PHOTO_THUMB /\n` +
    `   EXTRA_THUMB in lib/scripts/gen-og-pages.mjs), so re-running it keeps\n` +
    `   the photographs rather than restoring the drawings. The drawn\n` +
    `   case-study scenes are superseded — see docs/og-scenes-brief.md. */\n` +
    `export const SCENE_THUMB: Record<string, string> = {\n${mapBody}\n};\n`,
);

/* ---------- 4c. the cards the file convention cannot deliver ----------

   Only the routes with no app/ folder of their own appear here. Routes
   that DO have a folder are deliberately absent: Next's file convention
   already attaches their image, and a static segment always wins over
   the catch-all, so app/[...slug]#generateMetadata is not even the thing
   rendering them. Listing them anyway would put an explicit
   openGraph.images beside a convention-generated one for the same page —
   two og:image tags, and a scraper free to pick either. Absence is the
   contract, so the merge in generateMetadata can be unconditional. */
/* The same photography override, applied to the card a scraper
   actually fetches. SCENE_THUMB only feeds the related rail; if this
   map stayed on the drawings, a shared story link would still preview
   an isometric scene of a page that is photographed. `alt` is the
   story's own hero alt from casestudies-data.tsx — a scene line, never
   the company and never the claim. */
const PHOTO_CARD = {
  "/case-studies/Zero-trust-for-banking": {
    image: "/case-studies/banking/hero-og.jpg",
    alt: "A support engineer stands at the counter of an older bank branch's back-office hall, a phone held at chest height, staff working at desks behind him.",
  },
  "/case-studies/Zero-trust-for-IT-sector": {
    image: "/case-studies/it-sector/hero-og.jpg",
    alt: "A contact-centre agent works at a compact desk in an apartment at night, wearing a headset, a lamp on one side and city lights through the window.",
  },
  "/case-studies/Zero-trust-for-logistics": {
    image: "/case-studies/logistics/hero-og.jpg",
    alt: "A floor supervisor in a hi-vis vest watches parcels move along a conveyor on a sorting floor while two workers lift cartons further down the line.",
  },
  "/case-studies/Zero-trust-for-real-estate": {
    image: "/case-studies/real-estate/hero-og.jpg",
    alt: "A site engineer in a hard hat stands in a construction yard at sunrise, looking up at a part-built residential tower under a crane.",
  },
  "/case-studies/Zero-trust-for-SAP-Access": {
    image: "/case-studies/sap-access/hero-og.jpg",
    alt: "A dealer works at a laptop on the wooden counter of an agricultural-supplies shop, jute sacks stacked to the ceiling and a customer standing backlit in the doorway.",
  },
  "/case-studies/Zero-trust-for-ERP-Access": {
    image: "/case-studies/erp-access/hero-og.jpg",
    alt: "A store assistant works at a counter terminal in a sweets and snacks shop, glass display cases of trays in front of him and shelved gift boxes behind.",
  },
  "/case-studies/Zero-trust-On-Premise-for-Government-enterprises": {
    image: "/case-studies/government/hero-og.jpg",
    alt: "An employee walks down the aisle of a large public-office hall carrying a file, colleagues working at desktop computers on either side under ceiling fans.",
  },
};
const EXTRA_CARD = {
  "/case-studies/zero-trust-for-life-insurance": {
    image: "/case-studies/life-insurance/hero-og.jpg",
    alt: "An advisor sits across a desk from two customers in a glass-partitioned meeting bay on an insurance branch floor, a laptop and a printed form between them.",
  },
};

const cardBody = [
  ...ogCards.map((c) => {
    const o = PHOTO_CARD[c.slug] ?? c;
    return (
      `  ${JSON.stringify(c.slug)}: {\n` +
      `    image: ${JSON.stringify(o.image)},\n` +
      `    alt: ${JSON.stringify(o.alt)},\n` +
      `  },`
    );
  }),
  ...Object.entries(EXTRA_CARD).map(
    ([slug, o]) =>
      `  ${JSON.stringify(slug)}: {\n` +
      `    image: ${JSON.stringify(o.image)},\n` +
      `    alt: ${JSON.stringify(o.alt)},\n` +
      `  },`
  ),
].join("\n");
fs.writeFileSync(
  p("lib", "og-cards.ts"),
  `/* GENERATED by lib/scripts/gen-og-pages.mjs — do not edit by hand.\n` +
    `\n` +
    `   The social card for a route that has NO app/<route>/ folder, i.e.\n` +
    `   one served by app/[...slug]. Those routes cannot use Next's\n` +
    `   opengraph-image file convention — there is no segment on disk to\n` +
    `   put the file in — so the PNG lives in /public/og/pages and\n` +
    `   app/[...slug]/page.tsx#generateMetadata names it here instead.\n` +
    `\n` +
    `   A route with its own folder is NOT in this map, by design: the\n` +
    `   convention already serves it, and a second, explicit image would\n` +
    `   only compete with it. Re-run the generator after adding a scene. */\n` +
    `export const OG_CARD: Record<string, { image: string; alt: string }> = {\n` +
    `${cardBody}${cardBody ? "\n" : ""}};\n`
);

/* ---------- 5. say what happened ---------- */

console.log(
  [
    `raster     headless Chrome via CDP, ${SCENE_W}x${SCENE_H} CSS at deviceScaleFactor 2`,
    `mono       "${MONO_STACK}" resolved, advance ${mono.advance.toFixed(4)}em ` +
      `(iiii ${mono.wi.toFixed(2)}px == MMMM ${mono.wm.toFixed(2)}px)`,
    `scenes     ${scenes.length} from prototypes/og/scenes/ at ${SCENE_W}x${SCENE_H} (1.250), ` +
      `placed at x=${SCENE_X} y=${SCENE_Y}`,
    `lockup     instasafe-lockup-black.svg recoloured ${INK}, ${lkMeta.width}x${lkMeta.height} ` +
      `at ${PAD_L},${LOCKUP_TOP}`,
    `headline   ${HEAD_SIZE}px for all ${scenes.length}, lead ${LINE_H}px, ` +
      `narrowest column ${NARROWEST.toFixed(0)}px`,
    `delivery   ${scenes.length - ogCards.length} by Next's file convention, ` +
      `${ogCards.length} as public assets named by lib/og-cards.ts`,
    "",
  ].join("\n")
);
const col = (v, n) => String(v).padEnd(n);
console.log(
  col("route", 44) + col("lines", 7) + col("text", 7) + col("col", 7) + col("PNG bytes", 12) + "written to"
);
console.log("-".repeat(120));
for (const r of rows) {
  console.log(
    col(r.slug, 44) +
      col(r.lines, 7) +
      col(Math.round(r.width), 7) +
      col(Math.round(r.col), 7) +
      col(r.bytes.toLocaleString("en-US"), 12) +
      r.where
  );
}
console.log("-".repeat(120));
/* A convention route costs four files, a public-asset route two, and the
   one hand-placed exception a single PNG — so the total is counted, not
   multiplied by a constant that was only ever right for the first set. */
const files = rows.reduce(
  (n, r) => n + (r.where.startsWith("app/") ? 4 : r.where.startsWith("public/og/pages/") ? 2 : 1),
  0
);
console.log(
  `${files} files written · ${(total / 1024).toFixed(1)} KB total · ` +
    `largest PNG ${(Math.max(...rows.map((r) => r.bytes)) / 1024).toFixed(1)} KB`
);
