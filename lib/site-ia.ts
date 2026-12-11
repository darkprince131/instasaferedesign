/**
 * NEW information architecture — every route from the content-review build
 * (content-review-build.mjs output, 4 volumes), scaffolded so the whole
 * new site map routes and prerenders TODAY. Each page gets its bespoke
 * build one by one from the storyboard sheet; until then the [...slug]
 * catch-all serves these records through ScaffoldPage.
 *
 * Titles/subs are the SEO title + meta the content review carries for the
 * page. NOT in this file: /platform, /platform/iam, /solutions, /partners,
 * /book-a-demo — already routed (static routes or the legacy registry).
 *
 * This file is assembled AFTER the legacy registry and PAGES de-dupes by
 * first-wins, so an accidental path collision keeps the SEO-locked legacy
 * entry rather than silently replacing it.
 */
import type { PageDef } from "./site";

const P = (p: PageDef): PageDef => ({ ...p, desc: p.desc ?? p.sub });

export const NEW_IA: PageDef[] = [
  /* /platform/always-on is RETIRED, not merely unbuilt. It is a 301 into
     /zero-trust-features/always-on (lib/redirects.ts).

     THE TWO URLS DESCRIBED THE SAME FEATURE. Always-On is tunnel-at-boot
     — the agent brings the tunnel up the moment the device boots and
     authenticates silently with the device certificate
     (docs/content/InstaSafe_Content_Master_Vol1_Platform.md §11, and
     Vol2/Vol3 agree). This scaffold said that; the surviving page is
     named for it. One feature does not get two indexed URLs, and the
     survivor is the SEO-locked one with the bespoke build.

     Do not re-add this entry. A registry record here would generate a
     page at a path the redirect already claims, and the two would
     disagree about which one Google should hold. Same reasoning as
     /platform/geofencing below. */
  P({
    path: "/platform/behavioural-authentication",
    kind: "platform",
    eyebrow: "Platform",
    title: "Behavioural Authentication",
    h1: "Behavioural Authentication",
    sub: "Impersonation detection from behaviour patterns, because a stolen credential can't steal habits.",
  }),
  P({
    path: "/platform/clientless-access",
    kind: "platform",
    eyebrow: "Platform",
    title: "Clientless Remote Access",
    h1: "Clientless / Agentless Access",
    sub: "Browser-only secure access to web apps, with no agent, on any OS and any device. Built for third parties, BYOD, and instant scale.",
  }),
  /* /platform/contextual-access is BESPOKE — app/platform/contextual-access,
     backed by components/izpages/contextual. Its registry entry was removed
     when that route landed; leaving it here would put the path in
     generateStaticParams as well and collide. It also ABSORBED
     /platform/geofencing — see the note where that entry used to be. */
  P({
    path: "/platform/device-binding",
    kind: "platform",
    eyebrow: "Platform",
    title: "Device Binding & Authorization",
    h1: "Device Authorization & Binding",
    sub: "Approve every device before first access. Certificate-bound sessions, instant revocation, admin review workflow.",
  }),
  P({
    path: "/platform/device-posture",
    kind: "platform",
    eyebrow: "Platform",
    title: "Device Posture Check",
    h1: "Device Posture Check",
    sub: "25 posture check types, 144 named rules, 1,500+ OS/device combinations. Only compliant devices connect, and the check repeats during the session.",
  }),
  /* /platform/domain-joining is RETIRED, not merely unbuilt. It is a 301
     into /domain-joining (lib/redirects.ts).

     THE TWO URLS DESCRIBED THE SAME FEATURE, and both answered 200 in
     production, each declaring itself canonical — a live duplicate. Remote
     domain join is one thing: the controller brokers the device-to-AD path
     so a machine joins and stays governed from anywhere while the domain
     controller keeps no public listener (Content Master Vol1 s.12). This
     scaffold said that; the surviving page is the SEO-locked path in
     lib/indexable.ts, and it is the one that now carries the bespoke build
     at app/domain-joining.

     Do not re-add this entry. A registry record here would generate a page
     at a path the redirect already claims, and the two would disagree about
     which one Google should hold. Same reasoning as /platform/always-on
     above and /platform/geofencing below. */
  /* /platform/endpoint-controls is BESPOKE — app/platform/endpoint-controls. */
  /* /platform/geofencing is RETIRED, not merely unbuilt. It is now a 301
     into /platform/contextual-access#geofencing (lib/redirects.ts), where
     geofencing is a full section with its own anchor rather than a
     paragraph — a redirect has to land on something that answers the query
     it came from.

     Do not re-add this entry. A registry record here would generate a page
     at a path the redirect already claims, and the two would disagree about
     which one Google should hold. The reasoning for merging rather than
     keeping a thin standalone page is in
     docs/contextual-access-open-items.md. */
  P({
    path: "/platform/integrations",
    kind: "platform",
    eyebrow: "Platform",
    title: "Integrations",
    h1: "Integrations & Connectors",
    sub: "Directories, identity providers, SIEM, and the app stack: where InstaSafe plugs into what you already run.",
  }),
  P({
    path: "/platform/mfa",
    kind: "platform",
    eyebrow: "Platform",
    title: "Multi-Factor Authentication (MFA)",
    h1: "Multi-Factor Authentication",
    sub: "Six MFA methods including continuous facial authentication. Protect web apps, Windows/Linux/Mac logins, RDP, VPNs, and network devices via RADIUS and TACACS+.",
  }),
  P({
    path: "/platform/secure-browser",
    kind: "platform",
    eyebrow: "Platform",
    title: "Secure Enterprise Browser",
    h1: "Secure Enterprise Browser",
    sub: "Chromium-based browser with enterprise policy: block downloads, control clipboard, watermark screens, built-in MFA. DLP at the last inch.",
  }),
  P({
    path: "/platform/sso",
    kind: "platform",
    eyebrow: "Platform",
    title: "Single Sign-On (SSO)",
    h1: "Single Sign-On",
    sub: "One login for every provisioned app. SAML 2.0, OAuth, OpenID Connect. Built-in MFA and device binding. $[X]/user/month [PLACEHOLDER].",
  }),
  P({
    path: "/platform/trust-engine",
    kind: "platform",
    eyebrow: "Platform",
    title: "The InstaSafe Trust Engine",
    h1: "The Trust Engine (deep-dive)",
    sub: "21 rule combinations, 12 risk triggers, 4 automatic responses. The decision-maker behind every InstaSafe session, explained.",
  }),
  P({
    path: "/platform/ztaa",
    kind: "platform",
    eyebrow: "Platform",
    title: "Zero Trust Application Access (ZTAA)",
    h1: "Zero Trust Application Access",
    sub: "One browser portal for web apps, RDP, SSH, VNC, databases, and file servers. Session recording, watermarking, clipboard control. Access without network exposure.",
  }),
  P({
    path: "/platform/ztna",
    kind: "platform",
    eyebrow: "Platform",
    title: "Zero Trust Network Access (ZTNA)",
    h1: "Zero Trust Network Access",
    sub: "IP-layer Zero Trust access for thick clients, legacy apps, and network protocols. Server blackening, per-session tunnels, 25 device checks. Replace VPN without re-architecture.",
  }),
  P({
    path: "/solutions/byod",
    kind: "solution",
    eyebrow: "Solutions",
    title: "BYOD Security Without MDM",
    h1: "BYOD Security",
    sub: "Personal devices, corporate access, no device seizure. Clientless portal + session controls keep data used but never kept.",
  }),
  P({
    path: "/solutions/compliance",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Compliance-Driven Access Control",
    h1: "Compliance & Regulatory",
    sub: "DPDP, RBI, SEBI, IRDAI, PCI DSS, HIPAA, ISO 27001. The access-control evidence they ask for, built in.",
  }),
  P({
    path: "/solutions/database-access",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Secure Database Access",
    h1: "Secure Database Access",
    sub: "DBAs and analysts connect through identity-bound, logged sessions rather than shared connection strings. PostgreSQL, MSSQL, SQL Server GA.",
  }),
  P({
    path: "/solutions/devops-security",
    kind: "solution",
    eyebrow: "Solutions",
    title: "DevOps Security | Zero Trust for Dev Teams",
    h1: "DevOps Security",
    sub: "SSH, Git, Jenkins, Jira and staging: governed and invisible to the internet, without changing how developers work.",
  }),
  P({
    path: "/solutions/hybrid-work",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Hybrid Work Security",
    h1: "Hybrid & Work-From-Home",
    sub: "The office is a location again, not a security boundary. One access model for desk, home, and everywhere between.",
  }),
  P({
    path: "/solutions/legacy-apps",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Secure Legacy App Access",
    h1: "Legacy Application Access",
    sub: "The 2009 client-server app can't do SAML. Put Zero Trust in front of it instead of inside it.",
  }),
  P({
    path: "/solutions/mergers-acquisitions",
    kind: "solution",
    eyebrow: "Solutions",
    title: "M&A IT Integration Access",
    h1: "M&A Access Integration",
    sub: "Day-one access between merging companies without merging networks. Application-level trust while the real integration takes its time.",
  }),
  P({
    path: "/solutions/privileged-access",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Privileged Access Controls",
    h1: "Privileged Access",
    sub: "Recorded, step-up-gated, time-boxed admin access to servers and consoles. The practical core of PAM, through Zero Trust.",
  }),
  P({
    path: "/solutions/secure-cloud-access",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Secure Cloud Application Access",
    h1: "Secure Cloud & Multi-Cloud Access",
    sub: "One policy across on-prem, AWS, Azure, Oracle Cloud, and SaaS. Extend enterprise security to everything the cloud swallowed.",
  }),
  P({
    path: "/solutions/secure-remote-access",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Secure Remote Access",
    h1: "Secure Remote Access",
    sub: "One access model for employees, contractors, and BYOD, whether they are in the office, at home, or in the field. Every app type, every device class, one set of rules.",
  }),
  P({
    path: "/solutions/secure-voip",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Secure VoIP Access",
    h1: "Secure VoIP Access",
    sub: "Zero Trust for voice: remote VoIP without VPN latency, jitter, or exposure. Private by architecture.",
  }),
  P({
    path: "/solutions/third-party-access",
    kind: "solution",
    eyebrow: "Solutions",
    title: "Third-Party & Vendor Access",
    h1: "Third-Party & Vendor Access",
    sub: "Contractors reach exactly the systems in scope, clientless, time-boxed and recorded. Access ends when the contract does.",
  }),
  P({
    path: "/solutions/usb-boot-client",
    kind: "solution",
    eyebrow: "Solutions",
    title: "USB Boot Client for Unmanaged Laptops",
    h1: "Boot into a clean machine.",
    sub: "InstaSafe OS on a USB drive. The laptop boots from the drive instead of its own disk, so nothing installed on it runs. The agent, a remote desktop client, and nothing else.",
    desc: "InstaSafe USB Boot Client: a hardened Linux workspace on a USB drive for laptops you do not manage. The host OS never starts. Carries the ZTNA agent and a remote desktop client, no browser.",
  }),
  P({
    path: "/solutions/vdi-alternative",
    kind: "solution",
    eyebrow: "Solutions",
    title: "VDI Alternative",
    h1: "VDI Alternative",
    sub: "Most VDI exists to solve an access problem. Solve the access problem directly: RDP and apps through a governed portal, at a fraction of the operational weight.",
  }),
  P({
    path: "/solutions/vpn-alternative",
    kind: "solution",
    eyebrow: "Solutions",
    title: "VPN Alternative | Zero Trust VPN Replacement",
    h1: "VPN Alternative",
    sub: "Replace VPN with per-app Zero Trust access. No lateral movement, no backhaul latency, no hardware. Staged migration alongside your existing VPN.",
  }),
  P({
    path: "/industries/banking",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Banking & Financial Services",
    h1: "Banking & Financial Services",
    sub: "RBI-aligned access control: MFA everywhere, vendor session recording, geofenced admin access, and complete audit trails.",
    desc:
      "RBI-aligned access control: MFA everywhere, vendor session recording, geofenced admin access, and complete audit trails.",
  }),
  P({
    path: "/industries/bpo",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for BPO & Contact Centres",
    h1: "BPO / KPO / Contact Centres",
    sub: "Work-from-home seats with floor-grade controls: VoIP-friendly access, watermarking, per-seat attribution, and client-auditable evidence.",
    desc:
      "Work-from-home seats with floor-grade controls: VoIP-friendly access, watermarking, per-seat attribution, and client-auditable evidence.",
  }),
  P({
    path: "/industries/education",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Education",
    h1: "Education",
    sub: "Campus systems, research data, and a population that turns over every year. Access control built for churn, BYOD, and lean IT.",
    desc:
      "Campus systems, research data, and a population that turns over every year. Access control built for churn, BYOD, and lean IT.",
  }),
  P({
    path: "/industries/energy-utilities",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Energy & Utilities",
    h1: "Energy & Utilities",
    sub: "Critical-infrastructure operators under CEA/CERT-In expectations: governed access to enterprise and plant-adjacent applications, vendor channels with replay, and an honest account of OT scope.",
    desc:
      "Critical-infrastructure operators under CEA and CERT-In expectations: governed access to enterprise and plant-adjacent applications, vendor channels with replay, and an honest account of OT scope.",
  }),
  P({
    path: "/industries/fintech",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Fintech",
    h1: "Fintech",
    sub: "Move fast without exposed staging servers. SSH, CI/CD, and production access stay governed, invisible, and audit-ready for partner due diligence.",
    desc:
      "Move fast without exposed staging servers. SSH, CI/CD, and production access stay governed, invisible, and audit-ready for partner due diligence.",
  }),
  P({
    path: "/industries/government-psu",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Government & PSUs",
    h1: "Government & PSU",
    sub: "NIST SP 800-207-aligned access for departments and public enterprises: vendor oversight, data sovereignty posture, and audit evidence at institutional scale.",
    desc:
      "NIST SP 800-207-aligned access for departments and public enterprises: vendor oversight, data sovereignty posture, and audit evidence at institutional scale.",
  }),
  P({
    path: "/industries/healthcare-pharma",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Healthcare & Pharma",
    h1: "Healthcare & Pharma",
    sub: "Patient data, research IP, and the third parties who touch both, under least-privilege access, with DPDP and HIPAA evidence built in.",
    desc:
      "Patient data, research IP, and the third parties who touch both, under least-privilege access. DPDP and HIPAA-supporting evidence built in.",
  }),
  P({
    path: "/industries/insurance",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Insurance",
    h1: "Insurance",
    sub: "IRDAI-aligned access control for insurers, brokers, and corporate agents. Agent networks, TPAs, and policyholder data under one governed access model.",
    desc:
      "IRDAI-aligned access control for insurers, brokers, and corporate agents. Agent networks, TPAs, and policyholder data under one governed access model.",
  }),
  P({
    path: "/industries/it-ites",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for IT Services & ITES",
    h1: "IT / ITES",
    sub: "Client-auditable access control for delivery centres: project-scoped access, ODC-equivalent controls without the physical ODC, and clean evidence for every client audit.",
    desc:
      "Client-auditable access control for delivery centres: project-scoped access, ODC-equivalent controls without the physical ODC, and clean evidence for every client audit.",
  }),
  P({
    path: "/industries/manufacturing",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Manufacturing",
    h1: "Manufacturing",
    sub: "Plant systems, OEM support access, design IP, and a multi-site workforce. Governed remote access for a connected shop floor.",
    desc:
      "Plant systems, OEM support access, design IP, and a multi-site workforce. Governed remote access for a connected shop floor.",
  }),
  P({
    path: "/industries/nbfc",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for NBFCs",
    h1: "NBFCs",
    sub: "RBI's NBFC cyber norms with a lean IT team: MFA, vendor control, and audit evidence without enterprise-scale overhead.",
    desc:
      "RBI's NBFC cyber norms with a lean IT team: MFA, vendor control, and audit evidence without enterprise-scale overhead.",
  }),
  /* Five verticals added 2026-09-05, rebuilt from the old Zoho campaign
     landing pages. Two of them have a customer story behind them
     (logistics → Zero-trust-for-logistics, real estate →
     Zero-trust-for-real-estate) and three are argued from platform
     capability. None of these titles or subs carries a customer,
     device or user count: the landing pages led on them, the docs rule
     bans them, and the numbers that were doing real work live on the
     case studies behind `cleared: false`. */
  P({
    path: "/industries/logistics",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Logistics & Supply Chain",
    h1: "Logistics & Supply Chain",
    sub: "Warehouses, franchise sites and a Linux-heavy estate on one access path, with the servers that publish enterprise applications taken off the public internet.",
    desc:
      "Warehouses, franchise sites and a Linux-heavy estate on one access path, with the servers that publish enterprise applications taken off the public internet.",
  }),
  P({
    path: "/industries/real-estate",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Real Estate & Construction",
    h1: "Real Estate & Construction",
    sub: "SAP and the design package reached from any site, on a session that survives the move between them. Contractor access ends with the project.",
    desc:
      "SAP and the design package reached from any site, on a session that survives the move between them. Contractor access ends with the project.",
  }),
  P({
    path: "/industries/retail",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for Retail",
    h1: "Retail",
    sub: "Stores, warehouses and head office reaching POS back ends, inventory and ERP through one access model, cloud and on-premise, from one console.",
    desc:
      "Stores, warehouses and head office reaching POS back ends, inventory and ERP through one access model, cloud and on-premise, from one console.",
  }),
  P({
    path: "/industries/saas",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for SaaS & Digital Native Companies",
    h1: "SaaS & Digital Native",
    sub: "Production, staging and the toolchain governed by identity and device rather than VPN membership, with nothing added to the data path.",
    desc:
      "Production, staging and the toolchain governed by identity and device rather than VPN membership, with nothing added to the data path.",
  }),
  P({
    path: "/industries/b2b-ecommerce",
    kind: "industry",
    eyebrow: "Industries",
    title: "Zero Trust for B2B E-commerce",
    h1: "B2B E-commerce",
    sub: "Buyer and vendor portals, the ERP behind them and field sales on tablets. Each is scoped to what it is entitled to see, with nothing reachable behind it.",
    desc:
      "Buyer and vendor portals, the ERP behind them and field sales on tablets. Each is scoped to what it is entitled to see, with nothing reachable behind it.",
  }),
  P({
    path: "/resources/glossary",
    kind: "resource",
    eyebrow: "Resources",
    title: "Zero Trust & Access Security Glossary",
    h1: "Zero Trust Glossary",
    sub: "40 terms, plain definitions, no jargon-defined-with-jargon. The vocabulary of modern access security.",
  }),
  P({
    path: "/resources/what-is-iam",
    kind: "resource",
    eyebrow: "Resources",
    title: "What is IAM?",
    h1: "What is IAM?",
    sub: "Identity & Access Management explained: directories, authentication, authorization and lifecycle, and how IAM feeds every zero trust access decision in InstaSafe.",
  }),
  P({
    path: "/resources/what-is-mfa",
    kind: "resource",
    eyebrow: "Resources",
    title: "What is MFA?",
    h1: "What is MFA?",
    sub: "Multi-Factor Authentication explained: factor types, where MFA belongs beyond the browser, and how InstaSafe enforces it at desktop logins, RADIUS devices and applications.",
  }),
  P({
    path: "/resources/what-is-sdp",
    kind: "resource",
    eyebrow: "Resources",
    title: "What is SDP?",
    h1: "What is SDP?",
    sub: "The Software-Defined Perimeter explained: dark infrastructure, single packet authorization and verify-then-connect, and how the SDP pattern relates to ZTNA products like InstaSafe.",
  }),
  P({
    path: "/resources/what-is-sso",
    kind: "resource",
    eyebrow: "Resources",
    title: "What is SSO?",
    h1: "What is SSO?",
    sub: "Single Sign-On explained: SAML, OAuth and OIDC in plain language, why one login beats password sprawl, and how InstaSafe SSO covers the network path as well as the app.",
  }),
  P({
    path: "/resources/what-is-zero-trust",
    kind: "resource",
    eyebrow: "Resources",
    title: "What is Zero Trust? The Complete Guide",
    h1: "What is Zero Trust?",
    sub: "Zero Trust explained from first principles: the model, the architecture (NIST SP 800-207), ZTNA vs ZTAA vs SDP, and how to actually start. No jargon required to begin.",
  }),
  P({
    path: "/resources/what-is-ztna",
    kind: "resource",
    eyebrow: "Resources",
    title: "What is ZTNA?",
    h1: "What is ZTNA?",
    sub: "Zero Trust Network Access explained: verify-then-connect access to single applications instead of network-wide VPN trust. How it works, how it differs from a VPN, and where InstaSafe fits.",
  }),
  P({
    path: "/compare",
    kind: "compare",
    eyebrow: "Company",
    title: "Compare InstaSafe | vs VPN, SASE, and Access Vendors",
    h1: "Comparison Hub",
    sub: "Honest comparisons on the criteria that matter: architecture, depth, deployment, and what happens to your data.",
  }),
  P({
    path: "/about",
    kind: "company",
    eyebrow: "Company",
    title: "About InstaSafe | Zero Trust Since 2012",
    h1: "About InstaSafe",
    sub: "Making enterprise security simple, scalable, and honest, from Bengaluru to five continents.",
  }),
  P({
    path: "/customers",
    kind: "company",
    eyebrow: "Company",
    title: "InstaSafe Customers | Zero Trust in Regulated Sectors",
    h1: "Customers",
    sub: "Banks, government bodies and BPM providers run access through InstaSafe. Their words, in their own case studies.",
  }),
  P({
    path: "/pricing",
    kind: "company",
    eyebrow: "Company",
    title: "InstaSafe Pricing | Per-User, No Hardware",
    h1: "Pricing",
    sub: "Modular per-user pricing: SSO, MFA, or the full Zero Trust platform. No appliances and no hidden tiers.",
  }),
  P({
    path: "/trust-center",
    kind: "company",
    eyebrow: "Company",
    title: "Trust Center",
    h1: "Trust Center",
    sub: "Standards alignment, compliance mappings, security practices, and the documentation your assessment needs.",
  }),
  P({
    path: "/why-instasafe",
    kind: "company",
    eyebrow: "Company",
    title: "Why InstaSafe | Zero Trust Without the Vendor in Your Data Path",
    h1: "Why InstaSafe",
    sub: "Split-plane privacy, published console-level depth, Gartner recognition, and 13+ years of Zero Trust. The case in one page.",
  }),
  P({
    path: "/why-instasafe/privacy-first",
    kind: "company",
    eyebrow: "Company",
    title: "Privacy-First Architecture | Split-Plane Zero Trust",
    h1: "Privacy First (deep-dive)",
    sub: "Does your ZTNA vendor see your traffic? Ours can't. Decisions and traffic travel separately by design, and there is an honest table of what we can and cannot see.",
  }),
];
