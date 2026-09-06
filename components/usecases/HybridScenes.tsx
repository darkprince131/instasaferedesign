"use client";

import { Hyb02 } from "./scenes/Hyb02";

/* ============================================================
   HybridScenes — the use case on /solutions/hybrid-work.

   Copy above, scene below, one column, as VpnScenes established.

   THE CHECKLIST'S SECOND LINE IS THE ONE WITH A PICTURE IN IT. This
   page lists six things hybrid work requires; five are policy
   statements and read perfectly well as copy. NO USER CEREMONY is the
   one a reader can be shown rather than told — three days, three
   places, the same granted session and nothing asked of him — so it is
   the case that gets the photograph.
   ============================================================ */

const CASES = [
  {
    id: "no-user-ceremony",
    kicker: "No user ceremony",
    h: "Tuesday at HQ, Wednesday at home, same working day",
    p: "When the same person works inside and outside the office in one week, “inside = trusted” produces strong checks on Wednesday and none on Tuesday. Location becomes a signal the policy can use without trusting — and the day stops interrupting anybody.",
    Scene: Hyb02,
  },
];

export function HybridScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            The office is a place again. <em>It stopped being a perimeter.</em>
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
