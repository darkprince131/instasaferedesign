import { Glyph } from "@/components/izoutcomes/artifacts/DrawnGlyphs";

/* "What is Always-On?" — the answer-strip illustration for
   /zero-trust-features/always-on.

   ▸ CORRECTED (client, 2026-08) ◂ The geometry was right and the labels
   were wrong. It used to open on "Sophia signs in / HAPPENS ONCE" and
   call the loop always-on verification, which credited Always-On with
   work the Trust Engine does. The shape survives because it still
   carries the corrected story exactly: ONE thing happens once at the
   top (the tunnel coming up at boot, on the device certificate, before
   anyone signs in) and a DIFFERENT thing repeats underneath (the Trust
   Engine deciding each request that travels inside it). The two beats
   were always separated by the drawing; only the captions merged them.

   THE PICTURE IS A LOOP, because the second beat is a loop. The boot
   gets one small muted card at the top and is then done with, the panel
   underneath is ONE request being decided, and a return arc carries it
   back to the top of that panel before the fork resolves it.

   No step numbers. Nothing here is step one of five — that is the
   claim: it is the same evaluation, repeated.

   TYPE. viewBox 720 against a ~518px slot ≈ 0.72 scale: 18px lands
   near 13px, 15px near 11px, 13px near 9.4px. Reuses `.iz-ans--pos`
   so it inherits the posture explainer's palette rather than
   declaring a second one. */

const VB_W = 720;
const VB_H = 1044;
const MID = 360;
const L = 96;
const W = 528;

/* ---------- the panel: one request, decided ---------- */
const P_Y = 236;
const P_H = 458;
const SIG_Y = 372;
const SIG_H = 48;

type Sig = { glyph: Parameters<typeof Glyph>[0]["name"]; label: string };
const SIGNALS: Sig[] = [
  { glyph: "laptop", label: "Device health" },
  { glyph: "plane", label: "Location & velocity" },
  { glyph: "gauge", label: "Behaviour" },
  { glyph: "shield", label: "Network & posture" },
  { glyph: "clock", label: "Session age & idle" },
];

/* ---------- the return arc and the fork ---------- */
const LOOP_Y = 736;
const F_Y = 822;
const F_W = 244;
const F_H = 186;

