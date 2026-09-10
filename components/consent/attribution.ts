/* ============================================================
   attribution.ts — first-touch / last-touch marketing attribution.

   The demo form sends this trail to Zoho CRM, so an SDR opening a lead
   can see the blog post that started the journey and the campaign that
   finished it, not just "Website / Inbound Marketing".

   ---------------------------------------------------------------
   TWO STORAGE MODES, AND WHY.

   The imported plan (phase2-funnel-analytics-guide.md) writes four
   first-party cookies with a two-year life on every page, for every
   visitor. On this site that is not available: everything but
   strictly-necessary is opt-in (components/consent/consent-config.ts),
   and a two-year identifier that ends up attached to a named person in
   the CRM is squarely the `marketing` category.

   So the module runs in one of two modes and getData() returns the same
   shape either way:

     marketing GRANTED  -> cookies on .instasafe.com, ~2 years. Full
                           cross-session attribution: the visitor who
                           read a blog post in March and books in June
                           still carries the March landing page.

     marketing DENIED   -> nothing is written anywhere. First touch is
                           held in module memory, which survives
                           client-side navigation but dies on reload or
                           tab close. A visitor who lands from a UTM
                           link and books in the same visit is still
                           attributed correctly; one who comes back next
                           week is not, and that is the cost of the
                           choice they made.

   Withdrawal deletes the cookies, matching how GatedScripts unmounts a
   hard-gated tag rather than merely muting it.

   ---------------------------------------------------------------
   COOKIE NAMES ARE AN INTERFACE. `is_attr_first` / `is_attr_last` /
   `is_attr_gclid` / `is_attr_pages` and the short keys inside them are
   read by the GTM container's JS variables (JS - First UTM Source etc.)
   and by the paused Custom HTML fallback tag. Renaming a key here
   silently blanks a GA4 event parameter. Rename in both or neither.
   ============================================================ */

const TWO_YEARS = 63072000; // seconds
const NINETY_DAYS = 7776000; // Google Ads click window

type FirstTouch = { us: string; um: string; uc: string; lp: string; rf: string; ts: number };
type LastTouch = { us: string; um: string; uc: string; ut: string; un: string; rf: string; ts: number };
type Gclid = { g: string; ts: number };
type Pages = { n: number };

export type AttributionData = {
  first_utm_source: string;
  first_utm_medium: string;
  first_utm_campaign: string;
  first_landing_page: string;
  first_referrer: string;
  first_touch_ts: number | null;
  last_utm_source: string;
  last_utm_medium: string;
  last_utm_campaign: string;
  last_utm_term: string;
  last_utm_content: string;
  last_referrer: string;
  gclid: string;
  pages_count: number;
  conversion_page: string;
};

type Store = { first?: FirstTouch; last?: LastTouch; gclid?: Gclid; pages?: Pages };

/* The denied-consent store. Same payloads as the cookies, held for the
   life of the JS context only. */
const memory: Store = {};

let persist = false;

const COOKIE: Record<keyof Store, string> = {
  first: "is_attr_first",
  last: "is_attr_last",
  gclid: "is_attr_gclid",
  pages: "is_attr_pages",
};

function cookieDomain() {
  return location.hostname.indexOf("instasafe.com") > -1 ? ".instasafe.com" : location.hostname;
}

function readCookie<T>(name: string): T | null {
  const m = document.cookie.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]*)"));
  if (!m) return null;
  try {
    return JSON.parse(decodeURIComponent(m[1])) as T;
  } catch {
    return null;
  }
}

function writeCookie(name: string, value: unknown, maxAge: number) {
  document.cookie =
    name +
    "=" +
    encodeURIComponent(JSON.stringify(value)) +
    "; path=/; domain=" +
    cookieDomain() +
    "; max-age=" +
    maxAge +
    "; SameSite=Lax; Secure";
}

function deleteCookie(name: string) {
  document.cookie =
    name + "=; path=/; domain=" + cookieDomain() + "; max-age=0; SameSite=Lax; Secure";
}

