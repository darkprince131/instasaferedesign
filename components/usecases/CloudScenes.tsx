"use client";

import { Cld01 } from "./scenes/Cld01";

/* ============================================================
   CloudScenes — the use case on /solutions/secure-cloud-access.

   Copy above, scene below, one column — the shell VpnScenes established,
   for the same reason: the scene is composed for the full wrap width.

   THE SAAS HALF IS WHAT A SCENE CAN HONESTLY SHOW. The page unifies
   four things (SaaS, cloud-private, hybrid policy, one log); three of
   them are architecture and are argued in copy above this section. The
   one a reader can watch happen is the front door: one login, and every
   vendor's login screen stops being a separate lock.
   ============================================================ */

const CASES = [
  {
    id: "saas-under-one-login",
    kicker: "SaaS front doors",
    h: "Every app the cloud swallowed came with its own lock",
    p: "Migration quietly fragmented access control: dozens of independent front doors, each with whatever login screen its vendor shipped. SSO and MFA put one door in front of all of them — and one place to close it.",
    Scene: Cld01,
  },
];

export function CloudScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Your apps moved to the cloud. <em>Did your access control?</em>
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
