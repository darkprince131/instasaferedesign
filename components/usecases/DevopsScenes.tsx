"use client";

import { Dev01 } from "./scenes/Dev01";

/* ============================================================
   DevopsScenes — the use cases on /solutions/devops-security.

   The same shell as VpnScenes and TpaScenes: copy above, scene below,
   one column, because the scene is composed for the full wrap width
   and a side copy column would squeeze the console to where the mapped
   monitors stop being legible.

   ONE CASE, AND IT IS THE PAGE'S HARDEST ONE. The page covers five
   surfaces; the one a developer will argue about is the shell, because
   that is where "just give me the subnet" has always won. So the built
   scene is the server wall and its close, and the rest of the coverage
   stays in the page's own copy rather than being restated as four more
   photographs of the same desk.

   Copy is lifted from the content master's § /solutions/devops-security;
   the head is the page's own H1.
   ============================================================ */

const CASES = [
  {
    id: "ssh-and-rdp",
    kicker: "SSH & RDP",
    h: "SSH and RDP without the subnet",
    p: "Credentialed, policied, recorded access to named servers — validated per request, with no standing open port. The intern's staging access and the SRE's production access are different policies, not different subnet hopes.",
    Scene: Dev01,
  },
];

export function DevopsScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Secure the pipeline <em>without slowing the pipeline.</em>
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
