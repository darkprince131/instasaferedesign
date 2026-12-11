"use client";
import type { SolutionBodies, RelatedLink } from "./solutions-types";
import {
  ArrowsLeftRight,
  Certificate,
  CirclesThreePlus,
  Clock,
  Cpu,
  DesktopTower,
  Eye,
  EyeSlash,
  Fingerprint,
  HardDrives,
  Key,
  Laptop,
  Notepad,
  Package,
  Plugs,
  Prohibit,
  ShieldCheck,
  Terminal,
  Timer,
  UsbIcon,
  UsersThree,
} from "@phosphor-icons/react";

import { ExplodedUsb } from "@/components/iz-fx/ExplodedUsb";

/* ============================================================
   BUILD LANE G — the USB Boot Client page.

   ▸ WHY THIS PAGE EXISTS ◂ the capability has been built, tested and
   documented, and nothing on the site said so. A competitor publishes
   a bootable-USB guide and we did not. The page goes up ahead of the
   wider knowledge-base set and links to the guide that exists.

   ▸ THE SOURCE OF FACT IS THE KB ARTICLE ◂ "Accessing a remote
   desktop session with the InstaSafe Boot Client", in the InstaSafe
   knowledge base. The page does NOT link to it (DJ, 2026-12-10) —
   the article is the source these facts were checked against, not a
   destination this page sends a reader to. Everything asserted here
   is in it. What it settles:

     - the image is InstaSafe OS, built by us, delivered as an ISO and
       written to a USB drive with a USB writing tool
     - the drive carries TWO applications: the InstaSafe ZTNA agent
       and a remote desktop client. There is no browser.
     - the laptop boots straight into InstaSafe OS with nothing to
       answer; its own installed OS never starts
     - the order is: boot, join a network, enter the tenant sign-in
       domain, sign in (through the customer's IdP where there is
       one), connect the agent, then open the remote desktop client,
       set Protocol to RDP, and give host, port and credentials
     - the client reaches only the hosts the access policy allows. A
       host outside policy will not connect even with valid
       credentials.

   ▸ CORRECTED 2026-12-10 ◂ an earlier pass read "add another RDP
   option" as a SECOND remote desktop client and wrote the page in the
   plural. The KB shows what it actually is: one client, with a
   Protocol selector, set to RDP. The page is singular again. Worth
   remembering as a shape — a product note about "another option"
   nearly became a second product on a published page.

   ▸ WHAT THE PAGE STILL MAY NOT ASSERT ◂ the KB names these as
   depending on the customer's own configuration and tells the reader
   to confirm them: clipboard and drive redirection, and how sessions
   appear in the logs. Also open: persistence, UEFI Secure Boot
   behaviour, wireless firmware coverage, minimum drive size. None of
   them is on this page, and nothing here depends on one.

   ▸ ONE ACCOUNT IS NOT A PRODUCT ◂ the capability came out of one
   deployment. Nothing here says so, hints at a sector, or describes
   an incident.

   ▸ THE NAME ◂ the product is "InstaSafe Boot Client" and the image
   it boots is "InstaSafe OS", which is what the KB calls it and what
   the user sees. The upstream distribution is not named on a
   marketing page: it dates the page to whatever month the image was
   built and advertises something we cut down rather than the thing we
   ship. The KB carries that detail, which is the right place for it.
   Never "Secure Boot" or "Trusted Boot" — UEFI and TPM terms, and the
   page would read as a firmware claim it does not make.

   ▸ THE COPY FOLLOWS docs/page-language-rule.md ◂ the GitLab/GitHub
   standard. Headings are statements, never questions, idioms,
   slogans or fragments for rhythm; card titles are imperative verb
   phrases; FAQ answers open with the answer word. An earlier pass
   leaned on aphorism ("the tunnel is only as trustworthy as the
   machine at the end of it") and on staccato fragments ("Correct.
   Slow. Expensive.") and read as a pitch. Read that file before
   touching a heading here.
   ============================================================ */

