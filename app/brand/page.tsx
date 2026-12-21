import { statSync } from "node:fs";
import { join } from "node:path";

import type { Metadata } from "next";

import { IzBrand } from "@/components/izpages/brand/IzBrand";

/* .iz design system — order matters: system tokens, then base, then
   grid, then the footer sheet. brand.css is imported by IzBrand itself,
   the way support.css is, so the component stays portable. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";

/* /brand is a NEW URL. It answers the request that used to arrive as a
   mail to marketing every few weeks — a partner, an event organiser, a
   journalist or a new joiner wanting the logo — and it answers it without
   anyone having to reply.

   Everything it serves is baked by lib/scripts/bake-brand-kit.mjs into
   public/brand and committed, so a static export carries the whole kit.

   Registered in lib/indexable.ts (SHIPPED) and in the BESPOKE list in
   app/sitemap.ts. */
export const metadata: Metadata = {
  title: "InstaSafe Brand Assets: Logo, Colours and Email Signature",
  description:
    "Download the InstaSafe logo as SVG and PNG, in colour, white and black, plus a logo sized for an email signature and the HTML to paste it in. Brand colours and usage rules included.",
  alternates: { canonical: "/brand" },
  openGraph: {
    title: "InstaSafe Brand Assets",
    description:
      "The InstaSafe logo in vector and raster, the email-signature cut, the two brand colours, and the rules that keep it looking like itself.",
    url: "/brand",
    type: "website",
  },
  twitter: {
    /* A page-level `twitter` object REPLACES layout.tsx's rather than
       merging into it, so the card type has to be restated. */
    card: "summary_large_image",
    title: "InstaSafe Brand Assets",
    description: "Logo files, brand colours and the email-signature snippet, ready to download.",
  },
};

/* Read at build time, not written down. A hardcoded size is wrong the
   first time anyone adds a file to the kit, and wrong silently. */
function zipKb(): number {
  try {
    return Math.round(statSync(join(process.cwd(), "public", "brand", "instasafe-brand-kit.zip")).size / 1024);
  } catch {
    return 0;
  }
}

export default function Page() {
  return <IzBrand zipKb={zipKb()} />;
}
