/**
 * LINK AUDIT — runs as `prebuild`, so a bad link fails the build rather
 * than shipping. Two separate invariants, because they fail differently:
 *
 *   1. DEAD LINKS. Every internal href in the codebase must resolve to a
 *      route that exists — an app/ route, a page in the registry, or the
 *      source side of a redirect. A 404 behind a CTA is invisible in dev
 *      (the catch-all renders whatever you type at it only for paths in
 *      generateStaticParams) and costs a conversion in production.
 *
 *   2. THE SITEMAP GATE, applied to global navigation. Nav and footer are
 *      the strongest internal links the site has. `lib/indexable.ts`
 *      decides what Google is told about; the same list decides what the
 *      nav is allowed to point at, so we never funnel every crawl — or a
 *      buyer mid-evaluation — into a placeholder scaffold.
 *
 *   3. THE GATE'S OWN OBLIGATIONS, which are the same rule read the other
 *      way round. Putting a path in lib/indexable.ts is a promise to do
 *      two more things, and nothing used to check either:
 *
 *        a. ADVERTISE IT. app/sitemap.ts walks lib/site.ts plus a BESPOKE
 *           list. A page that gains its own app/<route>/ folder leaves
 *           the registry, and unless somebody remembers the BESPOKE line
 *           it silently stops being submitted. That had happened to five
 *           indexed pages — /careers, /contact-us, /partners and two
 *           /platform/* pages — every one of them carrying a nav link
 *           AND a footer link to a URL Google was never told to fetch.
 *
 *        b. LINK TO IT. An advertised page nothing points at from every
 *           page is an orphan: it stays indexed and loses authority. The
 *           footer mirrors the nav by design and does not list
 *           catalogues, so the catalogue is /sitemap — which means this
 *           check passes if a path is in the footer, the nav OR the HTML
 *           sitemap page, and fails only if it is in none of them.
 *
 * No check knows about anchors, query strings or external URLs.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..", "..");
const read = (p) => readFileSync(join(ROOT, p), "utf8");

/* ── the files whose links are gated, i.e. shown on every page ───────── */
const GLOBAL_NAV = [
  "components/home2/iz-nav-data.tsx",
  "components/home2/iz-footer-data.ts",
  "components/home2/IzNav.tsx",
  "components/home2/IzFooter.tsx",
  "components/home2/IzFooterGrid.tsx",
];

/* ── walk ────────────────────────────────────────────────────────────── */
const SKIP = new Set(["node_modules", ".git", "caveman", "content-review", "docs", "public"]);

/* ANY BUILD OUTPUT DIRECTORY, not just `.next`.
   The production deploy builds into `.next.a` / `.next.b` and serves the
   other one, so both sit in the working tree on the box. `.next` alone
   did not match either, and the audit walked the PREVIOUS build's
   compiled chunks: it found a URL this commit had just removed, baked
   into the JavaScript of the build still being served, and failed the
   prebuild on it. The deploy then aborted on `set -e`.
   Also skips `.motion`, the capture harness's frame output. */
/* `out` is the static export, the same class of thing as `.next.a`:
   compiled output that holds every URL the build knew about. */
const isBuildDir = (name) =>
  name.startsWith(".next") || name === ".motion" || name === "out";

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name) || isBuildDir(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else if (/\.(tsx?|jsx?|mjs)$/.test(name)) yield full;
  }
}

/* ── what routes exist ───────────────────────────────────────────────── */
const routes = new Set(["/"]);

// app/ directory routes, minus route groups, dynamic segments and dev pages
for (const file of walk(join(ROOT, "app"))) {
  if (!/[\\/]page\.tsx$/.test(file)) continue;
  const segs = relative(join(ROOT, "app"), file).split(sep).slice(0, -1);
  if (segs.some((s) => s.startsWith("[") || s.startsWith("(") || s === "dev")) continue;
  routes.add("/" + segs.join("/"));
}

// every path string in the two registries — tuple forms included
for (const f of ["lib/site.ts", "lib/site-ia.ts"]) {
  for (const [, p] of read(f).matchAll(/"(\/[a-zA-Z0-9\-_/.]*)"/g)) routes.add(p);
}

// redirect sources resolve too (next.config 308s them)
for (const [, p] of read("next.config.ts").matchAll(/source:\s*"(\/[^"]+)"/g)) routes.add(p);
// … and the module next.config imports them from — that is where they live
for (const [, p] of read("lib/redirects.ts").matchAll(/source:\s*"(\/[^"]+)"/g)) routes.add(p);

/* ── the sitemap gate ────────────────────────────────────────────────── */
const idx = read("lib/indexable.ts");
const set = (name) =>
  new Set(
    [
      ...idx
        .match(new RegExp(`export const ${name}[^=]*=\\s*new Set\\(\\[([\\s\\S]*?)\\]\\)`))[1]
        .matchAll(/"([^"]+)"/g),
    ].map((m) => m[1])
  );
