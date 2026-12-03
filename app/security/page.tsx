import type { Metadata } from "next";

import { FAQ } from "@/components/izpages/trust/trust-data";
import { SecurityPage } from "./SecurityPage";

/* ============================================================
   /security — the Trust Center.

   A REAL ROUTE NOW, not a body in the catch-all. It was an entry in
   lib/site.ts with its content in solutions/data-d.tsx, rendered
   through SolutionPage; both are removed, because a path cannot be
   both a static route and a generateStaticParams slug and the static
   segment wins silently if you leave the other behind.

   Three things the promotion buys, all of which the catch-all could
   not do: this file's own metadata and canonical, the FAQPage schema
   below (app/[...slug] emits no ld+json at all, so the old Trust
   Center's FAQ was invisible to search), and an opengraph-image
   beside the route instead of a shared card.

   SITEMAP: leaving the registry would have WITHDRAWN /security from
   the sitemap, because app/sitemap.ts walks PAGES and a bespoke route
   is not in it. "/security" is added to that file's BESPOKE list for
   exactly this reason — see the /about-us comment there, which is the
   same trap sprung once already.
   ============================================================ */

export const metadata: Metadata = {
  /* The live indexed title, kept word for word. A trust page that
     renames itself loses the result it already ranks for, and "Trust
     Center" is what procurement searches for by name. */
  title: "Trust Center — Certifications & Compliance",
  description:
    "InstaSafe's certifications, security controls, compliance coverage and responsible-disclosure policy: ISO 27001, AICPA SOC, NIST SP 800-207 Zero Trust architecture, and the documents your security review needs.",
  alternates: { canonical: "/security" },
  /* The same omission /support had, and the one the Trust Center could
     least afford: the vault card beside this link carried the homepage
     headline and an og:url pointing at the apex, because layout.tsx
     states a site-wide `openGraph` block and Next merges a parent's
     metadata into a child that does not override it. A security
     questionnaire reply that links here has to preview as the Trust
     Center. The image comes from the opengraph-image.png beside this
     file; these fields are the words. */
  openGraph: {
    title: "InstaSafe Trust Center",
    description:
      "Certifications, security controls, compliance coverage and responsible disclosure: ISO 27001, AICPA SOC and NIST SP 800-207.",
    url: "/security",
    type: "website",
  },
  twitter: {
    /* The card type comes from layout.tsx, and a page-level `twitter`
       object REPLACES that block rather than merging into it: without
       this line the card silently fell back to a small square summary
       with the drawing cropped into a thumbnail. */
    card: "summary_large_image",
    title: "InstaSafe Trust Center",
    description:
      "The certifications, controls and documents a security review asks for.",
  },
};

/* Fed from the same array the page renders, so an answer cannot be
   edited in one place and left stale in the other. */
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <SecurityPage />
    </>
  );
}
