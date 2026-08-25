import { IamPage } from "@/components/izpages/iam/IamPage";

import type { Metadata } from "next";

/* .iz design system — order matters: system tokens, then base, then
   page-specific sheets. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/iz-backdrops.css";
import "@/components/home2/consolerow.css";
import "@/components/home2/izconsole.css";
import "@/components/home2/izintegrationgrid.css";
import "@/components/izpages/mfa/mfaapplies.css";
import "@/components/home2/liveactivity.css";
import "@/components/home2/chatfaq.css";
import "@/components/home2/ratingbar.css";
import "@/components/home2/izpanel.css";
import "@/components/home2/iznewblocks.css";
import "@/components/home2/izpagekit.css";
import "@/components/home2/izlogomarquee.css";
import "@/components/home2/filterstream.css";
import "@/components/izpages/pro/blocks.css";
import "@/components/izpages/pro/sections.css";
import "@/components/izpages/pro/tabswitch.css";
import "@/components/izpages/pro/outcomes.css";
import "@/components/izoutcomes/illustrations.css";
import "@/components/izanswer/answers.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/iam/iam.css";

/* Metadata is unchanged from the v3 build this replaced — the URL and
   its description are already linked from the nav, the footer and
   every sibling platform page. */
export const metadata: Metadata = {
  title: "Identity & Access Management (IAM) — InstaSafe ZTNA",
  description:
    "InstaSafe's Identity Cloud: 8 authentication profiles, 6 MFA methods, directory sync, SSO, risk-based access — and InstaSafe as your own IdP. Watch identity verified continuously, in real time.",
  alternates: { canonical: "/platform/iam" },
};

/* IamPage owns the `.iz` wrapper and the theme toggle state (IzNav needs
   both), so this route stays a thin server component around it. */
export default function Page() {
  return <IamPage />;
}
