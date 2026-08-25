import type { ArtifactProps } from "./types";

/* Session stream — every request in one session, re-decided.

   T11 (terminal transcript · "a decision happening") in ledger dress,
   per docs/three-outcomes-rule.md. It carries NO connecting lines,
   which is the point: the argument here is not a flow, it is a
   RUNNING TALLY. The same session, the same credential, the same
   machine, six requests — and the answer changes at 10:02:14 without
   anybody logging in again or an administrator touching anything.

   Cluster check: /device-posture-check uses the instrument cluster,
   /single-sign-on uses the ledger login, /device-binding has a
   bespoke roster. Nothing in this cluster is a transcript.

   Highlight map (hover an outcome column):
     0 the two refused rows + the closed-session plate
     1 the five signals that get scored on each request
     2 the ledger itself — the granted rows and their latencies

   GEOMETRY IS CHECKED, not eyeballed. Pill widths derive from their
   label (mono advance ≈ 0.60 × font-size), never hardcoded. Run the
   four browser passes after any move: text-vs-text, plate
   containment, mark collision, viewBox bounds. */

const LX = 16;
const LW = 612;
const RX = 660;
const RW = 334;
const ROW_TOP = 112;
const ROW_H = 68;

type Req = { t: string; res: string; sub: string; ok: boolean };

const REQS: Req[] = [
  { t: "09:41:12", res: "erp-core.acme.internal", sub: "tunnel open · 8 ms", ok: true },
  { t: "09:52:40", res: "reports-db.acme.internal", sub: "tunnel open · 6 ms", ok: true },
  { t: "09:58:03", res: "billing-portal.acme.co", sub: "tunnel open · 9 ms", ok: true },
  { t: "10:01:55", res: "erp-core.acme.internal", sub: "tunnel open · 7 ms", ok: true },
  { t: "10:02:14", res: "erp-core.acme.internal", sub: "device reported stolen", ok: false },
  { t: "10:02:41", res: "codebase.acme.internal", sub: "session already closed", ok: false },
];

const SIGNALS = ["Device health", "Location & velocity", "Behaviour", "Network & posture", "Session age & idle"];

/* mono advance is ~0.60 of the font size; the pill runs at 13px */
const pillW = (label: string) => label.length * 7.8 + 26;

function Row({ r, i }: { r: Req; i: number }) {
  const cy = ROW_TOP + i * ROW_H + ROW_H / 2;
  const label = r.ok ? "ALLOWED" : "DENIED";
  const w = pillW(label);
  const x2 = LX + LW - 24;
  return (
    <g>
      {i > 0 && <line x1={LX} y1={ROW_TOP + i * ROW_H} x2={LX + LW} y2={ROW_TOP + i * ROW_H} className="a-line" />}
      <text x={LX + 28} y={cy + 5} className="a-text a-mute ss-time">
        {r.t}
      </text>
      <text x={LX + 128} y={cy - 2} className="a-text a-ink ss-res">
        {r.res}
      </text>
      {/* the latency line is the smallest type in the picture and the
          first thing to go on a phone; the refusal reason is not — it is
          the row's whole point, so only the granted rows shed it */}
      <text x={LX + 128} y={cy + 20} className={`a-text a-mute ss-sub${r.ok ? " a-opt" : ""}`}>
        {r.sub}
      </text>
      <rect
        x={x2 - w}
        y={cy - 13}
        width={w}
        height={26}
        rx={5}
        className={r.ok ? "ss-pill-ok" : "ss-pill-no"}
      />
      <text x={x2 - w / 2} y={cy + 5} textAnchor="middle" className={`a-text ss-verdict ${r.ok ? "ss-ok" : "ss-no"}`}>
        {label}
      </text>
    </g>
  );
}

export function SessionStream({ highlightIndex }: ArtifactProps) {
  const on = (i: number) => (highlightIndex === i ? true : undefined);
  const granted = REQS.filter((r) => r.ok);
  const refused = REQS.filter((r) => !r.ok);

  return (
    <svg
      viewBox="0 0 1010 600"
      className="iz-art iz-art--ss"
      role="img"
      aria-label="One session's request ledger: four requests granted, then two refused after the device is reported stolen, with the five signals scored on every request"
    >
      {/* ============ the ledger ============ */}
      <g data-part={2} data-on={on(2)}>
        <text x={LX} y={40} className="a-text a-mute ss-label">
          ONE SESSION · 09:41 → 10:02
        </text>

        <rect x={LX + 8} y={72} width={LW} height={500} rx={14} className="z-gate-back" />
        <rect x={LX} y={64} width={LW} height={500} rx={14} className="a-plate ss-card" />

        <text x={LX + 28} y={96} className="a-text a-mute ss-col">
          TIME
        </text>
        <text x={LX + 128} y={96} className="a-text a-mute ss-col">
          RESOURCE REQUESTED
        </text>
        <text x={LX + LW - 24} y={96} textAnchor="end" className="a-text a-mute ss-col">
          VERDICT
        </text>
        <line x1={LX} y1={ROW_TOP} x2={LX + LW} y2={ROW_TOP} className="a-line" />

        {granted.map((r) => (
          <Row key={r.t} r={r} i={REQS.indexOf(r)} />
        ))}

        <line x1={LX} y1={520} x2={LX + LW} y2={520} className="a-line" />
        <text x={LX + 28} y={546} className="a-text a-mute ss-col">
          DECISIONS TAKEN
        </text>
        <text x={LX + LW - 24} y={546} textAnchor="end" className="a-text a-ink ss-total">
          1,284 · one per request
        </text>
      </g>

      {/* ============ the two refusals ============ */}
      <g data-part={0} data-on={on(0)}>
        {refused.map((r) => (
          <Row key={r.t} r={r} i={REQS.indexOf(r)} />
        ))}

        <rect x={RX} y={386} width={RW} height={178} rx={14} className="a-plate ss-closed" />
        <circle cx={RX + 52} cy={436} r={20} className="z-no-ring" />
        <path d={`M${RX + 44} 428 l16 16 M${RX + 60} 428 l-16 16`} className="z-no-x" />
        <text x={RX + 86} y={430} className="a-text a-ink ss-closed-h">
          Session closed
        </text>
        <text x={RX + 86} y={454} className="a-text a-mute ss-sub">
          10:02:14 · mid-request
        </text>
        <line x1={RX} y1={484} x2={RX + RW} y2={484} className="a-line" />
        <text x={RX + 28} y={514} className="a-text a-mute ss-note a-opt">
          Nothing was revoked by hand.
        </text>
        <text x={RX + 28} y={538} className="a-text a-mute ss-note a-opt">
          The next request simply failed.
        </text>
      </g>

      {/* ============ what gets scored, every time ============ */}
      <g data-part={1} data-on={on(1)}>
        <text x={RX} y={40} className="a-text a-mute ss-label">
          SCORED ON EVERY REQUEST
        </text>
        <rect x={RX} y={64} width={RW} height={290} rx={14} className="a-plate" />
        {SIGNALS.map((s, i) => {
          const cy = 104 + i * 50;
          return (
            <g key={s}>
              <circle cx={RX + 30} cy={cy} r={9} className="z-ok-ring" />
              <path d={`M${RX + 25} ${cy} l3.4 3.6 l6.8 -7.4`} className="z-ok-tick" />
              <text x={RX + 54} y={cy + 5} className="a-text a-ink ss-sig">
                {s}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
