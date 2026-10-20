import { NextRequest, NextResponse } from "next/server";

import { recordOutcome, sameOrigin, screenLookup } from "@/lib/find-login/abuse";
import { isFreeMail } from "@/lib/find-login/portals";
import { lookupDomain } from "@/lib/find-login/tenants";

/* ============================================================
   /api/find-login — one domain in, one outcome out.

   WHY THIS IS A SERVER ROUTE AND NOT A BUNDLED JSON FILE. The lookup
   table is a list of which banks, utilities and government bodies run
   InstaSafe and at which hostname (see lib/find-login/tenants.ts). In
   the client bundle it is one request away from being downloaded whole.
   Here it is reachable only one domain at a time, under the controls in
   lib/find-login/abuse.ts.

   WHAT NEVER ARRIVES. The page sends the DOMAIN, never the address: the
   local part is dropped in the browser before the fetch, and this route
   refuses anything containing "@". So "the full email ID does not
   appear in any log" (PRD 10) is a property of the wire format rather
   than of a log filter someone has to remember to keep. Nothing here
   logs the domain either.

   WHAT THIS ROUTE IS NOT. It is not an access control. Everything it
   returns is returned to anyone who asks about one domain, because
   there is no way at this layer to tell a customer's employee from
   anyone else who knows the customer's email domain. The controls
   below make BULK collection expensive; the single targeted question
   is answered by design. The fix for that is per-user data from every
   tenant, which does not exist yet.
   ============================================================ */

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * The client's IP, read as the LAST entry of X-Forwarded-For.
 *
 * THIS DIFFERS FROM app/api/lead/route.ts, WHICH TAKES THE FIRST, and
 * the difference is deliberate. Caddy's `reverse_proxy` APPENDS the
 * peer address to whatever X-Forwarded-For arrived, and deploy/Caddyfile
 * sets no `trusted_proxies` and does not overwrite the header. So a
 * caller who sends `X-Forwarded-For: 1.2.3.4` reaches this app as
 * "1.2.3.4, <their real IP>": the FIRST entry is attacker-controlled,
 * and keying a rate limit on it means a scanner gets a fresh budget on
 * every request by changing one header. The last entry is the one Caddy
 * itself wrote, and it is still correct if Caddy is later configured to
 * overwrite rather than append.
 *
 * This holds only while Caddy is the ONLY proxy in front of the app. Put
 * a CDN ahead of it and the last entry becomes Caddy's own address, at
 * which point every caller shares one bucket and the budgets in
 * abuse.ts collapse — set `trusted_proxies` and revisit this then.
 */
function clientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const hops = xff.split(",").map((h) => h.trim()).filter(Boolean);
    if (hops.length > 0) return hops[hops.length - 1]!;
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

const DOMAIN_RE = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/;

/* One shape for every refusal that must not be distinguishable from an
   honest miss. A quarantined scanner and an unmapped domain get byte
   for byte the same body; telling them apart is exactly what the
   scanner needs and cannot have. */
const MISS = { kind: "no_match" } as const;
const NO_STORE = { "cache-control": "no-store" } as const;

export async function POST(req: NextRequest) {
  /* The origin gate first, so a cross-site or scripted caller never
     reaches the table at all. 403 rather than a silent miss: this one
     IS safe to distinguish, because it fires before any domain is
     looked at and so leaks nothing about the data. */
  if (!sameOrigin(req.headers, req.headers.get("host"))) {
    return NextResponse.json({ kind: "forbidden" }, { status: 403, headers: NO_STORE });
  }

  let domain = "";
  try {
    const body = (await req.json()) as { domain?: unknown };
    if (typeof body.domain === "string") domain = body.domain.trim().toLowerCase();
  } catch {
    // An unparseable body is a bad request, handled by the check below.
  }

  /* An address instead of a domain is a client that skipped domainOf().
     Refused rather than split here, so the contract stays "no addresses
     cross the wire" and a future caller cannot weaken it by accident. */
  if (domain.length > 253 || domain.includes("@") || !DOMAIN_RE.test(domain)) {
    return NextResponse.json(MISS, { status: 400, headers: NO_STORE });
  }

  const ip = clientIp(req);
  const verdict = screenLookup(ip);

  /* Quarantined callers are answered, not refused: the same "no match"
     an unmapped domain gets. See abuse.ts for why the lie is the
     control. */
  if (verdict === "quarantined") {
    return NextResponse.json(MISS, { headers: NO_STORE });
  }
  if (verdict === "rate_limited") {
    return NextResponse.json({ kind: "rate_limited" }, { status: 429, headers: NO_STORE });
  }

  /* The browser screens free mail before it ever fetches; this is the
     same rule applied where a hand-made request also meets it. It does
     NOT count as a miss — a personal address is a mistake, not a probe. */
  if (isFreeMail(domain)) {
    return NextResponse.json(MISS, { headers: NO_STORE });
  }

  const outcome = lookupDomain(domain);
  recordOutcome(ip, outcome.kind !== "no_match");

  return NextResponse.json(outcome, { headers: NO_STORE });
}

/* Everything else is refused explicitly. Without this, a GET falls
   through to Next's own 405 with an Allow header that advertises the
   route; worse, a GET with a query string is the shape a crawler or a
   link preview would follow, and lookups must never be reachable that
   way. */
export async function GET() {
  return new NextResponse(null, { status: 405, headers: { ...NO_STORE, allow: "POST" } });
}
export const HEAD = GET;
export const PUT = GET;
export const PATCH = GET;
export const DELETE = GET;
