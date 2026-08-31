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
  /** The partner own site. Opens in a new tab — it is someone else’s. */
  href: string;
  /**
   * File stem in /public/logos/partners, or null.
   *
   * Every mark ships as `<slug>.webp` (160px tall) with a `<slug>-80.webp`
   * sibling; the tile serves both through a width-descriptor srcSet, so a
   * 1x screen never downloads the retina file. null renders the name set
   * as type instead — see `ptr-logoword` — which is a real state, not a
   * broken one: a wordmark set in the page own face still reads as a mark.
   */
  logo: string | null;
  /** Intrinsic px of the 2x file. Drives the srcSet. */
  w: number;
  h: number;
  /**
   * THE INK BOX, MEASURED OFF THE FILE — not the file’s own dimensions.
   *
   * THREE OF THESE FILES ARE NOT TRIMMED TO THEIR INK. Ingram Micro is a
   * 156x160 canvas holding a 150x30 wordmark: 81% of it is empty. Take
   * the file’s aspect at face value and Ingram is sized as a square, so
   * its wordmark comes out a fifth of the height of everything else —
   * which is exactly how it first rendered. Intelidata (173x41 ink in a
   * 207x160 canvas) and, less severely, Arrow PC are the same story.
   *
   * So the numbers below describe the INK, and the tile crops the rest:
   *
   *   rc  — aspect of the smallest file-centred box containing all ink.
   *   ach — that box’s height as a fraction of the file’s height. The
   *         tile scales the image by 1/ach and clips the overflow, so
   *         the ink lands at exactly `mh` however much air it shipped
   *         with. Centred, because every one of these marks is centred
   *         in its canvas and a centred crop can then never bite ink.
   *
   * Real ink aspects run 1.06 (Celestix, a roundel) to 6.07 (Hitachi) —
   * a six-to-one spread on one wall.
   */
  rc: number;
  ach: number;
  /**
   * DISPLAYED INK HEIGHT IN PX — the whole point of this table.
   *
   * Give every mark the same box and Hitachi is a hairline while
   * Celestix is a billboard; cap the height instead and the failure
   * inverts. Both have shipped here before (the DSCI badge, the
   * OpenLDAP mark, the timeline beat marks).
   *
   * So size by CONSTANT OPTICAL AREA, softened, then tuned for ink:
   *
   *   mh = 41 · rc^-0.32 · (0.33 / density)^0.25
   *
   * The -0.32 exponent rather than the pure-area -0.5 is deliberate:
   * pure area puts Hitachi at 17px, below reading size for its
   * letterforms, so the law is bent about a third of the way back
   * toward constant height. `density` is the share of the ink box that
   * is actually dark pixels, measured off each file; it is what stops a
   * thin mark like Dixit (19% ink) reading lighter than a heavy one
   * like CodeGreen (49%) at the same nominal area. Values were then
   * nudged by eye, within a few px, so the marks in one span bucket
   * carry similar air.
   *
   * Result: heights span 21–38px — 1.8:1 against a 6:1 aspect spread.
   */
  mh: number;
  /**
   * Columns spanned, out of the wall’s 24 (desktop) or 12 (tablet).
   *
   * Bucketed off the mark’s displayed WIDTH (mh × rc): under 60px takes
   * 2, under 100px takes 3, the rest take 4. That leaves 23–36px of air
   * either side of every mark on the wall, whatever its shape.
   *
   * THE ORDER BELOW IS LOAD-BEARING. The spans are arranged so that
   * consecutive runs sum to exactly 12, and consecutive PAIRS of those
   * runs sum to exactly 24, which is what lets both grids pack with no
   * hole and no stretched final row:
   *
   *   12 cols → [4 4 4] [4 3 3 2] [4 4 4] [3 3 3 3]
   *   24 cols → [4 4 4 4 3 3 2]   [4 4 4 3 3 3 3]
   *
   * Add or drop a partner and that arithmetic breaks: a hole opens at
   * the end of a row and the rule stops short of it. Re-partition the
   * spans before shipping the change — it is a two-minute job, and the
   * alternative is a wall with a bite out of it.
   */
  span: 2 | 3 | 4;
};

