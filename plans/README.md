# Animation plans — the GitHub pair

Produced by `/improve-animations` against
`/solutions/secure-access-for-github` and
`/solutions/secure-access-for-github/architecture`, at commit `e02e4fe`.

## Recon summary

- **Stack**: Next.js 16 app router, CSS custom properties, GSAP +
  ScrollTrigger (registered in `components/home2/useIzMotion.ts`, scoped to
  the homepage and the lab), framer-motion inside `components/usecases/*`.
- **Motion tokens** (`components/home2/iz-system.css:147`):
  `--dur-fast: 0.18s`, `--dur: 0.3s`, `--dur-slow: 0.65s`,
  `--ease: cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-out: ease-out`,
  `--ease-linear: linear`. `--ease` is the house ease-out and is already a
  strong curve; plans use it rather than introducing a parallel one.
- **House motion contract** (from the lab's 00an / 00ba sections): every
  animation is declared *inside* a live-state selector, never outside it
  with `animation-play-state: paused`. Each element's un-animated state is
  its end state, so the reduced-motion and no-JS stills are correct for
  free.
- **Personality**: crisp technical marketing. Dashed rails, mono labels,
  one accent. Not playful — bounce is out of character.
- **Frequency**: both pages are read-once marketing surfaces. Nothing here
  is a 100-times-a-day control, so the budget is explanatory rather than
  feedback-bound. The one exception is the hero loop, which runs for the
  whole visit.

## Findings

| # | Severity | Category | Location | Finding | Fix summary |
|---|---|---|---|---|---|
| 001 | HIGH | 5 Performance / 1 Purpose | `github.css:84-101` | Three `infinite alternate` loops on the hero medallion never stop. The hero is ~920px of a ~16,700px page, so for about 95% of the scroll the page is still compositing a sway, a counter-scaling shadow and an `opacity` pulse that drives a 38-unit `feGaussianBlur`. | Gate all three behind a `data-live` attribute set by an IntersectionObserver, per the house live-state contract. |
| 002 | HIGH | 5 Performance | `github.css:88` | `will-change: transform` is declared unconditionally on `.izghm-float`, so the compositor layer is held for the page's whole life. | Move it inside the same `data-live` gate. |
| 003 | MEDIUM | 8 Missed opportunity | `github.css:189-651` | The four `izgh-*` blocks carry **zero** transitions. No hover or focus acknowledgment on the threat cards, the path stations or the host rows, while every other card on the site lifts and warms its border. | Add the house card transition to the three row/card surfaces, gated behind `@media (hover: hover) and (pointer: fine)`. |
| 004 | LOW | 8 Missed opportunity | `github.css` block 1 | `izgh-paths` draws a dashed connector and an arrowhead statically. Direction of travel is the diagram's entire claim and nothing moves along it. | March the dash on the connector while the diagram is in view. |
| 005 | MEDIUM | 7 Cohesion | `IzSpecTable.tsx:138-215` | `useScrollReveal` is wired only into the `rail` branch. On the overview, `on-the-wire` (rail) reveals in sequence and the `ports` ledger immediately below it appears instantly — two adjacent blocks of the same component with different entrances. | Extend the reveal to `ledger` and `checklist`, same hook, same stagger. |

### Missed opportunities (additive, not corrective)

- **The medallion ignores the pointer.** It is the only object on the page
  and it is inert. A small parallax tilt toward the cursor would cost one
  `pointermove` listener on the hero and two custom properties.
- **T1–T8 are cross-referenced by number in the side-effects table but
  cannot be jumped to.** A `:target` highlight on the threat cards would
  make the cross-reference work as a cross-reference.

## Execution order

001 and 002 touch the same rule block and the same component — do them
together. 003 and 004 are independent. 005 touches a shared component used
by ~40 other pages, so it is last and needs the widest check.

| # | Title | Severity | Status |
|---|---|---|---|
| [001](001-gate-hero-loop-offscreen.md) | Stop the hero medallion when it leaves the viewport | HIGH | **DONE** |
| [002](002-scope-will-change.md) | Scope `will-change` to the live state | HIGH | **DONE** (in 001) |
| [003](003-row-feedback-izgh-blocks.md) | Give the izgh blocks hover and focus feedback | MEDIUM | **DONE** (threat cards + stations; the host rows became IzGhFunnel and no longer exist as rows) |
| [004](004-march-the-path-connectors.md) | March the dash on the deployment-path connectors | LOW | TODO |
| [005](005-reveal-ledger-and-checklist.md) | Extend the spec-table reveal to ledger and checklist | MEDIUM | TODO |

## Verified after execution (2026-11-07)

- 001 / 002: with the hero on screen `document.getAnimations()` holds
  `izghm-sway`, `izghm-pulse`, `izghm-ground`; scrolled to the footer it
  holds none of them and `.izghm[data-live]` is `"0"`. `will-change` moved
  with them.
- One infinite animation still runs offscreen and was NOT touched:
  `izlg-blink`, the blinking `_` on IzLogoGrid's kicker
  (`components/izpages/pro/blocks.css`). It is a 1.1s `steps(1)` opacity
  change on a ~6px `<i>`, and the component also ships on the homepage and
  /why-instasafe, so gating it is a site-wide behaviour change rather than
  a fix to this page. Filed here rather than done.
- The architecture brief still reports `document.getAnimations().length === 0`.
  That is deliberate: its hero is a schematic a reviewer reads, and the
  motion thesis for that page is "none".
