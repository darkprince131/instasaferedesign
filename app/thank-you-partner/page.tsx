import type { Metadata } from "next";

import { ThankYouPartner } from "@/components/izpages/partners/ThankYouPartner";

import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/partners/partners.css";

/* ============================================================
   /thank-you-partner — the partner form's returnURL target.

   THIS PAGE IS NOT ON THE HAPPY PATH, and that is not a bug. The
   application form POSTs with `mode: "no-cors"` and swaps to its
   granted state in place, so Zoho never redirects and this URL is
   never reached by an applicant who came through the site. It exists
   because the returnURL registered against Zoho's "Website Partner
   Form" has to point at something real: if the form is ever submitted
   as a genuine HTML form — a fallback, a test, a Zoho-hosted copy —
   the applicant lands here rather than on a 404 with their application
   already filed.

   It also keeps the GA4 funnels honest. Partner conversions must never
   land on /thank-you-demo/, or demo conversion counts inherit them.

   NOINDEX. A thank-you page has nothing to rank for and every reason
   not to: indexed, it collects search traffic from people who never
   submitted anything, and any pageview-based conversion built on it
   would count strangers. It is deliberately absent from the sitemap
   too — lib/indexable.ts does not list it.
   ============================================================ */
export const metadata: Metadata = {
  title: "Application received",
  description: "Your partner application has reached the InstaSafe partner team.",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <ThankYouPartner />;
}
