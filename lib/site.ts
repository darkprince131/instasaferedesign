/**
 * Central page registry + navigation source-of-truth.
 *
 * Every URL here mirrors the LIVE instasafe.com sitemap (SEO-locked — do not
 * rename). Fully-built pages (home, MFA, IAM, ZTNA, SSO, Always-On, Device
 * Binding) are NOT in `SCAFFOLD_PAGES`; they own dedicated routes that take
 * precedence over the [...slug] catch-all. Everything else is served from the
 * catch-all using these records until it gets a bespoke build.
 */

import { NEW_IA } from "./site-ia";

export type PageKind =
  | "platform"
  | "solution"
  | "industry"
  | "compare"
  | "resource"
  | "company"
  | "integration"
  | "feature"
  | "legal";

export interface PageDef {
  path: string; // canonical path, no trailing slash
  title: string; // <title> (layout appends " | InstaSafe")
  eyebrow: string;
  h1: string;
  highlight?: string[]; // words in h1 to gradient-highlight
  sub: string;
  desc?: string; // meta description (defaults to sub)
  kind: PageKind;
  points?: { h: string; p: string }[];
  /**
   * Outbound destinations a hub page sends visitors to. Optional and
   * additive — pages without it render exactly as before. Each tile may
   * carry a second link (`altLabel` + `altHref`) for the common case of
   * one destination with two views, e.g. upcoming vs past events.
   */
  tiles?: {
    h: string;
    p: string;
    href: string;
    cta: string;
    altHref?: string;
    altLabel?: string;
  }[];
}

const P = (p: PageDef): PageDef => ({ ...p, desc: p.desc ?? p.sub });

/* ───────────────────────── PLATFORM / PRODUCT ───────────────────────── */
const platform: PageDef[] = [
  P({
    path: "/platform",
    kind: "platform",
    eyebrow: "Platform overview",
    title: "The InstaSafe ZTNA Platform — One Console for Every Access Decision",
    h1: "One platform for every access decision.",
    highlight: ["Every", "Access", "Decision."],
    sub: "InstaSafe unifies ZTNA, identity, MFA, device trust, endpoint control and session recording in a single console, replacing four or five point products. Aligned with NIST SP 800-207 and the CSA Software-Defined Perimeter.",
    points: [
      { h: "Identity & Auth", p: "8 auth profiles, 6 MFA methods, 3 directory providers; SAML, OAuth, OIDC, RADIUS." },
      { h: "Secure App Access", p: "7 app types (FQDN, WEB, RDP, SSH, VNC, DB, WFS), 8 DB drivers, agentless access." },
      { h: "Privileged Sessions", p: "Recording, watermark, copy-paste and download blocking." },
      { h: "Device Trust", p: "25 check types, 1,500+ OS combos, 144 named rules." },
      { h: "Endpoint Management", p: "Software push, geofencing, app blocker, shift schedules, risk profiles." },
      { h: "Analytics & SIEM", p: "7 SIEM formats, 11 report types, 202 event types." },
    ],
  }),
  /* /zero-trust-application-access is BESPOKE — app/zero-trust-application-access.
     Its registry entry was removed when that route landed; leaving it here
     would put the path in generateStaticParams as well and collide. */
  P({
    path: "/secure-enterprise-browser",
    kind: "platform",
    eyebrow: "Secure Enterprise Browser",
    title: "Secure Enterprise Browser — Built-in DLP",
    h1: "The browser that doesn't leak.",
    highlight: ["Doesn't", "Leak."],
    sub: "A hardened Chromium browser with built-in DLP, MFA and granular controls: block copy-paste, downloads and screen recording on sensitive web apps.",
    points: [
      { h: "Built-in DLP", p: "Copy-paste block, download block and watermark overlay on protected apps." },
      { h: "Built-in MFA", p: "Step-up authentication for sensitive applications, no app changes needed." },
      { h: "Threat protection", p: "Defends against plugin vulnerabilities, popup redirects and credential theft." },
      { h: "Cross-platform", p: "Runs on Windows, Linux and macOS." },
    ],
  }),






];

