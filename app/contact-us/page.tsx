import type { Metadata } from "next";
import { IzBookDemo } from "@/components/izdemo/IzBookDemo";

import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/izdemo/bookdemo.css";
import "@/components/home2/izfootergrid.css";

/* /contact-us is a LIVE, INDEXED URL. It renders the demo page's shell
   in its `contact` variant — same room, same form, the aside carrying
   the channels (sales, marketing, support, careers) and the three
   offices instead of the demo's three steps. The lib/site.ts registry
   entry was removed with this route, the way /about-us and /book-a-demo
   were, so the catch-all cannot collide with it on export. */
export const metadata: Metadata = {
  title: "Contact InstaSafe: Sales, Support, Marketing",
  description:
    "Reach the InstaSafe team: sales@instasafe.com for a walkthrough or a quote, marketing@instasafe.com for media and events, support for existing customers, and our offices in Bengaluru, Bhubaneswar, Walnut CA and Urbar.",
  alternates: { canonical: "/contact-us" },
};

export default function Page() {
  return <IzBookDemo variant="contact" />;
}
