import { AlwaysOnPage } from "@/components/izpages/alwayson/AlwaysOnPage";

import type { Metadata } from "next";

/* .iz design system — order matters: system tokens, then base, then
   page-specific sheets. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/iz-backdrops.css";
import "@/components/home2/izpanel.css";
import "@/components/home2/iznewblocks.css";
import "@/components/home2/izpagekit.css";
import "@/components/home2/chatfaq.css";
import "@/components/home2/izlogomarquee.css";
import "@/components/izoutcomes/illustrations.css";
import "@/components/izanswer/answers.css";
import "@/components/izpages/pro/sections.css";
import "@/components/izpages/pro/outcomes.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/alwayson/alwayson.css";
import "@/components/izpages/alwayson/alwaysondemo.css";

/* SEO-locked: this URL is on the live sitemap and in lib/indexable.ts.
   Title and description are carried over unchanged from the v3 route
   this replaces — the rebuild is a rendering change, and the URL keeps
   its equity only if the metadata does not move with it. */
export const metadata: Metadata = {
  title: "Always-On Verification: Zero Trust Features",
  description:
    "Even a stolen, unlocked laptop stays locked down. Try the interactive desktop: InstaSafe runs, the codebase and database are denied, and only InstaSafe URLs resolve in the browser — continuous Zero Trust on every request.",
  alternates: { canonical: "/zero-trust-features/always-on" },
};

/* AlwaysOnPage owns the `.iz` wrapper and the theme toggle state (IzNav
   needs both), so this route stays a thin server component around it. */
export default function Page() {
  return <AlwaysOnPage />;
}
