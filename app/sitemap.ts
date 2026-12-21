import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/site";
import { REDIRECT_SOURCES, SECURITY_HOLD } from "@/lib/redirects";
import { isIndexable } from "@/lib/indexable";

/* Emitted once at build time — required by `output: "export"`, and true
   of the normal build as well. */
export const dynamic = "force-static";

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

/* TRAILING SLASH, TO MATCH THE CANONICALS. next.config.ts sets
   `trailingSlash: true`, so every page's canonical is
   https://instasafe.com/path/ — and a sitemap that lists /path without
   the slash is publishing a URL that 308s to its own canonical. That is
   the same fault lib/redirects.ts exists to prevent, one level down:
   a sitemap is a list of canonical URLs, not of redirect sources.
   The homepage is the one exception — SITE_URL already ends at the host,
   and `https://instasafe.com/` is what the live sitemap lists. */
const loc = (path: string) => `${SITE_URL}${path}${path.endsWith("/") ? "" : "/"}`;


/* Bespoke-built routes that live as static app routes rather than in the
   page registry. /v2/* archives and the lab pages (/components, /console,
   /flow-preview, /hero-calibrate) are deliberately absent — archives are
   noindexed and the lab is internal tooling. */
const BESPOKE = [
  /* /about-us moved out of the registry when app/about-us landed. It
     is a live indexed URL, so without this line the promotion would
     have quietly WITHDRAWN it from the sitemap. */
  "/about-us",
  /* /domain-joining left the registry when app/domain-joining landed,
     for the same reason and with the same consequence. It is the
     SEO-locked survivor of the /platform/domain-joining duplicate, so
     dropping it from the sitemap would have been the worst possible
     outcome of de-duplicating the pair. */
  "/domain-joining",
  "/brand",
  "/multifactor-authentication",
  "/multifactor-authentication/windows-login",
  "/zero-trust-network-access",
  "/zero-trust-application-access",
  "/zero-trust-features/always-on",
  "/zero-trust-features/device-binding",
  "/zero-trust-features/device-posture-check",
  "/zero-trust-features/single-sign-on",
  "/zero-trust-features/single-sign-on/login-race",
  "/platform",
  "/platform/iam",
  /* THE SAME TRAP, SPRUNG FIVE MORE TIMES. Every path below was an
     indexable page carrying BOTH a nav link and a footer link while
     the sitemap said nothing about it — the strongest internal links
     the site has, pointing at URLs Google was never told to fetch.

     The cause is the one /about-us and /security already record: a
     page that gains its own app/<route>/ folder leaves lib/site.ts,
     app/sitemap.ts walks that registry, and nothing fails when the
     entry disappears. It is silent by construction, which is why
     audit-links.mjs now fails the build on it rather than leaving the
     next promotion to be caught by eye. */
  "/platform/contextual-access",
  "/platform/endpoint-controls",
  "/careers",
  "/contact-us",
  "/partners",
  "/solutions",
  "/vpn-alternative",
  "/resource-center",
  "/instasafe-newsroom",
  "/awards",
  /* /security left the registry when app/security landed — same
     trap as /about-us above. It is a live indexed URL, so without
     this line the promotion would have withdrawn it. */
  "/security",
  /* /blog is the live indexed index, now served by app/blog off the Ghost
     Content API. Individual posts stay on Ghost at /blog/<slug> and are
     not enumerated here. */
  "/blog",
  "/book-a-demo",
  "/why-instasafe-zero-trust",
  "/integrations",
  /* Find My Login. Advertised deliberately: the whole point is to rank
     for "InstaSafe login" ahead of the demo form, so that the end users
     who search it stop arriving as false leads. */
  "/login",
  /* InstaSafe Academy. A new URL, advertised from day one: the training
     queries it answers ("cybersecurity training", "zero trust training")
     have never had a page on this site to rank. */
  "/academy",
  /* Support. A new URL, advertised from day one for the same reason
     /login is: "InstaSafe support" is a query the site has never had a
     page for, and the people typing it are customers who end up in the
     demo form instead. */
  "/support",
  /* Conditional access. Built standalone for a separate domain and
     carried no site furniture, but it is linked from the mega menu and
     the footer now, so it is a page of this site and has to be
     advertised like one. A nav link to a URL the sitemap withholds is
     the worst of both. */
  "/conditional-access",
  /* Post-quantum cryptography. A new URL, advertised from day one:
     "harvest now decrypt later" and "post quantum cryptography VPN"
     are queries this site has never had a page for, and the readers
     typing them are mid-evaluation rather than mid-purchase. Linked
     from the Resources pane and the footer, so withholding it would
     be the nav-link-to-an-unadvertised-URL trap recorded above. */
  "/harvest-now-decrypt-later-protection",
  /* Exposure Check. Pulled from this list on 2026-11-20 because the
     sitemap was advertising a URL production answered 404 for — the
     route was still untracked work. The route ships in the same commit
     as this line, so the withdrawal ends here. */
  "/research/exposure-check",
];

const PRIORITY: Record<string, number> = {
  platform: 0.8,
  solution: 0.8,
  compare: 0.7,
  industry: 0.6,
  integration: 0.6,
  resource: 0.6,
  feature: 0.6,
  company: 0.5,
  legal: 0.3,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  /* Seeded with the redirect sources as well as "/", so a path that
     answers 308 can never be published as a canonical URL. The page
     registry still carries the old /platform/* paths on purpose — they
     are what the redirects are FROM. */
  const seen = new Set<string>(["/", ...REDIRECT_SOURCES]);

  /* While the Trust Centre is held back, /security answers a 307 on
     that environment and a sitemap is a list of canonical URLs, not of
     redirect sources — the same rule the seed above applies to every
     other 308. The BESPOKE entry stays where it is: the hold is one
     environment variable, and the day it comes off the sitemap has to
     advertise this URL again without anybody editing a list. */
  if (SECURITY_HOLD) seen.add("/security");

  const rows: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
  ];

  /* `isIndexable` is the gate: a path is advertised only if it already
     ranks on the live site or if we finished it for version one. The
     other 57 URLs stay live and reachable — they are simply not
     submitted while their content is still a placeholder. */
  for (const path of BESPOKE) {
    if (seen.has(path) || !isIndexable(path)) continue;
    seen.add(path);
    rows.push({ url: loc(path), lastModified: now, changeFrequency: "monthly", priority: 0.9 });
  }

  for (const p of PAGES) {
    if (seen.has(p.path) || !isIndexable(p.path)) continue;
    seen.add(p.path);
    rows.push({
      url: loc(p.path),
      lastModified: now,
      changeFrequency: "monthly",
      priority: PRIORITY[p.kind] ?? 0.5,
    });
  }

  return rows;
}
