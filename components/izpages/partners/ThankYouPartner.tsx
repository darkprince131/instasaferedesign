"use client";

import { useEffect, useState } from "react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { izFontVars } from "@/lib/iz-fonts";

/* ============================================================
   ThankYouPartner — see app/thank-you-partner/page.tsx for why this
   route exists at all when the site's own form never navigates to it.

   Because an applicant only ever arrives here from a Zoho-side
   redirect, it assumes nothing about what came before: no state, no
   query parameters, no attempt to name the applicant or their track.
   It confirms, says what happens next in the same words the form does,
   and offers the two pages that are actually useful from here.

   It does NOT push an analytics event. The partner_signup event fires
   from the form itself at the moment the POST succeeds
   (PartnersApply.tsx); firing a second one here would double-count the
   rare applicant who does land on this page.
   ============================================================ */

type Theme = "dark" | "paper";

export function ThankYouPartner() {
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
          <p className="ptr-eyebrow">Partner program</p>
          <h1 className="ptra-h1">Application received.</h1>
          <p className="ptr-lede">
            The partner team reads these directly. You will hear from a person, not an autoresponder
            sequence. If the fit is wrong we will tell you that too, rather than enrolling you into a
            portal you will never open.
          </p>

          <ol className="ptra-next">
            <li>We read the application and check the fit.</li>
            <li>A qualification call with the partner team, thirty minutes.</li>
            <li>Two enablement sessions, one commercial and one technical.</li>
            <li>Your first registered deal, with our SE on the customer call.</li>
          </ol>

          <div className="ptr-herocta">
            <a data-cta="thank_you_partner" className="ptr-btn is-primary" href="/book-a-demo/">
              See the demo you would be running
            </a>
            <a className="ptr-btn" href="/partners/">
              Back to the partner program
            </a>
          </div>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
