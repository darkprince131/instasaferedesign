"use client";

import {
  ArrowsClockwise,
  Browser,
  Certificate,
  Clock,
  CloudCheck,
  Database,
  DeviceMobile,
  Devices,
  Export,
  Eye,
  EyeSlash,
  Fingerprint,
  Gauge,
  GitMerge,
  Globe,
  HardDrives,
  HouseLine,
  IdentificationCard,
  Key,
  Laptop,
  Lock,
  MapPin,
  PlugsConnected,
  Prohibit,
  ShieldCheck,
  SlidersHorizontal,
  UsersThree,
  Vault,
  WifiHigh,
} from "@phosphor-icons/react";

import type { StoryBodies } from "./casestudies-types";

/* ============================================================
   The eight customer stories, as data.

   Source (stories 1–7): the 2019-era pages at
   `D:\InstaSafe old website\instasafe-website\src\pages\case-studies\`
   plus the `case1Data`…`case7Data` bullet arrays in that site's
   `src/site-data.jsx`. The old pages were three bullet columns and a
   floating quote; the bullets were written by an engineer inside a
   deployment and read like a change ticket ("Server blackening
   leveraged to conceal and secure exposed Linux Server"). Everything
   below is rewritten in plain words for someone deciding whether the
   story is about them — the FACTS are the old site's, the SENTENCES
   are not. Nothing was invented: if a control is named here, the old
   page named it too.

   ▸ NO NAMES, NO LOGOS ◂ every story is anonymous. The old pages were
   already anonymous in the body ("one of India's leading private
   sector banks") and then undid it in the SEO title. Nothing here
   identifies a customer, and `quote.org` is a sector descriptor.

   ▸ EVERY NUMBER IS PARKED ◂ the old pages published headcounts,
   device counts, distributor counts and a 50% cost saving. None of it
   has been re-approved by the customer it belongs to, so all of it
   sits in `metrics` with `cleared: false` and NOTHING RENDERS IT. The
   figures are kept rather than deleted so the next person does not
   have to excavate a dead site to find them.
   [CONFIRM — Shiba] each metric with the account owner before any
   `cleared` flag is flipped.

   ▸ EVERY CONTROL RESOLVES ◂ `putInPlace[].href` points at the
   platform page that documents the control named in the row. A case
   study is where a technical reader clicks a control name to check
   whether it is real; a dead link there costs more than a dull page.

   ▸ QUOTES ARE VERBATIM ◂ typography only — curly quotes, the stray
   opening quote mark inside the fertiliser CISO's sentence, and the
   mojibake the old build left in two of them. One wording fix is
   flagged inline where the original had an obvious slip.
   ============================================================ */

/** The SaaS documentation folder. Keep the %20 — same trap recorded in
    lib/docs-map.ts: the folder really is named `Zero Trust Application
    Access`, and re-encoding or hyphenating it 404s. */
const B = "https://docs.instasafe.com/Zero%20Trust%20Application%20Access/";

/** The enterprise (self-hosted) tab. Only the on-premise story points
    here — every other story is on the SaaS stack, and sending a cloud
    reader to the deployment guide would answer a question they do not
    have. */
const ENT = "https://docs.instasafe.com/ZeroTrustEnterprise/";