function read<K extends keyof Store>(slot: K): Store[K] | null {
  if (persist) return readCookie<NonNullable<Store[K]>>(COOKIE[slot]);
  return memory[slot] ?? null;
}

function write<K extends keyof Store>(slot: K, value: NonNullable<Store[K]>, maxAge: number) {
  memory[slot] = value;
  if (persist) writeCookie(COOKIE[slot], value, maxAge);
}

/** URL params are capped at 250 chars — Zoho's text fields hold 255. */
function param(key: string) {
  const m = location.search.match(new RegExp("[?&]" + key + "=([^&#]*)"));
  if (!m) return "";
  try {
    return decodeURIComponent(m[1].replace(/\+/g, " ")).slice(0, 250);
  } catch {
    return m[1].slice(0, 250);
  }
}

/** Query strings are stripped: LEADCF164/165/166/167 are Zoho URL fields. */
function cleanUrl() {
  return (location.origin + location.pathname).slice(0, 250);
}

function externalReferrer() {
  if (!document.referrer) return "";
  try {
    const host = new URL(document.referrer).hostname;
    if (host.indexOf("instasafe.com") > -1) return ""; // internal navigation is not a touch
    return document.referrer.split("?")[0].slice(0, 250);
  } catch {
    return "";
  }
}

/* A visitor arriving from Google with no UTMs is organic search, not
   "(direct)". Without this every SEO-driven lead — most of them — lands
   in the CRM with an empty source. */
