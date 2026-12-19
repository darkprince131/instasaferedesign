import type { ArtifactProps } from "./types";

/* T1 · Ledger plate — the /harvest-now-decrypt-later-protection assignment.

   WHAT THE THREE OUTCOMES SHARE IS THE HANDSHAKE, so the picture is a
   log of handshakes: one row per live session, with the key-exchange
   group each one actually negotiated.

   docs/three-outcomes-rule.md §1 lets a type repeat across clusters as
   long as the composition flips and it says something else.
   `/single-sign-on` runs a ledger of APPLICATIONS with entries struck
   out — removal. This one runs a ledger of SESSIONS with one row still
   on the old method — a migration caught mid-way, which is the honest
   picture of every estate that has started. No connecting lines.

   Parts, matching the outcome columns in order:
     0 the group column — the handshake changed, the protocol did not
     1 the hybrid rows — a recording of these opens to nothing
     2 the status strip — the log is the evidence

   GEOMETRY IS CHECKED, NOT EYEBALLED. Mono advance is ~10.4 units per
   character at 15px. Widest left label "kiosk-07 · legacy" is 17ch →
   84..261. Widest right value "X25519MLKEM768" is 14ch, right-anchored
   at 556 → 411..556. 150 units of clearance between the columns.
   Shorten a label rather than shrink the type if either moves. */

type Row = { label: string; group: string; hybrid: boolean };

const ROWS: Row[] = [
  { label: "sales-crm · tunnel", group: "X25519MLKEM768", hybrid: true },
  { label: "git · self-hosted", group: "X25519MLKEM768", hybrid: true },
  { label: "payroll · db", group: "X25519MLKEM768", hybrid: true },
  { label: "kiosk-07 · legacy", group: "X25519", hybrid: false },
];

const ROW_Y0 = 118;
const ROW_DY = 44;

export function KexLedger({ highlightIndex }: ArtifactProps) {
  return (
    <svg
      viewBox="0 0 640 360"
      className="iz-art"
      role="img"
      aria-label="A log of live sessions and the key exchange each negotiated, three hybrid and one still classical"
    >
      <rect x="60" y="30" width="520" height="300" rx="10" className="a-plate" />

      {/* the header rule, drawn in on reveal like every other plate */}
      <line x1="60" y1="84" x2="580" y2="84" className="a-line" data-draw pathLength={1} />
      <text x="84" y="66" className="a-text a-mute">
        session
      </text>
      {/* THE COLUMN IS PART 0. The claim above it is that the handshake
          can change without the protocol changing, and this column is
          where that shows: same sessions, same client, new value. */}
      <g data-part={0} data-on={highlightIndex === 0 || undefined}>
        <text x={556} y="66" textAnchor="end" className="a-text a-mute">
          key exchange
        </text>
      </g>

      {ROWS.map((r, i) => {
        const y = ROW_Y0 + i * ROW_DY;
        return (
          <g key={r.label} data-part={r.hybrid ? 1 : 0} data-on={highlightIndex === (r.hybrid ? 1 : 0) || undefined}>
            <text x="84" y={y} className={`a-text ${r.hybrid ? "a-ink" : "a-mute"}`}>
              {r.label}
            </text>
            <text x={556} y={y} textAnchor="end" className={`a-text ${r.hybrid ? "a-accent" : "a-mute"}`}>
              {r.group}
            </text>
            {/* the row's own hairline, so the plate reads as a table and
                not as a stack of captions */}
            <line x1="84" y1={y + 14} x2="556" y2={y + 14} className="a-line" opacity={0.45} />
          </g>
        );
      })}

      {/* THE STATUS STRIP IS PART 2 — the evidence claim. A count inside
          a depicted console surface, which docs/no-count-evidence-rule.md
          allows: it is a status cell, not an argument. */}
      <g data-part={2} data-on={highlightIndex === 2 || undefined}>
        <rect x="84" y="296" width="200" height="22" rx="5" className="a-chip" />
        <text x="96" y="311" className="a-text a-ink">
          4 live · 3 hybrid
        </text>
        <text x={556} y="311" textAnchor="end" className="a-text a-mute">
          exported hourly
        </text>
      </g>
    </svg>
  );
}
