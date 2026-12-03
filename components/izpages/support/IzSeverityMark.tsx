"use client";

/* ============================================================
   IzSeverityMark — P1 to P4 as one family of marks.

   The four levels are a scale, so the four marks are one drawing with
   something added at each step rather than four different pictures. A
   ticket is a source; severity is how far the noise it makes carries.
   P4 is a dot that nobody hears outside the room. P1 is the same dot
   broadcasting through three rings, and only P1 moves.

   Why rings and not bars, dials or a thermometer: bars count (and
   counting marks are what docs/no-index-numbers-rule.md is about),
   a dial implies a reading somebody took, and a thermometer implies a
   threshold. Loudness is the right metaphor, because the severity
   field is a claim about how many people can hear the problem.

   The mark never carries the level on its own — it sits beside the P1
   label it belongs to. It is there so the eye sorts the four rows
   before it reads any of them.
   ============================================================ */

const RINGS = [
  { r: 10.5, w: 2.4, o: 0.92 },
  { r: 15.5, w: 1.9, o: 0.58 },
  { r: 20, w: 1.5, o: 0.32 },
];

/** 1 is the loudest. */
export function IzSeverityMark({ level }: { level: 1 | 2 | 3 | 4 }) {
  /* P1 three rings, P2 two, P3 one, P4 none. The core is always the
     same disc: every severity is still a ticket. */
  const rings = 4 - level;

  return (
    <span className={`izsev izsev--p${level}`} aria-hidden="true">
      <svg viewBox="0 0 44 44" className="izsev-svg">
        {RINGS.slice(0, rings).map((ring, i) => (
          <circle
            key={ring.r}
            className={`izsev-ring izsev-ring--${i}`}
            cx="22"
            cy="22"
            r={ring.r}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={ring.w}
            opacity={ring.o}
          />
        ))}
        <circle cx="22" cy="22" r="5.4" fill="var(--accent)" />
      </svg>
    </span>
  );
}
