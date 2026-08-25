"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "./ConsentProvider";
import { captureAttribution, getAttributionData } from "./attribution";

/* ============================================================
   AttributionCapture — runs the attribution recorder on every page.

   Mounted once inside ConsentProvider, beside GatedScripts, because it
   needs the same consent state: `marketing` decides whether the trail
   is written to cookies or held in memory for the visit (see
   attribution.ts).

   It runs on the CLIENT ROUTE, not on load, because this is an app
   router site — after the first paint every navigation is a soft one,
   so a load-time-only script would record the whole visit as a single
   page and the "Pages Visited Count" in Zoho would be permanently 1.

   window.InstaSafeAttribution is the contract the GTM container reads
   (the three "JS - ... UTM ..." variables) and it is intentionally
   assigned unconditionally: the container also ships a paused Custom
   HTML copy of this logic which self-disables when the object already
   exists. Keep that tag PAUSED — it writes cookies with no regard for
   consent, which is the exact thing this file exists to avoid.
   ============================================================ */

declare global {
  interface Window {
    InstaSafeAttribution?: { getData: typeof getAttributionData };
  }
}

export function AttributionCapture() {
  const { ready, categories } = useConsent();
  const pathname = usePathname();
  const marketing = categories.marketing;

  /* Strict mode mounts effects twice in dev; without this the page
     counter reads 2 on the first page and every count after is off. */
  const counted = useRef<string | null>(null);

  useEffect(() => {
    /* Wait for the stored-consent read. Capturing before it resolves
       would run the first page of every returning visitor in
       memory-only mode and lose their real first touch. */
    if (!ready) return;
    const key = `${pathname}|${marketing}`;
    if (counted.current === key) return;
    counted.current = key;
    captureAttribution(marketing);
    window.InstaSafeAttribution = { getData: getAttributionData };
  }, [ready, pathname, marketing]);

  return null;
}
