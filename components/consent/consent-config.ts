/* ============================================================
   consent-config — shared types, constants and copy for the
   DPDP-aligned consent system. No React here; safe to import
   from both client and server files.
   ============================================================ */

/** Bump this to re-prompt every visitor (old records are treated as absent). */
export const CONSENT_VERSION = 1;

/** localStorage key holding the consent record. */
export const CONSENT_KEY = "instasafe-consent";

export type ConsentCategoryKey = "necessary" | "analytics" | "marketing" | "functional";

export type ConsentCategories = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
};

export type ConsentRecord = {
  version: number;
  timestamp: string;
  categories: ConsentCategories;
  /** True when the record came from dismissing the notice under implied consent, not a click. */
  implied?: boolean;
};

/* ============================================================
   TWO CONSENT REGIMES.

   "opt-in"  — nothing but strictly-necessary runs until the visitor
               says yes. Required across the EEA, the UK and
               Switzerland by the ePrivacy Directive and GDPR.

   "opt-out" — measurement runs from the first page view; the notice
               says so and the visitor can turn it off at any time.

   WHY THE SPLIT EXISTS. Between the relaunch on 15 Aug 2026 and this
   change the site ran opt-in worldwide. Search Console kept reporting
   organic clicks flat while GA4 sessions fell 83% overnight, direct and
   referral and social alike — the signature of a measurement gate, not
   a traffic loss. GA4 saw roughly 13% of the clicks Google actually
   delivered. Everything the marketing team decides from here — which
   pages start journeys, which campaigns pay for themselves — was being
   decided on an eighth of the data.

   READ THIS BEFORE WIDENING THE OPT-OUT REGION. India's DPDP Act asks
   for free, informed, unambiguous consent by clear affirmative action,
   and a pre-ticked default is not that. Running opt-out outside the
   EEA is a documented business decision taken with that known, on the
   grounds that the notice is prominent, refusal is one click away in
   the same surface, and withdrawal is as easy as granting. It is a
   position to review with counsel, not a technical default to copy
   onward without asking.
   ============================================================ */
export type ConsentRegime = "opt-in" | "opt-out";

/**
 * ISO 3166-1 codes Google Consent Mode applies the denied default to:
 * EU 27 + Iceland, Liechtenstein, Norway (EEA), plus the UK and
 * Switzerland. Google resolves the visitor's region server-side from
 * the request, so this list needs no geo-IP of our own.
 */
export const OPT_IN_REGION_CODES = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "IS", "LI", "NO", "GB", "CH",
] as const;

/* Our own scripts (PageSense, Clearbit) and the notice itself cannot ask
   Google where the visitor is, and an IP lookup would mean calling a
   third party before consent exists — the very thing being gated. The
   browser's own time zone is the one region signal already on the
   device. It is coarse and a VPN defeats it, so it is used only in the
   over-inclusive direction: anything that looks European is treated as
   opt-in. Being wrong that way costs measurement; being wrong the other
   way costs compliance. */
const OPT_IN_EXTRA_ZONES = new Set([
  "Atlantic/Azores",
  "Atlantic/Madeira",
  "Atlantic/Canary",
  "Atlantic/Reykjavik",
  "Atlantic/Faeroe",
  "Atlantic/Faroe",
  "Arctic/Longyearbyen",
]);

/** Pure half of the detection, so the classification can be tested without a browser. */
export function regimeForTimeZone(tz: string): ConsentRegime {
  if (!tz) return "opt-in";
  if (tz.startsWith("Europe/")) return "opt-in";
  if (OPT_IN_EXTRA_ZONES.has(tz)) return "opt-in";
  return "opt-out";
}

/** Client-only. Unknown or unreadable time zone is treated as opt-in. */
export function detectRegime(): ConsentRegime {
  if (typeof window === "undefined") return "opt-in";
  try {
    return regimeForTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone || "");
  } catch {
    return "opt-in";
  }
}

/** What a visitor who has not chosen yet is treated as, in each regime. */
export function defaultCategoriesFor(regime: ConsentRegime): ConsentCategories {
  return regime === "opt-out" ? allowAllCategories() : defaultDenyCategories();
}

/** Opt-in by default — nothing but strictly-necessary is on until the visitor says so. */
export function defaultDenyCategories(): ConsentCategories {
  return { necessary: true, analytics: false, marketing: false, functional: false };
}

export function allowAllCategories(): ConsentCategories {
  return { necessary: true, analytics: true, marketing: true, functional: true };
}

export type ConsentCategoryDef = {
  key: ConsentCategoryKey;
  label: string;
  description: string;
  locked?: boolean;
};

/** Copy is verbatim from the DPDP consent plan — do not paraphrase without legal sign-off. */
export const CONSENT_CATEGORIES: ConsentCategoryDef[] = [
  {
    key: "necessary",
    label: "Necessary",
    description: "Required for the site to work (security, your preferences). Always on.",
    locked: true,
  },
  {
    key: "analytics",
    label: "Analytics",
    description: "Helps us see how the site is used so we can improve it.",
  },
  {
    key: "marketing",
    label: "Marketing",
    description: "Lets us measure campaigns and show relevant information.",
  },
  {
    key: "functional",
    label: "Functional",
    description: "Remembers choices like theme to personalize your experience.",
  },
];

/**
 * Tracker IDs, read from env at build time. Every slot is optional — when unset,
 * GatedScripts renders nothing for it. Re-adding a tracker later is just:
 * set the env var, redeploy, no code change.
 */
export const TRACKER_IDS = {
  gaId: process.env.NEXT_PUBLIC_GA_ID,
  gtmId: process.env.NEXT_PUBLIC_GTM_ID,
  zohoPageSenseId: process.env.NEXT_PUBLIC_ZOHO_PAGESENSE_ID,
  clearbitId: process.env.NEXT_PUBLIC_CLEARBIT_ID,
} as const;
