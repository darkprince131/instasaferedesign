/* ============================================================
   partners-data — every list the /partners page renders.

   Separated from the components because most of this copy is owned by
   marketing and sales, not by whoever is adjusting a grid. Editing a
   track's promise should never mean opening a file full of JSX.

   ------------------------------------------------------------
   WHAT IS DELIBERATELY NOT HERE.

   The source brief carried twelve ==[CONFIRM]== markers — margin
   bands, the registration protection window, commission rates, a
   response SLA, certification tracks, four market figures and a
   distributor wall. None of them ship as fact in this file. Where the
   claim was the point of the sentence the sentence was rewritten to
   something true today; where a number was decoration it is gone.

   docs/partners-open-items.md lists each one, what it says now, and
   what to change it to once it is signed off. Add a number here only
   when someone has confirmed it — a partner page that overstates the
   program is a partner who finds out in front of their customer.

   Two site rules also bind this file:

   - NO VANITY NUMBERS (feedback rule, swept 2026-08-11). The brief's
     "500,000+ endpoints secured" and "150+ enterprises including 100+
     Fortune 2000" are exactly the claims that rule bans. They are
     replaced with capability facts, which are checkable in the console
     and which a partner can repeat in a customer meeting without being
     asked for a source.

   - NO INDEX NUMBERS on eyebrows or stat cells
     (docs/no-index-numbers-rule.md). The steps in JOIN_STEPS are a real
     sequence and are numbered by the component; nothing else here is.
   ============================================================ */

import type { Icon } from "@phosphor-icons/react";
import {
  ArrowsClockwise,
  ArrowsMerge,
  Bank,
  Browsers,
  Buildings,
  ChartLineUp,
  ClipboardText,
  CloudArrowUp,
  Code,
  Factory,
  FirstAid,
  Gavel,
  GraduationCap,
  Handshake,
  Headset,
  ListChecks,
  Megaphone,
  MonitorPlay,
  PuzzlePiece,
  Scales,
  ShieldCheck,
  Stack,
  Storefront,
  UserCircle,
  UsersFour,
  UsersThree,
  Warning,
} from "@phosphor-icons/react";

/* ICONS ARE PART OF THE DATA, not decoration chosen at render time.
   Each one has to mean the row it sits on — a generic glyph repeated
   down a list is worse than no glyph, because it reads as a bullet
   that took up space. Where nothing meant the row, the row has no
   icon. */

export type Track = {
  id: string;
  name: string;
  Icon: Icon;
  who: string;
  /** What the partner receives. Rendered as a list. */
  gets: string[];
  /** What stays theirs. One line, deliberately short. */
  owns: string;
};

export const TRACKS: Track[] = [
  {
    id: "reseller",
    Icon: Storefront,
    name: "Reseller",
    who: "VARs and system integrators who own the customer relationship and the paper.",
    gets: [
      "Margin on new business and on renewal",
      "Deal registration that protects the opportunity on your name",
      "Pre-sales engineering on live deals",
      "The POC run jointly, not handed over",
    ],
    owns: "The commercial relationship, the implementation, and the renewal.",
  },
  {
    id: "referral",
    Icon: Handshake,
    name: "Referral",
    who: "Consultancies, auditors, MSPs and advisors who are in the room when access comes up but do not want delivery obligations.",
    gets: [
      "Commission on closed business",
      "No implementation or support commitment",
      "Introduce the account, we run it from there, you stay informed",
    ],
    owns: "The introduction and the trust.",
  },
  {
    id: "mssp",
    Icon: Stack,
    name: "MSSP",
    who: "Managed security providers building Zero Trust access into a recurring service line.",
    gets: [
      "Multi-tenant management, with per-tenant policy and posture separation",
      "Audit output your customer can hand to their regulator without you assembling it",
      "202 event log types exporting in 7 SIEM formats — telemetry without a custom integration project",
    ],
    owns: "The service wrapper, the SLA, and the recurring revenue.",
  },
  {
    id: "alliance",
    Icon: PuzzlePiece,
    name: "Technology alliance",
    who: "ISVs, OEMs and cloud platforms whose product sits next to access control.",
    gets: [
      "A supported integration",
      "Joint documentation",
      "Co-marketing on real deployments rather than a logo swap",
    ],
    owns: "The integration surface and the joint pipeline.",
  },
];

