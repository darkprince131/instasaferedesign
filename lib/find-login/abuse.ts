import "server-only";

/* ============================================================
   ANTI-ENUMERATION for the login lookup.

   THE ATTACK THIS EXISTS FOR. The lookup takes a domain and says
   whether that organisation is an InstaSafe customer, which product it
   runs and at which hostname. Fed a list of Indian bank, utility and
   government domains, it would hand over a customer list and a target
   list in one pass. Nothing about the answer is wrong; the volume is.

   WHY IT CANNOT BE SOLVED HERE. The lookup key is a public email
   domain, so there is no way at this layer to tell an employee of a
   customer from anyone else who knows the customer's domain. Only
   per-user data from every tenant closes that, and it does not exist
   yet (see docs/find-my-login.md). Everything below raises the cost of
   bulk enumeration; none of it stops one targeted question.

   FOUR CONTROLS, in increasing order of how much they actually matter:

     1. Tiered rate limits. A real visitor runs one lookup, two if they
        mistype. The budgets are an order of magnitude above that.

     2. A probe lockout. This is the one that bites. A genuine visitor
        either matches or stops; a scanner produces a long run of
        misses. After MISS_STREAK consecutive unmatched domains the IP
        is quarantined and every later answer is "no match" — so the
        scanner can no longer tell a customer from noise, which is the
        entire value of the exercise to them. The cost to a real person
        who happened to miss five times is nothing: "ask your IT
        helpdesk" is already the right answer for them, and it is what
        they were being shown anyway.

     3. A global hourly breaker, for the same attack spread over a
        botnet, where per-IP counters never trip.

     4. An origin gate. Browsers set Sec-Fetch-Site themselves and page
        JavaScript cannot forge it, so this refuses the lookup to
        anything that is not this site's own page. A determined attacker
        sets the header by hand or drives a headless browser; a casual
        script does neither.

   ALL STATE IS IN THIS PROCESS. One pm2 process behind Caddy, same
   assumption as lib/lead/spam.ts, and it resets on deploy. If the app
   is ever scaled to a cluster, every budget below multiplies by the
   worker count and this needs a shared store.
   ============================================================ */

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/* Per IP. A genuine visitor needs one. */
const PER_MINUTE = 5;
const PER_HOUR = 20;
const PER_DAY = 40;

/* Consecutive unmatched domains before an IP is quarantined, and for
   how long. Four is above anything an honest visitor does and far below
   what a list-walk needs to be worth running.

   IT MUST STAY BELOW PER_MINUTE. If the streak needed more probes than
   the minute budget allows, the rate limiter would always trip first
   and this control — the only one that hides WHICH domains matched —
   would never fire inside a burst. */
const MISS_STREAK = 4;
const QUARANTINE_MS = 6 * HOUR;

/* Every IP together, for the botnet case. Sized well above a normal
   day: the whole site does not see this many login lookups in an hour,
   so tripping it means something is wrong. */
const GLOBAL_PER_HOUR = 600;

interface Caller {
  /** Lookup timestamps, newest last, trimmed to the day window. */
  hits: number[];
  /** Consecutive no-match answers. Reset by any match. */
  misses: number;
  /** Epoch ms until which this caller is quarantined, or 0. */
  until: number;
}

const callers = new Map<string, Caller>();
let globalHits: number[] = [];

function caller(ip: string): Caller {
  let c = callers.get(ip);
  if (!c) {
    c = { hits: [], misses: 0, until: 0 };
    callers.set(ip, c);
  }
  return c;
}

/** Drop one expired bucket per call so a long-lived process cannot grow
    a bucket per IP forever. */
function sweep(now: number) {
  if (callers.size <= 5000) return;
  for (const [key, c] of callers) {
    const stale = c.until < now && (c.hits.length === 0 || now - c.hits[c.hits.length - 1] >= DAY);
    if (stale) callers.delete(key);
    if (callers.size <= 4000) break;
  }
}

export type Verdict = "ok" | "rate_limited" | "quarantined";

/**
 * Count this lookup and decide whether to answer it honestly.
 *
 * `quarantined` means answer `no_match` — NOT an error. The caller must
 * not expose the difference, because a distinct "you are blocked"
 * response tells a scanner exactly where the useful answers resume.
 */
export function screenLookup(ip: string): Verdict {
  const now = Date.now();
  const c = caller(ip);

  c.hits = c.hits.filter((t) => now - t < DAY);
  c.hits.push(now);
  globalHits = globalHits.filter((t) => now - t < HOUR);
  globalHits.push(now);
  sweep(now);

  if (c.until > now) return "quarantined";
  if (globalHits.length > GLOBAL_PER_HOUR) return "quarantined";

  const lastMinute = c.hits.filter((t) => now - t < MINUTE).length;
  const lastHour = c.hits.filter((t) => now - t < HOUR).length;
  if (lastMinute > PER_MINUTE || lastHour > PER_HOUR || c.hits.length > PER_DAY) {
    return "rate_limited";
  }

  return "ok";
}

/**
 * Feed the outcome back, so the miss streak can be counted. Call once
 * per answered lookup.
 */
export function recordOutcome(ip: string, matched: boolean): void {
  const c = caller(ip);
  if (matched) {
    c.misses = 0;
    return;
  }
  c.misses += 1;
  if (c.misses >= MISS_STREAK) {
    c.until = Date.now() + QUARANTINE_MS;
    c.misses = 0;
  }
}

/* ------------------------------------------------------------
   THE ORIGIN GATE

   `Sec-Fetch-Site` is set by the browser, not by the page, so a script
   running in a tab cannot lie about it and a fetch from another site
   arrives as "cross-site". Every browser this site supports sends it.

   When it is missing the request did not come from a modern browser at
   all, so we fall back to Origin, and then to Referer, and require the
   host to be ours. A hand-written client can set those, which is the
   point at which this control stops working and control 2 takes over.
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
