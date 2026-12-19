import {
  Atom,
  AppWindow,
  Archive,
  ArrowsLeftRight,
  Article,
  Bank,
  Blueprint,
  BookOpen,
  BookOpenText,
  Briefcase,
  Browser,
  BuildingOffice,
  Buildings,
  CalendarDots,
  ClipboardText,
  CloudCheck,
  Code,
  Compass,
  CreditCard,
  Cursor,
  Database,
  DeviceMobile,
  UsbIcon,
  Devices,
  Envelope,
  Factory,
  Files,
  Fingerprint,
  FirstAid,
  GitMerge,
  GraduationCap,
  Handshake,
  HardDrives,
  Headset,
  HouseLine,
  IdentificationCard,
  Key,
  Laptop,
  Lifebuoy,
  Lightning,
  LinkedinLogo,
  Lock,
  MapTrifold,
  Monitor,
  Newspaper,
  Phone,
  PlugsConnected,
  Scales,
  SealCheck,
  ShieldCheck,
  ShoppingCart,
  SignIn,
  SlidersHorizontal,
  Stack,
  Storefront,
  Terminal,
  Trophy,
  Truck,
  type Icon,
  Umbrella,
  UsersThree,
  Vault,
  YoutubeLogo,
} from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { I365Scene, ZtaScene } from "./iz-login-scenes";

/* ============================================================
   Mega-menu content — the single source of truth for what the
   nav says and where it points.

   ▸ TWO KINDS OF NAV ITEM ◂ A pane with `cols` is a mega-menu: the
   label navigates to the hub page and the caret beside it opens the
   panel. A pane WITHOUT `cols` is a plain link and renders no caret
   at all — that is Why InstaSafe, which goes straight to its hub
   page. Do not give one an empty `cols: []`; the absence of the key
   is what suppresses the caret.

   ▸ URLS ARE SEO-LOCKED ◂ every href here is an existing, indexed
   instasafe.com URL (or a route already in the page registry).
   Do not "tidy" a path into the newer IA — /vpn-alternative and
   /solutions/vpn-alternative both resolve, but only the first one
   carries the ranking. Two paths are 308-redirected in
   next.config.ts (/platform/ztna, /platform/sso) and must never
   be linked from here; use the canonical destination instead.

   ▸ NOTHING OFF THE SITEMAP GATE ◂ every href below is a path
   `lib/indexable.ts` would advertise — either already indexed or
   SHIPPED. The nav and footer are the strongest internal links the
   site has; pointing them at the placeholder scaffolds would funnel
   every crawl into pages with nothing on them and land a buyer on a
   stub. Scaffolds stay reachable at their URLs and get a nav slot
   the day they are promoted to SHIPPED.
   `lib/scripts/audit-links.mjs` fails the build if this drifts.

   The nav is deliberately narrower than the site. Everything it does
   not carry — the comparison pages, the solution catalogue, pricing,
   careers, contact — is in components/home2/iz-footer-data.ts, which
   both footers render. Pricing is in the footer, not here.
   ============================================================ */

export type MenuKey = "platform" | "solutions" | "why" | "resources";

export type Cell = {
  t: string;
  d?: string;
  href: string;
  Icon: Icon;
  tag?: string;
  ext?: boolean;
};

export type Col =
  | { kind: "cells"; head: string; items: Cell[] }
  | { kind: "rail"; head: string; items: Cell[] }
  | {
      kind: "stats";
      head: string;
      stats: { n: string; l: string }[];
      note: string;
      cta: { label: string; href: string };
    }
  | {
      kind: "feature";
      head: string;
      href: string;
      title: string;
      desc: string;
      cta: string;
      art: ReactNode;
      /** render the live "latest from the blog" list under the card
          (IzNav fetches /api/nav-latest when the pane opens) */
      latest?: boolean;
    };

/** an off-site profile in a pane's strip — icon + name, new tab */
export type SocialLink = { label: string; href: string; Icon: Icon };

export type Pane = {
  key: MenuKey;
  label: string;
  /** Every top-level item is a real page as well as a menu. The label
      navigates there; the caret beside it opens the panel. A trigger
      that only opens a dropdown strands the hub page it is named
      after — all four below are built, indexed pages. */
  href: string;
  /** Omitted entirely for a plain link. See the note at the top. */
  cols?: Col[];
  strip?: { note: string; links: { label: string; href: string }[]; social?: SocialLink[] };
};

