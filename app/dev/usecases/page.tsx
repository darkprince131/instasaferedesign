import type { Metadata } from "next";
import { UsecasesDemo } from "./UsecasesDemo";

/* Same split as the other /dev pages: metadata is server-side, the demo
   is a sibling client module because it owns the theme toggle. */
export const metadata: Metadata = {
  title: "Use-case scenes — dev",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <UsecasesDemo />;
}
