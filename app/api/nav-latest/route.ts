import { getBlogIndex } from "@/lib/ghost";

/* The three most recent posts, for the Resources mega-menu (IzNav's
   LatestPosts). Same source as /blog and the same freshness: getBlogIndex
   fetches Ghost with revalidate: 3600, and a GET handler that uses no
   dynamic API inherits that as its own revalidation — so this is a static
   route that refreshes hourly, exactly like the blog index page, and it
   prerenders in the static preview build like the page does. Only what
   the menu renders leaves here: title, url, date. */
export async function GET() {
  try {
    const { posts } = await getBlogIndex();
    return Response.json(
      posts.slice(0, 3).map((p) => ({ title: p.title, url: p.url, publishedAt: p.publishedAt })),
      { headers: { "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
    );
  } catch {
    return Response.json([], { headers: { "cache-control": "no-store" } });
  }
}
