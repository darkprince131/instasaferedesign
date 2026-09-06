"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/* ============================================================
   UcPip — a decision that has not landed yet, made visible.

   Every other verdict in the kit is instantaneous: a row says `allow`
   or it says `not visible`, and it was true before the reader arrived.
   Two scenes need the other kind. TPA-04's extension is REQUESTED and
   somebody has to say yes, so there is a second and a half where the
   honest answer is "waiting on alen.joseph" — and a panel that jumped
   straight from a button press to `approved` would be claiming that
   approval is free. TPA-03's absent hosts need the mirror of that: a
   state that never resolves, because nothing is there to resolve it.

   SO PENDING IS THE ONLY ONE THAT MOVES. It breathes between 0.55 and
   1 over 1.6 s — slow enough to read as waiting rather than as an
   alarm — and every settled state is still. Under reduced motion the
   loop never starts and the pip is simply present at full opacity,
   which is a true statement about the state rather than a frozen
   animation.

   THE POP-IN IS KEYED ON THE STATE, not on mount, so a pip that goes
   pending → approved replaces itself with a spring instead of
   swapping a word inside a box the reader has stopped looking at.
   `missing` is the odd one out and carries a dashed border: dashed is
   already this kit's spelling for "there is no door here", in the
   absent rows and the absent chips, so the pip inherits it rather than
   inventing a second vocabulary for the same idea.
   ============================================================ */

export type UcPipState = "pending" | "approved" | "denied" | "expired" | "missing";

type Props = {
  state: UcPipState;
  label: string;
};

const SPRING = { type: "spring" as const, stiffness: 400, damping: 28 };

export function UcPip({ state, label }: Props) {
  const reduce = useReducedMotion();
  const pulsing = state === "pending" && !reduce;

  return (
    <span className="uc-pip-slot">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          className="uc-pip"
          data-s={state}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.12 } }}
          transition={reduce ? { duration: 0 } : SPRING}
        >
          <motion.span
            className="uc-pip-inner"
            animate={pulsing ? { opacity: [0.55, 1, 0.55] } : { opacity: 1 }}
            transition={
              pulsing
                ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0 }
            }
          >
            <i className="uc-pip-dot" aria-hidden="true" />
            {label}
          </motion.span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
