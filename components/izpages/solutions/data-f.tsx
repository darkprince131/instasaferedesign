"use client";
import type { SolutionBodies, RelatedLink } from "./solutions-types";
import {
  ArrowsLeftRight,
  Broadcast,
  Buildings,
  Certificate,
  Cloud,
  Cube,
  Eye,
  EyeSlash,
  Fingerprint,
  GitBranch,
  Key,
  Notepad,
  Plugs,
  Prohibit,
  Robot,
  ShieldCheck,
  Terminal,
  Timer,
  UsersThree,
} from "@phosphor-icons/react";

import { IzGhMascot } from "./github/IzGhMascot";
import { IzCodeTarget } from "./gitcode/IzCodeTarget";
import { IzLegacyArch } from "./gitcode/IzLegacyArch";
import { IzGlobeCard } from "./gitcode/IzGlobeCard";
import { IzVpnTangle } from "./gitcode/IzVpnTangle";

/* ============================================================
   BUILD LANE F — the GitLab + GitHub page.

   ONE PAGE, TWO ADDRESSES. This body is served at BOTH

     /solutions/secure-access-for-github
     /solutions/secure-access-for-gitlab

   because the product story is identical and splitting it produced
   two pages that restated each other. Both URLs are in
   ALREADY_INDEXED and neither may be dropped, so neither is: the
   same body renders at each, and the canonical is set in lib/site.ts.

   ▸ THE COPY IS FINAL ◂ every heading, sentence and figure here is
   transcribed from the approved page draft. Do not reword it in
   passing. Square-bracketed strings are the draft's own open items
   and are marked as such below.

   ▸ WHAT IS NOT HERE YET ◂ the customer-stories block (the draft
   carries placeholder names and quotes and says so), and the hero
   illustration for "Why it matters" — its prompt is written up in
   docs/gitlab-github-image-prompts.md and the section renders
   correctly without it.

   ▸ THE OLD PAGES ◂ lane E still holds the deep technical GitHub
   pair. It is no longer mapped to these two routes. Nothing was
   deleted; see solutions-data.tsx.
   ============================================================ */

/* ---------- related links ---------- */
const R = {
  devops: {
    title: "DevOps Security",
    href: "/solutions/devops-security/",
    kind: "solution",
    desc: "The whole toolchain, not just the repository: SSH, build servers, staging and ticketing.",
  },
  ztaa: {
    title: "Zero Trust Application Access",
    href: "/zero-trust-application-access/",
    kind: "platform",
    desc: "The portal that brokers SSH, web, RDP and database access without a network route.",
  },
  posture: {
    title: "Device Posture Check",
    href: "/zero-trust-features/device-posture-check/",
    kind: "platform",
    desc: "The checks a laptop has to pass before the path opens, and again while it is open.",
  },
  thirdParty: {
    title: "Third-Party Access",
    href: "/solutions/third-party-access/",
    kind: "solution",
    desc: "Contractor and partner access that ends on its own date instead of on a reminder.",
  },
  vpnAlt: {
    title: "VPN Alternative",
    href: "/solutions/vpn-alternative/",
    kind: "solution",
    desc: "What replaces the developer VPN, and what the migration actually involves.",
  },
} satisfies Record<string, RelatedLink>;

/* ============================================================
   THE BODY. Written once, exported twice.
   ============================================================ */
