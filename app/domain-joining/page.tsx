import { DomainJoinPage } from "@/components/izpages/domainjoin/DomainJoinPage";

import type { Metadata } from "next";

/* .iz design system — order matters: system tokens, then base, then
   grid, then the shared page furniture, then this page's own sheet.

   splitplane.css is imported HERE and on no other route: IzSplitPlane
   was built for the platform outcomes section and never wired up, and
   its sheet has been sitting unimported since. Note that
   izscoreprocess.css claims the same `.izsp` class for a different
   component — do not add it to this list. */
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
import "@/components/izpages/pro/splitplane.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/domainjoin/domainjoin.css";

/* /domain-joining is a LIVE, INDEXED URL and the SEO-locked half of a
   duplicate pair. This static segment takes it over from the [...slug]
   catch-all; the matching PageDef was deleted from lib/site.ts in the
   same change, because leaving it there would put the path into the
   catch-all's generateStaticParams as well and the two routes would
   collide on export. It is added to app/sitemap.ts's BESPOKE array in
   the same change, or the promotion silently withdraws the URL from the
   sitemap — the trap /about-us hit.

   The other half of the pair, /platform/domain-joining, was also live
   and also self-canonical. It is now a 301 into this path
   (lib/redirects.ts) and its registry entry is gone.

   Title is 41 characters, so the composed title lands at 54. */
export const metadata: Metadata = {
  title: "Remote domain joining, without a VPN",
  description:
    "Join remote Windows devices to your Active Directory domain over ZTNA. Group policy reaches the whole fleet, and the domain controller keeps no public listener.",
  alternates: { canonical: "/domain-joining" },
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
    title: "Remote Domain Joining",
    description:
      "Join remote Windows devices to Active Directory over ZTNA. Group policy reaches the whole fleet; the domain controller keeps no public listener.",
    url: "/domain-joining",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Remote Domain Joining",
    description:
      "Domain-join a laptop that has never been in the office, without opening the domain controller to the internet.",
  },
};

/* DomainJoinPage owns the `.iz` wrapper and the theme toggle state
   (IzNav needs both), so this route stays a thin server component. */
export default function Page() {
  return <DomainJoinPage />;
}
