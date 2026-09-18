"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { classifyPath } from "@/lib/page-taxonomy";

/* ============================================================
   PageContext — publishes page_type and page_topic for GA4.

   WHAT IT DOES, in three places on purpose:

   1) `document.documentElement.dataset.pageType` / `.pageTopic`
      THE ONE THAT MATTERS. The GTM container reads these through a
      Custom JavaScript variable, and GTM evaluates variables at
      TAG-FIRE time, not at push time. That makes the value correct
      no matter what order gtm.js, hydration and this component end
      up running in — which is the whole reason it is done this way
      rather than with a dataLayer push alone. A push is a moment; an
      attribute is a state, and a state cannot be missed.

   2) `window.InstaSafePage`
      Same values, for anything that would rather read a JS object
      than the DOM. Mirrors the window.InstaSafeAttribution contract
      that AttributionCapture already publishes.

   3) A `page_data` dataLayer event
      Only so the values are visible in GTM Preview and in the
      dataLayer history when someone is debugging. Nothing depends on
      it. Do not build a trigger on it and then remove 1.

   NO CONSENT GATE, deliberately. This writes no cookie, no storage
   and no identifier — it publishes two constants derived from the URL
   that is already in the address bar. It is mounted outside
   ConsentProvider for that reason: whether a visitor has consented
   changes whether GTM may SEND these, not whether the page may know
   what kind of page it is.

   RUNS ON EVERY ROUTE, not just on load. Internal links currently
   cause full page loads, but that is a property of today's build, not
   a promise — usePathname() keeps this correct if a route ever starts
   navigating softly.

   The taxonomy itself, and what to do when you add a route, lives in
   lib/page-taxonomy.ts.
   ============================================================ */

declare global {
  interface Window {
    InstaSafePage?: { page_type: string; page_topic: string };
    dataLayer?: Record<string, unknown>[];
  }
}

export function PageContext() {
  const pathname = usePathname();

  /* Strict mode mounts effects twice in dev. Without this the dataLayer
     picks up a duplicate page_data on every page in development, which
     is harmless but makes Preview mode read wrong. */
  const published = useRef<string | null>(null);

  useEffect(() => {
    if (published.current === pathname) return;
    published.current = pathname;

    const { page_type, page_topic } = classifyPath(pathname);

    const root = document.documentElement;
    root.dataset.pageType = page_type;
    root.dataset.pageTopic = page_topic;

    window.InstaSafePage = { page_type, page_topic };

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "page_data", page_type, page_topic });
  }, [pathname]);

  return null;
}
