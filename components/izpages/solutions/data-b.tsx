"use client";
import type { SolutionBodies, RelatedLink } from "./solutions-types";
import {
  Buildings,
  ClipboardText,
  Clock,
  Database,
  Export,
  Eye,
  EyeSlash,
  FileText,
  Fingerprint,
  GitBranch,
  Headset,
  HouseLine,
  Key,
  Laptop,
  Lock,
  Phone,
  Prohibit,
  Scales,
  ShieldCheck,
  Stamp,
  Timer,
  UsersThree,
  WifiHigh,
} from "@phosphor-icons/react";

/* ============================================================
   BUILD LANE B — pages 6–10 of docs/solution-pages-build-plan.md.

     6  /solutions/devops-security
     7  /solutions/secure-voip
     8  /solutions/hybrid-work
     9  /solutions/privileged-access
    10  /solutions/compliance

   Copy source: docs/content/InstaSafe_Content_Master_Vol2_Solutions.md
   §6–§10, and nothing else. Every block the master holds for a page
   lands here in the plan's section order.

   WHAT IS DELIBERATELY MISSING. The master carries three bracketed
   markers, and a bracket is an instruction not to publish:

     · compliance / DPDP row      "[Legal review before specific
                                   compliance claims]" — the row states
                                   what the architecture does and makes
                                   no compliance claim at all.
     · compliance / residency FAQ "[CONFIRM hosting specifics]" — the
                                   answer covers the split plane and
                                   geofencing, which are architecture,
                                   and sends deployment questions to a
                                   demo. Same shape as the industry
                                   pages' DEPLOYMENT_ANSWER.
     · privileged / break-glass   "[CONFIRM mechanics — Product]" — the
                                   answer says emergency flows are
                                   defined in policy, and stops there.

   Numbers are platform capability facts only (202 event types, 11
   reports, 7 export formats, 6 MFA methods). Never customer counts,
   device counts, or a duration nobody has measured.

   ▸ TO EDIT ◂ these are DATA. Section kinds and their props live in
   solutions-types.ts; the renderer is SolutionPage.tsx.
   ============================================================ */

/* ---------- related links, written once, reused across pages ---------- */
const R = {
  ztaa: {
    title: "Zero Trust Application Access",
    href: "/zero-trust-application-access/",
    kind: "platform",
    desc: "SSH, web tools, RDP and databases brokered through one portal.",
  },
  ztna: {
    title: "Zero Trust Network Access",
    href: "/zero-trust-network-access/",
    kind: "platform",
    desc: "Network-layer access for thick clients and protocols a portal cannot broker.",
  },
  databaseAccess: {
    title: "Secure Database Access",
    href: "/solutions/database-access/",
    kind: "solution",
    desc: "Identity-bound, logged sessions instead of a shared connection string.",
  },
  privileged: {
    title: "Privileged Access",
    href: "/solutions/privileged-access/",
    kind: "solution",
    desc: "Recorded, step-up-gated, time-boxed access for the accounts that can break everything.",
  },
  endpointControls: {
    title: "Endpoint Controls",
    href: "/platform/endpoint-controls/",
    kind: "platform",
    desc: "Copy, download, print and screenshot decided inside the session, not at the door.",
  },
  bpo: {
    title: "BPO & Contact Centres",
    href: "/industries/bpo/",
    kind: "industry",
    desc: "Agent seats, client segregation and voice: the contact-centre shape of all this.",
  },
  privacy: {
    title: "Privacy First",
    href: "/why-instasafe-zero-trust/",
    kind: "resource",
    desc: "Traffic flows direct between your people and your applications, never through our machines.",
  },
  vpnAlternative: {
    title: "VPN Alternative",
    href: "/solutions/vpn-alternative/",
    kind: "solution",
    desc: "What replaces the concentrator, and what you get to retire when it goes.",
  },
  byod: {
    title: "BYOD Security",
    href: "/solutions/byod/",
    kind: "solution",
    desc: "Personal devices with real session controls, not an exception agreed over email.",
  },
  alwaysOn: {
    title: "Always-On",
    href: "/zero-trust-features/always-on/",
    kind: "platform",
    desc: "The connection that comes up at boot, so nobody has to remember to be secure.",
  },
  contextual: {
    title: "Contextual Access",
    href: "/platform/contextual-access/",
    kind: "platform",
    desc: "Time, geography, network and device as conditions on every request.",
  },
  mfa: {
    title: "Multi-Factor Authentication",
    href: "/multifactor-authentication/",
    kind: "platform",
    desc: "Six factor types, and the profiles that decide which ones a group has to pass.",
  },
  trustEngine: {
    title: "Trust Engine",
    href: "/platform/trust-engine/",
    kind: "platform",
    desc: "Where the signals become a decision, and get re-decided while the session runs.",
  },
  trustCenter: {
    title: "Trust Center",
    href: "/security/",
    kind: "resource",
    desc: "Certifications, architecture notes, and the clause-by-clause framework mappings.",
  },
  banking: {
    title: "Banking",
    href: "/industries/banking/",
    kind: "industry",
    desc: "RBI expectations, core-banking access and branch fleets.",
  },
  nbfc: {
    title: "NBFC",
    href: "/industries/nbfc/",
    kind: "industry",
    desc: "Bank-grade rules met by a lean team, with field-force access to match.",
  },
  insurance: {
    title: "Insurance",
    href: "/industries/insurance/",
    kind: "industry",
    desc: "Agents, TPAs and policyholder data on devices you do not own.",
  },
} satisfies Record<string, RelatedLink>;

