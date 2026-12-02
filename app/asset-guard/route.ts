/* The destination of next.config's asset-guard rewrites: a navigation
   straight to an illustration file lands here instead. 403, no body
   worth reading. See the rewrite's comment for what this does and does
   not protect. */
/* REQUIRED BY THE STATIC EXPORT. `output: "export"` refuses to collect
   page data for a route handler that has not declared itself static:

     Error: export const dynamic = "force-static" not configured on
     route "/asset-guard" with "output: export"
     Failed to collect page data for /asset-guard

   The response below is a constant, so force-static costs nothing. Note
   that the guard is INERT in the export regardless: next.config's
   rewrites do not survive a static export, so nothing is routed here
   and the 403 is never served from the Netlify build. It still works on
   the pm2 server build, which is where the rewrites live. */
export const dynamic = "force-static";

export function GET() {
  return new Response("Not available as a page.", {
    status: 403,
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
}
