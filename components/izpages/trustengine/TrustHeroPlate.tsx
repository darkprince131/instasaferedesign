"use client";

import { ClockCounterClockwise, DesktopTower, Globe, IdentificationCard, Waveform } from "@phosphor-icons/react";

/* ============================================================
   TrustHeroPlate — the hero visual. STATIC.

   The interaction-placement rule keeps the moving thing off the fold:
   TrustTracer further down is where a reader changes inputs. This is
   the finished still of one evaluation, and it is composed sideways
   on purpose — five condition rails running left into a gate, the
   verdict emerging on the right — so it does not read as the same
   picture as the tracer's vertical console panel, or as the platform
   hub's two-run log.

   Everything on it is a real reading. The five families are the
   deep-dive spec's five; the verdict is what those five readings
   produce under the threshold; the footer states the record.
   ============================================================ */

const RAILS = [
  { k: "identity", v: "directory match · MFA satisfied", Icon: IdentificationCard },
  { k: "device", v: "bound · posture 25 of 25", Icon: DesktopTower },
  { k: "location", v: "IN · inside allowed geography", Icon: Globe },
  { k: "time", v: "14:02 IST · inside window", Icon: ClockCounterClockwise },
  { k: "behaviour", v: "on baseline", Icon: Waveform },
];

export function TrustHeroPlate() {
  return (
    <div className="te-plate" aria-hidden="true">
      <div className="te-plate-h">
        <span className="te-mono">policy.evaluate</span>
        <span className="te-mono te-dim">sophia@acme.co &rarr; erp-core</span>
      </div>

      <div className="te-plate-body">
        <div className="te-rails">
          {RAILS.map((r) => (
            <div className="te-rail" key={r.k}>
              <span className="te-rail-ic">
                <r.Icon size={14} weight="regular" />
              </span>
              <span className="te-rail-k te-mono">{r.k}</span>
              <span className="te-rail-v">{r.v}</span>
              <s />
            </div>
          ))}
        </div>

        <div className="te-gate">
          <span className="te-gate-bar" />
          <span className="te-gate-lab te-mono">one evaluation</span>
        </div>

        <div className="te-plate-out">
          <span className="te-mono te-dim">verdict</span>
          <b>ALLOW</b>
          <span className="te-plate-parts te-mono">erp-finance-readonly · ttl 8h</span>
          <div className="te-plate-score">
            <span className="te-mono te-dim">risk 4 / 100</span>
            <span className="te-plate-track">
              <i />
            </span>
            <span className="te-mono te-dim">threshold 40</span>
          </div>
        </div>
      </div>

      <div className="te-plate-f">
        <span className="te-mono te-dim">decision time · milliseconds</span>
        <span className="te-mono te-dim">logged · 1 of 202 event types</span>
      </div>
    </div>
  );
}
