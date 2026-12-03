import { NextResponse, type NextRequest } from "next/server";

import { allowCheck, LIMITS, sameOrigin } from "@/lib/exposure-check/abuse";
import { normaliseDomain, runCheck } from "@/lib/exposure-check/engine";
import { recordLead } from "@/lib/exposure-check/record";

/* ============================================================
   /api/exposure-check — one domain in, one bucketed result out.

   A THIN WRAPPER ON PURPOSE. Everything that decides anything lives in
   lib/exposure-check/, so the engine can be run and tested from plain
   node (`npm test`, and lib/scripts/exposure-probe.mjs against real
   domains). This file does four things: screen the caller, normalise the
   domain, run the check, keep four fields.

   NODE RUNTIME, NOT EDGE. The engine probes on node:https because a
   large share of the appliances this tool exists to find present
   self-signed certificates, and because the rate limiter holds its state
   in this process. Both of those need Node. Production is a server build
   under pm2 behind Caddy, so there is no edge to deploy to anyway.

   WHAT THIS ROUTE SENDS OUTWARD. Up to sixty DNS-over-HTTPS queries, one
   crt.sh query, and up to forty unauthenticated GETs to the root path of
   hosts belonging to whoever's domain was typed in — from this box's
   address. That is the whole reason the budget in lib/exposure-check/
   abuse.ts is as small as it is. Read the operating envelope at the top
   of the engine before changing anything here.
   ============================================================ */

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
/* Forty outbound GETs at a 4s timeout each, run in parallel, plus DNS and
   crt.sh. Ten seconds is the shape of a slow one; the engine's own
   timeouts bound it well inside this. */
export const maxDuration = 30;

const NO_STORE = { "cache-control": "no-store" } as const;

/**
 * The client's IP, read as the LAST entry of X-Forwarded-For.
 *
 * SAME REASONING AS app/api/find-login/route.ts, and the same trap.
 * Caddy's `reverse_proxy` APPENDS the peer address to whatever
 * X-Forwarded-For arrived, and deploy/Caddyfile sets no `trusted_proxies`
 * — so a caller who sends `X-Forwarded-For: 1.2.3.4` arrives as
 * "1.2.3.4, <their real IP>". Keying the budget on the FIRST entry would
 * hand every caller a fresh allowance per request by changing one header,
 * which on an endpoint that makes forty outbound requests is not a
 * counting bug, it is an open relay for reconnaissance.
 *
 * This holds only while Caddy is the ONLY proxy in front of the app.
 */
function clientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const hops = xff.split(",").map((h) => h.trim()).filter(Boolean);
    if (hops.length > 0) return hops[hops.length - 1]!;
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(req: NextRequest) {
  /* The origin gate first, before a single packet leaves on behalf of
     this caller. Browsers set Sec-Fetch-Site themselves and page scripts
     cannot forge it, so this refuses the check to anything that is not
     this site's own page. To run it by hand against your own domain:

       curl -s https://instasafe.com/api/exposure-check \
         -H 'content-type: application/json' \
         -H 'sec-fetch-site: same-origin' \
         -d '{"domain":"instasafe.com"}'
  */
  if (!sameOrigin(req.headers, req.headers.get("host"))) {
    return NextResponse.json(
      { error: "forbidden", message: "Run the check from the page." },
      { status: 403, headers: NO_STORE },
    );
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json(
      { error: "bad_request", message: "Enter a domain." },
      { status: 400, headers: NO_STORE },
    );
  }

  const d = normaliseDomain((payload as { domain?: unknown } | null)?.domain);
  if (!d.ok) {
    return NextResponse.json(
      { error: "invalid_domain", message: d.reason },
      { status: 400, headers: NO_STORE },
    );
  }

  const allowance = allowCheck(clientIp(req));
  if (!allowance.ok) {
    /* Said plainly: the answer this endpoint gives is about the caller's
       own domain, so a distinguishable 429 leaks nothing, and a visitor
       who has hit the limit deserves to know why. */
    return NextResponse.json(
      {
        error: "rate_limited",
        message:
          allowance.window === "global"
            ? "The checker is busy right now. Try again shortly, or talk to us about mapping your whole estate."
            : `The limit is ${LIMITS.PER_HOUR} checks an hour. Talk to us about mapping your whole estate.`,
      },
      { status: 429, headers: NO_STORE },
    );
  }

  const started = Date.now();
  try {
    const result = await runCheck(d.value);
    result.elapsedMs = Date.now() - started;

    /* Four fields, and the page says which four. See record.ts. */
    await recordLead(result);

    return NextResponse.json(result, { headers: NO_STORE });
  } catch (e) {
    /* The caller gets a flat sentence, not the exception: the message
       could name an internal host or a target's response, and neither
       belongs in a public response body. */
    console.error(
      "[exposure-check] check failed:",
      e instanceof Error ? e.message : e,
    );
    return NextResponse.json(
      {
        error: "check_failed",
        message: "That check could not be completed. Try again in a moment.",
      },
      { status: 500, headers: NO_STORE },
    );
  }
}

/* Everything else is refused explicitly. Without this a GET falls through
   to Next's own 405 with an Allow header that advertises the route — and
   worse, a GET with a query string is the shape a crawler or a link
   preview follows, and a crawler must never be able to start forty
   outbound requests by following a link. */
export async function GET() {
  return new NextResponse(null, {
    status: 405,
    headers: { ...NO_STORE, allow: "POST" },
  });
}
export const HEAD = GET;
export const PUT = GET;
export const PATCH = GET;
export const DELETE = GET;
