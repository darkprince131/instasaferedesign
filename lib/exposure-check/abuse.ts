import "server-only";

/* ============================================================
   RATE LIMITING for the exposure check.

   WHY THIS IS STRICTER THAN THE REST OF THE SITE. Every other endpoint
   here does work inside this process. One exposure check sends up to
   sixty DNS-over-HTTPS queries, one crt.sh query and forty outbound GETs
   — to hosts we do not own, from the app box's address. The budget is
   therefore not about CPU. It is about

     1. NOT BECOMING A SCANNER. Left open, this endpoint is a free,
        attributable, unlogged port-80-and-443 reconnaissance service
        running from an InstaSafe IP. Whoever is scanned sees our
        address in their logs, not the caller's.

     2. KEEPING THE ADDRESS USABLE. Forty requests per check from one
        address will eventually draw rate limiting from targets, and the
        tool stops working for everyone. Monitor this as volume grows.

   THE BUDGET. A real visitor runs ONE check, two if they mistype.
   A pre-sales rep on a call runs three or four. Twelve an hour is the
   number written on the page, so it is the number enforced here; the
   minute and day windows sit around it to stop a burst and a slow
   all-day walk respectively.

   ALL STATE IS IN THIS PROCESS. One pm2 process behind Caddy, the same
   assumption as lib/find-login/abuse.ts and lib/lead/spam.ts, and it
   resets on deploy. Scale the app to a cluster and every budget below
   multiplies by the worker count — at which point this needs a shared
   store, and the honest fix is to say so here rather than to pretend
   the limit still holds.

   A SECOND LAYER BELONGS AT THE EDGE. deploy/Caddyfile should carry a
   rate limit on /api/exposure-check as well, so a burst is refused
   before it reaches Node at all. See docs/exposure-check.md.
   ============================================================ */

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/* Per IP. The hourly figure is the one the page states in writing. */
const PER_MINUTE = 4;
const PER_HOUR = 12;
const PER_DAY = 30;

/* Every caller together. The whole site will not legitimately run this
   many checks in an hour, so tripping it means something is wrong and
   refusing is the right answer. */
const GLOBAL_PER_HOUR = 300;

interface Caller {
  /** Check timestamps, newest last, trimmed to the day window. */
  hits: number[];
}

const callers = new Map<string, Caller>();
let globalHits: number[] = [];

/** Keep the map from growing a bucket per address forever. */
function sweep(now: number) {
  if (callers.size <= 2000) return;
  for (const [key, c] of callers) {
    if (c.hits.length === 0 || now - c.hits[c.hits.length - 1]! >= DAY) {
      callers.delete(key);
    }
    if (callers.size <= 1500) break;
  }
}

export interface Allowance {
  ok: boolean;
  /** Which window refused it — for the message, never for a header. */
  window?: "minute" | "hour" | "day" | "global";
}

/**
 * Count this check and decide whether to run it.
 *
 * Unlike the login lookup, a refusal here is told to the caller plainly:
 * there is nothing to hide. The answer this endpoint gives is about the
 * caller's own domain, so a distinguishable 429 leaks nothing, and a
 * visitor who hits the limit deserves to know why rather than to be
 * shown an empty result.
 */
export function allowCheck(ip: string): Allowance {
  const now = Date.now();

  let c = callers.get(ip);
  if (!c) {
    c = { hits: [] };
    callers.set(ip, c);
  }

  c.hits = c.hits.filter((t) => now - t < DAY);
  globalHits = globalHits.filter((t) => now - t < HOUR);
  sweep(now);

  if (globalHits.length >= GLOBAL_PER_HOUR) return { ok: false, window: "global" };

  const lastMinute = c.hits.filter((t) => now - t < MINUTE).length;
  const lastHour = c.hits.filter((t) => now - t < HOUR).length;
  if (lastMinute >= PER_MINUTE) return { ok: false, window: "minute" };
  if (lastHour >= PER_HOUR) return { ok: false, window: "hour" };
  if (c.hits.length >= PER_DAY) return { ok: false, window: "day" };

  /* Counted only once the check is actually going to run, so a refused
     request does not deepen its own hole. */
  c.hits.push(now);
  globalHits.push(now);
  return { ok: true };
}

export const LIMITS = { PER_MINUTE, PER_HOUR, PER_DAY, GLOBAL_PER_HOUR };

/* ------------------------------------------------------------
   THE ORIGIN GATE

   `Sec-Fetch-Site` is set by the browser itself and page JavaScript
   cannot forge it, so this refuses the check to anything that is not
   this site's own page. A determined caller sets the header by hand —
   which is the point at which the budget above is the only control
   left, and why the budget is low.

   Same shape as lib/find-login/abuse.ts; kept separate so the two can
   diverge without one quietly changing the other.
   ------------------------------------------------------------ */
function hostOf(value: string | null): string | null {
  if (!value) return null;
  try {
    return new URL(value).host.toLowerCase();
  } catch {
    return null;
  }
}

export function sameOrigin(headers: Headers, host: string | null): boolean {
  const self = host?.toLowerCase() ?? "";
  if (!self) return false;

  const site = headers.get("sec-fetch-site");
  if (site) return site === "same-origin";

  const origin = hostOf(headers.get("origin"));
  if (origin) return origin === self;

  const referer = hostOf(headers.get("referer"));
  if (referer) return referer === self;

  return false;
}
