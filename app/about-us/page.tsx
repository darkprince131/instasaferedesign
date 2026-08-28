import { AboutPage } from "@/components/izpages/about/AboutPage";

import type { Metadata } from "next";

/* .iz design system — order matters: system tokens, then base, then
   grid, then the shared page furniture, then this page's own sheet. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izlogomarquee.css";
import "@/components/home2/izpagekit.css";
import "@/components/home2/izfootergrid.css";
import "@/components/izpages/about/about.css";

/* /about-us is a LIVE, INDEXED URL. This static segment takes it over
   from the [...slug] catch-all; the matching PageDef was deleted from
   lib/site.ts in the same change, because leaving it there would put
   the path into the catch-all's generateStaticParams as well and the
   two routes would collide on export. Same arrangement as /blog,
   /awards, /resource-center and /instasafe-newsroom.

   Title is 39 characters — the live one ("About InstaSafe — Simplifying
   Cybersecurity Since 2012") ran to 55 and spent most of them on a
   tagline. */
export const metadata: Metadata = {
  title: "About InstaSafe: Zero Trust since 2012",
  description:
    "InstaSafe has built Zero Trust access from Bengaluru since 2012 — before the category had a name. The premise, the people, the recognition, and where we are.",
  alternates: { canonical: "/about-us" },
};

/* AboutPage owns the `.iz` wrapper and the theme toggle state (IzNav
   needs both), so this route stays a thin server component around it. */
export default function Page() {
  return <AboutPage />;
}
