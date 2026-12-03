#!/usr/bin/env node
/* ============================================================
   partner-kit.mjs — build one hostable page per partner/distributor

     node lib/scripts/partner-kit.mjs            # every partner in partners.json
     node lib/scripts/partner-kit.mjs znetlive   # just that one
     node lib/scripts/partner-kit.mjs --no-zip   # folders only, for previewing

   Input  : partner-kit/src/*  +  partner-kit/partners.json
   Output : dist/partner-kit/<slug>/            (unzipped, for review)
            dist/partner-kit/instasafe-<slug>.zip   (what the partner gets)

   WHY A GENERATOR AND NOT ONE PAGE WE HAND OUT
   The page is identical for every partner except the campaign tags, so
   the tags are the only thing that may vary — hand-editing twenty copies
   is how a utm_source ends up spelled two ways and a quarter of referred
   traffic goes missing. One template, one JSON row per partner.

   WHY THE LINKS ARE WRITTEN AS {{L:/path|slot}}
   So the generator can (a) attach the campaign tags in the href itself —
   working for readers with JavaScript off, which an analytics snippet
   would not — and (b) fail the build when a path is not in the site's
   own indexable list. A dead backlink on a partner's site is worse than
   no backlink: it is a 404 we asked them to publish.

   The zip is written by hand (see zipSync below) rather than with a
   dependency, because this script has to keep working in CI without
   anyone remembering to install something.
   ============================================================ */

import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateRawSync } from "node:zlib";
import { Script } from "node:vm";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");
const SRC = join(ROOT, "partner-kit", "src");
const OUT = join(ROOT, "dist", "partner-kit");

const KIT_VERSION = "v2.0";

/* Pages that are live and serve a 200, but are missing from
   indexable.ts — so the gate below would reject them even though a
   reader following the link lands on a real page. Each entry needs the
   date it was checked and why it is worth linking anyway; the fix is to
   add the path to indexable.ts, not to grow this list. */
const ALSO_LIVE = new Map([
  [
    "/case-studies/Zero-trust-On-Premise-for-Government-enterprises",
    "200 on 16 Nov 2026; built from lib/site.ts but absent from indexable.ts. It is the only public evidence of an on-premise deployment, which is the first question a government or PSU evaluator asks.",
  ],
]);

/* ---------- the site's own list of real, indexable URLs ---------- */
function loadKnownPaths() {
  const raw = readFileSync(join(ROOT, "lib", "indexable.ts"), "utf8");
  const set = new Set();
  for (const m of raw.matchAll(/"(\/[^"]*)"/g)) set.add(m[1]);
  for (const path of ALSO_LIVE.keys()) set.add(path);
  return set;
}

/* ---------- template fill ---------- */
function linkFor(path, slot, p) {
  const qs = new URLSearchParams({
    utm_source: p.utmSource,
    utm_medium: p.utmMedium,
    utm_campaign: p.utmCampaign,
    utm_content: slot,
  }).toString();
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "");
  return `${p.base}${clean}?${qs}`;
}

function fill(text, p, known, problems) {
  return text
    .replace(/\{\{L:([^|}]+)\|([^}]+)\}\}/g, (_all, path, slot) => {
      if (known && !known.has(path)) problems.push(`${path} (slot ${slot})`);
      return linkFor(path.trim(), slot.trim(), p);
    })
    /* {{D:…}} is a document rather than a page: the datasheets, whitepapers
       and head-to-head guides the site serves from /docs/. They are not in
       indexable.ts — they are files, not routes — so they are checked
       against public/ instead. An evaluator following a dead datasheet
       link is worse than not offering one. */
    .replace(/\{\{D:([^|}]+)\|([^}]+)\}\}/g, (_all, path, slot) => {
      const clean = path.trim();
      if (known && !existsSync(join(ROOT, "public", clean))) {
        problems.push(`${clean} (slot ${slot}) — no such file in public/`);
      }
      return linkFor(clean, slot.trim(), p);
    })
    .replace(/\{\{LOGOS_CUSTOMERS\}\}/g, () => logoList("customers", CUSTOMERS))
    .replace(/\{\{LOGOS_COMPLIANCE\}\}/g, () => logoList("compliance", COMPLIANCE))
    .replace(/\{\{LOGOS_RATINGS\}\}/g, () => logoList("ratings", RATINGS))
    .replace(/\{\{PARTNER_NAME\}\}/g, p.name)
    .replace(/\{\{PARTNER_SLUG\}\}/g, p.slug)
    .replace(/\{\{PARTNER_SITE\}\}/g, p.site)
    .replace(/\{\{PARTNER_PAGE_URL\}\}/g, p.pageUrl)
    .replace(/\{\{PARTNER_REGION\}\}/g, p.region)
    .replace(/\{\{PARTNER_CONTACT\}\}/g, p.contact)
    .replace(/\{\{UTM_SOURCE\}\}/g, p.utmSource)
    .replace(/\{\{UTM_MEDIUM\}\}/g, p.utmMedium)
    .replace(/\{\{UTM_CAMPAIGN\}\}/g, p.utmCampaign)
    .replace(/\{\{KIT_VERSION\}\}/g, KIT_VERSION)
    .replace(/\{\{GENERATED\}\}/g, p.generated)
    .replace(/\{\{YEAR\}\}/g, String(new Date().getFullYear()));
}

