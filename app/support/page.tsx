import type { Metadata } from "next";

import { IzSupport } from "@/components/izpages/support/IzSupport";

/* .iz design system — order matters: system tokens, then base, then
   grid, then the footer sheet. support.css is imported by IzSupport
   itself, the way findlogin.css is, so the component stays portable. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";

/* /support is a NEW URL, not one of the inherited sitemap paths, so it
   has no history to protect. It is also the second query this site
   never answered for existing customers ("InstaSafe support", after
   "InstaSafe login"): until now the portal was reachable only through
   the help widget or the demo form's already-a-user branch, so the
   people looking for it arrived in the sales CRM instead.

   Registered in lib/indexable.ts (SHIPPED) and in the BESPOKE list in
   app/sitemap.ts; the footer is allowed to link it only because of the
   first of those. */
export const metadata: Metadata = {
  title: "InstaSafe Support: Portal, Email and Emergency Helpline",
  description:
    "Raise a ticket at support.instasafe.com, write to support@instasafe.com, or call +91 844 844 8548 when access is down. Passwords, OTP and locked accounts are handled by your own company's IT helpdesk.",
  alternates: { canonical: "/support" },
  /* THE SHARE CARD'S WORDS, NOT ONLY ITS PICTURE. app/layout.tsx sets a
     site-wide `openGraph` block, and Next merges a parent's metadata into
     any child that does not state its own: without these two fields the
     image beside this page's link was the support drawing while the
     headline above it still read "InstaSafe ZTNA — Zero Trust Access in
     One Console" and the og:url pointed at the apex. Someone forwarding
     this page to a colleague who is about to raise a ticket was sending
     them a product advert. The image itself comes from
     app/support/opengraph-image.png by Next's file convention; only the
     text and the URL have to be said here. */
  openGraph: {
    title: "InstaSafe Support",
    description:
      "Raise a ticket in the portal, write to support@instasafe.com, or call +91 844 844 8548 when access is down. Severity levels, escalation and what a ticket needs.",
    url: "/support",
    type: "website",
  },
  twitter: {
    /* The card type comes from layout.tsx, and a page-level `twitter`
       object REPLACES that block rather than merging into it: without
       this line the card silently fell back to a small square summary
       with the drawing cropped into a thumbnail. */
    card: "summary_large_image",
    title: "InstaSafe Support",
    description:
      "The portal, the mailbox and the emergency helpline, plus how severity and escalation actually work.",
  },
};

/* ContactPage, pointing at the Organization node app/layout.tsx already
   emits on every page. It does NOT redeclare that Organization: the
   sitewide node carries the name, the postal address and both contact
   points, and a second Organization with a subset of those fields is how
   an entity match gets lost rather than strengthened. The contact
   details themselves are maintained in layout.tsx, once. */
const contactLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://instasafe.com/support#contact",
  url: "https://instasafe.com/support",
  name: "InstaSafe Support",
  description: "Support portal, support mailbox and emergency helpline for organisations running InstaSafe.",
  about: { "@id": "https://instasafe.com/#organization" },
  isPartOf: { "@id": "https://instasafe.com/#website" },
  inLanguage: "en",
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactLd) }} />
      <IzSupport />
    </>
  );
}
