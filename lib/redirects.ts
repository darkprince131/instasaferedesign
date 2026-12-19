/**
 * Permanent redirects — the single source of truth.
 *
 * WHY THIS FILE EXISTS. These pairs were declared only in next.config.ts,
 * while the sitemap was built from the page registry — and the registry
 * still lists the OLD paths. The result was a sitemap publishing
 * /platform/sso and /platform/ztna, both of which answer 308 rather than
 * 200. A sitemap is a list of canonical URLs; putting redirects in it
 * spends crawl budget on hops and invites Google to pick the wrong
 * canonical, which is exactly the SEO equity these redirects were added
 * to protect.
 *
 * next.config.ts turns these into real redirects and app/sitemap.ts
 * filters the sources out, so the two can no longer disagree.
 *
 * Adding a redirect: put it here, nowhere else.
 */

export type Redirect = { source: string; destination: string; permanent: boolean };

/* DESTINATIONS CARRY THE TRAILING SLASH, because next.config.ts sets
   `trailingSlash: true` and Next normalises the slash in a SEPARATE hop
   from the redirect. With an unslashed destination the chain measured
   three hops: /platform/ztna → /platform/ztna/ (normalise) →
   /zero-trust-network-access (redirect) → /zero-trust-network-access/
   (normalise). Landing straight on the slashed canonical removes the
   last one. Google follows chains but dilutes across them, and a
   redirect that needs three hops to reach a 200 is a redirect that will
   eventually be reported as a soft error.

   Sources stay unslashed: Next matches them after normalisation, so one
   entry covers both forms. */