export const BODIES_B: SolutionBodies = {
  /* ═══════════════════════ 6 · DEVOPS SECURITY ═══════════════════════ */
  "/solutions/devops-security": {
    hero: {
      eyebrow: "DEVOPS SECURITY",
      h1: "Secure the pipeline without slowing the pipeline.",
      highlight: "without slowing the pipeline",
      sub: "SSH, repos, CI/CD, ticketing, staging: least-privilege access that developers don't feel and attackers can't find.",
      art: {
        slug: "devops-security",
        show: 0.84,
        layout: "wide",
        alt: "An engineer at a laptop, the pipeline drawn above him from code to build, test, security scan and deploy, with brokered access to cloud, containers, infrastructure and code repositories.",
      },
    },
    sections: [
      {
        kind: "answer",
        variant: "proof",
        eyebrow: "developer access",
        heading: "A dev toolchain is a",
        headingEmphasis: "breach map.",
        answer:
          "Source code sits in Git, deploy keys sit in the CI/CD servers that build and ship your software, and server access runs over SSH. Historically all of it has been reachable from the internet, because developer friction is the one cost engineering leaders refuse to pay.",
        points: [
          {
            title: "The tools go dark",
            body: "Git, Jenkins, Jira, WordPress and the staging estate sit behind gateways with no public address, so a scan of your ranges finds nothing to attack.",
          },
          {
            title: "The workflow does not change",
            body: "Developers reach them through the same terminal commands and the same browser tabs as before: the portal brokers SSH and web access transparently.",
          },
          {
            title: "The checks ride along",
            body: "Multi-factor authentication and device posture are verified on the request rather than performed as a login ritual, so nobody feels them.",
          },
          {
            title: "Production is not next door to staging",
            body: "Each environment becomes a separately-policied tile rather than an adjacent host, so reaching one says nothing about reaching the other.",
          },
        ],
        long: [
          "The result at many companies is a set of decisions nobody wrote down: Jenkins on a public IP \"temporarily\", SSH open to the world \"with keys, so it's fine\", and staging environments nobody remembers exposing.",
        ],
        slot: { kind: "plate", slug: "dark-pipeline" },
      },
      {
        kind: "keyed",
        layout: "grid",
        heading: "What the portal",
        emphasis: "actually covers.",
        rows: [
          {
            k: "SSH",
            text: "Credentialed, policied, recorded access to servers, validated per request, with no standing open port.",
          },
          {
            k: "WEB & SAAS TOOLS",
            text: "Jira, GitLab, Jenkins, WordPress and internal web tools through the portal: invisible to the internet, gated on identity and context.",
          },
          {
            k: "RDP",
            text: "Windows build and admin boxes with single sign-on and MFA layered on, recorded where the access is privileged.",
          },
          {
            k: "DB ACCESS",
            text: "Direct policied access for the data layer. PostgreSQL, MSSQL and SQL Server are generally available; Oracle and Elasticsearch are in beta; ClickHouse and MongoDB are in alpha.",
          },
          {
            k: "SEGMENTATION",
            text: "App-specific tunnels: the intern's staging access and the SRE's production access are different policies, not different subnet hopes.",
          },
          {
            k: "PRIVACY FIRST",
            text: "Code and data flow direct, never through vendor infrastructure. For IP-sensitive teams this is the deciding line.",
          },
        ],
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["Ship at the same speed.", "Vanish from the internet."],
        accentFrom: 1,
        sub: "Three things change the week the toolchain moves behind the portal.",
        artifact: "devops-enclosure",
        side: "left",
        items: [
          {
            Icon: EyeSlash,
            title: "Nothing to scan",
            body: "The toolchain stops appearing on the internet, so the reconnaissance that precedes most attacks returns nothing.",
          },
          {
            Icon: GitBranch,
            title: "Workflow intact",
            body: "Least privilege arrives without changing a command a developer already types.",
          },
          {
            Icon: FileText,
            title: "Replayable record",
            body: "Privileged activity is logged and recorded, and exports to the SIEM (the security monitoring platform your analysts already watch).",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "Why does developer access need securing separately?",
            a: "CI/CD tools hold source code, deploy keys and infrastructure credentials, which makes them both valuable and vulnerable, and they have historically been left reachable from the internet. The answer is the same three moves every time: hide them, gate every request on identity and device, and log what happens.",
          },
          {
            q: "What should IT consider for contractor developers?",
            a: "Give controlled access to named applications with copying and downloading blocked, approve the device before it connects, keep the tools invisible to anyone without a grant, and retire the VPN that would otherwise hand a contractor the network.",
          },
          {
            q: "How does InstaSafe help?",
            a: "One portal: controlled per-application access, tools that never appear on the public internet, and a single place where entitlements and sessions are granted, watched and removed.",
          },
          {
            q: "ZTAA or ZTNA for a dev team?",
            a: "ZTAA covers most of it. SSH, web tools, RDP and database access all arrive through the portal. ZTNA is for the edge cases: thick clients and protocols the portal does not broker.",
          },
        ],
      },
      { kind: "related", links: [R.ztaa, R.databaseAccess, R.privileged, R.endpointControls] },
      {
        kind: "cta",
        title: "Bring one repo, one build server,",
        emphasis: "one production host.",
        sub: "We'll broker access to all three in the demo, then read back what the log says about it.",
      },
    ],
  },

  /* ═══════════════════════ 7 · SECURE VOIP ═══════════════════════ */
  "/solutions/secure-voip": {
    hero: {
      eyebrow: "SECURE VOIP",
      h1: "Voice is traffic too. Secure it without strangling it.",
      highlight: "without strangling it",
      sub: "Remote VoIP that doesn't backhaul, doesn't jitter, and doesn't route your calls through anyone else's infrastructure.",
      art: {
        slug: "secure-voip",
        layout: "wide",
        alt: "A man on a headset takes a video call while the encrypted voice path runs straight out to the people he is calling instead of through a concentrator.",
      },
    },
    sections: [
      {
        kind: "answer",
        variant: "band",
        eyebrow: "voice on the network",
        heading: "Voice punishes",
        headingEmphasis: "backhaul.",
        answer:
          "VoIP (voice over IP, the phone system that runs on your network instead of a phone line) is the workload a VPN handles worst. Voice is brutally sensitive to delay: sending call traffic back through a concentrator and out again adds the lag and jitter users hear immediately, disconnect-and-reconnect cycles drop calls outright, and call quality sits at the mercy of whatever else shares the tunnel.",
        points: [
          {
            title: "Leaving it exposed is not the alternative",
            body: "Telephony systems are actively attacked for toll fraud and for interception, so an open PBX is the more expensive option, just later.",
          },
          {
            title: "The infrastructure goes dark",
            body: "The voice estate stops being addressable from the internet, the same way every other application behind the portal does.",
          },
          {
            title: "Direct, and per session",
            body: "Authenticated users and devices get their own tunnel straight to your voice infrastructure with no hairpin through a concentrator, which is why the latency case here is architectural rather than a tuning exercise.",
          },
          {
            title: "The gate sits at registration",
            body: "MFA and device checks run before a softphone registers, so a stolen extension is not a working one.",
          },
          {
            title: "Privacy First counts double here",
            body: "Call traffic never transits vendor machines, because there is no vendor machine in the path.",
          },
        ],
        slot: {
          kind: "terminal",
          title: "a softphone registering",
          badge: "sip",
          lines: [
            { cmd: "REGISTER sip:neha.rao@pbx.internal" },
            { out: "identity: neha.rao · verified at the identity provider", tone: "ok" },
            { out: "device: approved handset · posture pass", tone: "ok" },
            { out: "second factor: passed", tone: "ok" },
            { out: "200 OK · registered · direct path, no concentrator", tone: "ok" },
            { out: "pbx.internal has no public address", tone: "dim" },
          ],
        },
      },
      {
        kind: "versus",
        id: "compare",
        heading: "A tunnel carrying voice, and",
        emphasis: "voice with its own path.",
        sub: "Both encrypt the call. Only one of them stops adding a hop to it.",
        label: "quick scan _ voice paths",
        usLabel: "InstaSafe direct",
        legacyLabel: "VPN for voice",
        rows: [
          {
            key: "Quality of service",
            value: "Voice gets its own per-session path; nothing else on the tunnel contends with it.",
            legacyValue: "At the mercy of whatever else is sharing the tunnel that day.",
            diff: true,
          },
          {
            key: "Call path",
            value: "Direct to your own voice infrastructure, with no hairpin.",
            legacyValue: "Backhauled to a concentrator, then back out again.",
            diff: true,
          },
          {
            key: "Privacy exposure",
            value: "Call traffic flows direct and never touches vendor machines.",
            legacyValue: "The call transits the vendor's path along with everything else.",
            diff: true,
          },
          {
            key: "Latency",
            value: "One fewer hop by design, so the case holds without tuning.",
            legacyValue: "Extra hops add delay that callers hear in the first sentence.",
            diff: true,
          },
          {
            key: "Disconnections",
            value: "No single tunnel to drop. Each session stands on its own.",
            legacyValue: "When the tunnel drops, the call ends with it.",
            diff: true,
          },
          {
            key: "User & device validation",
            value: "Both the person and the device are validated before registration.",
            legacyValue: "The tunnel authenticates once, then trusts whatever is behind it.",
            diff: true,
          },
          {
            key: "MFA",
            value: "A second factor is enforced on the access itself.",
            legacyValue: "A tunnel carries traffic; checking factors is not its job.",
          },
          {
            key: "IdP integration",
            value: "Registration is bound to the identity provider you already run.",
            legacyValue: "Voice users get managed alongside the tunnel, separately from everyone else.",
          },
        ],
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["Voice gets the security", "without the delay."],
        accentFrom: 1,
        sub: "What changes when the call path stops going through a concentrator.",
        artifact: "voip-session",
        side: "right",
        items: [
          {
            Icon: Phone,
            title: "Call quality survives",
            body: "Security stops being the thing users can hear, because the path got shorter rather than longer.",
          },
          {
            Icon: Prohibit,
            title: "Telephony goes dark",
            body: "The voice estate leaves the internet, and toll-fraud scanners find nothing to register against.",
          },
          {
            Icon: Headset,
            title: "Seats onboard normally",
            body: "Remote agents and contact-centre seats join like any other user, on the same policies and the same portal.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "Why not just run VoIP over the VPN we already have?",
            a: "The latency, the jitter and the dropped calls follow from sending voice to a concentrator and back out again, so tuning does not fix them. Every workload pays for that hop; voice is the one where people notice within a sentence.",
          },
          {
            q: "What exactly gets protected?",
            a: "Registration, and the call path to your own voice infrastructure. Both are direct, both are encrypted, and both are governed by the same policies as the rest of your applications.",
          },
          {
            q: "Does this fit a BPO or a contact centre?",
            a: "Yes. It pairs with time and geography context rules and with BYOD containment for agent seats. The BPO industry page covers the full shape.",
          },
        ],
      },
      { kind: "related", links: [
          { title: "Remote voice and apps for a global BPM workforce", href: "/case-studies/Zero-trust-for-IT-sector/", kind: "case study", thumb: "/case-studies/it-sector/hero.webp", desc: "Softphones, file share and intranet through one portal, clientless where staff sit on client sites." },R.ztna, R.bpo, R.privacy] },
      {
        kind: "cta",
        title: "Put a call through it,",
        emphasis: "then look at the log.",
        sub: "Book a demo and we'll register a softphone against your own voice infrastructure: gated, direct, and off the public internet.",
      },
    ],
  },

  /* ═══════════════════════ 8 · HYBRID WORK ═══════════════════════ */
  "/solutions/hybrid-work": {
    hero: {
      eyebrow: "HYBRID WORK",
      h1: "The office is a place again. It stopped being a perimeter.",
      highlight: "a place again",
      sub: "Same user, same laptop, Tuesday at HQ and Wednesday at home: same verification, same policy, same experience.",
      art: {
        slug: "hybrid-work",
        layout: "wide",
        alt: "A man works from a home desk with his dog asleep underneath, the same policy following him between home, the road and the office.",
      },
    },
    sections: [
      {
        kind: "answer",
        variant: "proof",
        eyebrow: "location as a signal",
        heading: "Inside the office was never",
        headingEmphasis: "a security control.",
        answer:
          "Hybrid work broke the last excuse for perimeter thinking. When the same person works inside and outside the office in the same week, \"inside means trusted\" produces the absurdity of strong checks on Wednesday and none at all on Tuesday.",
        points: [
          {
            title: "Location becomes a signal",
            body: "Zero Trust settles the contradiction by treating where somebody is as one more piece of context, so verification is identical everywhere.",
          },
          {
            title: "Policy can still use it",
            body: "Rules can act on location (geofencing, conditions on the office egress) without trusting it. Using a signal and believing it are different things.",
          },
        ],
        slot: { kind: "plate", slug: "work-in-bubble" },
      },
      {
        kind: "keyed",
        layout: "grid",
        heading: "What hybrid work",
        emphasis: "actually requires.",
        rows: [
          {
            k: "Consistent verification",
            Icon: Fingerprint,
            text: "Identity, device and context on every request, at HQ or at the kitchen table.",
          },
          {
            k: "No user ceremony",
            Icon: Clock,
            text: "Always-On connects at boot and single sign-on opens the day with one login, so security is ambient rather than performed.",
          },
          {
            k: "A personal-device path",
            Icon: Laptop,
            text: "The clientless BYOD lane exists on purpose, with session controls attached, instead of as an exception somebody agreed to once.",
          },
          {
            k: "Consistent experience",
            Icon: WifiHigh,
            text: "Direct connections mean home is not the slow option, and adoption follows experience far more reliably than it follows policy.",
          },
          {
            k: "One audit trail",
            Icon: FileText,
            text: "\"Where did the work happen\" becomes a report, and compliance stops caring about geography.",
          },
        ],
        footNote:
          "InstaSafe was recommended for remote-work security by DSCI and Gartner in 2020. This is the mature version of that story.",
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["One model for", "every place people work."],
        accentFrom: 1,
        sub: "What stops being true once location is a signal rather than a boundary.",
        artifact: "access-corridor-city",
        side: "left",
        items: [
          {
            Icon: Buildings,
            title: "Location stops deciding",
            body: "Security no longer depends on which side of a wall somebody happens to be sitting on.",
          },
          {
            Icon: ShieldCheck,
            title: "One access stack",
            body: "IT runs a single stack rather than an office stack and a separate remote stack that drift apart.",
          },
          {
            Icon: HouseLine,
            title: "Home equals desk",
            body: "The work-from-home experience matches the desk experience, because both take the same direct path.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "Is traffic from inside the office verified too?",
            a: "Yes, and that is the point. A request from a desk at HQ passes the same identity, device and context checks as a request from a kitchen table.",
          },
          {
            q: "Won't that add friction for office users?",
            a: "No. Always-On connects at boot and single sign-on opens the day with one login, so the verification is invisible. Context rules can also lighten the factor count on a trusted egress without removing the check.",
          },
          {
            q: "How is this different from what we set up for work-from-home in 2020?",
            a: "That was emergency VPN scaling: capacity bolted onto an architecture that assumed everyone would come back. This is the architecture the emergency showed was needed.",
          },
        ],
      },
      { kind: "related", links: [
          { title: "SAP and AutoCAD from every site, always on", href: "/case-studies/Zero-trust-for-real-estate/", kind: "case study", thumb: "/case-studies/real-estate/hero.webp", desc: "Sales teams and contractors connect at boot; one AutoCAD licence shared without sharing the machine." },R.vpnAlternative, R.byod, R.alwaysOn] },
      {
        kind: "cta",
        title: "One access model,",
        emphasis: "every place people work.",
        sub: "Book a demo and watch the same request verified from the office and from home: same policy, same record, same speed.",
      },
    ],
  },

  /* ═══════════════════════ 9 · PRIVILEGED ACCESS ═══════════════════════ */
  "/solutions/privileged-access": {
    hero: {
      eyebrow: "PRIVILEGED ACCESS",
      h1: "The accounts that can break everything deserve more than a stronger password.",
      highlight: "more than a stronger password",
      sub: "Admin sessions recorded, step-up gated, time-boxed, and invisible from the internet.",
      art: {
        slug: "privileged-access",
        show: 0.84,
        layout: "wide",
        alt: "An administrator at a laptop with a privileged access panel in front of him, authenticate, authorise, access and monitor, reaching servers, databases, critical applications and network devices.",
      },
    },
    sections: [
      {
        kind: "answer",
        variant: "ledger",
        eyebrow: "admin sessions",
        heading: "A minority of users.",
        headingEmphasis: "The majority of the blast radius.",
        answer:
          "Privileged accounts (domain admins, root, database administrators, console owners) are a small share of your people and almost all of the damage anyone could do. That is why ISO 27001, PCI DSS, RBI and SEBI guidance all ask you to demonstrate stronger control over them specifically.",
        points: [
          {
            title: "What a full suite answers with",
            body: "Privileged access management suites, or PAM, answer with credential vaulting and rotation: the passwords live in a vault and change on a schedule.",
          },
          {
            title: "What most teams need first",
            body: "The operationally lighter core underneath it: hard gates on privileged sessions, and complete evidence of what happened inside them.",
          },
        ],
        slot: {
          kind: "terminal",
          title: "a step-up on an admin session",
          badge: "privileged",
          lines: [
            { cmd: "rdp sophia.menon@dc-01.admin" },
            { out: "group: domain admins · privileged auth profile", tone: "dim" },
            { out: "factor: hardware key required", tone: "no" },
            { out: "hardware key presented · verified", tone: "ok" },
            { out: "window: inside the approved admin hours", tone: "ok" },
            { out: "session recording on · replay retained", tone: "ok" },
          ],
        },
      },
      {
        kind: "keyed",
        layout: "rail",
        heading: "The InstaSafe",
        emphasis: "privileged pattern.",
        rows: [
          {
            k: "Harder gates",
            Icon: Key,
            text: "Dedicated auth profiles for admin groups: a hardware token or continuous facial verification, with step-up on anomaly.",
          },
          {
            k: "Narrow windows",
            Icon: Timer,
            text: "Admin access is time-boxed, and working out of hours takes an explicit policy rather than a habit.",
          },
          {
            k: "Recorded sessions",
            Icon: Eye,
            text: "Privileged RDP and SSH sessions are recorded for replay. That is the audit deliverable, and the deterrent.",
          },
          {
            k: "No standing doors",
            Icon: Prohibit,
            text: "Admin planes are blackened like everything else, and the jump box retires with them.",
          },
          {
            k: "DB discipline",
            Icon: Database,
            text: "DBA access runs through identity-bound, logged portal sessions instead of a shared connection string, on the generally-available engines with beta and alpha support stated openly.",
          },
          {
            k: "Full attribution",
            Icon: UsersThree,
            text: "A named human, a named session, and the actions inside it available to replay.",
          },
        ],
      },
      {
        kind: "aside",
        label: "HONEST SCOPE",
        text: "InstaSafe is not a password vault, and it does not claim credential rotation. Where a vault is mandated, run the two together: the vault holds and rotates the secret, InstaSafe gates the session and records what happened in it.",
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["The largest blast radius,", "under the tightest control."],
        accentFrom: 1,
        sub: "Three things the privileged pattern changes, and one of them is an audit finding.",
        artifact: "privileged-session-record",
        side: "right",
        items: [
          {
            Icon: Fingerprint,
            title: "Evidence, not mystery",
            body: "Privileged misuse leaves a named session and a recording rather than an argument about who had the password.",
          },
          {
            Icon: Lock,
            title: "No admin footprint",
            body: "Admin planes stop being addressable from the internet, so the attack surface of the console is nothing at all.",
          },
          {
            Icon: ClipboardText,
            title: "Findings close",
            body: "Audit findings on privileged oversight close with session replay instead of another policy document.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "Is this PAM?",
            a: "It is the access-control and session-evidence core of privileged access management: harder gates, narrower windows, recorded sessions, named attribution. It is not credential vaulting or password rotation, and we do not claim to be.",
          },
          {
            q: "What about shared root accounts?",
            a: "The portal names the human. Even where the operating-system account is shared, the session is attributed to the person who opened it, and the recording shows what that person did.",
          },
          {
            q: "How does break-glass emergency access work?",
            a: "Emergency access flows are defined in policy alongside your normal privileged rules, so the exception is written down in advance rather than improvised at three in the morning. We'll walk through the specifics for your environment in a demo.",
          },
        ],
      },
      { kind: "related", links: [R.ztaa, R.mfa, R.trustEngine, R.endpointControls] },
      {
        kind: "cta",
        title: "Open one admin session",
        emphasis: "end to end.",
        sub: "The step-up, the window, the recording, and the name attached to all three. Book a demo and we'll run it live.",
      },
    ],
  },

  /* ═══════════════════════ 10 · COMPLIANCE ═══════════════════════ */
  "/solutions/compliance": {
    hero: {
      eyebrow: "COMPLIANCE",
      h1: "Auditors don't want promises. They want logs.",
      highlight: "They want logs.",
      sub: "Access control that generates its own evidence: 202 event types, 11 reports, session replay, and architecture aligned to NIST SP 800-207.",
      secondary: { label: "Visit the Trust Center", href: "/security/" },
      art: {
        slug: "compliance",
        show: 0.84,
        layout: "wide",
        alt: "A compliance officer reads a report at her desk while the access layer maps itself to GDPR, HIPAA, PCI DSS, ISO 27001 and SOC 2.",
      },
    },
    sections: [
      {
        kind: "answer",
        variant: "proof",
        eyebrow: "the evidence layer",
        heading: "Every audit question is",
        headingEmphasis: "one of five.",
        answer:
          "Who can reach what? How do you know they are who they claim to be? What could they do once they are in? How would you know if something went wrong? And: prove it.",
        points: [
          {
            title: "A perimeter answers with drawings",
            body: "Perimeter architectures answer those five with network diagrams and assurances, which is why the evidence work starts after the question is asked.",
          },
          {
            title: "Zero Trust answers with records",
            body: "Here the control is the evidence. Entitlements are the portal's provisioning data, authentication strength is the auth-profile configuration, session controls are policy objects, and everything that happens is one of 202 logged event types.",
          },
        ],
        facts: [
          { n: "202", text: "logged event types" },
          { n: "11", text: "report types" },
          { n: "7", text: "SIEM export formats" },
        ],
        slot: { kind: "plate", slug: "three-principles" },
      },
      {
        kind: "keyed",
        layout: "grid",
        heading: "Framework mapping,",
        emphasis: "in summary.",
        rows: [
          {
            k: "DPDP Act (India)",
            Icon: Scales,
            text: "Access minimisation and purpose-scoped access are policy objects here rather than intentions, and the split-plane design keeps application data on your own paths.",
          },
          {
            k: "RBI / SEBI / IRDAI",
            Icon: Buildings,
            text: "Sector guidance on access control, multi-factor authentication, vendor-access oversight and audit trails. Third-party session recording answers the outsourcing-oversight clauses directly.",
          },
          {
            k: "PCI DSS",
            Icon: Key,
            text: "Multi-factor authentication, least privilege and access logging for the systems adjacent to cardholder data.",
          },
          {
            k: "HIPAA / GDPR",
            Icon: EyeSlash,
            text: "Access minimisation, plus an accounting of who reached what and when.",
          },
          {
            k: "ISO 27001 / SOX",
            Icon: ClipboardText,
            text: "Access-control and logging clauses evidenced from the console rather than reconstructed for the auditor.",
          },
          {
            k: "NIST SP 800-207",
            Icon: ShieldCheck,
            text: "The architecture itself: InstaSafe implements the Zero Trust model the standard describes, with CSA SDP alignment alongside it.",
          },
        ],
        footNote: "Full clause-by-clause mappings live in the Trust Center.",
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["The control", "is the evidence."],
        accentFrom: 1,
        sub: "What changes in the audit when the access layer keeps its own records.",
        artifact: "glass-session-room",
        side: "left",
        items: [
          {
            Icon: Export,
            title: "Prep becomes export",
            body: "Audit preparation turns into an export rather than an archaeology project across five systems.",
          },
          {
            Icon: Scales,
            title: "Vendor clauses answered",
            body: "Outsourcing-oversight clauses get session replay as the answer, which is a shorter conversation than a policy summary.",
          },
          {
            Icon: Stamp,
            title: "Residency posture holds",
            body: "Geofencing constrains where access may originate, and the split plane keeps application data on your own paths.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "Does using InstaSafe make us compliant?",
            a: "No product makes an organisation compliant. What this does is implement the access-control family of requirements and produce the evidence for them, so that part of an audit answers from the console instead of from a binder.",
          },
          {
            q: "What about India data residency?",
            a: "Architecturally, the split plane keeps application data on your own paths, and it never transits our infrastructure. Geofencing lets you constrain where access is allowed to originate from. Deployment and residency options are walked through in a demo.",
          },
          {
            q: "What evidence do we actually get?",
            a: "11 report types, session recordings for replay, and export to your SIEM (the security monitoring platform your analysts already watch) in 7 formats.",
          },
        ],
      },
      { kind: "related", links: [R.trustCenter, R.privacy, R.banking, R.nbfc, R.insurance] },
      {
        kind: "cta",
        title: "Bring your audit questions.",
        emphasis: "Leave with the exports.",
        sub: "We'll answer the five from the console: entitlements, factors, session controls, events and reports.",
      },
    ],
  },
};
