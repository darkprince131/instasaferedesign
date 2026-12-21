/* ============================================================
   Footer link columns — the single source for BOTH footers
   (IzFooterGrid on the homepage, IzFooter everywhere else).

   ▸ THE FOOTER MIRRORS THE NAV, NOTHING MORE ◂ Per the user's
   direction: whatever the nav carries, the footer carries, and the
   extras are gone. Platform is the mega-menu's own list; Resources
   is its four; Industries is the Solutions pane. Why InstaSafe is
   the one remaining plain nav link and sits under Company, together
   with the /solutions hub the Industries pane is opened from,
   because a column of one reads as a mistake.

   ▸ WHAT THIS COSTS, recorded so it is a decision and not an
   accident. CHASSIS here means this file plus iz-nav-data.tsx — the
   nav and the two footers, the only links that appear on every page.
   These indexed, ranking pages carry NO chassis link: /contact-us,
   /instasafe-zero-trust-pricing, /case-studies, /what-is-zero-trust,
   /the-state-of-zero-trust-security-2023, /security,
   /craft-a-zero-trust-strategy, the three comparison pages, and every
   /solutions/* and secure-*-access detail page. Most of them are
   linked from the body of at least one built page, which is worth
   something but is not the same thing. They still resolve and stay in
   the sitemap, so they will not 404 and are not de-indexed — but an
   indexed page the chassis never points at loses authority over time.
   Re-adding any of them is one line each here.

   Off that list since it was written: /glossary (Resources column),
   /careers and /partners (Company column), and /about-us, added to
   Company in the same change that gave the nav its Company group. Keep
   this paragraph honest — it is the only record of the trade, and a
   stale one is worse than none.

   ▸ ADDED 2026-09-06: the Solutions column — all fourteen /solutions/*
   pages, in the Solutions pane's order and with its labels. They were the
   largest set of indexed pages the chassis never pointed at (see the
   paragraph above; that sentence is now history). Balance, since five
   link columns of 14/14/16/6/5 rows would have left two stubs beside
   three towers: the footer renders TRACKS, not columns. Platform,
   Solutions and Industries each take a track; Resources and Company
   share the fourth, stacked, so the four tracks come out within a few
   rows of each other. This is the ordinary grammar of a large B2B
   footer (Cloudflare, Zscaler, Okta all run 5–7 columns of 8–16 rows
   with the short groups paired) — what it avoids is the alternative of
   splitting a 14-row list into two headed halves, which reads as two
   categories that do not exist.

   ▸ ADDED 2026-09-05: five more industry paths — /industries/logistics,
   /industries/real-estate, /industries/retail, /industries/saas and
   /industries/b2b-ecommerce — rebuilt from the old Zoho campaign
   landing pages and promoted to SHIPPED the same day. What that costs
   is honesty about their state: each has a full bespoke body, and none
   has plate hero art yet, so they open on the scaffold hero the way
   healthcare-pharma does. They also brought the Solutions pane's
   industry rail past what a single narrow column can hold; the rail is
   now a band under the three solution columns (see iznav.css). Two of
   the twelve old landing pages were deliberately NOT rebuilt: /Payment/
   was content-identical to fintech, and /IPO/ described a financing
   moment rather than a sector. Nothing points at either.

   ▸ ADDED 2026-09-01: the Industries column, eleven paths, mirroring
   the new Solutions mega-menu pane. These are new URLs rather than pages
   taken off the list above — none of them was on the live sitemap, and
   they entered the chassis the day their bespoke heroes shipped and
   lib/indexable.ts promoted them to SHIPPED. Their bodies below the hero
   are bespoke as of the same day — regulatory strip, the sector's access
   problem, a use-case ledger, spec highlights, an outcomes section with
   its own artifact, the proof wall, sector FAQs and a related rail — so
   the earlier reservation about heroes bolted to scaffold bodies no
   longer applies. What does still need recording: only two of the four
   cleared G2 quotes could be located in the repository, so five of
   those eleven carry no testimonial — and three of the five added on
   2026-09-05 carry none either, because neither cleared quote genuinely
   fits logistics, real estate or B2B e-commerce and those landing
   pages' own quotes are unattributed. See
   docs/industries-legal-followups.md.

   ▸ URLS ARE SEO-LOCKED ◂ every href is a path lib/indexable.ts
   would advertise. `lib/scripts/audit-links.mjs` runs as prebuild
   and fails the build if one drifts outside that gate or points at
   a route that does not exist.
   ============================================================ */