/* ───────────────────────── SOLUTIONS · USE CASE ───────────────────────── */
const solutions: PageDef[] = [
  P({
    path: "/solutions",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Solutions — Zero Trust for Every Access Use Case",
    h1: "Zero Trust for every way you work.",
    highlight: ["Every", "Way", "You", "Work."],
    sub: "Retiring the VPN, securing remote teams, DevOps, cloud apps, VoIP. InstaSafe ZTNA maps one platform onto every access use case.",
  }),
  /* /vpn-alternative was promoted to a bespoke build — app/vpn-alternative.
     Its title and description moved there byte-identical; the registry
     entry is gone so the catch-all no longer claims the slug. */
  P({
    path: "/secure-remote-access",
    kind: "solution",
    eyebrow: "Secure Remote Access",
    title: "Secure Remote Access — Every Worker, Every Device",
    h1: "Secure every remote worker. Every device. Everywhere.",
    highlight: ["Everywhere."],
    sub: "Give your distributed workforce fast, verified access to exactly the apps they need, with device posture, MFA and full session visibility built in.",
    points: [
      { h: "Agent & agentless", p: "Deploy a lightweight agent or run fully clientless from the browser." },
      { h: "Device posture", p: "25 device checks clear before any connection is allowed." },
      { h: "Every platform", p: "Windows, Linux, macOS, iOS and Android." },
      { h: "Always-On option", p: "Boot-time protection that connects before the user logs in." },
    ],
  }),
  P({
    path: "/clientless-remote-access",
    kind: "solution",
    eyebrow: "Clientless Access",
    title: "Clientless / Agentless Access — Zero Install",
    h1: "Zero Trust access. Zero install.",
    highlight: ["Zero", "Install."],
    sub: "WEB, RDP, SSH and VNC apps open straight from the browser. Good for contractors, BYOD and new joiners: full security, nothing to deploy.",
    points: [
      { h: "Nothing to install", p: "Apps open from the browser portal — no agent on the endpoint." },
      { h: "Contractor-ready", p: "Onboard third parties via CSV import with time-boxed access." },
      { h: "Still enforced", p: "MFA, device check, session recording and DLP all apply." },
    ],
  }),



  /* /domain-joining is BESPOKE — app/domain-joining. Its PageDef was
     removed when that static segment landed: leaving it here would put
     the path into the catch-all's generateStaticParams as well and the
     two routes would collide on export. Same arrangement as /about-us.

     IT IS ALSO A LIVE, INDEXED URL, so it is listed in app/sitemap.ts's
     BESPOKE array — without that line this promotion would have quietly
     WITHDRAWN it from the sitemap, which is the trap /about-us hit.

     The duplicate /platform/domain-joining scaffold is retired into this
     path by lib/redirects.ts. */
  // VDI alternative cluster






];

/* ───────────────────────── IDAM CLUSTER (→ IAM) ───────────────────────── */
const idam: PageDef[] = [
  ["/solutions/idam-single-sign-on", "Single Sign-On (IDAM)", "One Login Across Every App.", ["One", "Login"], "One authenticated session launches every assigned app — SAML 2.0, OAuth and OIDC, with desktop and Kerberos SSO."],
  ["/solutions/idam-multi-factor-authentication", "Multi-Factor Authentication (IDAM)", "A Second Factor, Everywhere.", ["Second", "Factor,"], "Six MFA methods — OTP, TOTP, push, biometrics, certificate and hardware token — layered onto any app or VPN."],
  ["/solutions/idam-access-control", "Access Control (IDAM)", "Granular Access Control.", ["Granular"], "Decide access with 21 rule combinations: who is asking, what they want to reach, and the conditions around the request. Allow it, deny it, or wave it through."],
  ["/solutions/idam-directory-sync", "Directory Sync (IDAM)", "Sync Every Directory.", ["Every", "Directory."], "Syncs your users from Azure AD / Entra, Google Workspace, or anything that speaks SCIM. Both directions, with full Active Directory support."],
  ["/solutions/idam-user-management", "User Management (IDAM)", "Users and Groups, in One Place.", ["One", "Place."], "Provision, group and role-manage users with role-based access control and self-service password reset."],
  ["/solutions/idam-lifecycle-management", "Lifecycle Management (IDAM)", "Joiner, Mover, Leaver — Handled.", ["Handled."], "Inactive-user management, shift schedules and scheduled suspension close the gaps a manual JML process leaves open."],
  ["/solutions/idam-reporting-and-analytics", "Reporting & Analytics (IDAM)", "Every Event, On the Record.", ["On", "the", "Record."], "11 report types and 202 event types stream to 7 SIEM formats — every login, denial and posture change logged."],
  ["/solutions/idam-authentication-protocols", "Authentication Protocols (IDAM)", "Every Protocol You Run.", ["Every", "Protocol"], "SAML, OAuth, OpenID Connect, RADIUS, TACACS, Kerberos and FIDO — InstaSafe ZTNA speaks them all."],
  ["/solutions/identity-governance-and-administration", "Identity Governance & Administration", "Govern Identity End to End.", ["End", "to", "End."], "Directory sync, access control, lifecycle and reporting in one identity governance layer — the IGA backbone of InstaSafe ZTNA."],
].map(([path, title, h1, highlight, sub]) =>
  P({
    path: path as string,
    kind: "platform",
    eyebrow: "Identity & Access",
    title: title as string,
    h1: h1 as string,
    highlight: highlight as string[],
    sub: sub as string,
  })
);

