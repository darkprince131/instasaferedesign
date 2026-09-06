import type { Metadata } from "next";
import { LineArtDemo } from "./LineArtDemo";

/* The line-art plate catalogue — every baked plate in both themes, at
   the two widths the site actually shows them (outcomes visual and
   answer-strip slot). Client body, metadata here; same split as
   /dev/outcomes. */
export const metadata: Metadata = {
  title: "Line-art plates — dev",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LineArtDemo />;
}
