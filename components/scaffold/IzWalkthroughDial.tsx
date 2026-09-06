"use client";

import { useEffect, useRef, useState } from "react";

/* ============================================================
   IzWalkthroughDial — the thirty minutes, drawn.

   The scaffold and industry pages close on a plain band: heading, one
   line, one button, and nothing on the right half of the wrap. The
   line promises "a 30-minute walkthrough", so the right half now holds
   the one thing that line describes — a stopwatch face in the site's
   line-art register: a hairline ring, sixty ticks, the half from 00 to
   30 filled in the accent, and one hand.

   ONE SHOT. When the band is reached the hand sweeps from 00 to 30 and
   the wedge fills behind it, 1.6 s, then everything holds. Reduced
   motion and phones get the finished face (the static-world rule the
   outcomes artifacts follow). No JS → finished face too: the `.in`
   class is a courtesy, not a dependency.

   Decorative: aria-hidden, the copy beside it says everything it says.
   Colour is tokens only, so it is right on paper and on dark.
   ============================================================ */

const C = 130; /* centre */
const R = 104; /* ring radius */

export function IzWalkthroughDial() {
  const ref = useRef<SVGSVGElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const ticks = Array.from({ length: 60 }, (_, i) => {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const major = i % 5 === 0;
    const r1 = R - (major ? 14 : 7);
    const x1 = C + Math.cos(a) * r1;
    const y1 = C + Math.sin(a) * r1;
    const x2 = C + Math.cos(a) * R;
    const y2 = C + Math.sin(a) * R;
    return (
      <line
        key={i}
        x1={x1.toFixed(2)}
        y1={y1.toFixed(2)}
        x2={x2.toFixed(2)}
        y2={y2.toFixed(2)}
        className={major ? "izwd-tick izwd-tick--major" : "izwd-tick"}
      />
    );
  });

  return (
    <svg
      ref={ref}
      viewBox="0 0 260 260"
      className={`izwd${seen ? " in" : ""}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* the wedge: a fat stroke on a half-radius circle is a pie slice;
          pathLength 100 makes the dash a percentage, 50 = thirty minutes */}
      <circle
        cx={C}
        cy={C}
        r={(R - 18) / 2}
        className="izwd-wedge"
        pathLength={100}
        transform={`rotate(-90 ${C} ${C})`}
      />
      <circle cx={C} cy={C} r={R} className="izwd-ring" />
      <circle cx={C} cy={C} r={R - 18} className="izwd-ring izwd-ring--inner" />
      {ticks}
      {/* quarter labels, outside the ring */}
      <text x={C} y={14} className="izwd-num" textAnchor="middle">
        00
      </text>
      <text x={252} y={C + 4} className="izwd-num" textAnchor="end">
        15
      </text>
      <text x={C} y={256} className="izwd-num" textAnchor="middle">
        30
      </text>
      <text x={8} y={C + 4} className="izwd-num" textAnchor="start">
        45
      </text>
      {/* the reading, in the half the wedge leaves empty so the hand
          never crosses it */}
      <text x={C - 46} y={C + 5} className="izwd-read" textAnchor="middle">
        30 MIN
      </text>
      {/* the hand: authored at 00, rotated to 30 by CSS */}
      <g className="izwd-hand">
        <line x1={C} y1={C + 16} x2={C} y2={C - (R - 26)} />
        <circle cx={C} cy={C} r={4.5} />
      </g>
      <circle cx={C} cy={C} r={1.6} className="izwd-pivot" />
    </svg>
  );
}

export default IzWalkthroughDial;