/* ---------- where InstaSafe is, off this site ----------
   Both verified 2026-09-06 (200 from the handle and the company page).
   Same objects feed the Resources strip and the mobile sheet. */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "YouTube", href: "https://www.youtube.com/@InstaSafeZT", Icon: YoutubeLogo },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/instasafe/", Icon: LinkedinLogo },
];

/* ---------- login portals ----------
   The "Log in" dropdown beside Book a demo. Two products, two consoles,
   two END-CUSTOMER destinations — so the cards are deliberately loud
   about which is which: ZTA is orange (the site accent), i365 is purple
   (the other half of the brand mark). Each card carries its own
   isometric scene so the pair reads as different at a glance, before
   anyone reads a word.

   ▸ THE ART IS GENERATED ◂ Both scenes come out of the user's
   gen_portal_scenes.py — a true dimetric projection, every surface a
   --il-* custom property — and components/home2/iz-login-scenes.tsx is
   a mechanical JSX transcription of its output. They are not hand-drawn
   and must not be hand-edited: to change one, change the generator and
   re-convert, or the next export silently reverts the tweak. */

export type LoginPortal = {
  key: string;
  name: string;
  desc: string;
  href: string;
  accent: "orange" | "purple";
  art: ReactNode;
};

export const LOGIN_PORTALS: LoginPortal[] = [
  {
    key: "zta",
    name: "ZTA",
    desc: "Zero Trust Access portal",
    href: "https://app.instasafe.io/",
    accent: "orange",
    art: <ZtaScene />,
  },
  {
    key: "i365",
    name: "i365",
    desc: "InstaSafe 365 portal",
    href: "https://core.instasafe.com/",
    accent: "purple",
    art: <I365Scene />,
  },
];

/* ---------- panes ---------- */