export const REDIRECTS: Redirect[] = [
  /* ▸ RETIRED 2026-09-06 ◂ The pricing page and the three comparison
     pages are not kept: the site does not publish prices, and the
     comparison argument now lives on Why InstaSafe and the Zero Trust
     guide. Data-loss prevention IS the endpoint-controls page. The nine
     old solution URLs below duplicated a /solutions/* page written
     since; each goes to the page that superseded it. All were indexed,
     so each is a 308 — equity passes, nothing 404s. */
  { source: "/instasafe-zero-trust-pricing", destination: "/contact-us/", permanent: true },
  { source: "/zero-trust-vs-vpn", destination: "/what-is-zero-trust/", permanent: true },
  { source: "/instasafe-zero-trust-vs-zscaler-private-access", destination: "/why-instasafe-zero-trust/", permanent: true },
  { source: "/instasafe-zero-trust-vs-fortinet-vpn", destination: "/why-instasafe-zero-trust/", permanent: true },
  { source: "/solutions/data-loss-prevention", destination: "/platform/endpoint-controls/", permanent: true },

  /* ▸ RENAMED 2026-12-19 ◂ The post-quantum page went live on 17 Dec at
     /post-quantum-cryptography and moved two days later to the phrase
     people actually search: "harvest now decrypt later". The old URL had
     one day of life and almost certainly no inbound links, but it was in
     the sitemap and the footer when it shipped, so it is redirected
     rather than dropped — a URL we advertised ourselves is a URL we
     answer for. 308, because the move is permanent. */
  { source: "/post-quantum-cryptography", destination: "/harvest-now-decrypt-later-protection/", permanent: true },
  { source: "/solutions/instasafe-secure-web-gateway", destination: "/secure-enterprise-browser/", permanent: true },
  { source: "/solutions/documentation-secure-web-gateway", destination: "/secure-enterprise-browser/", permanent: true },
  { source: "/solutions/internet-access-control", destination: "/secure-enterprise-browser/", permanent: true },
  { source: "/solutions/website-traffic-filtering", destination: "/secure-enterprise-browser/", permanent: true },
  { source: "/solutions/privileged-access-management", destination: "/solutions/privileged-access/", permanent: true },
  { source: "/solutions/pam-privilege-session-manager", destination: "/solutions/privileged-access/", permanent: true },
  { source: "/solutions/pam-privilege-password-manager", destination: "/solutions/privileged-access/", permanent: true },
  { source: "/secure-cloud-applications", destination: "/solutions/secure-cloud-access/", permanent: true },
  { source: "/secure-devops-access", destination: "/solutions/devops-security/", permanent: true },
  { source: "/secure-voip-access", destination: "/solutions/secure-voip/", permanent: true },
  { source: "/solutions/vdi-desktop-and-application-virtualization", destination: "/solutions/vdi-alternative/", permanent: true },
  { source: "/solutions/vdi-desktop-as-a-service", destination: "/solutions/vdi-alternative/", permanent: true },
  { source: "/solutions/vdi-remote-application-server", destination: "/solutions/vdi-alternative/", permanent: true },
  { source: "/solutions/vdi-secure-digital-workspace", destination: "/solutions/vdi-alternative/", permanent: true },
  /* Old build paths → canonical sitemap URLs (SEO-locked). */
  { source: "/platform/ztna", destination: "/zero-trust-network-access/", permanent: true },
  { source: "/platform/sso", destination: "/zero-trust-features/single-sign-on/", permanent: true },
  { source: "/features/device-binding", destination: "/zero-trust-features/device-binding/", permanent: true },

  /* WORDPRESS PAGES THE RELAUNCH DROPPED. All seven answered 200 on the
     old site, all seven 404 today, and Search Console's "Not found"
     count went from ~25 to 61 in the week after 15 Aug 2026 because of
     them. Each one goes to the page that answers the same question, not
     to the homepage: a redirect to "/" tells Google the old page's
     subject no longer exists here, and it is treated as a soft 404
     rather than as equity passed on.

     Where the closest match is a hub rather than a twin, the hub is
     still the honest answer — /zero-trust-features/ was an index of the
     feature pages and /platform/ is now that index. */
  { source: "/zero-trust-features", destination: "/platform/", permanent: true },
  { source: "/secure-identity-cloud", destination: "/platform/iam/", permanent: true },
  { source: "/instasafe-secure-access", destination: "/zero-trust-network-access/", permanent: true },
  { source: "/zero-trust-ransomware", destination: "/what-is-zero-trust/", permanent: true },
  { source: "/cybersecurity-cost", destination: "/contact-us/", permanent: true },
  { source: "/business-continuity-planning", destination: "/secure-remote-access/", permanent: true },
  /* An editorial listicle with no product equivalent. The newsroom is
     where that kind of writing lives now — closer than any product page
     and closer than the blog, which is a different corpus entirely. */
  { source: "/top-women-in-cybersecurity-in-india", destination: "/instasafe-newsroom/", permanent: true },

  /* THE PARTNER FORM LIVES ON /partners ITSELF. It had its own route
     for a day and does not any more — the application is a section of
     the page, anchored at #apply.

     Two sources land here. /partner (singular) is the form-location URL
     recorded against Zoho's "Website Partner Form" on 25 Aug 2026, and
     it must resolve rather than 404 for anyone following it out of the
     CRM. /partners/apply is the route that briefly existed; it was
     never deployed, so nothing in the index points at it, but a
     redirect costs nothing and a 404 on a URL we published in our own
     commit history is avoidable.

     Neither destination carries the #apply fragment: a redirect cannot,
     and the section is on the page either way. */
  { source: "/partner", destination: "/partners/", permanent: true },
  { source: "/partners/apply", destination: "/partners/", permanent: true },

  /* THE ALWAYS-ON DE-DUPLICATION. /platform/always-on was a NEW_IA
     scaffold ("Always-On Secure Access") answering 200 alongside
     /zero-trust-features/always-on. Not two features — one. Always-On
     is tunnel-at-boot on the device certificate, and both URLs were
     named for it. The survivor is the indexed, SEO-locked path with the
     bespoke build; the scaffold was the one Google could reasonably
     have picked as canonical instead. Its lib/site-ia.ts entry is
     removed in the same change. */
  { source: "/platform/always-on", destination: "/zero-trust-features/always-on/", permanent: true },

  /* THE DOMAIN-JOINING DE-DUPLICATION. /platform/domain-joining was a
     NEW_IA scaffold ("Remote Domain Joining") answering 200 alongside
     /domain-joining, each self-canonical — a duplicate that was live, not
     hypothetical. One feature, one URL: the survivor is the indexed,
     SEO-locked path in lib/indexable.ts, which now carries the bespoke
     build at app/domain-joining. Its lib/site-ia.ts entry is removed in
     the same change, and /domain-joining is listed in app/sitemap.ts's
     BESPOKE array because it left the page registry at the same time. */
  { source: "/platform/domain-joining", destination: "/domain-joining/", permanent: true },

  /* THE GEOFENCING MERGE. /platform/geofencing was a planned standalone
     page; it is now a section of /platform/contextual-access with its own
     anchor, and this is how the query keeps a landing target.

     The fragment is deliberate. A 301 to the page top would drop someone
     who searched "geofencing access control" at a hero about contextual
     access and make them hunt — which is the behaviour that makes merges
     lose the traffic they were supposed to consolidate. Landing on the
     heading is the whole point of having built that section properly. */
  {
    source: "/platform/geofencing",
    destination: "/platform/contextual-access/#geofencing",
    permanent: true,
  },

  /* RFC 9116 puts security.txt under /.well-known/ and allows the legacy
     root path to redirect there. No trailing slash on this destination:
     it is a file, and Next's trailing-slash rule skips /.well-known/. */
  { source: "/security.txt", destination: "/.well-known/security.txt", permanent: true },

  /* APP LINKS. Android and iOS both fetch an association file to decide
     whether this domain may hand credentials to the InstaSafe app, and
     both look for it under /.well-known/. The bare root paths are what
     older builds of the apps ask for, so they redirect to the real file
     rather than 404 and silently break autofill. Same no-trailing-slash
     reason as security.txt above: these are files.

     These two lived as an uncommitted edit on the production box until
     2026-12-04 — the next deploy that reset the tree would have taken
     the redirects out from under the apps. */
  { source: "/assetlinks.json", destination: "/.well-known/assetlinks.json", permanent: true },
  {
    source: "/apple-app-site-association",
    destination: "/.well-known/apple-app-site-association",
    permanent: true,
  },
];