/* ───────────────────────── FEATURES ───────────────────────── */
const features: PageDef[] = [
  /* /zero-trust-features/device-posture-check is BESPOKE —
     app/zero-trust-features/device-posture-check. Its registry entry was
     removed when that route landed; leaving it here would also put the
     path in generateStaticParams and collide. */
];

/* ───────────────────────── COMPARE ───────────────────────── */
const compare: PageDef[] = [



];

/* ───────────────────────── INTEGRATIONS ───────────────────────── */
const integration: PageDef[] = [
  ["/solutions/securing-access-for-microsoft-365", "Microsoft 365"],
  ["/solutions/secure-access-for-google-workspace", "Google Workspace"],
  ["/solutions/secure-access-for-salesforce", "Salesforce"],
  ["/solutions/secure-access-for-jira", "Jira"],
  /* Neither GitHub nor GitLab is in this tuple list. They share one
     written body (components/izpages/solutions/data-f.tsx), so the
     generated title and description would be the one thing the
     scaffold still owns on a page that is otherwise written — and the
     generic sub is what Google would print under it. Their records
     are the explicit entries below. */
  ["/solutions/secure-access-for-zoho", "Zoho"],
  ["/solutions/secure-access-for-outlook-web-access", "Outlook Web Access"],
  ["/solutions/securing-access-for-icewarp-email", "IceWarp Email"],
].map(([path, app]) =>
  P({
    path,
    kind: "integration",
    eyebrow: "Integration",
    title: `Secure Access for ${app}`,
    h1: `Zero Trust Access for ${app}.`,
    highlight: app.split(" "),
    sub: `Put a check in front of ${app}: the right person, on an approved device, in a session you can audit. Works straight from the browser, or with a small client app.`,
  })
);

/* ──────────────────── GITLAB AND GITHUB ────────────────────
   ONE PAGE, TWO ADDRESSES. The approved draft covers both products
   in a single page, and the product story really is identical, so
   data-f.tsx serves the same body at both paths.

   BOTH URLS ARE KEPT. Each is an old live address and each is in
   ALREADY_INDEXED, so neither may 404 and neither may redirect
   without a decision that is not ours to make here. They differ only
   in the words a searcher typed: the title and description lead with
   the product that address is about, and the body underneath is the
   same page.

   ▸ OPEN ITEM ◂ two addresses serving one body want a canonical
   pointing at whichever should win in search. `alternates.canonical`
   in app/[...slug]/page.tsx currently echoes each page's own path,
   so today they are two canonicals. That is a deliberate hold, not
   an oversight: picking the winner is an SEO call. */
integration.push(
  P({
    path: "/solutions/secure-access-for-github",
    kind: "integration",
    eyebrow: "GitHub",
    title: "Secure Access for GitHub and GitLab",
    h1: "Secure access to GitLab and GitHub.",
    highlight: ["GitLab", "and", "GitHub."],
    sub: "Give your developers fast, direct access to code. Keep everyone else out. InstaSafe connects verified users on trusted devices to GitHub and GitLab, without a VPN and without exposing your servers to the internet.",
    desc: "Zero Trust access to GitHub and GitLab. Take self-hosted servers off the internet, make leaked tokens useless outside your path, and keep developers on the same URLs and git commands. No VPN.",
  }),
  P({
    path: "/solutions/secure-access-for-gitlab",
    kind: "integration",
    eyebrow: "GitLab",
    title: "Secure Access for GitLab and GitHub",
    h1: "Secure access to GitLab and GitHub.",
    highlight: ["GitLab", "and", "GitHub."],
    sub: "Give your developers fast, direct access to code. Keep everyone else out. InstaSafe connects verified users on trusted devices to GitLab and GitHub, without a VPN and without exposing your servers to the internet.",
    desc: "Zero Trust access to GitLab and GitHub. Take self-managed servers off the internet, make leaked tokens useless outside your path, and keep developers on the same URLs and git commands. No VPN.",
  }),
  P({
    path: "/solutions/secure-access-for-github/architecture",
    kind: "integration",
    eyebrow: "Architecture brief",
    title: "Secure Access for GitHub: Architecture Brief",
    h1: "Secure access for GitHub, at the level your reviewers will ask about.",
    highlight: ["your", "reviewers"],
    sub: "Exposure inventory, eight threat scenarios with their residual risk, both deployment patterns, the operations answers and the six tests that verify the result.",
    desc: "An architecture brief for securing GitHub Enterprise Server and GitHub Enterprise Cloud access: exposure inventory, eight threat scenarios with residual risk, both deployment patterns, and the verification tests.",
  })
);

