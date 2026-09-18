"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Analytics — the one place the site talks to the GTM dataLayer.
 *
 * WHY A MODULE AND NOT A PUSH AT EACH CALL SITE. There were exactly two
 * dataLayer pushes on this site before this file existed, and they lived
 * inside the demo form. Every new event added inline is another place that
 * can misspell a key, forget the `event` property, or push before the array
 * exists. One typed door costs nothing and keeps the container's variables
 * honest.
 *
 * NO CONSENT GATE HERE, deliberately. Pushing to the dataLayer is not
 * tracking — it is telling the container that something happened. Whether
 * that turns into a hit is decided by Google Consent Mode inside the
 * container (see components/consent/GatedScripts.tsx). Gating the push as
 * well would double-gate consented visitors and, worse, would silently
 * break the modeled counts Consent Mode exists to produce.
 */

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Push a named event with its parameters. Safe before gtm.js has loaded —
    the container replays whatever is already in the array. */
export function track(event: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/* ============================================================
   Interactive product demos — the strongest intent signal here.

   The site has hands-on experiences no competitor site has: the secure
   browser sandbox, the Windows-login MFA walkthrough, the endpoint
   controls desk, the stolen-laptop demo, the draw-a-zero. Someone who
   works one of these through is far closer to buying than someone who
   scrolled to 90%, and until now none of it was measured at all.

   Two events:

     demo_sim_start     first real interaction inside the simulator
     demo_sim_complete  the simulator reached the thing it exists to show

   START IS GENERIC, BY DESIGN. It fires on the first pointer or key
   event inside the simulator's own root element, so every simulator
   gets it from one hook call and nobody has to decide which control
   counts as "starting". A hover does not count, because a hover is not
   a decision.

   COMPLETE IS EXPLICIT, ALSO BY DESIGN. Each simulator knows its own
   terminal state — access granted, the policy block shown, the zero
   closed — and calls `complete()` there. There is no generic definition
   of "finished" for a sandbox, and inventing one would produce a number
   that looks like intent and is not.

   Both fire AT MOST ONCE per mount. A visitor who plays with the
   simulator for ten minutes is one engaged visitor, not forty events.
   ============================================================ */

export interface SimTelemetry<T extends HTMLElement = HTMLDivElement> {
  /**
   * Attach to the simulator's root element: `ref={sim.ref}`.
   *
   * A CALLBACK REF, not a ref object, so it composes. Several of these
   * simulators already keep a ref on their root for scroll pinning or
   * measurement, and React allows one `ref` prop per element — a
   * callback lets a component keep its own and still hand the node here:
   *
   *   ref={(el) => { mine.current = el; sim.ref(el); }}
   */
  ref: (node: T | null) => void;
  /** Call at the simulator's terminal state. Gives `demo_sim_complete`. */
  complete: (outcome?: string) => void;
}

export function useSimTelemetry<T extends HTMLElement = HTMLDivElement>(
  simName: string,
): SimTelemetry<T> {
  const started = useRef(false);
  const completed = useRef(false);
  const detach = useRef<(() => void) | null>(null);
  const name = useRef(simName);
  name.current = simName;

  const ref = useCallback((node: T | null) => {
    detach.current?.();
    detach.current = null;
    if (!node) return;

    const onFirstInteraction = () => {
      if (started.current) return;
      started.current = true;
      track("demo_sim_start", {
        sim_name: name.current,
        page_location: window.location.pathname,
      });
    };

    /* Capture phase, so a control that stops propagation — several of
       these simulators do — cannot swallow the first interaction. */
    const opts = { capture: true } as const;
    node.addEventListener("pointerdown", onFirstInteraction, opts);
    node.addEventListener("keydown", onFirstInteraction, opts);
    detach.current = () => {
      node.removeEventListener("pointerdown", onFirstInteraction, opts);
      node.removeEventListener("keydown", onFirstInteraction, opts);
    };
  }, []);

  useEffect(() => () => detach.current?.(), []);

  const complete = useCallback(
    (outcome?: string) => {
      if (completed.current) return;
      completed.current = true;
      /* A simulator can reach its payoff without our pointer listener
         having seen anything — an autoplaying step, a keyboard path
         through a portal. Emit the start first so the funnel never shows
         more completions than starts. */
      if (!started.current) {
        started.current = true;
        track("demo_sim_start", {
          sim_name: simName,
          page_location: window.location.pathname,
        });
      }
      track("demo_sim_complete", {
        sim_name: simName,
        page_location: window.location.pathname,
        ...(outcome ? { sim_outcome: outcome } : null),
      });
    },
    [simName],
  );

  return { ref, complete };
}