const gate = new Set([...set("SHIPPED"), ...set("ALREADY_INDEXED")]);

/* -- what the sitemap actually emits -------------------------------- */
/* Deliberately permissive: a path counts as advertised if it is in
   BESPOKE or appears anywhere in either registry. The failure this
   guards against is a path in NEITHER, which is exactly what a registry
   entry deleted during an app/ promotion looks like. */
const smSrc = read("app/sitemap.ts");
const trim = (p) => p.replace(/\/$/, "") || "/";
const bespoke = new Set(
  [...smSrc
    .slice(smSrc.indexOf("const BESPOKE = ["), smSrc.indexOf("const PRIORITY"))
    .matchAll(/"(\/[^"]*)"/g)].map((m) => trim(m[1]))
);
const registry = new Set();
for (const f of ["lib/site.ts", "lib/site-ia.ts"])
  for (const [, p] of read(f).matchAll(/"(\/[a-zA-Z0-9\-_/.]*)"/g)) registry.add(trim(p));

/* A 308 source is never a canonical URL, so the sitemap withholds it on
   purpose (the `seen` seed in app/sitemap.ts). Stale gate entries for
   retired pages are not failures. */
const redirectSources = new Set();
for (const [, p] of read("lib/redirects.ts").matchAll(/source:\s*"(\/[^"]+)"/g))
  redirectSources.add(trim(p));

/* Where an advertised page may be reachable FROM: the chassis, or the
   HTML sitemap page the footer's Sitemap link goes to. */
const CATALOGUE = [...GLOBAL_NAV, "components/izpages/legal/SitemapLinks.tsx"];
const catalogued = new Set();
for (const f of CATALOGUE)
  for (const [, href] of read(f).matchAll(/href[=:]\s*"([^"]+)"/g)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    catalogued.add(trim(href.split(/[?#]/)[0]));
  }

const unadvertised = [];
const orphaned = [];
for (const path of gate) {
  if (redirectSources.has(path) || !routes.has(path)) continue;
  if (!bespoke.has(path) && !registry.has(path)) unadvertised.push(path);
  if (!catalogued.has(path)) orphaned.push(path);
}

/* ── paths a reverse proxy serves, not Next ──────────────────────────
   Caddy sends /blog/* to the Ghost instance, so app/blog/page.tsx owns
   the index and Ghost owns every post under it. Those post URLs are
   real and must not be reported dead, but nothing in this repo lists
   them — THE SLUG ITSELF IS NOT CHECKED HERE. A mistyped post link
   passes this audit and 404s in production, so when you hard-link a
   post from a page, paste the slug from the Ghost admin rather than
   typing it.

   /glossary/* is deliberately NOT in this list: that second Ghost
   install is alive on the legacy box but Caddy has no route to it, so
   a link there really would be dead. */
const PROXIED = ["/blog/"];
const proxied = (path) => PROXIED.some((p) => path.startsWith(p));

/* ── collect and judge ───────────────────────────────────────────────── */
const dead = [];
const ungated = [];

for (const file of walk(ROOT)) {
  const rel = relative(ROOT, file).split(sep).join("/");
  if (rel.startsWith("app/dev/") || rel.startsWith("components/dev/") || rel.startsWith("lib/scripts/")) continue;
  const gated = GLOBAL_NAV.includes(rel);

  for (const [, href] of read(rel).matchAll(/href[=:]\s*"([^"]+)"/g)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const path = href.split(/[?#]/)[0].replace(/\/$/, "") || "/";
    if (path.startsWith("/api/") || /\.[a-z0-9]+$/i.test(path)) continue;
    if (!routes.has(path) && !proxied(path)) dead.push(`${rel}  →  ${href}`);
    else if (gated && !gate.has(path)) ungated.push(`${rel}  →  ${href}`);
  }
}

const report = (title, rows, why) => {
  if (!rows.length) return 0;
  console.error(`\n✗ ${title} (${rows.length})\n  ${why}`);
  for (const r of [...new Set(rows)].sort()) console.error("    " + r);
  return 1;
};

const failed =
  report("Dead internal links", dead, "no route, registry entry or redirect serves these paths:") +
  report(
    "Global nav links a page the sitemap will not advertise",
    ungated,
    "add the path to SHIPPED in lib/indexable.ts once its content is real, or unlink it:"
  ) +
  report(
    "Inside the sitemap gate, but the sitemap does not emit it",
    unadvertised,
    "the page left lib/site.ts, usually when it gained its own app/ folder - add it to BESPOKE in app/sitemap.ts:"
  ) +
  report(
    "Advertised but linked from nothing site-wide",
    orphaned,
    "add it to the footer or the nav, or to components/izpages/legal/SitemapLinks.tsx, which the footer's Sitemap link reaches:"
  );

if (failed) {
  console.error("");
  process.exit(1);
}
console.log(
  `✓ links: ${routes.size} routes known, nav and footer inside the sitemap gate, `
    + `${gate.size} advertised paths all emitted and reachable`
);