/* ---------- related links ---------- */
const R = {
  byod: {
    title: "BYOD",
    href: "/solutions/byod/",
    kind: "solution",
    desc: "The wider answer for personal devices, of which a boot drive is the strictest setting.",
  },
  thirdParty: {
    title: "Third-Party Access",
    href: "/solutions/third-party-access/",
    kind: "solution",
    desc: "Contractor and partner access that ends on its own date instead of on a reminder.",
  },
  posture: {
    title: "Device Posture Check",
    href: "/zero-trust-features/device-posture-check/",
    kind: "platform",
    desc: "The checks a device has to pass before the path opens, and again while it is open.",
  },
  vdi: {
    title: "VDI Alternative",
    href: "/solutions/vdi-alternative/",
    kind: "solution",
    desc: "The other way to keep work off the endpoint, and where each one fits.",
  },
  privileged: {
    title: "Privileged Access",
    href: "/solutions/privileged-access/",
    kind: "solution",
    desc: "Administrator sessions, and the stronger checks they are held to.",
  },
  ztaa: {
    title: "Zero Trust Application Access",
    href: "/zero-trust-application-access/",
    kind: "platform",
    desc: "The portal that brokers RDP, SSH, web and database access without a network route.",
  },
} satisfies Record<string, RelatedLink>;

