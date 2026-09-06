"use client";

import { Byd01 } from "./scenes/Byd01";

/* ============================================================
   ByodScenes — the use case on /solutions/byod.

   Same shell as VpnScenes: copy above, scene below, one column, because
   the scene is composed for the full wrap width and a side copy column
   would squeeze the card to where the handset mapping stops being
   legible.

   ONE CASE, AND THE PAGE'S FIRST ONE. The control stack on this page
   opens with IDENTITY FIRST, and that is the claim the photograph can
   actually carry — a personal phone, six ways to prove who is holding
   it, and a session that keeps nothing. The rest of the stack
   (containment, session controls, graduated trust) is argued in copy on
   the page above; a second scene drawn from a cutout that does not
   exist would be a placeholder pretending to be a section.
   ============================================================ */

const CASES = [
  {
    id: "identity-first",
    kicker: "Identity first",
    h: "The device is unmanaged, so the identity has to be certain",
    p: "Enrolling personal phones into MDM fails on human grounds; letting people just log in fails on security grounds. Govern the session instead — full MFA in front, and data that renders on the device but is never kept there.",
    Scene: Byd01,
  },
];

export function ByodScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Their device. Your rules. <em>No MDM standoff.</em>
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
