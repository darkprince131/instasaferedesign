"use client";

import { useEffect, useRef } from "react";

/* ============================================================
   useLiveWhenSeen — the house motion gate, in one place.

   Returns a ref. Put it on the root of anything that loops, and
   declare the animation in CSS INSIDE `[data-live="1"]`:

     .thing[data-live="1"] .part { animation: … infinite; }

   Declaring it inside the live state rather than pausing it outside
   means leaving the viewport REMOVES the animation, so the element
   returns to its authored resting pose instead of freezing wherever
   it happened to be. That is the same contract the lab's 00an and
   00ba sections describe, and it is why every element's un-animated
   state has to already be its correct still.

   Three things it guarantees:

     · reduced motion never arms, so the attribute is never written
       and the CSS inside it never applies;
     · no IntersectionObserver means `data-live="1"` once and done,
       so an old browser gets motion rather than a dead element;
     · the element is fully rendered without JavaScript. This gates
       motion only, never visibility — a component that hides itself
       until an observer fires is one failed observer away from a
       blank section.

   `rootMargin` starts the loop just before the element is reachable,
   so it is already in motion by the time it is worth looking at.
   ============================================================ */
export function useLiveWhenSeen<T extends HTMLElement>(rootMargin = "80px") {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.live = "1";
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.live = entry.isIntersecting ? "1" : "0";
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return ref;
}
