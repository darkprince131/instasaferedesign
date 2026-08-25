import type { Metadata } from "next";

import { PartnersApply } from "@/components/izpages/partners/PartnersApply";

import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/partners/partners.css";

/* A NEW URL, and a form rather than an argument. It is in the sitemap
   because the audit requires an indexable page to link only to
   indexable paths, and /partners links here — but nothing about this
   page is written for search. Its job is to be the end of the journey
   /partners starts. */
export const metadata: Metadata = {
  title: "Apply to the Partner Program",
  description:
    "Apply to the InstaSafe partner program. Pick a track, tell us the region and the accounts you already serve, and the partner team replies with an honest read on the fit.",
  alternates: { canonical: "/partners/apply" },
};

export default function Page() {
  return <PartnersApply />;
}