const BODY = {
  /* The contents rail, and with it the denser technical rhythm. These
     two pages are read by somebody who came for the egress addresses
     or the port table, so the structure is the thing they want first
     and the page stops leaving a screenful of air between answers.
     Every id below is the id the section already renders with. */
  docNav: [
    { id: "why-it-matters", label: "Why it matters" },
    { id: "the-problem", label: "The problem" },
    { id: "recent-flaws", label: "Recent flaws" },
    { id: "vpn-shortfall", label: "Where VPNs fall short" },
    { id: "how-it-works", label: "How it works" },
    { id: "benefits", label: "Benefits" },
    { id: "close-every-gap", label: "Closing the gaps" },
    { id: "deploy", label: "Deployment" },
    { id: "capabilities", label: "Capabilities" },
    { id: "use-cases", label: "Use cases" },
    { id: "faq", label: "FAQ" },
  ],
  hero: {
    eyebrow: "ZERO TRUST FOR DEVOPS",
    h1: "Secure access to GitLab and GitHub.",
    highlight: "GitLab and GitHub.",
    sub: "Give your developers fast, direct access to code. Keep everyone else out. InstaSafe connects verified users on trusted devices to GitLab and GitHub, without a VPN and without exposing your servers to the internet.",
    primary: { label: "Request a demo", href: "/book-a-demo/" },
    secondary: { label: "See how it works", href: "#how-it-works" },
    /* The fake-3D medallion stays. It was built for the GitHub page
       and it is the one piece of that build the new page keeps. */
    art: { node: IzGhMascot, layout: "side" as const },
  },

  sections: [
    /* ═══════════ WHY IT MATTERS ═══════════ */
    {
      kind: "keyed" as const,
      layout: "grid" as const,
      id: "why-it-matters",
      heading: "Protect your source code",
      emphasis: "without slowing your developers.",
      sub: "GitLab and GitHub run your software business. Your code, your pipelines and the keys to your production systems all live there. You should not have to choose between keeping them safe and keeping your teams productive.",
      /* A SET, not an order — four things that are all true at once,
         which is what `grid` is for. See IzKeyedList's contract. */
      rows: [
        {
          k: "YOUR PRODUCT",
          Icon: Cube,
          text: "Every line of code your team has written, with its full history.",
        },
        {
          k: "YOUR PATH TO PRODUCTION",
          Icon: ArrowsLeftRight,
          text: "Deploy keys and CI/CD credentials connect the platform to your cloud and servers.",
        },
        {
          k: "YOUR RELEASES",
          Icon: Notepad,
          text: "Whoever controls the pipeline controls what your customers install.",
        },
        {
          k: "YOUR TRUST",
          Icon: ShieldCheck,
          text: "People, runners and integrations each hold keys that work until revoked.",
        },
      ],
    },

    /* ═══════════ THE PROBLEM ═══════════ */
    {
      kind: "answer" as const,
      variant: "proof" as const,
      id: "the-problem",
      eyebrow: "the problem",
      heading: "Your code platform is",
      headingEmphasis: "a prime target.",
      answer:
        "GitLab and GitHub are excellent platforms, and their teams fix flaws fast. But a fix only protects you once you install it. Until then, a server open to the internet is open to every attacker who reads the advisory.",
      long: [
        "Cloud subscriptions carry their own risk. A leaked token or SSH key works from anywhere in the world.",
      ],
      facts: [
        { n: "86,000+", text: "GitLab servers found reachable from the internet in public scans." },
        {
          n: "10 / 10",
          text: "Severity of the GitLab flaw patched in October 2026. No login needed to run code on the server.",
        },
        {
          n: "88%",
          text: "Of GitHub Enterprise Server instances still unpatched weeks after a critical fix in March 2026, per researchers at Wiz.",
        },
      ],
      /* The alert board. `art` takes a component, which is what the
         answer strip's picture slot is for — and this picture has to
         be live, because the claim is that the advisories keep
         arriving. */
      slot: { kind: "art" as const, art: IzCodeTarget },
    },

    {
      kind: "ledger" as const,
      id: "recent-flaws",
      heading: "Recent critical flaws",
      emphasis: "in the platforms themselves.",
      sub: "Each one is public, each one was fixed, and each one was exploitable until the fix was installed.",
      label: "advisories _ gitlab + github",
      rows: [
        {
          key: "CVE-2026-110264 · GitLab",
          icon: Terminal,
          value: "October 2026. Unauthenticated code execution.",
        },
        {
          key: "CVE-2026-3854 · GitHub",
          icon: GitBranch,
          value: "March 2026. Server takeover with a single git push.",
        },
        {
          key: "CVE-2024-4985 · GitHub Enterprise Server",
          icon: Key,
          value: "May 2024. Admin login without a password.",
        },
        {
          key: "CVE-2022-0735 · GitLab",
          icon: Robot,
          value: "February 2022. Runner registration tokens exposed.",
        },
      ],
    },

    /* ═══════════ WHERE VPNs FALL SHORT ═══════════ */
    {
      kind: "node" as const,
      id: "vpn-shortfall",
      node: (
        <>
          <div className="izso-head">
            <span className="izso-ey">where VPNs fall short</span>
            <h2 className="izso-h2">
              Legacy access puts your code and <em>your network at risk.</em>
            </h2>
            <p className="izso-sub">
              Most teams pick one of two options for self-hosted GitLab and GitHub. Neither works.
            </p>
          </div>

          <div className="izvs-cards">
            {/* TEXT FIRST, ILLUSTRATION UNDER IT. The card is a claim
                and then its evidence; led by the drawing, the reader
                was interpreting a picture before being told what it
                was a picture of. */}
            <article className="izvs-card">
              <span className="izvs-k">Put it on the internet</span>
              <h3 className="izvs-h">Easy to reach. Easy to attack.</h3>
              <p className="izvs-b">
                Bots find your login page in hours. One repository switched to public by mistake
                exposes your code. Any device with valid credentials gets in.
              </p>
              <IzGlobeCard />
            </article>

            <article className="izvs-card">
              <span className="izvs-k">Hide it behind a VPN</span>
              <h3 className="izvs-h">Safer. Slower. Still exposed.</h3>
              <p className="izvs-b">
                Every user lands on your whole network. Contractors and mobile users struggle to
                connect. SaaS tools like Slack still need wide IP allow lists.
              </p>
              <IzVpnTangle />
            </article>
          </div>

          <IzLegacyArch />
        </>
      ),
    },

    /* ═══════════ HOW INSTASAFE WORKS ═══════════
       Placeholder treatment, per the brief: the architecture drawing
       for this section is the next piece of work. The copy is final. */
    {
      kind: "keyed" as const,
      layout: "rail" as const,
      id: "how-it-works",
      heading: "Zero Trust access",
      emphasis: "for every repository.",
      sub: "InstaSafe checks who you are and what device you are on before you ever reach GitLab or GitHub. Then it connects you to that application only, never to the network.",
      rows: [
        {
          k: "DEVELOPER",
          Icon: Fingerprint,
          text: "The InstaSafe agent establishes identity, a second factor and the device's posture before anything leaves the machine.",
        },
        {
          k: "YOUR NETWORK OR CLOUD",
          Icon: EyeSlash,
          text: "The InstaSafe gateway stays silent to everyone else. Self-hosted servers disappear from the internet; cloud repositories accept only your company's path.",
        },
        {
          k: "CODE",
          Icon: GitBranch,
          text: "GitLab or GitHub, self-hosted or cloud. Your code travels to your own gateway, not through our cloud.",
        },
      ],
    },

    /* ═══════════ BENEFITS ═══════════ */
    {
      kind: "keyed" as const,
      layout: "grid" as const,
      id: "benefits",
      heading: "Secure for you.",
      emphasis: "Simple for developers.",
      rows: [
        {
          k: "SHRINK YOUR ATTACK SURFACE",
          Icon: EyeSlash,
          text: "Take self-hosted GitLab and GitHub off the internet. Attackers cannot target what they cannot find.",
        },
        {
          k: "MAKE STOLEN KEYS USELESS",
          Icon: Prohibit,
          text: "Tokens and SSH keys work only through your InstaSafe path, on approved devices.",
        },
        {
          k: "KEEP DEVELOPERS MOVING",
          Icon: GitBranch,
          text: "Same URLs, same git commands, same IDE. No VPN to fight with.",
        },
        {
          k: "CUT COST AND COMPLEXITY",
          Icon: ArrowsLeftRight,
          text: "Retire developer VPNs. Onboard contractors in minutes and offboard them in one step.",
        },
      ],
    },

    /* ═══════════ CLOSE EVERY GAP ═══════════ */
    {
      kind: "cards" as const,
      id: "close-every-gap",
      heading: "Stop the attacks that",
      emphasis: "target code platforms.",
      cards: [
        {
          Icon: Key,
          title: "Lock credentials to your company",
          body: "A token found in a public file or a breached tool cannot be used from outside your InstaSafe path.",
        },
        {
          Icon: EyeSlash,
          title: "Hide self-hosted servers",
          body: "No public address. New flaws cannot be tried by strangers while you patch.",
        },
        {
          Icon: Fingerprint,
          title: "Bind sessions to trusted devices",
          body: "A captured session is useless on the attacker's machine. MFA runs on every login.",
        },
        {
          Icon: Eye,
          title: "Check every device, all session long",
          body: "25 checks at login and during the session. Fall out of policy, lose access.",
        },
        {
          Icon: UsersThree,
          title: "Offboard in one step",
          body: "Disable the user in your directory. Their path closes, whatever keys they left behind.",
        },
        {
          Icon: Prohibit,
          title: "Contain mistakes",
          body: "Only people on your approved path can reach your repositories, even one made public by error.",
        },
        {
          Icon: Terminal,
          title: "Lock down admin access",
          body: "Admin consoles open only to admins, on managed devices, after fresh MFA.",
        },
        {
          Icon: Robot,
          title: "Give runners their own identity",
          body: "Build runners connect with a limited machine identity, separate from people.",
        },
      ],
    },

    /* ═══════════ DEPLOY YOUR WAY ═══════════ */
    {
      kind: "node" as const,
      id: "deploy",
      node: (
        <>
          <div className="izso-head">
            <span className="izso-ey">deploy your way</span>
            <h2 className="izso-h2">
              Self-hosted or cloud. <em>One policy, one console.</em>
            </h2>
          </div>
          <div className="izdw">
            <section className="izdw-col">
              <span className="izdw-k">Self-hosted</span>
              <h3 className="izdw-h">GitLab Self-Managed · GitHub Enterprise Server</h3>
              <p className="izdw-lead">Take your server off the internet. Replace the VPN.</p>
              <ol className="izdw-steps">
                <li>Deploy two InstaSafe gateways next to the server, with automatic failover.</li>
                <li>Publish web and git for developers, admin access for admins only.</li>
                <li>Connect your directory: AD, Entra ID, Okta or Google Workspace.</li>
                <li>Move teams over. URLs and git commands stay the same.</li>
                <li>Remove public access.</li>
              </ol>
            </section>
            <section className="izdw-col">
              <span className="izdw-k">Cloud subscription</span>
              <h3 className="izdw-h">GitLab.com · GitHub Enterprise Cloud</h3>
              <p className="izdw-lead">
                Make your organisation accept only your InstaSafe path.
              </p>
              <ol className="izdw-steps">
                <li>Run an InstaSafe gateway with one fixed exit IP.</li>
                <li>Set InstaSafe as single sign-on for your group or enterprise.</li>
                <li>Route build runners through the same gateway.</li>
                <li>
                  Add the gateway IP to GitLab&apos;s IP restriction or GitHub&apos;s IP allow list.
                </li>
              </ol>
              <p className="izdw-note">
                Requires GitLab Premium or Ultimate, or GitHub Enterprise Cloud.
              </p>
            </section>
          </div>
        </>
      ),
    },

    /* ═══════════ CAPABILITIES ═══════════ */
    {
      kind: "ledger" as const,
      id: "capabilities",
      heading: "Everything you need",
      emphasis: "in one platform.",
      label: "capabilities _ gitlab + github",
      rows: [
        { key: "Invisible gateway", group: "Zero Trust Access", icon: EyeSlash, value: "Silent to anyone who has not authenticated." },
        { key: "App-level access", group: "Zero Trust Access", icon: Prohibit, value: "Per application and per port, never the network." },
        { key: "Fixed exit IP", group: "Zero Trust Access", icon: ArrowsLeftRight, value: "One trusted address for cloud repositories." },
        { key: "High availability", group: "Zero Trust Access", icon: Broadcast, value: "Two gateways with automatic failover." },
        { key: "SSO and MFA", group: "Identity and Device Trust", icon: Key, value: "Push, TOTP or FIDO key, through your directory." },
        { key: "Device posture", group: "Identity and Device Trust", icon: Eye, value: "25 checks, at login and during the session." },
        { key: "Time-bound access", group: "Identity and Device Trust", icon: Timer, value: "Vendor access by hour and end date." },
        { key: "Machine identity", group: "Identity and Device Trust", icon: Robot, value: "Separate, limited identities for runners." },
        { key: "Full audit trail", group: "Visibility and Operations", icon: Notepad, value: "User, device, app and duration for every session." },
        { key: "SIEM export", group: "Visibility and Operations", icon: Plugs, value: "Splunk, Elastic, ArcSight, syslog and S3." },
        { key: "Policy as code", group: "Visibility and Operations", icon: Terminal, value: "API and Terraform." },
        { key: "Deploy anywhere", group: "Visibility and Operations", icon: Buildings, value: "Cloud, on-premises (IdSec Enterprise) or Gov-Edition." },
      ],
      variant: "checklist" as const,
    },

    /* ═══════════ USE CASES ═══════════ */
    {
      kind: "keyed" as const,
      layout: "grid" as const,
      id: "use-cases",
      heading: "Modernise access",
      emphasis: "to your code.",
      rows: [
        {
          k: "REPLACE THE DEVELOPER VPN",
          Icon: ArrowsLeftRight,
          text: "Give engineers direct access to GitLab and GitHub, without network access.",
        },
        {
          k: "SECURE CONTRACTORS AND OFFSHORE TEAMS",
          Icon: UsersThree,
          text: "Grant access to the repositories they need, on the devices you approve, for as long as you choose.",
        },
        {
          k: "HIDE SELF-HOSTED GITLAB AND GITHUB",
          Icon: EyeSlash,
          text: "Remove your servers from the internet and patch on your own schedule.",
        },
        {
          k: "LOCK CLOUD REPOSITORIES TO YOUR COMPANY",
          Icon: Cloud,
          text: "Make GitLab.com and GitHub Enterprise Cloud refuse logins from anywhere else.",
        },
        {
          k: "PROTECT ADMIN CONSOLES",
          Icon: Terminal,
          text: "Separate admin access from developer access, with stronger checks.",
        },
        {
          k: "SECURE CI/CD RUNNERS",
          Icon: Robot,
          text: "Keep pipelines running without opening your servers to the internet.",
        },
      ],
    },

    /* ═══════════ FAQs ═══════════
       The draft's own square-bracketed notes are LEFT OUT rather than
       published: an answer that ends in "[Placeholder]" is worse than
       an answer that is not there yet. The questions those belonged to
       are held back with them. */
    {
      kind: "faq" as const,
      heading: "Questions, answered.",
      items: [
        {
          q: "Do my developers need a VPN?",
          a: "No. They install the InstaSafe agent once and keep using the same URLs, git commands and IDE.",
        },
        {
          q: "Does it work with GitLab.com and GitHub Enterprise Cloud?",
          a: "Yes. InstaSafe becomes your single sign-on, and your organisation accepts logins only from your InstaSafe gateway. Requires GitLab Premium or Ultimate, or GitHub Enterprise Cloud.",
        },
        {
          q: "Does our code pass through InstaSafe's cloud?",
          a: "No. Code travels from the laptop to your own gateway. Our controller only verifies users and devices.",
        },
        {
          q: "Can contractors use their own laptops?",
          a: "Yes, if the laptop passes your device checks. You set the hours and the end date.",
        },
        {
          q: "Can we run InstaSafe on-premises?",
          a: "Yes. IdSec Enterprise runs the full stack in your infrastructure. Gov-Edition serves the public sector.",
        },
      ],
    },

    {
      kind: "aside" as const,
      id: "trademarks",
      label: "trademarks",
      text: "GitLab is a trademark of GitLab Inc. GitHub is a trademark of GitHub, Inc. InstaSafe is not affiliated with either.",
    },

    {
      kind: "related" as const,
      links: [R.devops, R.vpnAlt, R.ztaa, R.posture, R.thirdParty],
    },

    {
      kind: "cta" as const,
      title: "Lock down your code.",
      emphasis: "Free your developers.",
      sub: "See InstaSafe hide a GitLab server and block a stolen token, live, in 30 minutes.",
    },
  ],
};

export const BODIES_F: SolutionBodies = {
  "/solutions/secure-access-for-github": BODY,
  "/solutions/secure-access-for-gitlab": BODY,
};
