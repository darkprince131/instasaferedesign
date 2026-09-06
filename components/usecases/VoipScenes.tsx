"use client";

import { Voi01 } from "./scenes/Voi01";

/* ============================================================
   VoipScenes — the use cases on /solutions/secure-voip.

   VpnScenes' shell: copy above, scene below, one column, because the
   scene is composed for the full wrap width and a side copy column
   would squeeze the softphone and its two traces into a strip.

   ONE CASE, AND IT IS THE PAGE'S WHOLE ARGUMENT. Voice does not have
   four separable stories the way third-party access does — the
   registration story, the exposure story and the latency story are all
   the same sentence about the path the packets take. A second case here
   would be the first one said again with different nouns.
   ============================================================ */

const CASES = [
  {
    id: "call-quality",
    kicker: "Call quality",
    h: "Call quality survives security",
    p: "Voice is the workload a VPN handles worst. Backhauling call traffic through a concentrator adds delay and jitter people hear inside a sentence, a reconnect cycle drops the call outright, and QoS is at the mercy of whatever else shares the tunnel. Per-session tunnels go direct to your telephony, so the latency case is architectural rather than something to tune.",
    Scene: Voi01,
  },
];

export function VoipScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            Give voice a direct path, <em>not a longer one.</em>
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
