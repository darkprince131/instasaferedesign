import type { Metadata } from "next";

import { ThankYouDemo } from "@/components/izdemo/ThankYouDemo";

import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/partners/partners.css";

/* The demo form's returnURL has pointed here since the WordPress site;
   the page stopped existing at the relaunch. See ThankYouDemo for why
   it is not on the happy path and why it pushes no analytics event.

   It borrows partners.css because the two thank-you pages are the same
   object — an eyebrow, a confirmation, what happens next, two ways
   out — and a second stylesheet saying the same thing in different
   values is how two pages that should match stop matching. */
export const metadata: Metadata = {
  title: "Request received",
  description: "Your demo request has reached the InstaSafe solutions team.",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <ThankYouDemo />;
}
