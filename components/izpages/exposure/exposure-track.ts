"use client";

import { useEffect, useState } from "react";

import { track } from "@/lib/analytics";

/* ============================================================
   CAMPAIGN ATTRIBUTION FOR THE EXPOSURE CHECK.

   THE MEASUREMENT THIS CAMPAIGN ASKS FOR, and the one thing it must not
   do to get it.

   The campaign brief wants one weekly report by source: checks run by
   source, the exposed-versus-clean split, CTA clicks split by result
   state, and demos booked by source. Three of those four are answered
   here, by two dataLayer events.

   WHAT IS NOT DONE HERE: the `src` value is NOT added to the stored
   record. lib/exposure-check/lead-record.ts keeps exactly four fields —
   domain, verdict, headline, timestamp — because the page says in
   writing that it records the domain checked and a summary of the
   result and nothing else. A fifth field fails
   lib/exposure-check/record.test.ts, and the fix for that failure is to
   change the page copy in the same commit, not to delete the
   assertion. Attribution is a marketing measurement, not part of the
   promise, so it goes to the container and stops there.

   NO DOMAIN IS SENT TO THE CONTAINER EITHER. The verdict and the four
   bucket counts answer every question on the report; the domain a
   visitor typed is theirs, and GA is not the place for it.

   WHY `src` AND NOT UTMs. The campaign's own taxonomy is `?src=` —
   `src=blog-patching`, `src=email-cold`, `src=webinar` — and that is
   what will be pasted into posts and sequences. The site already banks
   utm_source / utm_medium / utm_campaign into Zoho on a real enquiry
   (components/izdemo/zoho-lead.ts), so campaign links should carry BOTH:
   `src` for the on-page narrative attribution read here, UTMs for the
   lead record. See docs/exposure-check-campaign.md.
   ============================================================ */

/** Values the campaign is allowed to label itself with. Anything else
    becomes `other`: a query string is attacker-controlled, and an
    unvalidated value in the dataLayer is an unvalidated value in
    somebody's report. */
const SRC_PATTERN = /^[a-z0-9][a-z0-9_-]{0,31}$/;

export function campaignSrc(): string {
  if (typeof window === "undefined") return "direct";
  const raw = new URLSearchParams(window.location.search).get("src");
  if (!raw) return "direct";
  const s = raw.trim().toLowerCase();
  return SRC_PATTERN.test(s) ? s : "other";
}

export interface ResultShape {
  verdict: "exposed" | "clean" | "unconfirmed";
  removes: number;
  depends: number;
  notOurs: number;
  unidentified: number;
}

/** A check completed. Fires once per completed check, never on a failed
    request: a check that did not run is not a check. */
export function trackRun(r: ResultShape): void {
  track("exposure_check_run", {
    src: campaignSrc(),
    verdict: r.verdict,
    removes: r.removes,
    depends: r.depends,
    not_ours: r.notOurs,
    unidentified: r.unidentified,
  });
}

/** A CTA clicked. `state` is the result the visitor was looking at when
    they clicked, which is the whole point of the dual-outcome design:
    the number that proves or kills it is CTA clicks on the CLEAN path. */
export function trackCta(
  cta: "result" | "fix" | "talk",
  state: ResultShape["verdict"] | "none",
): void {
  track("exposure_cta_click", { src: campaignSrc(), cta, result_state: state });
}

/** The demo link, with the campaign source carried across the hop so a
    booking can be traced back to the narrative that produced it. */
export function demoHref(base: string): string {
  const src = campaignSrc();
  if (src === "direct") return base;
  try {
    const u = new URL(base);
    u.searchParams.set("src", src);
    return u.toString();
  } catch {
    return base;
  }
}

/**
 * The demo link as a hook, because the source only exists on the client.
 *
 * WHY NOT JUST CALL demoHref() IN RENDER. The page is server-rendered,
 * where there is no window and so no ?src=. Returning the decorated URL
 * straight from render makes the server emit the bare href and the
 * client emit the decorated one, and React calls that a hydration
 * mismatch and refuses to patch it. The bare URL is also the right
 * thing to ship in the HTML: it is what a crawler should see.
 */
export function useDemoHref(base: string): string {
  const [href, setHref] = useState(base);
  useEffect(() => {
    setHref(demoHref(base));
  }, [base]);
  return href;
}
