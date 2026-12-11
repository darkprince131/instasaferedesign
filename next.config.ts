import type { NextConfig } from "next";

import { GLOSSARY_REDIRECTS, HOLD_REDIRECTS, REDIRECTS } from "./lib/redirects";

/* THE PRIVATE PREVIEW BUILD. `NEXT_EXPORT=1 npm run build` emits a folder
   of flat HTML instead of a server build, which is the only thing GitLab
   Pages can host — see .gitlab-ci.yml. It exists so the component lab at
   /components and the /dev/* review routes can be LOOKED AT by people who
   are not running the dev server, without any of it going live.

   Three things the export cannot carry, all switched off below rather
   than worked around: rewritten response headers, 308 redirects, and
   ISR. None of them matter to a preview — nothing is indexed, nothing is
   migrating, and a blog index frozen at build time is still the blog
   index. Production builds run without the variable and are unaffected. */
const PREVIEW = process.env.NEXT_EXPORT === "1";

/* THE PRODUCTION BOX SKIPS THE TYPE CHECK. DELIBERATELY. OFF BY DEFAULT.

   `next build` runs tsc and eslint over 265 routes. On a developer
   machine that costs about 90 seconds. On the app box — 2 vCPU, 908 MB
   RAM — it costs eighteen minutes of thrashing against swap, and it is
   eighteen minutes during which the site is DOWN, because `next build`
   clears the `.next` directory that `next start` is serving from. That
   pass is what turned a five-minute deploy into a 3h25m outage on
   12 Nov 2026 and a 1h15m one on 16 Nov. Both are written up in
   docs/rca-2026-11-12-site-outage.md.

   Skipping it on the box is safe for exactly one reason: `tsc --noEmit`
   is run before the commit, so the box's pass is a duplicate of a check
   that has already passed on the same code. KEEP THAT TRUE. The day
   something ships without being type-checked somewhere, this becomes
   what it looks like — a disabled safety net.

   It is an env var rather than a plain `true` because an unconditional
   skip would disable type checking for every local build as well, which
   is where the check actually earns its keep. deploy.sh on the box
   exports SKIP_TYPECHECK=1; nothing else sets it.

   This also replaces a hand-edit that lived UNCOMMITTED on the server
   after the first outage. `deploy.sh` starts with `git reset --hard`,
   so that copy was silently destroyed by the next deploy and the slow
   pass came back — which is what made the second outage slow. A
   committed switch cannot be wiped by a reset. */
const SKIP_TYPECHECK = process.env.SKIP_TYPECHECK === "1";

/* WHICH DIRECTORY THIS BUILD WRITES TO, and which one `next start`
   serves. Default `.next`, so nothing changes for a local build.

   It exists so the production box can stop taking the site down to
   deploy. `next build` CLEARS the directory it writes into, and
   `next start` serves from that same directory, so building in place
   on the serving host means the site has nothing to serve from the
   first second of the build — that is the mechanism behind both the
   12 Nov and 16 Nov outages (docs/rca-2026-11-12-site-outage.md).

   With this switch the box builds into the colour that is NOT live
   (`.next.a` / `.next.b`) while the running process keeps serving the
   other one, and only a pm2 restart with the new value moves traffic
   across. A failed build then changes nothing at all, and rolling
   back is a restart with the previous colour rather than a rebuild.

   It has to be read at BOTH build and run time, and pm2 is restarted
   with the variable set, because `next start` resolves the directory
   from this config. Renaming directories instead would leave the
   build's own `required-server-files.json` naming a path that no
   longer exists. */