/* ---------- embed fragment ----------
   The same markup, minus the two things that only make sense when the
   page owns the viewport: the fixed phone dock, and the page-level
   class that turns it on. */
function toEmbed(pageHtml) {
  const start = pageHtml.indexOf("<!-- IZP:EMBED-START -->");
  const end = pageHtml.indexOf("<!-- IZP:EMBED-END -->");
  if (start < 0 || end < 0) throw new Error("page.html is missing its IZP:EMBED markers");
  let frag = pageHtml.slice(start + "<!-- IZP:EMBED-START -->".length, end).trim();
  frag = frag
    .replace(/\n\s*<!-- -+ phone CTA[^]*?<\/div>\n(?=\s*<script)/, "\n")
    .replace(/class="izp izp--page"/, 'class="izp"');
  return [
    "<!-- InstaSafe partner page — paste this inside your own template.",
    "     1. Upload the assets/ folder somewhere public.",
    "     2. Fix the four asset paths below (one stylesheet, one script,",
    "        two logo images) to match where you put it.",
    "     Everything is scoped to .izp and cannot affect the rest of your page. -->",
    '<link rel="stylesheet" href="assets/instasafe-partner.css">',
    "",
    frag,
    "",
  ].join("\n");
}

/* ---------- a zip file, by hand ---------- */
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

