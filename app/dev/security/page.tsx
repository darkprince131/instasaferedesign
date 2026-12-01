import type { Metadata } from "next";
import { SecurityDemo } from "./SecurityDemo";

/* Same split as the other /dev pages: metadata is server-side, the demo
   is a sibling client module because it owns the theme toggle. Noindex,
   like every /dev route — this one doubly so, because it carries the
   unanswered [bracketed] compliance inputs on purpose. */
export const metadata: Metadata = {
  title: "Trust Center, expanded — dev",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <SecurityDemo />;
}