export type FooterLink = { label: string; href: string; badge?: string };
export type FooterColumn = { head: string; links: FooterLink[] };

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    head: "Platform",
    /* the Platform mega-menu pane, in its order, plus the strip link */
    links: [
      { label: "Multi-Factor Authentication", href: "/multifactor-authentication/" },
      { label: "Single Sign-On", href: "/zero-trust-features/single-sign-on/" },
      { label: "Device Binding", href: "/zero-trust-features/device-binding/" },
      { label: "Device Posture Check", href: "/zero-trust-features/device-posture-check/" },
      { label: "Always-On Connectivity", href: "/zero-trust-features/always-on/" },
      { label: "Domain Joining", href: "/domain-joining/" },
      { label: "Identity & Access Management", href: "/platform/iam/" },
      { label: "Contextual Access", href: "/platform/contextual-access/" },
      { label: "Conditional Access", href: "/conditional-access/" },
      { label: "The Trust Engine", href: "/platform/trust-engine/" },
      { label: "Zero Trust Network Access", href: "/zero-trust-network-access/" },
      { label: "Zero Trust Application Access", href: "/zero-trust-application-access/" },
      { label: "Endpoint Controls", href: "/platform/endpoint-controls/" },
      { label: "Secure Enterprise Browser", href: "/secure-enterprise-browser/" },
      { label: "Platform Overview", href: "/platform/" },
      { label: "Integrations", href: "/integrations/" },
    ],
  },
  {
    head: "Solutions",
    /* the Solutions pane's cells, in its order */
    links: [
      { label: "VPN Alternative", href: "/solutions/vpn-alternative/" },
      { label: "VDI Alternative", href: "/solutions/vdi-alternative/" },
      { label: "Legacy Application Access", href: "/solutions/legacy-apps/" },
      { label: "Secure Cloud & Multi-Cloud Access", href: "/solutions/secure-cloud-access/" },
      { label: "Secure VoIP Access", href: "/solutions/secure-voip/" },
      { label: "Secure Remote Access", href: "/solutions/secure-remote-access/" },
      { label: "Hybrid & Work-From-Home", href: "/solutions/hybrid-work/" },
      { label: "BYOD Security", href: "/solutions/byod/" },
      { label: "Third-Party & Vendor Access", href: "/solutions/third-party-access/" },
      { label: "USB Boot Client", href: "/solutions/usb-boot-client/" },
      { label: "M&A Access Integration", href: "/solutions/mergers-acquisitions/" },
      { label: "Privileged Access", href: "/solutions/privileged-access/" },
      { label: "DevOps Security", href: "/solutions/devops-security/" },
      { label: "Secure Database Access", href: "/solutions/database-access/" },
      { label: "Compliance & Regulatory", href: "/solutions/compliance/" },
      { label: "Clientless Remote Access", href: "/clientless-remote-access/" },
    ],
  },
  {
    head: "Industries",
    /* the Solutions pane's industry rail, in its order. Eleven Vol3
       verticals shipped 2026-09-01; five more — logistics, real estate,
       retail, SaaS and B2B e-commerce — shipped 2026-09-05, rebuilt
       from the old Zoho campaign landing pages. Sixteen rows makes this
       the longest column in the footer by some way, which is the price
       of mirroring the nav; if it ever needs splitting, split it in the
       nav first and let this follow, not the other way round. */
    links: [
      { label: "Banking & Financial Services", href: "/industries/banking/" },
      { label: "NBFC & Digital Lending", href: "/industries/nbfc/" },
      { label: "Fintech", href: "/industries/fintech/" },
      { label: "Insurance", href: "/industries/insurance/" },
      { label: "Manufacturing", href: "/industries/manufacturing/" },
      { label: "Energy & Utilities", href: "/industries/energy-utilities/" },
      { label: "Government & PSU", href: "/industries/government-psu/" },
      { label: "Education", href: "/industries/education/" },
      { label: "IT / ITES", href: "/industries/it-ites/" },
      { label: "BPO / Contact Centres", href: "/industries/bpo/" },
      { label: "Healthcare & Pharma", href: "/industries/healthcare-pharma/" },
      { label: "Logistics & Supply Chain", href: "/industries/logistics/" },
      { label: "Real Estate & Construction", href: "/industries/real-estate/" },
      { label: "Retail", href: "/industries/retail/" },
      { label: "SaaS & Digital Native", href: "/industries/saas/" },
      { label: "B2B E-commerce", href: "/industries/b2b-ecommerce/" },
    ],
  },
  {
    head: "Resources",
    /* the Resources pane, exactly, plus Documentation at the head of it.

       ▸ WHY IT LEADS ◂ every other link in this column is something to
       read ABOUT the product; the docs are how you run it. An evaluator
       who has finished a solution page and an admin mid-deployment are
       both looking for the same URL, and until 2026-09-04 the only route
       to it from this site was a search engine.

       ▸ THE TWO EXTERNAL LINKS IN THE CHASSIS ◂ Documentation and Events
       & Meetups both leave the site, so both are outside the sitemap gate
       by construction: audit-links.mjs only judges hrefs that start with
       "/". Events lives on the meetups subdomain, a separate app, and had
       no chassis link at all until 2026-10-13 — one tile at the foot of
       /resource-center was the whole route to it. FooterLink carries no `ext`
       flag and both footers render a plain anchor, so both open in the
       same tab. That is the right default for a footer — a new tab from
       a footer link is a surprise — and adding a flag would mean
       changing IzFooter and IzFooterGrid for two links. The solution
       pages' docs cards, which interrupt an evaluation mid-page, DO
       open a new tab; see components/izpages/solutions/SolutionPage.tsx. */
    links: [
      { label: "Documentation", href: "https://docs.instasafe.com/" },
      { label: "Resource Center", href: "/resource-center/" },
      { label: "Blog", href: "/blog/" },
      { label: "Glossary", href: "/glossary/" },
      { label: "What is Zero Trust?", href: "/what-is-zero-trust/" },
      { label: "Craft a Zero Trust strategy", href: "/craft-a-zero-trust-strategy/" },
      { label: "Harvest Now, Decrypt Later", href: "/harvest-now-decrypt-later-protection/" },
      { label: "Awards", href: "/awards/" },
      { label: "Newsroom", href: "/instasafe-newsroom/" },
      { label: "Events & Meetups", href: "https://meetups.instasafe.com/events" },
    ],
  },
  {
    head: "Company",
    /* the Solutions hub and Why InstaSafe, then the company pages —
       About Us, the partner program, and careers now that it is a real
       bespoke build with live openings. Mirrors the nav's Company column.
       Solutions stays here rather than heading the Industries column: it
       is the hub the pane opens from, not an industry. */
    links: [
      { label: "Solutions", href: "/solutions/" },
      { label: "Why InstaSafe", href: "/why-instasafe-zero-trust/" },
      { label: "About Us", href: "/about-us/" },
      { label: "Partner Program", href: "/partners/" },
      /* Added 2026-12-21 with /brand, directly under Partner Program
         because partners are who asks for the logo most often — a
         co-branded landing page or an event banner is the usual reason.
         It sits in Company rather than in Resources on purpose:
         Resources is things to READ, and this is a thing to take. */
      { label: "Brand Assets", href: "/brand/" },
      /* Added 2026-11-18 with /academy, in Company at the user's
         direction: the Academy is a part of the company with its own
         credentials and its own audience, not another thing to read
         alongside the blog and the glossary. It sits beside Careers for
         the same reason both are here. */
      { label: "Academy", href: "/academy/" },
      { label: "Contact Us", href: "/contact-us/" },
      /* Added 2026-11-26 with /support. Beside Contact Us on purpose:
         the two are the same question asked by different people, and a
         customer who needs the portal or the helpline should not have to
         decide which of them means "already paying". */
      { label: "Support", href: "/support/" },
      { label: "InstaSafe on GeM", href: "/instasafe-on-gem/" },
      { label: "Careers", href: "/careers/", badge: "We're hiring" },
    ],
  },
];

