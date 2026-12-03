import type { Metadata } from "next";

import { IzFindLogin } from "@/components/izlogin/IzFindLogin";

/* .iz design system — order matters: system tokens, then base, then
   grid, then the footer sheet. findlogin.css is imported by the widget
   itself, not here, because the widget also renders inside
   /book-a-demo. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";

/* /login is a NEW URL, not one of the inherited sitemap paths, so it has
   no history to protect — but it is the one every end user types or
   searches for, which is exactly why it is short. The title leads with
   the words they use ("login"), not with the product names they do not
   know. Registered in lib/indexable.ts (SHIPPED) and in the BESPOKE list
   in app/sitemap.ts; the nav and footer are allowed to link it only
   because of the first of those. */
export const metadata: Metadata = {
  title: "InstaSafe Login: Find Your Company's Login Page",
  description:
    "Enter your work email to find your organisation's InstaSafe login page. Password, OTP, MFA and locked-account problems are handled by your own company's IT helpdesk.",
  alternates: { canonical: "/login" },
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
    title: "Find Your InstaSafe Login",
    description:
      "Enter your work email to find your organisation's InstaSafe login page. Password and locked-account problems go to your own IT helpdesk.",
    url: "/login",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Find Your InstaSafe Login",
    description:
      "Your company has its own InstaSafe address. This finds it.",
  },
};

/* The FAQ, as structured data. These six are what an end user types into
   a search box when they cannot sign in, and answering them in the
   markup is how this page outranks the old login-ish URLs. Kept in sync
   by hand with FAQ in components/izlogin/IzFindLogin.tsx — six entries
   there, six here. */
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      q: "Which InstaSafe product does my company use?",
      a: "Enter your work email on instasafe.com/login and the page will tell you, if your organisation is mapped. If it is not, ask your IT helpdesk. They set up your account, so they know which one you are on and where it signs in.",
    },
    {
      q: "I forgot my InstaSafe password.",
      a: "Your company's IT helpdesk resets it. InstaSafe does not hold your password and cannot reset it for you, because your organisation issues and controls its own user accounts.",
    },
    {
      q: "My OTP or MFA is not working.",
      a: "Ask your IT helpdesk to re-enrol your second factor. This usually happens after a phone is replaced, reset or has its time set wrong, and your helpdesk can clear the old enrolment in minutes.",
    },
    {
      q: "My InstaSafe account is locked.",
      a: "Your IT helpdesk unlocks it. Accounts lock after repeated failed sign-ins, which is the control working as intended, and only your own administrators can release it.",
    },
    {
      q: "I am on a new laptop or phone and cannot connect.",
      a: "New devices have to be approved before they can connect, because InstaSafe binds each account to hardware your organisation has allowed. Your IT helpdesk approves the new device.",
    },
    {
      q: "My company uses InstaSafe but my email domain is not recognised.",
      a: "Some organisations sign in on an address of their own, and some use a different email domain internally. Raise a ticket at support.instasafe.com and we will trace the right portal with your IT team, or ask your helpdesk directly, which is usually faster.",
    },
  ].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <IzFindLogin />
    </>
  );
}