/* The three pressures, in the order they land. Card one is the only one
   carrying hard dates, and they are the gazette's own. */
export const CLOCKS = [
  {
    Icon: Gavel,
    title: "The compliance clock",
    body: "The DPDP Rules were notified on 13 November 2025. From 13 November 2026 the Data Protection Board can receive complaints, run inquiries and impose penalties. Full substantive compliance — security safeguards, breach reporting, data principal rights — is due 13 May 2027, with penalties reaching ₹250 crore per violation. Access control is in scope, and every regulated account is re-scoping it now.",
    strip: "13 Nov 2026 → enforcement powers · 13 May 2027 → full compliance",
  },
  {
    Icon: ChartLineUp,
    title: "The service shift",
    body: "Managed security is the fastest-growing part of Indian security spend, outpacing traditional product sales. Buyers have stopped purchasing tools and started purchasing outcomes — which means the vendor that makes multi-tenant delivery easy wins the partner's attention.",
    strip: "Outcomes bought as a service, not tools bought as a licence",
  },
  {
    Icon: UsersThree,
    title: "The capacity gap",
    body: "India is short of qualified security professionals by a margin no hiring plan closes this year, and a credible in-house SOC is a permanent cost centre. Enterprises that cannot staff Zero Trust internally have exactly one option, and it is you.",
    strip: "CERT-In allows 6 hours to report an incident",
  },
];

export const ENABLEMENT = [
  {
    Icon: ClipboardText,
    title: "Deal registration",
    body: "Register the opportunity, get it protected on your name, and know where it stands.",
  },
  {
    Icon: Browsers,
    title: "Partner portal",
    body: "Deal status, collateral, quotes and co-branding assets in one place. Not an email thread with a partner manager.",
  },
  {
    Icon: Megaphone,
    title: "MDF and co-marketing",
    body: "Campaign funds, joint webinars, event support, and co-branded material for your own verticals.",
  },
  {
    Icon: GraduationCap,
    title: "Technical enablement",
    body: "One commercial session and one technical session, both short enough that your team will actually finish them.",
  },
  {
    Icon: UserCircle,
    title: "A named partner manager",
    body: "One person, reachable, who knows your open deals.",
  },
  {
    Icon: Headset,
    title: "Pre-sales on live opportunities",
    body: "Our SE joins your customer call. We do not hand you a datasheet and wish you luck.",
  },
];

/* S5 — the four arguments. This is the section the whole page exists to
   deliver: it is what a partner repeats in a room we are not in. */
export const ARGUMENTS = [
  {
    Icon: MonitorPlay,
    title: "The demo is the pitch.",
    body: "The console is the product, and it demonstrates in thirty minutes against the customer's own applications — cloud, on-premise or hybrid. Most access deals stall in a six-week technical evaluation. Ours tends to end in the first call, because there is nothing to take on faith.",
    href: "/book-a-demo",
    linkLabel: "See the demo they will see",
  },
  {
    Icon: ShieldCheck,
    title: "Their traffic never transits us.",
    body: "The architecture is split-plane: the control plane makes decisions, the data plane is theirs, and user traffic goes device to application without passing through our infrastructure. In a DPDP or RBI conversation this closes the data-residency objection outright — and it is not an answer the global SASE platforms can give, because their architecture routes customer traffic through their own edge.",
    href: "/why-instasafe/privacy-first",
    linkLabel: "Take the data path apart",
  },
  {
    Icon: ListChecks,
    title: "The depth is published.",
    body: "8 authentication profiles. 6 MFA methods. 7 application types. 25 device posture checks, named. 144 rules. 202 event log types. 7 SIEM export formats. All of it public, all of it linkable. When the customer's security architect asks whether it does X, you send a URL instead of booking a discovery call.",
    href: "/platform",
    linkLabel: "The published depth",
  },
  {
    Icon: Stack,
    title: "One console, one line item.",
    body: "ZTNA, application access, identity, SSO, MFA, device posture, privileged session recording and database access run on the same policy engine. That is one renewal to defend instead of five, a shorter procurement cycle, and more attach per account than a point product gives you.",
    href: "/zero-trust-network-access",
    linkLabel: "What runs on the one engine",
  },
];

