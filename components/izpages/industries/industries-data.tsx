import {
  AppWindow,
  Bank,
  Certificate,
  ClipboardText,
  Clock,
  Cloud,
  Code,
  CreditCard,
  DeviceMobile,
  Devices,
  Drop,
  Export,
  EyeSlash,
  Factory,
  Fingerprint,
  Gauge,
  GraduationCap,
  Handshake,
  HardDrives,
  IdentificationCard,
  Key,
  Laptop,
  Lightning,
  Lock,
  MapPin,
  Monitor,
  PlugsConnected,
  Ruler,
  Scales,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Storefront,
  Tag,
  Terminal,
  Truck,
  Umbrella,
  User,
  UsersThree,
  Vault,
  VideoCamera,
  Warehouse,
  type Icon,
} from "@phosphor-icons/react";
import type { ArtifactSlug } from "@/components/izoutcomes/artifacts";
import type { SpecRow } from "@/components/home2/IzSpecTable";
import type { QA } from "@/components/home2/ChatFaq";
import type { Claim } from "@/components/home2/IzProofGrid";

/* ============================================================
   industries-data.tsx — all sixteen industry pages as data.

   Source: docs/content/InstaSafe_Content_Master_Vol3_Industries.md
   for the first eleven. The five added 2026-09-05 — logistics, real
   estate, retail, SaaS and B2B e-commerce — come from the twelve old
   Zoho campaign landing pages instead, and are held to exactly the
   same rules as the rest of the set:

     ▸ NO VANITY NUMBERS, and the landing pages were full of them.
       Everything dropped, and what replaced it:
         12M+ shipments a day, 500 districts (logistics)
           → "shipment volumes that never pause", "warehouses, hubs
             and franchise sites"
         top-5 in south India, 2 megacities (real estate)
           → "a developer expanding beyond its home cities"
         hundreds of storefronts, thousands of employees (retail)
           → "the estate grows faster than the team securing it"
         1.6M MSMEs, +40% since 2023, 35,000+ pin codes, 62% of
         volume, 80% of B2B interactions, go-live in <30 days (B2B)
           → the same argument qualitatively: "most B2B buying now
             starts in a browser", "digital procurement long ago
             stopped being a metro phenomenon". These were the
             page's own unsourced market stats, and a softened
             number is worse than no number.
       The customer counts still exist where they belong: on the
       case studies, gated behind `metrics[].cleared: false`.

     ▸ NO INVENTED TESTIMONIALS. The landing pages carry unattributed
       customer quotes (logistics, real estate) and, on four of them,
       a boilerplate paragraph dressed as a quote. None of it is here.
       The logistics and real-estate quotes live on their case-study
       pages, which is where a quote with a customer behind it
       belongs; the boilerplate is not a testimonial at all.

     ▸ FRAMEWORKS ARE NOT DECORATION. Retail, SaaS and B2B have no
       named regulator in the source, so `reg` carries only what is
       actually true: DPDP, ISO 27001, PCI DSS *where card data is in
       scope*, and contractual controls. RERA was considered for real
       estate and dropped — it governs project registration and
       disclosure, not information security.
   Vol3 locks one template for all eleven pages — hero, regulatory
   strip, the sector's access problem, where InstaSafe lands, spec
   highlights, three outcomes, stability strip, FAQs, related — so
   there is ONE renderer (IndustryPage.tsx) and everything that
   differs per vertical lives here. Nothing page-specific belongs in
   the JSX.

   ▸ REVIEW MARKERS ARE NOT COPY ◂ Vol3 carries [CONFIRM …],
   [SOURCE NEEDED], [Legal review …] and [Guardrail …] brackets
   through its draft. None of them render. Where a marker flags a
   claim as unverified, THE CLAIM ITSELF IS GONE, not just its
   bracket — a softened sentence with the warning removed is the
   worst of both. Every drop is recorded in
   docs/industries-legal-followups.md, which is the hand-off to the
   legal pass; if you restore a claim here, strike it there.

   ▸ NO VANITY NUMBERS ◂ docs rule. No endpoint counts, user counts
   or customer counts — Vol3's "500,000+ endpoints" (banking meta,
   government scale FAQ) and "30,000 students" (education FAQ) are
   out. Capability facts stay and are the substitute: 202 event
   types, 11 report types, 7 SIEM formats, 25 device checks, 144
   named rules, 1,500+ OS/device combos, 6 MFA methods.

   ▸ NO INDEX NUMBERS ◂ docs/no-index-numbers-rule.md. Vol3 writes
   its outcomes as 01/02/03; they render unnumbered.

   ▸ HEROES ◂ The eight pages with plate art keep the hero copy
   already approved in components/scaffold/industry-hero-data.ts.
   The `eyebrow`/`h1`/`sub` here are Vol3's, and are used ONLY by
   the three pages with no plate yet (banking, bpo,
   healthcare-pharma), which fall back to the scaffold hero.
   ============================================================ */

/** One row of "Where InstaSafe lands" — mono key, paragraph, and the
 *  optional cross-reference Vol3 writes as `[→ Something]`. */
export type LandsRow = {
  k: string;
  body: string;
  Icon: Icon;
  /** Vol3's `[→ Something]` cross-reference. Always an entry from
   *  RELATED below, so a cross-ref and a related card can never point
   *  at two different URLs for the same concept. */
  link?: RelatedDef;
};

export type OutcomeItem = { Icon: Icon; title: string; body: string };

export type IndustryBody = {
  /** Vol3 hero — used only when the page has no plate art. */
  eyebrow: string;
  h1: string;
  sub: string;
  /** Regulatory strip cells. On pages with a plate hero these are the
   *  hero's own proof rail instead — see IndustryPage. */
  reg: string[];
  /** "The sector's access problem", one entry per paragraph. */
  problem: string[];
  /** Manufacturing and Energy only. Rendered as a bordered aside, not a
   *  warning: stating the lane is a trust move with an audience that
   *  knows the difference between ZTNA and OT segmentation. */
  honestScope?: string;
  lands: LandsRow[];
  specs: SpecRow[];
  outcomes: {
    tag: string;
    title: string[];
    accentFrom?: number;
    sub: string;
    artifact: ArtifactSlug;
    side: "left" | "right";
    items: [OutcomeItem, OutcomeItem, OutcomeItem];
  };
  proof: {
    eyebrow: string;
    headline: [string, string];
    /** 1–2 cells of the shared fact wall, swapped for this vertical's
     *  sharpest specs. Everything else stays the platform default. */
    claimOverrides: { at: number; claim: Claim }[];
  };
  /** The case study this sector's buyer should meet, framed for THIS
   *  page, and rendered inline between the outcomes and the stability
   *  strip rather than left as a card at the bottom of the page.
   *
   *  ONE STORY MAY SERVE SEVERAL INDUSTRIES — an organisation sits in
   *  more than one segment, and a bank's outsourced-support problem is
   *  an NBFC's AMC problem. The STORY is the same; the DOOR INTO IT is
   *  not. Where a story is reused, `headline`, `sub` and `marks` are
   *  written separately for each page: identical card text on two
   *  pages is what makes seven stories read as seven ads.
   *
   *  Four pages carry nothing here — fintech, education,
   *  healthcare-pharma and saas. None of the seven stories is
   *  genuinely their situation and a forced fit is worse than none, so
   *  `story` is undefined and the section omits itself.
   *
   *  GUARDRAILS, inherited from docs/case-studies-build-plan.md: no
   *  company names and no logos (`sector` is a descriptor); no
   *  customer, device or user counts — those live on the story pages
   *  in `metrics[].cleared: false` and render nowhere; every control
   *  named in `marks` exists on a platform page. */
  story?: {
    /** the case study path */
    href: string;
    /** the customer's sector descriptor — NEVER a company name */
    sector: string;
    /** the outcome, written for THIS industry's buyer */
    headline: string;
    /** 1-2 sentences, this industry's angle on the same story */
    sub: string;
    /** three control marks, short, drawn from the story's putInPlace */
    marks: [string, string, string];
  };
  /** Which of the four cleared G2 quotes Vol3's appendix assigns.
   *  Undefined = no cleared quote could be located; the section is
   *  omitted rather than invented. */
  testimonial?: "T1" | "T2" | "T3" | "T4";
  faqs: QA[];
  related: RelatedDef[];
};

/* ============================================================
   ARTIFACT ASSIGNMENT — sixteen pages, sixteen different pictures.

   docs/three-outcomes-rule.md: "Never repeat an artifact type within a
   cluster", and the sixteen industry pages ARE one cluster — they sit
   next to each other in the nav, and a buyer comparing two verticals
   opens both. The artifact depicts the NOUN the page's three outcomes
   share, not the process.

     banking            stamp-record          the evidence an inspection asks for
     nbfc               hybrid-stack          the one console replacing five
     fintech            devops-enclosure      the toolchain inside the envelope
     insurance          byod-boundary         one device, two territories
     it-ites            boundary-plate        containment between clients
     bpo                voip-session          the call, and what it costs
     healthcare-pharma  vendor-pass           a grant that expires on its own
     manufacturing      remote-access-plane   many paths, one door, one log
     government-psu     ledger-plate          standing access, revoked
     education          iam-directory         sources converge, estate follows
     energy-utilities   session-stream        a running tally, not a campaign

   Added 2026-09-05, from the five old Zoho landing pages worth keeping:

     logistics          ztna-architecture     the exposed host, and the
                                              fork between reached and
                                              unreachable
     real-estate        vpn-access-plane      named applications as
                                              routes, the open network
                                              gone from underneath them
     retail             cloud-access-layer    the layer every site draws
                                              from — clouds above it,
                                              store/warehouse/HQ below
     saas               privileged-session-record  the production
                                              session, and what it left
                                              behind
     b2b-ecommerce      ztaa-identity         one partner record feeding
                                              every session it is
                                              entitled to

   Two of these sit near each other and it is deliberate: fintech's
   devops-enclosure draws an envelope round a toolchain, saas's
   privileged-session-record draws a transcript and a sealed record.
   Different nouns, different shapes — the check is that the two pages
   do not read as the same picture, and they do not.

   2026-09-05 — TRACED PLATES. Thirteen of the sixteen now carry a
   line-art plate from components/lineart (public/lineart/*.svg): the
   ten industries that were drawn for (hdr-*), plus banking →
   vault-grade-gate, logistics → dark-city ("the scan returns
   nothing"), real-estate → browser-only-doorway ("the login stops
   interrupting"). Retail, SaaS and B2B e-commerce keep their drawn
   artifacts — nothing on the shelf fits them better than what they
   have. The table above is the pre-plate assignment, kept because the
   rule (one noun, never twice in a cluster) still decides; see
   /dev/lineart for the shelf.

   The weakest fit is NBFC. Its three outcomes share "one console
   instead of five", and nothing in the library draws consolidation
   directly; hybrid-stack ("one stack, not two") is the nearest true
   thing and its whole argument is that there is exactly one of the
   subject. Worth revisiting if a consolidation artifact ever gets
   built — but not worth a twelfth bespoke SVG today.

   Sides alternate down the set so two verticals opened back to back
   never present the same slab; the five new pages continue the
   alternation from energy-utilities (left) — logistics right,
   real-estate left, retail right, saas left, b2b right.
   ============================================================ */

/* Two answers Vol3 leaves as [CONFIRM] on four different pages. Written
   once so they cannot drift apart, and deliberately promising nothing:
   deployment model and residency are the make-or-break question in
   government and energy, and improvising them is exactly what the
   marker forbids. */
const DEPLOYMENT_ANSWER =
  "Deployment model and residency options are covered in a demo: cloud, on-premise or hybrid, with the split-plane design keeping application data on your own paths in every one of them.";

/* Vol3's "Related" lines name concepts, not URLs. These are the real
   routes each concept resolves to, verified against lib/site.ts,
   lib/site-ia.ts and app/ — the prebuild link audit fails on anything
   that does not. Where two paths serve one concept the INDEXED one
   wins (/clientless-remote-access over /platform/clientless-access,
   /instasafe-zero-trust-pricing over /pricing, /secure-voip-access
   over /solutions/secure-voip): those carry the ranking.

   ONE CONCEPT HAD NO ROUTE. Vol3 lists "Geofencing" under IT/ITES;
   nothing in the registry serves it, so it is dropped rather than
   pointed at an approximation. Endpoint Controls covers the same
   ground on that page and takes the slot. */
/** `thumb` overrides IzRelatedRail's three-step art resolution. It is
    set on `kind: "case study"` links only, and always to that story's
    own hero photograph: those pages are photographed, so a rail card
    showing the isometric drawing would not be the page it opens. */
export type RelatedDef = { title: string; href: string; kind: string; desc: string; thumb?: string };