/* ============================================================
   THE GLOSSARY — 96 term pages the relaunch dropped.

   ▸ 2026-10-05 ◂ THIS WHOLE LIST IS NOW DORMANT, AND THE PARAGRAPH
   BELOW IT WAS WRONG. The 96 pages were never lost. They live in a
   SECOND Ghost install (5.89) mounted at /glossary/ on the same legacy
   box as the blog — which is why the blog's Content API shows no
   glossary tag and no glossary posts: different site, different
   database. That install never stopped running; the relaunch simply
   stopped routing to it, so every term URL fell through to this app.
   Caddy now proxies /glossary and /glossary/* to it (see
   deploy/Caddyfile, the @glossary block), so none of the redirects
   below are ever reached — Caddy answers first. Ghost owns the index
   too, so the one-page term list in components/izpages/glossary/ is
   shadowed and unreachable while that rule stands. Keep both: they are
   the fallback if /glossary ever comes back to this app, which is the
   plan once the legacy box is retired. A full export of all 96 posts
   (html + plaintext + feature images + tags) is in
   `Claude outputs/glossary-ghost-export-2026-10-05.json`.

   --- what follows described the situation before that discovery ---

   They lived in a Ghost install mounted at /glossary/ and are not in
   the Ghost instance this site now reads: the Content API returns no
   glossary tag and no glossary posts, so there is nothing left to
   re-render. The corpus is gone unless someone still holds an export.
   The URL list below was recovered from the Internet Archive's index
   of instasafe.com/glossary/*, which returned exactly the 96 the
   Search Console 404 report counts.

   These pages carried the long tail. One of them,
   /glossary/what-is-a-vpn-passthrough/, lost 48.7K of the site's 105K
   impression drop by itself. They were ranking at positions nobody
   clicks, which is why the click loss was small — but that is what a
   long tail is, and Google finishes dropping 404s from the index
   within a few weeks.

   EACH TERM GOES TO THE PAGE THAT ANSWERS IT, never to the homepage
   and never to the /glossary/ index. A hundred URLs pointed at one
   index page is the textbook soft-404 pattern: Google reads it as "the
   content is gone" and passes nothing. Where a term has no exact
   twin — the OWASP API list, email SPF/DKIM — it goes to the nearest
   page that covers the same ground, because a redirect that is roughly
   right still passes equity and still lands a human somewhere useful.

   IF THE CONTENT IS FOUND, delete this block and restore the pages at
   the same paths instead. A 301 is the second-best outcome; the terms
   themselves ranked, and re-publishing them at their own URLs would
   recover the impressions rather than forwarding them.
   ============================================================ */
