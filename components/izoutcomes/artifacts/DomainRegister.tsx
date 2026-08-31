import type { ArtifactProps } from "./types";

/* /domain-joining · the register — built for the three outcomes on that
   page, which are all about ONE noun: the directory. Not the tunnel, not
   the laptop, not the join procedure. Each claim is a different part of
   the same register, which is why this is a plate and not a flowchart.

   THE SHARED NOUN IS THE DIRECTORY. Outcome one says objects arrive in it
   from anywhere; outcome two says policy keeps leaving it on schedule;
   outcome three says nothing on the internet can reach it. One table, no
   connecting lines — per docs/three-outcomes-rule.md, seven of the twelve
   types have none and those are the ones to favour.

     0 · joined from wherever the laptop was   the `from …` sub-line
     1 · policy still reaches the fleet        the right-hand value
     2 · the controller keeps no listener      the footer band

   WHY IT IS NOT IamDirectory. That artifact (same platform cluster) draws
   sources CONVERGING on a directory — a fan-in with wires. Repeating the
   shape here would make the cluster read as one diagram twice. This is
   the directory seen from inside instead: its own rows, nothing entering
   the frame.

   ▸ WHY EACH ROW IS TWO LINES, NOT FOUR COLUMNS ◂ It was four columns
   first, and that failed twice when measured rather than eyeballed.
   Mono advance with the 0.06em tracking is ~0.64em, so at 13 units
   "a home address · 2,140 km" runs 215 units and struck the next column.
   More importantly a four-column table cannot survive a phone: the type
   has to roughly double in the viewBox to stay legible at 334px, and
   nothing horizontal survives that. Stacking the origin under the object
   name halves the horizontal pressure, which is what lets the mobile
   size-up below work at all.

   MOBILE (illustrations.css, `.iz-art--djreg`). The type goes from 15 to
   26 viewBox units under 900px — 26 × 334/640 ≈ 13.6 CSS px, against the
   7.8px a 15-unit face would render at. Two labels carry `a-opt` and drop
   at that size because they no longer fit beside their right-hand
   neighbour: the `computer objects` caption and the footer's `inbound
   from the internet`. The accent stays, per the rule. */

type Row = { cn: string; from: string; policy: string };

const ROWS: Row[] = [
  { cn: "LAP-4471", from: "from a home address · 2,140 km", policy: "applied 14:02" },
  { cn: "LAP-4468", from: "from a home address · 380 km", policy: "applied 14:02" },
  { cn: "LAP-4402", from: "from the HQ desk it shipped to", policy: "applied 14:02" },
  { cn: "LAP-4390", from: "from a serviced office · 61 km", policy: "applied 14:02" },
];

const ON = (i: number, h: number | null) => (h === i ? true : undefined);

export function DomainRegister({ highlightIndex }: ArtifactProps) {
  return (
    <svg
      viewBox="0 0 640 470"
      className="iz-art iz-art--djreg"
      role="img"
      aria-label="A directory register: four computer objects, where each one joined from, and the policy each received — under a domain controller with no public listener"
    >
      <rect x="24" y="20" width="592" height="430" rx="10" className="a-plate" />

      {/* the plate is the directory itself, named once */}
      <text x="48" y="52" className="a-text a-mute">
        dc-01.corp.local
      </text>
      <text x="592" y="52" textAnchor="end" className="a-text a-mute a-opt">
        computer objects
      </text>
      <line x1="24" y1="70" x2="616" y2="70" className="a-line" data-draw pathLength={1} />

      {ROWS.map((r, i) => {
        const y = 108 + i * 78;
        return (
          <g key={r.cn}>
            <text x="48" y={y} className="a-text a-ink">
              {r.cn}
            </text>
            <g data-part={1} data-on={ON(1, highlightIndex)}>
              <text x="592" y={y} textAnchor="end" className="a-text a-allow">
                {r.policy}
              </text>
            </g>
            <g data-part={0} data-on={ON(0, highlightIndex)}>
              <text x="48" y={y + 30} className="a-text a-mute">
                {r.from}
              </text>
            </g>
          </g>
        );
      })}

      {/* the footer band — the only accent in the frame, because the
          claim that nothing on the internet can reach this plate is the
          one a reader is least willing to take on trust */}
      <g data-part={2} data-on={ON(2, highlightIndex)}>
        <line x1="24" y1="396" x2="616" y2="396" className="a-line" data-draw pathLength={1} />
        <text x="48" y="428" className="a-text a-mute a-opt">
          inbound from the internet
        </text>
        <text x="592" y="428" textAnchor="end" className="a-text a-accent">
          no public listener
        </text>
      </g>
    </svg>
  );
}
