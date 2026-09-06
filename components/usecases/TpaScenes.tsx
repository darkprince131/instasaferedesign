"use client";

import { Tpa01 } from "./scenes/Tpa01";
import { Tpa02 } from "./scenes/Tpa02";
import { Tpa03 } from "./scenes/Tpa03";
import { Tpa04 } from "./scenes/Tpa04";

/* ============================================================
   TpaScenes — the four worked scenarios on /solutions/third-party-access.

   The same shell as RaScenes and VpnScenes: copy above, scene below,
   one column, because the scenes are composed for the full wrap width.

   THIS IS THE PAGE THE KIT WAS SHOT FOR. Every other section reuses a
   cutout from another argument; here each of the four photographs was
   taken for the scenario it stands in, which is why this is the only
   section that runs all four rather than however many cutouts happened
   to exist. Four different fences — scope, session controls, an absent
   production, a clock — so a reader who scrolls the whole section sees
   four different shapes of "no" instead of the same panel four times.

   Copy is lifted from the content master's worked-scenario block; the
   head is the page's own H1.
   ============================================================ */

const CASES = [
  {
    id: "it-amc-vendor",
    kicker: "IT AMC vendor",
    h: "Named servers, named hours",
    p: "RDP/SSH to named servers, recorded, weekday business hours, engagement-dated. The vendor sees tiles for in-scope systems only — not your network, not adjacent apps.",
    Scene: Tpa01,
  },
  {
    id: "statutory-auditor",
    kicker: "Statutory auditor",
    h: "Evidence of the control is the control",
    p: "Read-only web access to the finance system, watermarked, download-blocked, fully logged — evidence of the control IS the control.",
    Scene: Tpa02,
  },
  {
    id: "offshore-dev-partner",
    kicker: "Offshore dev partner",
    h: "Production is not on the list",
    p: "Git/Jira/staging via portal; production invisible; clipboard policy on the crown jewels. Clientless — their browser, their device, nothing installed.",
    Scene: Tpa03,
  },
  {
    id: "oem-support",
    kicker: "OEM support",
    h: "The window closes on its own",
    p: "Time-boxed tunnel to the one appliance under support ticket, opened per-incident. Expiry is a property of the grant, not a memory test for IT.",
    Scene: Tpa04,
  },
];

export function TpaScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Give vendors a door, <em>not the keys.</em>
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
