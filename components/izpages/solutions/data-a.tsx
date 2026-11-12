"use client";
import { IzCodeSpotlight } from "./IzCodeSpotlight";
import {
  AppWindow,
  Archive,
  ArrowsClockwise,
  Browser,
  Clock,
  CloudCheck,
  Database,
  Eye,
  FileText,
  Fingerprint,
  GitMerge,
  Globe,
  HardDrives,
  IdentificationCard,
  Key,
  Lightning,
  Lock,
  MapPin,
  Monitor,
  PlugsConnected,
  Prohibit,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  Timer,
  UsersThree,
  VideoCamera,
} from "@phosphor-icons/react";
import type { SolutionBodies } from "./solutions-types";

/* ============================================================
   data-a.tsx — solution pages 1–5, as data.

   Source: docs/content/InstaSafe_Content_Master_Vol2_Solutions.md
   §1–§5. Section order per docs/solution-pages-build-plan.md.

   ▸ REVIEW MARKERS ARE NOT COPY ◂ Vol2 carries [SOURCE NEEDED],
   [CONFIRM …] and [Guardrail …] brackets. None of them render, and
   where a marker flags a claim the CLAIM IS GONE, not just the
   bracket. Dropped here:
     · §1 stat strip (three [SOURCE NEEDED] numbers) — no strip.
     · §1 "among the most-exploited devices in existence" + the
       CVE/KEV citation — the exposure argument stands on "must
       listen on the public internet", which needs no statistic.
     · §1 migration stage durations ([CONFIRM real typical
       durations]) — the stages publish, the weeks do not.
     · §1 FAQ "many customers run both during transition"
       ([CONFIRM coexistence cases]) — rewritten as the design
       statement it actually is.
     · §2 FAQ mobile-app capability ([CONFIRM — Product]) — the
       field-connectivity answer talks about the browser portal only.
     · §3 "supply-chain access is implicated in a large share of
       serious breaches [SOURCE NEEDED]" — clause removed.
     · §4 screenshot blocking ([Guardrail]) — never mentioned.

   ▸ NO VANITY NUMBERS ◂ §1's "from 200 to 20,000 users" is out.
   Capability facts are the substitute and the only numbers here:
   25 device checks, 144 rules, 202 event types, 6 MFA methods,
   21 policy combinations, 7 export formats.

   ▸ NO INDEX NUMBERS ◂ Vol2 writes outcomes as 01/02/03; they
   render unnumbered, titles cut to 2–3 words.
   ============================================================ */

