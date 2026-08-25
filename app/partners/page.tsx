import type { Metadata } from "next";

import { PartnersPage } from "@/components/izpages/partners/PartnersPage";

/* .iz design system — order matters: system tokens, then base, then
   grid, then the page sheet. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/partners/partners.css";

/* /partners is a live, indexed URL. The title and description below are
   the rewrite's, not the old page's — this page replaces a thin scaffold
   that ranked on nothing in particular, so there is no indexed string
   worth preserving the way /careers had one.

   The scaffold record for this path was removed from lib/site.ts when
   this route landed; leaving it would have put /partners in
   generateStaticParams AND in this static route and collided. */
export const metadata: Metadata = {
  title: { absolute: "Partner Program — Reseller, MSSP, Referral & Alliances | InstaSafe" },
  description:
    "India's Zero Trust refresh is a partner-led cycle. Four tracks, registered deals, MSSP multi-tenancy, and a demo that finishes the technical evaluation in the first call.",
  alternates: { canonical: "/partners" },
};

/* The partner FAQ, as structured data. The six questions are the ones a
   channel lead actually types into a search box, and answering them in
   the markup is how this page earns a result that is not just a title
   and a truncated meta. Kept in sync by hand with FAQ in
   partners-data.ts — six entries there, six here. */
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      q: "Do you sell direct into accounts I register?",
      a: "Registration exists to answer exactly this. A registered opportunity is protected on your name, and the protection is written into the partner agreement rather than left to goodwill.",
    },
    {
      q: "What margin should I expect?",
      a: "Bands are set per track and discussed on the qualification call, against the accounts you actually serve.",
    },
    {
      q: "Can I manage multiple customers from one console?",
      a: "Yes — the MSSP track is built on multi-tenant management, with policy and posture separated per tenant.",
    },
    {
      q: "Who owns the renewal?",
      a: "You do, on the reseller and MSSP tracks. Renewal margin is part of the model, not a one-time new-business bounty.",
    },
    {
      q: "Do you support POCs?",
      a: "Yes. Our SE joins the customer call and runs the pilot with you, and the POC scope comes from the demo rather than a questionnaire.",
    },
    {
      q: "What if my customer is outside India?",
      a: "The platform is deployed across five continents and the program is global. International opportunities route through the same registration process as domestic ones.",
    },
  ].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

/* PartnersPage owns the `.iz` wrapper and the theme toggle state (IzNav
   needs both), so this route stays a thin server component around it. */
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <PartnersPage />
    </>
  );
}
