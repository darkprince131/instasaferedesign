"use client";

import { Mna01 } from "./scenes/Mna01";

/* ============================================================
   MnaScenes — the use cases on /solutions/mergers-acquisitions.

   VpnScenes' shell. One case, and it is day one: the page's other two
   moments — the due-diligence phase before close and the divestiture
   after — are the same mechanism run earlier or backwards, and the
   scene already shows the reverse on its own button.
   ============================================================ */

const CASES = [
  {
    id: "day-one-access",
    kicker: "Day-one access",
    h: "Day-one access without day-one network merger",
    p: "The morning after a deal closes, people on both sides need each other's systems. Joining the networks means VPN cross-links, IP-conflict remediation and firewall archaeology — and one merged attack surface before either side has assessed the other's hygiene. Publishing the specific applications each population needs sidesteps the network question entirely, and the integration proceeds on its own timetable.",
    Scene: Mna01,
  },
];

export function MnaScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Publish the applications, <em>not the network.</em>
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
