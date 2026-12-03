import type { Metadata } from "next";

import { CondAccessPage } from "@/components/izpages/condaccess/CondAccessPage";

/* The design system travels; the site furniture does not. Only three
   sheets are imported here: the tokens, the small slice of home2.css
   that defines .iz-btn and .iz-ey, and this page's own sheet. That is
   the whole dependency list, which is the point. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
/* the shared nav and footer grid bring their own sheets */
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/condaccess/condaccess.css";
import "@/components/izpages/condaccess/condaccess-hero.css";
import "@/components/izpages/condaccess/condaccess-glass.css";
import "@/components/izpages/condaccess/condaccess-agent.css";
/* The belt reuses the outlined laptop from the Windows-login page, and
   that machine is drawn ENTIRELY from the --xl-* tokens in
   explodedlaptop.css. Without this import every `border: 1.5px solid
   var(--xl-line)` is an invalid declaration and the laptop renders as
   nothing at all: no lid, no deck, no keys, just the wallpaper. The
   order here matches app/multifactor-authentication/windows-login. */
import "@/components/iz-fx/explodedlaptop.css";
import "@/components/home2/izminidesktop.css";
import "@/components/izpages/mfa/windowslogin.css";
import "@/components/izpages/condaccess/condaccess-belt.css";

/* ============================================================
   /conditional-access — a DEDICATED page, staged on this domain and
   destined for its own.

   INDEXED, AS OF 2026-11-20. It was noindex while it was destined for
   a separate domain and nothing pointed at it. It is now linked from
   the mega menu and the footer and listed in the sitemap, so it is a
   page of this site: advertising it in the nav while withholding it
   from the index would be the worst of both.

   It still carries no site furniture, because the standalone build is
   the thing that can be lifted later. If it stays here permanently,
   that decision should be revisited — a reader arriving from the mega
   menu has no nav to get back out with.
   ============================================================ */
export const metadata: Metadata = {
  title: {
    absolute: "Conditional Access | Device Conditions on Every Sign-In | InstaSafe",
  },
  description:
    "Make the device answer before the application opens. Establish it by binding, by management enrolment or by agent posture, and apply the same condition to Microsoft 365, Google Workspace and any SAML application.",
  alternates: { canonical: "/conditional-access" },
  /* THE SHARE CARD'S WORDS, NOT ONLY ITS PICTURE. app/layout.tsx states
     a site-wide `openGraph` block and Next merges a parent's metadata
     into any child that does not state its own, so without these fields
     the headline beside this page's link read "InstaSafe ZTNA — Zero
     Trust Access in One Console" and og:url pointed at the apex. The
     image itself now comes from the opengraph-image.png beside this
     file by Next's file convention; only the text and the URL have to
     be said here. `twitter` REPLACES the parent block rather than
     merging into it, which is why the card type is repeated. */
  openGraph: {
    title: "Conditional Access",
    description:
      "Make the device answer before the application opens — by binding, by management enrolment, or by agent posture.",
    url: "/conditional-access",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conditional Access",
    description:
      "The device answers for itself before the application opens. Three ways to establish it, one condition.",
  },
};

/* THE SAME QUESTIONS THE PAGE SHOWS, in the same order and with the
   same answers. Structured data that disagrees with the visible copy
   is the one kind of markup worth not shipping. */
/* THE SAME QUESTIONS THE PAGE SHOWS, in the same order and with the
   same answers. Structured data that disagrees with the visible copy
   is the one kind of markup worth not shipping. Several of these are
   questions real evaluators asked, in roughly the words they used. */
const FAQ_LD: ReadonlyArray<readonly [string, string]> = [
  [
    "Does conditional access replace our device-management platform?",
    "No. The management platform enrols devices and holds the compliance policies; conditional access consumes that state and decides on top of it. With no management platform, device binding and agent posture cover the same ground by different means.",
  ],
  [
    "Can conditional access work on desktops shared across shifts?",
    "Yes. The machine is approved once and each person who uses it is bound to it separately, so one person holds a session at a time and the sessions stay apart.",
  ],
  [
    "Will people have to authenticate twice?",
    "On machines where the agent carries the condition, the agent authenticates and so does the browser. That is deliberate on shared hardware, where a single sign-in would let whoever sits down next inherit the session. On single-user machines it can be reduced to one.",
  ],
  [
    "Does the agent slow the machine down?",
    "It is under ten megabytes and reads device state rather than inspecting traffic. It is not an endpoint protection product and does not behave like one.",
  ],
  [
    "What happens when somebody leaves?",
    "Suspending them refuses every new sign-in at once, across every device they hold. A browser session already open runs until it expires, which is a property of federated sign-in rather than a setting; revoke the device as well where the session must end immediately.",
  ],
  [
    "Can mobile devices be blocked by default and allowed on request?",
    "Yes. New devices can be held pending approval as a rule, so a laptop can be approved while a phone waits until somebody asks for it.",
  ],
  [
    "What about devices with no agent and no enrolment?",
    "Three conditions are still enforceable at the gateway: a known serial number, a trusted address range and a permitted location. Device posture specifically needs the agent, so fewer checks are available this way.",
  ],
  [
    "What exactly counts as compliant?",
    "Whatever you define, from 25 check types expressed as 144 named rules: protection present and current, firewall state, disk encryption, operating system and patch level, domain membership, management enrolment, required and forbidden processes, and file and registry presence.",
  ],
  [
    "What does an auditor get from conditional access?",
    "One event per evaluation, recorded against the connection and naming the condition that decided it rather than a bare allow or deny, exportable to a SIEM.",
  ],
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_LD.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <CondAccessPage />
    </>
  );
}
