"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/* ============================================================
   useAutoAdvance — the scene that demonstrates itself.

   The argument of a use-case scene is a change of state (a tab opens,
   a tile lights). A reader who never moves the cursor has to see that
   change happen, so the scene drives itself. Three conditions gate it,
   and all three are about not stealing attention:

   1. IN VIEW. An IntersectionObserver on the ref this hook returns.
      A timer running against a scene three screens down burns battery
      and, worse, means the reader arrives mid-argument at a random
      tab instead of at the beginning.
   2. NOT PAUSED. The caller pauses on hover and focus. The moment
      someone reaches for the thing, it stops moving under them.
   3. NOT REDUCED-MOTION. Under `prefers-reduced-motion` the timer
      never starts, so the scene is whatever its initial index is —
      static, complete, no missing copy.

   THE TIMER IS A TIMEOUT, NOT AN INTERVAL, and its effect lists
   `index` as a dependency. That is the whole reset mechanism: any
   call to setIndex re-runs the effect, cancels the pending timeout
   and schedules a fresh full interval. A click does not land halfway
   through a tick and get yanked forward 300 ms later.
   ============================================================ */

export type AutoAdvance = {
  /** attach to the element whose visibility gates the timer */
  ref: React.RefObject<HTMLDivElement | null>;
  index: number;
  /** select an index and restart the interval from now */
  setIndex: (i: number) => void;
  pause: () => void;
  resume: () => void;
  /**
   * IS THIS SCENE ALLOWED TO MOVE BY ITSELF RIGHT NOW — in view, not
   * hovered, not reduced-motion. Some scenes have an ambient loop that
   * is not the selection: SRA-01's log timestamp, SRA-03's stream.
   * Those have to obey exactly the same three conditions as the
   * advance, so the conditions are published rather than recomputed
   * (a second IntersectionObserver in the scene would drift from this
   * one's threshold and pause on a different hover).
   *
   * Deliberately independent of `enabled`: SRA-03 turns the advance
   * off — its chips are filters the reader sets — and still needs to
   * know when its stream may run.
   */
  live: boolean;
};

export function useAutoAdvance(count: number, intervalMs: number, enabled = true): AutoAdvance {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [index, setIndexState] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      /* no observer (older engine, or the ref never landed): fall back to
         "always in view" rather than to a scene that never moves */
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!enabled || reduced || paused || !inView || count < 2) return;
    const t = window.setTimeout(() => {
      setIndexState((i) => (i + 1) % count);
    }, intervalMs);
    return () => window.clearTimeout(t);
    /* `index` is deliberately a dependency — see the block comment */
  }, [enabled, reduced, paused, inView, count, intervalMs, index]);

  const setIndex = useCallback((i: number) => setIndexState(i), []);
  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);

  return { ref, index, setIndex, pause, resume, live: inView && !paused && !reduced };
}
