# 004 — March the dash on the deployment-path connectors

- **Status**: TODO
- **Commit**: e02e4fe
- **Severity**: LOW
- **Category**: 8 Missed opportunities
- **Estimated scope**: 2 files, ~35 lines

## Problem

`IzGhPaths` is the diagram that carries the overview's central distinction:
Enterprise Server gets *hidden*, Enterprise Cloud gets *fenced*. Each track
is three stations — laptop, gateway, destination — joined by a dashed
connector with an arrowhead:

```css
/* components/izpages/solutions/github/github.css:264-287 — current */
.izgh-station + .izgh-station::before {
  top: 50%;
  right: 100%;
  width: var(--sp-10);
  border-top: var(--bw-thick) dashed color-mix(in srgb, var(--accent) 75%, transparent);
}
.izgh-station + .izgh-station::after {
  top: 50%;
  right: 100%;
  width: 6px;
  height: 6px;
  margin-top: -3px;
  border-top: var(--bw-thick) solid var(--accent);
  border-right: var(--bw-thick) solid var(--accent);
  transform: translateX(3px) rotate(45deg);
}
```

The entire claim of the diagram is *direction of travel* — a request leaves
the laptop, reaches the gateway, and only then reaches the appliance — and
nothing on it moves. An arrowhead is a symbol for travel; a dash that
travels is the thing itself.

## Target

The dash marches toward the arrowhead while the diagram is in view, at a
pace slow enough to read as flow rather than as a barber's pole. A dashed
`border-top` cannot be animated, so the connector becomes a repeating
linear-gradient whose `background-position` animates — one composited
property, no layout:

```css
/* target */
.izgh-station + .izgh-station::before {
  top: 50%;
  right: 100%;
  width: var(--sp-10);
  height: var(--bw-thick);
  background-image: linear-gradient(
    90deg,
    color-mix(in srgb, var(--accent) 75%, transparent) 0 6px,
    transparent 6px 12px
  );
  background-size: 12px var(--bw-thick);
  background-repeat: repeat-x;
}

.izgh-paths[data-live="1"] .izgh-station + .izgh-station::before {
  animation: izgh-march 1.1s var(--ease-linear) infinite;
}

@keyframes izgh-march {
  to {
    background-position-x: 12px;
  }
}
```

`linear` is correct here and is the one case the easing decision order calls
for it: this is constant motion, not an entrance. One dash period per
1.1s reads as deliberate flow at the 48px run length.

Under 760px the track rotates to a column and the connector becomes
vertical; the gradient angle becomes `180deg`, the size `var(--bw-thick)
12px`, and the keyframe animates `background-position-y`. Add a second
keyframe set rather than trying to make one serve both axes.

## Repo conventions to follow

- The live-state contract from plan [001](001-gate-hero-loop-offscreen.md):
  the animation is declared **inside** `[data-live="1"]` and simply does not
  exist otherwise, so the resting state is the static dashed line that
  ships today. Same IntersectionObserver shape, this time on the
  `.izgh-paths` root in
  `components/izpages/solutions/github/IzGhPaths.tsx`.
- `--ease-linear` is the token at `components/home2/iz-system.css:152`. Do
  not type `linear`.
- Colour is mixed from `--accent`, never a hex (`github.css:16`).
- The 0.8px lesson in the comment at `github.css:277` still applies: the
  mark must stay `--bw-thick`, not `--bw`, or it disappears on dark.

## Steps

1. In `IzGhPaths.tsx`, add a ref and the same IntersectionObserver effect as
   plan 001, setting `data-live` on the `.izgh-paths` root. Bail out under
   `prefers-reduced-motion`, and set `data-live="1"` once if
   `IntersectionObserver` is missing.
2. In `github.css` block 1, replace the `::before`'s `border-top` with the
   gradient declaration in **Target**. Leave the `::after` arrowhead exactly
   as it is.
3. Add the `izgh-march` keyframes and the `[data-live="1"]` rule.
4. In the existing `@media (max-width: 760px)` rotation rule for the
   connectors, swap the gradient to `180deg`, the `background-size` to
   `var(--bw-thick) 12px`, `background-repeat: repeat-y`, and point the live
   rule at a `izgh-march-y` keyframe that animates
   `background-position-y: 12px`.
5. Add a `@media (prefers-reduced-motion: reduce)` block that removes the
   animation. The static dashes remain.

## Boundaries

- Do NOT animate the arrowhead. A pulsing arrowhead plus a marching dash is
  two ideas competing for the same 48 pixels.
- Do NOT change the station cards, the grid, the gap, or the rotation
  breakpoint.
- Do NOT animate `width`, `left` or `right` — background-position only.
- Do NOT let the animation run when the diagram is offscreen.

## Verification

- **Mechanical**: `npx tsc --noEmit` exits 0.
- **Feel check**: load `/solutions/secure-access-for-github/` and scroll to
  the "Server gets hidden. Cloud gets fenced." section.
  - The dashes travel left-to-right, toward the arrowhead, in both tracks.
  - At 10% playback in the Animations panel, the dash pattern slides exactly
    one period and loops seamlessly — no visible jump at the wrap.
  - At 375px the tracks are a column and the dashes travel downward, not
    sideways.
  - Scroll the diagram away and confirm the animation is removed from
    `document.getAnimations()`, and that the connectors are still visible as
    static dashed runs.
  - With `prefers-reduced-motion: reduce`, the diagram is the static one
    that ships today.
- **Done when**: the connectors read as flow in view, as a drawn diagram out
  of view, and the dash never disappears at any breakpoint or theme.