/* ───────────────────────── CASE STUDIES / INDUSTRY ───────────────────────── */
const caseStudies: [string, string, string][] = [
  ["/case-studies/Zero-trust-for-banking", "Zero Trust for Banking & BFSI.", "RBI-aligned zero trust for branch, vendor and core-banking access — on-premise, with MFA, device posture and a full audit trail."],
  ["/case-studies/Zero-trust-for-IT-sector", "Zero Trust for IT, ITES & BPM.", "Agentless onboarding, DLP, session recording and VoIP security for a large, churning remote workforce — proven on the world's largest BPM provider."],
  ["/case-studies/Zero-trust-for-logistics", "Zero Trust for Logistics.", "ZTNA for thick-client logistics software, SAP and field apps across distributed warehouses, with geofencing and device posture."],
  ["/case-studies/Zero-trust-for-real-estate", "Zero Trust for Real Estate.", "Agentless access, DLP and device binding for distributed sites, large workforces and third-party brokers."],
  ["/case-studies/Zero-trust-for-SAP-Access", "Zero Trust for SAP Access.", "Govern SAP access for employees and contractors with device trust, contextual policy and recorded sessions — no exposed ports."],
  ["/case-studies/Zero-trust-for-ERP-Access", "Zero Trust for ERP Access.", "Secure ERP access across plants and sites with on-prem deployment, device posture and contextual access control."],
  /* The seventh story. It has always been a live URL on the old site
     but was never in this registry, so nothing resolved it and the
     hub could not link it. It is NOT in SHIPPED in lib/indexable.ts:
     the sitemap gate governs the global nav, and neither the nav nor
     the footer points here — the hub does, which the link audit
     permits. Add it to SHIPPED when the set is signed off. */
  ["/case-studies/Zero-trust-On-Premise-for-Government-enterprises", "Zero Trust On-Premise for Government Enterprises.", "Contextual access, inbuilt MFA and endpoint controls for a public-sector insurer — deployed end to end inside the customer's own data centre."],
  /* The eighth story, 2026-09-05, and the first that is NOT an old-site
     URL: it comes from InstaSafe's own case-study PDF (pp.9–10) and has
     never been published. Lowercase, because the capitalised paths above
     are inherited from the 2019 site rather than a convention worth
     extending. It IS in SHIPPED — a brand-new URL with a full body has
     nothing to lose from being advertised, which is the opposite of the
     seventh story's position. */
  ["/case-studies/zero-trust-for-life-insurance", "Zero Trust for a Private Life Insurer.", "MFA at the Windows login, device binding and posture checks for a private life insurer — application-level access, deployed across its own data centre and DR site."],
];

const industry: PageDef[] = [
  P({
    path: "/case-studies",
    kind: "industry",
    eyebrow: "Customers",
    title: "Customers & Case Studies — Zero Trust in Production",
    h1: "Zero Trust, in production.",
    highlight: ["in", "Production."],
    sub: "Government PSUs, private banks and the world's largest BPM provider run zero trust on InstaSafe ZTNA. Read how they made the switch.",
  }),
  ...caseStudies.map(([path, h1, sub]) =>
    P({
      path,
      kind: "industry",
      eyebrow: "Case study",
      title: h1.replace(/\.$/, ""),
      h1,
      highlight: ["Trust"],
      sub,
    })
  ),
];