function dosTime(d) {
  const time = ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((d.getSeconds() / 2) & 31);
  const date = (((d.getFullYear() - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31);
  return { time, date };
}

/** entries: [{ name, data: Buffer }] → one zip Buffer */
function zipSync(entries, when = new Date()) {
  const { time, date } = dosTime(when);
  const locals = [];
  const centrals = [];
  let offset = 0;

  for (const e of entries) {
    const name = Buffer.from(e.name, "utf8");
    const deflated = deflateRawSync(e.data, { level: 9 });
    /* store it raw when deflate made it bigger (tiny files do that) */
    const useDeflate = deflated.length < e.data.length;
    const body = useDeflate ? deflated : e.data;
    const method = useDeflate ? 8 : 0;
    const crc = crc32(e.data);

    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0x0800, 6); // UTF-8 names
    lh.writeUInt16LE(method, 8);
    lh.writeUInt16LE(time, 10);
    lh.writeUInt16LE(date, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(body.length, 18);
    lh.writeUInt32LE(e.data.length, 22);
    lh.writeUInt16LE(name.length, 26);
    lh.writeUInt16LE(0, 28);
    locals.push(lh, name, body);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt16LE(method, 10);
    ch.writeUInt16LE(time, 12);
    ch.writeUInt16LE(date, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(body.length, 20);
    ch.writeUInt32LE(e.data.length, 24);
    ch.writeUInt16LE(name.length, 28);
    ch.writeUInt32LE(offset, 42); // relative offset of this entry's local header
    centrals.push(ch, name);

    offset += lh.length + name.length + body.length;
  }

  const centralBuf = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, centralBuf, eocd]);
}

/* ============================================================
   ASSETS — every picture on the page is one the site already uses.

   The isometric scenes are the same artwork as each feature's own OG
   card (public/og/scenes), which matters twice over: a customer who
   clicks through from the partner's page lands on a page that looks
   like where they came from, and nobody has to commission or approve
   a second set of illustrations. They are plain SVG with baked fills,
   so they need no stylesheet of ours to render inside <img>.

   Left of the arrow is the file in public/, right is the name it gets
   in the kit — short, so a partner reading the HTML can tell what a
   picture is without opening it.
   ============================================================ */
const SCENES = {
  /* Only the six that appear in the "Also in the console" cards. The big
     feature slots used to carry these too; they now carry the console
     itself, drawn in HTML, which is what an evaluator actually wants to
     look at. Adding a scene back means adding its line here. */
  "platform_iam.svg": "iam.svg",
  "zero-trust-features_always-on.svg": "always-on.svg",
  "secure-enterprise-browser.svg": "secure-browser.svg",
  "clientless-remote-access.svg": "clientless.svg",
  "security.svg": "reporting.svg",
  "integrations.svg": "integrations.svg",
};

/* No stock photography. An empty laptop on a desk tells an evaluator
   nothing they did not already know about laptops. */
const PHOTOS = {};

/* Customer marks are drawn as one monochrome wall by the stylesheet, so
   a navy logo and a black one do not fight each other or the theme. */
const CUSTOMERS = [
  ["aditya-birla.svg", "Aditya Birla"], ["allcargo.svg", "Allcargo"],
  ["asian-paints.svg", "Asian Paints"], ["axis-max-life.svg", "Axis Max Life"],
  ["bajaj-allianz.svg", "Bajaj Allianz"], ["cafe-coffee-day.svg", "Café Coffee Day"],
  ["dtdc.svg", "DTDC"], ["federal-bank.svg", "Federal Bank"],
  ["haldirams.svg", "Haldiram's"], ["hdb-financial.svg", "HDB Financial Services"],
  ["jana-bank.svg", "Jana Small Finance Bank"], ["landmark-group.svg", "Landmark Group"],
  ["mirae-sharekhan.svg", "Mirae Asset Sharekhan"], ["mphasis.svg", "Mphasis"],
  ["nhpc.svg", "NHPC"], ["pidilite.svg", "Pidilite"],
  ["samsonite.svg", "Samsonite"], ["siemens.svg", "Siemens"], ["tata.svg", "Tata"],
];

const COMPLIANCE = [
  ["iso-27001.webp", "ISO/IEC 27001"], ["aicpa-soc.webp", "AICPA SOC"],
  ["gdpr.webp", "GDPR"], ["hipaa.webp", "HIPAA"], ["nist.svg", "NIST"],
  ["dsci.png", "Data Security Council of India"],
];

const RATINGS = [
  ["g2badges/high-performer-spring-2025.svg", "G2 High Performer, Spring 2025"],
  ["g2badges/users-love-us-milestone.svg", "G2 Users Love Us"],
  ["g2badges/easiest-to-use-winter-2025.svg", "G2 Easiest To Use, Winter 2025"],
  ["g2badges/most-likely-to-recommend-spring-2025.svg", "G2 Most Likely To Recommend, Spring 2025"],
  ["g2badges/best-relationship-winter-2025.svg", "G2 Best Relationship, Winter 2025"],
];

function logoList(dirName, entries, cls = "") {
  return entries
    .map(([file, name]) => {
      const base = file.split("/").pop();
      return `<li${cls ? ` class="${cls}"` : ""}><img src="assets/logos/${dirName}/${base}" alt="${name}" loading="lazy" decoding="async"></li>`;
    })
    .join("\n          ");
}

function copyAssets(dir) {
  const A = (...p) => join(dir, "assets", ...p);
  mkdirSync(A("scenes"), { recursive: true });
  mkdirSync(A("photos"), { recursive: true });
  mkdirSync(A("logos", "customers"), { recursive: true });
  mkdirSync(A("logos", "compliance"), { recursive: true });
  mkdirSync(A("logos", "ratings"), { recursive: true });

  for (const [from, to] of Object.entries(SCENES)) {
    copyFileSync(join(ROOT, "public", "og", "scenes", from), A("scenes", to));
  }
  for (const [from, to] of Object.entries(PHOTOS)) {
    copyFileSync(join(ROOT, "public", "photos", from), A("photos", to));
  }
  for (const [file] of CUSTOMERS) {
    copyFileSync(join(ROOT, "public", "logos", "customers", file), A("logos", "customers", file));
  }
  for (const [file] of COMPLIANCE) {
    copyFileSync(join(ROOT, "public", "logos", "compliance", file), A("logos", "compliance", file));
  }
  for (const [file] of RATINGS) {
    copyFileSync(join(ROOT, "public", "logos", file), A("logos", "ratings", file.split("/").pop()));
  }
  copyFileSync(join(ROOT, "public", "brand", "instasafe-lockup-color.svg"), A("instasafe-lockup.svg"));
  copyFileSync(join(ROOT, "public", "brand", "instasafe-lockup-white.svg"), A("instasafe-lockup-white.svg"));
  copyFileSync(join(ROOT, "public", "brand", "instasafe-mark-color.svg"), A("instasafe-mark.svg"));
}

function dirSize(dir) {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    total += st.isDirectory() ? dirSize(full) : st.size;
  }
  return total;
}

/* ---------- walk a built folder into zip entries ---------- */
function collect(dir, prefix, acc = []) {
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) collect(full, `${prefix}${name}/`, acc);
    else acc.push({ name: `${prefix}${name}`, data: readFileSync(full) });
  }
  return acc;
}

