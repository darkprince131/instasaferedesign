"use client";

import { Vpn01 } from "./scenes/Vpn01";

/* ============================================================
   VpnScenes — the use cases on /solutions/vpn-alternative.

   Same shell as RaScenes: copy above, scene below, one column, because
   the scene is composed for the full wrap width and a side copy column
   would squeeze the console to where the laptop mapping stops being
   legible.

   ONE CASE FOR NOW, AND THAT IS THE HONEST STATE. The other cases in
   the page's plan need cutouts the kit does not have yet; a second case
   drawn from a photograph that does not exist would be a placeholder
   pretending to be a section. The head is written so one case reads as
   complete rather than as a list with items missing.
   ============================================================ */

const CASES = [
  {
    id: "network-level-access",
    kicker: "Network-level access",
    h: "Network membership vs one application",
    p: "The VPN's product is network membership. Every connected user — and every attacker holding a connected user's credentials — is on the inside. Lateral movement isn't a VPN bug; it's the purchase.",
    Scene: Vpn01,
  },
];

export function VpnScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Replace network-level trust with <em>per-app verification.</em>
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
