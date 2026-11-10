"use client";

import { useId } from "react";

import { useLiveWhenSeen } from "./useLiveWhenSeen";

/* ============================================================
   IzCodeTarget — "Your code platform is a prime target."

   A pulse leaves the centre of the field. When it reaches a corner,
   the alert waiting there pops in. It holds, it goes, and the next
   pulse is already on its way. Four alerts, then the loop restarts.

   THE PULSE IS THE MECHANISM, not decoration. In the reference
   recording a red ring expands from the middle of the board and each
   advisory lands as it passes — which is the honest shape of the
   argument underneath: these do not arrive because you did
   something, they arrive on their own schedule, and the only
   variable is whether you have patched before the next one.

   ▸ ONE AT A TIME, NEVER IN THE SAME PLACE ◂ each card pops, holds
   and vanishes. Consecutive cards may overlap in TIME by about a
   second, which is what keeps the board from reading as four
   separate animations, but never in POSITION — the four slots are
   fixed at four corners and no two are ever lit on top of each
   other.

   ▸ EVERY ALERT IS A REAL CITED FACT ◂ the CVE numbers, the 86,000
   and the 88% are the page's own claims. A fake incident board on a
   security page is the one decoration that costs credibility. The
   avatar slot carries the SOURCE'S MARK rather than a person's face,
   because the source of "CVE-2026-110264" is GitLab, not somebody —
   a human portrait next to a CVE would be inventing an author.

   ▸ ONE TIMELINE, FOUR OFFSETS ◂ every pulse and every card runs the
   same keyframes over `--loop` and differs only by
   `animation-delay`. There is no master clock to drift from.
   ============================================================ */

type Alert = {
  chip: string;
  title: string;
  sev: string;
  tone: "critical" | "high";
  scope: string;
  body: string;
  /** which corner it occupies — fixed, so two can never collide */
  at: "tl" | "tr" | "bl" | "br";
  /** the mark in the avatar slot: a file in /public/logos/integrations */
  mark?: string;
  markAlt: string;
};

const ALERTS: Alert[] = [
  {
    chip: "new advisory",
    title: "Unauthenticated code execution",
    sev: "Critical",
    tone: "critical",
    scope: "gitlab",
    body: "CVE-2026-110264, October 2026. Rated 10 out of 10. No login needed to run code on the server.",
    at: "tl",
    mark: "gitlab",
    markAlt: "GitLab",
  },
  {
    chip: "still unpatched",
    title: "88% of servers behind the fix",
    sev: "High",
    tone: "high",
    scope: "ghes",
    body: "Weeks after a critical GitHub Enterprise Server fix in March 2026, per researchers at Wiz.",
    at: "tr",
    mark: "github",
    markAlt: "GitHub",
  },
  {
    chip: "exposed surface",
    title: "86,000+ servers answer the internet",
    sev: "High",
    tone: "high",
    scope: "public scan",
    body: "Every one of them reachable by anybody who has read the same advisory you have.",
    at: "bl",
    markAlt: "Public scan",
  },
  {
    chip: "credential abuse",
    title: "A token presented from another country",
    sev: "Critical",
    tone: "critical",
    scope: "cloud",
    body: "A leaked token or SSH key carries no idea of where it is being used from. It simply works.",
    at: "br",
    markAlt: "Cloud subscription",
  },
];

/** Seconds. `HOLD` is how long a card stays up and `STEP` the gap
    between arrivals; HOLD > STEP by the one second of overlap the
    brief allows. `LEAD` is how long the pulse travels before the card
    it is carrying appears. */
const STEP = 3;
const HOLD = 3.6;
const LEAD = 0.5;
const LOOP = STEP * ALERTS.length;

/* The rings. A rounded hexagon rather than a circle: a circle reads
   as a radar sweep, which would promise a scan nothing here is
   doing. Drawn once and scaled, so three rings cannot drift out of
   concentric. */