/* ▸ 2026-09-06 ◂ Every term now has its own entry on /glossary
   (components/izpages/glossary/glossary-data.ts, anchored by the old
   slug), so each old term URL lands on its definition rather than on a
   product page. The entry links onward to the product. */
export const GLOSSARY_REDIRECTS: Redirect[] = [
  /* Authentication factors and methods */
  { source: "/glossary/what-is-two-factor-authentication", destination: "/glossary/#what-is-two-factor-authentication", permanent: true },
  { source: "/glossary/what-is-three-factor-authentication", destination: "/glossary/#what-is-three-factor-authentication", permanent: true },
  { source: "/glossary/what-is-single-factor-authentication", destination: "/glossary/#what-is-single-factor-authentication", permanent: true },
  { source: "/glossary/what-is-cloud-mfa", destination: "/glossary/#what-is-cloud-mfa", permanent: true },
  { source: "/glossary/how-to-set-up-mfa-for-remote-desktop", destination: "/glossary/#how-to-set-up-mfa-for-remote-desktop", permanent: true },
  { source: "/glossary/what-is-biometric-authentication", destination: "/glossary/#what-is-biometric-authentication", permanent: true },
  { source: "/glossary/what-is-biometric-verification", destination: "/glossary/#what-is-biometric-verification", permanent: true },
  { source: "/glossary/what-is-certificate-based-authentication", destination: "/glossary/#what-is-certificate-based-authentication", permanent: true },
  { source: "/glossary/what-is-fido-authentication", destination: "/glossary/#what-is-fido-authentication", permanent: true },
  { source: "/glossary/what-is-webauthn", destination: "/glossary/#what-is-webauthn", permanent: true },
  { source: "/glossary/what-is-a-time-based-one-time-password-totp", destination: "/glossary/#what-is-a-time-based-one-time-password-totp", permanent: true },
  { source: "/glossary/limitations-of-knowledge-based-authentication", destination: "/glossary/#limitations-of-knowledge-based-authentication", permanent: true },
  { source: "/glossary/what-is-modern-authentication", destination: "/glossary/#what-is-modern-authentication", permanent: true },

  /* Single sign-on and federation */
  { source: "/glossary/what-is-web-sso", destination: "/glossary/#what-is-web-sso", permanent: true },
  { source: "/glossary/what-is-federated-identity-and-how-does-it-work", destination: "/glossary/#what-is-federated-identity-and-how-does-it-work", permanent: true },
  { source: "/glossary/what-is-adfs", destination: "/glossary/#what-is-adfs", permanent: true },
  { source: "/glossary/what-is-an-identity-provider-idp", destination: "/glossary/#what-is-an-identity-provider-idp", permanent: true },
  { source: "/glossary/what-is-web-access-management-wam", destination: "/glossary/#what-is-web-access-management-wam", permanent: true },

  /* Auth protocols and tokens */
  { source: "/glossary/what-is-oauth-2-0", destination: "/glossary/#what-is-oauth-2-0", permanent: true },
  { source: "/glossary/what-is-jwt-and-how-does-it-works", destination: "/glossary/#what-is-jwt-and-how-does-it-works", permanent: true },
  { source: "/glossary/what-is-ldap-authentication-and-how-does-it-work", destination: "/glossary/#what-is-ldap-authentication-and-how-does-it-work", permanent: true },
  { source: "/glossary/what-is-api-authentication-and-authorisation", destination: "/glossary/#what-is-api-authentication-and-authorisation", permanent: true },
  { source: "/glossary/what-is-authentication-authorisation-and-accounting-aaa", destination: "/glossary/#what-is-authentication-authorisation-and-accounting-aaa", permanent: true },
  { source: "/glossary/what-is-an-api-key", destination: "/glossary/#what-is-an-api-key", permanent: true },
  { source: "/glossary/what-is-email-authentication", destination: "/glossary/#what-is-email-authentication", permanent: true },
  { source: "/glossary/how-to-authenticate-your-email-in-5-steps", destination: "/glossary/#how-to-authenticate-your-email-in-5-steps", permanent: true },

  /* API-layer security */
  { source: "/glossary/how-to-secure-apis-from-injection-attacks", destination: "/glossary/#how-to-secure-apis-from-injection-attacks", permanent: true },
  { source: "/glossary/what-is-the-owasp-api-security-top-10", destination: "/glossary/#what-is-the-owasp-api-security-top-10", permanent: true },

  /* Identity management, generally */
  { source: "/glossary/what-is-identity-and-access-management-iam", destination: "/glossary/#what-is-identity-and-access-management-iam", permanent: true },
  { source: "/glossary/what-is-ciam", destination: "/glossary/#what-is-ciam", permanent: true },
  { source: "/glossary/what-is-identity-as-a-service", destination: "/glossary/#what-is-identity-as-a-service", permanent: true },

  /* Directories */
  { source: "/glossary/what-are-directory-services", destination: "/glossary/#what-are-directory-services", permanent: true },
  { source: "/glossary/what-is-azure-active-directory", destination: "/glossary/#what-is-azure-active-directory", permanent: true },
  { source: "/glossary/a-complete-guide-on-active-directory-authentication", destination: "/glossary/#a-complete-guide-on-active-directory-authentication", permanent: true },

  /* Joiner-mover-leaver */
  { source: "/glossary/what-is-automated-provisioning", destination: "/glossary/#what-is-automated-provisioning", permanent: true },
  { source: "/glossary/what-is-provisioning", destination: "/glossary/#what-is-provisioning", permanent: true },
  { source: "/glossary/what-is-deprovisioning", destination: "/glossary/#what-is-deprovisioning", permanent: true },
  { source: "/glossary/what-is-user-provisioning-and-deprovisioning", destination: "/glossary/#what-is-user-provisioning-and-deprovisioning", permanent: true },
  { source: "/glossary/what-is-just-in-time-provisioning", destination: "/glossary/#what-is-just-in-time-provisioning", permanent: true },
  { source: "/glossary/what-is-user-lifecycle-management", destination: "/glossary/#what-is-user-lifecycle-management", permanent: true },

  /* User administration */
  { source: "/glossary/what-is-user-management", destination: "/glossary/#what-is-user-management", permanent: true },
  { source: "/glossary/what-is-self-service-password-reset", destination: "/glossary/#what-is-self-service-password-reset", permanent: true },

  /* Access control and authorisation */
  { source: "/glossary/what-is-access-control-models", destination: "/glossary/#what-is-access-control-models", permanent: true },
  { source: "/glossary/what-is-role-based-access-control-rbac", destination: "/glossary/#what-is-role-based-access-control-rbac", permanent: true },
  { source: "/glossary/what-is-conditional-access", destination: "/glossary/#what-is-conditional-access", permanent: true },
  { source: "/glossary/what-is-geolocation-based-access", destination: "/glossary/#what-is-geolocation-based-access", permanent: true },
  { source: "/glossary/what-is-broken-access-control-vulnerability-and-how-to-prevent-it", destination: "/glossary/#what-is-broken-access-control-vulnerability-and-how-to-prevent-it", permanent: true },
  { source: "/glossary/authentication-vs-authorization", destination: "/glossary/#authentication-vs-authorization", permanent: true },
  { source: "/glossary/what-is-broken-function-level-authorisation-bfla", destination: "/glossary/#what-is-broken-function-level-authorisation-bfla", permanent: true },
  { source: "/glossary/what-is-broken-object-level-authorisation-bola-and-how-to-fix-it", destination: "/glossary/#what-is-broken-object-level-authorisation-bola-and-how-to-fix-it", permanent: true },

  /* Privilege */
  { source: "/glossary/what-are-privileged-accounts", destination: "/glossary/#what-are-privileged-accounts", permanent: true },
  { source: "/glossary/what-is-privileged-access-management-pam", destination: "/glossary/#what-is-privileged-access-management-pam", permanent: true },
  { source: "/glossary/what-is-privileged-identity-management-pim", destination: "/glossary/#what-is-privileged-identity-management-pim", permanent: true },
  { source: "/glossary/privilege-elevation-and-delegation-management", destination: "/glossary/#privilege-elevation-and-delegation-management", permanent: true },
  { source: "/glossary/what-is-least-privilege-access", destination: "/glossary/#what-is-least-privilege-access", permanent: true },
  { source: "/glossary/what-is-privileged-remote-access", destination: "/glossary/#what-is-privileged-remote-access", permanent: true },

  /* Privileged sessions */
  { source: "/glossary/what-is-privileged-session-management", destination: "/glossary/#what-is-privileged-session-management", permanent: true },

  /* What a VPN is — answered by the page arguing against one */
  { source: "/glossary/what-is-a-vpn", destination: "/glossary/#what-is-a-vpn", permanent: true },
  { source: "/glossary/what-is-a-business-vpn", destination: "/glossary/#what-is-a-business-vpn", permanent: true },
  { source: "/glossary/what-is-enterprise-vpn", destination: "/glossary/#what-is-enterprise-vpn", permanent: true },
  { source: "/glossary/what-is-site-to-site-vpn", destination: "/glossary/#what-is-site-to-site-vpn", permanent: true },
  { source: "/glossary/what-is-a-vpn-passthrough", destination: "/glossary/#what-is-a-vpn-passthrough", permanent: true },

  /* Remote access */
  { source: "/glossary/what-is-remote-access-vpn", destination: "/glossary/#what-is-remote-access-vpn", permanent: true },

  /* Always-on connectivity */
  { source: "/glossary/what-is-always-on-vpn", destination: "/glossary/#what-is-always-on-vpn", permanent: true },

  /* The comparison itself */
  { source: "/glossary/overview-of-ztna-vs-vpn", destination: "/glossary/#overview-of-ztna-vs-vpn", permanent: true },

  /* The model */
  { source: "/glossary/what-is-zero-trust", destination: "/glossary/#what-is-zero-trust", permanent: true },

  /* Network-layer zero trust */
  { source: "/glossary/what-is-zero-trust-network-access-ztna", destination: "/glossary/#what-is-zero-trust-network-access-ztna", permanent: true },
  { source: "/glossary/what-is-network-security", destination: "/glossary/#what-is-network-security", permanent: true },
  { source: "/glossary/what-is-network-segmentation", destination: "/glossary/#what-is-network-segmentation", permanent: true },
  { source: "/glossary/what-is-an-it-infrastructure-security", destination: "/glossary/#what-is-an-it-infrastructure-security", permanent: true },

  /* Cloud */
  { source: "/glossary/what-is-a-cloud-access-security-broker-casb", destination: "/glossary/#what-is-a-cloud-access-security-broker-casb", permanent: true },
  { source: "/glossary/what-is-a-cloud-proxy", destination: "/glossary/#what-is-a-cloud-proxy", permanent: true },
  { source: "/glossary/what-is-a-multi-tenant-cloud", destination: "/glossary/#what-is-a-multi-tenant-cloud", permanent: true },
  { source: "/glossary/what-is-cloud-network-security", destination: "/glossary/#what-is-cloud-network-security", permanent: true },
  { source: "/glossary/what-is-cloud-workload-security", destination: "/glossary/#what-is-cloud-workload-security", permanent: true },
  { source: "/glossary/what-is-hybrid-cloud-security", destination: "/glossary/#what-is-hybrid-cloud-security", permanent: true },
  { source: "/glossary/what-is-the-shared-responsibility-model", destination: "/glossary/#what-is-the-shared-responsibility-model", permanent: true },

  /* Endpoints and the threats against them */
  { source: "/glossary/what-is-endpoint-security", destination: "/glossary/#what-is-endpoint-security", permanent: true },
  { source: "/glossary/what-is-advanced-endpoint-protection", destination: "/glossary/#what-is-advanced-endpoint-protection", permanent: true },
  { source: "/glossary/what-is-next-generation-endpoint-security", destination: "/glossary/#what-is-next-generation-endpoint-security", permanent: true },
  { source: "/glossary/what-is-endpoint-management", destination: "/glossary/#what-is-endpoint-management", permanent: true },
  { source: "/glossary/why-is-endpoint-hardening-essential-for-cybersecurity", destination: "/glossary/#why-is-endpoint-hardening-essential-for-cybersecurity", permanent: true },
  { source: "/glossary/what-is-advanced-threat-protection", destination: "/glossary/#what-is-advanced-threat-protection", permanent: true },
  { source: "/glossary/what-is-malware", destination: "/glossary/#what-is-malware", permanent: true },
  { source: "/glossary/what-are-ransomware-attacks", destination: "/glossary/#what-are-ransomware-attacks", permanent: true },

  /* Data loss */
  { source: "/glossary/what-is-data-loss-prevention", destination: "/glossary/#what-is-data-loss-prevention", permanent: true },
  { source: "/glossary/how-to-implement-data-loss-prevention-strategy", destination: "/glossary/#how-to-implement-data-loss-prevention-strategy", permanent: true },
  { source: "/glossary/what-is-exact-data-match-edm", destination: "/glossary/#what-is-exact-data-match-edm", permanent: true },
  { source: "/glossary/what-is-a-data-breach", destination: "/glossary/#what-is-a-data-breach", permanent: true },

  /* Web and traffic filtering */
  { source: "/glossary/what-is-url-filtering", destination: "/glossary/#what-is-url-filtering", permanent: true },
  { source: "/glossary/what-is-web-content-filtering", destination: "/glossary/#what-is-web-content-filtering", permanent: true },
  { source: "/glossary/what-is-web-filtering", destination: "/glossary/#what-is-web-filtering", permanent: true },
  { source: "/glossary/what-is-greylisting", destination: "/glossary/#what-is-greylisting", permanent: true },

  /* Virtual desktops */
  { source: "/glossary/what-is-virtual-desktop-infrastructure", destination: "/glossary/#what-is-virtual-desktop-infrastructure", permanent: true },

  /* DevOps */
  { source: "/glossary/what-is-a-devsecops", destination: "/glossary/#what-is-a-devsecops", permanent: true },

  /* Compliance posture */
  { source: "/glossary/secure-by-design-for-regulatory-compliance", destination: "/glossary/#secure-by-design-for-regulatory-compliance", permanent: true },
];