/* ───────────────────────── RESOURCES ───────────────────────── */
const resource: PageDef[] = [
  /* /why-instasafe-zero-trust is BESPOKE — app/why-instasafe-zero-trust.
     Its registry entry was removed when that route landed; leaving it
     here would also put the path in generateStaticParams and collide. */
  P({
    path: "/what-is-zero-trust",
    kind: "resource",
    eyebrow: "Learn",
    title: "What Is Zero Trust? The Complete Guide",
    h1: "What is Zero Trust? The complete guide.",
    highlight: ["Zero", "Trust?"],
    sub: "Security used to be a castle with a moat. Then the walls disappeared. Here's the model that replaced them, and how to implement it.",
    points: [
      { h: "Never trust, always verify", p: "Every request is authenticated, authorised and encrypted — regardless of network." },
      { h: "Least-privilege access", p: "Users reach only what they need, one app at a time." },
      { h: "Assume breach", p: "Microsegmentation contains any compromise to a single workload." },
      { h: "Continuous monitoring", p: "Trust is re-evaluated continuously, not just at login." },
    ],
  }),
  P({
    path: "/craft-a-zero-trust-strategy",
    kind: "resource",
    eyebrow: "Strategy",
    title: "Craft a Zero Trust Strategy",
    h1: "Craft a Zero Trust strategy.",
    highlight: ["Strategy."],
    sub: "A step-by-step path from replacing the VPN to locking down every part of your network, mapped to how InstaSafe actually deploys.",
  }),
  P({
    path: "/the-state-of-zero-trust-security-2023",
    kind: "resource",
    eyebrow: "Research",
    title: "The State of Zero Trust Security 2023",
    h1: "The State of Zero Trust Security 2023.",
    highlight: ["2023."],
    sub: "86% cite unsecured third-party access as their top concern · 63% have begun adoption · 72% are migrating off VPN · 75% expect Zero Trust to cut incidents.",
  }),
  P({
    path: "/glossary",
    kind: "resource",
    eyebrow: "Reference",
    title: "Zero Trust Glossary",
    h1: "The Zero Trust glossary.",
    highlight: ["Glossary."],
    sub: "Plain-language definitions of the terms behind zero trust, ZTNA, SDP, IAM and the access controls that make them work.",
  }),
  /* /resource-center is BESPOKE — app/resource-center, backed by
     lib/resource-center.ts. Its registry entry was removed when that
     route landed; leaving it here would put the path in
     generateStaticParams as well and collide. The two tiles it carried
     (Blog, Events & Meetups) live on in the new page's "Elsewhere"
     strip — see components/izresources/IzResourceCenter.tsx. */
  /* The blog is BESPOKE — app/blog, backed by lib/ghost.ts and the live
     Ghost Content API. Its placeholder registry entry was removed when
     that route landed: the stub rendered the same title and the same H1
     with NO posts, and every "Blog" link in the nav and footers pointed
     at it, so the real 330-post index was unreachable. Same arrangement
     as /resource-center, /instasafe-newsroom and /awards.
     /blog is the LIVE, INDEXED URL and it stays — the real page moved to
     it rather than the other way round. */
];

/* ───────────────────────── COMPANY / CONVERSION ───────────────────────── */
const company: PageDef[] = [
  /* /about-us is BESPOKE — app/about-us, built from
     docs/content/about-preview.html. Its placeholder registry entry was
     removed when that route landed: leaving it here would put the same
     path in the catch-all's generateStaticParams and collide on export.
     Same arrangement as /blog, /awards, /resource-center and
     /instasafe-newsroom. /about-us is the LIVE, INDEXED URL and it
     stays — the real page moved onto it. */

  /* /book-a-demo is BESPOKE — app/book-a-demo, backed by
     components/izdemo. Its registry entry was removed when that route
     landed; leaving it here would put the path in generateStaticParams
     as well and collide. Same arrangement as /resource-center above. */

  /* /careers is BESPOKE — app/careers, backed by
     components/izpages/careers. Its registry entry was removed when
     that route landed; leaving it here would put the path in
     generateStaticParams as well and collide. Same arrangement as
     /book-a-demo above. The path stays in ALREADY_INDEXED in
     lib/indexable.ts — it is a live, indexed URL. */
  /* /partners is BESPOKE — app/partners, backed by
     components/izpages/partners. Its registry entry was removed when
     that route landed; leaving it here would put the path in
     generateStaticParams as well and collide. Same arrangement as
     /careers and /book-a-demo above. The path stays in ALREADY_INDEXED
     in lib/indexable.ts — it is a live, indexed URL. */
  /* /instasafe-newsroom is BESPOKE — app/instasafe-newsroom, backed by
     lib/newsroom.ts. Its registry entry was removed when that route
     landed; leaving it here would put the path in generateStaticParams
     as well and collide. Same arrangement as /resource-center above. */
  /* /awards is BESPOKE too — app/awards, backed by lib/awards.ts and the
     certificate artwork in public/thumbs/awards. Registry entry removed
     for the same reason as the two above: a path cannot be both a real
     route and a generateStaticParams slug. */
  P({
    path: "/instasafe-on-gem",
    kind: "company",
    eyebrow: "Government",
    title: "InstaSafe on GeM",
    h1: "Procure InstaSafe ZTNA on GeM.",
    highlight: ["on", "GeM."],
    sub: "InstaSafe is listed on the Government e-Marketplace: on-premise zero trust built for PSUs, ministries and regulated public-sector buyers.",
  }),
  P({
    path: "/security",
    kind: "company",
    eyebrow: "Trust Center",
    title: "Trust Center — Certifications & Compliance",
    h1: "Security you can verify.",
    highlight: ["You", "Can", "Verify."],
    sub: "Certifications and alignment (ISO 27001, NIST SP 800-207, CSA SDP), compliance coverage and our responsible-disclosure policy.",
  }),
];