/* THE DISTRIBUTION AND CHANNEL WALL.

   Carried over from the partner page on the previous site, where all
   fourteen were published with their marks — so the relationships are
   the company’s own prior claim rather than something asserted fresh
   here. An earlier version of this page shipped only the three with a
   newsroom release behind them, because that was the only confirmation
   available at the time.

   TWO OF THE MARKS ARE DERIVED. iValue and CodeGreen were supplied as
   pure white artwork on transparent — median luminance 254 and 255,
   not one pixel darker than mid grey — which is dark-background art and
   invisible on this page. Their alpha channels were filled with ink,
   which reproduces the letterforms exactly for solid-colour artwork but
   is still a reconstruction. Ask both partners for their light-ground
   files and swap them in.

   THREE MORE — Ingram Micro, Dixit and Intelidata — ship an opaque
   near-white rectangle rather than transparency. The wall handles that
   in CSS instead of by re-cutting anyone’s file: see the blend modes in
   partners.css.

   Still worth a marketing pass before a campaign: a list is current
   until it is not, and a logo published without written permission is a
   different risk from a name in a sentence. Drop an entry rather than
   carry a stale one. */
export const PARTNER_LOGOS: PartnerLogo[] = [
  { name: "Ingram Micro", href: "https://corp.ingrammicro.com/", logo: "ingram-micro", w: 156, h: 160, rc: 5, ach: 0.188, mh: 23, span: 4 },
  { name: "Hitachi Systems", href: "https://www.hitachi.co.in/", logo: "hitachi", w: 920, h: 160, rc: 6.067, ach: 0.938, mh: 21.5, span: 4 },
  { name: "iValue Infosolutions", href: "https://ivaluegroup.com/", logo: "ivalue", w: 724, h: 160, rc: 4.711, ach: 0.95, mh: 26, span: 4 },
  { name: "ZNet Technologies", href: "https://www.znetcorp.com/", logo: "znet", w: 674, h: 160, rc: 4.521, ach: 0.912, mh: 26.5, span: 4 },
  { name: "Frux Technologies", href: "https://fruxtech.com/", logo: "frux", w: 323, h: 160, rc: 2.032, ach: 0.975, mh: 35, span: 3 },
  { name: "Dixit Infotech", href: "https://dixitindia.com/", logo: "dixit", w: 329, h: 160, rc: 2.071, ach: 0.975, mh: 37, span: 3 },
  { name: "Celestix", href: "https://celestix.com/", logo: "celestix", w: 163, h: 160, rc: 1.058, ach: 0.963, mh: 38, span: 2 },
  { name: "Tech9labs", href: "https://tech9labs.com/", logo: "tech9labs", w: 862, h: 160, rc: 5.287, ach: 1, mh: 24, span: 4 },
  { name: "Intelidata", href: "https://intelidata.co.in/", logo: "intelidata", w: 207, h: 160, rc: 4.119, ach: 0.263, mh: 28, span: 4 },
  { name: "Arrow PC Network", href: "https://arrowpcnetwork.com/", logo: "arrow-pc", w: 578, h: 160, rc: 3.863, ach: 0.912, mh: 29, span: 4 },
  { name: "Syscom Distributions", href: "http://www.sysllc.com/", logo: "syscom", w: 560, h: 160, rc: 3.5, ach: 1, mh: 26, span: 3 },
  { name: "Logix InfoSecurity", href: "https://logix.in/", logo: "logix", w: 604, h: 160, rc: 3.688, ach: 1, mh: 24.5, span: 3 },
  { name: "CodeGreen Systems", href: "https://www.codegreen.ae/", logo: "codegreen", w: 630, h: 160, rc: 4.31, ach: 0.887, mh: 21, span: 3 },
  /* No mark on disk. Set as type at the optical weight of the marks
     beside it, so the tile is a wordmark rather than a gap. */
  { name: "Texonic Instruments", href: "https://www.texonicinstruments.com/", logo: null, w: 0, h: 0, rc: 0, ach: 1, mh: 34, span: 3 },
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
