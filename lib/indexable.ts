/**
 * WHAT GOOGLE IS TOLD ABOUT — the sitemap allow-list.
 *
 * The build serves 135 URLs so that nothing 404s, but only two kinds of
 * page should be ADVERTISED for indexing:
 *
 *   1. ALREADY_INDEXED — the 78 URLs on the live instasafe.com sitemap.
 *      These already rank. Withdrawing one from the sitemap while also
 *      unlinking it is how a page gets forgotten, so every one stays
 *      listed regardless of how finished its new design is.
 *
 *   2. SHIPPED — pages built bespoke for version one. New URLs that did
 *      not exist before and are genuinely finished.
 *
 * Everything else — the brand-new scaffolds that were never live — stays
 * reachable at its URL but is NOT submitted. Publishing dozens of thin
 * placeholder pages during a migration is a domain-wide quality signal,
 * not a per-page one. Promote a path by adding it to SHIPPED the day its
 * content becomes real.
 *
 * Generated from the live sitemap export, 2026-08-15.
 */

/** New URLs finished for version one. Add to this as pages are built. */
export const SHIPPED: ReadonlySet<string> = new Set([
  /* The logo download page. Added 2026-12-21: it is finished, it is the
     answer to a real query ("InstaSafe logo"), and it is the page a
     journalist or a partner lands on instead of mailing marketing. */
  "/brand",
  "/platform",
  "/platform/contextual-access",
  "/platform/endpoint-controls",
  "/platform/iam",
  "/platform/trust-engine",
  "/integrations",
  "/zero-trust-features/single-sign-on/login-race",
  "/multifactor-authentication/windows-login",
  /* Promoted 2026-09-01, when the eight bespoke industry heroes shipped.
     Partial builds on purpose: each of these has a real, hand-built hero
     — its own plate, headline and proof rail — but the body below it is
     still the shared scaffold sections. That is enough to advertise and
     enough to carry a nav slot; a visitor lands on something written for
     their industry rather than a stub. The three industry pages with no
     plate yet (/industries/banking, /industries/bpo,
     /industries/healthcare-pharma) are deliberately NOT here and must
     stay out of the nav and footer until they are built. */
  "/industries/nbfc",
  "/industries/fintech",
  "/industries/insurance",
  "/industries/it-ites",
  "/industries/manufacturing",
  "/industries/government-psu",
  "/industries/education",
  "/industries/energy-utilities",
  /* Promoted 2026-09-01, second pass: bespoke bodies shipped for the
     whole vertical set, so the three that had no plate art at the time
     of the first pass join it. Banking and BPO now carry plate heroes
     too; healthcare-pharma runs the same bespoke body under the
     scaffold hero until its plate is extracted. */
  "/industries/banking",
  "/industries/bpo",
  "/industries/healthcare-pharma",
  /* Promoted 2026-09-05: five verticals rebuilt from the old Zoho
     campaign landing pages, each with a full bespoke body — regulatory
     strip, the sector's access problem, the lands ledger, spec
     highlights, its own outcomes artifact, the proof wall, sector FAQs
     and a related rail. They carry NO PLATE HERO yet: no plate art has
     been extracted for them, so IndustryPage renders the scaffold hero
     plus the static regulatory strip, exactly as healthcare-pharma
     does. That is the same standard healthcare-pharma was promoted on
     — a written page, not a stub — but it is the first thing to fix
     when the next batch of plates is drawn. */
  "/industries/logistics",
  "/industries/real-estate",
  "/industries/retail",
  "/industries/saas",
  "/industries/b2b-ecommerce",
  /* Promoted 2026-09-03: all fourteen solution pages carry their own
     hero and at least one built, interactive use-case scene, and they
     now hold the Solutions menu, so the nav audit needs them here. */
  /* Promoted with its own build: the USB Boot Client page. A new URL
     that never existed on the old site, carrying a full bespoke body
     and its own hero figure. */
  "/solutions/usb-boot-client",
  "/solutions/byod",
  "/solutions/compliance",
  "/solutions/database-access",
  "/solutions/devops-security",
  "/solutions/hybrid-work",
  "/solutions/legacy-apps",
  "/solutions/mergers-acquisitions",
  "/solutions/privileged-access",
  "/solutions/secure-cloud-access",
  "/solutions/secure-remote-access",
  "/solutions/secure-voip",
  "/solutions/third-party-access",
  "/solutions/vdi-alternative",
  /* Promoted 2026-11-07, with the GitHub pair. The overview's own path
     is already in ALREADY_INDEXED (it is an old live URL); this is the
     architecture brief, a brand-new URL with a full bespoke body —
     exposure inventory, eight threat scenarios, both deployment
     patterns and the verification tests. A new URL that is genuinely
     finished has nothing to lose from being advertised. */
  "/solutions/vpn-alternative",
  /* Promoted 2026-09-05 with the case-study photography pass. A brand-new
     URL — not one of the inherited, capitalised case-study paths — built
     from InstaSafe's own collateral with the full story body and its own
     three photographs. Nothing links to it from the nav or the footer;
     the hub and /industries/insurance do, which the link audit permits. */
  "/case-studies/zero-trust-for-life-insurance",
  /* Promoted 2026-10-16, the day it shipped. /login is the Find My Login
     page: a brand-new URL built for a query the site has never answered
     ("InstaSafe login"), which end users of customers type and then,
     finding nothing, book a demo instead. It is in SHIPPED on day one
     for two reasons the other new pages did not have: it is finished
     rather than scaffolded, and the nav and the footer have to be
     allowed to link it, which the link audit gates on this list. */
  "/login",
  /* Promoted 2026-11-18, the day it shipped. /academy is InstaSafe
     Academy: a brand-new URL with a full bespoke body — learning
     paths, the certification ladder, delivery formats, labs and the
     audiences — and the footer has to be allowed to link it, which the
     link audit gates on this list. The courses themselves live on the
     learning platform, so the page is finished in the only sense that
     matters here: nothing on it is a placeholder. */
  "/academy",
  /* Conditional access. Linked from the mega menu and the footer, so the
     link audit needs it here and the sitemap gate has to pass it. */
  "/conditional-access",
  /* Promoted 2026-11-26, the day it shipped. /support is the second
     query this site never answered for existing customers, after
     "InstaSafe login": the support portal was reachable only from the
     help widget or the demo form's already-a-user branch, so people
     searching for support arrived in the sales CRM. Finished rather
     than scaffolded — the portal, the mailbox and the helpline are all
     real — and the footer has to be allowed to link it, which the link
     audit gates on this list. */
  "/support",
  /* Exposure Check: a tool URL with queries of its own. Off this list
     between 2026-11-20 and 2026-12-04, while the route existed only in
     the working tree and production answered 404. */
  "/research/exposure-check",
  /* Post-quantum cryptography, shipped 2026-12-17. A brand-new URL
     with no history, linked from the Resources pane and the footer,
     so the link audit needs it here. Finished rather than scaffolded:
     the one block that is not finished (the product spec) does not
     render at all while INSTASAFE_PQC.cleared is false. */
  "/harvest-now-decrypt-later-protection",
]);