export const PANES: Pane[] = [
  {
    key: "platform",
    label: "Platform",
    href: "/platform/",
    cols: [
      {
        kind: "cells",
        head: "Identity & device",
        items: [
          { t: "Multi-Factor Authentication", d: "6 MFA methods including push, TOTP and biometric", href: "/multifactor-authentication/", Icon: Fingerprint },
          { t: "Single Sign-On", d: "One login across every app you run", href: "/zero-trust-features/single-sign-on/", Icon: SignIn },
          { t: "Device Binding", d: "Every account tied to hardware you have approved", href: "/zero-trust-features/device-binding/", Icon: DeviceMobile },
          { t: "Device Posture Check", d: "25 posture checks across 1,500+ OS and device combinations", href: "/zero-trust-features/device-posture-check/", Icon: Devices },
          { t: "Always-On Connectivity", d: "Tunnel up at boot, off the device certificate", href: "/zero-trust-features/always-on/", Icon: PlugsConnected },
          /* Beside Always-On and Device Binding on purpose: the three are
             the infrastructure cluster — what the agent does to the
             machine itself, before anyone signs in. */
          { t: "Domain Joining", d: "Remote machines join AD with the controller never exposed", href: "/domain-joining/", Icon: HardDrives },
          { t: "Identity & Access Management", d: "Directories, protocols and lifecycle in one console", href: "/platform/iam/", Icon: IdentificationCard },
        ],
      },
      {
        kind: "cells",
        head: "Zero Trust access",
        items: [
          { t: "Zero Trust Network Access", d: "Users reach the app, never the network behind it", href: "/zero-trust-network-access/", Icon: Lock },
          /* DIRECTLY UNDER ZTNA, not in Resources where it started. The
             threat is to recorded traffic, and the tunnel is what carries
             it, so a reader weighing our access layer is the reader who
             needs this. Keeping it under "Learn" filed a buying question
             as background reading. */
          { t: "Harvest Now, Decrypt Later", d: "Traffic recorded today, opened once a quantum computer exists", href: "/harvest-now-decrypt-later-protection/", Icon: Atom },
          { t: "Zero Trust Application Access", d: "Web, SSH, RDP and thick clients under one policy", href: "/zero-trust-application-access/", Icon: AppWindow },
          { t: "Secure Enterprise Browser", d: "Chromium with the controls at the tab: DLP on any device", href: "/secure-enterprise-browser/", Icon: Browser },
          { t: "Endpoint Controls", d: "What the session allows after access is granted", href: "/platform/endpoint-controls/", Icon: ClipboardText },
          { t: "Contextual Access", d: "IP, location, time, device and role on every request", href: "/platform/contextual-access/", Icon: SlidersHorizontal },
          /* Conditional access sits directly under contextual access because
             the pair is the question readers arrive with: contextual weighs
             signals, conditional is a yes/no on device state. Side by side,
             the distinction is legible; apart, they read as synonyms. */
          { t: "Conditional Access", d: "A yes or no on device state, before the application opens", href: "/conditional-access/", Icon: SlidersHorizontal },
          /* directly under Contextual Access on purpose: that entry supplies
             the conditions, this one is what weighs them and answers. */
          { t: "The Trust Engine", d: "Where the conditions are weighed and the answer comes back", href: "/platform/trust-engine/", Icon: Scales },
          { t: "Platform Overview", d: "How the whole console fits together", href: "/platform/", Icon: Compass },
        ],
      },
      {
        kind: "stats",
        head: "By the numbers",
        stats: [
          { n: "25", l: "Device check types" },
          { n: "144", l: "Named policy rules" },
          { n: "202", l: "Event log types" },
          { n: "1,500+", l: "OS / device combos" },
        ],
        note: "Every control is enumerable. Auditors ask for the list, and we publish it.",
        cta: { label: "Platform overview →", href: "/platform/" },
      },
    ],
    strip: {
      note: "InstaSafe ZTNA · one platform",
      links: [
        { label: "Integrations →", href: "/integrations/" },
        { label: "Partner program →", href: "/partners/" },
      ],
    },
  },

  /* ---------- Solutions ----------
     SOLUTIONS IS THE FOURTEEN SITUATIONS, grouped by the question the
     buyer walked in with — what they are replacing, who they are
     letting in, what they are guarding — because a solution page is
     chosen by predicament, not by product. Three columns of cells,
     5 / 5 / 4, the shortest last where the pane grid narrows.

     INDUSTRIES MOVED INTO THE RAIL, not out of the menu. They are buyer
     paths, so they belong under Solutions rather than in Resources
     among whitepapers; and a fifth top-level item does not fit — the
     link row already ends past 600px at a 1024 viewport with search,
     login and the demo button on the right. A compact rail of eleven
     short names keeps them one click away without eleven descriptions
     competing with fourteen. The rail is the tallest column here, so
     its rows are set tighter than the industry rail elsewhere
     (see .izmm-pane[data-pane="solutions"] in iznav.css).

     ONE ICON PER CELL, distinct inside the pane. DeviceMobile also
     serves Device Binding under Platform — reuse across two panes is
     survivable, two identical marks in one open panel is not.
     Every href below is in the sitemap gate (SHIPPED, 2026-09-03). */
  {
    key: "solutions",
    label: "Solutions",
    href: "/solutions/",
    cols: [
      {
        kind: "cells",
        head: "Replace & modernise",
        items: [
          { t: "VPN Alternative", d: "Per-app access, no network membership", href: "/solutions/vpn-alternative/", Icon: ArrowsLeftRight },
          { t: "VDI Alternative", d: "The app, without hosting a desktop farm", href: "/solutions/vdi-alternative/", Icon: Monitor },
          { t: "Legacy Application Access", d: "Governed in front, untouched behind", href: "/solutions/legacy-apps/", Icon: Archive },
          { t: "Secure Cloud & Multi-Cloud Access", d: "SaaS and cloud-private apps, one login", href: "/solutions/secure-cloud-access/", Icon: CloudCheck },
          { t: "Secure VoIP Access", d: "Softphones routed direct, quality intact", href: "/solutions/secure-voip/", Icon: Phone },
        ],
      },
      {
        kind: "cells",
        head: "People & places",
        items: [
          { t: "Secure Remote Access", d: "One portal, every tool, anywhere", href: "/solutions/secure-remote-access/", Icon: Laptop },
          { t: "Hybrid & Work-From-Home", d: "The same door at the office and at home", href: "/solutions/hybrid-work/", Icon: HouseLine },
          { t: "BYOD Security", d: "Personal devices contained, no MDM", href: "/solutions/byod/", Icon: DeviceMobile },
          { t: "Third-Party & Vendor Access", d: "Exactly the systems in scope, time-boxed", href: "/solutions/third-party-access/", Icon: UsersThree },
          { t: "USB Boot Client", d: "A clean workspace on a laptop you do not manage", href: "/solutions/usb-boot-client/", Icon: UsbIcon },
          { t: "M&A Access Integration", d: "Day-one access, networks kept separate", href: "/solutions/mergers-acquisitions/", Icon: GitMerge },
        ],
      },
      {
        kind: "cells",
        head: "Privileged & regulated",
        items: [
          { t: "Privileged Access", d: "Harder gates, narrow windows, recorded", href: "/solutions/privileged-access/", Icon: Key },
          { t: "DevOps Security", d: "SSH, RDP and the toolchain, no subnet", href: "/solutions/devops-security/", Icon: Terminal },
          { t: "Secure Database Access", d: "Named sessions replace the shared key", href: "/solutions/database-access/", Icon: Database },
          { t: "Compliance & Regulatory", d: "The control is the evidence, ready to export", href: "/solutions/compliance/", Icon: SealCheck },
          { t: "Clientless Remote Access", d: "Web, RDP, SSH and VNC in a tab, nothing installed", href: "/clientless-remote-access/", Icon: Cursor },
        ],
      },
      {
        kind: "rail",
        head: "By industry",
        items: [
          { t: "Banking & Finance", href: "/industries/banking/", Icon: Bank },
          { t: "NBFC & Lending", href: "/industries/nbfc/", Icon: Vault },
          { t: "Fintech", href: "/industries/fintech/", Icon: CreditCard },
          { t: "Insurance", href: "/industries/insurance/", Icon: Umbrella },
          { t: "Manufacturing", href: "/industries/manufacturing/", Icon: Factory },
          { t: "Energy & Utilities", href: "/industries/energy-utilities/", Icon: Lightning },
          { t: "Government & PSU", href: "/industries/government-psu/", Icon: BuildingOffice },
          { t: "Education", href: "/industries/education/", Icon: GraduationCap },
          { t: "IT / ITES", href: "/industries/it-ites/", Icon: Code },
          { t: "BPO & Contact Centres", href: "/industries/bpo/", Icon: Headset },
          { t: "Healthcare & Pharma", href: "/industries/healthcare-pharma/", Icon: FirstAid },
          /* Five added 2026-09-05, taking the rail from eleven to
             sixteen. Sixteen rows will not stack in a 237px column
             beside three columns of five link cells — the pane would
             run half again as tall as the others — so the rail is now
             a FULL-WIDTH BAND under the three columns, four across, in
             the same compact grammar. See the `data-pane="solutions"`
             block in iznav.css; nothing changes here but the rows. */
          { t: "Logistics", href: "/industries/logistics/", Icon: Truck },
          { t: "Real Estate", href: "/industries/real-estate/", Icon: Blueprint },
          { t: "Retail", href: "/industries/retail/", Icon: Storefront },
          { t: "SaaS & Digital Native", href: "/industries/saas/", Icon: Stack },
          { t: "B2B E-commerce", href: "/industries/b2b-ecommerce/", Icon: ShoppingCart },
        ],
      },
    ],
    strip: {
      note: "One policy engine, every situation",
      links: [{ label: "All solutions →", href: "/solutions/" }],
    },
  },

  /* plain link — no panel, no caret */
  { key: "why", label: "Why InstaSafe", href: "/why-instasafe-zero-trust/" },

  {
    key: "resources",
    label: "Resources",
    href: "/resource-center/",
    cols: [
      {
        kind: "cells",
        head: "Learn",
        items: [
          /* Leads the pane, and the only external cell in the nav. The
             docs are the answer to "how do I actually run this", which
             is the question the other three cells do not take. `ext`
             puts target="_blank" rel="noreferrer" on it (see `ext()` in
             IzNav.tsx) because the reader is mid-evaluation and losing
             the tab they came from is the cost of a wrong guess here.
             BookOpen, not BookOpenText — that mark is already the
             Glossary's two rows below, and two near-identical books in
             one open panel reads as a duplicate row. */
          { t: "Documentation", d: "Admin guides, agents and API", href: "https://docs.instasafe.com/", Icon: BookOpen, ext: true },
          { t: "Resource Center", d: "Whitepapers, datasheets and webinars", href: "/resource-center/", Icon: ClipboardText },
          { t: "Blog", d: "Zero Trust, access and India compliance", href: "/blog/", Icon: Article },
          /* eight indexed stories and a hub with no chassis link until
             2026-09-06 — the one Resources destination a buyer asks for
             by name ("do you have a customer in my sector?") */
          { t: "Case Studies", d: "Eight deployments, sector by sector", href: "/case-studies/", Icon: Files },
          { t: "Glossary", d: "The vocabulary of zero trust, defined without jargon", href: "/glossary/", Icon: BookOpenText },
          { t: "What is Zero Trust?", d: "The model, the principles, the architecture", href: "/what-is-zero-trust/", Icon: ShieldCheck },
          { t: "Craft a Zero Trust strategy", d: "Five steps, in the order that works", href: "/craft-a-zero-trust-strategy/", Icon: MapTrifold },
        ],
      },
      /* HEADED "Company", not "Company news". About Us and Partners are
         company pages, not press — and both were indexed, ranking URLs
         with no nav link at all, which is the one thing the nav is
         supposed to fix. About Us leads the column because it is the
         page the other four are evidence for. Partner Program also
         appears in the Platform pane's strip; that strip is a
         contextual footer to the product menu ("integrate with us /
         resell us"), and this is the company-directory slot. */
      {
        kind: "cells",
        head: "Company",
        items: [
          { t: "About Us", d: "Who we are, where we are, and what we have shipped since 2012", href: "/about-us/", Icon: Buildings },
          { t: "Awards & Recognition", d: "What juries and analysts have said", href: "/awards/", Icon: Trophy },
          { t: "Newsroom", d: "Press, coverage and announcements", href: "/instasafe-newsroom/", Icon: Newspaper },
          /* SECOND external cell in the nav, and the only one outside the
             Learn column. The meetups site is a separate app on its own
             subdomain, so it can never be in the sitemap gate — and until
             now the single route to it from this site was one tile at the
             bottom of /resource-center. It sits under Newsroom because
             both answer "where has InstaSafe been lately": one is what was
             written about us, the other is where we show up in person. */
          { t: "Events & Meetups", d: "Meetups, roundtables and conference sessions, upcoming and past", href: "https://meetups.instasafe.com/events", Icon: CalendarDots, ext: true },
          { t: "Partner Program", d: "Resell, integrate or deliver InstaSafe with us", href: "/partners/", Icon: Handshake },
          { t: "Careers", d: "Open roles, straight from our recruiting system", href: "/careers/", Icon: Briefcase, tag: "Hiring" },
          { t: "Contact Us", d: "Sales, media, and the three offices", href: "/contact-us/", Icon: Envelope },
          /* SUPPORT SITS BESIDE CONTACT US, and the row above lost the
             word "support" in the same change. The two are different
             errands and the nav was answering only one of them: Contact
             Us goes to the CRM, which is where an existing customer
             with a locked account ended up — as a false lead, while the
             thing they wanted (the portal, support@, the helpline) was
             reachable only from the help widget or the demo form's
             already-a-user branch. The footer has carried this link
             since /support shipped; the mega menu had not. */
          { t: "Support", d: "The portal, support@instasafe.com and the emergency helpline", href: "/support/", Icon: Lifebuoy },
          { t: "InstaSafe on GeM", d: "Procure through the Government e-Marketplace", href: "/instasafe-on-gem/", Icon: Bank },
        ],
      },
      /* ▸ THE THIRD COLUMN ◂ The pane grid has always reserved a 1fr
         third track (iznav.css: 0.5fr 0.5fr 1fr) and nothing filled it —
         the "Resources looks empty" the user saw. What goes there is
         decided by what the reader of a Resources menu is doing: looking
         for proof, and looking for what is new. Every large B2B menu in
         the reference set (Cloudflare, Zscaler, Okta, Vercel) closes its
         Resources pane with a featured item carrying an image and, in
         the ones that publish often, a short "latest" list. So: ONE
         featured case study — a real deployment with its own photograph,
         which is the most accurate thing this site can put a picture on
         — and under it the three most recent blog posts, fetched live
         from Ghost when the pane opens (so "latest" is true, not a
         hand-updated list that rots). Swap the featured story here when
         a newer one ships; the list needs no upkeep. */
      {
        kind: "feature",
        head: "Featured",
        href: "/case-studies/Zero-trust-for-logistics/",
        title: "The exposed Linux server stopped being reachable.",
        desc: "An air-express and cargo operator put one access model in front of every application across its warehouse network.",
        cta: "Read the case study →",
        // eslint-disable-next-line @next/next/no-img-element
        art: <img src="/case-studies/logistics/hero-og.jpg" alt="" width={1200} height={630} loading="lazy" decoding="async" />,
        latest: true,
      },
    ],
    strip: {
      note: "Follow InstaSafe",
      links: [{ label: "Browse all resources →", href: "/resource-center/" }],
      social: SOCIAL_LINKS,
    },
  },
];
