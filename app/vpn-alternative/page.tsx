import { VpnPage } from "@/components/izpages/vpn/VpnPage";
import type { Metadata } from "next";

/* .iz design system — order matters: system tokens, then base, then
   page-specific sheets. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/iznewblocks.css";
import "@/components/home2/izpagekit.css";
import "@/components/home2/izvpnztna.css";
import "@/components/home2/chatfaq.css";
import "@/components/home2/izlogomarquee.css";
import "@/components/izpages/pro/outcomes.css";
import "@/components/izoutcomes/illustrations.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/vpn/vpn.css";

/* SEO-locked: /vpn-alternative is an existing live URL and was served
   until now through the [...slug] catch-all from lib/site.ts. Title
   and description are byte-identical to that registry entry — the
   same convention /platform, /solutions and the ZTNA page document
   for their own migrations — so promoting it to a bespoke build costs
   the URL none of its equity. Only the rendering below is new. */
export const metadata: Metadata = {
  title: "VPN Alternative — Replace Your VPN with Zero Trust",
  description:
    "VPNs grant network-wide trust, expose ports and slow your team down. InstaSafe ZTNA replaces them with app-level zero trust — faster, invisible and fully audited.",
  alternates: { canonical: "/vpn-alternative" },
  /* THE SHARE CARD'S WORDS, NOT ONLY ITS PICTURE. app/layout.tsx states
     a site-wide `openGraph` block and Next merges a parent's metadata
     into any child that does not state its own, so without these fields
     the headline beside this page's link read "InstaSafe ZTNA — Zero
     Trust Access in One Console" and og:url pointed at the apex. The
     image itself now comes from the opengraph-image.png beside this
     file by Next's file convention; only the text and the URL have to
     be said here. `twitter` REPLACES the parent block rather than
     merging into it, which is why the card type is repeated. */
  openGraph: {
    title: "VPN Alternative",
    description:
      "VPNs grant network-wide trust, expose ports and slow your team down. ZTNA replaces them with access to one application at a time.",
    url: "/vpn-alternative",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VPN Alternative",
    description:
      "Replace the VPN with access to one application at a time, not to the network.",
  },
};

/* VpnPage owns the `.iz` wrapper and the theme toggle state (IzNav
   needs both), so this route stays a thin server component around it. */
export default function Page() {
  return <VpnPage />;
}