const RELATED: Record<string, RelatedDef> = {
  thirdParty: { title: "Third-Party Access", href: "/solutions/third-party-access/", kind: "solution", desc: "Scoped, time-boxed, recorded access for everyone outside the payroll." },
  privileged: { title: "Privileged Access", href: "/solutions/privileged-access/", kind: "solution", desc: "What an admin session is allowed to do, and what it leaves behind." },
  compliance: { title: "Compliance", href: "/solutions/compliance/", kind: "solution", desc: "The control mappings, and the evidence each one produces." },
  privacy: { title: "Privacy First", href: "/why-instasafe/privacy-first/", kind: "platform", desc: "Split plane: your traffic goes device to app and never transits us." },
  byod: { title: "BYOD", href: "/solutions/byod/", kind: "solution", desc: "Containing the session on a device you will never manage." },
  pricing: { title: "Talk to sales", href: "/contact-us/", kind: "resource", desc: "A quote against your own estate starts with a conversation." },
  devops: { title: "DevOps Security", href: "/solutions/devops-security/", kind: "solution", desc: "SSH, Git and CI/CD governed without changing the workflow." },
  database: { title: "Database Access", href: "/solutions/database-access/", kind: "solution", desc: "Identity-bound sessions across eight database drivers." },
  clientless: { title: "Clientless Access", href: "/clientless-remote-access/", kind: "platform", desc: "Full access with nothing installed on the endpoint." },
  endpoint: { title: "Endpoint Controls", href: "/platform/endpoint-controls/", kind: "platform", desc: "Watermark, clipboard, download and timeout inside the session." },
  hybrid: { title: "Hybrid Work", href: "/solutions/hybrid-work/", kind: "solution", desc: "One stack for the desk, the home and everywhere between." },
  voip: { title: "Secure VoIP", href: "/solutions/secure-voip/", kind: "platform", desc: "Voice on a direct path, so security costs nothing on the call." },
  legacy: { title: "Legacy Applications", href: "/solutions/legacy-apps/", kind: "solution", desc: "Modern gates in front of applications that cannot be changed." },
  ztna: { title: "Zero Trust Network Access", href: "/zero-trust-network-access/", kind: "platform", desc: "Users reach the app, never the network behind it." },
  binding: { title: "Device Binding", href: "/zero-trust-features/device-binding/", kind: "platform", desc: "Every account tied to hardware you have approved." },
  cloud: { title: "Secure Cloud Access", href: "/solutions/secure-cloud-access/", kind: "solution", desc: "SaaS and cloud workloads under one contextual policy." },
  itites: { title: "IT / ITES", href: "/industries/it-ites/", kind: "industry", desc: "Project-scoped access and clean client separation." },
  manufacturing: { title: "Manufacturing", href: "/industries/manufacturing/", kind: "industry", desc: "OEM access without the standing open door." },
  government: { title: "Government & PSU", href: "/industries/government-psu/", kind: "industry", desc: "Institutional-scale access with sovereign deployment." },
  /* Added 2026-09-05 with the five new verticals. Same rule as above:
     the INDEXED route wins, and every one of these is already carried
     somewhere in the chassis or in the case-study bodies, so none of
     them is a new URL invented for a related rail. */
  alwaysOn: { title: "Always-On Connectivity", href: "/zero-trust-features/always-on/", kind: "platform", desc: "The session re-establishes itself as the device changes network." },
  posture: { title: "Device Posture Check", href: "/zero-trust-features/device-posture-check/", kind: "platform", desc: "25 check types decide whether a device gets a session at all." },
  vpnAlt: { title: "VPN Alternative", href: "/solutions/vpn-alternative/", kind: "solution", desc: "Per-application access, staged alongside the concentrator you still run." },
  remote: { title: "Secure Remote Access", href: "/solutions/secure-remote-access/", kind: "solution", desc: "One portal to every tool, from wherever the work happens." },
};