/* ---------- build ---------- */
function build() {
  const args = process.argv.slice(2);
  /* Zips are OPT-IN. While the page is still being reviewed, a zip sitting
     in dist/ is a thing somebody can email by mistake; folders cannot be
     mistaken for a deliverable. Pass --zip when it is signed off. */
  const wantZip = args.includes("--zip");
  const only = args.filter((a) => !a.startsWith("--"));

  const cfg = JSON.parse(readFileSync(join(ROOT, "partner-kit", "partners.json"), "utf8"));
  const known = loadKnownPaths();
  const page = readFileSync(join(SRC, "page.html"), "utf8");
  const css = readFileSync(join(SRC, "instasafe-partner.css"), "utf8");
  const js = readFileSync(join(SRC, "instasafe-partner.js"), "utf8");
  const readme = readFileSync(join(SRC, "README.template.md"), "utf8");

  /* Compile the page script before it is copied into anyone's zip. A
     syntax error here is silent in the browser — the page still renders,
     the interactive parts simply never wake up — and it would reach the
     partner before it reached us. */
  try {
    new Script(js, { filename: "instasafe-partner.js" });
  } catch (err) {
    console.error(`✗ partner-kit/src/instasafe-partner.js does not parse: ${err.message}`);
    process.exit(1);
  }

  const generated = new Date().toISOString().slice(0, 10);
  const targets = cfg.partners.filter((p) => !only.length || only.includes(p.slug));
  if (!targets.length) {
    console.error(`No partner matched: ${only.join(", ")}`);
    console.error(`Known slugs: ${cfg.partners.map((p) => p.slug).join(", ")}`);
    process.exit(1);
  }

  mkdirSync(OUT, { recursive: true });
  let failed = false;

  for (const row of targets) {
    const p = {
      ...row,
      base: row.base || cfg.defaults.base,
      utmSource: row.utmSource || row.slug,
      utmMedium: row.utmMedium || cfg.defaults.medium,
      utmCampaign: row.utmCampaign || cfg.defaults.campaign,
      generated,
    };
    const problems = [];
    const filledPage = fill(page, p, known, problems);

    if (problems.length) {
      failed = true;
      console.error(`\n✗ ${p.slug}: link target not in lib/indexable.ts —`);
      for (const bad of [...new Set(problems)]) console.error(`    ${bad}`);
      continue;
    }

    const dir = join(OUT, p.slug);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(join(dir, "assets"), { recursive: true });

    writeFileSync(join(dir, "index.html"), filledPage, "utf8");
    writeFileSync(join(dir, "embed.html"), toEmbed(filledPage), "utf8");
    writeFileSync(join(dir, "assets", "instasafe-partner.css"), fill(css, p, null, problems), "utf8");
    writeFileSync(join(dir, "assets", "instasafe-partner.js"), fill(js, p, null, problems), "utf8");
    writeFileSync(join(dir, "README.md"), fill(readme, p, null, problems), "utf8");
    writeFileSync(
      join(dir, "partner.json"),
      JSON.stringify(
        {
          partner: p.name,
          slug: p.slug,
          region: p.region,
          kit: KIT_VERSION,
          generated,
          tracking: {
            utm_source: p.utmSource,
            utm_medium: p.utmMedium,
            utm_campaign: p.utmCampaign,
            utm_content: "set per link, names the position on the page",
          },
        },
        null,
        2
      ) + "\n",
      "utf8"
    );

    copyAssets(dir);

    /* Every picture the page asks for has to be in the folder. A missing
       one is invisible here — the browser draws nothing and moves on —
       and very visible on the partner's site. */
    const missing = [...new Set(filledPage.match(/src="(assets\/[^"]+)"/g) || [])]
      .map((m) => m.slice(5, -1))
      .filter((rel) => !existsSync(join(dir, rel)));
    if (missing.length) {
      failed = true;
      console.error(`\n✗ ${p.slug}: the page asks for files the kit does not contain —`);
      for (const rel of missing) console.error(`    ${rel}`);
      continue;
    }

    const links = (filledPage.match(/https:\/\/instasafe\.com\/[^"]*/g) || []).length;
    const pics = (filledPage.match(/src="assets\//g) || []).length;
    const mb = (dirSize(dir) / (1024 * 1024)).toFixed(1);
    let line = `✓ ${p.slug.padEnd(16)} ${links} tagged links · ${pics} site images · ${mb} MB → ${relative(ROOT, dir)}${sep}`;

    if (wantZip) {
      const zipPath = join(OUT, `instasafe-${p.slug}.zip`);
      const entries = collect(dir, "instasafe/");
      writeFileSync(zipPath, zipSync(entries));
      const kb = (statSync(zipPath).size / 1024).toFixed(0);
      line += `  ·  ${relative(ROOT, zipPath)} (${kb} KB)`;
    }
    console.log(line);
  }

  if (failed) {
    console.error("\nNothing was written for the partners listed above. Fix the paths in partner-kit/src/page.html.");
    process.exit(1);
  }
}

build();
