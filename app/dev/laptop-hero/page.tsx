import type { Metadata } from "next";
import { LaptopHeroDemo } from "./LaptopHeroDemo";

/* DEV ONLY. Noindex — internal review surface for the scroll-driven
   front-elevation laptop hero, the way /dev/laptop serves the exploded
   figure. */
export const metadata: Metadata = {
  title: "Laptop hero — dev",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LaptopHeroDemo />;
}