export const INDUSTRY_BODY: Record<string, IndustryBody> = {
  /* ═══════════════════════ BANKING ═══════════════════════ */
  "/industries/banking": {
    eyebrow: "Banking & Financial Services",
    h1: "The regulator assumes breach. Your access model should too.",
    sub: "Answer RBI's cyber security framework, vendor-oversight clauses, and audit calendars with access control that generates its own evidence.",
    reg: [
      "RBI Cyber Security Framework",
      "RBI IT Outsourcing Directions",
      "DPDP Act",
      "PCI DSS",
      "ISO 27001",
      "SEBI where applicable",
    ],
    problem: [
      "Banks run the widest trust surface in the economy: core banking touched by employees, DR sites, auditors, and a long list of technology vendors; branch networks with shared machines; payment infrastructure under NPCI and PCI obligations; and a regulator whose inspections increasingly ask not “do you have a policy?” but “show me the log.”",
      "The legacy answer, VPN concentrators plus jump boxes plus vendor exceptions, fails on exactly the points RBI examiners probe: who precisely can reach the core? how is vendor access supervised? how quickly does a leaver lose everything? what would a stolen credential actually reach?",
    ],
    lands: [
      {
        k: "Vendor & AMC access",
        Icon: Certificate,
        body: "The sharpest pain first: every technology vendor session scoped to named systems, time-boxed to the engagement, recorded for replay. The IT-outsourcing oversight clause, answered literally.",
        link: RELATED.thirdParty,
      },
      {
        k: "Core & admin planes",
        Icon: Lock,
        body: "Blackened from the internet; admin access step-up-gated with hardware token or continuous facial, geofenced, and recorded.",
      },
      {
        k: "Branch & off-site staff",
        Icon: Laptop,
        body: "Always-On agents on managed devices, with posture rules enforced at every connection: patch level, AV freshness, encryption.",
      },
      {
        k: "Auditors & inspectors",
        Icon: EyeSlash,
        body: "Clientless read-only access: watermarked, download-blocked, fully logged. Evidence of the control is the control.",
        link: RELATED.clientless,
      },
      {
        k: "Audit & SIEM",
        Icon: Export,
        body: "202 event types into the bank's SOC across 7 export formats, and 11 report types for inspection prep.",
      },
    ],
    specs: [
      { key: "MFA methods", value: "6, including hardware token and continuous facial for privileged users" },
      { key: "Branch-fleet hygiene", value: "25 device check types across 144 named rules" },
      { key: "Session recording", value: "Privileged and third-party access, recorded for replay" },
      { key: "Geofencing", value: "Admin planes bounded by location as well as identity" },
      { key: "Split plane", value: "Transaction data never transits vendor infrastructure" },
    ],
    outcomes: {
      tag: "Banking outcomes",
      title: ["Inspection-ready", "by default."],
      accentFrom: 1,
      sub: "Three things change the week the access model does.",
      artifact: "vault-grade-gate",
      side: "left",
      items: [
        {
          Icon: ClipboardText,
          title: "Evidence, not projects",
          body: "Access review, vendor oversight and privileged-session evidence become exports rather than quarter-long exercises.",
        },
        {
          Icon: Certificate,
          title: "Vendor flank closed",
          body: "Named humans, scoped tiles, recorded sessions and access that expires on its own schedule.",
        },
        {
          Icon: EyeSlash,
          title: "Core goes dark",
          body: "What cannot be scanned from the internet cannot become the next CVE headline.",
        },
      ],
    },
    proof: {
      eyebrow: "Why regulated banks pick InstaSafe",
      headline: ["Everything an RBI inspection asks for,", "already written down."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "6 MFA methods, including continuous facial.",
            body: "Privileged banking users can be held to hardware tokens and continuous facial verification, not just a push notification.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Vendor sessions are recorded, scoped and time-boxed.",
            body: "The IT-outsourcing oversight question (who reached what, when, and doing what) answers from the console with replay attached.",
            span: "md",
          },
        },
      ],
    },
    testimonial: "T1",
    /* The banking story, on the page it was written from. The angle is
       CONTAINMENT — the outside crew kept the job and lost the network
       behind it, which is the RBI outsourcing question in one line. */
    story: {
      href: "/case-studies/Zero-trust-for-banking/",
      sector: "Private sector banking",
      headline: "Outside support reached one mail server, and nothing behind it.",
      sub:
        "Third-party teams kept working on a bank’s Linux mail server from their own phones, and stopped being able to reach the network it sits in. The handset is judged before the session the same way a company laptop already was.",
      marks: [
        "Published, not routed",
        "Posture on mobile",
        "Need to know",
      ],
    },
    faqs: [
      {
        q: "How does this map to RBI's outsourcing-oversight expectations?",
        a: "Third-party access becomes named, scoped, time-boxed and recorded, so the supervisory questions (who, what, when, doing what) answer from the console. Formal clause mappings live in the Trust Center.",
      },
      {
        q: "Can data residency requirements be met?",
        a: `The split-plane design keeps application data on bank-controlled paths. ${DEPLOYMENT_ANSWER}`,
      },
      {
        q: "We run legacy core components that can't do MFA.",
        a: "Enforcement sits in front of the application, not inside it. MFA, device posture and context gate the path to systems that will never support them natively.",
      },
      {
        q: "How disruptive is rollout across branches?",
        a: "Rollout is staged by group alongside your existing infrastructure rather than as a cutover. Branch fleets onboard through the agent, with posture rules mirroring the endpoint standard you already enforce.",
      },
    ],
    related: [
      { title: "A bank's mail server, reached only from checked devices", href: "/case-studies/Zero-trust-for-banking/", kind: "case study", thumb: "/case-studies/banking/hero.webp", desc: "Third-party support staff on Android and iOS, admitted by posture and identity, nothing else." },
      RELATED.thirdParty, RELATED.privileged, RELATED.compliance],
  },

  /* ═══════════════════════ NBFC ═══════════════════════ */
  "/industries/nbfc": {
    eyebrow: "NBFC",
    h1: "Bank-grade expectations. NBFC-sized team.",
    sub: "The RBI framework doesn't scale down for headcount. Your access stack can scale down for you: one platform instead of five tools.",
    reg: ["RBI Master Directions (NBFC)", "DPDP Act", "ISO 27001"],
    problem: [
      "NBFCs inherit banking-grade regulatory expectations (cyber security framework compliance, IT outsourcing oversight, audit trails) with a fraction of banking's security headcount.",
      "The typical estate compounds it: field sales and collections teams on mixed devices across geographies, loan-origination and LMS platforms in the cloud, credit data everywhere, and heavy reliance on outsourced IT. Five point products (VPN, an MFA vendor, monitoring, a vendor-access workaround, spreadsheets) is exactly the wrong shape for a lean team.",
    ],
    lands: [
      {
        k: "Field force access",
        Icon: MapPin,
        body: "Sales and collections reach LOS and LMS through the portal on managed or personal devices. MFA always, session controls on BYOD, and geo and time context that matches field reality.",
        link: RELATED.byod,
      },
      {
        k: "Outsourced IT",
        Icon: Certificate,
        body: "The AMC vendor's access: scoped, recorded, expiring. One console answers the oversight clause.",
        link: RELATED.thirdParty,
      },
      {
        k: "Cloud lending stack",
        Icon: AppWindow,
        body: "LOS, LMS and analytics unified under SSO and MFA with contextual policy on top.",
        link: RELATED.cloud,
      },
      {
        k: "One-platform economics",
        Icon: Scales,
        body: "ZTNA, ZTAA, IAM, MFA and SSO in one subscription and one console. The consolidation case is the NBFC case.",
        link: RELATED.pricing,
      },
    ],
    specs: [
      { key: "Console count", value: "One: ZTNA, ZTAA, IAM, MFA and SSO under a single subscription" },
      { key: "MFA methods", value: "6, applied to field devices and head office alike" },
      { key: "Device posture", value: "25 check types, 144 named rules, 1,500+ OS and device combinations" },
      { key: "Vendor sessions", value: "Scoped, time-boxed and recorded for the outsourcing clause" },
      { key: "Reporting", value: "11 report types and 202 event types, with no separate SIEM project" },
    ],
    outcomes: {
      tag: "NBFC outcomes",
      title: ["One console", "instead of five."],
      accentFrom: 1,
      sub: "What a lean team gets back when the stack collapses.",
      artifact: "hdr-nbfc",
      side: "right",
      items: [
        {
          Icon: ClipboardText,
          title: "Framework evidence",
          body: "RBI-framework evidence is produced without an RBI-sized team behind it.",
        },
        {
          Icon: MapPin,
          title: "Field force tracked",
          body: "Sales and collections stop being the channel nobody has a log for.",
        },
        {
          Icon: Scales,
          title: "Sprawl collapses",
          body: "Five point products and their five renewal cycles become one platform and one console.",
        },
      ],
    },
    proof: {
      eyebrow: "Why lean NBFC teams pick InstaSafe",
      headline: ["Bank-grade access control,", "without a bank-sized team."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "No hardware floor.",
            body: "The policy model scales down to dozens of users, so a small NBFC gets the same controls without an enterprise-sized rollout.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Device binding plus per-user MFA gives attribution on shared hardware.",
            body: "Branch and partner machines used by several people still resolve to a named human on every session.",
            span: "md",
          },
        },
      ],
    },
    testimonial: "T4",
    /* SAME STORY as banking, different door. An NBFC reader is not
       auditing a mail server; they are carrying an AMC contract with a
       lean team, so the headline is the vendor and the sub is the
       staffing. Nothing here repeats a sentence from the banking band. */
    story: {
      href: "/case-studies/Zero-trust-for-banking/",
      sector: "Private sector banking",
      headline: "The outsourced IT crew got one application, not the estate.",
      sub:
        "An external support vendor kept its administrative access to a single server while the rest of the estate stopped being reachable from it. The scoping is a policy edit in one console, which is what makes it survivable for a team with no dedicated access engineer.",
      marks: [
        "Scoped to one app",
        "Registered devices",
        "Posture at login",
      ],
    },
    faqs: [
      {
        q: "What's the smallest sensible deployment size?",
        a: "There is no hardware floor. Policy scales from dozens of users upward, so a lean NBFC gets the same control model as a large bank without an enterprise-sized rollout to get there.",
      },
      {
        q: "Our branches and partners use shared devices. Does that break attribution?",
        a: "No. Device binding ties the machine to approved hardware and per-user MFA ties the session to a named person, so shared hardware still produces per-user attribution in the log.",
      },
      {
        q: "How do we answer the outsourced-IT oversight clause?",
        a: "Literally: the AMC or managed-services vendor gets scoped access to named systems, time-boxed to the engagement, with the session recorded. Recording, scoping and expiry are the three things the clause asks about.",
      },
    ],
    related: [RELATED.compliance, RELATED.thirdParty, RELATED.byod, RELATED.pricing],
  },

  /* ═══════════════════════ FINTECH ═══════════════════════ */
  "/industries/fintech": {
    eyebrow: "Fintech",
    h1: "Ship fast. Just don't ship your attack surface.",
    sub: "Zero Trust that developers don't feel: repos, pipelines, staging, and production behind identity instead of behind hope.",
    reg: [
      "RBI as applicable to product",
      "NPCI ecosystem requirements",
      "PCI DSS",
      "DPDP Act",
      "SOC 2-driven partner expectations",
    ],
    problem: [
      "Fintechs live a double life: startup velocity on one side, bank-partner due diligence on the other. The velocity side leaves classic exposure: Jenkins on a public IP, SSH open “temporarily,” staging environments carrying production data.",
      "The partnership side means every bank, NPCI-ecosystem integration and enterprise customer will send a security questionnaire asking precisely about access control, privileged access and vendor management. And “we're a startup” stopped being an acceptable answer at the first million users.",
    ],
    lands: [
      {
        k: "Dev velocity, governed",
        Icon: Terminal,
        body: "SSH, Git and CI/CD reached through the portal: invisible to the internet, with the workflows themselves unchanged.",
        link: RELATED.devops,
      },
      {
        k: "Prod / staging split",
        Icon: SlidersHorizontal,
        body: "Different tiles, different policies and different MFA strength, rather than different subnets and hope.",
      },
      {
        k: "Due-diligence answers",
        Icon: ClipboardText,
        body: "The questionnaire's access-control section answers from the console: MFA everywhere, recorded privileged sessions, leaver removal in one action, 202 event types into your SIEM.",
      },
      {
        k: "Data-layer discipline",
        Icon: HardDrives,
        body: "Identity-bound database sessions end the shared-connection-string era before an auditor finds it. Engine coverage is stated per engine: GA, beta and alpha are labelled rather than blurred.",
        link: RELATED.database,
      },
    ],
    specs: [
      { key: "Protocols governed", value: "SSH, RDP, VNC, web and thick clients through one portal" },
      { key: "Database access", value: "Identity-bound sessions across 8 database drivers" },
      { key: "Environment split", value: "Separate tiles and separate MFA strength for production and staging" },
      { key: "Leaver removal", value: "One directory action removes every tile at once" },
      { key: "Evidence", value: "202 event types, 11 report types, 7 SIEM export formats" },
    ],
    outcomes: {
      tag: "Fintech outcomes",
      title: ["The questionnaire", "becomes a strength."],
      accentFrom: 1,
      sub: "What changes when the dev stack goes dark without slowing down.",
      artifact: "hdr-fintech",
      side: "left",
      items: [
        {
          Icon: Certificate,
          title: "Due diligence wins",
          body: "The access-control section of every partner questionnaire answers with evidence instead of intent.",
        },
        {
          Icon: Terminal,
          title: "Developers stay",
          body: "Terminal and browser behave exactly as before, which is the battle adoption is actually won or lost on.",
        },
        {
          Icon: UsersThree,
          title: "Growth absorbs",
          body: "Groups and auth profiles take the headcount curve, so scaling the team stops scaling the access chaos.",
        },
      ],
    },
    proof: {
      eyebrow: "Why fintech engineering teams pick InstaSafe",
      headline: ["Governed access that developers", "never have to work around."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "SSH, Git and CI/CD, unchanged.",
            body: "The toolchain keeps its workflows; the difference is that none of it is reachable from the internet and every privileged session is recorded.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Identity-bound database sessions across 8 drivers.",
            body: "The shared connection string stops being the thing an auditor finds, because each session resolves to a named engineer.",
            span: "md",
          },
        },
      ],
    },
    testimonial: "T4",
    faqs: [
      {
        q: "Will our developers revolt?",
        a: "Their workflows do not change. Terminal and browser behave as before, and MFA rides the SSO session rather than interrupting every command. The portal is the adoption battle, and it is the reason this tends to stick.",
      },
      {
        q: "We have no compliance team yet. Where do we start?",
        a: "A lean sequence works: SSO and MFA in week one, the dev stack taken dark in week two, session recording on production access in week three. Each step stands on its own if you stop there.",
      },
      {
        q: "Does this help with bank-partner onboarding?",
        a: "It answers the access-control section of due diligence with evidence rather than description, which is usually the part that sends a questionnaire back for a second round.",
      },
    ],
    related: [RELATED.devops, RELATED.database, RELATED.compliance, RELATED.pricing],
  },

  /* ═══════════════════════ INSURANCE ═══════════════════════ */
  "/industries/insurance": {
    eyebrow: "Insurance",
    h1: "Your distribution network is your attack surface.",
    sub: "Agents, brokers, surveyors, TPAs: thousands of external users touching policyholder data. Govern the session, not just the login.",
    reg: ["IRDAI Information & Cyber Security Guidelines", "DPDP Act", "ISO 27001"],
    problem: [
      "Insurance runs on an extended enterprise: tied agents and brokers on their own devices, surveyors in the field, TPAs processing claims, bancassurance partners inside bank branches. All of them touch policyholder and health data that DPDP and IRDAI guidance treat as high-sensitivity.",
      "The core systems are often long-lived, with policy administration platforms that predate modern identity, and the access reality is the widest BYOD estate in financial services.",
    ],
    lands: [
      {
        k: "Agent & broker portals",
        Icon: Drop,
        body: "Clientless access with MFA, watermarking and download policy. Personal devices stay contained, and policyholder data is never persisted locally.",
        link: RELATED.clientless,
      },
      {
        k: "TPA & partner access",
        Icon: Certificate,
        body: "Scoped tiles, time-boxed engagements and session recording: outsourcing oversight with replay attached.",
        link: RELATED.thirdParty,
      },
      {
        k: "Surveyor field work",
        Icon: MapPin,
        body: "Geo- and time-contextual mobile access to claims systems, matching how field assessment actually happens.",
      },
      {
        k: "Legacy policy admin",
        Icon: HardDrives,
        body: "MFA and device gates placed in front of platforms that cannot be modified.",
        link: RELATED.legacy,
      },
      {
        k: "Health-data handling",
        Icon: ShieldCheck,
        body: "Least-privilege scoping with full audit: the access-minimisation posture DPDP expects of the most sensitive category of data.",
      },
    ],
    specs: [
      { key: "External user model", value: "Clientless: nothing to install on an agent or broker device" },
      { key: "In-session control", value: "Watermarking, clipboard and download policy on by default" },
      { key: "Partner sessions", value: "Scoped, time-boxed and recorded per engagement" },
      { key: "Legacy platforms", value: "MFA and device gates in front of applications that cannot be changed" },
      { key: "Context", value: "Identity, device, location and time evaluated on every request" },
    ],
    outcomes: {
      tag: "Insurance outcomes",
      title: ["Govern the session,", "not the device."],
      accentFrom: 1,
      sub: "What the extended enterprise looks like once containment moves.",
      artifact: "hdr-insurance",
      side: "right",
      items: [
        {
          Icon: User,
          title: "Attribution returns",
          body: "The distribution network gains a named human and a contained session behind every login.",
        },
        {
          Icon: ClipboardText,
          title: "Questions answer",
          body: "IRDAI and DPDP access questions are answered from logs rather than reconstructed from memory.",
        },
        {
          Icon: Lock,
          title: "Legacy gains gates",
          body: "Policy administration platforms get modern access control without a modernisation project.",
        },
      ],
    },
    proof: {
      eyebrow: "Why insurers pick InstaSafe",
      headline: ["Thousands of external users,", "one governed access model."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "Nothing to install on an agent's device.",
            body: "Clientless sessions carry MFA, watermarking and download policy, so the widest BYOD estate in financial services needs no fleet management behind it.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Policyholder data never persists on the endpoint.",
            body: "The session is contained rather than the device managed, which is the only model that works for agents, brokers and surveyors you will never own.",
            span: "md",
          },
        },
      ],
    },
    testimonial: "T3",
    /* SWITCHED 2026-09-05 to the private life insurer (case study 8).
       This page used to borrow the public-sector insurer's story, which
       was the closest thing in the set and never quite this reader's:
       a private insurer's buyer is not procuring a sovereign on-premise
       stack, they are looking at their own distributed workforce and
       IRDAI. The government story stays on /industries/government-psu,
       where the deployment model IS the argument. */
    story: {
      href: "/case-studies/zero-trust-for-life-insurance/",
      sector: "Private life insurance",
      headline: "The check moved to the login, before the applications.",
      sub:
        "A private life insurer put a second factor in front of the Windows sign-in as well as the applications behind it, and admitted only registered machines whose operating-system state the policy accepts. Identity stays in the directory already in use, and the deployment spans the insurer's own data centre and its recovery site.",
      marks: [
        "MFA at the desktop",
        "Registered devices",
        "Application by application",
      ],
    },
    faqs: [
      {
        q: "We have thousands of agents. How much onboarding effort is that?",
        a: "Provisioning is group-based and directory-driven, and because access is clientless there is no software to install on an agent's device, which is where onboarding effort usually goes.",
      },
      {
        q: "Can it handle seasonal surges?",
        a: "Scaling is a software concern rather than a hardware one, so renewal-season peaks are absorbed by policy rather than by procurement.",
      },
      {
        q: "We will never manage our agents' devices.",
        a: "That is the design. The session is contained (watermarked, download-governed, nothing persisted locally), so the unmanaged device stops being the thing your security posture depends on.",
      },
    ],
    related: [RELATED.byod, RELATED.thirdParty, RELATED.compliance, RELATED.clientless],
  },

  /* ═══════════════════════ IT / ITES ═══════════════════════ */
  "/industries/it-ites": {
    eyebrow: "IT / ITES",
    h1: "Every client audit asks the same question: who can touch our environment?",
    sub: "Project-scoped access, session evidence, and clean separation between client environments: the answer that wins the audit and the renewal.",
    reg: ["Client-contractual controls", "ISO 27001", "SOC 2 expectations", "DPDP Act"],
    problem: [
      "IT services firms hold the keys to other companies' kingdoms: production access, client VPN credentials, data under contractual data-protection clauses. Every client contract imports that client's security requirements; every client audit asks who on the delivery team can reach their environment, from where, on what device, with what oversight.",
      "The traditional answer, physical ODCs plus client-issued laptops plus VPN-per-client sprawl, collided with hybrid work and never recovered.",
    ],
    lands: [
      {
        k: "Project-scoped access",
        Icon: Tag,
        body: "Client environments become per-project tile sets, so engineers see their engagements and nothing else. Client separation is policy, not a seating chart.",
      },
      {
        k: "The virtual ODC",
        Icon: EyeSlash,
        body: "Watermarking, clipboard and download control, session recording and geofencing: ODC-grade containment applied to hybrid-work delivery.",
        link: RELATED.endpoint,
      },
      {
        k: "Bench & roll-off",
        Icon: Clock,
        body: "Project end is group removal, and group removal is access gone. The client auditor's leaver question, answered in one line.",
      },
      {
        k: "Client-auditable logs",
        Icon: VideoCamera,
        body: "Per-project access reports and session replay for privileged client-system work, deliverable as audit evidence.",
      },
      {
        k: "VPN-per-client sprawl",
        Icon: PlugsConnected,
        body: "Retired: one platform brokers many client environments with separation intact.",
      },
    ],
    specs: [
      { key: "Client separation", value: "Per-project tile sets and group membership, not shared network zones" },
      { key: "Containment", value: "Watermarking, clipboard and download control, session recording, geofencing" },
      { key: "Roll-off", value: "One group removal ends every client's access at once" },
      { key: "Audit evidence", value: "Per-project access reports plus session replay for privileged work" },
      { key: "Multi-project engineers", value: "Multiple memberships with separated tiles and separated policy" },
    ],
    outcomes: {
      tag: "IT / ITES outcomes",
      title: ["Client separation", "as policy."],
      accentFrom: 1,
      sub: "What delivery looks like when the ODC stops being a room.",
      artifact: "hdr-itites",
      side: "left",
      items: [
        {
          Icon: Certificate,
          title: "Audits become renewals",
          body: "The client audit stops being a fire drill and starts being the thing that proves the account is safe with you.",
        },
        {
          Icon: Laptop,
          title: "Hybrid keeps assurance",
          body: "ODC-grade containment travels with the engineer instead of being tied to a floor plan.",
        },
        {
          Icon: PlugsConnected,
          title: "Sprawl retires",
          body: "Per-client access tooling collapses into one governed platform with separation intact.",
        },
      ],
    },
    proof: {
      eyebrow: "Why delivery organisations pick InstaSafe",
      headline: ["ODC-grade separation,", "without the ODC."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "Zero cross-client access, by construction.",
            body: "Engineers see the tile sets for their engagements only, so separation survives an engineer moving between accounts.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Per-project access reports and session replay.",
            body: "Client audit evidence is produced per engagement rather than assembled from screenshots the week the auditor arrives.",
            span: "md",
          },
        },
      ],
    },
    /* The IT-sector story, read as a DELIVERY problem: the workforce
       sits inside somebody else's environment, so the argument is that
       nothing had to be installed on a desk the customer owns. */
    story: {
      href: "/case-studies/Zero-trust-for-IT-sector/",
      sector: "Business process management and IT services",
      headline: "A client-side workforce got its tools with nothing to install.",
      sub:
        "Staff working from inside client environments, where an agent on every desk was never going to be approved, reached the intranet, file shares and SAP from a browser. The grants are written per role in one place instead of one arrangement per client.",
      marks: [
        "Clientless sign-in",
        "One policy console",
        "Posture checks",
      ],
    },
    faqs: [
      {
        q: "A client requires ODC-equivalent controls remotely. Can we demonstrate that?",
        a: "Session controls, geofencing and recording together constitute a demonstrable equivalent: containment of what the session can do, restriction of where it can happen, and a replayable record of what did happen.",
      },
      {
        q: "Our engineers work on several projects at once.",
        a: "Multiple group memberships give an engineer several tile sets, each with its own policy. The separation is per-project, so working across two accounts never merges their access.",
      },
      {
        q: "Some clients insist we use their own VPN.",
        a: "InstaSafe MFA can front a client-owned VPN over RADIUS in the meantime, so the identity control applies even where you do not own the tunnel, with a migration path available whenever the client permits one.",
      },
    ],
    related: [
      { title: "Remote voice and apps for a global BPM workforce", href: "/case-studies/Zero-trust-for-IT-sector/", kind: "case study", thumb: "/case-studies/it-sector/hero.webp", desc: "Softphones, file share and intranet through one portal, clientless where staff sit on client sites." },
      RELATED.endpoint, RELATED.thirdParty, RELATED.hybrid],
  },

  /* ═══════════════════════ BPO ═══════════════════════ */
  "/industries/bpo": {
    eyebrow: "BPO / Contact Centres",
    h1: "The floor went home. The controls have to follow.",
    sub: "WFH seats with the containment clients demand: voice-friendly, watermarked, attributed, and provable.",
    reg: ["Client-contractual controls", "PCI DSS on payment lines", "DPDP Act"],
    problem: [
      "BPO security was built physical: badge gates, no phones on the floor, paper-free rooms. Distributed and work-from-home operations dissolved that model, but client contracts didn't relax. Payment-line PCI clauses, data-handling commitments and audit rights all still apply, now to a seat in the agent's home.",
      "Add voice: contact-centre workloads punish latency, so the security layer must not sit in the audio path at all.",
    ],
    lands: [
      {
        k: "The WFH seat",
        Icon: Monitor,
        body: "CRM, dialer and knowledge tools delivered through the portal, with watermark, clipboard and download policy on by default and an inactivity timeout for the walked-away seat.",
      },
      {
        k: "Voice path",
        Icon: Lightning,
        body: "Direct, split-plane VoIP access: security without jitter, because the audio never detours through a security appliance.",
        link: RELATED.voip,
      },
      {
        k: "Per-seat attribution",
        Icon: User,
        body: "Named agent, bound device, logged session. Shared-station ambiguity ends.",
      },
      {
        k: "Payment lines",
        Icon: CreditCard,
        body: "MFA, tight scoping and logging supporting PCI-relevant flows.",
      },
      {
        k: "Surge staffing",
        Icon: UsersThree,
        body: "Clientless onboarding for ramp classes: hundreds of seats in hours, and offboarding just as fast at ramp-down.",
      },
      {
        k: "Client evidence",
        Icon: VideoCamera,
        body: "Per-programme access reports and session replay for client audits.",
      },
    ],
    specs: [
      { key: "Voice architecture", value: "Split-plane direct path: the security layer is not in the audio path" },
      { key: "Seat containment", value: "Watermark, clipboard and download policy, plus inactivity timeout" },
      { key: "Attribution", value: "Named agent bound to approved hardware on every logged session" },
      { key: "Ramp and de-ramp", value: "Clientless onboarding, group-based removal at programme end" },
      { key: "Programme evidence", value: "Per-programme access reports and session replay" },
    ],
    outcomes: {
      tag: "BPO outcomes",
      title: ["Floor-grade control,", "at a home desk."],
      accentFrom: 1,
      sub: "The three things a client asks about before signing off a WFH programme.",
      artifact: "hdr-bpo",
      side: "right",
      items: [
        {
          Icon: ShieldCheck,
          title: "Seats get signed off",
          body: "The WFH seat carries the containment the client contract already required of the floor.",
        },
        {
          Icon: UsersThree,
          title: "Ramp at BPO speed",
          body: "Ramp classes onboard in hours and de-ramp just as fast, because there is nothing to install or collect.",
        },
        {
          Icon: Lightning,
          title: "Voice survives",
          body: "Call quality is unaffected, because the audio path never routes through the security layer.",
        },
      ],
    },
    proof: {
      eyebrow: "Why contact-centre operators pick InstaSafe",
      headline: ["Client-auditable seats,", "wherever the agent sits."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "The voice path is split-plane and direct.",
            body: "Audio goes device to service without detouring through us, so containment on the data path costs nothing on the call.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Per-seat attribution on shared and personal hardware.",
            body: "A named agent, a bound device and a logged session: the three things a client audit asks for when the floor is a thousand homes.",
            span: "md",
          },
        },
      ],
    },
    /* SAME STORY as IT/ITES, and the only thing a contact-centre buyer
       wants to know first is what the security layer costs the call. So
       this door is LATENCY, and the IT/ITES door is deployment. */
    story: {
      href: "/case-studies/Zero-trust-for-IT-sector/",
      sector: "Business process management and IT services",
      headline: "The seat went home and the voice quality came with it.",
      sub:
        "The softphone was published like any other application, over a session that runs device to application rather than through a concentrator, so the delay a customer can hear never entered the path. Shift, geography and device decide whether the login opens at all.",
      marks: [
        "Voice published",
        "Device to application",
        "Place and hour",
      ],
    },
    faqs: [
      {
        q: "Agents use their own devices. Is that workable?",
        a: "Yes. Sessions are clientless and contained, with watermarking and download policy applied, so nothing persists on the agent's machine after the session ends.",
      },
      {
        q: "One client insists their programme stays floor-only.",
        a: "Geofencing can enforce facility-IP or radius policies for that programme while work-from-home programmes run parallel rules, so the two models coexist under one console.",
      },
      {
        q: "Will this add latency to the dialer?",
        a: "The voice path is direct and split-plane, so the security layer is not in the audio path. That is an architecture answer rather than a tuning exercise.",
      },
    ],
    related: [
      { title: "Remote voice and apps for a global BPM workforce", href: "/case-studies/Zero-trust-for-IT-sector/", kind: "case study", thumb: "/case-studies/it-sector/hero.webp", desc: "Softphones, file share and intranet through one portal, clientless where staff sit on client sites." },
      RELATED.voip, RELATED.byod, RELATED.endpoint],
  },

  /* ═══════════════════════ HEALTHCARE & PHARMA ═══════════════════════ */
  "/industries/healthcare-pharma": {
    eyebrow: "Healthcare & Pharma",
    h1: "The most sensitive data. The most fragmented access.",
    sub: "Clinicians, researchers, CROs, device vendors, TPAs: least-privilege access with the audit trail health data demands.",
    /* GxP dropped — Vol3 flags it "[Legal review — especially any GxP
       phrasing]". See docs/industries-legal-followups.md. */
    reg: ["DPDP Act (health data)", "HIPAA where applicable", "Least privilege", "Audit trails"],
    problem: [
      "Healthcare access is many populations, not one: clinicians who need instant access under pressure; hospital IT vendors and imaging-equipment OEMs dialling in for support; pharma R&D holding molecule-stage IP; CRO partners in trials; TPAs and insurers touching claims.",
      "The data is the most sensitive category law recognises, the legacy systems (HIS, LIS, PACS) are long-lived, and the vendor-access channel is usually the least governed part of the estate.",
    ],
    lands: [
      {
        k: "Clinical access",
        Icon: Fingerprint,
        body: "SSO and MFA tuned for clinical reality: fast re-auth by PIN or biometric, roaming between stations, and no password ceremony mid-shift.",
      },
      {
        k: "Vendor & OEM support",
        Icon: Certificate,
        body: "Device and HIS vendors get scoped, time-boxed, recorded access. The support channel, closed.",
        link: RELATED.thirdParty,
      },
      {
        k: "Research & pharma IP",
        Icon: EyeSlash,
        body: "Research systems dark to the internet, with watermarked and download-governed sessions; split-plane keeps IP off vendor paths entirely.",
        link: RELATED.privacy,
      },
      {
        k: "CRO & trial partners",
        Icon: UsersThree,
        body: "Clientless, scoped trial-system access, dated to the engagement.",
        link: RELATED.clientless,
      },
      {
        k: "Legacy HIS / LIS / PACS",
        Icon: HardDrives,
        body: "Gates in front of the unmodifiable, so the platform's age stops setting the security ceiling.",
        link: RELATED.legacy,
      },
    ],
    specs: [
      { key: "Clinical auth", value: "Auth profiles let clinical groups use fast factors without weakening admin access" },
      { key: "Vendor access", value: "Per-incident, time-boxed tunnels to named systems, recorded" },
      { key: "Research containment", value: "Watermarked, download-governed sessions on internet-dark systems" },
      { key: "Trial partners", value: "Per-CRO groups with separated tiles and individual expiry" },
      { key: "Split plane", value: "Research data and IP never transit third-party infrastructure" },
    ],
    outcomes: {
      tag: "Healthcare outcomes",
      title: ["Least privilege,", "with the evidence."],
      accentFrom: 1,
      sub: "Three changes across the populations that touch health data.",
      artifact: "hdr-healthcare",
      side: "left",
      items: [
        {
          Icon: ShieldCheck,
          title: "Minimisation proven",
          body: "Health-data access minimisation stops being a policy statement and becomes a queryable record.",
        },
        {
          Icon: VideoCamera,
          title: "Vendor channel closed",
          body: "The device and HIS support channel gains attribution, scope and replay.",
        },
        {
          Icon: Lock,
          title: "IP stays home",
          body: "Research data stops transiting anyone else's infrastructure on its way to the people who need it.",
        },
      ],
    },
    proof: {
      eyebrow: "Why healthcare and pharma pick InstaSafe",
      headline: ["Access minimisation you can", "show on demand."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "Friction is a dial you set per group.",
            body: "Auth profiles let a clinical group re-authenticate with a PIN or biometric while privileged administration stays on the strongest factors.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Per-incident, time-boxed vendor tunnels to named systems.",
            body: "Imaging and HIS vendors get exactly the machine they were called about, for exactly as long as the incident lasts, with the session recorded.",
            span: "md",
          },
        },
      ],
    },
    faqs: [
      {
        q: "Clinicians can't fight an authentication prompt mid-shift.",
        a: "Auth profiles let clinical groups use fast factors (PIN, biometric, roaming re-auth between stations) while privileged and administrative access stays on stronger ones. Friction is a dial set per group rather than one level applied to everyone.",
      },
      {
        q: "How do we govern medical-device vendor access?",
        a: "Per-incident, time-boxed tunnels to the named system, recorded for replay. The vendor gets the machine they were called about and loses it when the incident closes.",
      },
      {
        q: "We run trials with several CROs at once.",
        a: "Each CRO becomes its own group with its own separated tiles and its own expiry date, so one partner's engagement ending has no effect on another's.",
      },
    ],
    related: [RELATED.thirdParty, RELATED.legacy, RELATED.privacy, RELATED.compliance],
  },

  /* ═══════════════════════ MANUFACTURING ═══════════════════════ */
  "/industries/manufacturing": {
    eyebrow: "Manufacturing",
    h1: "The plant got connected. The access model didn't.",
    sub: "OEM support tunnels, MES/ERP access, design IP, multi-site teams: one governed model where TeamViewer exceptions used to live.",
    reg: ["DPDP Act", "ISO 27001", "Customer-contract IP protections"],
    problem: [
      "Manufacturing's access story is the accumulation of exceptions: the machine OEM's remote-support tool installed during commissioning and never removed; the MES vendor's VPN account; design partners exchanging CAD over ad-hoc channels; plant engineers reaching HMIs from home during night incidents.",
      "Each exception was individually reasonable. Collectively they are an unaudited mesh into the systems that physically run production, plus design IP that, for many manufacturers, is the company.",
    ],
    honestScope:
      "InstaSafe governs user-to-application access: engineers, vendors and partners reaching plant applications, MES and ERP, historians, and jump paths. It is not an OT/ICS network-segmentation product and makes no IoT or OT-protocol claims.",
    lands: [
      {
        k: "OEM support access",
        Icon: Factory,
        body: "The commissioning-era remote tool, replaced: per-incident, time-boxed, recorded tunnels to the named machine's application layer.",
        link: RELATED.thirdParty,
      },
      {
        k: "Plant app access",
        Icon: AppWindow,
        body: "MES, historians and quality systems reached through governed sessions: dark to the internet, posture-gated, and available at 2 a.m. to the on-call engineer through policy instead of exception.",
      },
      {
        k: "Design & PLM IP",
        Icon: EyeSlash,
        body: "CAD and PLM behind watermarked, download-governed sessions, with partner access scoped and expiring; split-plane keeps drawings off third-party infrastructure.",
      },
      {
        k: "Multi-site workforce",
        Icon: MapPin,
        body: "One access model across plants and offices, with geo context applied per site where it is useful.",
      },
      {
        k: "ERP everywhere",
        Icon: HardDrives,
        body: "The thick-client ERP reality is exactly the IP-layer job ZTNA was built for.",
        link: RELATED.ztna,
      },
    ],
    specs: [
      { key: "OEM sessions", value: "Per-incident, time-boxed, recorded, scoped to the named machine's application layer" },
      { key: "Plant applications", value: "MES, historians and quality systems dark to the internet and posture-gated" },
      { key: "Design IP", value: "Watermarked, download-governed sessions with split-plane data paths" },
      { key: "Protocol coverage", value: "Thick-client ERP handled at the IP layer, not just the browser" },
      { key: "Scope", value: "User-to-application access governance; composes with OT segmentation, does not replace it" },
    ],
    outcomes: {
      tag: "Manufacturing outcomes",
      title: ["One channel", "instead of a mesh."],
      accentFrom: 1,
      sub: "What replaces the accumulated exceptions of the last decade.",
      artifact: "hdr-manufacturing",
      side: "right",
      items: [
        {
          Icon: PlugsConnected,
          title: "Mesh becomes channel",
          body: "The accumulated remote-support exceptions collapse into one auditable path with a log behind it.",
        },
        {
          Icon: EyeSlash,
          title: "IP gets contained",
          body: "Design data gains session-level containment instead of relying on where the file happens to be.",
        },
        {
          Icon: Clock,
          title: "OEM support continues",
          body: "The vendor still gets in, now with attribution, a scope and a replay.",
        },
      ],
    },
    proof: {
      eyebrow: "Why manufacturers pick InstaSafe",
      headline: ["Vendor access to one machine,", "for exactly as long as it takes."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "Time-boxed OEM access to a named machine.",
            body: "The remote-support tool installed at commissioning is replaced by a tunnel that expires with the incident and records what happened inside it.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "We govern user-to-application access, and say so.",
            body: "This composes with OT and ICS network segmentation rather than claiming to replace it. That is the distinction your plant network team will ask about first.",
            span: "md",
          },
        },
      ],
    },
    /* The SAP story. The risky population is OUTSIDE the company and on
       hardware it will never manage, which is the dealer-network problem
       stated exactly. */
    story: {
      href: "/case-studies/Zero-trust-for-SAP-Access/",
      sector: "Chemical fertilisers",
      headline: "A dealer network reached SAP on devices nobody manages.",
      sub:
        "The people using this producer’s SAP system most were not on its payroll, and their laptops were never going to be enrolled. The device is judged at the door instead, and the SAP host came off the public internet in the same deployment.",
      marks: [
        "Device posture judged",
        "Server withdrawn",
        "Device binding",
      ],
    },
    faqs: [
      {
        q: "Is this an OT security product?",
        a: "No. InstaSafe governs user-to-application access: people and vendors reaching plant applications, MES, ERP, historians and jump paths. It composes with OT and ICS network segmentation rather than replacing it, and makes no OT-protocol claims.",
      },
      {
        q: "Our OEM engineers support us from abroad.",
        a: "Geo policy, time-boxing and session recording together make cross-border support governable: the engineer gets the named machine, from an approved location, for the duration of the incident, with a replay attached.",
      },
      {
        q: "What about our air-gapped lines?",
        a: "Out of scope by definition: an air gap is the control. InstaSafe governs the connected layer around them, which is where the exceptions actually accumulate.",
      },
    ],
    related: [
      { title: "SAP for a national distributor network, server off the internet", href: "/case-studies/Zero-trust-for-SAP-Access/", kind: "case study", thumb: "/case-studies/sap-access/hero.webp", desc: "Unmanaged dealer devices admitted by device type and posture; the SAP host no longer answers the public internet." },
      RELATED.thirdParty, RELATED.legacy, RELATED.ztna],
  },

  /* ═══════════════════════ GOVERNMENT & PSU ═══════════════════════ */
  "/industries/government-psu": {
    eyebrow: "Government & PSU",
    h1: "Public systems. Public scrutiny. Provable control.",
    sub: "Departmental applications, vendor networks, and dispersed offices under an access model aligned to the standards governments themselves cite.",
    reg: ["NIST SP 800-207 alignment", "CERT-In directions", "DPDP Act"],
    problem: [
      "Government and PSU environments combine every hard case at once: large dispersed workforces across offices and field units; long-lived bespoke applications; deep vendor and system-integrator networks with standing access; heightened data-sovereignty expectations; and audit- and RTI-era scrutiny where “we believe access was appropriate” is not an answer.",
      "Device-approval workflows and access reviews that are optional elsewhere are mandatory here, at a scale where manual process collapses.",
    ],
    lands: [
      {
        k: "Vendor & SI oversight",
        Icon: Certificate,
        body: "The system integrator's standing access becomes scoped, recorded and expiring, per contract and per system.",
        link: RELATED.thirdParty,
      },
      {
        k: "Dispersed workforce",
        Icon: Devices,
        body: "Agent and Always-On for managed fleets, with posture rules at institutional scale. This is where 1,500+ OS and device combinations matter.",
      },
      {
        k: "Device governance",
        Icon: DeviceMobile,
        body: "Binding and approval workflows for large fleets, with the operational honesty that approval queues need owners and service levels behind them.",
        link: RELATED.binding,
      },
      {
        k: "Sovereignty posture",
        Icon: Lock,
        body: "Split-plane data paths and geofencing. Deployment-model specifics often decide these evaluations, so they are put on the table early rather than late.",
        link: RELATED.privacy,
      },
      {
        k: "Legacy departmental apps",
        Icon: HardDrives,
        body: "Gates in front of the decades-old, so an application's age stops dictating the security posture around it.",
        link: RELATED.legacy,
      },
    ],
    specs: [
      { key: "Architecture alignment", value: "NIST SP 800-207 and the CSA Software-Defined Perimeter" },
      { key: "Fleet posture", value: "25 check types and 144 named rules across 1,500+ OS and device combinations" },
      { key: "Vendor oversight", value: "Per-contract, per-system scoping with recording and expiry" },
      { key: "Audit evidence", value: "202 event types, 11 report types, 7 SIEM export formats" },
      { key: "Deployment", value: "Cloud, on-premise or hybrid, with the same policy engine either way" },
    ],
    outcomes: {
      tag: "Government outcomes",
      title: ["Standing access", "stops standing."],
      accentFrom: 1,
      sub: "Three changes at the scale where manual process gives up.",
      artifact: "hdr-government",
      side: "left",
      items: [
        {
          Icon: Certificate,
          title: "Vendor access reviewable",
          body: "System-integrator access at institutional scale becomes something a reviewer can actually read.",
        },
        {
          Icon: Export,
          title: "Audits answer themselves",
          body: "Questions resolve from 202 event types and 11 report types rather than from a departmental email thread.",
        },
        {
          Icon: HardDrives,
          title: "Legacy stops dictating",
          body: "Modernisation timelines no longer set the ceiling on the security posture around old applications.",
        },
      ],
    },
    proof: {
      eyebrow: "Why departments and PSUs pick InstaSafe",
      headline: ["Aligned to the standards", "governments themselves cite."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "Posture at institutional scale.",
            body: "25 check types and 144 named rules across 1,500+ OS and device combinations, which is what a fleet assembled over a decade actually looks like.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Auto-rules clear the approval queue.",
            body: "Known standard builds clear automatically and manual review is reserved for exceptions, which is the only pattern that survives fleet-scale device governance.",
            span: "md",
          },
        },
      ],
    },
    testimonial: "T1",
    /* SAME STORY as insurance, taken by the constraint that ruled out
       most of the market: the whole stack runs on the customer's own
       hardware. That is the institutional buyer's first question and the
       insurance page never asks it. */
    story: {
      href: "/case-studies/Zero-trust-On-Premise-for-Government-enterprises/",
      sector: "Public-sector insurance",
      headline: "The whole stack ran inside their own data centre.",
      sub:
        "Controller, gateway and the second factor all sit on the customer’s hardware, with nothing about an access decision leaving the building. It grows inside the same racks rather than by procuring another product to stand alongside it.",
      marks: [
        "On their hardware",
        "Posture checked",
        "Device bound",
      ],
    },
    faqs: [
      {
        q: "What are the deployment and residency options?",
        a: DEPLOYMENT_ANSWER,
      },
      {
        q: "Are there scale limits?",
        a: "The architecture is software rather than appliance-bound, so capacity is added by provisioning rather than by racking hardware, which is what makes institutional-scale fleets and dispersed field units tractable.",
      },
      {
        q: "Device-approval workflows at fleet scale sound unmanageable.",
        a: "Group auto-rules clear known standard builds without human review, and manual review is reserved for the exceptions. That is the sustainable pattern; approving every device by hand is not.",
      },
    ],
    related: [RELATED.compliance, RELATED.thirdParty, RELATED.binding, RELATED.privacy],
  },

  /* ═══════════════════════ EDUCATION ═══════════════════════ */
  "/industries/education": {
    eyebrow: "Education",
    h1: "A third of your users are new every year. On their own devices.",
    sub: "Student systems, research data, and administrative cores: governed access built for churn, BYOD-by-default, and small IT teams.",
    reg: ["DPDP Act, including minors' data sensitivities"],
    problem: [
      "Education runs the same systems a large company does (ERP, LMS, examination and results platforms, research computing) under conditions no company would accept: near-total BYOD, annual population turnover, guest and visiting-faculty churn, and IT teams a fraction of corporate scale.",
      "Exam and results systems are high-integrity targets, research data carries funding-body obligations, and the traditional campus-network trust model gives every hostel laptop a network position.",
    ],
    lands: [
      {
        k: "Student & faculty access",
        Icon: GraduationCap,
        body: "A clientless portal for LMS, ERP and library systems on any personal device, MFA-gated, with nothing to install or support at population scale.",
        link: RELATED.clientless,
      },
      {
        k: "Annual churn",
        Icon: IdentificationCard,
        body: "Directory-driven: enrolment provisions and graduation deprovisions, so the cohort lifecycle is policy rather than a summer project.",
      },
      {
        k: "Exam & results systems",
        Icon: Lock,
        body: "High-integrity cores kept dark to the campus network and the internet alike, with admin access recorded and time-windowed around the exam cycle.",
      },
      {
        k: "Research data",
        Icon: Key,
        body: "Scoped project access for internal and visiting researchers, watermarked and download-governed where sensitivity demands it.",
      },
      {
        k: "Lean-IT economics",
        Icon: Scales,
        body: "One console and one subscription: the consolidation case, at education budgets.",
        link: RELATED.pricing,
      },
    ],
    specs: [
      { key: "Student model", value: "Clientless: nothing installed on a personal device at population scale" },
      { key: "Lifecycle", value: "Directory-driven provisioning and deprovisioning on the enrolment cycle" },
      { key: "Exam systems", value: "Dark to campus network and internet; admin access recorded and time-windowed" },
      { key: "Visiting researchers", value: "Time-boxed, scoped project access with individual expiry" },
      { key: "Console count", value: "One: ZTNA, ZTAA, IAM, MFA and SSO in a single subscription" },
    ],
    outcomes: {
      tag: "Education outcomes",
      title: ["Built for", "the churn."],
      accentFrom: 1,
      sub: "What a campus gets when the cohort lifecycle drives access.",
      artifact: "hdr-education",
      side: "right",
      items: [
        {
          Icon: UsersThree,
          title: "Population scale",
          body: "A small team runs access for the whole campus, because provisioning is data rather than deployment.",
        },
        {
          Icon: Lock,
          title: "Exam integrity",
          body: "Results and examination systems get architectural protection instead of a seasonal lockdown procedure.",
        },
        {
          Icon: Laptop,
          title: "BYOD by design",
          body: "The personal device stops being the unmanaged default and becomes the designed one.",
        },
      ],
    },
    proof: {
      eyebrow: "Why campuses pick InstaSafe",
      headline: ["Population-scale access,", "run by a small team."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "Provisioning is data, not deployment.",
            body: "Directory sync turns enrolment and graduation into access changes, so the annual turnover stops being a summer project.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Exam and results systems go dark to the campus network itself.",
            body: "The internet is not the only thing they are hidden from: a hostel laptop on campus Wi-Fi gets no network position from which to reach a high-integrity core.",
            span: "md",
          },
        },
      ],
    },
    testimonial: "T3",
    faqs: [
      {
        q: "How much effort is rolling this out at population scale?",
        a: "Clientless access plus directory sync means provisioning is data rather than deployment: there is no software to put on a student device, and the enrolment record is what creates the access.",
      },
      {
        q: "How does this handle minors' data?",
        a: "Through least-privilege scoping and full audit: the access-minimisation posture DPDP expects of sensitive personal data. Specific institutional obligations are worth walking through directly.",
      },
      {
        q: "What about visiting researchers and guest faculty?",
        a: "The third-party pattern, applied academically: time-boxed and scoped to the project, expiring on its own without anyone remembering to revoke it.",
      },
    ],
    related: [RELATED.byod, RELATED.clientless, RELATED.thirdParty, RELATED.pricing],
  },

  /* ═══════════════════════ ENERGY & UTILITIES ═══════════════════════ */
  "/industries/energy-utilities": {
    eyebrow: "Energy & Utilities",
    h1: "Critical infrastructure gets no second chances on access.",
    sub: "Enterprise systems, plant-adjacent applications, and deep vendor networks: governed, recorded, and dark to the internet.",
    reg: ["CEA cyber security guidelines", "CERT-In directions", "ISO 27001"],
    problem: [
      "Power and utilities operators run the classic two-world estate. On one side, enterprise IT: ERP, asset management, GIS, metering data platforms. On the other, operations, with plant systems and SCADA-adjacent applications, across a workforce spread over generation sites, substations and field units.",
      "Add OEM and maintenance-vendor networks whose remote access is both operationally essential and historically the soft path. National critical-infrastructure frameworks now expect provable access governance, and the sector's device-approval and access-review workload at fleet scale is enormous.",
    ],
    honestScope:
      "InstaSafe governs user-to-application access, including access to plant-adjacent, historian and reporting applications. It is not an OT/ICS-protocol or network-segmentation product. The critical-infrastructure audience respects vendors who know their lane, so the lane is stated here rather than in a footnote.",
    lands: [
      {
        k: "Field & site workforce",
        Icon: MapPin,
        body: "Always-On managed fleets, posture at scale, and geo and time context matching shift and site reality.",
      },
      {
        k: "Vendor & OEM channels",
        Icon: Certificate,
        body: "Maintenance and OEM access issued per incident, time-boxed and recorded. The channel national advisories flag, governed.",
        link: RELATED.thirdParty,
      },
      {
        k: "Plant-adjacent apps",
        Icon: Gauge,
        body: "Historians, reporting and engineering tools kept dark to the internet, with on-call access at 3 a.m. arriving through policy rather than through an exception.",
      },
      {
        k: "Device governance",
        Icon: DeviceMobile,
        body: "Binding and approval at fleet scale, with auto-rules for standard builds keeping the review load sustainable.",
        link: RELATED.binding,
      },
      {
        k: "Evidence",
        Icon: Export,
        body: "202 event types into the sector SOC and SIEM, and 11 report types for framework audits.",
      },
    ],
    specs: [
      { key: "Vendor channel", value: "Per-incident, time-boxed, recorded OEM and maintenance access" },
      { key: "Plant-adjacent apps", value: "Historians, reporting and engineering tools dark to the internet" },
      { key: "Fleet governance", value: "Binding and approval with auto-rules for standard builds" },
      { key: "Evidence", value: "202 event types, 11 report types, 7 SIEM export formats" },
      { key: "Scope", value: "User-to-application access governance; composes with OT segmentation, does not replace it" },
    ],
    outcomes: {
      tag: "Energy outcomes",
      title: ["Evidence that never", "stops running."],
      accentFrom: 1,
      sub: "What changes when audit stops being a campaign.",
      artifact: "hdr-energy",
      side: "left",
      items: [
        {
          Icon: Certificate,
          title: "Vendor channel holds",
          body: "OEM and maintenance access meets critical-infrastructure scrutiny instead of being the exception nobody documented.",
        },
        {
          Icon: MapPin,
          title: "Uniform governance",
          body: "Generation sites, substations and field units run one access model rather than one per location.",
        },
        {
          Icon: Export,
          title: "Continuous evidence",
          body: "Audit evidence accumulates continuously rather than being assembled the month before a framework review.",
        },
      ],
    },
    proof: {
      eyebrow: "Why critical-infrastructure operators pick InstaSafe",
      headline: ["Governed access with an", "honest account of its lane."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "The vendor channel is per-incident and recorded.",
            body: "Maintenance and OEM access is issued for the incident, scoped to the application, and replayable afterwards. National advisories keep flagging that channel.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "We govern user-to-application access, and say so.",
            body: "That includes plant-adjacent, historian and reporting applications. It composes with OT and ICS segmentation rather than claiming to be it.",
            span: "md",
          },
        },
      ],
    },
    testimonial: "T1",
    /* SAME STORY as real estate. A site engineer has the developer's
       problem with different scenery — patchy coverage, a new network at
       every location, a login prompt at each one — so the door is the
       field crew, not the sales floor. */
    story: {
      href: "/case-studies/Zero-trust-for-real-estate/",
      sector: "Residential real estate development",
      headline: "A field crew keeps its session as the network changes.",
      sub:
        "Different scenery, the same day: people who are never at a desk, moving between locations on whatever connection is available. The connection is rebuilt in the background for users who were already authorised. Nobody is granted more in order to save them a step.",
      marks: [
        "Always-On reconnect",
        "Clientless where it fits",
        "Published applications",
      ],
    },
    faqs: [
      {
        q: "Where exactly is the OT boundary?",
        a: "InstaSafe is application-layer access governance, including for plant-adjacent, historian and reporting applications. It composes with OT network segmentation and makes no SCADA-security claim. Stating that plainly is more useful to you than a wider claim would be.",
      },
      {
        q: "Some of our sites have poor connectivity.",
        a: "Sessions are lightweight and the access decision is made at connection rather than requiring a constant heavy channel. Behaviour at specific latency and connectivity profiles is worth walking through against your actual sites.",
      },
      {
        q: "What are the deployment and residency options?",
        a: DEPLOYMENT_ANSWER,
      },
    ],
    related: [RELATED.manufacturing, RELATED.thirdParty, RELATED.binding, RELATED.government],
  },

  /* ═══════════════════════ LOGISTICS ═══════════════════════ */
  "/industries/logistics": {
    eyebrow: "Logistics & Supply Chain",
    h1: "One server let every warehouse in. It also answered the whole internet.",
    sub: "Warehouses, franchise sites and a Linux-heavy estate reach every enterprise application through one governed door, and the exposed host comes off the public network.",
    reg: ["DPDP Act", "CERT-In directions", "ISO 27001", "Customer-contract security clauses"],
    problem: [
      "Logistics is the sector with the least tolerance for a maintenance window. Sorting, dispatch, tracking and billing systems run against shipment volumes that never pause, across warehouses, hubs and franchise sites, many of which the company does not own, staff or issue hardware to.",
      "The access model underneath is usually the accumulation of whatever worked at each site: a Linux estate that most access products were never built for, one arrangement per application, and, in the case this page is written from, a single Linux server carrying the enterprise application on a public address. Everything that could find it could knock on it.",
    ],
    honestScope:
      "InstaSafe governs user-to-application access: people reaching WMS, TMS, ERP, tracking and billing applications from warehouses, hubs and partner sites. It is not a sortation, conveyor or material-handling control product, and it makes no claim over the automation network those systems run on.",
    lands: [
      {
        k: "The exposed host",
        Icon: EyeSlash,
        body: "The server that published the enterprise application stops answering unauthenticated inbound. A session opens only once the user, the device and the context have been checked; a port scan finds nothing to talk to.",
        link: RELATED.ztna,
      },
      {
        k: "Linux in the warehouse",
        Icon: Terminal,
        body: "Warehouse machines take the same access path as the head-office laptop, across 1,500+ OS and device combinations, instead of being an exception handled later.",
      },
      {
        k: "One catalogue, both estates",
        Icon: AppWindow,
        body: "Applications in the data centre and applications in the cloud are published and granted from the same console, so moving one between them re-points the access instead of rebuilding it.",
        link: RELATED.cloud,
      },
      {
        k: "Franchise & partner sites",
        Icon: Truck,
        body: "Sites on hardware you will never manage get scoped, posture-checked, time-boxed access to the applications their contract covers, and nothing adjacent to them.",
        link: RELATED.thirdParty,
      },
      {
        k: "Off-premise visibility",
        Icon: Export,
        body: "Remote and off-premise access is recorded per session: 202 event types into the SOC across 7 export formats, with 11 report types on top.",
      },
    ],
    specs: [
      { key: "Operating systems", value: "Windows, macOS, Linux and mobile on one access path, across 1,500+ OS and device combinations" },
      { key: "Exposed hosts", value: "Applications are published; the machine serving them answers no unauthenticated inbound" },
      { key: "Both estates", value: "Data-centre and cloud applications granted from a single console" },
      { key: "Partner sites", value: "Scoped and expiring access on hardware the company does not manage" },
      { key: "Session evidence", value: "202 event types, 7 SIEM export formats, 11 report types" },
    ],
    outcomes: {
      tag: "Logistics outcomes",
      title: ["The address stops", "being findable."],
      accentFrom: 1,
      sub: "What changes when applications are published instead of the machines that serve them.",
      artifact: "dark-city",
      side: "right",
      items: [
        {
          Icon: EyeSlash,
          title: "The scan returns nothing",
          body: "The host that used to carry the enterprise application on a public address cannot be enumerated, probed or brute-forced, because it no longer answers strangers.",
        },
        {
          Icon: Lock,
          title: "Reach without membership",
          body: "A user is granted the applications the role requires and cannot see the estate sitting behind them. Access to an app is no longer a position on a network.",
        },
        {
          Icon: MapPin,
          title: "New sites inherit policy",
          body: "A warehouse or franchise opened next quarter joins the model that exists rather than negotiating an arrangement of its own.",
        },
      ],
    },
    proof: {
      eyebrow: "Why logistics operators pick InstaSafe",
      headline: ["Every application through one door,", "on every operating system in the estate."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "Linux, Windows, macOS and mobile on the same path.",
            body: "1,500+ OS and device combinations, so the warehouse machine and the head-office laptop are governed by one policy instead of two products.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "The exposed host stops answering.",
            body: "Applications are published rather than the servers that carry them, so the address that used to be scanned all day returns nothing at all.",
            span: "md",
          },
        },
      ],
    },
    /* The logistics story, and the only one in the set whose argument
       is REACHABILITY rather than identity: a thing on the internet
       stopped being on the internet. */
    story: {
      href: "/case-studies/Zero-trust-for-logistics/",
      sector: "Air express, cargo and logistics",
      headline: "The exposed server stopped answering the internet.",
      sub:
        "A cargo operator’s warehouse and franchise sites reached their enterprise applications through a Linux host that anyone could find and probe. The host now opens only after the user, the device and the context check out, and every operating system in the estate takes the same path.",
      marks: [
        "Server concealed",
        "One catalogue",
        "Sessions recorded",
      ],
    },
    faqs: [
      {
        q: "Half our warehouse machines run Linux. Is that really supported?",
        a: "Yes, and it is the reason this deployment happened. Linux endpoints take the same access path as Windows and macOS, inside the same policy and the same log, rather than being handled by a separate arrangement that nobody audits.",
      },
      {
        q: "Our applications are split between our data centre and the cloud.",
        a: "Both are published from one console and granted to the same groups. A user sees a catalogue of what they are entitled to; whether an application is hosted in the data centre or in a public cloud is an implementation detail on your side, not a second product on theirs.",
      },
      {
        q: "What actually happens to the server we currently expose?",
        a: "It stops accepting unauthenticated inbound connections. Access arrives through the broker after identity, device and context are checked, so the machine keeps serving the application but is no longer a public address anyone can find.",
      },
      {
        q: "Franchise partners are not on our hardware and never will be.",
        a: "That is the third-party case rather than the employee one: scoped to the applications in their contract, posture-checked before a session opens, clientless where nothing can be installed, and expiring on the schedule the contract sets.",
      },
      {
        q: "Does this touch our sortation and conveyor systems?",
        a: "No. InstaSafe governs people reaching applications: WMS, TMS, ERP, tracking and billing. The material-handling control network is a different problem with different products, and we say so rather than widening the claim.",
      },
    ],
    related: [
      { title: "An exposed Linux server, taken off the internet", href: "/case-studies/Zero-trust-for-logistics/", kind: "case study", thumb: "/case-studies/logistics/hero.webp", desc: "One access model in front of every application across a warehouse and franchise network, on every operating system in it." },
      RELATED.ztna, RELATED.legacy, RELATED.cloud],
  },

  /* ═══════════════════════ REAL ESTATE ═══════════════════════ */
  "/industries/real-estate": {
    eyebrow: "Real Estate & Construction",
    h1: "Almost nobody in this business works at a desk.",
    sub: "SAP and the design package reached from whichever site the day happens to be on, with a session that survives the walk between buildings and contractors who lose it when the project ends.",
    reg: ["DPDP Act", "ISO 27001", "Design-IP and licence obligations", "Contractor-contract controls"],
    problem: [
      "A developer's two working applications, the ERP and the design package, sit at head office or in the data centre, and almost nobody who needs them is sitting next to either. Sales professionals move between site offices all day, site teams work out of temporary cabins, and contractors arrive with a project and leave with it.",
      "The old answer was a network the moving people could join, plus another login every time the connection dropped. That is two problems at once: friction the field team routes around, and a general-purpose tunnel handed to people whose relationship with the company is a purchase order.",
    ],
    lands: [
      {
        k: "Sessions that persist",
        Icon: Clock,
        body: "The connection re-establishes in the background as the device moves between site Wi-Fi and mobile data, so continuous access does not mean asking for a password at every hand-off.",
        link: RELATED.alwaysOn,
      },
      {
        k: "SAP from any site",
        Icon: HardDrives,
        body: "The thick-client ERP is governed at the IP layer rather than only in a browser, which is the difference between a real estate rollout and a demo.",
        link: RELATED.ztna,
      },
      {
        k: "The design package",
        Icon: Ruler,
        body: "The licensed workstation is published as an application and reached over a governed session, so a drawing does not have to be copied onto every laptop that needs a look at it.",
      },
      {
        k: "Contractors, by project",
        Icon: Handshake,
        body: "External teams get the one application their scope covers, for the length of the engagement. Project end is group removal, and group removal is access gone.",
        link: RELATED.thirdParty,
      },
      {
        k: "Authorised connections",
        Icon: IdentificationCard,
        body: "Only approved hardware in an acceptable state gets a session: 25 device check types across 144 named rules, applied before the tunnel exists.",
        link: RELATED.binding,
      },
    ],
    specs: [
      { key: "Session continuity", value: "The tunnel re-establishes as the device changes network; no re-prompt at each hand-off" },
      { key: "Thick-client ERP", value: "SAP and other thick clients governed at the IP layer, not just in the browser" },
      { key: "Design workstations", value: "The licensed workstation is published as an application; drawings stay where they are" },
      { key: "Contractor access", value: "Scoped to the project, expiring with it, on hardware you do not manage" },
      { key: "Device rules", value: "25 device check types across 144 named rules before a session opens" },
    ],
    outcomes: {
      tag: "Real estate outcomes",
      title: ["Two applications,", "reachable from anywhere."],
      accentFrom: 1,
      sub: "What a field workforce gets when access resolves to applications instead of to a network.",
      artifact: "browser-only-doorway",
      side: "left",
      items: [
        {
          Icon: Clock,
          title: "The login stops interrupting",
          body: "Sales staff and site teams stay connected across every change of network, so security stops being the thing the field works around.",
        },
        {
          Icon: EyeSlash,
          title: "The network stops being the grant",
          body: "Sessions resolve to named applications. There is no general-purpose tunnel behind them for a contractor's laptop to explore.",
        },
        {
          Icon: Key,
          title: "The drawing stays put",
          body: "Design data is reached where it lives, under a governed session, rather than being distributed to every device that needs a look.",
        },
      ],
    },
    proof: {
      eyebrow: "Why developers pick InstaSafe",
      headline: ["Access to two applications,", "not to the network they sit on."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "Always-on sessions across changing networks.",
            body: "The connection re-establishes in the background as a device moves between site Wi-Fi and mobile data, so continuity does not require leaving a network open.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Contractor access ends with the project.",
            body: "External teams get the application in scope, time-boxed to the engagement, with the record of what they reached attached to it.",
            span: "md",
          },
        },
      ],
    },
    /* The real-estate story, and the only one in the set where the win
       is FRICTION: the session survives the walk between buildings. */
    story: {
      href: "/case-studies/Zero-trust-for-real-estate/",
      sector: "Residential real estate development",
      headline: "Staff and contractors stayed connected between sites.",
      sub:
        "Sales teams and project contractors moving between plots were being asked to authenticate every time the connection dropped. The session re-establishes itself in the background now, and the design package stays on its licensed workstation instead of being installed on every laptop that needs a look at a drawing.",
      marks: [
        "Always-on session",
        "One click in",
        "Design app published",
      ],
    },
    faqs: [
      {
        q: "Our sales teams lose connectivity moving between sites.",
        a: "Always-On re-establishes the session in the background as the device changes network, so the interruption a field user notices is the lift dropping the signal, not an authentication prompt after it.",
      },
      {
        q: "Contractors need the design application, but not our network.",
        a: "They get the application, published as an application. Access is scoped to the project, posture-checked on hardware you do not manage, and removed with the group membership when the engagement closes.",
      },
      {
        q: "SAP is a thick client, not a web app.",
        a: "Enforcement is at the IP layer, so thick clients are handled the same way browser applications are, which is the specific thing that makes an ERP rollout on this model work at all.",
      },
      {
        q: "How does the design package get reached without installing it everywhere?",
        a: "The workstation that runs it is published, and the user reaches it through a governed session. How many people may use that software concurrently is a question for your licence agreement with its vendor. This changes where the software is reached from, not what you are licensed to run.",
      },
    ],
    related: [
      { title: "SAP and a design package, without logging in again", href: "/case-studies/Zero-trust-for-real-estate/", kind: "case study", thumb: "/case-studies/real-estate/hero.webp", desc: "A residential developer's sales staff and contractors stayed connected as they moved between sites, on authorised connections only." },
      RELATED.alwaysOn, RELATED.thirdParty, RELATED.hybrid],
  },

  /* ═══════════════════════ RETAIL ═══════════════════════ */
  "/industries/retail": {
    eyebrow: "Retail",
    h1: "The estate grows faster than the team that has to secure it.",
    sub: "Stores, warehouses and head office reach POS back ends, inventory and ERP through one access model: cloud and on-premise, one console, one log.",
    reg: ["PCI DSS where card data is in scope", "DPDP Act", "ISO 27001"],
    problem: [
      "A retail estate is a moving target by design. Storefronts open, distribution hubs are added, franchise partners come on, and seasonal staff arrive in volume and leave in volume. Meanwhile the systems they all depend on, the POS back end, the inventory platform and the ERP, stay in a mixture of a data centre nobody wants to move yet and a handful of SaaS products bought since.",
      "Historically each new site arrived with its own access arrangement, and each business application with its own exposure. The result is an estate where nobody can answer, from one place, which store reached which system last week, and where the applications that run the business are individually reachable from the internet.",
    ],
    honestScope:
      "InstaSafe governs user-to-application access: store, warehouse and corporate staff reaching POS back-office systems, inventory platforms and ERP. It is not a payment-terminal or card-data-environment product: where a CDE is in scope it governs the people and the workstations that reach it, and composes with PCI network segmentation rather than replacing it.",
    lands: [
      {
        k: "Store & back office",
        Icon: Storefront,
        body: "Store staff reach the POS back end, stock and price systems through the portal from the machine in the back room, with posture rules that suit hardware refreshed on a retail budget rather than an enterprise one.",
      },
      {
        k: "Warehouse & distribution",
        Icon: Warehouse,
        body: "Distribution teams are granted the warehouse and inventory systems and cannot enumerate the corporate applications sitting on the same estate.",
      },
      {
        k: "Cloud and on-premise",
        Icon: Cloud,
        body: "The SaaS bought last year and the platform installed a decade ago are published from one console under one policy, so the split stops being a second access product.",
        link: RELATED.cloud,
      },
      {
        k: "Franchise partners",
        Icon: Handshake,
        body: "Partner-operated stores get scoped, expiring access on hardware you do not own, without a network position anywhere near the corporate estate.",
        link: RELATED.thirdParty,
      },
      {
        k: "Seasonal churn",
        Icon: IdentificationCard,
        body: "Joiners and leavers are directory-driven, so a festive-season intake provisions and deprovisions on the calendar rather than on a follow-up email.",
      },
    ],
    specs: [
      { key: "One estate", value: "Store, warehouse and corporate applications granted from a single console" },
      { key: "Cloud and on-premise", value: "Both published under one policy; a migration re-points access instead of rebuilding it" },
      { key: "Store hardware", value: "25 device check types across 144 named rules, applied before a session opens" },
      { key: "Franchise access", value: "Scoped, posture-checked and expiring, on hardware the company does not own" },
      { key: "Visibility", value: "Per-site, per-user session records: 202 event types across 7 export formats" },
      { key: "Scope", value: "User-to-application access governance; composes with PCI segmentation of the card-data environment" },
    ],
    outcomes: {
      tag: "Retail outcomes",
      title: ["One model", "for the whole estate."],
      accentFrom: 1,
      sub: "What changes when every site draws from the same access layer instead of its own arrangement.",
      artifact: "cloud-access-layer",
      side: "right",
      items: [
        {
          Icon: Storefront,
          title: "A new store is a group",
          body: "Opening a site becomes membership in an existing policy rather than a fresh access arrangement negotiated with whoever set up the last one.",
        },
        {
          Icon: Cloud,
          title: "The cloud split stops mattering",
          body: "Applications in the data centre and applications bought as SaaS sit on the same layer, so moving one does not move the security model.",
        },
        {
          Icon: EyeSlash,
          title: "Business systems go dark",
          body: "Inventory, pricing and ERP stop being individually reachable from the internet, which removes the exposure a distributed estate finds hardest to inventory.",
        },
      ],
    },
    proof: {
      eyebrow: "Why retailers pick InstaSafe",
      headline: ["Every site on the same policy,", "including the ones you do not own."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "One layer under the cloud estate and the old one.",
            body: "SaaS applications and data-centre platforms are published from the same console, so a retail migration re-points access rather than rebuilding it.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Per-site, per-user session records.",
            body: "Which store reached which system, when and from what device: answered from the console instead of assembled from three tools after the fact.",
            span: "md",
          },
        },
      ],
    },
    testimonial: "T4",
    /* The ERP story, read from the STORE end. Its customer is a snacks
       manufacturer with its own retail chain, so the sector descriptor
       says both — a retail reader needs to see the chain in it. */
    story: {
      href: "/case-studies/Zero-trust-for-ERP-Access/",
      sector: "Snacks manufacturing and its own retail chain",
      headline: "Chain stores reached a cloud ERP, and the VPN was retired.",
      sub:
        "ERP modules had moved to a public cloud while two applications stayed in the data centre, and an OpenVPN sat between the stores and both. Cloud and on-premise are published from the same console now, so a workload that moves does not have its access rebuilt.",
      marks: [
        "One console",
        "Device binding",
        "Roles across domains",
      ],
    },
    faqs: [
      {
        q: "Does this sit in front of our payment terminals?",
        a: "No, and it should not. InstaSafe governs people reaching applications: the POS back office, inventory, pricing and ERP. Where a card-data environment is in scope it governs who reaches the systems around it, and works alongside the network segmentation your PCI scope already depends on.",
      },
      {
        q: "Our stores run on whatever hardware survived the last refresh.",
        a: "Device rules are yours to set: 25 check types across 144 named rules, so a store machine can be held to a realistic standard while a head-office laptop is held to a stricter one, without maintaining two products.",
      },
      {
        q: "We are mid-migration: some systems are SaaS, some are not.",
        a: "Both are published from the same console to the same groups. A user sees the applications they are entitled to; when a platform moves to the cloud the entitlement is re-pointed rather than rebuilt.",
      },
      {
        q: "Seasonal staff arrive in the hundreds and leave in weeks.",
        a: "Provisioning follows the directory, so an intake gets its access by group membership and loses it the same way. Nothing depends on someone remembering to close an account in January.",
      },
      {
        q: "Franchise partners run their own IT.",
        a: "They are treated as third parties, not as staff: scoped to the applications in the agreement, posture-checked before a session, clientless where nothing can be installed, and expiring when the agreement does.",
      },
    ],
    related: [
      { title: "Retail chain stores reaching a cloud ERP", href: "/case-studies/Zero-trust-for-ERP-Access/", kind: "case study", thumb: "/case-studies/erp-access/hero.webp", desc: "An OpenVPN retired: cloud-hosted ERP and two on-premise web applications granted to stores and consultants from one console." },
      RELATED.cloud, RELATED.remote, RELATED.thirdParty],
  },

  /* ═══════════════════════ SAAS ═══════════════════════ */
  "/industries/saas": {
    eyebrow: "SaaS & Digital Native",
    h1: "Your product is multi-tenant. Your access model is still a network.",
    sub: "Production, staging and the toolchain governed by identity and device instead of by who is inside the VPN, with no concentrator sitting in the path.",
    reg: ["ISO 27001", "SOC 2 expectations", "DPDP Act", "Customer-contract security clauses"],
    problem: [
      "SaaS companies are distributed on purpose: engineers in several places, support following the sun, partners and contractors in the toolchain, and workloads spread across more than one cloud because that is what shipping quickly produced. The one thing tying the estate together is usually a VPN, which is simultaneously the latency complaint in every retro and the widest blast radius in the architecture.",
      "Meanwhile the people who buy the product ask how production is reached and by whom, and expect an answer that is a control rather than a paragraph in a policy document. Staging environments carrying real data, an internal tool published “temporarily”, and a leaver whose SSH key is still in a config file are the three findings that keep coming back.",
    ],
    lands: [
      {
        k: "Production access",
        Icon: Terminal,
        body: "SSH, RDP, database and console sessions into production are issued per person against the directory, with the record of the session attached, instead of a shared key and a bastion everyone has the address of.",
        link: RELATED.devops,
      },
      {
        k: "Staging goes dark",
        Icon: EyeSlash,
        body: "Staging, admin panels and internal tools stop being findable from the internet, which retires the class of incident that starts with someone scanning a cloud IP range.",
        link: RELATED.ztna,
      },
      {
        k: "Every cloud, one policy",
        Icon: Cloud,
        body: "Workloads in more than one cloud, plus the SaaS the company itself runs on, sit under one contextual policy rather than one policy per provider console.",
        link: RELATED.cloud,
      },
      {
        k: "Partners & contractors",
        Icon: UsersThree,
        body: "External engineers and agencies get the specific tool in scope, time-boxed, without a network position that lets them look sideways.",
        link: RELATED.thirdParty,
      },
      {
        k: "No hop in the data path",
        Icon: Lightning,
        body: "The platform brokers the decision and stays out of the traffic: sessions run device to application, so the security layer is not the thing your latency graph blames.",
        link: RELATED.privacy,
      },
      {
        k: "Evidence for diligence",
        Icon: Export,
        body: "202 event types, 11 report types and 7 SIEM export formats, so the customer security questionnaire is answered from exports rather than from screenshots.",
        link: RELATED.compliance,
      },
    ],
    specs: [
      { key: "Production sessions", value: "SSH, RDP, database and console access issued per identity and recorded for replay" },
      { key: "Internal exposure", value: "Staging, admin panels and internal tools answer no unauthenticated inbound" },
      { key: "Multi-cloud", value: "One contextual policy across clouds and SaaS, not one per provider console" },
      { key: "Data path", value: "Split plane: the decision is brokered, the traffic goes device to application" },
      { key: "Offboarding", value: "Directory-driven: one removal ends every session the identity fed" },
      { key: "Diligence evidence", value: "202 event types, 11 report types, 7 SIEM export formats" },
    ],
    outcomes: {
      tag: "SaaS outcomes",
      title: ["Production access", "becomes a record."],
      accentFrom: 1,
      sub: "Three things that change the first week production stops being a network destination.",
      artifact: "privileged-session-record",
      side: "left",
      items: [
        {
          Icon: ClipboardText,
          title: "Every session has a name on it",
          body: "Production work is attributable to a person and a device, with a replayable record, instead of a shared credential and a best guess at who used it.",
        },
        {
          Icon: EyeSlash,
          title: "Nothing internal is findable",
          body: "Staging, admin panels and internal tools stop answering the internet, which removes the entry point most SaaS incidents actually start from.",
        },
        {
          Icon: Certificate,
          title: "Diligence closes from exports",
          body: "The access-control section of a customer's security review answers from reports the platform already produces, rather than from a fortnight of screenshotting.",
        },
      ],
    },
    proof: {
      eyebrow: "Why SaaS teams pick InstaSafe",
      headline: ["Production reached by identity,", "with nothing in the data path."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "The security layer leaves the traffic alone.",
            body: "The decision is brokered and the session runs device to application, so adding governance to production does not add a hop to every request.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Privileged sessions are recorded and exportable.",
            body: "Who reached production, from what device, and what happened inside the session: the three questions a customer's security review always asks.",
            span: "md",
          },
        },
      ],
    },
    testimonial: "T1",
    faqs: [
      {
        q: "We are not putting another hop in front of production.",
        a: "You are not. The platform makes the access decision and then stays out of the way: the session runs from the device to the application, so application traffic never transits our infrastructure and latency is a function of your own path.",
      },
      {
        q: "Our engineers live in the terminal, not in a browser portal.",
        a: "SSH, RDP and database sessions are first-class, opened from the tools engineers already use. Enforcement sits at the IP layer, so governing production does not mean asking a team to change how it works.",
      },
      {
        q: "We run in more than one cloud.",
        a: "One contextual policy covers all of them, plus the SaaS your own company runs on. The alternative, a policy per provider console, is exactly the drift that makes an access review take a fortnight.",
      },
      {
        q: "How does this help with a customer's security questionnaire?",
        a: "The access-control questions become exports: who can reach production, what the device standard is, how privileged sessions are recorded, and how quickly a leaver loses everything. 11 report types and 7 SIEM export formats carry it into whatever the reviewer wants to see.",
      },
      {
        q: "What happens to an engineer who leaves on a Friday?",
        a: "Directory removal ends every session that identity fed, including the SSH and database access that usually survives an offboarding checklist because it lives in a config file rather than in an identity system.",
      },
    ],
    related: [RELATED.devops, RELATED.cloud, RELATED.privileged, RELATED.privacy],
  },

  /* ═══════════════════════ B2B E-COMMERCE ═══════════════════════ */
  "/industries/b2b-ecommerce": {
    eyebrow: "B2B E-commerce",
    h1: "Your pricing is the product. The portal is where it leaks.",
    sub: "Buyer and vendor portals, the ERP behind them, and a field sales team on tablets: each scoped to exactly what they are entitled to see, with nothing reachable behind it.",
    reg: ["DPDP Act", "ISO 27001", "PCI DSS where card data is in scope", "Partner-contract security clauses"],
    problem: [
      "Most B2B buying now starts in a browser, and digital procurement long ago stopped being a metro phenomenon. The platform that used to be an order form is the company's main channel, and what flows through it is mostly wholesale pricing, contract terms, stock positions and the supplier map rather than card data. In this business a leak hands a competitor the means to undercut you by Tuesday.",
      "The access model behind the storefront is usually the one that existed before it mattered: distributors and suppliers admitted to the core network through a legacy VPN, field agents reaching ERP and inventory from tablets on whatever Wi-Fi the customer's office offers, and a staging environment somebody published during launch week and nobody took down.",
    ],
    lands: [
      {
        k: "Buyer & vendor portals",
        Icon: ShoppingCart,
        body: "A distributor's session resolves to their own orders and their own pricing. Scope is a property of the access policy, not a filter the application is trusted to apply correctly on every screen.",
        link: RELATED.thirdParty,
      },
      {
        k: "The ERP behind it",
        Icon: HardDrives,
        body: "The ERP and the staging environment stop answering unauthenticated inbound, so the systems holding the pricing table are not individually discoverable.",
        link: RELATED.ztna,
      },
      {
        k: "Field sales on tablets",
        Icon: DeviceMobile,
        body: "Posture is checked before a session exists: rooted, unpatched or unknown devices are refused, whichever network the agent happens to be on.",
        link: RELATED.posture,
      },
      {
        k: "Territory and role",
        Icon: SlidersHorizontal,
        body: "A salesperson gets their territory, a vendor gets their catalogue, an ops user gets the console, decided per request from identity, device, location and time.",
      },
      {
        k: "Onboarding a partner",
        Icon: Clock,
        body: "A new distributor is a group membership, a tile set and an expiry date, created from the console, instead of a VPN account and a firewall change that outlives the relationship.",
        link: RELATED.vpnAlt,
      },
    ],
    specs: [
      { key: "Partner scope", value: "Per-partner groups and tile sets; a session resolves to their own orders, not to a filtered view of everyone's" },
      { key: "Exposure", value: "ERP and staging environments answer no unauthenticated inbound" },
      { key: "Device rules", value: "25 device check types across 144 named rules; rooted, unpatched and unknown devices refused" },
      { key: "Authentication", value: "6 MFA methods, so a partner who will install nothing still carries a second factor" },
      { key: "Onboarding", value: "A group membership and an expiry date, issued and revoked from the console" },
      { key: "Legacy and modern", value: "A long-lived on-premise ERP and this year's SaaS under one policy" },
    ],
    outcomes: {
      tag: "B2B e-commerce outcomes",
      title: ["One record decides", "what each partner sees."],
      accentFrom: 1,
      sub: "What changes when entitlement lives in the access policy instead of inside the storefront.",
      artifact: "ztaa-identity",
      side: "right",
      items: [
        {
          Icon: IdentificationCard,
          title: "The record is the entitlement",
          body: "What a buyer, a vendor or a salesperson can reach follows from their directory record, so a new screen in the portal cannot accidentally widen it.",
        },
        {
          Icon: Lock,
          title: "Scraping loses its door",
          body: "Pricing and stock sit behind an authenticated, entitled session, so there is no anonymous surface for a competitor's crawler to work through.",
        },
        {
          Icon: Clock,
          title: "Ending a relationship ends the access",
          body: "Removing the record closes every session it fed (the distributor account, the tablet, the API path) in one action rather than in a checklist.",
        },
      ],
    },
    proof: {
      eyebrow: "Why B2B platforms pick InstaSafe",
      headline: ["Every partner sees their own orders,", "and nothing standing next to them."],
      claimOverrides: [
        {
          at: 1,
          claim: {
            arrow: "down",
            lead: "Entitlement is policy, not a filter in the page.",
            body: "Per-partner groups and tile sets decide what a session resolves to, so a mistake in the storefront cannot expose a competitor's pricing.",
            span: "md",
          },
        },
        {
          at: 4,
          claim: {
            arrow: "right",
            lead: "Partner access has an expiry date.",
            body: "A distributor is onboarded as a group membership with a scope and an end date, so relationships that finish do not leave a working account behind.",
            span: "md",
          },
        },
      ],
    },
    /* SAME STORY as manufacturing, and deliberately a different door:
       manufacturing meets it as a dealer-network problem, a B2B commerce
       reader meets it as the portal question — how you let somebody
       else's employee in without enrolling their laptop. */
    story: {
      href: "/case-studies/Zero-trust-for-SAP-Access/",
      sector: "Chemical fertilisers",
      headline: "Partner accounts, on hardware you will never manage.",
      sub:
        "Distribution partners signed in from their own machines to the one system they trade through, with no directory of the estate behind it to browse. Policy is written per partner and per device rather than per network, which is the only shape that works when the buyer is somebody else’s employee.",
      marks: [
        "Need to know",
        "Encrypted end to end",
        "One device at a time",
      ],
    },
    faqs: [
      {
        q: "Competitors scrape our wholesale pricing. Does this stop that?",
        a: "It removes the unauthenticated route to it. Pricing and stock are reached inside an entitled session tied to a named partner on a checked device, so there is no anonymous surface to crawl and any excess activity is attributable to an account you can close.",
      },
      {
        q: "Our distributors are on our VPN today.",
        a: "That is the exposure worth fixing first: a VPN account is a position on your network, and a distributor needs one application. Access here resolves to the portal or the ERP module in scope, with nothing adjacent reachable, and the migration can run alongside the VPN rather than as a cutover.",
      },
      {
        q: "Field agents use tablets on customer and public Wi-Fi.",
        a: "Device posture is evaluated before the session opens, and rooted, unpatched or unknown devices are refused. The session itself is encrypted end to end, so the network the agent is standing on stops being part of the trust decision.",
      },
      {
        q: "We run a very old ERP alongside modern cloud applications.",
        a: "Both are published from one console. The old application is not modified; the gate goes in front of it, which is how a system that will never support MFA natively ends up behind MFA anyway.",
      },
      {
        q: "How quickly can a new partner be given access?",
        a: "Onboarding is a group membership and a tile set issued from the console, with an expiry date attached. There is no hardware to ship and no firewall change to schedule. What that means for your calendar depends on your own approval process, which is worth walking through against a real partner.",
      },
    ],
    related: [RELATED.thirdParty, RELATED.ztna, RELATED.posture, RELATED.legacy],
  },
};

