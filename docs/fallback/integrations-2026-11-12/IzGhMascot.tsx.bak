"use client";

import { useEffect, useId, useRef } from "react";

/* ============================================================
   IzGhMascot — the GitHub mark as a fake-3D medallion, hovering in
   the hero's right column, swaying, lit orange.

   "Fake 3D": no WebGL, no renderer, no model. One silhouette drawn
   many times. Depth is a stack of offset copies of the SAME path
   running down-right; the bevel is a thick stroke clipped to the
   inside of the silhouette and painted with a top-left-to-
   bottom-right gradient, so one element gives a lit edge and a
   shaded edge at once. Everything else is a blur filter.

   WHOSE MARK THIS IS. The silhouette is GitHub's own, from
   public/logos/integrations/github.svg, recoloured to the site
   accent and given depth. It identifies the product the page is
   about, which is the only reason it is here. Both GitHub pages
   carry the trademark line; GitHub's brand guidance asks that the
   mark not be recoloured or modified, so if that matters for this
   placement the fix is `--ghm-face` and friends, not the geometry.

   WHY THE LIGHT COMES FROM THE TOP LEFT. Because it does everywhere
   else on the site: `--panel-sh` and every plate shadow in the
   system fall down-right. A mascot lit from the other side reads as
   a sticker dropped onto the page.

   ▸ DECORATIVE ◂ `aria-hidden`. The h1 two columns away already
   says GitHub; a second announcement of the same word is noise.

   ▸ NOT A CONTROL ◂ nothing here is clickable, and
   `pointer-events: none` keeps it from eating a stray click meant
   for the hero's buttons. docs feedback_interaction_placement keeps
   heavy interactives out of a hero; this stays an ornament.
   ============================================================ */

/* The Invertocat silhouette, exactly as it sits in
   public/logos/integrations/github.svg — one evenodd path on a 1024
   box. Kept inline rather than fetched: it is the thing being
   extruded eighteen times, and a network round trip for the hero's
   largest object is a round trip the first paint waits on. */
const MARK =
  "M512 0C229.12 0 0 229.12 0 512c0 226.56 146.56 417.92 350.08 485.76 25.6 4.48 35.2-10.88 35.2-24.32 0-12.16-.64-52.48-.64-95.36-128.64 23.68-161.92-31.36-172.16-60.16-5.76-14.72-30.72-60.16-52.48-72.32-17.92-9.6-43.52-33.28-.64-33.92 40.32-.64 69.12 37.12 78.72 52.48 46.08 77.44 119.68 55.68 149.12 42.24 4.48-33.28 17.92-55.68 32.64-68.48-113.92-12.8-232.96-56.96-232.96-252.8 0-55.68 19.84-101.76 52.48-137.6-5.12-12.8-23.04-65.28 5.12-135.68 0 0 42.88-13.44 140.8 52.48 40.96-11.52 84.48-17.28 128-17.28s87.04 5.76 128 17.28c97.92-66.56 140.8-52.48 140.8-52.48 28.16 70.4 10.24 122.88 5.12 135.68 32.64 35.84 52.48 81.28 52.48 137.6 0 196.48-119.68 240-233.6 252.8 18.56 16 34.56 46.72 34.56 94.72 0 68.48-.64 123.52-.64 140.8 0 13.44 9.6 29.44 35.2 24.32C877.44 929.92 1024 737.92 1024 512 1024 229.12 794.88 0 512 0";

/* The extrusion. 18 copies at 4 user units apart is 72 units of depth
   on a 1024-unit mark: thick enough to read as a slab at hero size,
   thin enough that the eye holes still line up as holes rather than
   as two dark tunnels. The last four are darker, which is the only
   ambient occlusion this needs. */
const DEPTH = 18;
const STEP = 4;
const DARK_TAIL = 4;

/* THE LOOP ONLY EXISTS WHILE THE MARK IS ON SCREEN.

   The hero is about 920px of a page that runs past 16,000px, so for
   roughly 95% of a reader's scroll these three animations were still
   running on an element nowhere near the viewport — and one of them
   drives `opacity` on a group behind a 38-unit Gaussian blur, which
   re-runs the blur every frame rather than compositing a cached
   layer.

   `data-live` is read by github.css, where the animations are
   DECLARED INSIDE the live state rather than paused outside it. That
   is the house contract (see the lab's 00an / 00ba): a paused
   animation freezes the element wherever it happened to be, while a
   removed one returns it to its authored resting pose — which is the
   same pose the reduced-motion and no-JS paths already render.

   Motion is the only thing gated. The mark is fully drawn without
   JavaScript. */
function useLiveWhenSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    /* Reduced motion never arms: there is nothing to start. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* No observer, no gating — an old browser gets the old behaviour
       rather than a mark that never moves. */
    if (!("IntersectionObserver" in window)) {
      el.dataset.live = "1";
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.live = entry.isIntersecting ? "1" : "0";
      },
      /* Start it just before it is reachable, so it is already in
         motion by the time it is worth looking at. */
      { rootMargin: "120px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}

export function IzGhMascot() {
  const root = useLiveWhenSeen<HTMLDivElement>();
  /* The component is mounted once today, but ids in a <defs> are
     document-global: a second instance anywhere on the page would
     silently repaint the first one's clip and gradients. */
  const uid = useId().replace(/:/g, "");
  const id = (k: string) => `ghm-${k}-${uid}`;

  return (
    <div className="izghm" ref={root} aria-hidden="true">
      <svg
        className="izghm-svg"
        viewBox="-100 -100 1300 1420"
        xmlns="http://www.w3.org/2000/svg"
        role="presentation"
        focusable="false"
      >
        <defs>
          {/* The one path everything else references. No fill or
              stroke here, so each <use> can set both. */}
          <path id={id("p")} d={MARK} fillRule="evenodd" clipRule="evenodd" />

          <clipPath id={id("clip")}>
            <use href={`#${id("p")}`} />
          </clipPath>

          {/* The top face: bright at the crown, settling to the base
              accent, then a shade darker where the slab turns away. */}
          <linearGradient id={id("face")} x1="0.12" y1="0" x2="0.72" y2="1">
            <stop offset="0" stopColor="var(--ghm-hi)" />
            <stop offset="0.46" stopColor="var(--ghm-face)" />
            <stop offset="1" stopColor="var(--ghm-face-lo)" />
          </linearGradient>

          {/* THE BEVEL, in one element. A thick stroke on the
              silhouette, clipped so only its inner half survives,
              painted light where the light is and dark where it is
              not. Two rims, one node, and they can never drift out
              of register with each other. */}
          <linearGradient id={id("rim")} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="var(--ghm-lit)" />
            <stop offset="0.42" stopColor="var(--ghm-lit-0)" />
            <stop offset="0.6" stopColor="var(--ghm-shade-0)" />
            <stop offset="1" stopColor="var(--ghm-shade)" />
          </linearGradient>

          {/* Generous filter regions. The default -10%/+20% box clips
              a blur this wide and leaves a visible square edge on the
              glow, which is the one artefact that gives the trick
              away. */}
          <filter id={id("glow")} x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="38" />
          </filter>
          <filter id={id("soft")} x="-60%" y="-120%" width="220%" height="340%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
        </defs>

        {/* ---------- the contact shadow ----------
            It is under the object, not behind it, and it tightens as
            the object rises. That counter-motion is most of what
            makes a sway read as hovering rather than as a wobbling
            sticker. */}
        <ellipse
          className="izghm-shadow"
          cx="560"
          cy="1218"
          rx="372"
          ry="46"
          fill="var(--ghm-shadow)"
          filter={`url(#${id("soft")})`}
        />

        {/* Everything that moves together lives in one group, so the
            sway is a single composited transform rather than one per
            layer. `transform-box: fill-box` is set in CSS, because
            the SVG default (view-box) would swing it about the
            viewBox origin and throw it out of frame. */}
        <g className="izghm-float">
          {/* ---------- the glow ---------- */}
          <g className="izghm-glow" filter={`url(#${id("glow")})`}>
            <use href={`#${id("p")}`} fill="var(--ghm-glow)" />
          </g>

          {/* ---------- the slab ----------
              Painted far edge first so each copy sits in front of the
              one behind it. */}
          <g className="izghm-depth">
            {Array.from({ length: DEPTH }, (_, n) => {
              const i = DEPTH - n; // DEPTH … 1, far to near
              return (
                <use
                  key={i}
                  href={`#${id("p")}`}
                  x={i * STEP}
                  y={i * STEP}
                  fill={i > DEPTH - DARK_TAIL ? "var(--ghm-side-lo)" : "var(--ghm-side)"}
                />
              );
            })}
          </g>

          {/* ---------- the top face and its bevel ---------- */}
          <g clipPath={`url(#${id("clip")})`}>
            <use href={`#${id("p")}`} fill={`url(#${id("face")})`} />
            {/* Half of this 30-unit stroke falls outside the
                silhouette and is clipped away, so the visible rim is
                15 units: a bevel, not an outline. It was 44 on the
                first pass and the dark half read as a brown keyline
                drawn around the cat. */}
            <use
              href={`#${id("p")}`}
              fill="none"
              stroke={`url(#${id("rim")})`}
              strokeWidth="30"
            />
          </g>

          {/* ---------- the specular ----------
              One soft highlight across the top-left shoulder. It is
              clipped to the silhouette, so it cannot float off the
              object the way an unclipped gloss layer does. */}
          <g clipPath={`url(#${id("clip")})`} className="izghm-spec">
            {/* Small and high. A big one washes the whole upper half
                and flattens the dome it is supposed to describe. */}
            <ellipse
              cx="300"
              cy="212"
              rx="212"
              ry="124"
              fill="var(--ghm-spec)"
              transform="rotate(-28 300 212)"
              filter={`url(#${id("soft")})`}
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
