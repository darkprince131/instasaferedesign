import { izFontVars } from "@/lib/iz-fonts";
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
/* the under-hero contents index */
import "@/components/home2/izsectionindex.css";
import "@/components/home2/chatfaq.css";
import "@/components/iz-fx/fx.css";
/* the answer strip, its illustration vocabulary, and the shared
   three-outcomes section */
import "@/components/home2/iznewblocks.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izoutcomes/illustrations.css";
import "@/components/izanswer/answers.css";
import "@/components/izpages/pro/outcomes.css";
import "@/components/izpages/sso/sso.css";
import "@/components/izpages/sso/oneloginrace.css";
import "@/components/izpages/sso/ssoflowdiagram.css";
import "@/components/izpages/sso/passwordfatigue.css";
import "@/components/izpages/sso/ssowindowstack.css";
import "@/components/izpages/sso/ssoprotocolslider.css";
import "@/components/izpages/pro/sections.css";
import "@/components/home2/aggregatestack.css";
import "@/components/home2/izintegrationgrid.css";
import { SsoOrange } from "@/components/izpages/sso/SsoOrange";
import { SSO_FAQ } from "@/components/izpages/sso/sso-faq";
import type { Metadata } from "next";

/* ============================================================
   Single Sign-On — orange `.iz` (Balanced) rebuild, pilot page
   for the v3→Balanced migration. The original blue v3 page is
   preserved, unlisted, at /v2/zero-trust-features/single-sign-on.
   Metadata below is unchanged from the previous version — SEO-locked.
   ============================================================ */

/* THE TITLE DOES NOT CHANGE. The H1 moved to "Single sign-on for
   cloud and private apps" in the 2026-11-11 rewrite and the title tag
   deliberately did not follow it: the title is the heavier ranking
   signal on a URL that already ranks, and this page's Search Console
   queries have not been looked at yet. The description is the part
   that was wrong — it led on "zero password fatigue" and a protocol
   list — so it now leads on what the page leads on. */
export const metadata: Metadata = {
  title: "Single Sign-On (SSO) — InstaSafe ZTNA",
  description:
    "InstaSafe single sign-on: one login with MFA and device checks, for SaaS apps, internal apps that never touch the internet, and the Windows desktop. Works behind Entra ID, Okta and Google.",
  alternates: { canonical: "/zero-trust-features/single-sign-on" },
};

/* Built from the same array the page renders, so the markup and the
   visible thread cannot drift. Until now the answers only existed
   after a click, which meant search and answer engines saw five
   questions and no answers at all. */
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SSO_FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function SsoPage() {
  return (
    <div className={izFontVars}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <SsoOrange />
    </div>
  );
}