const DIST_DIR = process.env.NEXT_DIST_DIR || ".next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  distDir: DIST_DIR,
  ...(SKIP_TYPECHECK
    ? {
        typescript: { ignoreBuildErrors: true },
        eslint: { ignoreDuringBuilds: true },
      }
    : {}),
  /* `X-Powered-By: Next.js` names the framework and version family to
     anyone scanning, and buys nothing. Caddy also strips it at the edge;
     this removes it at the source so a change to the edge config cannot
     quietly put it back. */
  poweredByHeader: false,
  ...(PREVIEW ? { output: "export" as const, images: { unoptimized: true } } : {}),
  /* EVERY LIVE URL ENDS IN A SLASH. The sitemap of the site currently in
     Google lists 78 URLs and all of them are `/about-us/`, not
     `/about-us`. Next's default (`false`) serves the unslashed form and
     answers 308 for the slashed one — so without this line every single
     indexed URL becomes a redirect hop on the day of the cutover, and
     the canonical form of every page in the index changes.
     A 308 does pass equity, so this is not fatal; it is just 78
     avoidable hops on the highest-value pages the site has. Serving the
     exact URLs Google already holds is strictly safer.

     Do not flip this without re-checking the sitemap: it changes what
     `app/sitemap.ts` emits and what every canonical tag says. */
  trailingSlash: true,
  /* STATIC ART IS NOT REVALIDATED ON EVERY VIEW. Next serves everything
     in public/ with `cache-control: public, max-age=0, must-revalidate`,
     so a returning visitor re-checks ~90 logos, badges and thumbnails on
     every navigation — 90 conditional requests to be told nothing changed.
     These files are not content-hashed, so `immutable` for a year would
     mean a replaced logo stays wrong for a year; 30 days plus
     stale-while-revalidate gets the repeat-view win and still refreshes
     within a release cycle. HTML is untouched — only these extensions. */
  ...(PREVIEW
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/:path*.(svg|png|jpg|jpeg|webp|avif|ico|woff2)",
              headers: [
                { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
              ],
            },
            /* A SHARED EXPOSURE-CHECK RESULT IS NOT A PAGE.
               Every result rewrites the URL to ?domain=<whatever was
               typed>, and those links get pasted into threads and
               tickets, so they WILL be crawled. Left alone that is one
               thin, near-identical page per domain anybody ever checked —
               index bloat on a domain whose whole migration is being
               judged on quality signals.

               `follow` rather than `nofollow` on purpose: the links out
               of a result (the fix section, the demo) are the ones worth
               following. The canonical on the page points at the clean
               URL as well; this is the half of it that a crawler obeys
               before it has parsed any HTML. */
            {
              source: "/research/exposure-check/",
              has: [{ type: "query" as const, key: "domain" }],
              headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
            },
            /* AND THE SAME FOR A CAMPAIGN LINK.
               Every entry point into this campaign carries ?src= so the
               weekly report can say which narrative actually moved
               people: src=blog-patching, src=email-cold, src=linkedin,
               src=webinar, src=partner. Those are the links that get
               posted publicly, so they are the ones a crawler reaches
               first, and one page per narrative is the same index bloat
               as one page per domain. The canonical in page.tsx points
               at the clean URL; this is the half a crawler obeys before
               it has parsed any HTML. */
            {
              source: "/research/exposure-check/",
              has: [{ type: "query" as const, key: "src" }],
              headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
            },
          ];
        },
        /* NOT FOR TAKING. The illustration files under these folders are
           fetched by the page (Sec-Fetch-Dest: empty / image) and must never
           be opened as a document — typing the URL, "open image in new tab",
           "save as". A navigation to one is rewritten to the guard route,
           which answers 403. This is a courtesy lock, not security: anyone
           with devtools can still take the markup, and nothing can stop
           that. Social crawlers fetch /og/* as documents, so /og is NOT on
           this list. PREVIEW has no rewrites (static export). */
        async rewrites() {
          const guard = (source: string) => ({
            source,
            has: [{ type: "header" as const, key: "sec-fetch-dest", value: "document" }],
            destination: "/asset-guard",
          });
          return [
            guard("/lineart/:path*"),
            guard("/industries/hero/:path*"),
            guard("/solutions/hero/:path*"),
            guard("/people/:path*"),
            guard("/illustrations/:path*"),
            guard("/case-studies/:key/:file.webp"),
            guard("/case-studies/:key/:file.jpg"),
            guard("/case-studies/:key/:file.png"),
          ];
        },
        async redirects() {
          /* Declared in lib/redirects.ts so app/sitemap.ts can exclude the
             same sources. Listing a redirect in the sitemap publishes a 308
             as if it were a canonical page.

             The glossary is a separate export only so the 96 dropped term
             URLs read as one block with one rationale; both arrays are the
             same shape and both are served here. */
          return [...REDIRECTS, ...GLOSSARY_REDIRECTS, ...HOLD_REDIRECTS];
        },
      }),
};

export default nextConfig;