const BODY = {
  docNav: [
    { id: "why-it-matters", label: "Why it matters" },
    { id: "the-problem", label: "The problem" },
    { id: "shortfall", label: "The usual answers" },
    { id: "how-it-works", label: "How it works" },
    { id: "anatomy", label: "What is on the drive" },
    { id: "benefits", label: "Benefits" },
    { id: "what-it-stops", label: "What it stops" },
    { id: "scope", label: "What it does not do" },
    { id: "deploy", label: "Rolling it out" },
    { id: "capabilities", label: "Capabilities" },
    { id: "use-cases", label: "Use cases" },
    { id: "faq", label: "FAQ" },
  ],

  hero: {
    eyebrow: "ZERO TRUST FOR UNMANAGED DEVICES",
    h1: "Boot into a clean machine.",
    highlight: "a clean machine.",
    sub: "InstaSafe OS on a USB drive. The laptop boots from the drive instead of its own disk, so nothing installed on it runs. The drive carries the InstaSafe agent and a remote desktop client, and nothing else.",
    primary: { label: "Request a demo", href: "/book-a-demo/" },
    secondary: { label: "See how it works", href: "#how-it-works" },
    art: { node: ExplodedUsb, layout: "side" as const },
  },

  sections: [
    /* ═══════════ WHY IT MATTERS ═══════════ */
    {
      kind: "keyed" as const,
      layout: "grid" as const,
      id: "why-it-matters",
      heading: "Protect the session",
      emphasis: "without managing the laptop.",
      sub: "Zero Trust checks the user, the device and the application. On a laptop you do not manage, you can check the user and the application but not the machine they are sitting at.",
      rows: [
        {
          k: "WHAT IS ALREADY ON IT",
          Icon: EyeSlash,
          text: "You did not install it, you cannot inventory it, and it starts when the machine starts.",
        },
        {
          k: "WHAT IT CAN REACH",
          Icon: ArrowsLeftRight,
          text: "A remote desktop session is a live path from that machine into one of yours.",
        },
        {
          k: "WHAT YOU CAN ASK FOR",
          Icon: Prohibit,
          text: "No management agent, no enrolment, and often no standing to require either.",
        },
        {
          k: "WHAT PEOPLE DO ANYWAY",
          Icon: Clock,
          text: "When the approved path is slow, work happens on whatever machine is to hand.",
        },
      ],
    },

    /* ═══════════ THE PROBLEM ═══════════
       NO FIGURES. The GitLab page carries three because three public
       advisories back them. No verified number backs this claim, and
       an invented one on a security page loses the reader who
       matters. */
    {
      kind: "answer" as const,
      variant: "proof" as const,
      id: "the-problem",
      eyebrow: "the problem",
      heading: "The unmanaged laptop is",
      headingEmphasis: "the weak point.",
      answer:
        "A device check reads the machine in front of it and decides. That is the right control when you manage the fleet, because a machine that fails can be fixed. On a device you do not manage, a failed check only ends the conversation. The work still has to happen, and it happens somewhere you can see less.",
      points: [
        {
          title: "Administrators work from their own machines",
          body: "The people with the widest access are often on the least standard hardware. A desktop session opened from it carries whatever that machine is running.",
        },
        {
          title: "Contractors cannot be enrolled",
          body: "A three-week engagement does not justify shipping hardware, and a partner's IT team will not install your management agent on their fleet.",
        },
        {
          title: "A check reads the machine once",
          body: "It reports the state it found at that moment. It does not change the machine, and it does not follow what happens on it next.",
        },
      ],
      slot: {
        kind: "grant-deny" as const,
        grantHead: "Running, booted from the drive",
        denyHead: "Not running, on the same laptop",
        grant: [
          "InstaSafe OS",
          "InstaSafe ZTNA agent",
          "Remote desktop client",
        ],
        deny: [
          "The installed operating system",
          "Anything that starts with it",
          "Every browser and its extensions",
          "Unapproved local software",
        ],
      },
    },

    /* ═══════════ THE USUAL ANSWERS ═══════════
       Reuses the two-card block the GitLab page introduced
       (`.izvs-*` in gitcode.css). Text first, illustration under it. */
    {
      kind: "node" as const,
      id: "shortfall",
      node: (
        <>
          <div className="izso-head">
            <span className="izso-ey">the usual answers</span>
            <h2 className="izso-h2">
              Shipping hardware and checking devices <em>leave the same gap.</em>
            </h2>
            <p className="izso-sub">
              Both are the right control somewhere. Neither of them does anything about the machine
              the person is actually sitting at.
            </p>
          </div>

          <div className="izvs-cards">
            <article className="izvs-card">
              <span className="izvs-k">Ship them a managed laptop</span>
              <h3 className="izvs-h">It works, and it takes weeks.</h3>
              <p className="izvs-b">
                This is the right answer for a permanent employee. For a contractor on a short
                engagement, an auditor on site for a week, or an administrator who needs access
                tonight, procurement and shipping are the whole delay. The device then comes back
                on its own schedule, if it comes back.
              </p>
            </article>

            <article className="izvs-card">
              <span className="izvs-h-k izvs-k">Check the device and decide</span>
              <h3 className="izvs-h">The check reads the machine. It cannot change it.</h3>
              <p className="izvs-b">
                Posture checks are the right control and InstaSafe runs them on every session. When
                one fails on a device you do not own, you are left with a person who cannot work
                and a machine you have no way to fix.
              </p>
            </article>
          </div>
        </>
      ),
    },

    /* ═══════════ HOW IT WORKS ═══════════
       The four steps are the KB article's seven, grouped. Anything
       the KB does not state is not here. */
    {
      kind: "keyed" as const,
      layout: "rail" as const,
      id: "how-it-works",
      heading: "The drive runs the workspace.",
      emphasis: "The laptop only supplies the hardware.",
      sub: "Nothing is installed on the laptop and nothing on it is changed. Remove the drive and the machine boots the way it always did.",
      rows: [
        {
          k: "WE BUILD THE IMAGE",
          Icon: Package,
          text: "InstaSafe OS, cut down to the agent and a remote desktop client, with your tenant already configured. It reaches you as an ISO.",
        },
        {
          k: "YOU WRITE THE DRIVES",
          Icon: UsbIcon,
          text: "The ISO goes onto a USB flash drive with a USB writing tool. The drives are interchangeable and hold no user data, so one build serves everybody who needs one.",
        },
        {
          k: "THEY BOOT FROM IT",
          Icon: Laptop,
          text: "Insert the drive, power the laptop on, and open the boot menu with the key that machine uses, commonly F12, F9 or Esc. InstaSafe OS starts with nothing further to answer.",
        },
        {
          k: "THEY SIGN IN AND CONNECT",
          Icon: Fingerprint,
          text: "Join a network, enter your sign-in domain, and sign in through your own identity provider. The agent brings the tunnel up, and the remote desktop client opens the assigned machine.",
        },
      ],
    },

    /* ═══════════ WHAT IS ON THE DRIVE ═══════════
       The annotated figure. The hero carries the same object without
       callouts: a hero that has to be read is a hero nobody reads.
       This is the fold where the reader has asked the question. */
    {
      kind: "node" as const,
      id: "anatomy",
      node: (
        <>
          <div className="izso-head">
            <span className="izso-ey">what is on the drive</span>
            <h2 className="izso-h2">
              The agent, a remote desktop client, <em>and nothing else.</em>
            </h2>
            <p className="izso-sub">
              Every application in the image is one somebody has to be able to account for. There is
              no browser, and no general-purpose software for the user to run.
            </p>
          </div>
          <ExplodedUsb labels />
        </>
      ),
    },

    /* ═══════════ BENEFITS ═══════════ */
    {
      kind: "keyed" as const,
      layout: "grid" as const,
      id: "benefits",
      heading: "Strict for you.",
      emphasis: "Simple for them.",
      rows: [
        {
          k: "THE INSTALLED OS NEVER STARTS",
          Icon: EyeSlash,
          text: "Whatever is on the laptop's own disk stays there, unopened, for the whole session.",
        },
        {
          k: "NOTHING TO INSTALL",
          Icon: Prohibit,
          text: "No agent on their machine, no enrolment, and no change to a device you have no right to change.",
        },
        {
          k: "ONE IMAGE, ANY LAPTOP",
          Icon: CirclesThreePlus,
          text: "The drive holds no user data and is not bound to a person, so the same build serves the whole group.",
        },
        {
          k: "FASTER THAN HARDWARE",
          Icon: Timer,
          text: "A drive reaches someone in a day. A procured, imaged and shipped laptop does not.",
        },
      ],
    },

    /* ═══════════ WHAT IT STOPS ═══════════
       Card titles are imperative verb phrases, per the language rule
       and the GitLab page they came from. */
    {
      kind: "cards" as const,
      id: "what-it-stops",
      heading: "Stop the attacks",
      emphasis: "that start on the endpoint.",
      cards: [
        {
          Icon: Prohibit,
          title: "Stop software already on the laptop",
          body: "Credential stealers, remote-access tools and anything else resident in the installed OS. None of it executes, because that OS does not.",
        },
        {
          Icon: Eye,
          title: "Stop keyloggers and screen capture",
          body: "A keylogger installed in the laptop's own operating system never loads, so it never sees the session.",
        },
        {
          Icon: Terminal,
          title: "Keep unapproved tools off the path",
          body: "There is no package manager in the user's hands and no way to add one for the length of a session.",
        },
        {
          Icon: Prohibit,
          title: "Remove the browser as an attack surface",
          body: "The image has no browser. Nothing in the workspace renders untrusted web content.",
        },
        {
          Icon: ShieldCheck,
          title: "Hold the session to your access policy",
          body: "The client reaches only the hosts your policy allows. A host outside it will not connect, even with valid credentials for that host.",
        },
        {
          Icon: Key,
          title: "Close access at the directory",
          body: "Disable the user and the drive opens nothing. Access is still yours to grant and revoke.",
        },
        {
          Icon: DesktopTower,
          title: "Keep work off the personal device",
          body: "The desktop is remote. What the person is working on stays on the machine you run.",
        },
      ],
    },

    /* ═══════════ WHAT IT DOES NOT DO ═══════════
       Before the deployment fold, not after it, and not buried in the
       FAQ. A reader who has read one hardening guide reaches for
       firmware immediately, and the page that answers first keeps
       them. */
    {
      kind: "aside" as const,
      id: "scope",
      label: "what this does not do",
      text: "Booting a different operating system does not touch the machine's firmware. An implant in UEFI, or a hardware keylogger between the keyboard and the board, is unaffected by any of this, and we do not claim otherwise. This is also not a limit on authority. The boot client changes where the person stands, not what they are allowed to reach, and that is still decided by your access policy.",
      href: { label: "How access decisions are made", href: "/platform/trust-engine/" },
    },

    /* ═══════════ ROLLING IT OUT ═══════════
       The two-track block from the GitLab page (`.izdw-*`). Two
       audiences, two procedures, kept apart because different people
       read them on different days. The user track is the KB
       article's procedure, shortened; the link goes to the article
       itself. */
    {
      kind: "node" as const,
      id: "deploy",
      node: (
        <>
          <div className="izso-head">
            <span className="izso-ey">rolling it out</span>
            <h2 className="izso-h2">
              Prepare the drives once. <em>Then the steps are the same every time.</em>
            </h2>
          </div>
          <div className="izdw">
            <section className="izdw-col">
              <span className="izdw-k">For the administrator</span>
              <h3 className="izdw-h">Prepare and hand out the drives</h3>
              <p className="izdw-lead">Done once, and again whenever the image is reissued.</p>
              <ol className="izdw-steps">
                <li>Tell us which applications the group needs to reach, and we build the image.</li>
                <li>Write the ISO to USB flash drives with a USB writing tool.</li>
                <li>
                  Publish the destinations for the group in the InstaSafe console, as you would for
                  any other user.
                </li>
                <li>Hand a drive to each person. Nothing is tied to an individual, so a spare is a spare.</li>
              </ol>
              <p className="izdw-note">
                Reissue the image and the drives are rewritten from it. Nothing has to be collected
                from a user first, because a drive holds nothing of theirs.
              </p>
            </section>
            <section className="izdw-col">
              <span className="izdw-k">For the person using it</span>
              <h3 className="izdw-h">Boot the drive and sign in</h3>
              <p className="izdw-lead">The same steps on any laptop they are handed.</p>
              <ol className="izdw-steps">
                <li>Insert the drive, power the laptop on, and choose it from the boot menu.</li>
                <li>Join a network, wired or wireless.</li>
                <li>Enter your organisation&apos;s sign-in domain and sign in.</li>
                <li>Connect the InstaSafe agent and wait for it to report Connected.</li>
                <li>
                  Open the remote desktop client, set Protocol to RDP, and enter the host, port and
                  credentials for the desktop you are approved to reach.
                </li>
              </ol>
              <p className="izdw-note">
                Finish by disconnecting the session, shutting InstaSafe OS down and removing the
                drive. The laptop boots back into its own operating system as usual.
              </p>
            </section>
          </div>
        </>
      ),
    },

    /* ═══════════ CAPABILITIES ═══════════
       Every row is something we can stand behind today. The ledger is
       short because the honest list is short, and padding it is how a
       page acquires a claim nobody checked. */
    {
      kind: "ledger" as const,
      id: "capabilities",
      variant: "checklist" as const,
      heading: "What ships",
      emphasis: "in the image.",
      label: "image _ boot client",
      rows: [
        { key: "InstaSafe OS", group: "The workspace", icon: Cpu, value: "A hardened Linux image, built and maintained by InstaSafe." },
        { key: "InstaSafe ZTNA agent", group: "The workspace", icon: ShieldCheck, value: "The same agent, the same sign-in and the same policy as every other endpoint." },
        { key: "Remote desktop client", group: "The workspace", icon: DesktopTower, value: "Set Protocol to RDP, then give the host, the port and the credentials." },
        { key: "No browser", group: "The workspace", icon: Prohibit, value: "Nothing in the image renders untrusted web content." },
        { key: "Tenant pre-configured", group: "Preparation", icon: Plugs, value: "Built in, so the user enters a sign-in domain and nothing else." },
        { key: "Delivered as an ISO", group: "Preparation", icon: HardDrives, value: "Written to a USB drive with a USB writing tool." },
        { key: "Not bound to a user", group: "Preparation", icon: UsersThree, value: "One build serves the group, and a drive carries no identity of its own." },
        { key: "Your identity provider", group: "Access control", icon: Key, value: "AD, Entra ID, Okta or Google Workspace, exactly as elsewhere." },
        { key: "Your access policy", group: "Access control", icon: Fingerprint, value: "A host outside policy will not connect, even with valid credentials for that host." },
        { key: "Revocation at the directory", group: "Access control", icon: Prohibit, value: "Disable the user and the drive opens nothing." },
        { key: "Session audit", group: "Visibility", icon: Notepad, value: "User, device, application and duration, in the same log as every other session." },
        { key: "Deploy anywhere", group: "Visibility", icon: Certificate, value: "Cloud, on-premises (IdSec Enterprise) or Gov-Edition." },
      ],
    },

    /* ═══════════ USE CASES ═══════════ */
    {
      kind: "keyed" as const,
      layout: "grid" as const,
      id: "use-cases",
      heading: "A drive fits",
      emphasis: "where a managed laptop does not.",
      rows: [
        {
          k: "ADMINISTRATORS ON THEIR OWN MACHINES",
          Icon: Terminal,
          text: "The widest access, opened from the least standard hardware.",
        },
        {
          k: "CONTRACTORS AND PARTNER STAFF",
          Icon: UsersThree,
          text: "People you cannot enrol, on engagements too short to justify shipping hardware.",
        },
        {
          k: "OFFSHORE AND VENDOR TEAMS",
          Icon: ArrowsLeftRight,
          text: "A drive reaches another country faster and more cheaply than a laptop clears customs.",
        },
        {
          k: "EMERGENCY AND OUT-OF-HOURS ACCESS",
          Icon: Timer,
          text: "A standing, sealed way in when the managed laptop is at the office and the incident is not.",
        },
        {
          k: "AUDITORS AND ASSESSORS ON SITE",
          Icon: Eye,
          text: "Visitors who need a defined view of defined systems, for a defined number of days.",
        },
        {
          k: "SHARED AND BORROWED MACHINES",
          Icon: Laptop,
          text: "A desk in another office, a training room, or a machine with a history nobody can recite.",
        },
      ],
    },

    /* ═══════════ FAQ ═══════════
       Only what the KB article settles. The questions it leaves to
       the customer's own configuration — clipboard and drive
       redirection, how sessions appear in the logs — are not given
       placeholder answers, and the questions they belong to are held
       back with them. */
    {
      kind: "faq" as const,
      heading: "Questions, answered.",
      items: [
        {
          q: "Does anything get installed on the laptop?",
          a: "No. The workspace runs from the drive, and the laptop's installed operating system never starts. Remove the drive and the machine boots the way it always did.",
        },
        {
          q: "What is in the image?",
          a: "InstaSafe OS, the InstaSafe ZTNA agent and a remote desktop client. There is no browser and no general-purpose software for the user to run.",
        },
        {
          q: "How does the user reach a desktop?",
          a: "They open the remote desktop client, set Protocol to RDP, and enter the host, the port and the credentials for the desktop they are approved to reach.",
        },
        {
          q: "Can they reach anything they have credentials for?",
          a: "No. The client reaches only the hosts your access policy allows. A host outside that policy will not connect, even with valid credentials for it.",
        },
        {
          q: "Does the user need different credentials?",
          a: "No. They enter your sign-in domain and sign in with the identity they already have, through your own identity provider, including whatever second factor you require.",
        },
        {
          q: "Where does the work happen?",
          a: "On the machine you run. The boot client is how the person reaches their assigned desktop; it is not where the work or the data lives.",
        },
        {
          q: "Does this replace device posture checks?",
          a: "No. Posture checks remain the control for devices you manage. The boot client is for the sessions where the device is not yours to check.",
        },
        {
          q: "Who builds the image?",
          a: "We do. You tell us which applications the group needs to reach, and we deliver an ISO with your tenant already configured.",
        },
        {
          q: "Can we run InstaSafe on-premises?",
          a: "Yes. IdSec Enterprise runs the full stack in your infrastructure, and Gov-Edition serves the public sector.",
        },
      ],
    },

    {
      kind: "related" as const,
      links: [R.byod, R.thirdParty, R.posture, R.privileged, R.vdi, R.ztaa],
    },

    {
      kind: "cta" as const,
      title: "See it boot",
      emphasis: "on a laptop you do not manage.",
      sub: "Thirty minutes, a borrowed machine and a drive. We boot it, sign in, and open a desktop.",
    },
  ],
};

export const BODIES_G: SolutionBodies = {
  "/solutions/usb-boot-client": BODY,
};
