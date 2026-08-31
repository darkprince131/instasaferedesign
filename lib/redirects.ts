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
  { source: "/cybersecurity-cost", destination: "/instasafe-zero-trust-pricing/", permanent: true },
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
];


/* ============================================================
   THE GLOSSARY — 96 term pages the relaunch dropped.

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
export const GLOSSARY_REDIRECTS: Redirect[] = [
  /* Authentication factors and methods */
  { source: "/glossary/what-is-two-factor-authentication", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-three-factor-authentication", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-single-factor-authentication", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-cloud-mfa", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/how-to-set-up-mfa-for-remote-desktop", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-biometric-authentication", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-biometric-verification", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-certificate-based-authentication", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-fido-authentication", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-webauthn", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-a-time-based-one-time-password-totp", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/limitations-of-knowledge-based-authentication", destination: "/multifactor-authentication/", permanent: true },
  { source: "/glossary/what-is-modern-authentication", destination: "/multifactor-authentication/", permanent: true },

  /* Single sign-on and federation */
  { source: "/glossary/what-is-web-sso", destination: "/zero-trust-features/single-sign-on/", permanent: true },
  { source: "/glossary/what-is-federated-identity-and-how-does-it-work", destination: "/zero-trust-features/single-sign-on/", permanent: true },
  { source: "/glossary/what-is-adfs", destination: "/zero-trust-features/single-sign-on/", permanent: true },
  { source: "/glossary/what-is-an-identity-provider-idp", destination: "/zero-trust-features/single-sign-on/", permanent: true },
  { source: "/glossary/what-is-web-access-management-wam", destination: "/zero-trust-features/single-sign-on/", permanent: true },

  /* Auth protocols and tokens */
  { source: "/glossary/what-is-oauth-2-0", destination: "/solutions/idam-authentication-protocols/", permanent: true },
  { source: "/glossary/what-is-jwt-and-how-does-it-works", destination: "/solutions/idam-authentication-protocols/", permanent: true },
  { source: "/glossary/what-is-ldap-authentication-and-how-does-it-work", destination: "/solutions/idam-authentication-protocols/", permanent: true },
  { source: "/glossary/what-is-api-authentication-and-authorisation", destination: "/solutions/idam-authentication-protocols/", permanent: true },
  { source: "/glossary/what-is-authentication-authorisation-and-accounting-aaa", destination: "/solutions/idam-authentication-protocols/", permanent: true },
  { source: "/glossary/what-is-an-api-key", destination: "/solutions/idam-authentication-protocols/", permanent: true },
  { source: "/glossary/what-is-email-authentication", destination: "/solutions/idam-authentication-protocols/", permanent: true },
  { source: "/glossary/how-to-authenticate-your-email-in-5-steps", destination: "/solutions/idam-authentication-protocols/", permanent: true },

  /* API-layer security */
  { source: "/glossary/how-to-secure-apis-from-injection-attacks", destination: "/zero-trust-application-access/", permanent: true },
  { source: "/glossary/what-is-the-owasp-api-security-top-10", destination: "/zero-trust-application-access/", permanent: true },

  /* Identity management, generally */
  { source: "/glossary/what-is-identity-and-access-management-iam", destination: "/platform/iam/", permanent: true },
  { source: "/glossary/what-is-ciam", destination: "/platform/iam/", permanent: true },
  { source: "/glossary/what-is-identity-as-a-service", destination: "/platform/iam/", permanent: true },

  /* Directories */
  { source: "/glossary/what-are-directory-services", destination: "/solutions/idam-directory-sync/", permanent: true },
  { source: "/glossary/what-is-azure-active-directory", destination: "/solutions/idam-directory-sync/", permanent: true },
  { source: "/glossary/a-complete-guide-on-active-directory-authentication", destination: "/solutions/idam-directory-sync/", permanent: true },

  /* Joiner-mover-leaver */
  { source: "/glossary/what-is-automated-provisioning", destination: "/solutions/idam-lifecycle-management/", permanent: true },
  { source: "/glossary/what-is-provisioning", destination: "/solutions/idam-lifecycle-management/", permanent: true },
  { source: "/glossary/what-is-deprovisioning", destination: "/solutions/idam-lifecycle-management/", permanent: true },
  { source: "/glossary/what-is-user-provisioning-and-deprovisioning", destination: "/solutions/idam-lifecycle-management/", permanent: true },
  { source: "/glossary/what-is-just-in-time-provisioning", destination: "/solutions/idam-lifecycle-management/", permanent: true },
  { source: "/glossary/what-is-user-lifecycle-management", destination: "/solutions/idam-lifecycle-management/", permanent: true },

  /* User administration */
  { source: "/glossary/what-is-user-management", destination: "/solutions/idam-user-management/", permanent: true },
  { source: "/glossary/what-is-self-service-password-reset", destination: "/solutions/idam-user-management/", permanent: true },

  /* Access control and authorisation */
  { source: "/glossary/what-is-access-control-models", destination: "/solutions/idam-access-control/", permanent: true },
  { source: "/glossary/what-is-role-based-access-control-rbac", destination: "/solutions/idam-access-control/", permanent: true },
  { source: "/glossary/what-is-conditional-access", destination: "/solutions/idam-access-control/", permanent: true },
  { source: "/glossary/what-is-geolocation-based-access", destination: "/solutions/idam-access-control/", permanent: true },
  { source: "/glossary/what-is-broken-access-control-vulnerability-and-how-to-prevent-it", destination: "/solutions/idam-access-control/", permanent: true },
  { source: "/glossary/authentication-vs-authorization", destination: "/solutions/idam-access-control/", permanent: true },
  { source: "/glossary/what-is-broken-function-level-authorisation-bfla", destination: "/solutions/idam-access-control/", permanent: true },
  { source: "/glossary/what-is-broken-object-level-authorisation-bola-and-how-to-fix-it", destination: "/solutions/idam-access-control/", permanent: true },

  /* Privilege */
  { source: "/glossary/what-are-privileged-accounts", destination: "/solutions/privileged-access-management/", permanent: true },
  { source: "/glossary/what-is-privileged-access-management-pam", destination: "/solutions/privileged-access-management/", permanent: true },
  { source: "/glossary/what-is-privileged-identity-management-pim", destination: "/solutions/privileged-access-management/", permanent: true },
  { source: "/glossary/privilege-elevation-and-delegation-management", destination: "/solutions/privileged-access-management/", permanent: true },
  { source: "/glossary/what-is-least-privilege-access", destination: "/solutions/privileged-access-management/", permanent: true },
  { source: "/glossary/what-is-privileged-remote-access", destination: "/solutions/privileged-access-management/", permanent: true },

  /* Privileged sessions */
  { source: "/glossary/what-is-privileged-session-management", destination: "/solutions/pam-privilege-session-manager/", permanent: true },

  /* What a VPN is — answered by the page arguing against one */
  { source: "/glossary/what-is-a-vpn", destination: "/vpn-alternative/", permanent: true },
  { source: "/glossary/what-is-a-business-vpn", destination: "/vpn-alternative/", permanent: true },
  { source: "/glossary/what-is-enterprise-vpn", destination: "/vpn-alternative/", permanent: true },
  { source: "/glossary/what-is-site-to-site-vpn", destination: "/vpn-alternative/", permanent: true },
  { source: "/glossary/what-is-a-vpn-passthrough", destination: "/vpn-alternative/", permanent: true },

  /* Remote access */
  { source: "/glossary/what-is-remote-access-vpn", destination: "/secure-remote-access/", permanent: true },

  /* Always-on connectivity */
  { source: "/glossary/what-is-always-on-vpn", destination: "/zero-trust-features/always-on/", permanent: true },

  /* The comparison itself */
  { source: "/glossary/overview-of-ztna-vs-vpn", destination: "/zero-trust-vs-vpn/", permanent: true },

  /* The model */
  { source: "/glossary/what-is-zero-trust", destination: "/what-is-zero-trust/", permanent: true },

  /* Network-layer zero trust */
  { source: "/glossary/what-is-zero-trust-network-access-ztna", destination: "/zero-trust-network-access/", permanent: true },
  { source: "/glossary/what-is-network-security", destination: "/zero-trust-network-access/", permanent: true },
  { source: "/glossary/what-is-network-segmentation", destination: "/zero-trust-network-access/", permanent: true },
  { source: "/glossary/what-is-an-it-infrastructure-security", destination: "/zero-trust-network-access/", permanent: true },

  /* Cloud */
  { source: "/glossary/what-is-a-cloud-access-security-broker-casb", destination: "/secure-cloud-applications/", permanent: true },
  { source: "/glossary/what-is-a-cloud-proxy", destination: "/secure-cloud-applications/", permanent: true },
  { source: "/glossary/what-is-a-multi-tenant-cloud", destination: "/secure-cloud-applications/", permanent: true },
  { source: "/glossary/what-is-cloud-network-security", destination: "/secure-cloud-applications/", permanent: true },
  { source: "/glossary/what-is-cloud-workload-security", destination: "/secure-cloud-applications/", permanent: true },
  { source: "/glossary/what-is-hybrid-cloud-security", destination: "/secure-cloud-applications/", permanent: true },
  { source: "/glossary/what-is-the-shared-responsibility-model", destination: "/secure-cloud-applications/", permanent: true },

  /* Endpoints and the threats against them */
  { source: "/glossary/what-is-endpoint-security", destination: "/platform/endpoint-controls/", permanent: true },
  { source: "/glossary/what-is-advanced-endpoint-protection", destination: "/platform/endpoint-controls/", permanent: true },
  { source: "/glossary/what-is-next-generation-endpoint-security", destination: "/platform/endpoint-controls/", permanent: true },
  { source: "/glossary/what-is-endpoint-management", destination: "/platform/endpoint-controls/", permanent: true },
  { source: "/glossary/why-is-endpoint-hardening-essential-for-cybersecurity", destination: "/platform/endpoint-controls/", permanent: true },
  { source: "/glossary/what-is-advanced-threat-protection", destination: "/platform/endpoint-controls/", permanent: true },
  { source: "/glossary/what-is-malware", destination: "/platform/endpoint-controls/", permanent: true },
  { source: "/glossary/what-are-ransomware-attacks", destination: "/platform/endpoint-controls/", permanent: true },

  /* Data loss */
  { source: "/glossary/what-is-data-loss-prevention", destination: "/solutions/data-loss-prevention/", permanent: true },
  { source: "/glossary/how-to-implement-data-loss-prevention-strategy", destination: "/solutions/data-loss-prevention/", permanent: true },
  { source: "/glossary/what-is-exact-data-match-edm", destination: "/solutions/data-loss-prevention/", permanent: true },
  { source: "/glossary/what-is-a-data-breach", destination: "/solutions/data-loss-prevention/", permanent: true },

  /* Web and traffic filtering */
  { source: "/glossary/what-is-url-filtering", destination: "/solutions/website-traffic-filtering/", permanent: true },
  { source: "/glossary/what-is-web-content-filtering", destination: "/solutions/website-traffic-filtering/", permanent: true },
  { source: "/glossary/what-is-web-filtering", destination: "/solutions/website-traffic-filtering/", permanent: true },
  { source: "/glossary/what-is-greylisting", destination: "/solutions/website-traffic-filtering/", permanent: true },

  /* Virtual desktops */
  { source: "/glossary/what-is-virtual-desktop-infrastructure", destination: "/solutions/vdi-desktop-and-application-virtualization/", permanent: true },

  /* DevOps */
  { source: "/glossary/what-is-a-devsecops", destination: "/secure-devops-access/", permanent: true },

  /* Compliance posture */
  { source: "/glossary/secure-by-design-for-regulatory-compliance", destination: "/security/", permanent: true },
];

/** Paths that must never appear in the sitemap, because they redirect. */
export const REDIRECT_SOURCES: ReadonlySet<string> = new Set(
  [...REDIRECTS, ...GLOSSARY_REDIRECTS].map((r) => r.source)
);