/** Every path on the live sitemap. Do not remove entries. */
export const ALREADY_INDEXED: ReadonlySet<string> = new Set([
  "/",
  "/about-us",
  "/awards",
  "/blog",
  "/book-a-demo",
  "/careers",
  "/case-studies",
  "/case-studies/Zero-trust-for-ERP-Access",
  "/case-studies/Zero-trust-for-IT-sector",
  "/case-studies/Zero-trust-for-SAP-Access",
  "/case-studies/Zero-trust-for-banking",
  "/case-studies/Zero-trust-for-logistics",
  "/case-studies/Zero-trust-for-real-estate",
  "/clientless-remote-access",
  "/contact-us",
  "/craft-a-zero-trust-strategy",
  "/domain-joining",
  "/glossary",
  "/instasafe-newsroom",
  "/instasafe-on-gem",
  "/instasafe-zero-trust-pricing",
  "/instasafe-zero-trust-vs-fortinet-vpn",
  "/instasafe-zero-trust-vs-zscaler-private-access",
  "/ios-app-terms-of-use",
  "/multifactor-authentication",
  "/partners",
  "/privacy-policy",
  "/resource-center",
  "/secure-cloud-applications",
  "/secure-devops-access",
  "/secure-enterprise-browser",
  "/secure-remote-access",
  "/secure-voip-access",
  "/security",
  "/sitemap",
  "/solutions",
  "/solutions/data-loss-prevention",
  "/solutions/documentation-secure-web-gateway",
  "/solutions/idam-access-control",
  "/solutions/idam-authentication-protocols",
  "/solutions/idam-directory-sync",
  "/solutions/idam-lifecycle-management",
  "/solutions/idam-multi-factor-authentication",
  "/solutions/idam-reporting-and-analytics",
  "/solutions/idam-single-sign-on",
  "/solutions/idam-user-management",
  "/solutions/identity-governance-and-administration",
  "/solutions/instasafe-secure-web-gateway",
  "/solutions/internet-access-control",
  "/solutions/pam-privilege-password-manager",
  "/solutions/pam-privilege-session-manager",
  "/solutions/privileged-access-management",
  "/solutions/secure-access-for-github",
  "/solutions/secure-access-for-gitlab",
  "/solutions/secure-access-for-google-workspace",
  "/solutions/secure-access-for-jira",
  "/solutions/secure-access-for-outlook-web-access",
  "/solutions/secure-access-for-salesforce",
  "/solutions/secure-access-for-zoho",
  "/solutions/securing-access-for-icewarp-email",
  "/solutions/securing-access-for-microsoft-365",
  "/solutions/vdi-desktop-and-application-virtualization",
  "/solutions/vdi-desktop-as-a-service",
  "/solutions/vdi-remote-application-server",
  "/solutions/vdi-secure-digital-workspace",
  "/solutions/website-traffic-filtering",
  "/terms-and-conditions",
  "/the-state-of-zero-trust-security-2023",
  "/vpn-alternative",
  "/what-is-zero-trust",
  "/why-instasafe-zero-trust",
  "/zero-trust-application-access",
  "/zero-trust-features/always-on",
  "/zero-trust-features/device-binding",
  "/zero-trust-features/device-posture-check",
  "/zero-trust-features/single-sign-on",
  "/zero-trust-network-access",
  "/zero-trust-vs-vpn",
]);

/** A path may be advertised if it already ranks, or if we finished it. */
export const isIndexable = (path: string): boolean =>
  ALREADY_INDEXED.has(path) || SHIPPED.has(path);
