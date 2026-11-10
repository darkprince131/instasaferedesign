# 001 — Stop the hero medallion when it leaves the viewport

- **Status**: TODO
- **Commit**: e02e4fe
- **Severity**: HIGH
- **Category**: 5 Performance / 1 Purpose & frequency
- **Estimated scope**: 2 files, ~40 lines

## Problem

`components/izpages/solutions/github/IzGhMascot.tsx` renders an orange
GitHub medallion in the hero of `/solutions/secure-access-for-github`. Three
animations run on it forever:

```css
/* components/izpages/solutions/github/github.css:84-101 — current */
.izghm-float {
  transform-box: fill-box;
  transform-origin: 50% 38%;
  animation: izghm-sway 6.4s ease-in-out infinite alternate;
  will-change: transform;
}

.izghm-glow {
  animation: izghm-pulse 4.3s ease-in-out infinite alternate;
}

.izghm-shadow {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  animation: izghm-ground 6.4s ease-in-out infinite alternate;
}
```

The hero is roughly 920px tall on a page that is roughly 16,700px tall, so
for about 95% of a reader's scroll the browser is animating an element that
is nowhere near the viewport. `.izghm-glow` is the expensive one: it drives
`opacity` on a group whose filter is `feGaussianBlur stdDeviation="38"`, so
every frame re-runs the blur rather than compositing a cached layer.

A nonessential loop must stop when it is offscreen.

## Target

All three animations are declared **inside** a live-state selector and do
not exist at all when the element is out of view:

```css
/* target */
.izghm-float {
  transform-box: fill-box;
  transform-origin: 50% 38%;
}
.izghm-shadow {
  transform-box: fill-box;
  transform-origin: 50% 50%;
}

.izghm[data-live="1"] .izghm-float {
  animation: izghm-sway 6.4s ease-in-out infinite alternate;
  will-change: transform;
}
.izghm[data-live="1"] .izghm-glow {
  animation: izghm-pulse 4.3s ease-in-out infinite alternate;
}
.izghm[data-live="1"] .izghm-shadow {
  animation: izghm-ground 6.4s ease-in-out infinite alternate;
}
```

`data-live` is set on the `.izghm` root by an IntersectionObserver in
`IzGhMascot.tsx`, with `rootMargin: "120px"` so the loop is already running
before the mark scrolls back into view.

## Repo conventions to follow

- **Declare animation inside the live state, never `animation-play-state:
  paused` outside it.** This is the house contract, documented in the lab at
  `components/components-lab/ComponentsLab.tsx` (sections 00an and 00ba):
  every animation is declared inside the live class, and an animation that
  only exists while live is *removed* when it is not, so the element snaps
  to its finished state. Pausing freezes the element mid-pose; removing it
  returns the element to its authored resting state, which is what the
  reduced-motion and no-JS cases already render.
- Every element's un-animated state must already be its correct resting
  pose. It is: `.izghm-glow` has no opacity declaration so it rests at 1,
  and `.izghm-shadow` rests at `scale(1)`. The existing reduced-motion block
  at `github.css:146` relies on exactly this and says so in a comment.
- The observer must never be the thing that makes the artwork appear. The
  mark is fully rendered without JS; `data-live` only adds motion.

## Steps

1. In `components/izpages/solutions/github/IzGhMascot.tsx`, add `useEffect`
   and `useRef` to the existing `useId` import from `react`.
2. Add a ref on the `.izghm` root `<div>`.
3. Add an effect that:
   - returns immediately if `window.matchMedia("(prefers-reduced-motion:
     reduce)").matches`;
   - if `IntersectionObserver` is unavailable, sets `data-live="1"` once and
     returns, so an old browser gets today's behaviour rather than a dead
     mark;
   - otherwise creates an observer whose callback sets
     `el.dataset.live = entry.isIntersecting ? "1" : "0"`, with
     `{ rootMargin: "120px" }`, observes the root, and disconnects on
     cleanup.
4. In `components/izpages/solutions/github/github.css`, split the three
   rules exactly as the **Target** section shows: static properties
   (`transform-box`, `transform-origin`) stay on the base class; `animation`
   and `will-change` move under `.izghm[data-live="1"]`.
5. Update the `@media (max-width: 760px)` block at `github.css:134`. It
   currently kills two animations with `animation: none` on the base
   classes; those selectors no longer carry an animation, so raise the
   specificity to match: `.izghm[data-live="1"] .izghm-glow,
   .izghm[data-live="1"] .izghm-shadow { animation: none; }`.
6. Update the `@media (prefers-reduced-motion: reduce)` block at
   `github.css:146` the same way. Keep its explanatory comment.

## Boundaries

- Do NOT touch the SVG geometry, the `--ghm-*` colour tokens, the filters,
  or the keyframes themselves. Timings and values are unchanged.
- Do NOT add a dependency; this is one IntersectionObserver.
- Do NOT make the mark's visibility depend on JS. Only motion is gated.
- Do NOT apply the same gate to any other component in this pass.
- If `github.css` no longer matches the excerpt above, STOP and report.

## Verification

- **Mechanical**: `npx tsc --noEmit` exits 0.
- **Feel check**: load `/solutions/secure-access-for-github/`.
  - At the top of the page, run `document.getAnimations().length` — the
    three medallion animations are present and running.
  - Scroll to the footer, wait two seconds, run it again — the three
    `izghm-*` animations are gone from the list, not merely paused.
  - Scroll back up. The mark is swaying again before it is fully on screen,
    and it resumes from a sensible pose rather than snapping.
  - Inspect `.izghm-float` while offscreen: it has no `will-change`.
  - Toggle `prefers-reduced-motion: reduce` in the Rendering panel and
    reload: the mark renders lit and still, the glow at full opacity, and
    `data-live` is never set.
- **Done when**: the count of running animations whose name starts with
  `izghm` is 3 with the hero on screen and 0 with it scrolled well away.