export const CASE_STUDY: StoryBodies = {
  /* ══════════════════════════════════════════════════════════
     1 · BANKING — case4Data. A private-sector bank's Linux mail
     server, reached by third-party support teams on their own
     phones. The story is CONTAINMENT: the outsiders kept their
     access and lost the network behind it.
     ══════════════════════════════════════════════════════════ */
  "/case-studies/Zero-trust-for-banking": {
    path: "/case-studies/Zero-trust-for-banking",
    slug: "Zero-trust-for-banking",
    sector: ["bfsi"],
    useCases: ["third-party", "device-trust", "remote-access"],
    headline: "Outside support reached the mail server, and nothing else.",
    highlight: "and nothing else",
    summary:
      "A private-sector bank let third-party support teams work on its mail server from their own phones, without letting them onto the network it sits in.",
    images: {
      hero: {
        src: "/case-studies/banking/hero.webp",
        focus: [41, 48],
        alt: "Support engineer at a bank branch back-office counter",
      },
      situation: {
        src: "/case-studies/banking/situation.webp",
        focus: [52, 41],
        alt: "Open equipment rack in a branch communications room",
      },
      detail: {
        src: "/case-studies/banking/detail.webp",
        focus: [38, 50],
        alt: "Phone held over a bank counter beside stacked forms",
      },
    },
    profile: {
      sector: "Private sector banking",
      footprint: "Branch network, plus outsourced support teams",
      geography: "North, west and south India",
      deployment: "on-premise",
      products: [
        { label: "Device Posture Check", href: "/zero-trust-features/device-posture-check/" },
        { label: "Contextual Access", href: "/platform/contextual-access/" },
        { label: "Zero Trust Application Access", href: "/zero-trust-application-access/" },
      ],
    },
    situation: [
      "The customer is one of India's older private-sector banks, with branches across the north, west and south of the country and a presence in the subcontinent going back decades.",
      "Its mail server runs on Linux, and the people who keep it running are not all employees. Support teams from outside the bank connected to it directly, often from their own Android and iOS phones, with nothing checking the device on the way in.",
      "The bank wanted that access to survive an audit: restricted to devices it had authorised, visible in terms of what data left the server, and covered by the same device and system checks it already ran on company laptops.",
    ],
    inTheWay: [
      {
        k: "Direct exposure",
        Icon: PlugsConnected,
        text: "Third-party support teams connected to the mail server straight from personal mobile devices, with no security control in between.",
      },
      {
        k: "Unknown devices",
        Icon: Devices,
        text: "Access needed to be limited to devices the bank had authorised, not simply to anyone holding a working password.",
      },
      {
        k: "No visibility",
        Icon: Eye,
        text: "Nobody could see what data moved from the mail server out to the end user.",
      },
      {
        k: "Mobile blind spot",
        Icon: DeviceMobile,
        text: "The device and system checks that ran on laptops did not extend to Android and iOS at all.",
      },
    ],
    putInPlace: [
      {
        k: "Posture on mobile",
        text: "Device and system checks were switched on for Android and iOS, so a phone is judged before a session the same way a laptop is.",
        href: "/zero-trust-features/device-posture-check/",
      },
      {
        k: "Authorised devices",
        text: "The mail server accepts sessions only from devices registered against a known user, so a working password on an unknown handset is not enough.",
        href: "/zero-trust-features/device-binding/",
      },
      {
        k: "Need to know",
        text: "Third-party users are granted the one application they were brought in for; the rest of the estate is not on their list and not reachable.",
        href: "/platform/contextual-access/",
      },
      {
        k: "Published, not routed",
        text: "Mail and remote-desktop access are published as applications over an encrypted session, instead of a tunnel that lands the user on the network.",
        href: "/zero-trust-application-access/",
      },
    ],
    outcomes: {
      tag: "OUTCOMES",
      title: ["What changed once the device", "had to prove itself"],
      accentFrom: 1,
      sub: "Three consequences of moving the check from the password to the handset. None of them required rebuilding the mail server.",
      artifact: "know-have-are",
      side: "left",
      items: [
        {
          Icon: HardDrives,
          title: "Linux left alone",
          body: "The mail server kept running as it was: no re-platforming, no rebuild to accommodate the access layer.",
        },
        {
          Icon: DeviceMobile,
          title: "Mobile under the same rules",
          body: "Personal phones are governed by the posture policy that already governed company laptops.",
        },
        {
          Icon: Key,
          title: "One click to work",
          body: "End users open the application from a list rather than dialling a tunnel and finding their way.",
        },
      ],
    },
    metrics: [
      { label: "Branches", value: "250+", cleared: false },
      { label: "Years in banking", value: "90", cleared: false },
    ],
    quote: {
      text:
        "To ensure better compliance with banking guidelines, and provide better secure access for our mail servers, we adopted InstaSafe, and it has lived up to our expectations so far. The ease of use and flexibility with which we can manage and deploy its solutions as we scale up is one of the major reasons why we use InstaSafe",
      role: "IT leadership",
      org: "Private sector banking, India",
    },
    related: [
      {
        title: "Banking & BFSI",
        href: "/industries/banking/",
        kind: "industry",
        desc: "RBI-aligned access for branch, vendor and core-banking systems.",
      },
      {
        title: "Third-party access",
        href: "/solutions/third-party-access/",
        kind: "solution",
        desc: "Contractors and support teams get one application, on a grant that expires.",
      },
      {
        title: "Legacy applications",
        href: "/solutions/legacy-apps/",
        kind: "solution",
        desc: "Put identity and MFA in front of software that was never built for either.",
      },
      /* Added 2026-09-05 with the industry story bands. This story now
         opens inline on TWO sector pages — a bank reads it as the
         outsourcing-oversight answer, an NBFC reads it as its AMC
         vendor — so it links back to both. */
      {
        title: "NBFC",
        href: "/industries/nbfc/",
        kind: "industry",
        desc: "Bank-grade access expectations, carried by a team that does not have a bank's headcount.",
      },
    ],
    docs: [
      { label: "Device posture", url: `${B}deviceposture` },
      { label: "Configuring MFA", url: `${B}mfa-configure` },
    ],
    cta: {
      title: "Open one application to an outside team.",
      emphasis: "one application",
      sub: "A 30-minute walkthrough on your own third-party access problem: who gets in, on what device, and what they can reach after that.",
    },
  },

  /* ══════════════════════════════════════════════════════════
     2 · IT / ITES / BPM — case1Data. The one where the workload is
     VOICE, which is why the artifact is the call and not a plane of
     apps: a contact-centre buyer's first question is latency.
     ══════════════════════════════════════════════════════════ */
  "/case-studies/Zero-trust-for-IT-sector": {
    path: "/case-studies/Zero-trust-for-IT-sector",
    slug: "Zero-trust-for-IT-sector",
    sector: ["it-bpm"],
    useCases: ["voip", "agentless", "remote-access", "device-trust"],
    headline: "Voice went home without going through a VPN.",
    highlight: "without going through a VPN",
    summary:
      "A global business-process firm moved voice, intranet and back-office applications out to a remote workforce from the browser, with the call quality intact.",
    images: {
      hero: {
        src: "/case-studies/it-sector/hero.webp",
        focus: [33, 57],
        alt: "Contact-centre agent working from an apartment at night",
      },
      situation: {
        src: "/case-studies/it-sector/situation.webp",
        focus: [47, 46],
        alt: "Empty contact-centre floor at night",
      },
      detail: {
        src: "/case-studies/it-sector/detail.webp",
        focus: [47, 48],
        alt: "Headset resting against a laptop on a home desk",
      },
    },
    profile: {
      sector: "Business process management and IT services",
      footprint: "Delivery centres and a large remote workforce",
      geography: "Multiple geographies worldwide",
      deployment: "cloud",
      products: [
        { label: "Clientless Remote Access", href: "/clientless-remote-access/" },
        { label: "Zero Trust Application Access", href: "/zero-trust-application-access/" },
        { label: "Device Posture Check", href: "/zero-trust-features/device-posture-check/" },
      ],
    },
    situation: [
      "The customer is one of the largest business-process outsourcing and IT management firms in the world. It runs accounting, HR and customer-interaction work for multinational clients from sites in several countries.",
      "Most of that work is a phone call. When the workforce went remote, the voice application had to go with it, along with file sharing, the intranet and SAP. A large part of that workforce sits on the client side, where installing software on every desk was not on the table.",
      "Voice is also the least forgiving workload to put behind a security product. A tunnel that backhauls a call through a concentrator adds delay the customer on the other end can hear, so the requirement was written as zero-latency voice, not as encrypted voice.",
    ],
    inTheWay: [
      {
        k: "Clientless login",
        Icon: Browser,
        text: "A large share of the workforce sits on the client side, so access could not depend on getting software installed on every machine.",
      },
      {
        k: "Scattered access",
        Icon: SlidersHorizontal,
        text: "Voice and the other applications, SAP included, had to be reachable and governed from one place rather than one tool each.",
      },
      {
        k: "The whole desk",
        Icon: Export,
        text: "File sharing and the intranet had to travel with the voice application, not be left behind in the office.",
      },
      {
        k: "Latency",
        Icon: WifiHigh,
        text: "Voice traffic could not take a detour through a concentrator; delay on a call is audible to the customer.",
      },
    ],
    putInPlace: [
      {
        k: "Browser first",
        text: "Agents sign in from a browser, so a new site or a new cohort is onboarded without shipping software to every desk.",
        href: "/clientless-remote-access/",
      },
      {
        k: "Voice published",
        text: "The voice application is published like any other, over an encrypted session that runs device to application rather than through a hub.",
        href: "/zero-trust-application-access/",
      },
      {
        k: "One console",
        text: "Voice, intranet, file sharing and SAP are granted from a single policy console, with an activity log covering all of them.",
        href: "/zero-trust-network-access/",
      },
      {
        k: "Posture checks",
        text: "A device is examined before it joins a session, so an agent's machine is assessed at login rather than after an incident.",
        href: "/zero-trust-features/device-posture-check/",
      },
      {
        k: "Place and hour",
        text: "Remote logins are bound to a geography, a device and a window of the day, which is how a shift roster becomes an access policy.",
        href: "/platform/contextual-access/",
      },
    ],
    outcomes: {
      tag: "OUTCOMES",
      title: ["What a contact centre gets", "when the tunnel disappears"],
      accentFrom: 1,
      sub: "Three consequences of publishing the call instead of routing it. The first is that the business kept running.",
      artifact: "hdr-bpo",
      side: "right",
      items: [
        {
          Icon: ArrowsClockwise,
          title: "Continuity, quickly",
          body: "New cohorts and new geographies came online as a configuration change, not a hardware order.",
        },
        {
          Icon: GitMerge,
          title: "Access and identity together",
          body: "Authentication and application access arrived as one system instead of two products meeting in the middle.",
        },
        {
          Icon: Prohibit,
          title: "Reach that stops",
          body: "An agent's session ends at the application it was granted; there is no network behind it to wander into.",
        },
      ],
    },
    metrics: [
      { label: "Scale-up during the pandemic", value: "500 → 33,000 users in 5 days", cleared: false },
      { label: "Employees", value: "40,000+", cleared: false },
      { label: "Client base", value: "400+ multinational firms", cleared: false },
    ],
    quote: {
      text:
        "We\u2019ve developed a sustaining relationship with InstaSafe because of the simplicity and effectiveness of their offerings. Their solutions have seamlessly integrated with our infrastructure, and have done very well to secure our networks. Their solutions are easy to setup, easy to scale, and often extremely easy to use, especially for a large part of our remote workforce, many of whom are not acquainted with unnecessary complexities of VPNs",
      role: "IT leadership",
      org: "Business process management and IT services",
    },
    related: [
      {
        title: "BPO & contact centres",
        href: "/industries/bpo/",
        kind: "industry",
        desc: "Agent desktops, voice and client data under one access policy.",
      },
      {
        title: "IT & ITES",
        href: "/industries/it-ites/",
        kind: "industry",
        desc: "Delivery centres, client environments and a workforce that churns.",
      },
      {
        title: "Secure VoIP",
        href: "/solutions/secure-voip/",
        kind: "solution",
        desc: "Publish the call directly, and keep the latency budget you started with.",
      },
      {
        title: "Hybrid work",
        href: "/solutions/hybrid-work/",
        kind: "solution",
        desc: "The same access whether the desk is in the office or at home.",
      },
    ],
    docs: [
      { label: "Agentless access", url: `${B}agentless` },
      { label: "Publishing TCP and UDP apps", url: `${B}005-creatingapplication` },
    ],
    cta: {
      title: "Put your voice stack behind a check.",
      emphasis: "behind a check",
      sub: "Bring your own latency budget. We will walk through where the session actually goes and what it costs you in milliseconds.",
    },
  },

  /* ══════════════════════════════════════════════════════════
     3 · LOGISTICS — case3Data. The one about an EXPOSED SERVER, so
     the argument is reachability rather than identity: the fix was
     to make a thing on the internet stop being on the internet.
     ══════════════════════════════════════════════════════════ */
  "/case-studies/Zero-trust-for-logistics": {
    path: "/case-studies/Zero-trust-for-logistics",
    slug: "Zero-trust-for-logistics",
    sector: ["logistics"],
    useCases: ["remote-access", "device-trust"],
    headline: "The exposed Linux server stopped being reachable.",
    highlight: "stopped being reachable",
    summary:
      "An air-express and cargo operator put one access model in front of every application across its warehouse network, and took the server that had been open to the internet off it.",
    images: {
      hero: {
        src: "/case-studies/logistics/hero.webp",
        focus: [46, 48],
        alt: "Supervisor watching parcels on a sorting-floor conveyor",
      },
      situation: {
        src: "/case-studies/logistics/situation.webp",
        focus: [39, 42],
        alt: "Warehouse office overlooking the loading floor",
      },
      detail: {
        src: "/case-studies/logistics/detail.webp",
        focus: [57, 51],
        alt: "Courier scanning a parcel at the back of a delivery van",
      },
    },
    profile: {
      sector: "Air express, cargo and logistics",
      footprint: "Warehouses and a franchise network",
      geography: "Distributed across India",
      deployment: "hybrid",
      products: [
        { label: "Zero Trust Network Access", href: "/zero-trust-network-access/" },
        { label: "Zero Trust Application Access", href: "/zero-trust-application-access/" },
        { label: "Contextual Access", href: "/platform/contextual-access/" },
      ],
    },
    situation: [
      "The customer is one of India's leading air-express shipping, cargo and logistics companies, working through a wide network of warehouses and franchise partners.",
      "Endpoints are spread across those sites, many of them Linux, and the enterprise application they all needed was being reached through a Linux server that sat exposed on the public internet. Anything that could find the address could knock on it.",
      "The company wanted one way to reach every application, cloud-hosted or in its own data centre, that worked on every operating system in the estate. It also wanted the exposed server to stop being a public address.",
    ],
    inTheWay: [
      {
        k: "Linux estate",
        Icon: HardDrives,
        text: "Secure remote access had to cover Linux machines, not only the Windows desktops most access products assume.",
      },
      {
        k: "One way in",
        Icon: GitMerge,
        text: "Every enterprise application needed to be reachable through a single method, instead of one arrangement per application.",
      },
      {
        k: "A public address",
        Icon: EyeSlash,
        text: "The Linux server used to reach the enterprise application was exposed, so it could be found and probed by anyone.",
      },
    ],
    putInPlace: [
      {
        k: "Server concealed",
        text: "The exposed Linux server stopped answering the public internet; it accepts a session only after the user, the device and the context have been checked.",
        href: "/zero-trust-network-access/",
      },
      {
        k: "One catalogue",
        text: "Applications in the data centre and applications in the cloud are published and granted from the same console.",
        href: "/zero-trust-application-access/",
      },
      {
        k: "Remote sessions visible",
        text: "Access by remote and off-premise users is recorded per session, so the warehouse network is legible from one place.",
        href: "/platform/contextual-access/",
      },
    ],
    outcomes: {
      tag: "OUTCOMES",
      title: ["What a distributed estate gets", "from one door"],
      accentFrom: 1,
      sub: "Three consequences of publishing applications instead of exposing the machines that serve them.",
      artifact: "one-front-desk",
      side: "left",
      items: [
        {
          Icon: Lock,
          title: "Need-to-know reach",
          body: "A user is granted the applications their role requires and cannot enumerate the rest.",
        },
        {
          Icon: Laptop,
          title: "Every operating system",
          body: "Windows, macOS and the Linux machines in the warehouses all use the same access path.",
        },
        {
          Icon: MapPin,
          title: "Sites, not exceptions",
          body: "A new warehouse or franchise inherits the policy instead of negotiating its own.",
        },
      ],
    },
    metrics: [
      { label: "Districts covered", value: "500", cleared: false },
      { label: "Shipments a day", value: "12 million", cleared: false },
    ],
    quote: {
      text:
        "InstaSafe stands out in terms of its flexibility and adaptability to dynamic hybrid environments. With singular visibility and management of access for any type of application, we are assured of better leg space in terms of security and cost effectiveness",
      role: "IT leadership",
      org: "Air express, cargo and logistics",
    },
    related: [
      {
        title: "VPN alternative",
        href: "/solutions/vpn-alternative/",
        kind: "solution",
        desc: "Retire the concentrator one application at a time, with the rollback intact.",
      },
      {
        title: "Secure cloud access",
        href: "/solutions/secure-cloud-access/",
        kind: "solution",
        desc: "One access layer under every cloud the estate happens to use.",
      },
      {
        title: "Legacy applications",
        href: "/solutions/legacy-apps/",
        kind: "solution",
        desc: "Thick clients and old servers, governed without being rewritten.",
      },
      /* Added 2026-09-05 with /industries/logistics, so the proof links
         both ways: the sector page sends a reader here for the evidence,
         and this story sends them back for the rest of the argument. */
      {
        title: "Logistics & supply chain",
        href: "/industries/logistics/",
        kind: "industry",
        desc: "The sector view: warehouses, franchise sites and a Linux estate on one access path.",
      },
      /* Added 2026-09-05. A retail estate is the same shape read from
         the other end — stores, distribution hubs and franchise
         partners — so the exposed-host argument holds there too. Retail
         takes the ERP story for its own story band; this is the second
         door, and it belongs in the rail rather than in the band. */
      {
        title: "Retail",
        href: "/industries/retail/",
        kind: "industry",
        desc: "Stores, warehouses and hubs reaching business systems that are no longer individually exposed.",
      },
    ],
    docs: [
      { label: "Architecture", url: `${B}002-architecture` },
      { label: "Publishing SSH, RDP and TCP apps", url: `${B}005-creatingapplication` },
    ],
    cta: {
      title: "Take one exposed server off the internet.",
      emphasis: "off the internet",
      sub: "Bring the address that worries you most. We will show you what the port scan returns afterwards.",
    },
  },

  /* ══════════════════════════════════════════════════════════
     4 · REAL ESTATE — case6Data. The shortest of the seven, and the
     only one where the WIN IS FRICTION: sales staff on site were
     re-authenticating all day, and the fix was a session that
     survives the walk between buildings.
     ══════════════════════════════════════════════════════════ */
  "/case-studies/Zero-trust-for-real-estate": {
    path: "/case-studies/Zero-trust-for-real-estate",
    slug: "Zero-trust-for-real-estate",
    sector: ["real-estate"],
    useCases: ["remote-access", "third-party", "sap-erp"],
    headline: "Site teams stayed connected without logging in again.",
    highlight: "without logging in again",
    summary:
      "A residential developer gave sales staff and contractors continuous access to SAP and its design application, from whichever site they happened to be standing on.",
    images: {
      hero: {
        src: "/case-studies/real-estate/hero.webp",
        focus: [60, 50],
        alt: "Site engineer looking up at a part-built residential tower",
      },
      situation: {
        src: "/case-studies/real-estate/situation.webp",
        focus: [56, 46],
        alt: "Project sales office with a scale model of an apartment block",
      },
      detail: {
        src: "/case-studies/real-estate/detail.webp",
        focus: [46, 51],
        alt: "Laptop and tablet on a folding table at a construction site",
      },
    },
    profile: {
      sector: "Residential real estate development",
      footprint: "Sales teams, site staff and external contractors",
      geography: "South India, expanding nationally",
      deployment: "cloud",
      products: [
        { label: "Always-On", href: "/zero-trust-features/always-on/" },
        { label: "Clientless Remote Access", href: "/clientless-remote-access/" },
        { label: "Zero Trust Application Access", href: "/zero-trust-application-access/" },
      ],
    },
    situation: [
      "The customer is one of the leading residential real-estate developers in south India, working mainly in the mid-market and affordable-housing categories and expanding beyond its home cities.",
      "Its two working applications are SAP and a computer-aided design package, and the people who need them are rarely at a desk: sales professionals move between sites all day, and contractors come and go with a project.",
      "Every move meant another login. The company wanted connectivity that stayed up as people moved, without giving up the rule that only authorised users on authorised connections get in.",
    ],
    inTheWay: [
      {
        k: "Constant re-auth",
        Icon: Clock,
        text: "Sales professionals and contractors moving between sites were interrupted by an authentication step every time the connection dropped.",
      },
      {
        k: "Authorised only",
        Icon: IdentificationCard,
        text: "Continuous access could not mean loose access: only authorised users on authorised connections were to reach the applications.",
      },
    ],
    putInPlace: [
      {
        k: "Always-on session",
        text: "The connection is re-established in the background as the device moves, so the user is not asked to authenticate at every hand-off.",
        href: "/zero-trust-features/always-on/",
      },
      {
        k: "One click in",
        text: "Authorised applications are opened from a list, in the browser where the application allows it, rather than through a client the user configures.",
        href: "/clientless-remote-access/",
      },
      {
        k: "Design app published",
        text: "The design package stays on its licensed workstation and is reached over a governed session, instead of being installed on every laptop that needs a look at a drawing.",
        href: "/zero-trust-application-access/",
      },
    ],
    outcomes: {
      tag: "OUTCOMES",
      title: ["What a field workforce gets", "from a session that persists"],
      accentFrom: 1,
      sub: "Two applications, one stack. The consequences show up in the working day rather than in the architecture diagram.",
      artifact: "work-in-bubble",
      side: "right",
      items: [
        {
          Icon: ShieldCheck,
          title: "SAP behind a check",
          body: "The business system is reached through an authorised session rather than a general-purpose tunnel.",
        },
        {
          Icon: Lock,
          title: "Pre-authorised only",
          body: "Access is limited to users who were already authorised and already authenticated, contractors included.",
        },
        {
          Icon: HouseLine,
          title: "One stack, not two",
          body: "Sales staff, site teams and contractors are governed by the same policy engine instead of separate arrangements.",
        },
      ],
    },
    metrics: [
      { label: "Megacity presence", value: "2", cleared: false },
      { label: "Rank in south India", value: "Among the five largest residential developers", cleared: false },
    ],
    quote: {
      text:
        "Using ZTNA Cloud Security solutions to secure enterprise applications reduced costs significantly, while provisioning increased security for SAP applications by extending access to pre-authorised users and pre-authenticated users",
      role: "IT leadership",
      org: "Residential real estate development",
    },
    related: [
      {
        title: "Hybrid work",
        href: "/solutions/hybrid-work/",
        kind: "solution",
        desc: "The same access wherever the desk is that day, without a second login.",
      },
      {
        title: "Third-party access",
        href: "/solutions/third-party-access/",
        kind: "solution",
        desc: "Contractors get one application, for as long as the project lasts.",
      },
      {
        title: "VDI alternative",
        href: "/solutions/vdi-alternative/",
        kind: "solution",
        desc: "Reach the workstation that holds the application, without shipping the desktop.",
      },
      /* Added 2026-09-05 with /industries/real-estate — same reasoning
         as the logistics story above. */
      {
        title: "Real estate & construction",
        href: "/industries/real-estate/",
        kind: "industry",
        desc: "The sector view: SAP and the design package from any site, contractors scoped to a project.",
      },
      /* Added 2026-09-05 with the industry story bands. A field crew at
         a substation has the sales team's day with different scenery, so
         this story opens inline on the energy page too. */
      {
        title: "Energy & utilities",
        href: "/industries/energy-utilities/",
        kind: "industry",
        desc: "Field and site teams keeping a session as they move between locations and networks.",
      },
    ],
    docs: [
      { label: "Always-On", url: `${B}alwayson` },
      { label: "Agentless access", url: `${B}agentless` },
    ],
    cta: {
      title: "Stop asking your field teams to log in twice.",
      emphasis: "log in twice",
      sub: "A 30-minute walkthrough of what a persistent session looks like when the device keeps changing networks.",
    },
  },

  /* ══════════════════════════════════════════════════════════
     5 · SAP ACCESS — case5Data. The supply-chain story: the risky
     population is OUTSIDE the company and on hardware the company
     will never manage. The artifact is the pass, not the plane.
     ══════════════════════════════════════════════════════════ */
  "/case-studies/Zero-trust-for-SAP-Access": {
    path: "/case-studies/Zero-trust-for-SAP-Access",
    slug: "Zero-trust-for-SAP-Access",
    sector: ["manufacturing"],
    useCases: ["third-party", "sap-erp", "device-trust"],
    headline: "Distributors reached SAP on devices nobody manages.",
    highlight: "on devices nobody manages",
    summary:
      "A fertiliser producer let its distribution partners into one SAP system from their own laptops, and took the SAP server off the public internet on the same day.",
    images: {
      hero: {
        src: "/case-studies/sap-access/hero.webp",
        focus: [43, 46],
        alt: "Dealer at a laptop on the counter of an agricultural-supplies shop",
      },
      situation: {
        src: "/case-studies/sap-access/situation.webp",
        focus: [48, 47],
        alt: "Trucks under a covered loading bay at a fertiliser plant",
      },
      detail: {
        src: "/case-studies/sap-access/detail.webp",
        focus: [46, 52],
        alt: "Older laptop on a wooden shop counter",
      },
    },
    profile: {
      sector: "Chemical fertilisers",
      footprint: "Regional offices, dealers and third-party distributors",
      geography: "North, west, east and central India",
      deployment: "on-premise",
      products: [
        { label: "Contextual Access", href: "/platform/contextual-access/" },
        { label: "Device Posture Check", href: "/zero-trust-features/device-posture-check/" },
        { label: "Zero Trust Network Access", href: "/zero-trust-network-access/" },
      ],
    },
    situation: [
      "The customer is one of India's foremost chemical-fertiliser producers, supplying agricultural demand across several states through regional offices, dealers and a large distribution network.",
      "The SAP-ERP system that runs that network is hosted in a private data centre, and the people who use it most are not employees. Distributors reached it over public IP addresses, from their own unmanaged laptops, scattered across the country.",
      "That made the supply chain the softest edge the company had. It needed access policies that could tell one distributor from another, judge the machine they were using, and stop the SAP server being addressable from the open internet.",
    ],
    inTheWay: [
      {
        k: "Unmanaged devices",
        Icon: Laptop,
        text: "Third-party distribution partners connected from their own machines, which the company had no way to manage or inspect.",
      },
      {
        k: "Policy at a distance",
        Icon: Globe,
        text: "Access policy had to be configured for distributors spread across many geographies, not for a single office population.",
      },
      {
        k: "Public exposure",
        Icon: EyeSlash,
        text: "The supply chain was reachable through public IP addresses, so the SAP server was visible to anyone who looked.",
      },
      {
        k: "Device conditions",
        Icon: Gauge,
        text: "Access needed to depend on what kind of device was asking and what state it was in.",
      },
    ],
    putInPlace: [
      {
        k: "Need to know",
        text: "A distributor is granted the applications their role requires and nothing else; there is no directory of the estate to browse.",
        href: "/platform/contextual-access/",
      },
      {
        k: "Server withdrawn",
        text: "The SAP server was taken off public access and made unreachable to anyone who has not already been authorised.",
        href: "/zero-trust-network-access/",
      },
      {
        k: "Device judged",
        text: "The type and posture of the asking device decide whether the session starts, which is how an unmanaged laptop becomes a governable one.",
        href: "/zero-trust-features/device-posture-check/",
      },
      {
        k: "One device at a time",
        text: "A distributor's account is tied to the device it was registered on, so a shared credential does not become a shared entry point.",
        href: "/zero-trust-features/device-binding/",
      },
      {
        k: "Encrypted end to end",
        text: "The session runs encrypted from the distributor's device to the SAP server, without a public hop in the middle.",
        href: "/zero-trust-application-access/",
      },
    ],
    outcomes: {
      tag: "OUTCOMES",
      title: ["What the supply chain gets", "when the pass expires"],
      accentFrom: 1,
      sub: "Three consequences of granting a partner an application rather than a route into the network that holds it.",
      artifact: "master-switch",
      side: "left",
      items: [
        {
          Icon: UsersThree,
          title: "Partners, governed",
          body: "Distributors work on their own hardware under the company's policy, not under an exception to it.",
        },
        {
          Icon: EyeSlash,
          title: "Nothing to scan",
          body: "The SAP server has no public address left for an attacker to find, so the supply chain stops being the soft edge.",
        },
        {
          Icon: Fingerprint,
          title: "One device, one identity",
          body: "A credential that leaves the distributor it belongs to does not arrive anywhere useful.",
        },
      ],
    },
    metrics: [
      { label: "Distributors on unmanaged devices", value: "200+", cleared: false },
      { label: "Retailers served", value: "50,000", cleared: false },
      { label: "Dealers", value: "2,800", cleared: false },
      { label: "Share of national urea output", value: "13%", cleared: false },
      { label: "Deployment cost and time saved", value: "50%+", cleared: false },
    ],
    quote: {
      /* [CONFIRM — Shiba] the original reads "cover all of our based";
         corrected to "bases" as an obvious slip. Everything else,
         including the sentence structure, is the CISO's own.

         THE ROLE IS SOURCED, NOT INFERRED. An earlier read of the old
         landing page called the "— CISO" attribution fabricated; it is
         not. InstaSafe's own case-study PDF attributes this quote to
         the customer's CISO, so the role stands where every other
         story carries the generic descriptor. Still no company name. */
      text:
        "With cyberattacks targeting weak links in every company\u2019s supply chain, we had to make sure to cover all of our bases and secure our massive network of unprotected distributors. InstaSafe\u2019s SDP approach helped to make our SAP applications accessible only to authorised users, and also secured end-user devices through the Zero Trust Agent. A truly scalable cloud security solution",
      role: "CISO",
      org: "Chemical fertilisers",
    },
    related: [
      {
        title: "Manufacturing",
        href: "/industries/manufacturing/",
        kind: "industry",
        desc: "Plants, partners and business systems under one access policy.",
      },
      {
        title: "Third-party access",
        href: "/solutions/third-party-access/",
        kind: "solution",
        desc: "Distributors and vendors get one application on a grant that ends.",
      },
      {
        title: "Secure cloud access",
        href: "/solutions/secure-cloud-access/",
        kind: "solution",
        desc: "The same policy whether the workload sits in a data centre or a cloud.",
      },
      /* Added 2026-09-05 with the industry story bands. Manufacturing
         meets this story as a dealer network; a B2B commerce team meets
         the identical problem as the partner portal question. Two
         sectors, one customer. */
      { title: "Fintech", href: "/industries/fintech/", kind: "industry", desc: "Payment infrastructure and engineering access under NPCI and PCI DSS." },
    ],
    docs: [
      { label: "Device binding", url: `${B}devicebinding` },
      { label: "Device posture", url: `${B}deviceposture` },
    ],
    cta: {
      title: "Let a partner in without letting them in.",
      emphasis: "without letting them in",
      sub: "Bring your riskiest third-party population. We will scope what they should reach and what happens to the rest.",
    },
  },

  /* ══════════════════════════════════════════════════════════
     6 · ERP ACCESS — case2Data. The consolidation story: SAP in a
     public cloud, two web apps on the floor, and an OpenVPN in
     between that had become the management problem.
     ══════════════════════════════════════════════════════════ */
  "/case-studies/Zero-trust-for-ERP-Access": {
    path: "/case-studies/Zero-trust-for-ERP-Access",
    slug: "Zero-trust-for-ERP-Access",
    sector: ["manufacturing"],
    useCases: ["sap-erp", "third-party", "device-trust"],
    headline: "Cloud ERP and on-floor web apps, granted from one place.",
    highlight: "from one place",
    summary:
      "A confectionery and snacks manufacturer retired an OpenVPN and put its cloud-hosted ERP and its on-premise web applications behind a single access console.",
    images: {
      hero: {
        src: "/case-studies/erp-access/hero.webp",
        focus: [58, 50],
        alt: "Store assistant at a counter terminal in a snacks shop",
      },
      situation: {
        src: "/case-studies/erp-access/situation.webp",
        focus: [43, 45],
        alt: "Operator checking foil packets on a snacks-factory conveyor",
      },
      detail: {
        src: "/case-studies/erp-access/detail.webp",
        focus: [33, 56],
        alt: "Tablet held at a shop back-office desk",
      },
    },
    profile: {
      sector: "Confectionery and snacks manufacturing",
      footprint: "Retail chain, restaurants and SAP consultants",
      geography: "Tier 1 and tier 2 cities in India, exporting widely",
      deployment: "hybrid",
      products: [
        { label: "Zero Trust Application Access", href: "/zero-trust-application-access/" },
        { label: "Device Binding", href: "/zero-trust-features/device-binding/" },
        { label: "Contextual Access", href: "/platform/contextual-access/" },
      ],
    },
    situation: [
      "The customer is one of India's leading sweets and snacks manufacturers, running its own retail chain and a range of restaurants across tier 1 and tier 2 cities, with exports to a long list of countries.",
      "Its ERP moved to a public cloud while two web applications stayed in the data centre, and both were reached through an OpenVPN. That arrangement worked, and it was also the thing making every change slow: a move between on-premise and cloud meant re-doing the access rather than re-pointing it.",
      "Retail stores needed encrypted access to the ERP modules, the two on-premise web applications had to be secured the same way, and the SAP consultants working alongside the company needed a role rather than a general entry.",
    ],
    inTheWay: [
      {
        k: "Rigid path",
        Icon: PlugsConnected,
        text: "A move between on-premise and cloud changed more than where an application lived: how people reached it had to be rebuilt as well.",
      },
      {
        k: "Stores to cloud",
        Icon: CloudCheck,
        text: "Every retail store needed encrypted access to the ERP modules hosted in a public cloud.",
      },
      {
        k: "Apps left behind",
        Icon: Database,
        text: "Two web applications stayed in the data centre and had to be governed the same way as the cloud ones.",
      },
      {
        k: "Consultants",
        Icon: UsersThree,
        text: "External SAP consultants needed application access scoped to their role, not a general-purpose login.",
      },
    ],
    putInPlace: [
      {
        k: "One console",
        text: "Cloud and on-premise applications are published and granted from the same place, so a workload that moves does not need its access rebuilt.",
        href: "/zero-trust-application-access/",
      },
      {
        k: "Device binding",
        text: "Accounts are tied to registered devices and checked against several system parameters before a session opens.",
        href: "/zero-trust-features/device-binding/",
      },
      {
        k: "Roles across domains",
        text: "Policies are written per role for users spanning multiple domains and for third-party agents, rather than per network segment.",
        href: "/platform/contextual-access/",
      },
    ],
    outcomes: {
      tag: "OUTCOMES",
      title: ["What consolidation buys", "when the estate is split"],
      accentFrom: 1,
      sub: "Three consequences of putting one access layer under both halves of a hybrid estate instead of one tool per half.",
      artifact: "platform-cutaway-tower",
      side: "right",
      items: [
        {
          Icon: Eye,
          title: "Traffic you can see",
          body: "Third-party users and SAP consultants show up in the same view as everyone else.",
        },
        {
          Icon: Devices,
          title: "Devices accounted for",
          body: "Device binding and system checks decide whether a machine is fit to open a session.",
        },
        {
          Icon: SlidersHorizontal,
          title: "Who reaches what",
          body: "Access is stated per role in one console, so the answer is a policy rather than an archaeology exercise.",
        },
      ],
    },
    metrics: [{ label: "Countries with a presence", value: "80+", cleared: false }],
    quote: {
      text:
        "With retail and FMCG based chains increasingly being targeted by malicious actors, it was necessary for us to follow an integrated, simplified approach to security. With InstaSafe, access to our SAP modules as well as our on-prem web apps was secured with a single solution, and management of access with one dashboard has made the entire security experience cost effective and seamless",
      role: "IT leadership",
      org: "Confectionery and snacks manufacturing",
    },
    related: [
      {
        title: "Manufacturing",
        href: "/industries/manufacturing/",
        kind: "industry",
        desc: "Plants, retail sites and business systems under one access policy.",
      },
      {
        title: "VPN alternative",
        href: "/solutions/vpn-alternative/",
        kind: "solution",
        desc: "Retire the concentrator application by application, rollback intact.",
      },
      {
        title: "Secure remote access",
        href: "/solutions/secure-remote-access/",
        kind: "solution",
        desc: "Employees, consultants and stores on one governed path.",
      },
      /* Added 2026-09-05 with the industry story bands. The customer is
         a manufacturer that runs its own retail chain, and it is the
         CHAIN that this story is about — so the retail page carries it
         inline and it links back. */
      {
        title: "Retail",
        href: "/industries/retail/",
        kind: "industry",
        desc: "Chain stores reaching a cloud ERP, with the concentrator between them retired.",
      },
    ],
    docs: [
      { label: "Architecture", url: `${B}002-architecture` },
      { label: "Device binding", url: `${B}devicebinding` },
    ],
    cta: {
      title: "Put both halves of your estate behind one console.",
      emphasis: "one console",
      sub: "Bring a workload that is halfway to the cloud. We will show you what the access looks like before and after it finishes moving.",
    },
  },

  /* ══════════════════════════════════════════════════════════
     7 · ON-PREMISE FOR GOVERNMENT ENTERPRISES — case7Data. A
     public-sector insurer, and the only story in the set where the
     whole stack — controller, gateway and MFA — sits inside the
     customer's own data centre. That constraint is the story, which
     is why the artifact is the boundary.

     ▸ MERGED 2026-09-05 ◂ with InstaSafe's own case-study PDF, pp.7–8
     ("Strengthening Zero Trust Access for a Leading BFSI
     Organization"). Confirmed by the user as THE SAME CUSTOMER as the
     2019-era page — a government-owned insurer, which the PDF files
     under BFSI and the old page under public sector. The PDF is the
     newer and fuller write-up, so the Active Directory integration,
     the time windows, the application-level visibility, the two-device
     policy, the application filtering, the SIEM export and the
     configured DC-DR pair come from it. Nothing the old page named was
     dropped, and no new section was added: the existing rows were
     extended. Story 8 (pp.9–10 of the same PDF) is a DIFFERENT
     customer — a private life insurer. See its note.

     ▸ ONE CLAIM DROPPED, TWICE ◂ the old page listed "overlay
     protection" alongside clipboard and download control, and the PDF
     goes further — "prevention of screen capture, screen recording and
     unauthorized printing". THIS SITE MAKES NO SCREENSHOT-BLOCKING
     CLAIM ON ANY PAGE, so neither wording appears here in any form.
     What the row names is what /platform/endpoint-controls documents:
     clipboard control, download control, application filtering and the
     identifying watermark over on-screen content — and it stops there.

     ▸ THE ~1,00,000 FIGURE IS PARKED ◂ the PDF's user count corroborates
     the old page's headcount. Both sit in `metrics` with
     `cleared: false` and nothing renders either. [CONFIRM — Shiba]
     before any flag flips.
     ══════════════════════════════════════════════════════════ */
  "/case-studies/Zero-trust-On-Premise-for-Government-enterprises": {
    path: "/case-studies/Zero-trust-On-Premise-for-Government-enterprises",
    slug: "Zero-trust-On-Premise-for-Government-enterprises",
    sector: ["public-sector", "bfsi"],
    useCases: ["on-premise", "mfa", "device-trust", "remote-access"],
    headline: "Contextual access and MFA, inside their own data centre.",
    highlight: "inside their own data centre",
    summary:
      "A public-sector insurer put role-, device- and time-aware access in front of its applications, with multi-factor authentication built in and the entire stack running on its own hardware.",
    images: {
      hero: {
        src: "/case-studies/government/hero.webp",
        focus: [46, 44],
        alt: "Employee carrying a file through a public-office hall",
      },
      situation: {
        src: "/case-studies/government/situation.webp",
        focus: [46, 41],
        alt: "Engineer at an open equipment rack in a data-centre aisle",
      },
      detail: {
        src: "/case-studies/government/detail.webp",
        focus: [33, 45],
        alt: "Hardware key set down beside a keyboard on an office desk",
      },
    },
    profile: {
      sector: "Public-sector insurance",
      footprint: "Head office, branch offices and a national agent network",
      geography: "Across India",
      deployment: "on-premise",
      products: [
        { label: "Multi-Factor Authentication", href: "/multifactor-authentication/" },
        { label: "Contextual Access", href: "/platform/contextual-access/" },
        { label: "Endpoint Controls", href: "/platform/endpoint-controls/" },
      ],
    },
    situation: [
      "The customer is one of the largest public-sector insurance companies in India, working through a national network of branch offices and agents.",
      "The work is financial and regulated: RBI and IRDAI guidance sits over it, alongside the organisation's own security policy. So the requirement was written tightly. Access to an application had to depend on who was asking, what role they held, which device they were on and what time it was, and it had to be backed by multi-factor authentication with a wide choice of factors, since not every user carries the same thing. A reviewer also had to be able to see, afterwards, who reached what.",
      "The last condition ruled out most of the market. The solution had to be installed as an on-premise deployment inside the organisation's own private data centres, with nothing about the decision leaving the building. It also had to stand up across a data centre and a disaster-recovery site, because for an insurer of this size access failing is work stopping.",
    ],
    inTheWay: [
      {
        k: "Context required",
        Icon: SlidersHorizontal,
        text: "Access had to be decided on user identity, role, device and time of access together, not on network location.",
      },
      {
        k: "Device state",
        Icon: Gauge,
        text: "A device's security posture had to be verified before access was granted, every time: its operating-system version, and whether antivirus was present and current.",
      },
      {
        k: "Many factors",
        Icon: Fingerprint,
        text: "Authentication had to cover one-time codes, time-based codes, fingerprint and face, hardware tokens and push, because the user base is not uniform.",
      },
      {
        k: "Data at the edge",
        Icon: Export,
        text: "A granted application still put financial and customer records on an endpoint, and the ways they left it had to be closed off.",
      },
      {
        k: "Evidence for the review",
        Icon: Eye,
        text: "Access had to be visible centrally and traceable afterwards, in a form the organisation's auditors and regulators already read.",
      },
      {
        k: "Their own racks",
        Icon: Vault,
        text: "The whole solution had to be installed inside the organisation's private data centres, not consumed as a service. It also had to be mirrored to a disaster-recovery site, because access could not stop when one room did.",
      },
    ],
    putInPlace: [
      {
        k: "MFA inbuilt",
        text: "One-time and time-based codes, biometrics, hardware tokens and FIDO, speaking SAML, RADIUS and TACACS, applied to every user rather than to an administrative few.",
        href: "/multifactor-authentication/",
      },
      {
        k: "Posture checked",
        text: "A session opens only after the device's antivirus state and operating-system version have been read against the policy.",
        href: "/zero-trust-features/device-posture-check/",
      },
      {
        k: "Device bound",
        text: "Accounts are tied to registered hardware: one corporate laptop and one registered mobile per user, identified by machine and processor identifiers rather than by a name a user types.",
        href: "/zero-trust-features/device-binding/",
      },
      {
        k: "Directory-backed",
        text: "Identities come from the organisation's own Active Directory, so joining, moving and leaving stay one process and the access layer keeps no second list of people.",
        href: "/platform/iam/",
      },
      {
        k: "Granular policy",
        text: "Access is granted per user, per group and per role, and a user is shown only the applications granted to them; the rest are neither listed nor reachable.",
        href: "/platform/contextual-access/",
      },
      {
        k: "Inside the window",
        text: "Policies carry a time restriction as well as a role, so access to an application is open during the hours the business says it should be and closed outside them.",
        href: "/platform/contextual-access/",
      },
      {
        k: "Controls in session",
        text: "Clipboard control, download control, application filtering and an identifying watermark over on-screen content apply inside the session, so a granted application is not automatically an exportable one.",
        href: "/platform/endpoint-controls/",
      },
      {
        k: "Logged for audit",
        text: "Every decision is written as a typed event and exported to the SIEM the security team already runs, which is what turns real-time monitoring into an audit that can be answered later.",
        href: "/platform/trust-engine/",
      },
      {
        k: "On their hardware",
        text: "Controller, gateway and the MFA service all run inside the customer's own data centre, with no dependency on ours. The same stack runs again on a configured disaster-recovery site, so a failover does not take access with it.",
        href: "/zero-trust-network-access/",
      },
    ],
    outcomes: {
      tag: "OUTCOMES",
      title: ["What stays inside the boundary", "when the whole stack does"],
      accentFrom: 1,
      sub: "Three consequences of deploying the policy engine, the gateway and the second factor on the customer's own hardware.",
      artifact: "hdr-government",
      side: "left",
      items: [
        {
          Icon: Certificate,
          title: "The record stays too",
          body: "Identity, device and time decide each session, and the log of that decision reaches the organisation's own SIEM. An audit is answered from inside the boundary rather than reconstructed afterwards.",
        },
        {
          Icon: ArrowsClockwise,
          title: "Built for uptime",
          body: "The design runs across a configured data centre and disaster-recovery pair with automatic failover. That is the part a regulator asks about, and the part a working day depends on.",
        },
        {
          Icon: GitMerge,
          title: "One system, not three",
          body: "MFA, contextual policy and the endpoint controls are one platform, so there is no third-party integration to procure, patch and explain, and growth is a configuration change in the same racks.",
        },
      ],
    },
    metrics: [
      { label: "Employees", value: "100,000+", cleared: false },
      { label: "Branch offices", value: "2,000+", cleared: false },
      { label: "Insurance agents", value: "1.2 million", cleared: false },
      { label: "Stated scale ceiling", value: "50,000 users", cleared: false },
      /* From the 2026 case-study PDF, p.7 — the same customer's user
         count, corroborating the headcount above. Parked like the rest. */
      { label: "Users on the deployment", value: "~100,000", cleared: false },
    ],
    quote: {
      text:
        "InstaSafe is one comprehensive Zero Trust solution that combines contextual access, endpoint controls, MFA with detailed analytics and reporting feature. On-premise deployment process is smooth. Easy to scale solution with no latency issues",
      role: "IT leadership",
      org: "Public-sector insurance",
    },
    related: [
      {
        title: "Government & PSU",
        href: "/industries/government-psu/",
        kind: "industry",
        desc: "Sovereign deployments, audit trails and access that survives a review.",
      },
      {
        title: "Insurance",
        href: "/industries/insurance/",
        kind: "industry",
        desc: "Agents, branches and policy systems under one access decision.",
      },
      {
        title: "Compliance & audit",
        href: "/solutions/compliance/",
        kind: "solution",
        desc: "What gets logged, and how it reaches the SIEM you already run.",
      },
      {
        title: "Privileged access",
        href: "/solutions/privileged-access/",
        kind: "solution",
        desc: "Phishing-resistant factors in front of the accounts that matter most.",
      },
    ],
    docs: [
      { label: "Clipboard control", url: `${B}clipboardcontrol` },
      { label: "On-premise deployment", url: `${ENT}deployment/` },
    ],
    cta: {
      title: "Run the whole stack inside your own boundary.",
      emphasis: "your own boundary",
      sub: "Controller, gateway and MFA on your hardware, in your data centre. A 30-minute walkthrough of what that deployment actually involves.",
    },
  },

  /* ══════════════════════════════════════════════════════════
     8 · PRIVATE LIFE INSURANCE — the eighth story, and the first
     that did not come from the 2019-era site. Source: InstaSafe's
     own case-study PDF, pp.9–10 ("Enabling Secure and Compliant
     Access for a Leading Private Life Insurance Provider").

     ▸ IT IS NOT THE PSU INSURER ◂ story 7 is a public-sector,
     government-owned insurer; this is a private life insurer, a
     different customer with a different deployment. The two are kept
     apart deliberately: /industries/government-psu keeps story 7,
     /industries/insurance takes this one.

     ▸ THE ARTIFACT IS THE MFA ENGINE ◂ free in this cluster, and the
     right noun: what the three outcomes share is the SECOND FACTOR AT
     THE ENDPOINT — the check moved in front of the Windows sign-in
     rather than being left to the applications behind it. See
     docs/three-outcomes-rule.md.

     ▸ THE ~9,000 FIGURE IS PARKED ◂ same rule as every other count on
     these pages: it sits in `metrics` with `cleared: false` and
     nothing renders it. [CONFIRM — Shiba] before any flag flips.
     ══════════════════════════════════════════════════════════ */
  "/case-studies/zero-trust-for-life-insurance": {
    path: "/case-studies/zero-trust-for-life-insurance",
    slug: "zero-trust-for-life-insurance",
    sector: ["bfsi"],
    useCases: ["mfa", "device-trust", "remote-access"],
    headline: "The second factor starts at the Windows login.",
    highlight: "at the Windows login",
    summary:
      "A private life insurer put multi-factor authentication in front of the desktop sign-in as well as the applications behind it, and let only registered, checked devices reach either.",
    images: {
      hero: {
        src: "/case-studies/life-insurance/hero.webp",
        focus: [44, 45],
        alt: "Advisor with two customers in an insurance branch meeting bay",
      },
      situation: {
        src: "/case-studies/life-insurance/situation.webp",
        focus: [47, 49],
        alt: "Employee opening a laptop at a home desk",
      },
      detail: {
        src: "/case-studies/life-insurance/detail.webp",
        focus: [47, 45],
        alt: "Phone held beside a laptop screen, identity card nearby",
      },
    },
    profile: {
      sector: "Private life insurance",
      footprint: "Branch offices and a distributed workforce",
      geography: "Across India",
      deployment: "on-premise",
      products: [
        { label: "MFA for Windows Login", href: "/multifactor-authentication/windows-login/" },
        { label: "Multi-Factor Authentication", href: "/multifactor-authentication/" },
        { label: "Device Binding", href: "/zero-trust-features/device-binding/" },
      ],
    },
    situation: [
      "The customer is one of India's leading private life insurers, working through branch offices and a workforce that reaches policy, servicing and claims applications from wherever the day starts.",
      "Insurance is regulated work. IRDAI guidance and the insurer's own security policy expect strong identity controls, a traceable record of who reached what, and continuity that survives the loss of a site. The access model had to carry all three without making an ordinary morning harder.",
      "The gap it wanted closed sat before the applications. A working password on an unregistered laptop was still enough to open a Windows desktop, and everything that desktop could reach afterwards.",
    ],
    inTheWay: [
      {
        k: "The login itself",
        Icon: Key,
        text: "Strong authentication had to cover the endpoint sign-in, not only the applications opened after it.",
      },
      {
        k: "Trusted devices",
        Icon: Devices,
        text: "Access was to come from registered, compliant machines rather than from anything holding a valid credential.",
      },
      {
        k: "One directory",
        Icon: IdentificationCard,
        text: "Whatever went in had to read from the Active Directory already in use, not keep a second list of people alongside it.",
      },
      {
        k: "Continuity",
        Icon: Vault,
        text: "The access layer had to run across the data centre and its disaster-recovery site, because access failing is work stopping.",
      },
    ],
    putInPlace: [
      {
        k: "MFA at the desktop",
        text: "The Windows sign-in asks for a second factor, so the check happens before the desktop opens rather than at the first application after it.",
        href: "/multifactor-authentication/windows-login/",
      },
      {
        k: "Factors across apps",
        text: "The same second factor covers the business applications behind the login, configured once rather than integration by integration.",
        href: "/multifactor-authentication/",
      },
      {
        k: "Registered devices",
        text: "An account is tied to the hardware it was registered on, so a credential that leaves the person it belongs to does not arrive anywhere useful.",
        href: "/zero-trust-features/device-binding/",
      },
      {
        k: "Posture read first",
        text: "Operating-system state and security compliance are read before a session opens, every time, not at enrolment only.",
        href: "/zero-trust-features/device-posture-check/",
      },
      {
        k: "Application by application",
        text: "A user sees and opens the applications explicitly granted to them; the rest are not listed and not reachable.",
        href: "/platform/contextual-access/",
      },
      {
        k: "The directory stays the source",
        text: "Identities come from the organisation's Active Directory, so joining, moving and leaving remain one process rather than two.",
        href: "/platform/iam/",
      },
      {
        k: "Two sites, one policy",
        text: "The deployment runs across the customer's data centre and its disaster-recovery site, so access does not depend on one room staying up.",
        href: "/zero-trust-network-access/",
      },
    ],
    outcomes: {
      tag: "OUTCOMES",
      title: ["What changes when the check", "starts at the sign-in"],
      accentFrom: 1,
      sub: "Three consequences of putting the second factor in front of the desktop rather than in front of the applications alone.",
      artifact: "mfa-everywhere",
      side: "right",
      items: [
        {
          Icon: Fingerprint,
          title: "The desktop is a checkpoint",
          body: "Endpoint sign-in stops being the one door in the estate with a single lock on it.",
        },
        {
          Icon: Devices,
          title: "Only known hardware",
          body: "A registered machine in a state the policy accepts is the condition for a session, so a valid password on an unknown laptop goes nowhere.",
        },
        {
          Icon: ArrowsClockwise,
          title: "Access survives a site",
          body: "The deployment spans the data centre and its recovery site, so a failover does not take sign-in with it.",
        },
      ],
    },
    metrics: [{ label: "Users", value: "~9,000", cleared: false }],
    quote: {
      /* Unattributed in the source PDF — no name and no role given — so
         the generic descriptor stands rather than an invented title. */
      text:
        "InstaSafe helped us strengthen our access security without adding complexity for our users. The seamless integration with our existing infrastructure, combined with strong identity and device-based controls, enabled us to enhance security while meeting our compliance and business continuity objectives.",
      role: "IT leadership",
      org: "Private life insurance",
    },
    related: [
      {
        title: "Insurance",
        href: "/industries/insurance/",
        kind: "industry",
        desc: "Agents, branches and policy systems under one access decision.",
      },
      {
        title: "MFA for Windows Login",
        href: "/multifactor-authentication/windows-login/",
        kind: "platform",
        desc: "The second factor at the desktop sign-in, before the session exists.",
      },
      {
        title: "Compliance & audit",
        href: "/solutions/compliance/",
        kind: "solution",
        desc: "What gets logged, and how it reaches the SIEM you already run.",
      },
      {
        title: "Secure remote access",
        href: "/solutions/secure-remote-access/",
        kind: "solution",
        desc: "Branch, home and field on one governed path into the same applications.",
      },
    ],
    docs: [
      { label: "Configuring MFA", url: `${B}mfa-configure` },
      { label: "Device binding", url: `${B}devicebinding` },
    ],
    cta: {
      title: "Put the second factor in front of the login.",
      emphasis: "in front of the login",
      sub: "A 30-minute walkthrough of what MFA at the Windows sign-in looks like on your own endpoints, and what it costs a user each morning.",
    },
  },
};

/** Hub order — the order the eight cards appear in before any filter
    is applied. Not alphabetical and not the old site's: it opens on
    the two sectors most readers arrive from, and closes on the
    on-premise story, which is the one that answers "can we run this
    ourselves" and is worth landing on. The life-insurance story sits
    directly before it: both are insurers and both are self-hosted, so
    the two on-premise proofs read as a pair rather than as one
    outlier at the end. */
export const STORY_ORDER: string[] = [
  "/case-studies/Zero-trust-for-banking",
  "/case-studies/Zero-trust-for-IT-sector",
  "/case-studies/Zero-trust-for-SAP-Access",
  "/case-studies/Zero-trust-for-ERP-Access",
  "/case-studies/Zero-trust-for-logistics",
  "/case-studies/Zero-trust-for-real-estate",
  "/case-studies/zero-trust-for-life-insurance",
  "/case-studies/Zero-trust-On-Premise-for-Government-enterprises",
];

export const STORIES = STORY_ORDER.map((p) => CASE_STUDY[p]);
