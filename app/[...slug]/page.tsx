import { ScaffoldPage } from "@/components/scaffold/ScaffoldPage";

/* .iz design system — order matters: tokens, base, grid, then the
   page-specific sheets. Every SEO route that has no bespoke build yet
   renders through here, so this is where most of the site gets its
   theme. */
import "@/components/home2/iz-system.css";
import "@/components/home2/home2.css";
import "@/components/home2/izgrid.css";
import "@/components/home2/izfootergrid.css";
import "@/components/scaffold/scaffold.css";

/* The eleven industry pages render bespoke bodies through this same
   catch-all (components/izpages/industries/IndustryPage.tsx), so their
   section sheets load here too. Order still matters: tokens and base
   are above, component sheets below, page sheet last.

   iznewblocks carries three of them at once — izrr- (related rail),
   izst- (spec table) and izq- (testimonial) — which is why one import
   covers what looks like three components. */
import "@/components/home2/izproofgrid.css";
import "@/components/home2/ratingbar.css";
import "@/components/home2/izpanel.css";
import "@/components/home2/izpagekit.css";
import "@/components/home2/iznewblocks.css";
import "@/components/home2/chatfaq.css";
import "@/components/izpages/pro/outcomes.css";
import "@/components/izpages/pro/blocks.css";
import "@/components/izoutcomes/illustrations.css";
import "@/components/izpages/industries/industries.css";
/* the fourteen bespoke /solutions/* bodies render through this same
   catch-all (components/izpages/solutions/SolutionPage.tsx), so their
   section sheet loads here too — `.izso-*` plus the three components
   that only exist on those pages. */
import "@/components/izpages/solutions/solutions.css";
/* the four blocks the GitHub pair adds on top of that vocabulary — the
   two deployment tracks, the wide self-scrolling tables, the threat
   ledger and the destinations panel. Scoped `.izgh-*`, so it reaches
   nothing else rendered by this catch-all. */
import "@/components/izpages/solutions/github/github.css";
/* `.izct-*`, `.izeg-*`, `.izvt-*`, `.izva-*`, `.izvs-*`, `.izdw-*` —
   the blocks for the GitLab + GitHub page. */
/* The /about-us globe is reused inside the GitLab + GitHub page, and
   it reads its palette off `--ab-globe-*` — flat hex, because a
   THREE.Color cannot parse an rgba() token. Those live here. */
import "@/components/izpages/about/about.css";
import "@/components/izpages/solutions/gitcode/gitcode.css";
/* the seven customer stories and their hub render through the same
   catch-all (components/izpages/casestudies/CaseStudyPage.tsx). It
   sits below solutions.css because the story pages reuse `.izso-sec`,
   the head grammar and the docs cards wholesale — this sheet only
   adds the hero band, the profile card and the hub. */
import "@/components/izpages/casestudies/casestudies.css";
/* the photographed use-case scenes on /solutions/secure-remote-access */
import "@/components/usecases/usecases.css";
import "@/components/usecases/usecases-a.css";
import "@/components/usecases/usecases-b.css";
import "@/components/usecases/usecases-c.css";
import { OG_CARD } from "@/lib/og-cards";
import { allSlugs, pageBySlug } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return allSlugs();
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pageBySlug(slug);
  if (!page) return {};

  /* THE SOCIAL CARD, FOR THE ROUTES THAT CANNOT HAVE A FILE.
     Next's opengraph-image convention is per-segment, and none of these
     pages has a segment on disk — they are all rendered by this one
     catch-all. A file dropped beside this page.tsx would be claimed by
     every route it renders, so instead lib/scripts/gen-og-pages.mjs bakes
     the card into /public/og/pages and lists it in lib/og-cards.ts, and
     it is named here.

     ONLY the folderless routes are in that map, so this cannot fight the
     convention: a route with its own app/<route>/ folder is served by
     that folder (a static segment beats a dynamic one), gets its image
     from the file sitting next to it, and never reaches this function.
     Routes with no card at all fall through to the site-wide openGraph
     block in app/layout.tsx and the root app/opengraph-image.png.

     The URLs are root-relative on purpose — layout.tsx sets metadataBase
     to the apex, which is what turns them into the absolute URLs the
     scrapers require. */
  const card = OG_CARD[page.path];

  return {
    title: page.title,
    description: page.desc,
    alternates: { canonical: page.path },
    ...(card && {
      openGraph: {
        images: [{ url: card.image, width: 1200, height: 630, alt: card.alt }],
      },
      twitter: { card: "summary_large_image" as const, images: [card.image] },
    }),
  };
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const page = pageBySlug(slug);
  if (!page) notFound();
  return <ScaffoldPage page={page} />;
}
