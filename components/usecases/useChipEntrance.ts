"use client";

import { useReducedMotion, type MotionProps } from "framer-motion";

/* ============================================================
   useChipEntrance — the ring arrives, once.

   Eight scenes share one orbit, and a ring of six chips that is simply
   THERE when the reader scrolls to it reads as a static illustration —
   the eye takes it as a picture and moves on before it notices the
   chips are controls. Forty milliseconds apart is enough to say "these
   are six separate things and you can touch them" without becoming an
   animation the reader has to sit through.

   ONCE, AND ONLY ON THE WAY IN. viewport once:true, so scrolling back
   up past a scene does not replay it; a marketing page where the
   furniture re-assembles every time you pass it is a page nobody can
   read. Under prefers-reduced-motion the helper returns nothing at all
   — not a zero-duration animation, no props — so the chips render in
   their end state with no whileInView listener attached.

   It lives in its own file because every scene needs the identical
   numbers; a copy in eight files is eight chances for one of them to
   drift to 60 ms and nobody to notice.
   ============================================================ */

const EASE = [0.2, 0.7, 0.2, 1] as const;

export function useChipEntrance(): (i: number) => MotionProps {
  const reduce = useReducedMotion();
  return (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 6 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.04, duration: 0.28, ease: EASE },
        };
}