function inferChannel(utmSource: string, gclid: string, ref: string) {
  if (utmSource) return null;
  if (gclid) return { source: "google", medium: "cpc" };
  if (!ref) return null;
  const h = ref.toLowerCase();
  if (h.indexOf("google.") > -1) return { source: "google", medium: "organic" };
  if (h.indexOf("bing.") > -1) return { source: "bing", medium: "organic" };
  if (h.indexOf("duckduckgo.") > -1) return { source: "duckduckgo", medium: "organic" };
  if (h.indexOf("linkedin.") > -1 || h.indexOf("lnkd.in") > -1)
    return { source: "linkedin", medium: "social" };
  if (h.indexOf("youtube.") > -1 || h.indexOf("youtu.be") > -1)
    return { source: "youtube", medium: "video" };
  if (h.indexOf("facebook.") > -1) return { source: "facebook", medium: "social" };
  if (h.indexOf("twitter.") > -1 || h.indexOf("//t.co") > -1 || h.indexOf("x.com") > -1)
    return { source: "x", medium: "social" };
  return { source: ref.replace(/^https?:\/\//, "").split("/")[0], medium: "referral" };
}

/**
 * Record one page view. Call on first mount and on every client-side
 * route change; safe to call repeatedly.
 *
 * @param allowPersist `marketing` consent — cookies when true, memory when false.
 */
export function captureAttribution(allowPersist: boolean) {
  if (typeof window === "undefined") return;

  const wasPersisting = persist;
  persist = allowPersist;

  /* No consent means no stored identifiers, on EVERY call rather than
     only on the withdrawal itself: a visitor who consented last month,
     withdrew, and comes back tomorrow starts a fresh page load where
     `persist` is already false, so a transition-only cleanup would
     leave their two-year cookies sitting there untouched. The visit
     itself keeps running from memory, so a form already open does not
     lose its trail mid-fill. */
  if (!allowPersist) {
    (Object.keys(COOKIE) as (keyof Store)[]).forEach((k) => deleteCookie(COOKIE[k]));
  }

  /* Promotion: consent granted mid-visit — write what memory already
     holds, so the pages before the click are not lost. */
  if (!wasPersisting && allowPersist) {
    if (memory.first) writeCookie(COOKIE.first, memory.first, TWO_YEARS);
    if (memory.last) writeCookie(COOKIE.last, memory.last, TWO_YEARS);
    if (memory.gclid) writeCookie(COOKIE.gclid, memory.gclid, NINETY_DAYS);
    if (memory.pages) writeCookie(COOKIE.pages, memory.pages, TWO_YEARS);
  }

  const utm = {
    source: param("utm_source"),
    medium: param("utm_medium"),
    campaign: param("utm_campaign"),
    term: param("utm_term"),
    content: param("utm_content"),
  };
  const gclid = param("gclid");
  const ref = externalReferrer();
  const inferred = inferChannel(utm.source, gclid, ref);
  const effSource = utm.source || inferred?.source || "";
  const effMedium = utm.medium || inferred?.medium || "";

  // FIRST TOUCH — set once, never overwritten.
  if (!read("first")) {
    write(
      "first",
      { us: effSource, um: effMedium, uc: utm.campaign, lp: cleanUrl(), rf: ref, ts: Date.now() },
      TWO_YEARS
    );
  }

  // LAST TOUCH — overwritten by any new campaign click or external arrival.
  const last = read("last");
  if (utm.source || gclid || ref || !last) {
    write(
      "last",
      {
        us: effSource || last?.us || "",
        um: effMedium || last?.um || "",
        /* A new utm_source with no campaign is a NEW campaign-less click,
           so the previous campaign must clear rather than stick to it. */
        uc: utm.campaign || (utm.source ? "" : last?.uc || ""),
        ut: utm.term || (utm.source ? "" : last?.ut || ""),
        un: utm.content || (utm.source ? "" : last?.un || ""),
        rf: ref || last?.rf || "",
        ts: Date.now(),
      },
      TWO_YEARS
    );
  }

  if (gclid) write("gclid", { g: gclid, ts: Date.now() }, NINETY_DAYS);

  const pages = read("pages") || { n: 0 };
  write("pages", { n: (pages.n || 0) + 1 }, TWO_YEARS);
}

/**
 * The GA4 client id, read out of the `_ga` cookie GA4/GTM writes.
 *
 * The cookie value is `GA<ver>.<domainDepth>.<clientId>.<firstSeen>`,
 * e.g. `GA1.1.1234567890.1699999999`, and the client id GA4 keys a hit
 * on is everything after the second dot: `1234567890.1699999999`. Storing
 * it on the Zoho lead is what lets a later server-side Measurement
 * Protocol hit (a lead reaching Qualified / Closed Won) attach to the
 * same GA4 user the form submit belongs to — without it, step 4 of the
 * attribution spec has no way to reach the right user.
 *
 * Empty when the cookie is absent, which is the honest answer when
 * analytics_storage was denied and GA4 never set one.
 */
export function getGaClientId(): string {
  if (typeof document === "undefined") return "";
  const m = document.cookie.match(/(?:^|;\s*)_ga=([^;]*)/);
  if (!m) return "";
  const parts = decodeURIComponent(m[1]).split(".");
  return parts.length >= 4 ? parts.slice(2).join(".") : "";
}

/** The flat, Zoho-shaped view. Also exposed as window.InstaSafeAttribution.getData(). */
export function getAttributionData(): AttributionData {
  const f = typeof window === "undefined" ? null : read("first");
  const l = typeof window === "undefined" ? null : read("last");
  const g = typeof window === "undefined" ? null : read("gclid");
  const p = typeof window === "undefined" ? null : read("pages");
  return {
    first_utm_source: f?.us || "",
    first_utm_medium: f?.um || "",
    first_utm_campaign: f?.uc || "",
    first_landing_page: f?.lp || "",
    first_referrer: f?.rf || "",
    first_touch_ts: f?.ts || null,
    last_utm_source: l?.us || "",
    last_utm_medium: l?.um || "",
    last_utm_campaign: l?.uc || "",
    last_utm_term: l?.ut || "",
    last_utm_content: l?.un || "",
    last_referrer: l?.rf || "",
    gclid: g?.g || "",
    pages_count: p?.n || 1,
    conversion_page: typeof window === "undefined" ? "" : cleanUrl(),
  };
}
