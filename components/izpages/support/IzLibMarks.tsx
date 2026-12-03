"use client";

/* ============================================================
   IzLibMarks — the three places an answer is already written down,
   each drawn as a moving mark.

   One 56 x 56 frame per card, one idea per mark, and nothing in the
   frame that is not the thing the card links to: a manual whose page
   turns, a recording that plays, a piece of writing being read down.
   The motion is slow and it loops, because three of these sit in a row
   and three fast loops beside each other is a slot machine.

   Every keyframe set is in support.css under the same names, and all
   of them stop under prefers-reduced-motion with the mark left in its
   resting state — which in each case is the state that reads correctly
   standing still.

   These are geometry rather than icons from a set. An icon library has
   a book, a play button and a document; it does not have a book whose
   page turns, which is the difference between a label and a drawing.
   ============================================================ */

export type LibMark = "docs" | "play" | "article";

const S = {
  ink: "var(--izlm-ink)",
  soft: "var(--izlm-soft)",
  acc: "var(--accent)",
};

export function IzLibMark({ kind }: { kind: LibMark }) {
  return (
    <span className={`izlm izlm--${kind}`} aria-hidden="true">
      <svg viewBox="0 0 56 56" className="izlm-svg">
        {kind === "docs" ? (
          /* A manual, seen front on, with one page sliding out of it
             and back. Drawn as rectangles rather than as an open book:
             two facing leaves meeting at a curve lose their shape at
             44px, which is the size this runs at on a phone. */
          <>
            <rect
              className="izlm-docs-page"
              x="22"
              y="15"
              width="24"
              height="30"
              rx="3"
              fill="var(--surface)"
              stroke={S.acc}
              strokeWidth="3"
            />
            <rect x="11" y="11" width="27" height="34" rx="3" fill="var(--surface)" stroke={S.soft} strokeWidth="3" />
            <path d="M18 20 H31 M18 27 H31 M18 34 H26" fill="none" stroke={S.soft} strokeWidth="2.6" strokeLinecap="round" />
          </>
        ) : null}

        {kind === "play" ? (
          /* A screen with a play mark in it and a progress line under
             it. The line fills, which is the one thing a recording does
             that a page does not. */
          <>
            <rect x="7" y="12" width="42" height="29" rx="4" fill="none" stroke={S.soft} strokeWidth="3" />
            <path className="izlm-play-tri" d="M24 21.5 L35 27 L24 32.5 Z" fill={S.acc} />
            <rect x="7" y="47" width="42" height="3.4" rx="1.7" fill={S.soft} />
            <rect className="izlm-play-bar" x="7" y="47" width="42" height="3.4" rx="1.7" fill={S.acc} />
          </>
        ) : null}

        {kind === "article" ? (
          /* Lines of writing with a reading band travelling down them.
             The band is the accent and nothing else moves: a piece of
             writing is a thing you go down, at your own pace. */
          <>
            <rect x="9" y="12" width="29" height="5" rx="2.5" fill={S.ink} />
            {[24, 32, 40].map((y) => (
              <rect key={y} x="9" y={y} width={y === 40 ? 26 : 38} height="4" rx="2" fill={S.soft} />
            ))}
            <rect className="izlm-article-band" x="7" y="22" width="42" height="8" rx="4" fill={S.acc} opacity="0.22" />
          </>
        ) : null}
      </svg>
    </span>
  );
}