/* ============================================================
   THE FOUR CLEARED G2 QUOTES.

   Vol3's appendix assigns one of four cleared quotes (T1–T4) to each
   page. Two of the four are present in this repository verbatim and
   are reproduced here unchanged; two are not, and their pages render
   NO testimonial rather than an invented one.

     T1 · ISG / IS Audit  — components/sections/SocialProof.tsx ✓
     T2 · VP, cloud/ERP   — NOT FOUND. No quote in the repo or the
                            content masters matches a VP speaking to
                            cloud or ERP. Manufacturing and IT/ITES
                            therefore carry no testimonial.
     T3 · diverse workforce — NOT FOUND. Nothing in IzReviewWall or
                            the masters speaks to a diverse or mixed
                            workforce. BPO, Education and Insurance
                            therefore carry no testimonial.
     T4 · retail / cloud adaptability — components/home2/IzReviewWall.tsx ✓

   Do not fill T2 and T3 by picking the nearest-sounding review. The
   assignment is by cleared quote, and "close enough" is how an
   uncleared quote ships. Both gaps are logged in
   docs/industries-legal-followups.md.
   ============================================================ */

export type ClearedQuote = {
  quote: string;
  name: string;
  role: string;
};

export const CLEARED_QUOTES: Partial<Record<"T1" | "T2" | "T3" | "T4", ClearedQuote>> = {
  T1: {
    quote:
      "It behaves like a natural extension of our own network. No latency complaints, and we scaled it fast.",
    name: "Ranjith P.",
    role: "Chief Manager, ISG & IS Audit",
  },
  T4: {
    quote:
      "InstaSafe simply stands out in terms of its dynamicity and adaptability to expanding cloud environments. I would recommend InstaSafe for any company in the retail sector.",
    name: "Vaibhav S.",
    role: "Assistant Consultant",
  },
};
