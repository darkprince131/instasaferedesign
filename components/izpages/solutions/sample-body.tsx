"use client";

import {
  ArrowsLeftRight,
  Broadcast,
  CloudCheck,
  Cube,
  Eye,
  FileText,
  Fingerprint,
  GitBranch,
  Lightning,
  ShieldCheck,
  Stack,
  Timer,
  UsersThree,
} from "@phosphor-icons/react";

import type { SolutionBody } from "./solutions-types";

/* ============================================================
   SAMPLE_BODY — the renderer's test fixture, NOT page content.

   Deliberately not wired into SOLUTION_BODY: the fourteen real
   bodies are being written in three parallel lanes (data-a/b/c) and
   this file must never compete with them for /solutions/vpn-alternative.

   Its one job is COVERAGE. Every member of the SolutionSection union
   appears here exactly once, in a plausible order, so that
   `tsc --noEmit` type-checks every branch of the renderer's switch
   and /dev/solution-sample shows all twelve layouts on one screen.
   If a kind is added to solutions-types.ts, add it here too or the
   next person finds out it does not render on a live page.

   The copy is illustrative and drawn from the vpn-alternative
   argument, but it is NOT the content master's approved wording and
   must not be lifted into a lane file.
   ============================================================ */

export const SAMPLE_BODY: SolutionBody = {
  hero: {
    eyebrow: "VPN alternative",
    h1: "Replace the VPN without replacing the network.",
    highlight: "without replacing the network",
    sub: "Per-app access on the infrastructure you already run. Users reach the four applications they need, the other four hundred stay invisible, and the tunnel comes down one application at a time.",
    secondary: { label: "Compare VPN and ZTNA", href: "#compare" },
    /* the fixture covers every member of the union, so it covers the
       hero's artwork too — swap `layout` here to review the other
       composition without touching a real page */
    art: {
      slug: "vpn-alternative",
      layout: "wide",
      alt: "A man works at a laptop while a crossed-out VPN diagram sits behind him and a secure access gateway routes him on to cloud apps, on-premise apps, internal tools and databases.",
    },
  },

  sections: [
    /* answer — IzAnswerStrip, wrapless, so the renderer insets it */
    {
      kind: "answer",
      id: "the-answer",
      variant: "proof",
      eyebrow: "the plain answer",
      heading: "A VPN grants the network.",
      headingEmphasis: "This grants one application.",
      answer:
        "A virtual private network puts the device on the corporate network and then decides what it may reach. Zero Trust Network Access inverts that: the device reaches exactly one named application, over a connection built for that request, and the network is never joined at all.",
      points: [
        {
          title: "Membership is the vulnerability",
          body: "Once a laptop is on the network, a stolen credential inherits everything that laptop could scan.",
        },
        {
          title: "The concentrator is a bottleneck",
          body: "Every packet crosses a box sized for a pre-2020 headcount, including the traffic bound for the cloud.",
        },
        {
          title: "Nothing is re-checked",
          body: "Posture is read at connect time and then trusted for the length of the session.",
        },
      ],
      long: [
        "Ports open to the internet are the part that cannot be argued with: a VPN concentrator has to be reachable to be usable, which makes it the first thing an attacker enumerates.",
      ],
      slot: {
        kind: "grant-deny",
        grantHead: "A VPN grants",
        denyHead: "InstaSafe grants",
        grant: ["The subnet", "Every host that answers on it", "For as long as the tunnel is up"],
        deny: ["One named application", "Re-checked on every request", "Revoked the moment the rule changes"],
      },
    },

    /* versus — IzSpecTable, wrapless */
    {
      kind: "versus",
      id: "compare",
      heading: "The comparison, line by",
      emphasis: "line.",
      sub: "Same six questions a network team asks in the first meeting, answered for both architectures.",
      usLabel: "InstaSafe ZTNA",
      legacyLabel: "Legacy VPN",
      rows: [
        { key: "What is granted", value: "One named application", legacyValue: "A network segment", diff: true },
        { key: "Inbound ports", value: "None", legacyValue: "The concentrator's", diff: true },
        { key: "Traffic path", value: "Device to application", legacyValue: "Device to concentrator to application" },
        { key: "Re-verification", value: "Every request", legacyValue: "At connect time", diff: true },
        { key: "Third parties", value: "Agentless, time-boxed", legacyValue: "A full network account" },
        { key: "Rollout", value: "Application by application", legacyValue: "A cutover" },
      ],
      footNote: "Both columns describe the same estate. Nothing was re-architected to make the left one true.",
    },

    /* keyed rail — a new component, wrapless */
    {
      kind: "keyed",
      id: "how-it-lands",
      layout: "rail",
      heading: "Three stages, and the VPN stays up for",
      emphasis: "all of them.",
      rows: [
        { k: "Stand alongside", text: "Publish the first application through InstaSafe while the tunnel keeps serving everything else.", Icon: ArrowsLeftRight },
        { k: "Move the load", text: "Move applications across in the order their owners are ready, not in the order the network diagram lists them.", Icon: Stack, href: "/zero-trust-network-access/" },
        { k: "Switch it off", text: "When nothing is left behind the concentrator, the concentrator comes out of the rack.", Icon: Timer },
      ],
      footNote: "No stage requires a maintenance window, because no stage changes routing.",
    },

    /* aside — a new component, wrapless */
    {
      kind: "aside",
      id: "honest-scope",
      label: "Honest scope",
      text: "This is per-application access, not a password vault and not a secrets manager. If the problem is where credentials live rather than who may reach an application, privileged access management is the neighbouring page.",
      href: { label: "Privileged access", href: "/solutions/privileged-access/" },
    },

    /* keyed grid, tone retire */
    {
      kind: "keyed",
      id: "what-you-retire",
      layout: "grid",
      heading: "What comes out of the rack, and what",
      emphasis: "comes off the renewal.",
      rows: [
        { k: "VPN concentrator", text: "The appliance and the licence tier sized to a headcount that no longer exists.", tone: "retire", Icon: Cube },
        { k: "Split-tunnel rules", text: "The exception list that grew every time a SaaS application was adopted.", tone: "retire", Icon: GitBranch },
        { k: "Network accounts for vendors", text: "Contractors stop needing a directory object to reach one system.", tone: "retire", Icon: UsersThree },
        { k: "The jump host", text: "The shared box everyone hopped through, and the shared password on it.", tone: "retire", Icon: ShieldCheck },
      ],
    },

    /* matrix — a new component, wrapless */
    {
      kind: "matrix",
      id: "who-gets-what",
      heading: "Who reaches what, and",
      emphasis: "how.",
      sub: "The same four questions for every kind of person on the estate.",
      rows: [
        { who: "alen", whoLabel: "Alen Joseph", device: "Managed Windows laptop", path: "Agent, always-on", controls: "Full posture check, device binding" },
        { who: "sophia", whoLabel: "Sophia Menon", device: "Personal iPad", path: "Agentless browser portal", controls: "No download, watermarked session" },
        { who: "ext-oem", whoLabel: "OEM field engineer", device: "Unmanaged laptop", path: "Agentless, time-boxed", controls: "One application, expiring grant, recorded" },
        /* the non-registry branch: an external auditor has no portal
           account, so the cell renders as text with no invented avatar */
        { who: "External, read only", whoLabel: "Statutory auditor", device: "Their own machine", path: "Agentless browser portal", controls: "Read-only, watermarked, expires with the engagement" },
      ],
    },

    /* ledger — IzSpecTable again, one column, wrapless */
    {
      kind: "ledger",
      id: "coverage",
      variant: "checklist",
      heading: "What is covered on day",
      emphasis: "one.",
      sub: "Tick the rows that matter to your estate and copy the shortlist into the evaluation.",
      rows: [
        { key: "Web applications", value: "Published without an agent, through the browser portal", group: "Applications" },
        { key: "SSH and RDP", value: "Published as applications, recorded per session", group: "Applications" },
        { key: "Arbitrary TCP", value: "Any port, including the ones a browser cannot speak", group: "Applications" },
        { key: "Identity providers", value: "Entra ID, Okta, Google, SAML and OIDC", group: "Identity" },
        { key: "Device posture", value: "Disk encryption, patch level, antivirus, re-checked in session", group: "Identity" },
        { key: "Deployment", value: "Cloud, on-premise or hybrid, same policy engine", group: "Deployment" },
      ],
      footNote: "Nothing on this list is a separate SKU.",
    },

    /* keyed tiers — the third layout of the same component */
    {
      kind: "keyed",
      id: "engine-support",
      layout: "tiers",
      heading: "Protocol support, by",
      emphasis: "maturity.",
      sub: "Stated as tiers rather than a tick list, because a beta engine and a shipped one are not the same promise.",
      rows: [
        { k: "HTTPS", text: "Web applications, agentless or through the agent.", tone: "ga" },
        { k: "SSH", text: "Recorded sessions, per-command logging.", tone: "ga" },
        { k: "RDP", text: "Clipboard and drive redirection controlled per policy.", tone: "ga" },
        { k: "Native database clients", text: "Published as TCP applications with session capture.", tone: "beta" },
        { k: "UDP media", text: "Softphone traffic routed direct; under active validation.", tone: "alpha" },
      ],
      footNote: "A tier moves only when the engine has run in a customer estate, not when the code merges.",
    },

    /* cards — IzProblemCards, which brings its own section AND wrap */
    {
      kind: "cards",
      id: "the-landscape",
      heading: "The adjacent categories, and what each one",
      emphasis: "actually does.",
      cards: [
        { Icon: Broadcast, title: "Reverse proxy", body: "Publishes a web application without a tunnel. No identity of its own, and nothing for SSH or RDP." },
        { Icon: CloudCheck, title: "CASB", body: "Governs data inside sanctioned SaaS. Answers a different question from who may reach an application." },
        { Icon: Fingerprint, title: "ZTNA", body: "Per-application access decided per request against identity, device and context." },
      ],
    },

    /* the page's drawn scenes — its own section, never wrapped */
    { kind: "scenes" },

    /* outcomes — its own section and wrap */
    {
      kind: "outcomes",
      tag: "What changes",
      title: ["The tunnel comes down", "one application", "at a time."],
      accentFrom: 1,
      sub: "No cutover weekend, no re-architecture, and nothing to roll back.",
      artifact: "migration-timeline",
      side: "left",
      items: [
        { Icon: Eye, title: "Nothing to scan", body: "Applications answer no unauthenticated request, so there is nothing to enumerate." },
        { Icon: Lightning, title: "No hairpin", body: "Traffic goes device to application instead of through a box in one data centre." },
        { Icon: FileText, title: "One log", body: "Every grant and every refusal lands in the same record, per user and per application." },
      ],
    },

    /* faq — ChatFaq renders a bare div.cf, so the renderer insets it */
    {
      kind: "faq",
      items: [
        { q: "Can it run alongside the VPN we have?", a: "Yes. That is the intended rollout. Applications move one at a time and the tunnel keeps serving whatever has not moved." },
        { q: "Do we need to change routing?", a: "No. The connector makes an outbound connection from inside your network, so no inbound rule and no route change is needed." },
        { q: "What about non-web applications?", a: "SSH, RDP and arbitrary TCP applications are published the same way as web applications and get the same access rules." },
      ],
    },

    /* related — IzRelatedRail renders a bare nav, so the renderer insets
       it; the docs cards are appended as a sibling grid in the same wrap */
    {
      kind: "related",
      links: [
        { title: "Zero Trust Network Access", href: "/zero-trust-network-access/", kind: "platform", desc: "The access layer this page is an application of." },
        { title: "Secure Remote Access", href: "/solutions/secure-remote-access/", kind: "solution", desc: "The same door for staff, wherever they open it." },
        { title: "Third-party & vendor access", href: "/solutions/third-party-access/", kind: "solution", desc: "Exactly the systems in scope, and nothing beside them." },
        { title: "Why InstaSafe", href: "/why-instasafe-zero-trust/", kind: "resource", desc: "Deployment options, including on-premise and air-gapped." },
      ],
    },

    /* cta — IzFinalCta owns its own section */
    {
      kind: "cta",
      title: "Ditch the VPN.",
      emphasis: "Keep your apps invisible.",
      sub: "Runs alongside the VPN you have, application by application, until there is nothing left to switch off.",
    },
  ],
};
