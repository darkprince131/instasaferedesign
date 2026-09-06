"use client";

import { Lgy02 } from "./scenes/Lgy02";

/* ============================================================
   LegacyScenes — the use cases on /solutions/legacy-apps.

   Same shell as VpnScenes and TpaScenes: copy above, scene below, one
   column at the full wrap width.

   THE SCENE HAD TO SHOW THE OLD SOFTWARE UNTOUCHED. Every other page in
   this family argues by showing the product; this one argues by showing
   something the product deliberately did not change — a green screen,
   still green, inside a session that is recorded and clipboard-blocked.
   The frame is the claim: enforcement in front of the application
   rather than inside it.

   Copy is lifted from the content master's § /solutions/legacy-apps;
   the head is the page's own H1.
   ============================================================ */

const CASES = [
  {
    id: "terminal-front-ends",
    kicker: "Terminal front-ends",
    h: "Green screen in a new frame",
    p: "The app doesn't change at all — it simply becomes unreachable except through InstaSafe, where MFA, device binding, posture, context and logging all happen before any packet arrives.",
    Scene: Lgy02,
  },
];

export function LegacyScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Enforcement in front of the app, <em>not code changes inside it.</em>
          </h2>
        </div>
        {CASES.map((c) => (
          <div className="uc-case" key={c.id} id={c.id}>
            <div className="uc-case-copy">
              <span className="uc-kicker">{c.kicker}</span>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
            </div>
            <c.Scene />
          </div>
        ))}
      </div>
    </section>
  );
}