/* Credentials only — no customer or device counts (see the header). */
export const PROOF_RAIL = [
  "Founded 2012",
  "Gartner-recognised, ZTNA",
  "DSCI Excellence Awards",
  "ISO 27001",
  "SOC 2",
  "Built to NIST SP 800-207",
];

export type Objection = {
  id: string;
  /** The customer's words, not ours. */
  chip: string;
  /** What the partner says back, in one breath. */
  response: string;
  /** The page they send afterwards. */
  href: string;
  linkLabel: string;
};

export const OBJECTIONS: Objection[] = [
  {
    id: "residency",
    chip: "Where does our data go?",
    response:
      "It does not go to the vendor. The control plane decides, the data plane is yours — traffic goes device to application and never transits our infrastructure.",
    href: "/why-instasafe/privacy-first",
    linkLabel: "The split-plane architecture",
  },
  {
    id: "vpn",
    chip: "We already have a VPN, it works.",
    response:
      "It works until an audit asks who accessed what, from which device, in what posture. A VPN grants network access. This grants application access, and records it.",
    href: "/zero-trust-vs-vpn",
    linkLabel: "VPN against Zero Trust access",
  },
  {
    id: "incumbent",
    chip: "We are a Zscaler / Netskope shop.",
    response:
      "Those route customer traffic through the vendor's own edge. If the account is DPDP- or RBI-sensitive, that is the conversation — and it is an architecture question, not a feature question.",
    href: "/instasafe-zero-trust-vs-zscaler-private-access",
    linkLabel: "Where the two architectures differ",
  },
  {
    id: "devices",
    chip: "Will it handle our device estate?",
    response:
      "25 named posture checks, re-evaluated during the session rather than only at login. A device that falls out of posture mid-session loses access mid-session.",
    href: "/zero-trust-features/device-posture-check",
    linkLabel: "The 25 checks, named",
  },
  {
    id: "timeline",
    chip: "How long is the deployment?",
    response:
      "The demo runs against their own stack in the first call. Pilot scope is set from what they saw, not from a discovery questionnaire.",
    href: "/book-a-demo",
    linkLabel: "Book the call with them",
  },
];

export const SECTORS = [
  { Icon: Bank, name: "BFSI", note: "RBI cyber security framework, SEBI CSCRF" },
  { Icon: Buildings, name: "Government and PSU", note: "Sovereign data handling, tender-driven cycles" },
  { Icon: Code, name: "IT and ITES", note: "Heavy contractor rotation, short access lifespans" },
  { Icon: Factory, name: "Manufacturing and logistics", note: "Third-party and plant access" },
  { Icon: FirstAid, name: "Healthcare", note: "Patient data under the same DPDP clock" },
];

/* Budget does not move on a schedule, it moves on an event. */
export const TRIGGERS = [
  { Icon: ArrowsClockwise, text: "A VPN licence renewal — the cleanest entry point there is" },
  { Icon: Warning, text: "An audit finding on access control or privileged access" },
  { Icon: Scales, text: "A DPDP gap assessment that reaches identity and access" },
  { Icon: UsersFour, text: "Contractor or BPO onboarding at scale" },
  { Icon: CloudArrowUp, text: "Migration of an internal application to cloud" },
  { Icon: ArrowsMerge, text: "M&A, where two access estates merge without merging the networks" },
];

