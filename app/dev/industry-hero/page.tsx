import type { Metadata } from "next";
import { Suspense } from "react";
import { IndustryHeroLab } from "./IndustryHeroLab";

/* /dev/industry-hero?v=ember|mono|sheet&plate=nbfc&theme=dark|paper
   Renders one industry hero inside the real `.iz` shell (overlay nav
   included) so the variants can be compared and screenshotted without
   touching the live pages. Search params need a Suspense boundary. */
export const metadata: Metadata = {
  title: "Industry hero lab — dev",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <IndustryHeroLab />
    </Suspense>
  );
}
