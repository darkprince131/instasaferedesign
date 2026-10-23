"use client";

import { useConsent } from "./ConsentProvider";

/* ============================================================
   ConsentBanner — first-visit notice, bottom-left card.

   It says two different things, because the visitor is in one of two
   legal regimes (see consent-config.ts):

   OPT-IN (EEA / UK / Switzerland). Nothing is running yet. The card
   asks, and the three actions carry EQUAL visual weight — no styling
   nudges toward Accept. That equal prominence is not decoration; a
   Reject that is quieter than its Accept is the single most-cited
   dark pattern in EU cookie-banner enforcement.

   OPT-OUT (everywhere else). Measurement is already on, so the card
   states that plainly and offers the way out in the same breath —
   Accept confirms, Manage preferences is where the switches are, and
   the close button confirms by dismissal.

   WHY THERE IS NO "REJECT ALL" ON THE OPT-OUT CARD: refusal lives one
   click away in Manage preferences, which the card names in its own
   sentence rather than burying. Refusal must stay that reachable — if a
   future edit makes turning things off harder than turning them on,
   the opt-out regime stops being defensible and the whole split with
   it.

   A "Keep defaults" button was considered and dropped: under opt-out
   the defaults ARE acceptance, so it would be a second button doing
   exactly what Accept does, and two identical actions with different
   words is a choice that only looks like one.
   ============================================================ */

export function ConsentBanner() {
  const { ready, hasConsented, bannerOpen, regime, acceptAll, rejectAll, dismiss, openCenter } =
    useConsent();

  if (!ready || hasConsented || !bannerOpen) return null;

  const optOut = regime === "opt-out";

  return (
    <div className="consent-banner" role="region" aria-label="Cookie consent">
      <div className="consent-banner__card">
        <p className="consent-banner__eyebrow">Privacy</p>

        {optOut ? (
          <p className="consent-banner__text">
            We use cookies and similar technologies to run this site, understand how it is used, and
            measure our marketing. These are on by default. Choose{" "}
            <button type="button" className="consent-banner__inline" onClick={openCenter}>
              Manage preferences
            </button>{" "}
            to turn any of them off, now or later. Read our{" "}
            <a href="/privacy-policy/" className="consent-banner__link">
              Privacy Policy
            </a>
            .
          </p>
        ) : (
          <p className="consent-banner__text">
            We use cookies and similar technologies to run this site and, with your consent, to
            understand usage and improve it. You can accept, reject, or choose what&apos;s on. Read
            our{" "}
            <a href="/privacy-policy/" className="consent-banner__link">
              Privacy Policy
            </a>
            .
          </p>
        )}

        <div className="consent-banner__actions">
          {optOut ? (
            <>
              <button
                type="button"
                className="consent-btn consent-btn--customize"
                onClick={openCenter}
              >
                Manage preferences
              </button>
              <button
                type="button"
                className="consent-btn consent-btn--accept consent-btn--primary"
                onClick={acceptAll}
              >
                Accept
              </button>
            </>
          ) : (
            <>
              <button type="button" className="consent-btn consent-btn--reject" onClick={rejectAll}>
                Reject all
              </button>
              <button
                type="button"
                className="consent-btn consent-btn--customize"
                onClick={openCenter}
              >
                Customize
              </button>
              <button type="button" className="consent-btn consent-btn--accept" onClick={acceptAll}>
                Accept all
              </button>
            </>
          )}
        </div>

        {optOut ? (
          <button
            type="button"
            className="consent-banner__dismiss"
            onClick={dismiss}
            aria-label="Close and keep the current settings"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
