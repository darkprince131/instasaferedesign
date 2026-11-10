# 003 — Give the izgh blocks hover and focus feedback

- **Status**: TODO
- **Commit**: e02e4fe
- **Severity**: MEDIUM
- **Category**: 8 Missed opportunities
- **Estimated scope**: 1 file, ~30 lines of CSS

## Problem

`components/izpages/solutions/github/github.css` contains five numbered
blocks and, outside the hero medallion, not one `transition` declaration.
The surfaces this leaves inert:

- `.izgh-threat` (`github.css:473`) — eight cards on the architecture brief,
  each a six-row description list. The reader's job is to scan one question
  across all eight, and nothing acknowledges the card under the cursor.
- `.izgh-station` — the stations in the two deployment tracks.
- `.izgh-hosts` rows — the destinations panel.

Every other card surface on the site does acknowledge the pointer. The
exemplar:

```css
/* components/home2/iznewblocks.css:800-821 — exemplar to imitate */
.izrr a.izrr-card {
  transition:
    transform var(--dur) var(--ease),
    border-color var(--dur-fast) var(--ease-out),
    box-shadow var(--dur) var(--ease);
}
.izrr a.izrr-card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--orange) 45%, var(--line));
  box-shadow: var(--panel-sh);
}
```

## Target

A quieter version of the same gesture, because these are reading surfaces
rather than links — the border warms and the card lifts 2px, with no shadow
change:

```css
/* target */
.izgh-threat {
  transition:
    transform var(--dur) var(--ease),
    border-color var(--dur-fast) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .izgh-threat:hover {
    transform: translateY(-2px);
    border-color: color-mix(in srgb, var(--accent) 38%, var(--line-strong));
  }
}
```

The threat card's glyph badge warms with it:

```css
/* target */
.izgh-threat-ico {
  transition: background-color var(--dur-fast) var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .izgh-threat:hover .izgh-threat-ico {
    background: color-mix(in srgb, var(--accent) 20%, transparent);
  }
}
```

## Repo conventions to follow

- Durations and curves come from `components/home2/iz-system.css:147-152`:
  `--dur-fast: 0.18s`, `--dur: 0.3s`, `--ease: cubic-bezier(0.16, 1, 0.3,
  1)`, `--ease-out: ease-out`. Do not type a literal cubic-bezier or a
  literal millisecond value.
- Colour is always mixed from `--accent` with `color-mix()`, never a hex —
  that is what makes both themes and the data-system switcher follow. See
  the header comment at `github.css:16`.
- Hover motion is gated behind `@media (hover: hover) and (pointer: fine)`
  so a tap on a touch device does not fire a false hover.

## Steps

1. In `github.css`, inside block `3 · izgh-threats`, add the `transition` to
   the existing `.izgh-threat` rule and append the hover block shown above.
2. Add the `.izgh-threat-ico` transition and its hover rule immediately
   after the existing `.izgh-threat-ico` rule.
3. In block `1 · izgh-paths`, give `.izgh-station` the same two-property
   transition and a hover that warms its border only — no lift. The stations
   sit on a connector line and moving one breaks the join.
4. In block `4 · izgh-hosts`, give the host rows a background-colour hover
   of `color-mix(in srgb, var(--accent) 6%, transparent)` over
   `var(--dur-fast) var(--ease-out)`, matching `.izst-row:hover` at
   `components/home2/iznewblocks.css:163`.

## Boundaries

- Do NOT add hover feedback to anything that is not a card or a row — not
  the section heads, not the footnotes.
- Do NOT make any of these focusable or clickable. They are reading
  surfaces; adding `tabindex` would put eight stops in the tab order for no
  action. The one existing focusable region, the table scroll box in block
  `2 · izgh-tbl`, already has its focus style.
- Do NOT change any border width, radius, padding or colour at rest.
- Do NOT add a box-shadow transition — `--panel-sh` on eight large cards is
  a paint cost for no information.

## Verification

- **Mechanical**: none; CSS only. `npx tsc --noEmit` should still exit 0.
- **Feel check**: load `/solutions/secure-access-for-github/architecture/`.
  - Sweep the pointer down the eight threat cards: the border warms and the
    card lifts, and the glyph badge warms with it, with no layout shift in
    the text.
  - In the Animations panel at 10% speed, confirm the border change lands
    before the lift finishes — the colour is the acknowledgment, the lift is
    the follow-through.
  - Emulate a touch device and tap a card: no hover state sticks.
  - Switch to the paper theme and repeat: the warmed border is visible
    against the lighter surface and does not go muddy.
- **Done when**: every card and row surface in `github.css` responds to a
  fine pointer, and nothing responds to a tap.
