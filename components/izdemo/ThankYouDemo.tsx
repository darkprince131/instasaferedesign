"use client";

import { useEffect, useState } from "react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { izFontVars } from "@/lib/iz-fonts";

/* ============================================================
   ThankYouDemo — the demo form's returnURL target.

   NOT ON THE HAPPY PATH, by design, exactly like /thank-you-partner.
   The booking form POSTs with `mode: "no-cors"` and swaps to its
   granted state in place, so Zoho never redirects and a visitor who
   books through the site never arrives here. It exists because
   `returnURL` has been pointing at this URL since the WordPress days
   and the page stopped existing at the relaunch: a genuine HTML form
   POST — a fallback, a test, a Zoho-hosted copy of the form — landed
   the visitor on a 404 with their demo request already filed.

   It pushes NO analytics event. generate_lead fires from the form at
   the moment the POST succeeds (IzBookDemo's announceLead), and the GTM
   trigger listens for that custom event rather than for a pageview
   here. Adding a second signal on this page would double-count the rare
   visitor who does land on it.

   Noindex, and absent from the sitemap. A thank-you page indexed
   collects search traffic from people who never submitted anything.
   ============================================================ */

type Theme = "dark" | "paper";

export function ThankYouDemo() {
  const [theme, setTheme] = useState<Theme>("paper");
  useEffect(() => {
    try {
      const t = localStorage.getItem("is-theme");
      setTheme(t === "dark" ? "dark" : "paper");
    } catch {}
  }, []);
  const onThemeChange = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem("is-theme", t);
    } catch {}
  };

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      <section className="ptra-stage iz-railed">
        <div className="iz-wrap ptra-thanks">
          <p className="ptr-eyebrow">Book a demo</p>
          <h1 className="ptra-h1">Request received.</h1>
          <p className="ptr-lede">
            A solutions engineer reads this — not an SDR script — and comes to the call prepared for
            your environment. Expect a reply within one working day.
          </p>

          <ol className="ptra-next">
            <li>We read your context and map it to your environment.</li>
            <li>A 45-minute walkthrough against your own use case.</li>
            <li>If it fits, we scope a pilot on your infrastructure.</li>
          </ol>

          <div className="ptr-herocta">
            <a className="ptr-btn is-primary" href="/platform">
              What the walkthrough covers
            </a>
            <a className="ptr-btn" href="/resource-center">
              Read while you wait
            </a>
          </div>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