export const BODIES_A: SolutionBodies = {
  /* ═══════════════════ 1 · VPN ALTERNATIVE ═══════════════════ */
  "/solutions/vpn-alternative": {
    hero: {
      eyebrow: "VPN ALTERNATIVE",
      h1: "Your VPN was built for a world where the office was the perimeter.",
      highlight: "the perimeter",
      sub: "That world is gone. Replace network-level trust with per-session, per-app verification, deployed in days and migrated in stages.",
      secondary: { label: "Compare VPN vs ZTNA", href: "#compare" },
      art: {
        slug: "vpn-alternative",
        show: 0.84,
        layout: "wide",
        alt: "A man works at a laptop while a crossed-out VPN diagram sits behind him and a secure access gateway routes him on to cloud apps, on-premise apps, internal tools and databases.",
      },
    },
    sections: [
      {
        kind: "answer",
        id: "why",
        variant: "proof",
        eyebrow: "the plain answer",
        heading: "Why is everyone replacing VPNs?",
        answer:
          "The VPN was a genuinely good answer to a 1990s question: how does a travelling employee reach the office network? Extend the network to them through an encrypted tunnel. The design assumed three things that are no longer true. Applications live in the office (now: cloud and SaaS everywhere), remote access is the exception (now: the norm), and being on the network is roughly equivalent to being trustworthy (now: the single most exploited assumption in security). Four structural problems follow, and no VPN configuration fixes them, because they are the design. That is why the replacement is a different architecture, ZTNA (zero trust network access), and not a better tunnel.",
        points: [
          {
            title: "Network-level access.",
            body: "The VPN's product is network membership. Every connected user is on the inside, and so is every attacker holding a connected user's credentials. Lateral movement is exactly what that membership buys.",
          },
          {
            title: "A visible, high-value target.",
            body: "VPN concentrators must listen on the public internet, which makes them permanently scannable. Every concentrator vulnerability opens a race between the vendor's patch and the attacker's script.",
          },
          {
            title: "Backhaul latency.",
            body: "All traffic hairpins through the concentrator regardless of where the user and the application actually are. Bengaluru user, Mumbai app, Chennai concentrator: everyone loses.",
          },
          {
            title: "Hardware economics.",
            body: "Capacity is bought in boxes, sized for peaks, refreshed on cycles. The workforce doubles and security becomes a procurement project.",
          },
        ],
        long: [
          "The Zero Trust replacement, plainly: verify the user, verify the device, evaluate context, then connect them to the one application they asked for, through a tunnel scoped to exactly that. No network membership exists to abuse. Nothing listens publicly to be scanned. Connections run direct without hairpins, and the whole thing is software.",
        ],
        slot: {
          kind: "grant-deny",
          grantHead: "InstaSafe grants",
          denyHead: "A VPN grants",
          grant: [
            "The one application in the request",
            "For the length of that session",
            "From a device that passed the posture check",
            "After the second factor, every time",
            "And nothing else on the subnet",
          ],
          deny: [
            "The network segment behind the concentrator",
            "Every file share that segment can see",
            "Every server that answers a ping",
            "Every admin console nobody remembered",
            "A foothold for whoever holds the password",
          ],
        },
      },
      {
        kind: "versus",
        id: "compare",
        heading: "The same twelve questions,",
        emphasis: "asked of both.",
        sub: "InstaSafe ZTNA (zero trust network access) is built on SDP, a software-defined perimeter, where the gateway stays dark until an authenticated request arrives, and where MFA (multi-factor authentication) and the device check sit inside the access decision instead of in front of it.",
        label: "quick scan _ vpn vs ztna",
        usLabel: "InstaSafe ZTNA",
        legacyLabel: "Traditional VPN",
        rows: [
          { key: "Access granted", value: "One application per session", legacyValue: "Entire network segment", diff: true },
          { key: "Lateral movement", value: "No path exists", legacyValue: "Inherent", diff: true },
          { key: "Internet footprint", value: "Blackened: drop-all plus SPA", legacyValue: "Concentrator exposed", diff: true },
          { key: "Stolen credential is", value: "A dead end: MFA and device gate", legacyValue: "A network foothold", diff: true },
          { key: "Traffic path", value: "Direct, split-plane", legacyValue: "Backhaul via the box", diff: true },
          { key: "Vendor sees data", value: "Never: control plane only", legacyValue: "Via appliance or cloud", diff: true },
          { key: "Device health check", value: "25 checks, 144 rules", legacyValue: "None or minimal", diff: true },
          { key: "Per-user policy", value: "21 combinations, per group", legacyValue: "Coarse" },
          { key: "Visibility", value: "202 event types, replayable privileged sessions", legacyValue: "Connection logs" },
          { key: "Scaling", value: "A configuration change", legacyValue: "A hardware purchase", diff: true },
          { key: "Deployment", value: "Days, software only", legacyValue: "Weeks plus appliances" },
          { key: "MFA", value: "Built in, 6 methods", legacyValue: "Third-party add-on" },
        ],
      },
      {
        kind: "keyed",
        id: "migration",
        layout: "rail",
        heading: "Switching is staged,",
        emphasis: "not surgical.",
        rows: [
          {
            k: "STAGE 1",
            text: "InstaSafe deploys alongside the VPN. A pilot group, typically IT plus one business team, moves first. The VPN is untouched.",
            Icon: PlugsConnected,
          },
          {
            k: "STAGE 2",
            text: "Expansion by team. Access policies mirror your existing directory groups, so the access model moves across with the tunnel.",
            Icon: UsersThree,
          },
          {
            k: "STAGE 3",
            text: "Per-team VPN decommission as migration completes. The rollback path stays intact throughout.",
            Icon: Archive,
          },
        ],
        footNote:
          "No hardware ordered, and no network re-architecture. Users need no retraining either: the portal is simpler than the VPN client it replaces.",
      },
      {
        kind: "aside",
        id: "privacy",
        label: "PRIVACY FIRST",
        text: "Replacing a VPN with a cloud security vendor that inspects all your traffic swaps one trust problem for another: now the vendor is inside everything, and a vendor compromise is your compromise. InstaSafe's split-plane architecture refuses that trade. The control plane (ours) makes the decisions; the data plane (yours) carries traffic directly between your users and your applications.",
        href: { label: "What we can and cannot see", href: "/why-instasafe-zero-trust/" },
      },
      {
        kind: "keyed",
        layout: "grid",
        heading: "What you can",
        emphasis: "retire.",
        rows: [
          { k: "CONCENTRATORS", text: "VPN appliances, and the licensing and refresh cycle attached to them.", Icon: HardDrives, tone: "retire" },
          { k: "MFA BOLT-ON", text: "The separate multi-factor product bought only to cover remote access.", Icon: Fingerprint, tone: "retire" },
          { k: "JUMP BOXES", text: "Jump-box sprawl for admin access. Recorded sessions replace it.", Icon: Terminal, tone: "retire" },
          { k: "ACCESS SPREADSHEETS", text: "The portal is the entitlement record, so the spreadsheet stops being one.", Icon: FileText, tone: "retire" },
        ],
      },
      {
        kind: "cards",
        heading: "The alternatives,",
        emphasis: "honestly.",
        cards: [
          {
            Icon: Globe,
            title: "Proxy servers",
            body: "They hide or route traffic. No identity or device policy travels with the request, so nothing is verified before the connection is made.",
          },
          {
            Icon: Monitor,
            title: "RDP",
            body: "Remote control of a machine. Useful, and a protocol. It is not an access architecture, and it decides nothing about who may connect.",
          },
          {
            Icon: CloudCheck,
            title: "CASB",
            body: "A cloud access security broker governs how sanctioned SaaS is used. It does not deliver access to private applications.",
          },
          {
            Icon: ShieldCheck,
            title: "SDP",
            body: "Software-defined perimeter: the architecture family InstaSafe implements, where infrastructure stays dark until a request is authenticated.",
          },
          {
            Icon: Lock,
            title: "ZTNA",
            body: "Zero trust network access, the category name for SDP-style least-privilege access. If your driver is replacing VPN for workforce or third-party access to private applications, this is the category you want.",
          },
        ],
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["What changes when the network", "stops being the grant"],
        accentFrom: 1,
        sub: "Three consequences of moving the decision from the network edge to the session. None of them depend on catching the attacker first.",
        artifact: "two-corridors",
        side: "right",
        items: [
          {
            Icon: Prohibit,
            title: "Contained breach",
            body: "A compromised session stays one session. Architecture does that, not detection.",
          },
          {
            Icon: Lightning,
            title: "Faster, invisible",
            body: "Direct connections beat backhaul, and blackened gateways beat scanners.",
          },
          {
            Icon: ArrowsClockwise,
            title: "Software scaling",
            body: "Growth is a configuration change rather than a purchase order for boxes.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "What can I use instead of a VPN?",
            a: "For secure workforce and third-party access to private applications, the replacement category is ZTNA, built on SDP architecture: verify user, device and context, then connect to a single application and never the network. Proxies, RDP and CASB solve adjacent problems, not this one.",
          },
          {
            q: "How is Zero Trust different from a VPN?",
            a: "A VPN grants network membership after one check at the door. Zero Trust grants application access after continuous checks of user, device and context, and never grants network membership at all.",
          },
          {
            q: "Is switching disruptive?",
            a: "It is staged: run alongside the VPN, migrate by team, decommission per team with the rollback path intact. Users get a simpler experience than the VPN client they had.",
          },
          {
            q: "Will it work with our existing infrastructure?",
            a: "Yes. It syncs your existing directory, sits in front of applications wherever they run (on-premises, private cloud, public cloud), and needs no network re-architecture.",
          },
          {
            q: "What about latency?",
            a: "Split-plane, direct connections remove the backhaul hairpin, so the usual experience is faster than the VPN it replaces, not slower.",
          },
          {
            q: "Are VPNs actually insecure, or just old?",
            a: "Both structurally exposed and structurally over-permissive: a concentrator has to listen on the public internet to do its job, and what it grants is membership of a network. Age is not the problem; the design assumptions are.",
          },
          {
            q: "Does Zero Trust mean we throw the VPN out on day one?",
            a: "No. Zero Trust is a strategy and the migration is incremental by design. InstaSafe runs alongside the VPN while teams move across, and each team's VPN access is retired as it empties.",
          },
          {
            q: "Is ZTNA a long-term bet?",
            a: "It is the model NIST SP 800-207 codifies and the direction of the whole category. The strategy outlives any single product cycle.",
          },
          {
            q: "Can InstaSafe MFA protect the VPN we haven't replaced yet?",
            a: "Yes. Over RADIUS and TACACS+, InstaSafe MFA hardens Cisco AnyConnect, Juniper, Palo Alto and similar concentrators today, and eases the later migration.",
          },
          {
            q: "What do you, the vendor, see of our traffic?",
            a: "Authentication metadata, policy decisions and the logs you export. Never application data: split plane means your traffic does not transit us.",
          },
        ],
      },
      {
        kind: "related",
        links: [
          {
            title: "Zero Trust Network Access",
            href: "/zero-trust-network-access/",
            kind: "platform",
            desc: "Users reach the application, never the network behind it.",
          },
          {
            title: "Privacy First",
            href: "/why-instasafe-zero-trust/",
            kind: "platform",
            desc: "Split plane: your traffic goes device to app and never transits us.",
          },
          {
            title: "Talk to sales",
            href: "/contact-us/",
            kind: "resource",
            desc: "Sales, support and the offices. A quote against your own estate starts here.",
          },
          {
            title: "Secure Remote Access",
            href: "/solutions/secure-remote-access/",
            kind: "solution",
            desc: "One access model for employees, admins, vendors and field staff.",
          },
          {
            title: "What is Zero Trust",
            href: "/what-is-zero-trust/",
            kind: "resource",
            desc: "The model in plain words, and where NIST SP 800-207 fits.",
          },
        ],
      },
      {
        kind: "cta",
        title: "See it running beside your VPN.",
        emphasis: "beside your VPN.",
        sub: "One pilot group, policies mirrored from the directory groups you already maintain, the concentrator untouched.",
      },
    ],
  },

  /* ═════════════════ 2 · SECURE REMOTE ACCESS ═════════════════ */
  "/solutions/secure-remote-access": {
    hero: {
      eyebrow: "SECURE REMOTE ACCESS",
      h1: "Work happens everywhere. Policy should too.",
      highlight: "Policy should too.",
      sub: "Employees at home, engineers in the field, vendors on their own laptops: one access model verifies each of them the same way.",
      art: {
        slug: "secure-remote-access",
        layout: "side",
        alt: "A woman works from an armchair at home, an encrypted tunnel carrying her session to the internal web apps, remote desktops, SSH servers and databases in the office.",
      },
    },
    sections: [
      {
        kind: "answer",
        id: "answer",
        variant: "ledger",
        eyebrow: "the plain answer",
        heading: "Remote access stopped being a niche service",
        answer:
          "“Remote access” used to be an IT service for travelling managers. It is now simply access, the default way most work reaches most systems. The tooling never caught up: a VPN for employees, a jump box for admins, screen-sharing exceptions for vendors, and nothing coherent for personal devices. Each channel has different security, different logging and different gaps, and attackers pick the weakest one.",
        points: [
          {
            title: "One verification model.",
            body: "User, device and context are checked the same way whoever is asking and wherever they are asking from.",
          },
          {
            title: "One policy engine.",
            body: "The rule that governs the vendor and the rule that governs the employee are written and enforced in the same place.",
          },
          {
            title: "One audit trail.",
            body: "Every access mode writes to the same log (202 event types), so there is no channel nobody is watching.",
          },
        ],
        long: [
          "What varies is the delivery mechanism, not the security. An agent for a managed laptop, a clientless portal for a device you will never own, a secure browser where the session itself needs containing: the same decision runs behind all three.",
        ],
        slot: {
          kind: "posture",
          head: "device check · before the session opens",
          rows: [
            { label: "Disk encryption", ok: true, detail: "on" },
            { label: "OS version", ok: true, detail: "within policy" },
            { label: "Screen lock", ok: true, detail: "60s timeout" },
            { label: "EDR running", ok: true, detail: "agent live" },
            { label: "Antivirus definitions", ok: false, detail: "14 days stale" },
          ],
        },
      },
      {
        kind: "matrix",
        id: "matrix",
        heading: "Six ways people ask for access.",
        emphasis: "One model behind all of them.",
        sub: "The delivery path changes with the device. The verification does not.",
        rows: [
          {
            who: "sophia",
            whoLabel: "Employees",
            device: "Managed laptop",
            path: "Agent + Always-On",
            controls: "Posture (25 checks), device binding, SSO + MFA",
          },
          {
            who: "neha",
            whoLabel: "Employees",
            device: "Personal device",
            path: "Clientless portal or secure browser",
            controls: "Watermark, clipboard and download policy",
          },
          {
            who: "alen",
            whoLabel: "Admins",
            device: "Managed",
            path: "Agent, ZTAA for RDP and SSH",
            controls: "Session recording, step-up MFA, time windows",
          },
          {
            who: "ext-dev",
            whoLabel: "Contractors",
            device: "Their own",
            path: "Clientless portal",
            controls: "Time-boxed access, recording, app scope",
          },
          {
            who: "",
            whoLabel: "Field workforce",
            device: "Mixed or mobile",
            path: "Clientless, in the browser",
            controls: "Geo and time context, MFA",
          },
          {
            who: "ext-auditor",
            whoLabel: "Auditors",
            device: "Their firm's",
            path: "Clientless, read-only",
            controls: "Watermark, no download, full logging",
          },
        ],
      },
      { kind: "scenes" },
      /* Source code, handed off to the pages that answer it properly.
         It sits after the use-case scenes and before the outcomes:
         the scenes have just shown who is getting access to what, and
         the repository is the one destination among them where the
         answer is a different page rather than another row. */
      {
        kind: "node",
        id: "source-code",
        node: (
          <IzCodeSpotlight
            /* the real mark, flat and in its own colours — the tanuki
               cannot be extruded from the SVG we ship; see the note
               at the top of IzCodeSpotlight */
            art="logo"
            logo="gitlab.svg"
            logoAlt="GitLab"
            eyebrow="Source code"
            heading="Remote access to your repositories is its own problem."
            emphasis="its own problem"
            body={[
              "A repository is not an application you publish to staff — it is the thing an attacker is working towards, reached by developers at home, by contractors on their own laptops, and by CI runners that never sleep. Giving all three a VPN gives all three the network.",
              "InstaSafe puts GitLab and GitHub behind the same access decision as everything else on this page: verified user, checked device, one application rather than a route into the estate. Self-hosted servers stop answering the internet; cloud organisations accept only your own egress address.",
            ]}
            ctaLabel="Secure access for GitLab"
            ctaHref="/solutions/secure-access-for-gitlab/"
          />
        ),
      },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["Three places, one door,", "one log"],
        accentFrom: 1,
        sub: "What follows from putting every access path through the same verification instead of four tools with four security models.",
        artifact: "remote-access-plane",
        side: "left",
        items: [
          {
            Icon: UsersThree,
            title: "No weak channel",
            body: "The vendor path is governed exactly as tightly as the employee path.",
          },
          {
            Icon: MapPin,
            title: "Location stops mattering",
            body: "The same verification runs at headquarters, at home and in a hotel.",
          },
          {
            Icon: FileText,
            title: "One audit trail",
            body: "Every access mode logs to one place, in one format, for one export.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "Is this just a VPN with new branding?",
            a: "No. A VPN grants membership of a network after one check at the door; this grants one application per session after checking user, device and context. The full architectural comparison sits on the VPN Alternative page.",
          },
          {
            q: "Can people work from personal devices?",
            a: "Yes, through the clientless portal or the secure enterprise browser, where watermarking, clipboard policy and download policy carry the load. Device posture applies wherever the agent is installed.",
          },
          {
            q: "What about field staff on poor connectivity?",
            a: "The portal is lightweight and runs in an ordinary browser, so a thin connection is enough to reach a named application. Geo and time context still apply to the session.",
          },
          {
            q: "What do administrators actually see?",
            a: "Per session: who connected, to what, from where and when, plus the recording where recording is enabled. One console covers every access path, instead of one console per tool.",
          },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "Warehouses on Linux, one access model", href: "/case-studies/Zero-trust-for-logistics/", kind: "case study", thumb: "/case-studies/logistics/hero.webp", desc: "An exposed Linux server blackened; cloud and on-prem applications governed from one place." },
          {
            title: "VPN Alternative",
            href: "/solutions/vpn-alternative/",
            kind: "solution",
            desc: "Why network membership is the wrong unit of access, in one table.",
          },
          {
            title: "Third-Party Access",
            href: "/solutions/third-party-access/",
            kind: "solution",
            desc: "Scoped, time-boxed, recorded access for everyone outside the payroll.",
          },
          {
            title: "BYOD",
            href: "/solutions/byod/",
            kind: "solution",
            desc: "Containing the session on a device you will never manage.",
          },],
      },
      {
        kind: "cta",
        title: "Bring every access path under one model.",
        emphasis: "one model.",
        sub: "Employees, admins, vendors, field staff and auditors: one verification, one policy engine, one log to export.",
      },
    ],
  },

  /* ═══════════════════ 3 · THIRD-PARTY ACCESS ═══════════════════ */
  "/solutions/third-party-access": {
    hero: {
      eyebrow: "THIRD-PARTY ACCESS",
      h1: "Give vendors a door, not the keys.",
      highlight: "not the keys.",
      sub: "Browser-based access to exactly the apps in scope. Nothing installed on their devices. Every session recorded. One click ends it all.",
      art: {
        slug: "third-party-access",
        layout: "side",
        alt: "A woman approves an access request while a contractor, a vendor and a partner in three countries wait on scoped, recorded sessions into internal apps and dev environments.",
      },
    },
    sections: [
      {
        kind: "answer",
        id: "answer",
        variant: "proof",
        eyebrow: "the plain answer",
        heading: "The third-party problem",
        answer:
          "Third parties are structurally your riskiest users: you don't control their devices, you can't set their security standards, and you often can't even name every individual using the credentials you issued. The traditional answers are all bad. A VPN account is network access for strangers, shared credentials destroy attribution, screen-sharing tools carry no policy at all, and anything with enough friction to feel safe gets routed around by the business. What works instead is a scoped grant: the vendor gets an application, for a stated period, with MFA (multi-factor authentication) in front of it and a recording behind it.",
        long: [
          "The awkward part of vendor access has always been the other company's IT department. Agents mean an MDM negotiation, laptops mean shipping hardware, and both mean a project before anyone can start work. A clientless grant removes the negotiation: their browser, their device, nothing installed, and a set of tiles that shows only what the contract covers.",
        ],
        slot: {
          kind: "terminal",
          title: "admin · vendor offboarding",
          badge: "AMC vendor",
          lines: [
            { cmd: "disable user r.kulkarni@amc-partner.example" },
            { out: "user disabled · 3 active sessions terminated", tone: "ok" },
            { out: "tiles revoked: SAP-PRD, RDP-BILLING-02", tone: "ok" },
            { out: "engagement window 12 Sep to 30 Sep cancelled", tone: "ok" },
            { out: "session recordings retained for audit", tone: "dim" },
            { out: "systems now reachable by this vendor: none", tone: "no" },
          ],
        },
      },
      {
        kind: "keyed",
        id: "pattern",
        layout: "rail",
        heading: "The InstaSafe pattern,",
        emphasis: "start to end.",
        rows: [
          {
            k: "SCOPE",
            text: "The vendor sees tiles for in-scope systems only. Not your network. Not the adjacent applications. The SAP support vendor sees SAP.",
            Icon: AppWindow,
          },
          {
            k: "DELIVER",
            text: "Clientless: their browser, their device, nothing installed, and no MDM negotiation with another company's IT.",
            Icon: Browser,
          },
          {
            k: "CONSTRAIN",
            text: "Time-boxed windows for engagement dates and working hours, geo conditions where they are relevant, and watermarking, clipboard and download policy on by default for external users.",
            Icon: Timer,
          },
          {
            k: "RECORD",
            text: "Privileged third-party sessions are recorded for replay. That is the literal answer to “what did they do on that server?”",
            Icon: VideoCamera,
          },
          {
            k: "END",
            text: "Contract over, one deprovisioning action. No orphaned VPN account discovered eight months later.",
            Icon: Prohibit,
          },
        ],
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["A pass that expires", "on its own"],
        accentFrom: 1,
        sub: "What a scoped, dated, recorded grant produces that a vendor VPN account never did.",
        artifact: "vendor-pass",
        side: "right",
        items: [
          {
            Icon: IdentificationCard,
            title: "Attribution by default",
            body: "Named individuals, named sessions, replayable actions. Shared-credential ambiguity ends.",
          },
          {
            Icon: Clock,
            title: "No orphaned access",
            body: "Expiry is a property of the grant, so nobody in IT has to remember it.",
          },
          {
            Icon: Lightning,
            title: "Onboard in minutes",
            body: "A new vendor is a user, a group and a set of tiles. No laptops shipped, no agent rollout.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "Do vendors have to install anything?",
            a: "No. Third-party access is clientless: the vendor signs in from an ordinary browser on their own device and sees tiles for the systems in scope.",
          },
          {
            q: "How do you manage risk on a device we don't control?",
            a: "The session controls carry the load: watermarking, clipboard policy, download policy, and recording on privileged sessions. Where an agent is installed, device posture applies on top of that.",
          },
          {
            q: "Can a vendor see our network?",
            a: "No. Only application tiles are presented. The network behind them is never shown, never routed to and never discoverable from the session.",
          },
          {
            q: "What evidence do we have if something goes wrong?",
            a: "Session recordings plus the event log (202 event types), exported to your SIEM in any of 7 formats. The evidence of the control is itself a control.",
          },
          {
            q: "How quickly can access be revoked?",
            a: "Immediately. Disabling the user terminates live sessions and removes every tile in the same action, with no per-system cleanup to remember.",
          },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "SAP for a national distributor network, server off the internet", href: "/case-studies/Zero-trust-for-SAP-Access/", kind: "case study", thumb: "/case-studies/sap-access/hero.webp", desc: "Unmanaged dealer devices admitted by device type and posture; the SAP host no longer answers the public internet." },
          {
            title: "Zero Trust Application Access",
            href: "/zero-trust-application-access/",
            kind: "platform",
            desc: "Web, RDP and SSH sessions brokered without a client on the endpoint.",
          },
          {
            title: "Clientless Access",
            href: "/clientless-remote-access/",
            kind: "platform",
            desc: "Full access with nothing installed on the other company's device.",
          },
          {
            title: "Endpoint Controls",
            href: "/platform/endpoint-controls/",
            kind: "platform",
            desc: "Watermark, clipboard, download and timeout inside the session.",
          },
          {
            title: "Banking & BFSI",
            href: "/industries/banking/",
            kind: "industry",
            desc: "Outsourcing oversight when the supervisor asks who touched the core.",
          },
          {
            title: "Manufacturing",
            href: "/industries/manufacturing/",
            kind: "industry",
            desc: "OEM and AMC engineers reaching one line, for one ticket.",
          },
        ],
      },
      {
        kind: "cta",
        title: "Give the next vendor a door.",
        emphasis: "a door.",
        sub: "Scoped tiles, an engagement-dated window, recorded sessions, and one action that ends all of it.",
      },
    ],
  },

  /* ═══════════════════════ 4 · BYOD ═══════════════════════ */
  "/solutions/byod": {
    hero: {
      eyebrow: "BYOD",
      h1: "Their device. Your rules. No MDM standoff.",
      highlight: "No MDM standoff.",
      sub: "Corporate access from personal devices, governed at the session rather than by seizing the phone.",
      art: {
        slug: "byod",
        layout: "side",
        alt: "A man works from a personal laptop while a device posture check clears his own laptop and phone for access and blocks an unmanaged Windows machine.",
      },
    },
    sections: [
      {
        kind: "answer",
        id: "answer",
        variant: "proof",
        eyebrow: "the plain answer",
        heading: "The BYOD dilemma",
        answer:
          "Employees will use personal devices; the only question is whether you have a policy for it or a blind spot. The classic enterprise answer, full MDM (mobile device management) enrolment, fails on human grounds: people reasonably refuse corporate control of a personal phone, and legal teams reasonably worry about wiping family photos. The classic ad-hoc answer, just let them log in, fails on security grounds: corporate data lands on ungoverned hardware. InstaSafe takes a third position, and it turns on where the control sits.",
        points: [
          {
            title: "Govern the session, not the device.",
            body: "Personal devices reach work through the clientless portal or the secure enterprise browser, and the rules live in that session rather than in the operating system.",
          },
          {
            title: "Data is used, never kept.",
            body: "Watermarking, clipboard policy and download rules mean the application renders on the device but leaves nothing behind when the tab closes.",
          },
          {
            title: "Nothing installed on personal property.",
            body: "No enrolment, no corporate agent on a personal phone, no wipe-my-phone anxiety, and no corporate files in the camera roll.",
          },
        ],
        slot: {
          kind: "grant-deny",
          grantHead: "Used on the device",
          denyHead: "Kept on the device",
          grant: [
            "The ERP screen, rendered live",
            "A ticket read and updated in the browser",
            "A payslip viewed, watermarked with the viewer's name",
            "A shift roster checked between deliveries",
          ],
          deny: [
            "No downloaded attachment",
            "No cached credential",
            "No copied text on the clipboard",
            "No corporate file in the camera roll",
          ],
        },
      },
      {
        kind: "keyed",
        id: "controls",
        layout: "grid",
        heading: "The control stack",
        emphasis: "for BYOD.",
        rows: [
          {
            k: "IDENTITY FIRST",
            text: "Full MFA, 6 methods. A personal device makes strong identity more important, not less.",
            Icon: Fingerprint,
          },
          {
            k: "CONTAINED DELIVERY",
            text: "Clientless portal or secure enterprise browser: the application renders, the data does not persist locally.",
            Icon: Browser,
          },
          {
            k: "SESSION CONTROLS",
            text: "Watermark, clipboard policy and download policy, on by default for the BYOD group.",
            Icon: SlidersHorizontal,
          },
          {
            k: "CONTEXT LIMITS",
            text: "Geo and time conditions where they are appropriate, and single-device login to stop credential sprawl.",
            Icon: MapPin,
          },
          {
            k: "GRADUATED TRUST",
            text: "An employee who volunteers for the agent can earn posture-checked, deeper access on their own device. It is opt-in, never imposed.",
            Icon: ArrowsClockwise,
          },
        ],
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["One device,", "two territories"],
        accentFrom: 1,
        sub: "What changes once the boundary is drawn around the session instead of around the hardware.",
        artifact: "byod-boundary",
        side: "left",
        items: [
          {
            Icon: Eye,
            title: "Governed, not hidden",
            body: "The shadow-IT channel becomes a channel you can see and police.",
          },
          {
            Icon: Lock,
            title: "Privacy fight avoided",
            body: "No corporate agent is installed on personal property in the default path.",
          },
          {
            Icon: Archive,
            title: "Clean offboarding",
            body: "Nothing was stored on the device, so nothing needs wiping from it.",
          },
        ],
      },
      {
        kind: "faq",
        items: [
          {
            q: "Is our data safe on a device we don't manage?",
            a: "The data is not on the device. It renders inside a governed session, and clipboard, download and watermark policy stop it persisting once the session ends.",
          },
          {
            q: "What about employee privacy?",
            a: "In the default path nothing is installed on the personal device. InstaSafe sees the work session (which application, when, from where) and not the device or what else is on it.",
          },
          {
            q: "What if the phone is stolen?",
            a: "Every session needs multi-factor authentication to start and nothing is cached, so there is nothing sitting there to open. Disabling the user ends the access outright.",
          },
          {
            q: "Does this replace MDM?",
            a: "No, the two coexist. MDM manages devices you own; InstaSafe governs access from every device, owned or not.",
          },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "A bank's mail server, reached only from checked devices", href: "/case-studies/Zero-trust-for-banking/", kind: "case study", thumb: "/case-studies/banking/hero.webp", desc: "Third-party support staff on Android and iOS, admitted by posture and identity, nothing else." },
          {
            title: "Clientless Access",
            href: "/clientless-remote-access/",
            kind: "platform",
            desc: "Full access with nothing installed on the endpoint.",
          },
          {
            title: "Secure Enterprise Browser",
            href: "/secure-enterprise-browser/",
            kind: "platform",
            desc: "A work browser where the containment is part of the window.",
          },
          {
            title: "Endpoint Controls",
            href: "/platform/endpoint-controls/",
            kind: "platform",
            desc: "Watermark, clipboard, download and timeout inside the session.",
          },],
      },
      {
        kind: "cta",
        title: "Let personal devices in without a standoff.",
        emphasis: "without a standoff.",
        sub: "No enrolment and no agent on personal property. Just a session that renders the work and keeps none of it.",
      },
    ],
  },

  /* ═════════════════ 5 · SECURE CLOUD ACCESS ═════════════════ */
  "/solutions/secure-cloud-access": {
    hero: {
      eyebrow: "SECURE CLOUD ACCESS",
      h1: "Your apps moved to the cloud. Did your access control?",
      highlight: "Did your access control?",
      sub: "One identity, one policy engine and one audit trail, across data centre, multi-cloud and SaaS.",
      art: {
        slug: "secure-cloud-access",
        layout: "wide",
        alt: "A man at a laptop passes one identity, device and policy check that opens AWS, Azure and Google Cloud alike.",
      },
    },
    sections: [
      {
        kind: "answer",
        id: "answer",
        variant: "ledger",
        eyebrow: "the plain answer",
        heading: "What cloud migration quietly did to access control",
        answer:
          "The on-premises ERP sat behind the firewall; its cloud successor sits behind whatever login screen the vendor shipped. Multiply that by every migrated workload and every adopted SaaS (software-as-a-service) tool, and the result is dozens of independent front doors with independent, usually password-only, locks, while the security team's controls still guard a data centre that matters less each quarter.",
        points: [
          {
            title: "SaaS comes under one login.",
            body: "SSO (single sign-on) and MFA (multi-factor authentication) sit in front of the applications the vendor would otherwise let in on a password.",
          },
          {
            title: "Cloud-hosted private apps get gateways.",
            body: "Applications in a VPC or VNet sit behind blackened gateways exactly as on-premises applications do, with the same posture gate and the same per-session tunnel.",
          },
          {
            title: "Policy and logging are identical everywhere.",
            body: "The user cannot tell where an application is hosted, which is the point: neither can the attacker.",
          },
        ],
        long: [
          "Nothing about this asks you to move workloads back, standardise on one cloud, or rebuild policy per platform. The access layer sits above the hosting decision, so the hosting decision stops being a security decision.",
        ],
        slot: { kind: "plate", slug: "one-front-desk" },
      },
      {
        kind: "keyed",
        id: "unifies",
        layout: "grid",
        heading: "What gets",
        emphasis: "unified.",
        rows: [
          {
            k: "SAAS",
            text: "Single sign-on over SAML, OAuth and OIDC, plus MFA and contextual policy, on Microsoft 365, Zoho, Salesforce and the rest of the stack.",
            Icon: Browser,
          },
          {
            k: "CLOUD-PRIVATE",
            text: "Gateways in front of applications hosted in a VPC or VNet: blackened, per-session tunnels, posture-gated, exactly as on-premises.",
            Icon: CloudCheck,
          },
          {
            k: "HYBRID",
            text: "On-premises policy extends to the cloud rather than being rebuilt per platform, and overlapping-IP and routing pain disappears because access is application-level, not network-level.",
            Icon: GitMerge,
          },
          {
            k: "VISIBILITY",
            text: "One log across all of it: 202 event types, exported to your SIEM in any of 7 formats.",
            Icon: Database,
          },
        ],
      },
      { kind: "scenes" },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["One stratum under", "every cloud"],
        accentFrom: 1,
        sub: "What a single access layer above the hosting decision is actually worth, once every workload has landed somewhere different.",
        artifact: "cloud-access-layer",
        side: "right",
        items: [
          {
            Icon: Key,
            title: "One lock everywhere",
            body: "Every cloud front door takes the same identity, device and context check.",
          },
          {
            Icon: ArrowsClockwise,
            title: "Migration without regression",
            body: "Moving a workload to a cloud stops meaning a step down in security.",
          },
          {
            Icon: FileText,
            title: "One report",
            body: "Who touched what, in every cloud, answers from a single log.",
          },
        ],
      },
      {
        kind: "aside",
        id: "scope",
        label: "HONEST SCOPE",
        text: "Bringing an application under single sign-on makes it visible in the console. Finding SaaS that nobody told IT about is a different job. That is what a CASB (cloud access security broker) is built for, and InstaSafe is not one. We govern access to the applications you know about, thoroughly, and we say so rather than implying discovery we do not do.",
      },
      {
        kind: "faq",
        items: [
          {
            q: "Do you support more than one cloud?",
            a: "Yes. Gateways run on the major clouds (AWS, Azure, Oracle Cloud, IBM Cloud, Digital Ocean), and the policy is uniform wherever they sit.",
          },
          {
            q: "Does reaching a SaaS application need the agent?",
            a: "No. The single sign-on path is clientless, so an ordinary browser is enough.",
          },
          {
            q: "What about SaaS nobody has told IT about?",
            a: "Applications brought under single sign-on become visible in the console. Discovering unknown SaaS is a CASB problem, and not one InstaSafe claims to solve.",
          },
          {
            q: "Will cloud applications feel slower?",
            a: "Connections run direct between the user and the application, so there is no forced hairpin through a concentrator or through a vendor's cloud.",
          },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "SAP on AWS and on-prem web apps under one policy", href: "/case-studies/Zero-trust-for-ERP-Access/", kind: "case study", thumb: "/case-studies/erp-access/hero.webp", desc: "A snacks manufacturer retired OpenVPN and gave consultants role-scoped access from one dashboard." },
          {
            title: "Zero Trust Application Access",
            href: "/zero-trust-application-access/",
            kind: "platform",
            desc: "Web, RDP, SSH and database sessions brokered through one portal.",
          },
          {
            title: "Single Sign-On",
            href: "/zero-trust-features/single-sign-on/",
            kind: "platform",
            desc: "One credential in front of every application, SaaS included.",
          },
          {
            title: "Integrations",
            href: "/integrations/",
            kind: "platform",
            desc: "The directories, identity providers and SIEMs this plugs into.",
          },],
      },
      {
        kind: "cta",
        title: "One front door for every cloud you're on.",
        emphasis: "every cloud you're on.",
        sub: "Bring SaaS, cloud-hosted applications and the data centre under one identity check, one device check and one log.",
      },
    ],
  },
};
