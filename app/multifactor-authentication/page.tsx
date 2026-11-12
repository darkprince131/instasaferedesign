import { MfaPage } from "@/components/izpages/mfa/MfaPage";
import { MFA_FAQ } from "@/components/izpages/mfa/mfa-faq";

import type { Metadata } from "next";

/* .iz design system — order matters: system tokens, then base, then
   page-specific sheets. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
/* the under-hero contents index */
import "@/components/home2/izsectionindex.css";
import "@/components/home2/iz-backdrops.css";
import "@/components/home2/izpanel.css";
import "@/components/home2/iznewblocks.css";
import "@/components/home2/izpagekit.css";
import "@/components/home2/izlogomarquee.css";
import "@/components/izoutcomes/illustrations.css";
import "@/components/izanswer/answers.css";
import "@/components/izpages/pro/sections.css";
/* IzTestimonial's sheet. It lives in blocks.css rather than
   iznewblocks.css, and a page that renders the component without this
   import gets an unstyled left-aligned quote — the same trap the case
   study pages hit. */
import "@/components/izpages/pro/blocks.css";
import "@/components/izpages/pro/outcomes.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/mfa/mfa.css";
/* order matters: the six methods run on the C38 triptych and only
   ship the deltas, so qatriptych.css has to land first */
import "@/components/home2/qatriptych.css";
import "@/components/izpages/mfa/mfamethods.css";
import "@/components/home2/consolerow.css";
import "@/components/izpages/mfa/mfaapplies.css";
import "@/components/izpages/mfa/mfanetworkhub.css";
import "@/components/izpages/mfa/mfabadges.css";
import "@/components/izpages/pro/quickscan.css";
/* the adaptive-MFA section runs contextual-access's own DecisionFlow
   drawing rather than a second copy of it, so that page's sheet has
   to come with it */
import "@/components/izpages/contextual/contextual.css";
/* the FAQ thread */
import "@/components/home2/chatfaq.css";

/* SEO-locked: this URL carries the equity of the live page.

   THE TITLE DOES NOT CHANGE. The H1 moved to "Phishing-resistant
   MFA" in the Nov-10 rewrite and the title tag deliberately did not
   follow it: the title is the heavier ranking signal on a URL that
   already ranks, and we have not looked at this page's Search
   Console queries yet. The description is the part that was wrong —
   it promised adaptive MFA without a condition and led on a factor
   list — so it now leads on the claim the page leads on. */
export const metadata: Metadata = {
  title: "Multi-Factor Authentication (MFA)",
  description:
    "Phishing-resistant MFA from InstaSafe: FIDO2 security keys and passkeys, push approval, biometrics and offline codes — for SaaS apps, the Windows logon and network devices, under one access policy.",
  alternates: { canonical: "/multifactor-authentication" },
};

/* Built from the same array the page renders, so the markup and the
   visible thread cannot drift. Google rarely shows FAQ rich results
   for vendors now; the answer engines still read this. */
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: MFA_FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/* MfaPage owns the `.iz` wrapper and the theme toggle state (IzNav needs
   both), so this route stays a thin server component around it. */
export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <MfaPage />
    </>
  );
}