export function AnswerAlwaysOn() {
  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="iz-art iz-ans iz-ans--pos"
      role="img"
      aria-label="How Always-On works: the agent brings the tunnel up at boot on the device certificate, before anyone signs in, and every application request travelling inside that tunnel is then scored by the Trust Engine on five signals, again and again, until they stop adding up and a request is refused"
    >
      {/* ================= header ================= */}
      <g className="ap-ink">
        <Glyph name="shield-check" cx={L + 14} cy={54} size={28} tone="accent" />
      </g>
      <text x={L + 40} y={62} className="a-text an-sm a-ink">
        How Always-On works
      </text>
      <path d={`M${L} 96 H${L + W}`} className="a-line" />

      {/* ================= the boot — small, and over with ================= */}
      <rect x={L} y={124} width={W} height={72} rx={14} className="ap-plate" />
      <g className="ap-ink">
        <Glyph name="lock" cx={L + 42} cy={160} size={26} tone="mute" />
      </g>
      <text x={L + 74} y={155} className="a-text an-sm a-ink an-opt">
        The device boots, the tunnel opens
      </text>
      <text x={L + 74} y={155} className="a-text an-tight a-ink">
        Boots, tunnel opens
      </text>
      <text x={L + 74} y={177} className="a-text an-xs a-mute an-opt">
        09:12 · device certificate, before login
      </text>
      <text x={L + 74} y={181} className="a-text an-tight a-mute">
        09:12 · before login
      </text>
      <text x={L + W - 24} y={166} textAnchor="end" className="a-text an-xs a-mute an-opt">
        AT BOOT
      </text>
      <text x={L + W - 24} y={168} textAnchor="end" className="a-text an-tight a-mute">
        AT BOOT
      </text>

      {/* ================= one request, decided ================= */}
      <rect x={L} y={P_Y} width={W} height={P_H} rx={16} className="an-panel" />
      <text x={L + 28} y={P_Y + 38} className="a-text an-xs a-accent">
        TRUST ENGINE, INSIDE THE TUNNEL
      </text>

      <rect x={L + 32} y={P_Y + 56} width={W - 64} height={56} rx={12} className="an-node" />
      <g className="ap-ink">
        <Glyph name="terminal" cx={L + 62} cy={P_Y + 84} size={24} tone="accent" />
      </g>
      <text x={L + 88} y={P_Y + 90} className="a-text an-sm a-ink">
        GET erp-core.acme.internal
      </text>

      {SIGNALS.map((s, i) => {
        const cy = SIG_Y + i * SIG_H + 20;
        return (
          <g key={s.label}>
            <rect x={L + 32} y={cy - 18} width={W - 64} height={36} rx={9} className="ap-plate" />
            <g className="ap-ink">
              <Glyph name={s.glyph} cx={L + 56} cy={cy} size={20} tone="dim" />
            </g>
            <text x={L + 80} y={cy + 6} className="a-text an-xs a-ink">
              {s.label}
            </text>
            <circle cx={L + W - 54} cy={cy} r={10} className="ap-ok" />
            <path d={`M${L + W - 59} ${cy} l3.6 3.8 l7 -7.6`} className="ap-ok-mark" />
          </g>
        );
      })}

      <rect x={L + 32} y={P_Y + 384} width={W - 64} height={46} rx={11} className="ap-out ap-out--ok" />
      <circle cx={L + 56} cy={P_Y + 407} r={11} className="ap-ok" />
      <path d={`M${L + 50} ${P_Y + 407} l4 4.2 l7.6 -8.2`} className="ap-ok-mark" />
      <text x={L + 78} y={P_Y + 413} className="a-text an-sm a-ink">
        Allowed
      </text>
      <text x={L + W - 56} y={P_Y + 413} textAnchor="end" className="a-text an-xs a-mute">
        one verdict · 8 ms
      </text>

      {/* ================= the return arc =================
          Right-hand return: out of the verdict, up the outside of the
          panel, back into the request at the top. It is what makes the
          picture a loop rather than a ladder. */}
      <path
        d={`M${L + W} ${P_Y + 407} C ${L + W + 76} ${P_Y + 407}, ${L + W + 76} ${P_Y + 84}, ${L + W} ${P_Y + 84}`}
        className="z-dash-accent"
        style={{ ["--seg" as string]: 0 } as React.CSSProperties}
      />
      <path d={`M${L + W} ${P_Y + 84} l13 -6 v12 z`} className="an-arrow" />

      {/* ================= …and again ================= */}
      <path
        d={`M${MID} ${P_Y + P_H} V${LOOP_Y}`}
        className="z-dash-accent"
        style={{ ["--seg" as string]: 1 } as React.CSSProperties}
      />
      <rect x={MID - 190} y={LOOP_Y} width={380} height={54} rx={12} className="an-node" />
      <g className="ap-ink">
        <Glyph name="check" cx={MID - 150} cy={LOOP_Y + 27} size={22} tone="accent" />
      </g>
      <text x={MID - 126} y={LOOP_Y + 33} className="a-text an-xs a-ink an-opt">
        And again, on the very next request
      </text>
      <text x={MID - 126} y={LOOP_Y + 35} className="a-text an-tight a-ink">
        On the next request
      </text>

      {/* ================= the two ways it ends ================= */}
      <path
        d={`M${MID} ${LOOP_Y + 54} V${LOOP_Y + 78} H${L + F_W / 2} V${F_Y}`}
        className="z-dash-allow"
        style={{ ["--seg" as string]: 2 } as React.CSSProperties}
      />
      <path
        d={`M${MID} ${LOOP_Y + 54} V${LOOP_Y + 78} H${L + W - F_W / 2} V${F_Y}`}
        className="z-dash-deny"
        style={{ ["--seg" as string]: 3 } as React.CSSProperties}
      />

      <rect x={L} y={F_Y} width={F_W} height={F_H} rx={14} className="ap-out ap-out--ok" />
      <circle cx={L + 34} cy={F_Y + 40} r={15} className="ap-ok" />
      <path d={`M${L + 27} ${F_Y + 40} l5 5.2 l10 -10.6`} className="ap-ok-mark" />
      <text x={L + 24} y={F_Y + 88} className="a-text an-sm a-ink">
        Signals hold
      </text>
      <text x={L + 24} y={F_Y + 118} className="a-text an-tight a-mute">
        Resolves.
      </text>
      <text x={L + 24} y={F_Y + 146} className="a-text an-tight a-mute">
        No prompt.
      </text>
      <text x={L + 24} y={F_Y + 116} className="a-text an-xs a-mute an-opt">
        The request resolves.
      </text>
      <text x={L + 24} y={F_Y + 140} className="a-text an-xs a-mute an-opt">
        Nobody is re-prompted,
      </text>
      <text x={L + 24} y={F_Y + 164} className="a-text an-xs a-mute an-opt">
        and nothing is noticed.
      </text>

      <rect x={L + W - F_W} y={F_Y} width={F_W} height={F_H} rx={14} className="ap-out ap-out--no" />
      <circle cx={L + W - F_W + 34} cy={F_Y + 40} r={15} className="ap-no" />
      <path
        d={`M${L + W - F_W + 27} ${F_Y + 33} l14 14 M${L + W - F_W + 41} ${F_Y + 33} l-14 14`}
        className="ap-no-mark"
      />
      <text x={L + W - F_W + 24} y={F_Y + 88} className="a-text an-sm a-ink">
        Signals turn
      </text>
      <text x={L + W - F_W + 24} y={F_Y + 118} className="a-text an-tight a-mute">
        Refused.
      </text>
      <text x={L + W - F_W + 24} y={F_Y + 146} className="a-text an-tight a-mute">
        Tunnel up.
      </text>
      <text x={L + W - F_W + 24} y={F_Y + 116} className="a-text an-xs a-mute an-opt">
        The request is refused,
      </text>
      <text x={L + W - F_W + 24} y={F_Y + 140} className="a-text an-xs a-mute an-opt">
        the tunnel stays up, and
      </text>
      <text x={L + W - F_W + 24} y={F_Y + 164} className="a-text an-xs a-mute an-opt">
        the signal is named.
      </text>
    </svg>
  );
}
