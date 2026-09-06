"use client";

import { Sra01 } from "./scenes/Sra01";
import { Sra02 } from "./scenes/Sra02";
import { Sra03 } from "./scenes/Sra03";

/* ============================================================
   RaScenes — the three use cases on /solutions/secure-remote-access.

   Replaces the isometric RaUseCases section. Same three use cases, same
   copy from the content master; what changed is that each one is now a
   photographed person with the live product beside them rather than a
   drawing with a toggle.

   COPY ABOVE, SCENE BELOW. The scenes are composed for the full wrap
   width — a two-column stage with a console that overlaps the figure —
   and a side copy column would have squeezed that into the width where
   the mapping stops being legible. One column, kicker and lead first,
   then the scene at full width.
   ============================================================ */

const CASES = [
  {
    id: "collaboration",
    kicker: "Collaboration & ERP access",
    h: "One portal, many tools",
    p: "The daily toolkit through a single portal — direct device-to-app connections with no backhaul, and the directory policy that governs the office extended to every user wherever they sit.",
    Scene: Sra01,
  },
  {
    id: "compliance",
    kicker: "Extend compliance outward",
    h: "The office follows the person",
    p: "Directory policy, MFA and device posture reach the kitchen-table laptop exactly as they reach the office desktop. The network changes; the verification does not.",
    Scene: Sra02,
  },
  {
    id: "monitoring",
    kicker: "Monitor everything",
    h: "The activity leaves a trail",
    p: "One dashboard for policy and activity across every access path — 202 event types, and no channel that logs somewhere else or not at all.",
    Scene: Sra03,
  },
];

export function RaScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Same people, same policy, <em>three situations.</em>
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
