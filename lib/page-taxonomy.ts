/**
 * Page taxonomy — the two event-scoped dimensions every GA4 event carries.
 *
 * WHY THIS FILE EXISTS. The sitemap is 93 pages. A per-URL report is 93 rows
 * of noise, and the question the business actually asks — "do industry pages
 * or solution pages produce more demos, and which topic does the market shop
 * on" — cannot be read off it. Two dimensions collapse those 93 rows into
 * about a dozen answerable ones.
 *
 *   page_type   what KIND of page this is (solution, industry, feature, …)
 *   page_topic  what it is ABOUT (ztna, mfa, vpn_replacement, …)
 *
 * WHY A PATH CLASSIFIER AND NOT THE REGISTRY. `lib/site.ts` already carries a
 * `kind` per page, but it only covers the ~72 scaffolded routes — the 50
 * bespoke `app/**\/page.tsx` routes (home, MFA, ZTNA, the feature pages, the
 * demo form) are not in it, and those are exactly the pages that convert.
 * Importing the registry into the client bundle to classify a page would also
 * ship the whole content registry to every visitor. A pure function over the
 * pathname covers every route, bespoke or scaffolded, and costs nothing.
 *
 * WHEN YOU ADD A ROUTE. Add it here in the same change. A route with no rule
 * is not an error — it falls through to `other` / `none`, which is honest and
 * visible in the reports rather than silently mislabelled.
 *
 * THE VALUES ARE A CLOSED SET. GA4 custom dimensions are cardinality-limited
 * and, more importantly, a report is only readable if the values are stable.
 * Do not invent a value inline; add it to the union below so the compiler
 * catches every place that has to learn about it.
 */

export type PageType =
  | "home"
  | "solution"
  | "industry"
  | "feature"
  | "case_study"
  | "explainer"
  | "resource"
  | "company"
  | "legal"
  | "blog"
  | "careers"
  | "conversion" /* the forms and their thank-you pages */
  | "internal" /* /dev, /components, /console, /v2 — lab routes, noindexed */
  | "other";

export type PageTopic =
  | "ztna"
  | "mfa" /* the identity bucket: MFA, SSO, IAM, behavioural auth */
  | "vpn_replacement"
  | "secure_browser"
  | "device_posture"
  | "privileged_access"
  | "compliance"
  | "none";

export interface PageTaxonomy {
  page_type: PageType;
  page_topic: PageTopic;
}

/* Normalise before matching. next.config.ts sets `trailingSlash: true`, so
   every real URL ends in a slash and every rule here would otherwise need to
   be written twice. Query strings and hashes never reach usePathname(), but
   stripping them costs nothing and makes this safe to call on a raw URL. */
