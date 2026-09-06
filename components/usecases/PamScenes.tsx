"use client";

import { Prv03 } from "./scenes/Prv03";

/* ============================================================
   PamScenes — the use cases on /solutions/privileged-access.

   Same shell as VpnScenes and TpaScenes: copy above, scene below, one
   column at the full wrap width.

   THE SCENE IS THE PAGE'S HONEST SCOPE, DRAWN. The page says plainly
   that this is not a vault — no credential rotation, pair with one
   where mandated — and that what InstaSafe delivers is the gate and the
   evidence. A scene showing a password being changed would quietly
   claim the half the page just gave up, so the built case is the replay:
   twelve privileged commands, each with a time and a named human.

   Copy is lifted from the content master's § /solutions/privileged-access;
   the head is the page's own H1.
   ============================================================ */

const CASES = [
  {
    id: "recorded-sessions",
    kicker: "Recorded sessions",
    h: "Named human, named session, replayable actions",
    p: "Privileged RDP and SSH sessions recorded for replay — the audit deliverable, and the deterrent. Portal attribution names the person even where the operating-system account is shared.",
    Scene: Prv03,
  },
];

export function PamScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Privileged misuse gets <em>evidence, not mystery.</em>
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