/* ▸ TRACKS ◂ what the two footers actually lay out. Three long columns
   stand alone; the two short ones share the last track, stacked. Add a
   column to FOOTER_COLUMNS and it must be placed here too, or it does
   not render — deliberately, so a fifth tower cannot appear by accident. */
export const FOOTER_TRACKS: FooterColumn[][] = (() => {
  const by = (head: string) => {
    const c = FOOTER_COLUMNS.find((x) => x.head === head);
    if (!c) throw new Error(`iz-footer-data: no column headed "${head}"`);
    return c;
  };
  return [[by("Platform")], [by("Solutions")], [by("Industries")], [by("Resources"), by("Company")]];
})();

/* ▸ THE LEGAL ROW ◂ rendered beside the copyright by both footers.
   The internal links are live, indexed URLs that have never had a chassis
   link; privacy in particular is referenced by every form on the site.
   Status is the one external link here — the Site24x7 status page — and is
   outside the sitemap gate by construction (audit-links.mjs judges only
   hrefs starting with "/"); it renders as a plain anchor, same tab. */
export const FOOTER_LEGAL: FooterLink[] = [
  { label: "Privacy", href: "/privacy-policy/" },
  { label: "Terms", href: "/terms-and-conditions/" },
  { label: "iOS terms", href: "/ios-app-terms-of-use/" },
  { label: "Sitemap", href: "/sitemap/" },
  /* Moved 2026-10-27 from instatrust.site24x7statusiq.com. The hash is
     part of the address, not decoration: StatusIQ serves the page from a
     client-side router and the bare host does not render the status
     board on its own. */
  { label: "Status", href: "https://instasafe.site24x7statusiq.com/#/" },
];