function normalise(pathname: string): string {
  const path = (pathname || "/").split("?")[0].split("#")[0].toLowerCase();
  if (path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

/* ── page_type ──────────────────────────────────────────────────────────
   Ordered. Exact matches first, then prefixes, most specific first. The
   first rule that matches wins, so /solutions/vpn-alternative is a solution
   (its prefix) and not an explainer (the word in its slug). */
const TYPE_EXACT: Record<string, PageType> = {
  "/": "home",

  /* CONVERSION. These four are the funnel's end, not "company" pages. The
     demo form and the contact form are separate key events (contact_request
     was split out of generate_lead on 17 Sep 2026) and both thank-you pages
     are still live routes that old GTM tags reference. */
  "/book-a-demo": "conversion",
  "/contact-us": "conversion",
  "/thank-you-demo": "conversion",
  "/thank-you-partner": "conversion",

  /* EXPLAINERS. Top-of-funnel education. Kept apart from `resource` because
     a resource is a thing you download and an explainer is a thing you read,
     and they behave completely differently in a path report. */
  "/what-is-zero-trust": "explainer",
  "/craft-a-zero-trust-strategy": "explainer",
  "/vpn-alternative": "explainer",
  "/why-instasafe-zero-trust": "explainer",
  "/glossary": "explainer",
  "/compare": "explainer",

  /* SOLUTIONS that live at the root rather than under /solutions. Both are
     SEO-locked legacy URLs; see lib/site.ts. */
  "/secure-remote-access": "solution",
  "/clientless-remote-access": "solution",

  /* FEATURE pages with root-level legacy URLs, same reason. */
  "/zero-trust-network-access": "feature",
  "/zero-trust-application-access": "feature",
  "/secure-enterprise-browser": "feature",
  "/domain-joining": "feature",
  "/integrations": "feature",

  /* RESOURCES. /resource-center is the hub; the report and the newsroom are
     downloads and announcements rather than product pages. */
  "/resource-center": "resource",
  "/instasafe-newsroom": "resource",
  "/the-state-of-zero-trust-security-2023": "resource",

  /* COMPANY. */
  "/about-us": "company",
  "/about": "company",
  "/awards": "company",
  "/partners": "company",
  "/customers": "company",
  "/security": "company",
  "/trust-center": "company",
  "/pricing": "company",
  "/instasafe-on-gem": "company",

  /* LEGAL. */
  "/privacy-policy": "legal",
  "/terms-and-conditions": "legal",
  "/ios-app-terms-of-use": "legal",
  "/sitemap": "legal",
};

const TYPE_PREFIX: [string, PageType][] = [
  /* INTERNAL FIRST. The lab routes are noindexed and must never be mistaken
     for content — /v2 in particular holds archived copies of real pages and
     would otherwise double-count them. */
  ["/dev/", "internal"],
  ["/v2", "internal"],
  ["/components", "internal"],
  ["/console", "internal"],
  ["/flow-preview", "internal"],
  ["/hero-calibrate", "internal"],
  ["/asset-guard", "internal"],

  ["/blog", "blog"],
  ["/careers", "careers"],

  ["/industries/", "industry"],
  ["/case-studies", "case_study"],
  ["/solutions", "solution"],

  /* /resources/what-is-* are explainers that happen to sit under /resources.
     This rule must come before the /resources one below. */
  ["/resources/what-is-", "explainer"],
  ["/resources/glossary", "explainer"],
  ["/resources", "resource"],

  ["/zero-trust-features", "feature"],
  ["/multifactor-authentication", "feature"],
  ["/platform", "feature"],

  ["/why-instasafe", "company"],
];

/* ── page_topic ─────────────────────────────────────────────────────────
   Same shape, same ordering rule. A page with no clear topic gets `none`
   rather than being forced into the nearest bucket — a wrong topic is worse
   than a missing one, because it moves budget. */
const TOPIC_EXACT: Record<string, PageTopic> = {
  "/": "ztna",

  "/zero-trust-network-access": "ztna",
  "/zero-trust-application-access": "ztna",
  "/what-is-zero-trust": "ztna",
  "/craft-a-zero-trust-strategy": "ztna",
  "/why-instasafe-zero-trust": "ztna",
  "/the-state-of-zero-trust-security-2023": "ztna",

  "/secure-enterprise-browser": "secure_browser",

  "/vpn-alternative": "vpn_replacement",
  "/secure-remote-access": "vpn_replacement",
  "/clientless-remote-access": "vpn_replacement",

  "/domain-joining": "device_posture",

  "/security": "compliance",
  "/trust-center": "compliance",
};

const TOPIC_PREFIX: [string, PageTopic][] = [
  /* IDENTITY. `mfa` is the bucket for everything authentication: MFA, SSO,
     IAM and behavioural auth. They are bought together and shopped together;
     splitting them would give four thin rows instead of one readable one. */
  ["/multifactor-authentication", "mfa"],
  ["/platform/mfa", "mfa"],
  ["/platform/sso", "mfa"],
  ["/platform/iam", "mfa"],
  ["/platform/behavioural-authentication", "mfa"],
  ["/zero-trust-features/single-sign-on", "mfa"],
  ["/resources/what-is-mfa", "mfa"],
  ["/resources/what-is-sso", "mfa"],
  ["/resources/what-is-iam", "mfa"],

  /* DEVICE TRUST. */
  ["/platform/device-", "device_posture"],
  ["/platform/endpoint-controls", "device_posture"],
  ["/platform/contextual-access", "device_posture"],
  ["/platform/trust-engine", "device_posture"],
  ["/zero-trust-features/device-", "device_posture"],
  ["/zero-trust-features/always-on", "device_posture"],

  /* BROWSER / BYOD. */
  ["/platform/secure-browser", "secure_browser"],
  ["/solutions/byod", "secure_browser"],
  ["/solutions/third-party-access", "secure_browser"],

  /* VPN REPLACEMENT — the biggest commercial motion on the site. */
  ["/solutions/vpn-alternative", "vpn_replacement"],
  ["/solutions/vdi-alternative", "vpn_replacement"],
  ["/solutions/secure-remote-access", "vpn_replacement"],
  ["/solutions/hybrid-work", "vpn_replacement"],
  ["/solutions/legacy-apps", "vpn_replacement"],
  ["/platform/clientless-access", "vpn_replacement"],

  /* PRIVILEGED ACCESS. */
  ["/solutions/privileged-access", "privileged_access"],
  ["/solutions/database-access", "privileged_access"],
  ["/solutions/devops-security", "privileged_access"],
  ["/solutions/secure-voip", "privileged_access"],

  /* COMPLIANCE. */
  ["/solutions/compliance", "compliance"],
  ["/why-instasafe/privacy-first", "compliance"],

  /* ZTNA, last, so the more specific rules above claim their pages first and
     the rest of the platform and ZT-feature surface falls here. */
  ["/platform/ztna", "ztna"],
  ["/platform/ztaa", "ztna"],
  ["/resources/what-is-ztna", "ztna"],
  ["/resources/what-is-sdp", "ztna"],
  ["/zero-trust-features", "ztna"],
  ["/platform", "ztna"],
];

function match<T>(path: string, exact: Record<string, T>, prefixes: [string, T][], fallback: T): T {
  const hit = exact[path];
  if (hit !== undefined) return hit;
  for (const [prefix, value] of prefixes) {
    if (path === prefix || path.startsWith(prefix)) return value;
  }
  return fallback;
}

export function classifyPath(pathname: string): PageTaxonomy {
  const path = normalise(pathname);
  return {
    page_type: match<PageType>(path, TYPE_EXACT, TYPE_PREFIX, "other"),
    page_topic: match<PageTopic>(path, TOPIC_EXACT, TOPIC_PREFIX, "none"),
  };
}
