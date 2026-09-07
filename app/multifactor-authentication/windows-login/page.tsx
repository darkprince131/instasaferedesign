import type { Metadata } from "next";

import { WindowsLoginPage } from "@/components/izpages/mfa/WindowsLoginPage";

/* .iz design system — order matters: system tokens, then base, then
   page-specific sheets. The laptop's linework tokens come from
   explodedlaptop.css (the drawing this page reuses); izminidesktop.css
   is here because the unlocked desktop plays inside the laptop's
   glass. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/iz-fx/explodedlaptop.css";
import "@/components/home2/izminidesktop.css";
import "@/components/izpages/mfa/windowslogin.css";

/* A NEW url, nested under the SEO-locked /multifactor-authentication
   it belongs to. Canonical points at itself: the demonstration is its
   own content, not a duplicate fragment of the parent. */
export const metadata: Metadata = {
  title: "The Windows login, with a second factor",
  description:
    "Open the laptop, sign in as Alen, and clear MFA at the Windows logon with any of six factors: SMS, email, TOTP, push, a hardware key or a fingerprint. An interactive demonstration; no account needed.",
  alternates: { canonical: "/multifactor-authentication/windows-login" },
};

/* WindowsLoginPage owns the `.iz` wrapper and the theme state (IzNav
   needs both), so this route stays a thin server component. */
export default function Page() {
  return <WindowsLoginPage />;
}
