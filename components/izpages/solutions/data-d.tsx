"use client";
import {
  Bank,
  BookOpenText,
  Browser,
  Buildings,
  Bug,
  Certificate,
  ChartBar,
  ClipboardText,
  Desktop,
  DownloadSimple,
  Eye,
  FileText,
  Fingerprint,
  Funnel,
  Globe,
  Key,
  Laptop,
  ListChecks,
  LockKey,
  MagnifyingGlass,
  Path,
  Printer,
  Prohibit,
  SealCheck,
  ShieldCheck,
  ShieldWarning,
  Stack,
  Stamp,
  Timer,
  Terminal,
  UsersThree,
  Warning,
} from "@phosphor-icons/react";
import { ZeroCalligram } from "@/components/izanswer/ZeroCalligram";
import { ZeroDraw } from "@/components/izdraw/ZeroDraw";
import type { SolutionBodies } from "./solutions-types";
import { SebSimulator } from "@/components/izpages/seb/SebSimulator";
import { LegalProse } from "@/components/izpages/legal/LegalProse";
import { SitemapLinks } from "@/components/izpages/legal/SitemapLinks";
import { TrustMarks, Disclosure } from "@/components/izpages/trust/TrustBlocks";
import { GlossaryList } from "@/components/izpages/glossary/GlossaryList";
import { ReportDownload } from "@/components/izpages/report/ReportDownload";

/* ============================================================
   data-d.tsx — the fourth lane (2026-09-06): pages that are NOT
   /solutions/* but take the same renderer, because a page is a hero
   and an ordered list of sections whatever its URL is.

     /clientless-remote-access     an old, indexed solution URL — the one
                                   of the ten the user asked to keep and
                                   build (the other nine redirect to the
                                   page that superseded them, see
                                   lib/redirects.ts)
     /secure-enterprise-browser    the platform page for the governed
                                   browser: a real simulator at fold 2
                                   (`node` section), a drawn architecture
                                   in the outcomes
     /what-is-zero-trust           the guide, rebuilt from the old page's
     /craft-a-zero-trust-strategy  copy — every claim kept, the unsourced
                                   "40%" dropped
     /instasafe-on-gem             the GeM listing page
     /privacy-policy, /terms-and-conditions, /ios-app-terms-of-use, /sitemap
                                   prose bodies (`node` → LegalProse /
                                   SitemapLinks), verbatim legal copy

   ScaffoldPage renders any registry path that has a body here, so a
   page moves from the scaffold to a built page by appearing in this
   map — no route file, no kind check.

   ▸ NO VANITY NUMBERS · NO INDEX NUMBERS · NO CLAIMS WITHOUT A SOURCE ◂
   The old pages' "reduces costs by more than 40%" and "over 300
   enterprises" are gone. Capability facts only.
   ============================================================ */

const DOCS = "https://docs.instasafe.com/Zero%20Trust%20Application%20Access/";
const GEM_ZTNA =
  "https://mkp.gem.gov.in/information-technology-broadcasting-telecommunications/instasafeztna/p-5116877-98739963914-cat.html#variant_id=5116877-98739963914";
const GEM_SA =
  "https://mkp.gem.gov.in/information-technology-broadcasting-telecommunications/instasafe-secure-access/p-5116877-43707888213-cat.html#variant_id=5116877-43707888213";
const GEM_MFA =
  "https://mkp.gem.gov.in/multi-factor-authentication-software/instasafe-multifactor-authenticator/p-5116877-9726479671-cat.html#variant_id=5116877-9726479671";

