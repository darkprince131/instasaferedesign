import type { Metadata } from "next";

import { ExposureDemo } from "./ExposureDemo";

import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/iz-backdrops.css";
import "@/components/izpages/exposure/exposure.css";

/* DEV ONLY. Noindex — review surface for the Exposure Check result UI,
   the way /dev/outcomes serves the outcomes artifacts. The demo itself is
   a client component (scenario switcher), so the noindex lives here. */
export const metadata: Metadata = {
  title: "Exposure Check result — dev",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ExposureDemo />;
}
