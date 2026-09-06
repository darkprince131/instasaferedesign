/* The destination of next.config's asset-guard rewrites: a navigation
   straight to an illustration file lands here instead. 403, no body
   worth reading. See the rewrite's comment for what this does and does
   not protect. */
export function GET() {
  return new Response("Not available as a page.", {
    status: 403,
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
}