const HEX = "M300 56 L512 178 L512 422 L300 544 L88 422 L88 178 Z";

/* Fixed, never random — a Math.random() here is a hydration mismatch
   and the composition is a composition. */
const MARKS: [number, number][] = [
  [92, 118], [470, 96], [196, 68], [546, 206], [60, 300],
  [540, 404], [132, 470], [430, 516], [300, 572], [372, 130],
];

export function IzCodeTarget() {
  const root = useLiveWhenSeen<HTMLDivElement>();
  /* Filter ids are document-global; a second board on a page would
     otherwise repaint the first one's blur. */
  const uid = useId().replace(/:/g, "");

  return (
    <div
      className="izct"
      ref={root}
      style={{
        ["--step" as string]: `${STEP}s`,
        ["--hold" as string]: `${HOLD}s`,
        ["--lead" as string]: `${LEAD}s`,
        ["--loop" as string]: `${LOOP}s`,
      }}
    >
      <ul className="izct-sr">
        {ALERTS.map((a) => (
          <li key={a.chip}>
            {a.chip}: {a.title}. {a.sev}, {a.scope}. {a.body}
          </li>
        ))}
      </ul>

      <div className="izct-stage" aria-hidden="true">
        <svg className="izct-field" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            {/* The pulse is a THICK HEXAGON STROKE, blurred — a band of
                light with a soft gradient on both edges, not a drawn
                ring. A 2px stroke was the first attempt and it read as
                a circle being drawn; what the reference actually does
                is push a luminous mass outward. The blur is what makes
                it a glow rather than a fat outline. */}
            <filter id={`izct-soft-${uid}`} x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="30" />
            </filter>
          </defs>

          {[1, 0.78, 0.56].map((k, i) => (
            <path
              key={k}
              className="izct-ring"
              style={{ ["--i" as string]: i }}
              d={HEX}
              transform={`translate(300 300) scale(${k}) translate(-300 -300)`}
            />
          ))}

          {MARKS.map(([x, y]) => (
            <path
              key={`${x}-${y}`}
              className="izct-mark"
              d={`M${x} ${y - 5} L${x + 5} ${y + 4} L${x - 5} ${y + 4} Z`}
            />
          ))}

          {/* THE PULSE. One band per alert, released a STEP after the
              one before it, growing from the middle of the board and
              fading as it goes. The card it is carrying appears LEAD
              seconds later, which is when the band reaches that
              corner.

              It scales rather than animating its radius: the stroke
              scales with it, so the band thickens as it travels, which
              is what the reference does and what a spreading wave
              looks like. It is also the only version of this that
              composites. */}
          {ALERTS.map((a, i) => (
            <g
              key={`p${a.chip}`}
              className="izct-pulse"
              style={{ ["--i" as string]: i }}
              filter={`url(#izct-soft-${uid})`}
            >
              <path d={HEX} />
            </g>
          ))}

          {/* the ember the pulses leave from */}
          <circle className="izct-core" cx="300" cy="300" r="7" />
        </svg>

        <ul className="izct-alerts">
          {ALERTS.map((a, i) => (
            <li
              key={a.chip}
              className="izct-alert"
              data-at={a.at}
              style={{ ["--i" as string]: i }}
            >
              <span className="izct-chip">{a.chip}</span>
              <div className="izct-card" data-tone={a.tone}>
                <p className="izct-card-top">
                  <span className="izct-card-mark">
                    {a.mark ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={`/logos/integrations/${a.mark}.svg`} alt="" loading="lazy" />
                    ) : (
                      <i aria-hidden="true" />
                    )}
                  </span>
                  <b>{a.markAlt}</b>
                  <i>{a.scope}</i>
                </p>
                <p className="izct-card-h">{a.title}</p>
                <p className="izct-card-meta">
                  <b>{a.sev}</b>
                </p>
                <p className="izct-card-b">{a.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
