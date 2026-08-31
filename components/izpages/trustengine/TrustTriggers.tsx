"use client";

import { useRef } from "react";

import { useHoverIndex } from "@/components/izpages/pro/useHoverIndex";
import { TRIGGERS } from "./te.data";

/* ============================================================
   TrustTriggers — the twelve trigger types, as objects.

   NOT heading-and-body prose. The chassis is the built 00an cell grid
   (`izug-*` in izpages/pro/sections.css), reused exactly the way
   IamProtocols reuses it: a heading block, a copy block, then the
   subject in cells of its own. The only override this page adds is
   the column count, because six cells want three columns and the
   grid ships with two.

   HONESTY. The Content Master names five of the twelve trigger types
   and carries an open [CONFIRM publishable full list — Product] beside
   the rest. So five cells carry named triggers and the sixth states
   what the remainder are and why they are not listed. Inventing seven
   plausible names to make the grid tidy would be the one dishonest
   cell on a page whose entire argument is that the numbers are real.
   ============================================================ */

export function TrustTriggers() {
  const ref = useRef<HTMLDivElement>(null);
  const { index, canHover } = useHoverIndex(ref, ".izug-cell");

  return (
    <section className="izug te-trig iz-railed" aria-labelledby="te-trig-h">
      <div className="iz-wrap">
        <div className="izug-grid" ref={ref}>
          <div className="izug-head">
            {/* no hard break: at 390 the forced line landed after
                "move" had already wrapped, giving a three-line heading
                with an orphan. The measure does the breaking. */}
            <h2 id="te-trig-h">Twelve things move the score.</h2>
          </div>

          <div className="izug-copy">
            <p>
              <b>A trigger is a runtime condition, not a login check.</b>
              <br />
              Each one is watched while the session is open, and each one moves the risk score the engine is already
              holding. That is why a session can start clean and stop being clean without anybody signing in again.
            </p>
          </div>

          {TRIGGERS.map((t, i) => (
            <div
              key={t.name}
              className={`izug-cell te-trig-cell${t.named ? "" : " is-rest"}${canHover && index === i ? " is-live" : ""}`}
              tabIndex={0}
              aria-label={`${t.name}. ${t.body}`}
            >
              <span className="izug-field iz-gridfield" aria-hidden="true" />
              <span className="izug-sel" aria-hidden="true">
                <i className="izug-h izug-h--tl" />
                <i className="izug-h izug-h--tr" />
                <i className="izug-h izug-h--bl" />
                <i className="izug-h izug-h--br" />
              </span>

              <span className="te-trig-top">
                <span className="te-trig-ic" aria-hidden="true">
                  <t.Icon size={18} weight="regular" />
                </span>
                <span className="te-trig-tag">{t.tag}</span>
              </span>
              <b className="te-trig-name">{t.name}</b>
              <span className="te-trig-body">{t.body}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
