import type { Metadata } from "next";

import { ExposurePage } from "@/components/izpages/exposure/ExposurePage";

/* The whole dependency list: the tokens, the slice of home2.css that
   defines .iz-btn and .iz-ey, the structural grid and backdrops, and this
   page's own sheet. Same shape as /conditional-access, and for the same reason — this
   page is meant to be copyable to a new research path in two days when
   the next edge CVE lands. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
/* The structural grid and the backdrops, so the page's lattice and its
   one bloom come from the site's system rather than from a second copy
   of it in this page's own sheet. */
import "@/components/home2/izgrid.css";
import "@/components/home2/iz-backdrops.css";
import "@/components/izpages/exposure/exposure.css";

/* ============================================================
   /research/exposure-check/

   NOT AN ATTACK-SURFACE-MANAGEMENT PRODUCT, and it must never be
   described as one: InstaSafe does not sell ASM. The tool does not demo
   the product. It demos the problem the product deletes.

   WHAT TO EXPECT FROM IT COMMERCIALLY. Not a traffic spike — this is
   evergreen, not a news event. The return is in sales usage on calls and
   in the ABM loop, where a domain that checked itself and came back with
   four surfaces InstaSafe would remove is a self-qualified account
   arriving with its own exposure data.

   STILL BEHIND THE GATE. The path is deliberately absent from
   lib/indexable.ts (SHIPPED), so it is reachable at its URL and carries
   a canonical, but is not submitted in the sitemap and is not in the nav
   or footer. Promote it by adding "/research/exposure-check" to SHIPPED
   the day the result has been reviewed against three real domains — see
   the acceptance list in docs/exposure-check.md.
   ============================================================ */

export const metadata: Metadata = {
  title: {
    absolute: "Free VPN & Remote Access Exposure Check | InstaSafe",
  },
  description:
    "See what of your organisation is reachable from the public internet — VPN portals, webmail, admin consoles, remote desktop. One passive check, no signup, nothing exploited.",
  /* THE CLEAN URL, ALWAYS. Every result link carries ?domain=, and every
     one of those has to concede its identity to this page or the site
     grows a thin duplicate per domain anybody ever typed in. The
     canonical is set here, on the page, so it is the same whether the
     visitor arrived at the clean URL or at a shared result. */
  alternates: { canonical: "/research/exposure-check/" },
  openGraph: {
    title: "What of yours is on the public internet?",
    description:
      "Find every remote-access surface your organisation publishes to the open internet. Passive check, no signup.",
    url: "/research/exposure-check/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "What of yours is on the public internet?",
    description:
      "Find every remote-access surface your organisation publishes to the open internet. Passive check, no signup.",
  },
};

export default function Page() {
  return <ExposurePage />;
}
