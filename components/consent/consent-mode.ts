import { CONSENT_KEY, CONSENT_VERSION, OPT_IN_REGION_CODES } from "./consent-config";

/* ============================================================
   consent-mode — Google Consent Mode v2 wiring.

   Two halves, and the ORDER between them is the whole point:

   1. CONSENT_MODE_DEFAULT_SNIPPET runs as a plain inline <script>
      in <head> (app/layout.tsx, right beside the theme bootstrap),
      unconditionally, for every visitor. It creates window.dataLayer
      and the global gtag() shim, then records the default state before
      anything Google-owned exists on the page.

      That default is REGIONAL, and the reason is the 15 Aug 2026
      relaunch: a globally denied default cost 87% of GA4's traffic in
      ten days while Search Console showed organic clicks flat. Denied
      is now scoped to the EEA, the UK and Switzerland — where the law
      requires it — via consent mode's own `region` parameter, which
      Google resolves server-side from the request. Everywhere else the
      default is granted and the notice offers refusal.

      A stored choice always wins over both defaults. Reading
      localStorage here rather than waiting for the React update means a
      returning visitor who refused is never granted for the ~500ms
      before hydration — there is no window in which their pageview
      leaks.

   2. pushConsentUpdate() runs later, from React, once the visitor's
      stored or freshly-chosen consent is known.

   gtm.js is injected by next/script with strategy="afterInteractive",
   i.e. after hydration, which is after the whole document — head
   included — has been parsed and executed. So (1) is guaranteed to
   have run before gtm.js. That guarantee matters: if the default
   lands AFTER gtm.js, Google classes the visitor as legacy-untracked
   and the modeled (cookieless) conversions for the rejecting majority
   never materialise. Do not move this into a component that renders
   conditionally, and do not switch it to a lazier strategy.

   wait_for_update: 500 gives the React update below half a second to
   arrive before Google acts on the defaults — enough for a returning
   visitor's stored grant to be re-asserted on the same pageload.

   url_passthrough is deliberately FALSE. It would smuggle ad click
   IDs through URL parameters for people who said no; a DPDP audit
   reads that badly, and it is not worth the attribution.
   ads_data_redaction TRUE strips ad identifiers from the pings that
   denied visitors do send.
   ============================================================ */

/* The regional default, built from OPT_IN_REGION_CODES so the country
   list lives in exactly one file. Google reads the visitor's region from
   the request server-side; a region-scoped default overrides the global
   one for those countries only. */
const OPT_IN_REGION_LITERAL = JSON.stringify(OPT_IN_REGION_CODES);

/** Injected verbatim into <head>. gtag must land on window, so it stays at top level. */
export const CONSENT_MODE_DEFAULT_SNIPPET = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function(){
  var stored = null;
  try {
    var raw = localStorage.getItem(${JSON.stringify(CONSENT_KEY)});
    var rec = raw ? JSON.parse(raw) : null;
    if (rec && rec.version === ${CONSENT_VERSION} && rec.categories) stored = rec.categories;
  } catch (e) {}

  if (stored) {
    var a = stored.analytics ? 'granted' : 'denied';
    var m = stored.marketing ? 'granted' : 'denied';
    gtag('consent', 'default', {
      analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m
    });
  } else {
    gtag('consent', 'default', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted'
    });
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500,
      region: ${OPT_IN_REGION_LITERAL}
    });
  }
})();
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', false);`;

type ConsentSignal = "granted" | "denied";

type ConsentModeWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * A stable string for one consent state, used to deduplicate updates.
 * Two renders that describe the same state produce the same key, so the
 * effect that pushes updates can skip the no-op ones instead of shouting
 * the same signals at Google on every re-render.
 */
export function consentModeKey(analytics: boolean, marketing: boolean): string {
  return `a:${analytics ? 1 : 0}|m:${marketing ? 1 : 0}`;
}

/**
 * Push a Consent Mode v2 update. Analytics maps to analytics_storage;
 * marketing maps to all three ad_* signals (storage, user data,
 * personalization) because our banner does not split them any finer.
 */
export function pushConsentUpdate(analytics: boolean, marketing: boolean): void {
  if (typeof window === "undefined") return;

  const w = window as ConsentModeWindow;
  w.dataLayer = w.dataLayer || [];

  const analyticsStorage: ConsentSignal = analytics ? "granted" : "denied";
  const adSignal: ConsentSignal = marketing ? "granted" : "denied";

  // The head snippet always defines gtag; the fallback only exists so a
  // stripped/blocked head script degrades to a no-op rather than a throw.
  const gtag =
    typeof w.gtag === "function"
      ? w.gtag
      : (...args: unknown[]) => {
          w.dataLayer!.push(args);
        };

  gtag("consent", "update", {
    analytics_storage: analyticsStorage,
    ad_storage: adSignal,
    ad_user_data: adSignal,
    ad_personalization: adSignal,
  });
}
