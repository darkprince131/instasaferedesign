import type { MetadataRoute } from "next";

/* APEX, NOT WWW. The live sitemap — the record of what Google actually
   has indexed — lists every URL as https://instasafe.com/..., with no
   www. Canonicals, sitemap <loc>s and the robots Host must name the SAME
   host the index already uses, or every canonical on the site points at
   a hostname the index does not know: if www redirects to apex they all
   point at a redirect and Google is free to pick its own canonical, and
   if both resolve the equity splits across two hosts.

   IF DNS ACTUALLY SERVES www AS PRIMARY, this is the one line to flip —
   but flip it in all three files together (layout.tsx, sitemap.ts,
   robots.ts) or they will disagree. */
const SITE_URL = "https://instasafe.com";

/* Emitted once at build time — required by `output: "export"`, and true
   of the normal build as well. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  /* INTERNAL REVIEW BUILDS REFUSE CRAWLERS. A preview is a second
     complete copy of the site on a host we do not control the linking
     of; letting it be crawled is how a staging build ends up competing
     with production in search.

     Keyed off PREVIEW_NOINDEX, deliberately NOT off NEXT_EXPORT — the
     production build is an export too, and it must be indexable. See
     lib/scripts/build-static.mjs. */
  if (process.env.PREVIEW_NOINDEX === "1") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    /* THREE SITEMAPS, because the corpus lives in three places. sitemap.ts
       enumerates the Next routes; the 330 blog posts are Ghost's, served
       through the /blog/* proxy, and Ghost maintains their sitemap
       itself. That file was reachable but unannounced — Google only knew
       about the posts because the same sitemap had been submitted by
       hand in Search Console years ago, which is a dependency on one
       person's console entry rather than on the site. Naming it here
       makes the site self-describing again.

       /glossary/sitemap.xml (added 2026-10-05) is a SECOND, separate
       Ghost install holding the 96 term pages, proxied the same way. Its
       URLs answered 404 for weeks and now answer 200 again, so announcing
       its sitemap is how they get recrawled rather than waiting for
       Google to retry pages it had started dropping. */
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/blog/sitemap.xml`,
      `${SITE_URL}/glossary/sitemap.xml`,
    ],
    host: SITE_URL,
  };
}
