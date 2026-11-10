# 002 — Scope `will-change` to the live state

- **Status**: TODO (executed together with 001)
- **Commit**: e02e4fe
- **Severity**: HIGH
- **Category**: 5 Performance
- **Estimated scope**: 1 line

## Problem

```css
/* components/izpages/solutions/github/github.css:84-89 — current */
.izghm-float {
  transform-box: fill-box;
  transform-origin: 50% 38%;
  animation: izghm-sway 6.4s ease-in-out infinite alternate;
  will-change: transform;
}
```

`will-change` is a hint with a cost: it promotes the element to its own
compositor layer and keeps it there. Declared unconditionally, that layer is
held for the page's entire life — including under `prefers-reduced-motion`,
where the element provably never moves, and including the ~95% of the scroll
where the hero is offscreen.

## Target

`will-change` appears only in the rule that also carries the animation:

```css
/* target */
.izghm[data-live="1"] .izghm-float {
  animation: izghm-sway 6.4s ease-in-out infinite alternate;
  will-change: transform;
}
```

## Repo conventions to follow

- Apply `will-change` only during known animation.
- Same live-state contract as plan 001: the property lives in the live rule,
  not the base rule.

## Steps

1. Execute plan [001](001-gate-hero-loop-offscreen.md), whose step 4 already
   performs this move. This is filed as its own finding because the
   reduced-motion case is a defect independent of the offscreen one: today
   the layer is created even for a reader who will never see it move.

## Boundaries

- Do NOT add `will-change` to any other element on these pages.

## Verification

- **Feel check**: with `prefers-reduced-motion: reduce` set, inspect
  `.izghm-float` — computed `will-change` is `auto`.
- **Done when**: no element on the page reports a non-`auto` `will-change`
  while the hero is offscreen.
