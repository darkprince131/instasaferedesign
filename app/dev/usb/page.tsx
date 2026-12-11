import type { Metadata } from "next";
import { UsbDemo } from "./UsbDemo";

/* DEV ONLY. Noindex — the review surface for <ExplodedUsb />, the way
   /dev/laptop serves the scrubbed laptop. Both themes, both widths,
   and the annotated variant beside the bare one. */
export const metadata: Metadata = {
  title: "Exploded USB — dev",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <UsbDemo />;
}