/** Paths that must never appear in the sitemap, because they redirect. */
export const REDIRECT_SOURCES: ReadonlySet<string> = new Set(
  [...REDIRECTS, ...GLOSSARY_REDIRECTS].map((r) => r.source)
);

/* ============================================================
   THE TRUST CENTRE IS HELD BACK FROM PRODUCTION. Set by env, so it
   is one variable on the app box and nothing else in the world.

   WHY. components/izpages/trust/trust-data.ts states its own rule:
   a bracket is an unanswered question and the page renders it
   visibly so nothing ships half-known. Roughly fifty of them are
   still unanswered — "[CONFIRM: 27001:2013 or 27001:2022]", the
   certifying body, the audit window, the sub-processor list — and
   /security is the page a procurement reviewer opens FIRST. The
   file header said this body was "not wired to the live /security
   route until they are filled". It is wired now, so the hold has to
   live somewhere else, and this is it.

   WHY 307 AND NOT 404. The URL is indexed and ranks for "InstaSafe
   trust center", which is a name procurement searches by. A 404
   spends that. A temporary redirect keeps the URL, serves a reader
   the company credentials on /about-us, and tells Google nothing has
   moved permanently. `permanent: false` is a 307 in Next, not a 302;
   either is temporary and 307 also preserves the method.

   TO LIFT IT: fill the brackets in trust-data.ts, then remove
   IZ_SECURITY_HOLD from the box's .env.local and deploy. Nothing in
   this repository has to change, and no other environment is
   affected — the Netlify review build and every local build run
   without the variable and serve the page in full.
   ============================================================ */
export const SECURITY_HOLD = process.env.IZ_SECURITY_HOLD === "1";

export const HOLD_REDIRECTS: Redirect[] = SECURITY_HOLD
  ? [{ source: "/security", destination: "/about-us/", permanent: false }]
  : [];