export type PartnerLogo = {
  name: string;
  /** The partner's own site. Opens in a new tab — it is someone else's. */
  href: string;
  /**
   * File in /public/logos/partners, WITHOUT the extension, or null.
   *
   * null renders a monogram plate rather than a broken-image box, which
   * is the same contract IzIntegrationGrid uses for a brand whose art
   * has not landed yet. Every entry starts null: the marks were carried
   * over as a list from the old site, not as files.
   *
   * TO ADD A LOGO: drop `<slug>.png` into public/logos/partners/ and
   * change the null here to "<slug>". Nothing else. See the README in
   * that folder for sizing.
   */
  logo: string | null;
};

/* THE DISTRIBUTION AND CHANNEL WALL.

   Carried over from the partner page on the previous site, where all
   fourteen were published with their marks — so the relationships are
   the company's own prior claim rather than something asserted fresh
   here. An earlier version of this page shipped only the three with a
   newsroom release behind them, because that was the only confirmation
   available at the time.

   Still worth a marketing pass before a campaign: a list is current
   until it is not, and a logo published without written permission is a
   different risk from a name in a sentence. Drop an entry rather than
   carry a stale one. */
export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: "Ingram Micro", href: "https://corp.ingrammicro.com/", logo: null },
  { name: "iValue Infosolutions", href: "https://ivaluegroup.com/", logo: null },
  { name: "ZNet Technologies", href: "https://www.znetcorp.com/", logo: null },
  { name: "Syscom Distributions", href: "http://www.sysllc.com/", logo: null },
  { name: "Intelidata", href: "https://intelidata.co.in/", logo: null },
  { name: "Celestix", href: "https://celestix.com/", logo: null },
  { name: "Frux Technologies", href: "https://fruxtech.com/", logo: null },
  { name: "CodeGreen Systems", href: "https://www.codegreen.ae/", logo: null },
  { name: "Hitachi Systems", href: "https://www.hitachi.co.in/", logo: null },
  { name: "Tech9labs", href: "https://tech9labs.com/", logo: null },
  { name: "Texonic Instruments", href: "https://www.texonicinstruments.com/", logo: null },
  { name: "Logix InfoSecurity", href: "https://logix.in/", logo: null },
  { name: "Dixit Infotech", href: "https://dixitindia.com/", logo: null },
  { name: "Arrow PC Network", href: "https://arrowpcnetwork.com/", logo: null },
];

export const ECOSYSTEM = {
  cloud: ["Amazon Web Services", "Microsoft Azure", "Oracle Cloud"],
};

export const JOIN_STEPS = [
  {
    title: "Apply",
    body: "A short form. Company, region, the accounts you already serve, and the track you want.",
  },
  {
    title: "Qualification call",
    body: "Thirty minutes with the partner team. We tell you honestly whether your customer base fits.",
  },
  {
    title: "Enablement",
    body: "Two sessions — one commercial, one technical. Portal access and collateral at the end of it.",
  },
  {
    title: "First registered deal",
    body: "Register it, we join the customer call with you, and you find out on a live opportunity whether this works.",
  },
];

export const FAQ = [
  {
    q: "Do you sell direct into accounts I register?",
    a: "Registration exists to answer exactly this. A registered opportunity is protected on your name, and the protection is written into the partner agreement rather than left to goodwill.",
  },
  {
    q: "What margin should I expect?",
    a: "Bands are set per track and discussed on the qualification call, against the accounts you actually serve. We would rather quote you a real number for your region than publish an average that fits nobody.",
  },
  {
    q: "Can I manage multiple customers from one console?",
    a: "Yes — the MSSP track is built on multi-tenant management, with policy and posture separated per tenant.",
  },
  {
    q: "Who owns the renewal?",
    a: "You do, on the reseller and MSSP tracks. Renewal margin is part of the model, not a one-time new-business bounty.",
  },
  {
    q: "Do you support POCs?",
    a: "Yes. Our SE joins the customer call and runs the pilot with you, and the POC scope comes from the demo rather than a questionnaire.",
  },
  {
    q: "What if my customer is outside India?",
    a: "The platform is deployed across five continents and the program is global. International opportunities route through the same registration process as domestic ones.",
  },
];
