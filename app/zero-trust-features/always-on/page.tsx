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

/* SEO-locked: this URL is on the live sitemap and in lib/indexable.ts,
   so the canonical does not move. The title and description DO: the old
   pair sold "continuous Zero Trust on every request", which is the Trust
   Engine's job, not Always-On's. The retired /platform/always-on is being
   301'd into this URL, so this page inherits that page's approved meta
   (Content Master Vol1 s.11) and its tunnel-at-boot keyword territory. */
export const metadata: Metadata = {
  /* NO "| InstaSafe" HERE. app/layout.tsx sets title.template to
     "%s | InstaSafe", so the brand is appended for us — writing it in
     the page title too renders "... | InstaSafe | InstaSafe", which is
     exactly the bug the content audit flagged on this page and on
     login-race. 38 chars, so the composed title lands at 51. */
  title: "Always-On Secure Access: Tunnel at Boot",
  description:
    "Tunnel established at boot via device certificate. No user action, no forgotten connections, no unprotected gap between boot and login. Windows, Linux, macOS.",
  alternates: { canonical: "/zero-trust-features/always-on" },
};

/* AlwaysOnPage owns the `.iz` wrapper and the theme toggle state (IzNav
   needs both), so this route stays a thin server component around it. */
export default function Page() {
  return <AlwaysOnPage />;
}
