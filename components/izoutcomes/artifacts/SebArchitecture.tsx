import type { ArtifactProps } from "./types";

/* Secure browser architecture — the governed window and everything
   that stands between it and the outside.

   Drawn from the user's reference board (2026-09-06): the browser in
   the middle with three application cards and one upload refused; a
   ring of in-session controls above it, each on a leader; the inbound
   filters down the left; the endpoint promises down the right.

   Parts: 0 the in-session controls (the arc) · 1 the session itself
   (the window and its refused upload) · 2 the endpoint (right column:
   any device, no agent, always current). No connecting arrows
   between the columns — the leaders belong to their labels, and the
   dashed refused box is the only "wire". */

const RING = [
  { x: 150, y: 74, label: "Clipboard" },
  { x: 250, y: 48, label: "Download" },
  { x: 350, y: 40, label: "Upload" },
  { x: 450, y: 48, label: "Print" },
  { x: 550, y: 74, label: "Watermark" },
  { x: 630, y: 118, label: "Screenshot" },
];
const LEFT = [
  { y: 168, label: "URL filtering" },
  { y: 226, label: "Safe browsing" },
  { y: 284, label: "TLS inspection" },
];
const RIGHT = [
  { y: 168, label: "Any device" },
  { y: 226, label: "No agent" },
  { y: 284, label: "Always current" },
];

function Node({ x, y, label, anchor = "middle", dy = 30 }: { x: number; y: number; label: string; anchor?: "start" | "middle" | "end"; dy?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="13" className="a-chip" />
      <circle cx={x} cy={y} r="4" className="a-dot-out" />
      <text x={x} y={y + dy} className="a-text a-mute a-opt" textAnchor={anchor} style={{ fontSize: 11 }}>
        {label}
      </text>
    </g>
  );
}

export function SebArchitecture({ highlightIndex }: ArtifactProps) {
  const on = (i: number) => highlightIndex === i || undefined;
  return (
    <svg viewBox="-60 0 820 400" className="iz-art" role="img" aria-label="A governed browser window with a ring of in-session controls above it, inbound filters on the left and the endpoint promises on the right">
      {/* ---------- part 0: the in-session controls ---------- */}
      <g data-part={0} data-on={on(0)}>
        <path d="M150 74 Q350 -10 550 74" className="a-orbit" data-draw pathLength={1} />
        <path d="M550 74 Q610 90 630 118" className="a-orbit" data-draw pathLength={1} />
        {RING.map((n) => (
          <line key={n.label} x1={n.x} y1={n.y + 13} x2={n.x} y2={130} className="a-line" data-draw pathLength={1} />
        ))}
        {RING.map((n) => (
          <Node key={n.label} x={n.x} y={n.y} label={n.label} dy={-20} />
        ))}
        <text x="350" y="118" className="a-text a-accent" textAnchor="middle" style={{ fontSize: 11 }}>
          in-session controls
        </text>
      </g>

      {/* ---------- part 1: the session ---------- */}
      <g data-part={1} data-on={on(1)}>
        <rect x="210" y="130" width="300" height="230" rx="10" className="a-plate" />
        {/* tab strip + address */}
        <line x1="210" y1="160" x2="510" y2="160" className="a-line" data-draw pathLength={1} />
        <circle cx="226" cy="145" r="3" className="a-dot-out" />
        <circle cx="238" cy="145" r="3" className="a-dot-out" />
        <circle cx="250" cy="145" r="3" className="a-dot-out" />
        <rect x="266" y="138" width="120" height="14" rx="4" className="a-chip" />
        <text x="274" y="148.5" className="a-text a-mute" style={{ fontSize: 9 }}>
          secure-app.example.com
        </text>
        {/* sidebar */}
        <line x1="240" y1="160" x2="240" y2="360" className="a-line" data-draw pathLength={1} />
        {[184, 208, 232, 256].map((y) => (
          <rect key={y} x="219" y={y - 6} width="12" height="12" rx="3" className="a-chip" />
        ))}
        {/* cards */}
        <rect x="256" y="176" width="112" height="70" rx="6" className="a-chip" />
        <rect x="382" y="176" width="112" height="70" rx="6" className="a-chip" />
        <rect x="256" y="262" width="112" height="70" rx="6" className="a-chip" />
        <text x="266" y="194" className="a-text a-ink" style={{ fontSize: 10 }}>
          Finance report
        </text>
        <text x="392" y="194" className="a-text a-ink" style={{ fontSize: 10 }}>
          Customers
        </text>
        <text x="266" y="280" className="a-text a-ink" style={{ fontSize: 10 }}>
          Strategy deck
        </text>
        {[206, 218, 230].map((y) => (
          <line key={y} x1="266" y1={y} x2={266 + 40 + (y % 3) * 12} y2={y} className="a-line a-hair" />
        ))}
        {[206, 218, 230].map((y) => (
          <line key={y} x1="392" y1={y} x2={392 + 50 + (y % 5) * 6} y2={y} className="a-line a-hair" />
        ))}
        {[292, 304].map((y) => (
          <line key={y} x1="266" y1={y} x2={266 + 60} y2={y} className="a-line a-hair" />
        ))}
        {/* the refused upload */}
        <rect x="382" y="262" width="112" height="70" rx="6" className="a-unreachable" />
        <path d="M438 296v-16m0 0l-6 6m6-6l6 6" className="a-x" />
        <text x="438" y="316" className="a-text a-deny" style={{ fontSize: 9.5 }} textAnchor="middle">
          upload blocked
        </text>
        <text x="438" y="327" className="a-text a-mute" style={{ fontSize: 8.5 }} textAnchor="middle">
          by policy
        </text>
        <text x="350" y="384" className="a-text a-mute a-opt" textAnchor="middle">
          the governed session
        </text>
      </g>

      {/* ---------- inbound filters (left, part of the session's world) ---------- */}
      <g data-part={1} data-on={on(1)}>
        {LEFT.map((n) => (
          <g key={n.label}>
            <line x1="120" y1={n.y} x2="210" y2={n.y} className="a-line" data-draw pathLength={1} />
            <circle cx={100} cy={n.y} r="13" className="a-chip" />
            <circle cx={100} cy={n.y} r="4" className="a-dot-out" />
            <text x={80} y={n.y + 4} className="a-text a-mute a-opt" textAnchor="end" style={{ fontSize: 11 }}>
              {n.label}
            </text>
          </g>
        ))}
      </g>

      {/* ---------- part 2: the endpoint ---------- */}
      <g data-part={2} data-on={on(2)}>
        {RIGHT.map((n) => (
          <g key={n.label}>
            <line x1="510" y1={n.y} x2="586" y2={n.y} className="a-line" data-draw pathLength={1} />
            <circle cx={606} cy={n.y} r="13" className="a-chip" />
            <circle cx={606} cy={n.y} r="4" className="a-dot-in" />
            <text x={626} y={n.y + 4} className="a-text a-mute a-opt" textAnchor="start" style={{ fontSize: 11 }}>
              {n.label}
            </text>
          </g>
        ))}
        <text x="606" y="330" className="a-text a-accent a-opt" textAnchor="middle">
          the endpoint
        </text>
      </g>
    </svg>
  );
}