export const BODIES_D: SolutionBodies = {
  /* ═══════════════════════ CLIENTLESS REMOTE ACCESS ═══════════════════════ */
  "/clientless-remote-access": {
    hero: {
      eyebrow: "CLIENTLESS REMOTE ACCESS",
      h1: "Zero Trust access. Zero install.",
      highlight: "Zero install.",
      sub: "Web, RDP, SSH and VNC applications open straight from a browser tab, checked, scoped and recorded, with nothing to deploy on the device. Built for contractors, BYOD and the first day of a new joiner.",
      /* The docs root 404s for this page's subject; the agentless
         chapter is the page that actually documents the portal. */
      secondary: { label: "How the portal works", href: `${DOCS}agentless/` },
      /* `show` is higher than the 0.66 default because the figure sits
         low in this plate: the desk edge is around three quarters down,
         and the stage crops from the bottom. At 0.82 the browser card,
         the person and the desk surface all survive and the cut lands
         in the legs, which is where every other scene on these pages
         is cut too. */
      art: {
        slug: "clientless-remote-access",
        show: 0.82,
        layout: "wide",
        alt: "A man works at a laptop while a browser window beside him opens an application by URL with no agent installed, and a cloud gateway carries the session on to an office PC, a MacBook and a Linux server.",
      },
    },
    sections: [
      {
        kind: "answer",
        id: "what",
        variant: "proof",
        eyebrow: "the plain answer",
        heading: "The browser is the client.",
        headingEmphasis: "the client.",
        answer:
          "Clientless access publishes an application through the InstaSafe portal instead of extending a network to a device. The person signs in with identity, a second factor and device context, and the application they are entitled to opens in the tab: a web app as itself, a Windows desktop or a Linux host as a rendered session. No agent is installed, no tunnel is built to the device, and nothing on the device is ever a member of the network. That is why it fits the people you cannot manage: an outside team, a personal laptop, a joiner whose hardware has not arrived.",
        points: [
          {
            title: "Third parties, without managing their devices.",
            body: "A contractor gets the one application in scope, from whatever machine they own. Their device never joins anything, so there is nothing to un-join when the contract ends.",
          },
          {
            title: "Every OS, every browser.",
            body: "Keeping an agent working across Windows, macOS, Linux, ChromeOS and whatever a vendor turns up with is a support queue. A browser tab is already there.",
          },
          {
            title: "Need-to-know, by construction.",
            body: "The portal shows what the person is entitled to and nothing else. There is no subnet behind the tab to explore.",
          },
        ],
        long: [
          "Clientless is one of two ways in. Thick clients, non-HTTP protocols and always-on machines still take the agent and Zero Trust Network Access. The two share one policy, one directory and one log, so the choice per application comes down to the application itself.",
        ],
        slot: { kind: "plate", slug: "browser-only-doorway" },
      },
      {
        kind: "keyed",
        id: "opens",
        layout: "grid",
        heading: "What opens in a tab,",
        emphasis: "and how.",
        sub: "Four application types publish through the portal today. Each one keeps its own protocol behind the gateway and shows the person a session, never a host.",
        rows: [
          { k: "WEB", Icon: Globe, text: "Internal HTTP and HTTPS applications, published as themselves behind the gateway. The user sees the app; the app sees a governed session." },
          { k: "RDP", Icon: Desktop, text: "Windows desktops and published applications rendered in the tab, with clipboard, drive and print mapping decided by policy. The session is recorded when policy says so." },
          { k: "SSH", Icon: Terminal, text: "Linux hosts as a terminal in the tab. The private key never leaves the gateway; the person authenticates as themselves and the session carries their name." },
          { k: "VNC", Icon: Eye, text: "Remote console access for the machines that only speak VNC: lab hosts, appliances, the box under the desk, all under the same identity and the same recording." },
        ],
        footNote: "Every session starts with the same check: identity, second factor, device context, policy. The portal is the front door, not a shortcut around it.",
      },
      {
        kind: "versus",
        id: "compare",
        heading: "Agent or browser?",
        emphasis: "The honest split.",
        sub: "Both are InstaSafe. One policy, one directory, one log. Pick per application, and mix freely.",
        label: "quick scan _ agent vs clientless",
        usLabel: "Clientless (portal)",
        legacyLabel: "Agent (ZTNA)",
        rows: [
          { key: "Installed on the device", value: "Nothing", legacyValue: "The InstaSafe agent", diff: true },
          { key: "Best for", value: "Contractors, BYOD, day-one access, kiosks", legacyValue: "Managed fleets, thick clients, always-on", diff: true },
          { key: "Application types", value: "Web, RDP, SSH, VNC", legacyValue: "Anything with an IP, plus the four", diff: true },
          { key: "Device posture", value: "Browser and OS signals at sign-in", value2: "", legacyValue: "25 checks, re-evaluated during the session" as string, diff: true },
          { key: "Identity and MFA", value: "Same directory, same second factor", legacyValue: "Same directory, same second factor" },
          { key: "Session recording", value: "RDP, SSH and VNC sessions, by policy", legacyValue: "By policy" },
          { key: "Network membership", value: "None, ever", legacyValue: "None: a per-app tunnel", diff: false },
          { key: "Log", value: "The same 202 event types", legacyValue: "The same 202 event types" },
        ].map(({ value2: _unused, ...r }) => r),
        footNote: "Clientless sees the device through the browser, so posture is a sign-in decision rather than a continuous one. Where continuous posture is the requirement, that application takes the agent.",
      },
      {
        kind: "cards",
        id: "who",
        heading: "Who it is",
        emphasis: "built for.",
        cards: [
          { Icon: UsersThree, title: "Outside teams", body: "Auditors, consultants, vendors' engineers: the one system in scope, for the length of the engagement, from their own machines." },
          { Icon: Laptop, title: "Personal devices", body: "The board member's iPad, the sales lead's home laptop. Access to the app, nothing installed, nothing the company has to wipe later." },
          { Icon: Key, title: "Day one", body: "The joiner whose laptop is in transit gets the HR portal and the wiki from any browser, under their real identity, before the hardware lands." },
          { Icon: Stack, title: "Shared and locked-down machines", body: "Kiosks, branch terminals and warehouse PCs that will never take an installer, reaching the one application each of them exists for." },
        ],
      },
      {
        kind: "aside",
        id: "scope",
        label: "Honest scope",
        text: "Clientless publishes what a browser can render. A desktop client that speaks its own protocol, a softphone, a machine that must be reachable before anyone logs in: those take the agent and Zero Trust Network Access. Same console, same policy, different path.",
        href: { label: "Zero Trust Network Access", href: "/zero-trust-network-access/" },
      },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["What changes when the client", "is the browser."],
        accentFrom: 1,
        sub: "Three consequences of publishing the application instead of extending the network.",
        /* The glass session room — the rendered session with its four
           controls on the wall (record, watermark, clipboard, download).
           The shelf plate fits the argument too, but it is portrait and
           a 1.5k-tall figure in this slot dwarfs the three outcomes
           under it. */
        artifact: "glass-session-room",
        side: "right",
        items: [
          { Icon: Prohibit, title: "Nothing to deploy", body: "No agent to package, push, patch or explain to a vendor's IT team. The access starts the day the policy does." },
          { Icon: Globe, title: "Every device counts", body: "Any OS with a modern browser is a supported device. The support queue for the client disappears because there is no client." },
          { Icon: LockKey, title: "Scoped to the tab", body: "The session is the boundary. Close the tab and the access is gone; there is no network membership to revoke afterwards." },
        ],
      },
      {
        kind: "faq",
        heading: "clientless access, answered.",
        items: [
          { q: "How is this different from a VPN portal?", a: "A VPN portal is a web front to network access: once through it, the device has a route. Clientless access publishes the application itself and never gives the device a route to anything. There is no subnet behind the tab." },
          { q: "Does it work for third-party contractors?", a: "That is the primary case. The contractor signs in as themselves, passes the second factor, and reaches the one application in scope from their own machine. Nothing is installed, so nothing has to be removed when the engagement ends. The account is disabled and the access is gone." },
          { q: "Which applications can be published?", a: "Anything a browser can render: HTML web applications and SaaS, plus RDP, SSH and VNC sessions rendered in the tab. Thick clients and non-HTTP protocols take the agent." },
          { q: "Can sessions be recorded?", a: "RDP, SSH and VNC sessions can be recorded by policy, and every session, web included, writes to the same log the rest of the platform uses, with the person's real identity on it." },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "Zero Trust Application Access", href: "/zero-trust-application-access/", kind: "platform", desc: "The portal, and the seven application types it publishes." },
          { title: "Zero Trust Network Access", href: "/zero-trust-network-access/", kind: "platform", desc: "The agent path for everything a browser cannot render." },
          { title: "Third-Party & Vendor Access", href: "/solutions/third-party-access/", kind: "solution", desc: "Scoped, time-boxed, recorded access for outside teams." },
          { title: "BYOD Security", href: "/solutions/byod/", kind: "solution", desc: "Personal devices contained, no MDM." },
        ],
      },
      {
        kind: "cta",
        title: "Publish one application to an outside team, this week.",
        emphasis: "this week.",
        sub: "A 30-minute walkthrough of the portal against your own application: who gets in, from what, and what they can reach after that.",
      },
    ],
  },

  /* ═══════════════════════ SECURE ENTERPRISE BROWSER ═══════════════════════ */
  "/secure-enterprise-browser": {
    hero: {
      eyebrow: "SECURE ENTERPRISE BROWSER",
      h1: "The browser that doesn't leak.",
      highlight: "doesn't leak.",
      sub: "A hardened Chromium browser with the controls at the tab: clipboard, download, upload, print, watermark and screenshot decided by policy, URL filtering before a request leaves the device, and MFA built in. The same browser your people already know, under different rules.",
      secondary: { label: "Try the browser", href: "#simulator" },
      align: "center",
    },
    sections: [
      /* The console is the first thing under the lead. This page argues
         that the control sits at the tab, and the fastest way to make
         that land is to hand the reader the tab: centred hero, then the
         window, then the explanation. Everything below assumes the
         reader has already typed something into it. */
      { kind: "node", id: "simulator", node: <SebSimulator /> },
      {
        kind: "answer",
        id: "what",
        variant: "proof",
        eyebrow: "the plain answer",
        heading: "What a secure enterprise browser actually is",
        headingEmphasis: "actually is",
        answer:
          "It is Chromium, the open-source engine behind Chrome and Edge, built and signed by InstaSafe, with enterprise policy compiled in rather than bolted on. The person opens it and sees a browser. The administrator sees a session with rules: which sites are reachable, whether text can leave the tab, whether a file can come down or go up, whether the screen can be printed or captured, and whose name is watermarked across it. The rules apply per application and per user, in the moment the action is attempted, on any device including one the company does not own. That last part is the point: it is the way to put data-loss prevention on an unmanaged laptop without managing the laptop.",
        points: [
          { title: "Chromium you already know.", body: "Same tabs, same shortcuts, same extensions model. Zero retraining, and the web apps you run keep working because it is the same engine they were tested on." },
          { title: "Policy at the tab, not at the perimeter.", body: "The control sits where the data is seen and moved. A copy is refused in the tab; a download is refused in the tab; a print is refused in the tab." },
          { title: "MFA and posture built in.", body: "The browser is an InstaSafe client. It authenticates the person, checks the device it is running on, and carries the session through the same gateway as everything else." },
          { title: "Visibility that names the person.", body: "Every refusal and every allowed action lands in the same log as the rest of the platform: who, on what device, in which application, and what happened." },
        ],
        long: [
          "It replaces neither the agent nor the portal. It is the third way in, for SaaS and web applications that must be reachable from devices you do not control, where the question is who gets in and what leaves.",
        ],
        slot: { kind: "plate", slug: "browser-chassis" },
      },
      {
        kind: "keyed",
        id: "controls",
        layout: "grid",
        heading: "The controls,",
        emphasis: "applied in the moment.",
        sub: "Each one is a per-application, per-user policy. None of them needs the web application to change.",
        rows: [
          { k: "CLIPBOARD", Icon: ClipboardText, text: "Copy out of a governed application is refused, or allowed only into other governed tabs. Paste in is a separate rule." },
          { k: "DOWNLOAD", Icon: DownloadSimple, text: "Files stay on the server. Where a download is allowed it can be watermarked, and it is always logged with the person's name." },
          { k: "UPLOAD", Icon: Stack, text: "Uploads into an application can be blocked outright or limited by type, so a customer-data export never becomes an attachment somewhere else." },
          { k: "PRINT", Icon: Printer, text: "Print and print-to-PDF refused on the applications where paper is the leak." },
          { k: "WATERMARK", Icon: Stamp, text: "The person's identity, the session and the time, across every governed page. It shows up in any photograph of the screen." },
          { k: "SCREENSHOT", Icon: Prohibit, text: "Screen capture and recording blocked on governed tabs on the platforms that expose the control." },
          { k: "URL FILTERING", Icon: Funnel, text: "Allow-lists and categories evaluated in the browser, before a request leaves the device. A blocked site shows the policy, not a spinner." },
          { k: "SAFE BROWSING", Icon: ShieldCheck, text: "Known-malicious destinations, forced redirects and pop-under abuse stopped at the engine, with no plugin to keep updated." },
          { k: "TLS INSPECTION", Icon: LockKey, text: "Certificate policy enforced by the browser, so a downgraded or mis-issued connection to a governed application is refused rather than warned about." },
        ],
      },
      {
        kind: "versus",
        id: "compare",
        heading: "A free browser,",
        emphasis: "and a governed one.",
        sub: "The engine is the same. What differs is who decides what the tab may do.",
        label: "quick scan _ free vs governed",
        usLabel: "InstaSafe Secure Browser",
        legacyLabel: "Consumer browser",
        rows: [
          { key: "Built for", value: "Enterprise sessions on any device", legacyValue: "Individuals", diff: true },
          { key: "Data-loss controls", value: "Clipboard, download, upload, print, watermark, capture", legacyValue: "None", diff: true },
          { key: "Extensions", value: "Allow-listed by policy", legacyValue: "Anything the user installs", diff: true },
          { key: "Pop-ups and redirects", value: "Blocked at the engine", legacyValue: "Per-site, user-managed", diff: true },
          { key: "Authentication", value: "MFA built in, device checked", legacyValue: "Whatever the site asks for", diff: true },
          { key: "Visibility", value: "Every action, with a name on it", legacyValue: "Browser history on the device", diff: true },
          { key: "Zero-day exposure", value: "Patched build, pushed by InstaSafe", legacyValue: "Whenever the user updates", diff: true },
          { key: "Engine", value: "Chromium", legacyValue: "Chromium" },
        ],
      },
      {
        kind: "cards",
        id: "why",
        heading: "What is wrong with the browser",
        emphasis: "everyone already has",
        cards: [
          { Icon: Browser, title: "It was built for a person", body: "A consumer browser optimises for the individual using it. Nothing in it exists to decide what a company's data may do inside a tab." },
          { Icon: Warning, title: "Pop-ups and forced redirects", body: "A malicious page can redirect, pop under and prompt. The engine allows it because the person might have wanted it." },
          { Icon: Bug, title: "Extensions see everything", body: "An extension reads every page and every form. A compromised one is a keylogger the company installed for itself." },
          { Icon: ShieldWarning, title: "It holds the keys", body: "Saved passwords, session cookies and history sit on a device the company may not own, protected by whatever the device's owner chose." },
        ],
      },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["Data stays in", "the governed experience."],
        accentFrom: 1,
        sub: "Three things change the day the controls move from the perimeter to the tab.",
        artifact: "seb-architecture",
        side: "left",
        items: [
          { Icon: ClipboardText, title: "DLP at the point of use", body: "The control lives where the data is actually seen and moved. There is no exfiltration path that does not pass through the tab." },
          { Icon: Laptop, title: "BYOD without agents", body: "An unmanaged laptop becomes a usable, governed device the moment the browser is installed. Nothing else touches it." },
          { Icon: Browser, title: "Zero retraining", body: "It is Chromium. The person already knows how to use it, and the web applications already run on it." },
        ],
      },
      {
        kind: "faq",
        heading: "the secure browser, answered.",
        items: [
          { q: "What is the InstaSafe Secure Enterprise Browser?", a: "A Chromium build, signed and maintained by InstaSafe, with enterprise policy compiled in: data-loss controls at the tab, URL filtering in the browser, MFA and device checks built in, and every action logged with the person's name. Chromium is the open-source engine behind Chrome and Edge." },
          { q: "Why not just manage Chrome with policies?", a: "Managed Chrome policies need a managed device. The secure browser carries its policy with it, so it governs a session on a device the company does not own, a contractor's laptop or a personal machine, and it authenticates and checks that device as part of the InstaSafe platform rather than as a separate estate." },
          { q: "Which controls exist?", a: "Clipboard, download, upload, print, watermark and screenshot per application; URL filtering and safe browsing before a request leaves the device; TLS certificate policy; an extension allow-list. Each is a per-user, per-application rule." },
          { q: "Which operating systems are supported?", a: "Windows, macOS and Linux. The controls that depend on the operating system, screen capture in particular, apply where the platform exposes the control." },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "Endpoint Controls", href: "/platform/endpoint-controls/", kind: "platform", desc: "What the session allows after access is granted: the same rules, on the agent path." },
          { title: "Zero Trust Application Access", href: "/zero-trust-application-access/", kind: "platform", desc: "Web, SSH, RDP and thick clients under one policy." },
          { title: "BYOD Security", href: "/solutions/byod/", kind: "solution", desc: "Personal devices contained, no MDM." },
          { title: "Clientless Remote Access", href: "/clientless-remote-access/", kind: "solution", desc: "Applications in a tab, nothing installed." },
        ],
      },
      {
        kind: "cta",
        title: "Put one SaaS application under the governed browser.",
        emphasis: "the governed browser.",
        sub: "A 30-minute walkthrough on your own application and your own device policy: what leaves, what does not, and what the log says afterwards.",
      },
    ],
  },

  /* ═══════════════════════ WHAT IS ZERO TRUST ═══════════════════════ */
  "/what-is-zero-trust": {
    hero: {
      eyebrow: "WHAT IS ZERO TRUST",
      h1: "What is Zero Trust? The complete guide.",
      highlight: "The complete guide.",
      sub: "Security used to be a castle with a moat: inside the wall, trusted. The wall is gone. Applications live everywhere and so do the people. Zero Trust is the model that replaced it: no implicit trust for anyone, continuous verification, and access to exactly what was asked for.",
      secondary: { label: "Craft a strategy", href: "/craft-a-zero-trust-strategy/" },
      /* The one hero on the site whose artwork is a component rather
         than a rendered scene: a zero built out of the vocabulary,
         which re-spells itself in InstaSafe's own terms on hover. It
         belongs beside the question rather than further down the page,
         because the question IS "what is zero trust" and the ring
         answers it before the sub-headline does. */
      art: { node: ZeroCalligram, layout: "side" },
    },
    sections: [
      {
        kind: "answer",
        id: "definition",
        variant: "proof",
        eyebrow: "the definition",
        heading: "Never trust, always verify.",
        headingEmphasis: "always verify.",
        answer:
          "A Zero Trust model is a security strategy that assigns no implicit trust to any user or device by default. Everyone, inside the office or outside it, is continuously validated and authorised before being granted the least access that does the job, and then only for as long as the job lasts. It is not a product. It is a set of principles that a platform can enforce, and the five below are the ones every framework agrees on.",
        points: [
          { title: "Never trust, always verify.", body: "No implicit trust for any user, anywhere, inside or outside the network. Location is a signal, not a credential." },
          { title: "Continuous risk and trust assessment.", body: "Every access request is treated as unique. The context and the risk are validated before access, and re-validated during it." },
          { title: "Least privilege.", body: "People reach only the resources they are entitled to, and nothing else. There is no network behind the application to explore." },
          { title: "Centralised policy.", body: "Security teams decide who reaches what from one place, with role-based policy rather than per-system exceptions." },
          { title: "Complete visibility.", body: "Every access decision is logged with the person, the device and the context, so a threat is identified from the record rather than reconstructed afterwards." },
        ],
        slot: { kind: "plate", slug: "three-principles" },
      },
      {
        kind: "keyed",
        id: "components",
        layout: "grid",
        heading: "The components",
        emphasis: "every Zero Trust model has.",
        sub: "Zero Trust is a combination of capabilities rather than one control. These four are the skeleton; a platform is how they are made to agree with each other.",
        rows: [
          { k: "IDENTITY & ACCESS", Icon: Fingerprint, text: "Authentication that considers the person and the device, with multi-factor authentication as the second layer on top of a password, or in place of it.", href: "/platform/iam/" },
          { k: "MICRO-SEGMENTATION", Icon: Path, text: "The estate divided into isolated segments, each with its own perimeter. A person reaches a segment by rule, so a breached device cannot move sideways.", href: "/zero-trust-network-access/" },
          { k: "POLICY ENGINE", Icon: ListChecks, text: "Every request evaluated against identity, device identity and posture, location and behaviour, and answered on a need-to-know basis.", href: "/platform/trust-engine/" },
          { k: "VISIBILITY", Icon: Eye, text: "Complete, real-time visibility of user and network activity. The posture of the whole estate is readable from one place.", href: "/platform/endpoint-controls/" },
        ],
      },
      {
        kind: "keyed",
        id: "how",
        layout: "grid",
        heading: "How the InstaSafe model",
        emphasis: "works.",
        sub: "Four design decisions, each one answering a specific way the old model failed.",
        rows: [
          { k: "SPLIT PLANE", Icon: Path, text: "The control plane, where trust is established, is separated from the data plane, where data moves. Enterprise data never transits InstaSafe's machines, which is what makes the privacy claim a property of the architecture rather than a promise." },
          { k: "DROP-ALL FIREWALL", Icon: Prohibit, text: "The gateway drops every packet it has not been told to expect. Nothing on the internet can learn that the address exists. The network is blackened to everyone outside it." },
          { k: "SINGLE-PACKET AUTHORISATION", Icon: Key, text: "A single signed message tells the gateway to expect one authenticated device. The door opens for that device, for that session, and stays dark to everyone else." },
          { k: "LEAST PRIVILEGE", Icon: LockKey, text: "Access is to the one application requested, never to the segment it lives on. Insider threat and lateral movement have no path to travel." },
        ],
      },
      {
        kind: "keyed",
        id: "steps",
        layout: "rail",
        heading: "Five steps to implement",
        emphasis: "Zero Trust.",
        sub: "Every organisation does this in phases and keeps refining. These are the phases.",
        rows: [
          { k: "PROTECT SURFACE", Icon: MagnifyingGlass, text: "Identify the assets that must be protected: the data, the applications, the cloud resources. This is smaller than the attack surface, which is the point." },
          { k: "TRANSACTION FLOWS", Icon: Path, text: "Map how traffic actually moves between those assets and the devices that reach them. The map decides where enforcement belongs." },
          { k: "ARCHITECTURE", Icon: Stack, text: "Design from the flows: how many gateways, where they sit, where the controller lives, what stays on-premise." },
          { k: "POLICY", Icon: ListChecks, text: "Write the rules in the controller: who reaches what, when, under which conditions, and how people are provisioned and de-provisioned." },
          { k: "MONITOR", Icon: Eye, text: "Read the logs. Every user and network event is evidence; corrective action comes from the record, not from a report of a breach." },
        ],
      },
      {
        kind: "cards",
        id: "benefits",
        heading: "What an enterprise gets",
        emphasis: "from adopting it.",
        cards: [
          { Icon: ShieldCheck, title: "Secure connectivity, anywhere", body: "Critical applications reachable by the people entitled to them from wherever they are, with the same check every time." },
          { Icon: UsersThree, title: "Policy per person and device", body: "An identity-centric model lets access policy be written for the person and the device, not for the subnet they happen to be on." },
          { Icon: Eye, title: "Every access logged", body: "All traffic decisions are recorded for audit. Vulnerabilities and threats are identified from the log rather than guessed at." },
          { Icon: Buildings, title: "Remote work, outsourcing, cloud", body: "The transitions that broke the perimeter model (remote teams, third parties, cloud migration) become policy changes instead of projects." },
        ],
      },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["Every request decided", "on its own evidence."],
        accentFrom: 1,
        sub: "Three things that follow once trust is a decision rather than a default.",
        /* The cutaway tower: identity, device, network, application as
           four floors, each checked on the way up. Zero Trust drawn as
           the four questions rather than as rings around a castle. */
        artifact: "platform-cutaway-tower",
        side: "right",
        items: [
          { Icon: ShieldCheck, title: "Breach contained", body: "A compromised credential or device reaches one application, not a network. There is no lateral path to travel." },
          { Icon: Prohibit, title: "Nothing scannable", body: "A blackened gateway cannot be found, fingerprinted or exploited ahead of the patch. The attack surface is the protect surface." },
          { Icon: Certificate, title: "Evidence by default", body: "The control writes the record. Audit questions are answered from the log the platform already keeps." },
        ],
      },
      {
        kind: "faq",
        heading: "zero trust, answered.",
        items: [
          { q: "Is Zero Trust a product?", a: "No. It is a security model, a set of principles. A platform like InstaSafe enforces those principles: identity and MFA, device trust, a policy engine, per-application access and a single log. Buying a product does not make an organisation Zero Trust; enforcing the principles does." },
          { q: "How is Zero Trust different from a VPN?", a: "A VPN extends the network to a device and trusts whatever is on it. Zero Trust never extends the network: it verifies the person and the device, then connects them to one application through a tunnel scoped to it. The network stays invisible." },
          { q: "Does Zero Trust work for on-premise applications?", a: "Yes. The gateway sits in front of the application wherever it lives, in a data centre or a private or public cloud, and the same policy applies. InstaSafe also deploys the whole platform on-premise for regulated and air-gapped estates." },
          { q: "Where do I start?", a: "With the protect surface: the handful of applications and data stores that matter most. Put them behind the gateway, write the policy, read the log, then widen. The strategy guide walks through the five steps." },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "Craft a Zero Trust strategy", href: "/craft-a-zero-trust-strategy/", kind: "resource", desc: "The five-step path, mapped to how InstaSafe actually deploys." },
          { title: "Zero Trust Network Access", href: "/zero-trust-network-access/", kind: "platform", desc: "Users reach the app, never the network behind it." },
          { title: "The Trust Engine", href: "/platform/trust-engine/", kind: "platform", desc: "Where the conditions are weighed and the answer comes back." },
          { title: "Why InstaSafe", href: "/why-instasafe-zero-trust/", kind: "resource", desc: "The premise, the architecture, and what it costs an attacker." },
        ],
      },
      {
        kind: "cta",
        title: "See the model running against your own applications.",
        emphasis: "your own applications.",
        sub: "A 30-minute walkthrough: your identity provider, your application types, your auditor's questions.",
      },
    ],
  },

  /* ═══════════════════════ CRAFT A ZERO TRUST STRATEGY ═══════════════════════ */
  "/craft-a-zero-trust-strategy": {
    hero: {
      eyebrow: "CRAFT A ZERO TRUST STRATEGY",
      h1: "Craft a Zero Trust strategy.",
      highlight: "strategy.",
      sub: "A step-by-step path from an audit of what you have to a network nothing can find. It is mapped to how InstaSafe actually deploys, not to a slide.",
      secondary: { label: "What is Zero Trust?", href: "/what-is-zero-trust/" },
      /* The page is about starting a programme, so the first thing it
         asks you to do is draw the zero. It is a flourish and nothing
         more: the pad is an anchor to the first section, every section
         is in the document already, and scrolling past it works. See
         ZeroDraw.tsx for why it can never become a gate. */
      art: { node: ZeroDraw, layout: "wide" },
    },
    sections: [
      {
        kind: "answer",
        id: "why",
        variant: "proof",
        eyebrow: "the plain answer",
        heading: "Why the perimeter needs a strategy,",
        headingEmphasis: "not a patch.",
        answer:
          "Legacy remote access assumes a perimeter: inside it, trusted; outside it, a tunnel in. Six things broke that assumption at once, and none of them is fixed by a better firewall. A Zero Trust strategy is the organised answer: a sequence rather than a tool. Audit what you have, inventory what reaches it, catalogue what moves, design the policy, and monitor the result. InstaSafe recommends the five steps below because they are the order in which its own deployments succeed.",
        points: [
          { title: "Perimeter security no longer describes anything.", body: "Perimeters do not dictate the scope of enforcement any more. A model built on them is enforcing a boundary that is not there." },
          { title: "The workforce left the building.", body: "Access has to be monitored and restricted continuously, including for people with elevated privilege, wherever they are." },
          { title: "Implicit trust is the exploit.", body: "Legacy solutions trust every authorised user completely. That trust is the way in, and the way sideways." },
          { title: "Multi-cloud outgrew the VPN.", body: "Access and permissions spread across several clouds; a tunnel to one network does not govern any of them." },
          { title: "Personal devices are the estate now.", body: "Policy and monitoring have to reach devices the company does not own and cannot configure." },
          { title: "SaaS trusts SaaS.", body: "Applications built on other services inherit their weaknesses. Their permissions and access need continuous monitoring, not a one-time approval." },
        ],
        slot: { kind: "plate", slug: "request-corridor" },
      },
      {
        kind: "keyed",
        id: "steps",
        layout: "rail",
        heading: "Five steps,",
        emphasis: "in the order that works.",
        sub: "A strategy is a framework focused on better security, better monitoring and better compliance. These are the steps InstaSafe recommends to start with, in the order its own deployments follow.",
        rows: [
          { k: "AUDIT", Icon: MagnifyingGlass, text: "Assess the posture of the identity and access strategy you have. Find the gaps that multiple vendors and multiple consoles have opened between them." },
          { k: "INVENTORY", Icon: Laptop, text: "Review every device that reaches the estate, managed and unmanaged. Design access policy that uses risk, trust and context rather than network position." },
          { k: "CATALOGUE", Icon: ListChecks, text: "Classify, identify and catalogue all data and all traffic across the whole estate, without distinction between inside and outside." },
          { k: "DESIGN", Icon: Path, text: "Design access policy, gateways and the overall architecture around continuous authentication and risk-based authorisation." },
          { k: "MONITOR", Icon: Eye, text: "Run a continuous deep analysis of all traffic to identify and mitigate threats in real time. The log is the control's evidence." },
        ],
      },
      {
        kind: "cards",
        id: "control",
        heading: "What a strategy gives you",
        emphasis: "control over.",
        cards: [
          { Icon: Fingerprint, title: "The person, not the network", body: "Security focus shifts from the network to individual users and their identities. Policy is written for who is asking." },
          { Icon: Globe, title: "Access from anywhere, for real", body: "Continuous authentication and least privilege turn access from anywhere into a governed reality rather than an exception." },
          { Icon: Laptop, title: "Managed and unmanaged devices", body: "Granular, role-based policy lets workforces reach business applications securely from devices the company owns and devices it does not." },
          { Icon: Stack, title: "Hybrid estates, one model", body: "The same assessment of trust and risk before every grant simplifies secure access across hybrid environments and hybrid workforces." },
        ],
      },
      {
        kind: "aside",
        id: "scope",
        label: "Honest scope",
        text: "A strategy is not a purchase order. The five steps are sequence and discipline; a platform is how the design in step four gets enforced and the monitoring in step five gets a log. InstaSafe is the platform. The audit, the inventory and the catalogue are yours, and the walkthrough starts there.",
        href: { label: "What is Zero Trust?", href: "/what-is-zero-trust/" },
      },
      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["A plan with", "a measurable end."],
        accentFrom: 1,
        sub: "Three things a strategy delivers that a tool on its own never does.",
        /* The plug rail: directory, IdP, SIEM, cloud, database, apps
           landing on one rail. A strategy is what gets everything onto
           the same rail, in order. */
        artifact: "plug-rail",
        side: "left",
        items: [
          { Icon: Path, title: "The VPN retired in stages", body: "Application by application, with the old path running alongside until there is nothing left on it. No cut-over weekend." },
          { Icon: ListChecks, title: "Policy before product", body: "The rules exist before the gateway does, so the platform enforces a design rather than improvising one." },
          { Icon: Certificate, title: "Evidence from day one", body: "Monitoring is step five of the plan, not an afterthought. The first log entry is written the day the first application moves." },
        ],
      },
      {
        kind: "faq",
        heading: "the strategy, answered.",
        items: [
          { q: "How long does a Zero Trust rollout take?", a: "It is phased by design. The first protect surface, a handful of applications, moves in weeks; the rest follows application by application, with the VPN running alongside until nothing is left on it. The strategy decides the order; the calendar follows." },
          { q: "Do we have to replace our identity provider?", a: "No. The strategy starts with an audit of the identity stack you have. InstaSafe syncs from Entra ID, Okta, Google and standard SAML or OIDC providers and enforces the result everywhere the provider alone cannot reach." },
          { q: "Can this be done on-premise?", a: "Yes. The design step decides where the controller and gateways live. Regulated and air-gapped estates deploy the entire platform inside their own boundary." },
          { q: "What is the first thing to do?", a: "Audit: list the applications that matter most, who reaches them today, from what, and through which path. That list is the protect surface, and everything else in the plan is derived from it." },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "What is Zero Trust?", href: "/what-is-zero-trust/", kind: "resource", desc: "The model, the principles, and how the InstaSafe architecture enforces them." },
          { title: "VPN Alternative", href: "/solutions/vpn-alternative/", kind: "solution", desc: "The staged switch, app by app." },
          { title: "Compliance & Regulatory", href: "/solutions/compliance/", kind: "solution", desc: "The control is the evidence, ready to export." },
          { title: "Why InstaSafe", href: "/why-instasafe-zero-trust/", kind: "resource", desc: "The premise, the architecture, and what it costs an attacker." },
        ],
      },
      {
        kind: "cta",
        title: "Bring the audit. We will bring the design.",
        emphasis: "the design.",
        sub: "A 30-minute walkthrough against your own estate: the protect surface you have in mind, the identity stack you run, and the first application to move.",
      },
    ],
  },

  /* ═══════════════════════ INSTASAFE ON GeM ═══════════════════════ */
  "/instasafe-on-gem": {
    hero: {
      eyebrow: "INSTASAFE ON GeM",
      h1: "Procure InstaSafe ZTNA on GeM.",
      highlight: "on GeM.",
      sub: "InstaSafe is listed on the Government e-Marketplace under WebVPN Software (Q3) and Multi-Factor Authentication Software (Q3): on-premise Zero Trust access built for ministries, PSUs and every regulated public-sector buyer that procures through GeM.",
      secondary: { label: "Open the ZTNA listing", href: GEM_ZTNA },
    },
    sections: [
      {
        kind: "answer",
        id: "listing",
        variant: "proof",
        eyebrow: "the listing",
        heading: "Listed, categorised,",
        headingEmphasis: "ready to order.",
        answer:
          "GeM is the Government of India's online procurement platform for ministries, departments and public-sector units. InstaSafe is listed there in two Q3 categories, which means a government buyer can search, compare and order the platform through the process they already use, with InstaSafe's team available through evaluation and deployment. The products on the listing are the same platform the rest of this site describes: identity-based, granular access control built on the software-defined perimeter, where every device is attested before it can connect and every person is verified with a second factor.",
        points: [
          { title: "WebVPN Software, Q3.", body: "InstaSafe ZTNA and InstaSafe Secure Access: Zero Trust Network Access with the gateway dark until an authenticated request arrives." },
          { title: "Multi-Factor Authentication Software, Q3.", body: "InstaSafe MFA: six authentication methods including push, TOTP and biometric, standing alone or inside the access decision." },
          { title: "On-premise, sovereign.", body: "The whole platform deploys inside the department's own boundary, including air-gapped estates. Traffic never transits a vendor cloud." },
        ],
        slot: { kind: "plate", slug: "hdr-government" },
      },
      {
        kind: "keyed",
        id: "products",
        layout: "grid",
        heading: "Three listings",
        emphasis: "on GeM.",
        sub: "Each row opens the GeM product page in a new tab. The category path is the one a buyer follows inside the marketplace.",
        rows: [
          { k: "INSTASAFE ZTNA", Icon: ShieldCheck, text: "Zero Trust Network Access: users reach the one application they are entitled to, never the network behind it. Category: Information Technology › Software › Security and Protection Software › WebVPN Software (Q3).", href: GEM_ZTNA },
          { k: "INSTASAFE SECURE ACCESS", Icon: LockKey, text: "Secure access for a modern government workforce: flexible, governed connections to departmental applications without compromising data integrity or compliance. Category: WebVPN Software (Q3).", href: GEM_SA },
          { k: "INSTASAFE MFA", Icon: Fingerprint, text: "Multi-factor authentication as a layered way to safeguard sensitive information through stronger user authentication. Category: Security and Protection Software › Multi Factor Authentication Software (Q3).", href: GEM_MFA },
        ],
      },
      {
        kind: "cards",
        id: "why",
        heading: "Why buy InstaSafe",
        emphasis: "through GeM.",
        cards: [
          { Icon: ShieldCheck, title: "Built on Zero Trust", body: "Layered security across devices and applications, designed for bodies that handle sensitive data. No implicit trust, every request checked." },
          { Icon: SealCheck, title: "Compliance the sector expects", body: "Aligned to India's data-protection and cybersecurity expectations, including the NIST 800-207 model and CERT-In guidance the public sector procures against." },
          { Icon: Bank, title: "Scales with the department", body: "The same platform serves a directorate and a ministry. Capacity is software, so growth is a policy change rather than a procurement." },
          { Icon: UsersThree, title: "Usable on day one", body: "Designed for onboarding and daily operation to be smooth for every user, including the ones who never read a manual." },
        ],
      },
      {
        kind: "keyed",
        id: "how",
        layout: "rail",
        heading: "How to purchase",
        emphasis: "on GeM.",
        sub: "Government agencies and PSUs procure InstaSafe through the GeM portal in three steps. Our team assists throughout.",
        rows: [
          { k: "SEARCH", Icon: MagnifyingGlass, text: "Search for \"InstaSafe\" on GeM under WebVPN Software or Multi Factor Authentication Software, or open the listings above." },
          { k: "CHOOSE", Icon: ListChecks, text: "Pick the quantity and the product that matches the department's need: ZTNA and Secure Access for application access, MFA for authentication." },
          { k: "ORDER", Icon: Certificate, text: "Proceed with the purchase inside GeM. InstaSafe's team is available for evaluation, deployment planning and the on-premise design before and after the order." },
        ],
      },
      {
        kind: "faq",
        heading: "GeM procurement, answered.",
        items: [
          { q: "Which GeM categories is InstaSafe listed under?", a: "WebVPN Software (Q3 category) for InstaSafe ZTNA and InstaSafe Secure Access, and Multi Factor Authentication Software (Q3 category) for InstaSafe MFA. Both sit under Information Technology, Broadcasting and Telecommunications › Software › Security and Protection Software." },
          { q: "Can the platform run entirely on-premise?", a: "Yes. The controller and the gateways deploy inside the department's own infrastructure, including air-gapped networks. The split-plane architecture means departmental traffic never transits an InstaSafe cloud." },
          { q: "Is support included?", a: "InstaSafe's team assists through evaluation, procurement and deployment, and existing customers use the support portal for tickets. Terms follow the GeM listing." },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "Government & PSU", href: "/industries/government-psu/", kind: "industry", desc: "Institutional-scale access with sovereign deployment." },
          { title: "Trust Center", href: "/security/", kind: "resource", desc: "Certifications, architecture and the evidence behind the claims." },
          { title: "Zero Trust Network Access", href: "/zero-trust-network-access/", kind: "platform", desc: "The product on the WebVPN listing." },
          { title: "Multi-Factor Authentication", href: "/multifactor-authentication/", kind: "platform", desc: "The product on the MFA listing." },
        ],
      },
      {
        kind: "cta",
        title: "Procuring for a ministry or a PSU?",
        emphasis: "a PSU?",
        sub: "A 30-minute walkthrough of the on-premise design (controller, gateways, directory) before the order is raised on GeM.",
      },
    ],
  },

  /* ═══════════════════════ LEGAL ═══════════════════════ */
  "/privacy-policy": {
    hero: { eyebrow: "LEGAL", h1: "Privacy Policy.", highlight: "Policy.", sub: "How InstaSafe collects, uses and protects personal data across the website, the products and the services around them.", primary: { label: "Contact us", href: "/contact-us/" } },
    sections: [{ kind: "node", id: "policy", node: <LegalProse doc="privacy-policy" /> }],
  },
  "/terms-and-conditions": {
    hero: { eyebrow: "LEGAL", h1: "Terms & Conditions.", highlight: "Conditions.", sub: "The end-user agreement that governs the InstaSafe cloud security service and the use of this website.", primary: { label: "Contact us", href: "/contact-us/" } },
    sections: [{ kind: "node", id: "terms", node: <LegalProse doc="terms-and-conditions" /> }],
  },
  "/ios-app-terms-of-use": {
    hero: { eyebrow: "LEGAL", h1: "iOS App Terms of Use.", highlight: "Use.", sub: "What the InstaSafe iOS agent collects, what it never does, and how to reach us about it.", primary: { label: "Contact us", href: "/contact-us/" } },
    sections: [{ kind: "node", id: "terms", node: <LegalProse doc="ios-app-terms-of-use" /> }],
  },
  "/sitemap": {
    hero: { eyebrow: "SITEMAP", h1: "Find your way around.", highlight: "your way", sub: "Every page on the InstaSafe site, in one place.", primary: { label: "Book a demo", href: "/book-a-demo/" } },
    sections: [{ kind: "node", id: "pages", node: <SitemapLinks /> }],
  },

  /* ═══════════════════════ TRUST CENTER ═══════════════════════ */
  "/security": {
    hero: {
      eyebrow: "TRUST CENTER",
      h1: "Security you can verify.",
      highlight: "verify.",
      sub: "The certifications, the standards the architecture is built to, the compliance clauses it evidences, and the way to tell us when something is wrong. Every claim on this page is one you can ask us to prove.",
      secondary: { label: "Report a vulnerability", href: "#disclosure" },
    },
    sections: [
      {
        kind: "answer",
        id: "posture",
        variant: "proof",
        eyebrow: "the posture",
        heading: "Certified, aligned,",
        headingEmphasis: "and checkable.",
        answer:
          "Trust in an access platform has two halves. One is external: an auditor has examined how InstaSafe runs and issued a certificate or a report, and the standard the product is built to is a public one. The other is architectural: the design itself removes whole classes of risk, and you can verify that on your own network with a packet capture rather than a promise. This page carries both, and the certificates, reports and architecture documents are available to customers and evaluators on request.",
        points: [
          { title: "ISO 27001:2013 certified.", body: "The information-security management system that runs InstaSafe is certified. The certificate is available on request." },
          { title: "SOC 2 compliant.", body: "Controls examined against the AICPA trust services criteria. The report is shared under NDA." },
          { title: "Built to NIST SP 800-207.", body: "The Zero Trust architecture standard describes a policy decision point, a policy enforcement point and a continuous evaluation loop. InstaSafe implements that model, with CSA Software-Defined Perimeter alignment alongside it." },
          { title: "Privacy by architecture.", body: "Split plane: the control plane decides, the data plane carries, and application traffic never transits InstaSafe's machines. That is what makes the residency and privacy claims properties of the design." },
        ],
        slot: {
          kind: "posture",
          head: "Standing, 2026",
          rows: [
            { label: "ISO 27001:2013", ok: true, detail: "certified · certificate on request" },
            { label: "SOC 2", ok: true, detail: "compliant · report under NDA" },
            { label: "NIST SP 800-207", ok: true, detail: "architecture built to the standard" },
            { label: "CSA SDP", ok: true, detail: "software-defined perimeter aligned" },
            { label: "HIPAA · GDPR", ok: true, detail: "controls in place · GDPR ready" },
            { label: "Data plane via InstaSafe", ok: false, detail: "never: split-plane by design" },
          ],
        },
      },
      { kind: "node", id: "marks", node: <TrustMarks /> },
      {
        kind: "ledger",
        id: "coverage",
        variant: "ledger",
        heading: "Compliance coverage,",
        emphasis: "clause by clause.",
        sub: "The frameworks Indian and global buyers procure against, and what the platform evidences for each. The compliance solution page carries the mappings in full.",
        label: "coverage _ frameworks",
        rows: [
          { key: "DPDP Act (India)", value: "Access minimisation and purpose-scoped access as policy objects; application data stays on your own paths." },
          { key: "RBI / SEBI / IRDAI", value: "Access control, MFA, vendor-access oversight and audit trails; third-party session recording answers the outsourcing-oversight clauses directly." },
          { key: "PCI DSS", value: "MFA, least privilege and access logging for the systems adjacent to cardholder data." },
          { key: "HIPAA / GDPR", value: "Access minimisation, plus an accounting of who reached what and when." },
          { key: "ISO 27001 / SOX", value: "Access-control and logging clauses evidenced from the console rather than reconstructed for the auditor." },
          { key: "NIST SP 800-207", value: "The architecture itself, with CSA SDP alignment alongside it." },
          { key: "CERT-In", value: "Log retention and incident-reporting expectations met from the same event store the platform already keeps." },
        ],
        footNote: "Framework mappings are engineering statements, not legal advice. Your auditor decides what satisfies a clause; the platform's job is to make the evidence exportable.",
      },
      {
        kind: "keyed",
        id: "architecture",
        layout: "grid",
        heading: "What the architecture",
        emphasis: "removes.",
        sub: "Six design decisions, each one closing a class of risk rather than detecting it.",
        rows: [
          { k: "SPLIT PLANE", Icon: Path, text: "Control plane and data plane are separate systems. Trust is established in one; data moves in the other, device to application, never through InstaSafe.", href: "/why-instasafe-zero-trust/" },
          { k: "DROP-ALL GATEWAY", Icon: Prohibit, text: "The gateway drops every packet it has not been told to expect. Nothing on the internet can learn the address exists, let alone fingerprint it.", href: "/zero-trust-network-access/" },
          { k: "SINGLE-PACKET AUTHORISATION", Icon: Key, text: "One signed message tells the gateway to expect one authenticated device. The door opens for that device, for that session, and stays dark to everyone else." },
          { k: "PER-APPLICATION SESSIONS", Icon: LockKey, text: "Access is to the one application requested, never to the segment it lives on. Lateral movement has no path to travel.", href: "/zero-trust-application-access/" },
          { k: "DEVICE TRUST", Icon: Fingerprint, text: "A device certificate binds the account to hardware you approved; posture checks decide whether that hardware is fit to open a session, and keep deciding during it.", href: "/zero-trust-features/device-posture-check/" },
          { k: "THE RECORD", Icon: FileText, text: "Every decision (grant, refusal, step-up, revocation) writes an event with the person, the device and the context. It exports to your SIEM in the formats you already ingest.", href: "/platform/endpoint-controls/" },
        ],
      },
      {
        kind: "cards",
        id: "deploy",
        heading: "Deployed where your data",
        emphasis: "has to live.",
        cards: [
          { Icon: Buildings, title: "On-premise and air-gapped", body: "Controller and gateways inside your own boundary, including estates with no route to the internet. The whole platform, not a connector." },
          { Icon: Globe, title: "Cloud and hybrid", body: "The same policy engine wherever workloads land, in a data centre or a private or public cloud, so nothing forks when something moves." },
          { Icon: Bank, title: "Sovereign procurement", body: "Listed on the Government e-Marketplace for ministries and PSUs that procure through GeM, with the on-premise design as the default." },
          { Icon: Certificate, title: "Documents on request", body: "Certificates, the SOC 2 report, architecture documents and the pen-test summary are available to customers and evaluators under NDA." },
        ],
      },
      { kind: "node", id: "disclosure", node: <Disclosure /> },
      {
        kind: "faq",
        heading: "security at InstaSafe, answered.",
        items: [
          { q: "Can we see the certificates?", a: "Yes. The ISO 27001:2013 certificate, the SOC 2 report and the architecture documentation are shared with customers and with evaluators under NDA. Ask through sales or your account team." },
          { q: "Does any of our traffic pass through InstaSafe?", a: "No. The control plane decides and the data plane carries: application traffic goes from the device to the application through your own gateway. You can verify it with a packet capture on your own network." },
          { q: "How do you handle a vulnerability report?", a: "Privately, through the SafeHats program or security-team@instasafe.com. We acknowledge, triage, fix and credit. Reports that affect many users are recognised through the vulnerability rewards program." },
          { q: "Which standards is the product built to?", a: "NIST SP 800-207, the Zero Trust architecture standard, with CSA Software-Defined Perimeter alignment. The platform is what those documents describe: a policy decision point, enforcement points and continuous evaluation." },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "Compliance & Regulatory", href: "/solutions/compliance/", kind: "solution", desc: "The control mappings, and the evidence each one exports." },
          { title: "Why InstaSafe", href: "/why-instasafe-zero-trust/", kind: "resource", desc: "The premise, the architecture, and what it costs an attacker." },
          { title: "InstaSafe on GeM", href: "/instasafe-on-gem/", kind: "resource", desc: "Procure through the Government e-Marketplace." },
          { title: "About Us", href: "/about-us/", kind: "resource", desc: "Who we are, where we are, and what we have shipped since 2012." },
        ],
      },
      {
        kind: "cta",
        title: "Ask for the certificates. Then ask for the packet capture.",
        emphasis: "the packet capture.",
        sub: "A 30-minute walkthrough with the architecture on the table, plus the documents your security review needs, under NDA.",
      },
    ],
  },

  /* ═══════════════════════ GLOSSARY ═══════════════════════ */
  "/glossary": {
    hero: {
      eyebrow: "GLOSSARY",
      h1: "The Zero Trust glossary.",
      highlight: "glossary.",
      sub: "A hundred terms behind Zero Trust, ZTNA, identity and the access controls that make them work. Each is defined in one plain paragraph, and each leads to the part of the platform where it turns up.",
      secondary: { label: "What is Zero Trust?", href: "/what-is-zero-trust/" },
    },
    sections: [
      { kind: "node", id: "terms", node: <GlossaryList /> },
      {
        kind: "related",
        links: [
          { title: "What is Zero Trust?", href: "/what-is-zero-trust/", kind: "resource", desc: "The model, the principles, and how the architecture enforces them." },
          { title: "Craft a Zero Trust strategy", href: "/craft-a-zero-trust-strategy/", kind: "resource", desc: "Five steps, in the order that works." },
          { title: "Platform Overview", href: "/platform/", kind: "platform", desc: "How the whole console fits together." },
          { title: "Blog", href: "/blog/", kind: "resource", desc: "Zero Trust, access and India compliance, written as it happens." },
        ],
      },
      {
        kind: "cta",
        title: "The vocabulary is the easy part.",
        emphasis: "the easy part.",
        sub: "A 30-minute walkthrough turns the definitions into the platform running against your own applications.",
      },
    ],
  },

  /* ═══════════════════════ THE STATE OF ZERO TRUST SECURITY 2023 ═══════════════════════ */
  "/the-state-of-zero-trust-security-2023": {
    hero: {
      eyebrow: "SURVEY REPORT · 2023",
      h1: "The State of Zero Trust Security 2023.",
      highlight: "2023.",
      sub: "Where enterprises are on the road from perimeter to Zero Trust, what is pushing them, and what they are asking for first, from a survey of enterprise IT and security leaders.",
      primary: { label: "Download the report", href: "#download" },
      secondary: { label: "What is Zero Trust?", href: "/what-is-zero-trust/" },
    },
    sections: [
      {
        kind: "answer",
        id: "findings",
        variant: "proof",
        eyebrow: "the findings",
        heading: "Adoption has started.",
        headingEmphasis: "The VPN has not left.",
        answer:
          "Zero Trust stopped being a concept and became a programme. Most enterprises surveyed have begun, usually with a few use cases rather than a rebuild, and the reasons are concrete: third parties reaching private applications without control, internet-facing exposure, and a VPN that is both a security concern and a latency complaint. The features asked for first are the ones that verify the person and the device. And the telling number is the overlap: most respondents are running the VPN and a Zero Trust solution side by side, with the intent to finish the move.",
        facts: [
          { n: "86%", text: "name unsecured third-party access to private applications as a top concern" },
          { n: "63%", text: "have started adopting Zero Trust, usually with a few use cases" },
          { n: "72%", text: "run both a VPN and a Zero Trust solution and intend to move fully" },
          { n: "75%", text: "are confident Zero Trust will significantly reduce security incidents" },
        ],
        points: [
          { title: "Third-party access leads the concerns.", body: "Contractors and partners reaching private applications without governed access is the risk most respondents want Zero Trust to close first." },
          { title: "MFA and device binding lead the shopping list.", body: "Of the capabilities asked for, the two that verify the person and tie the account to approved hardware rank highest." },
          { title: "Security and latency are the VPN's two problems.", body: "Respondents cite both: the concentrator as an exposed target, and the hairpin as a daily cost. The alternative has to fix both." },
          { title: "Better security and better experience, together.", body: "The benefits sought are not a trade-off. The expectation is that the same change makes access safer and faster." },
        ],
        slot: { kind: "plate", slug: "two-corridors" },
      },
      { kind: "node", id: "download", node: <ReportDownload /> },
      {
        kind: "keyed",
        id: "points-to",
        layout: "grid",
        heading: "What each finding",
        emphasis: "points to.",
        sub: "The survey asked what enterprises want. These are the parts of the platform that answer each one.",
        rows: [
          { k: "THIRD-PARTY ACCESS", Icon: UsersThree, text: "Scoped, time-boxed, recorded access for outside teams: exactly the systems in scope, from devices you do not manage.", href: "/solutions/third-party-access/" },
          { k: "MFA", Icon: Fingerprint, text: "Six authentication methods, standing alone or inside every access decision.", href: "/multifactor-authentication/" },
          { k: "DEVICE BINDING", Icon: Laptop, text: "Every account tied to hardware you have approved, through a device certificate.", href: "/zero-trust-features/device-binding/" },
          { k: "VPN SECURITY", Icon: ShieldCheck, text: "A gateway that stays dark until an authenticated request arrives, and nothing that listens on the public internet.", href: "/solutions/vpn-alternative/" },
          { k: "VPN LATENCY", Icon: Timer, text: "Direct, per-application connections with no hairpin through a concentrator.", href: "/solutions/vpn-alternative/" },
          { k: "RUNNING BOTH", Icon: Path, text: "The staged migration: the VPN alongside, application by application, until there is nothing left on it.", href: "/craft-a-zero-trust-strategy/" },
        ],
      },
      {
        kind: "faq",
        heading: "the report, answered.",
        items: [
          { q: "Who was surveyed?", a: "Enterprise IT and security decision-makers across sectors, asked about their adoption stage, their concerns, the features they prioritise and their plans for the VPN. The report describes the sample in full." },
          { q: "Is the report free?", a: "Yes. The PDF downloads directly from the button on this page; there is no form in front of it." },
          { q: "How current are the findings?", a: "The survey was run in 2023. The concerns it records (third-party access, internet exposure, VPN latency) are the ones the platform is still asked about first, which is why the report stays up." },
          { q: "Can we discuss the findings against our own estate?", a: "That is the walkthrough: a 30-minute session that takes the findings that apply to you (third parties, unmanaged devices, the VPN) and shows the platform against your own applications." },
        ],
      },
      {
        kind: "related",
        links: [
          { title: "What is Zero Trust?", href: "/what-is-zero-trust/", kind: "resource", desc: "The model, the principles, and how the architecture enforces them." },
          { title: "VPN Alternative", href: "/solutions/vpn-alternative/", kind: "solution", desc: "The staged switch, app by app." },
          { title: "Third-Party & Vendor Access", href: "/solutions/third-party-access/", kind: "solution", desc: "Scoped, time-boxed, recorded access for outside teams." },
          { title: "Resource Center", href: "/resource-center/", kind: "resource", desc: "Whitepapers, datasheets and webinars." },
        ],
      },
      {
        kind: "cta",
        title: "The findings, against your own estate.",
        emphasis: "your own estate.",
        sub: "A 30-minute walkthrough on the three things the survey says everyone is worried about: third parties, unmanaged devices, and the VPN.",
      },
    ],
  },
};
