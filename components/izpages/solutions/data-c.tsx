"use client";
import {
  Archive,
  ArrowsLeftRight,
  Broadcast,
  Buildings,
  Clock,
  Database,
  Desktop,
  Eye,
  FileText,
  GitMerge,
  Laptop,
  Lock,
  Monitor,
  ShieldCheck,
  UsersThree,
} from "@phosphor-icons/react";
import type { RelatedLink, SolutionBodies } from "./solutions-types";

/* ============================================================
   data-c.tsx — solution pages 11–14 as data.

     11  /solutions/mergers-acquisitions
     12  /solutions/legacy-apps
     13  /solutions/database-access
     14  /solutions/vdi-alternative

   Source: docs/content/InstaSafe_Content_Master_Vol2_Solutions.md
   §11–§14, section order from docs/solution-pages-build-plan.md.

   ▸ REVIEW MARKERS ARE NOT COPY ◂ Vol2 leaves three brackets in
   this range and none of them render — nor does a softened version
   of the claim they flag:

     §11  "inherited compromises are a documented M&A risk
          [SOURCE NEEDED]" — the statistic is gone entirely. The
          argument stands on the architecture instead: neither side
          becomes reachable from the other.
     §12  "terminal/green-screen via published access [CONFIRM
          specific emulation patterns]" — the FAQ says terminal
          front-ends are published through the same governed access
          and names no emulation specifics.
     §13  "standard clients connect through the brokered session
          [CONFIRM client/driver specifics per engine]" — the FAQ
          claims the brokered session, never a per-engine driver.

   The four masters are short, so the plan adds ONE structural
   section per page, each drawn from the master's own sentences and
   not from anywhere else: the M&A rail is the day one / integration
   / divestiture arc of paragraph two; the legacy grid is the three
   patterns named in its last paragraph; the database tiers are the
   engine block verbatim; the VDI aside is the master's own "when
   full VDI remains right" boundary.

   ▸ NUMBERS ◂ Only platform capability facts appear. §13's "the DB
   in the 7" is written out as "one of the seven application types";
   §11's identity answer keeps the master's three provider types.
   No customer, device or seat counts anywhere.
   ============================================================ */

const RELATED: Record<string, RelatedLink> = {
  ztaa: {
    title: "Zero Trust Application Access",
    href: "/zero-trust-application-access/",
    kind: "platform",
    desc: "Named applications published to named people, and nothing else on the tile board.",
  },
  ztna: {
    title: "Zero Trust Network Access",
    href: "/zero-trust-network-access/",
    kind: "platform",
    desc: "Users reach the application, never the network sitting behind it.",
  },
  thirdParty: {
    title: "Third-Party Access",
    href: "/solutions/third-party-access/",
    kind: "solution",
    desc: "Scoped, time-boxed, recorded access for everyone outside the payroll.",
  },
  iam: {
    title: "Identity & Access Management",
    href: "/platform/iam/",
    kind: "platform",
    desc: "Identity, groups and provisioning under one policy across every provider.",
  },
  manufacturing: {
    title: "Manufacturing",
    href: "/industries/manufacturing/",
    kind: "industry",
    desc: "Plant and OEM access without the standing open door.",
  },
  energy: {
    title: "Energy & Utilities",
    href: "/industries/energy-utilities/",
    kind: "industry",
    desc: "Operational access with a session record attached to every entry.",
  },
  privileged: {
    title: "Privileged Access",
    href: "/solutions/privileged-access/",
    kind: "solution",
    desc: "What an admin session is allowed to do, and what it leaves behind.",
  },
  devops: {
    title: "DevOps Security",
    href: "/solutions/devops-security/",
    kind: "solution",
    desc: "SSH, Git and CI/CD governed without changing the workflow.",
  },
  byod: {
    title: "BYOD",
    href: "/solutions/byod/",
    kind: "solution",
    desc: "Containing the session on a device you will never manage.",
  },
  itites: {
    title: "IT / ITES",
    href: "/industries/it-ites/",
    kind: "industry",
    desc: "Project-scoped access and clean separation between clients.",
  },
};