/* ───────────────────────── LEGAL ───────────────────────── */
const legal: PageDef[] = [
  /* THE POST-SUBMIT LANDING. components/izdemo/zoho-lead.ts posts a
     `returnURL` of https://instasafe.com/thank-you-demo/ — Zoho redirects
     the browser there after it accepts the lead. That URL existed on the
     old site and did NOT exist in this build, so every successful demo
     request was landing on a 404 immediately after converting. It is not
     in the live sitemap and must never be indexed (a thank-you page in
     search results is a leaked conversion), which is why it is absent
     from lib/indexable.ts — the sitemap gate excludes it automatically. */
  P({ path: "/thank-you-demo", kind: "legal", eyebrow: "Thank you", title: "Thanks — we'll be in touch", h1: "Thanks. We have your request.", highlight: ["your", "request."], sub: "Someone from the InstaSafe team will get back to you within one business day. If it is urgent, email sales@instasafe.com and we will move faster." }),
  P({ path: "/privacy-policy", kind: "legal", eyebrow: "Legal", title: "Privacy Policy", h1: "Privacy Policy.", highlight: ["Policy."], sub: "How InstaSafe collects, uses and protects your data. DPDP-aligned, with clear data-handling statements." }),
  P({ path: "/terms-and-conditions", kind: "legal", eyebrow: "Legal", title: "Terms & Conditions", h1: "Terms & Conditions.", highlight: ["Conditions."], sub: "The terms governing use of the InstaSafe website and the InstaSafe ZTNA platform." }),
  P({ path: "/ios-app-terms-of-use", kind: "legal", eyebrow: "Legal", title: "iOS App Terms of Use", h1: "iOS App Terms of Use.", highlight: ["Use."], sub: "Terms of use for the InstaSafe iOS authenticator and access apps." }),
  P({ path: "/sitemap", kind: "legal", eyebrow: "Sitemap", title: "Sitemap", h1: "Find your way around.", highlight: ["Your", "Way"], sub: "Every page on the InstaSafe site, in one place." }),
];

/* ───────────────────────── ASSEMBLY ───────────────────────── */
export const SCAFFOLD_PAGES: PageDef[] = [
  ...platform,
  ...solutions,
  ...idam,
  ...features,
  ...compare,
  ...integration,
  ...industry,
  ...resource,
  ...company,
  ...legal,
  /* The content-review IA (lib/site-ia.ts) comes LAST on purpose: PAGES
     de-dupes first-wins, so a new-IA path that collides with a live
     SEO-locked URL above keeps the live entry. */
  ...NEW_IA,
];

// De-dupe by path (industry array intentionally re-adds the hub; keep first).
const seen = new Set<string>();
export const PAGES: PageDef[] = SCAFFOLD_PAGES.filter((p) => {
  if (seen.has(p.path)) return false;
  seen.add(p.path);
  return true;
});

const BY_PATH = new Map(PAGES.map((p) => [p.path, p]));

export function pageByPath(path: string): PageDef | undefined {
  return BY_PATH.get(path.replace(/\/$/, "") || "/");
}

export function pageBySlug(slug: string[]): PageDef | undefined {
  return pageByPath("/" + slug.join("/"));
}

export function allSlugs(): { slug: string[] }[] {
  return PAGES.map((p) => ({ slug: p.path.replace(/^\//, "").split("/") }));
}
