"use client";

import { useEffect, useRef } from "react";

/* Arms a figure's motion only while it is on screen, by setting
   `data-live="1"` on it.

   TWO RULES COME WITH THIS HOOK, and both are house doctrine:

     1. Declare the animation INSIDE the live state
        (`[data-live="1"] .thing { animation: ... }`), never as
        `animation-play-state: paused` on the resting rule. A paused
        animation is still a composited layer on every one of these
        figures for the whole page's life.
     2. Reduced motion never arms at all. There is nothing to start:
        the resting pose is the whole figure, and every drawing here
        is readable without a single thing moving.

   Lifted out of IzQuantumCore, which had it inline, when the three
   diagrams needed the same behaviour. */
export function useLiveWhenSeen<T extends HTMLElement | SVGElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.setAttribute("data-live", "1");
        else el.removeAttribute("data-live");
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}
