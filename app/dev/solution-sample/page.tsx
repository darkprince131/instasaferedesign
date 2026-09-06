import type { Metadata } from "next";
import { SolutionSampleDemo } from "./SolutionSampleDemo";

/* Same split as the other /dev pages: metadata is server-side, the demo
   is a sibling client module because it owns the theme toggle. Noindex,
   like every /dev route — this is a fixture, not a page. */
export const metadata: Metadata = {
  title: "Solution renderer sample — dev",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <SolutionSampleDemo />;
}
