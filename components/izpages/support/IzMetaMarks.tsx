"use client";

/* ============================================================
   IzMetaMarks — the three facts on a severity row, drawn.

   The class prefix is `izsmk`, not `izmm`: `.izmm` is already the nav's
   mega-menu panel, which carries `visibility: hidden` until it opens,
   and these marks inherited it and drew nothing.

   Each severity row carries the same three numbers: who is affected,
   when support answers first, and when it is fair to escalate. Set as
   six lines of label-and-value they were a block of text that nobody
   reads down four times, so each fact now gets a small mark beside it
   and the words stay as the exact answer underneath.

   TWO OF THE THREE ARE CONSTANT and one is not. The clock and the step
   are the same drawing on every row, because they only say which KIND
   of number follows. The reach mark changes: its lit count is how far
   the fault carries, from a whole site down to nobody blocked, so the
   four rows can be sorted by eye before a single value is read. That
   is the one thing a label cannot do.

   These are deliberately quieter than IzSeverityMark. That mark is the
   row's identity and is drawn in the accent; these sit inside the row
   and are drawn in the body colour, with the accent used only for the
   lit part of the reach. A second loud family on the same row would
   compete with the first.

   Nothing animates. Four rows times three marks is twelve moving
   things on one screen, and the page already carries a signature
   interactive further down.
   ============================================================ */

export type MetaMark = "reach" | "clock" | "step";

/* How many of the six dots are lit, by severity. P4 lights none: its
   own value reads "Nobody is blocked", and an empty field is the only
   drawing that says that.

   Six dots in two rows, not five figures in one. Human figures were
   the first attempt and they fused into one orange blob at 34px — a
   head and a pair of shoulders needs more room than a mark beside a
   label gets. A dot carries the same meaning and survives the size. */
const LIT = { 1: 6, 2: 4, 3: 2, 4: 0 } as const;

const FIELD = [
  [6, 7],
  [15, 7],
  [24, 7],
  [6, 17],
  [15, 17],
  [24, 17],
];

export function IzMetaMark({ kind, level }: { kind: MetaMark; level: 1 | 2 | 3 | 4 }) {
  return (
    <span className={`izsmk izsmk--${kind}`} aria-hidden="true">
      <svg viewBox="0 0 34 24" className="izsmk-svg">
        {kind === "reach" ? (
          /* Not a count of people — the value beside it already says "a
             team" or "a site". It is a bar chart you can read without a
             scale, and the four rows sort by eye before any of them is
             read. */
          <>
            {FIELD.map(([x, y], i) => (
              <circle key={`${x}-${y}`} className={`izsmk-dot ${i < LIT[level] ? "is-on" : ""}`} cx={x} cy={y} r="3.1" />
            ))}
          </>
        ) : null}

        {kind === "clock" ? (
          <>
            <circle cx="17" cy="12" r="8.4" fill="none" stroke="currentColor" strokeWidth="1.9" />
            <path
              d="M17 7.2 V12 L20.6 14.4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : null}

        {kind === "step" ? (
          /* Two steps and an arrow leaving the top of them: the rung
             above, which is the only move "escalate after" names. */
          <>
            <path d="M8 20 H14 V14 H20 V8" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
            <path
              d="M16.6 8.6 L20 4.2 L23.4 8.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : null}
      </svg>
    </span>
  );
}