export const BODIES_C: SolutionBodies = {
  /* ═══════════════ 11 · MERGERS & ACQUISITIONS ═══════════════ */
  "/solutions/mergers-acquisitions": {
    hero: {
      eyebrow: "MERGERS & ACQUISITIONS",
      h1: "Day-one access without day-one network merger.",
      highlight: "without day-one network merger",
      sub: "Give both sides the applications they need across company lines, while the actual network integration takes the year it takes.",
      art: {
        slug: "mergers-acquisitions",
        show: 0.84,
        layout: "wide",
        alt: "Two colleagues share a laptop between the acquiring company and the target, one access layer publishing users, applications, infrastructure and policy across both.",
      },
    },
    sections: [
      {
        kind: "answer",
        variant: "proof",
        eyebrow: "the morning after close",
        heading: "Two companies need each other's systems",
        headingEmphasis: "before the networks are ready",
        answer:
          "The morning after a deal closes, people on both sides need each other's systems: finance consolidating the numbers, integration teams getting to work, shared services starting up. The traditional answer is joining the two networks: months of VPN cross-links, IP-conflict remediation and firewall archaeology, all of it creating one merged attack surface before either side has assessed the other's hygiene.",
        points: [
          {
            title: "Publish, don't join",
            body: "Zero Trust Application Access (ZTAA) sidesteps the network question: each population gets the specific applications it needs as portal tiles, and nothing else becomes reachable.",
          },
          {
            title: "Federate the identities",
            body: "Federate the acquired company's identity provider or provision its people as a second source, so both sides sign in as themselves from day one.",
          },
          {
            title: "Scoped, logged, controlled",
            body: "Access across company lines is granted per application, recorded, and governed by the same session controls as everything else.",
          },
        ],
        slot: {
          kind: "grant-deny",
          grantHead: "The acquirer's finance team sees",
          denyHead: "The acquired network stays",
          grant: [
            "The consolidation reporting tile, from day one",
            "Named modules in the acquired ERP",
            "A shared-services queue scoped to the deal",
            "Sessions logged under their own names",
          ],
          deny: [
            "Unreachable from the acquirer's subnets",
            "No VPN cross-link, no IP-conflict remediation",
            "No shared broadcast domain to inherit",
            "No standing route to anything unpublished",
          ],
        },
        long: [
          "The network merger then proceeds on its own timetable, or doesn't proceed at all, without holding up the work the deal was done for. Divestiture runs the same play backwards: unpublish the tiles, disable the groups, and separate cleanly with an audit trail of what was reachable and when.",
        ],
      },
      {
        kind: "keyed",
        layout: "rail",
        heading: "One platform, three moments in the deal.",
        emphasis: "three moments",
        sub: "The same publish-and-scope mechanism carries the whole arc, forwards and backwards.",
        rows: [
          {
            k: "Day one",
            Icon: Buildings,
            text: "Publish the tiles each population needs and federate or provision the identities behind them. Access starts the morning after close, not the quarter after it.",
          },
          {
            k: "Integration",
            Icon: GitMerge,
            text: "The network merger runs on its own timetable, or never runs at all, because application access no longer waits on subnets, addressing or firewall rules.",
          },
          {
            k: "Divestiture",
            Icon: Archive,
            text: "Run it in reverse: unpublish the tiles, disable the groups, and hand over a clean audit trail of what the other side could reach and when.",
          },
        ],
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "M&A outcomes",
        title: ["Company lines hold", "while the work starts."],
        accentFrom: 1,
        sub: "Three things change the week access stops waiting on the network.",
        artifact: "door-not-keys",
        side: "right",
        items: [
          {
            Icon: Clock,
            title: "Work starts immediately",
            body: "The deal-value work (consolidation, integration, shared services) begins the morning after close instead of after the network project.",
          },
          {
            Icon: ArrowsLeftRight,
            title: "Nothing inherited",
            body: "Neither side becomes reachable from the other, so neither side takes on the other's unassessed hygiene along with the balance sheet.",
          },
          {
            Icon: UsersThree,
            title: "Provisioning, not projects",
            body: "Bringing a company in and separating one out are both group-level provisioning events rather than multi-quarter programmes.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "How is identity handled when the acquired company has its own directory?",
            a: "Either federate their identity provider (IdP) into yours, or run it alongside yours as a second source. Three provider types can coexist under one policy. People keep signing in the way they already do while the identity consolidation takes its own time.",
          },
          {
            q: "Can we use this before the deal closes?",
            a: "Yes. Due diligence runs the same way: scoped, data-room-style access to named systems, recorded for the file. When the phase ends, the grant ends with it.",
          },
          {
            q: "What happens if the deal unwinds, or we divest later?",
            a: "Deprovisioning is one action per group. Disable the group and the tiles it carried disappear; the log of what was reachable stays behind as the record of the separation.",
          },
        ],
      },
      { kind: "related", links: [RELATED.ztaa, RELATED.thirdParty, RELATED.iam] },
      {
        kind: "cta",
        title: "Let day one start on day one.",
        emphasis: "on day one.",
        sub: "Book a demo and we will walk the whole arc: the day-one publish, the identity federation, and the clean separation at the far end.",
      },
    ],
  },

  /* ═══════════════════ 12 · LEGACY APPLICATIONS ═══════════════════ */
  "/solutions/legacy-apps": {
    hero: {
      eyebrow: "LEGACY APPLICATIONS",
      h1: "The app that runs the business predates the security it needs.",
      highlight: "predates the security it needs",
      sub: "MFA, device checks, and modern access control for systems that can't be modified. The enforcement goes in front of the app, not inside its code.",
      art: {
        slug: "legacy-apps",
        layout: "wide",
        alt: "A man works at a laptop between a green-screen mainframe terminal and the mainframe itself, the access check standing in front of both.",
      },
    },
    sections: [
      {
        kind: "answer",
        variant: "proof",
        eyebrow: "enforcement in front",
        heading: "You can't put modern security inside the old app.",
        headingEmphasis: "Put it in front.",
        answer:
          "Every established organisation runs software that predates modern identity: the client-server ERP module, the AS/400 green screen, the plant application last updated when its vendor still existed. These systems can't speak modern sign-in standards, can't add multi-factor authentication (MFA), and can't be replaced on any timeline the security team controls. Yet they frequently hold the most operationally critical data in the company.",
        points: [
          {
            title: "The application doesn't change",
            body: "Nothing is added to it, nothing is rewritten inside it. It simply stops being reachable by any route except through InstaSafe.",
          },
          {
            title: "Every check happens first",
            body: "Multi-factor authentication, device binding, posture, context and logging all resolve before a single packet arrives at the application.",
          },
          {
            title: "The risk window closes now",
            body: "The system that cannot be patched stops being scannable, which is the protection the replacement project was going to deliver in three years.",
          },
        ],
        slot: { kind: "plate", slug: "armoured-porch" },
      },
      {
        kind: "keyed",
        layout: "grid",
        heading: "Three legacy patterns,",
        emphasis: "three governed paths",
        sub: "What the system speaks decides how it is published. None of the three touches the system itself.",
        rows: [
          {
            k: "Thick client",
            Icon: Desktop,
            text: "Desktop client-server applications and odd protocols ride the IP-layer tunnels of Zero Trust Network Access (ZTNA). The client connects the way it always has.",
          },
          {
            k: "RDP-published",
            Icon: Monitor,
            text: "Windows and web-wrapped front-ends are published through the Zero Trust Application Access portal as recorded remote desktop (RDP) sessions, with no direct route to the host.",
          },
          {
            k: "Network gear",
            Icon: Broadcast,
            text: "RADIUS and TACACS+ modernise authentication on network-adjacent equipment that will never learn a newer one.",
          },
        ],
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "Legacy outcomes",
        title: ["The unpatchable becomes", "unreachable except by policy."],
        accentFrom: 1,
        sub: "Three things change the day enforcement moves in front of the application.",
        artifact: "request-corridor",
        side: "left",
        items: [
          {
            Icon: Lock,
            title: "Unreachable by default",
            body: "What cannot be patched stops being scannable, because the only path left to it is the one policy opens.",
          },
          {
            Icon: ShieldCheck,
            title: "MFA lands anyway",
            body: "Multi-factor authentication reaches applications that will never support it natively, because it happens before they are involved.",
          },
          {
            Icon: Archive,
            title: "Room to modernise",
            body: "The replacement roadmap gets its own timeline without the organisation carrying the old risk in the meantime.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "Do we have to change the application?",
            a: "No. That is the design. Enforcement sits in front of the app, so nothing inside it moves: no code, no agent, no schema, no vendor conversation.",
          },
          {
            q: "Which legacy patterns actually fit?",
            a: "Thick clients connect over a ZTNA tunnel. Windows front-ends are published through the portal as recorded RDP sessions. Terminal front-ends are published through the same governed access, so identity, device and posture checks apply to them exactly as they do everywhere else.",
          },
          {
            q: "What does it cost in performance?",
            a: "Per-session tunnels take a direct path between the device and the application. For the chatty client-server traffic these systems generate, the overhead is negligible.",
          },
        ],
      },
      { kind: "related", links: [
          { title: "SAP on AWS and on-prem web apps under one policy", href: "/case-studies/Zero-trust-for-ERP-Access/", kind: "case study", thumb: "/case-studies/erp-access/hero.webp", desc: "A snacks manufacturer retired OpenVPN and gave consultants role-scoped access from one dashboard." },RELATED.ztna, RELATED.ztaa, RELATED.manufacturing] },
      {
        kind: "cta",
        title: "The 2009 application can stay exactly as it is.",
        emphasis: "exactly as it is.",
        sub: "Book a demo and bring the system nobody is allowed to touch. The checks go in front of it, not inside it.",
      },
    ],
  },

  /* ═══════════════════ 13 · DATABASE ACCESS ═══════════════════ */
  "/solutions/database-access": {
    hero: {
      eyebrow: "DATABASE ACCESS",
      h1: "The most sensitive systems have the most shared passwords.",
      highlight: "the most shared passwords",
      sub: "Identity-bound, posture-gated, fully logged database sessions. The connection-string spreadsheet retires.",
      art: {
        slug: "database-access",
        layout: "wide",
        alt: "A man runs a query at his laptop, the session brokered to the production, analytics, HR and finance databases and filed in the audit drawer beside him.",
      },
    },
    sections: [
      {
        kind: "answer",
        variant: "ledger",
        eyebrow: "who connected, not what",
        heading: "The data every regulation is about sits behind the least governed path in the company.",
        headingEmphasis: "the least governed path",
        answer:
          "Databases hold the data every regulation is written about, yet database access is usually the loosest route in the estate: connection strings in wiki pages and source code, shared service accounts with no human attached, network reachability from entire office subnets, and database logs that name accounts rather than people.",
        points: [
          {
            title: "The person authenticates",
            body: "A database administrator or analyst signs in as themselves, with multi-factor authentication, a bound device and the context of the request, before any connection exists.",
          },
          {
            title: "One database, one session",
            body: "They receive a per-session tunnel to the specific database they were granted, not a route to the subnet it happens to sit on.",
          },
          {
            title: "Attribution reaches the data",
            body: "Every session is attributed and logged like any other, and engine credentials can sit behind the platform instead of circulating in a spreadsheet.",
          },
        ],
        slot: {
          kind: "json",
          title: "session.json",
          src: `{
  "user": "neha.rao@acme.com",
  "engine": "postgresql",
  "database": "billing-prod",
  "mfa": "passed",
  "device": "bound · posture ok",
  "recorded": true,
  "expires": "2026-09-04T18:00:00+05:30"
}`,
        },
        long: [
          "InstaSafe treats the database as a first-class application type. Databases are one of the seven application types the platform publishes, so a database session is governed by the same policy engine, the same device rules and the same log as a web app or an SSH session. Nothing about the database is special-cased, which is exactly why the governance holds.",
        ],
      },
      {
        kind: "keyed",
        layout: "tiers",
        heading: "Engine support,",
        emphasis: "stated exactly",
        sub: "The same three bands appear wherever database access is described.",
        rows: [
          { k: "GA", tone: "ga", text: "PostgreSQL · MSSQL · SQL Server" },
          { k: "BETA", tone: "beta", text: "Oracle · Elasticsearch" },
          { k: "ALPHA", tone: "alpha", text: "ClickHouse · MongoDB" },
        ],
        footNote:
          "Beta and alpha status is stated wherever database access is claimed. Nothing on this site claims general availability for a beta or alpha engine.",
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "Database outcomes",
        title: ["A human name", "on every database session."],
        accentFrom: 1,
        sub: "Three things change once the connection belongs to a person.",
        artifact: "named-cards-vault",
        side: "right",
        items: [
          {
            Icon: UsersThree,
            title: "Named, not shared",
            body: "Human attribution finally reaches the data layer: sessions carry the person, not a service account everyone knows the password to.",
          },
          {
            Icon: Database,
            title: "Session-scoped reach",
            body: "Database reachability drops from subnet-wide to the single session that was granted, for as long as it was granted.",
          },
          {
            Icon: FileText,
            title: "Review by export",
            body: "Access review for the systems auditors ask about first becomes an export rather than a fortnight of interviews.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "How is this different from the database's own users and roles?",
            a: "It adds the human layer in front: identity, multi-factor authentication, device and context, all resolved before a connection is made. Native roles and grants still govern what happens once you are inside.",
          },
          {
            q: "Do our existing database tools still work?",
            a: "Standard clients connect through the brokered session, so people keep the tool they already use. Which client suits which engine is worth walking through against your own stack in a demo.",
          },
          {
            q: "Does anything change in production?",
            a: "No schema changes and no engine changes. The only thing that changes is the access path: how people get to the database, not what the database is.",
          },
        ],
      },
      { kind: "related", links: [RELATED.ztaa, RELATED.privileged, RELATED.devops] },
      {
        kind: "cta",
        title: "Retire the connection-string spreadsheet.",
        emphasis: "connection-string spreadsheet.",
        sub: "Book a demo and watch one database session end to end: who opened it, on what device, and what it left behind.",
      },
    ],
  },

  /* ═══════════════════ 14 · VDI ALTERNATIVE ═══════════════════ */
  "/solutions/vdi-alternative": {
    hero: {
      eyebrow: "VDI ALTERNATIVE",
      h1: "You didn't want virtual desktops. You wanted controlled access.",
      highlight: "You wanted controlled access.",
      sub: "If VDI's job in your company is secure access to apps and desktops, the portal does that job without the farm.",
      art: {
        slug: "vdi-alternative",
        show: 0.84,
        layout: "wide",
        alt: "A man works at a monitor and a laptop side by side, a checklist beside him reading secure access, no VPN required, granular controls and full session visibility.",
      },
    },
    sections: [
      {
        kind: "answer",
        variant: "band",
        eyebrow: "an honest page",
        heading: "Some VDI is bought for the desktop.",
        headingEmphasis: "Most of it is bought for the access.",
        answer:
          "Virtual desktop infrastructure (VDI) earns its complexity when the desktop itself is the product: regulated locked-down images, GPU workstations, one standardised environment for everybody. But a large share of real-world VDI deployments exist for a much narrower reason. People, often third parties, needed to reach internal applications without company data landing on their devices.",
        points: [
          {
            title: "A heavy answer to a narrow question",
            body: "For that job a desktop farm costs image maintenance, capacity management, licensing, and a login experience nobody loves.",
          },
          {
            title: "Deliver the applications instead",
            body: "Zero Trust Application Access (ZTAA) publishes the apps themselves inside governed, recorded, watermarked sessions where data doesn't persist locally: web apps natively, Windows apps through published remote desktop (RDP), terminals over SSH or VNC.",
          },
          {
            title: "Tiles, not a desktop in a desktop",
            body: "The user gets the applications they came for, and IT retires the farm for every use case that never needed one.",
          },
        ],
        slot: {
          kind: "grant-deny",
          grantHead: "What VDI was bought for",
          denyHead: "What the portal delivers it without",
          grant: [
            "Reaching internal applications from anywhere",
            "Company data that never lands on the device",
            "A controlled path for contractors and vendors",
            "A record of what happened in the session",
          ],
          deny: [
            "Golden images to build, patch and re-patch",
            "Capacity planning for concurrent logins",
            "Per-seat desktop licensing on top of the apps",
            "A desktop inside a desktop to log into first",
          ],
        },
      },
      {
        kind: "aside",
        label: "When not to replace VDI",
        text: "Where the desktop itself is the product (locked-down regulated images, GPU workstations, full environment standardisation), VDI is the right answer and the portal is not a substitute for it. Those cases keep the farm, and InstaSafe still helps: access to the VDI environment is gated, posture-checked and recorded like any other published application.",
        href: { label: "See Zero Trust Application Access", href: "/zero-trust-application-access/" },
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "VDI outcomes",
        title: ["The farm shrinks to", "what it was actually for."],
        accentFrom: 1,
        sub: "Three things change when the access job leaves the desktop farm.",
        artifact: "browser-chassis",
        side: "left",
        items: [
          {
            Icon: Monitor,
            title: "The farm shrinks",
            body: "The access-driven share of VDI cost and toil retires, and what remains is the desktop work that genuinely needed a desktop.",
          },
          {
            Icon: Laptop,
            title: "Clientless for outsiders",
            body: "Third-party and personal-device cases move to browser-based sessions with nothing installed and nothing left behind.",
          },
          {
            Icon: Eye,
            title: "Gates on what stays",
            body: "The true VDI you keep sits behind the same identity, device and recording checks as everything else you publish.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "When should we not replace VDI?",
            a: "When the desktop is the product: locked-down regulated images, GPU workstations, or full environment standardisation. Those are real VDI jobs, and we would rather gate and record access to that environment than pretend it can be replaced.",
          },
          {
            q: "What actually changes for the user?",
            a: "They open the application directly instead of logging into a desktop in order to reach it. For most people that is fewer steps and a faster start.",
          },
          {
            q: "Is data containment as good as the VDI's?",
            a: "The session controls that motivated the VDI carry over: watermarking, clipboard and download rules, timeouts, recording, and nothing persisting on the device once the session ends.",
          },
        ],
      },
      {
        kind: "related",
        links: [RELATED.ztaa, RELATED.thirdParty, RELATED.byod, RELATED.itites],
      },
      {
        kind: "cta",
        title: "Keep the farm for what needs a farm.",
        emphasis: "what needs a farm.",
        sub: "Book a demo and we will separate the desktops you genuinely need from the access you were really buying.",
      },
    ],
  },
};
