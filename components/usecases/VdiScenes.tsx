"use client";

import { Vdi01 } from "./scenes/Vdi01";

/* ============================================================
   VdiScenes — the use case on /solutions/vdi-alternative.

   Copy above, scene below, one column, as VpnScenes established.

   THE PAGE IS AN HONEST ONE AND THE SECTION KEEPS THAT. VDI earns its
   complexity when the desktop itself is the product; the case below is
   the other share — the deployments that exist because somebody needed
   third parties to reach internal apps without data landing on their
   laptops. The boundary is stated in the copy and again in the scene's
   last line, because a section that quietly implied "retire all of it"
   would be selling past the page above it.
   ============================================================ */

const CASES = [
  {
    id: "access-not-a-farm",
    kicker: "Desktop within a desktop",
    h: "If the farm exists to deliver apps, it is the expensive part",
    p: "Image maintenance, capacity, licensing and a login nobody loves — all of it wrapped around the tiles the user actually came for. Deliver the apps directly, inside recorded, watermarked sessions where nothing persists locally, and the wrapper is what retires.",
    Scene: Vdi01,
  },
];

export function VdiScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            You didn&rsquo;t want virtual desktops. <em>You wanted controlled access.</em>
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
