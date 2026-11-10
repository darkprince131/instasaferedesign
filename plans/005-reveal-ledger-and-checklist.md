# 005 — Extend the spec-table reveal to ledger and checklist

- **Status**: TODO
- **Commit**: e02e4fe
- **Severity**: MEDIUM
- **Category**: 7 Cohesion & tokens
- **Estimated scope**: 1 component + 1 stylesheet; used by ~40 pages

## Problem

`components/home2/IzSpecTable.tsx` has a well-built scroll-reveal hook,
`useScrollReveal` (`IzSpecTable.tsx:75-137`), written defensively: it arms
only when JS runs, never under `prefers-reduced-motion`, reveals from a
rAF + `getBoundingClientRect` poll rather than an IntersectionObserver, and
flips live unconditionally after a 6s ceiling so a layout edge case can
never strand the rows at `opacity: 0`.

It is wired into exactly one of the four variants:

```tsx
/* components/home2/IzSpecTable.tsx:189-196 — current, the RAIL branch */
const { ref: railRef, cls: railCls } = useScrollReveal<HTMLDivElement>();
...
if (variant === "rail") {
  return (
    <div className={root}>
      <Head label={label} />
      <div ref={railRef} className={`izst-rail ${railCls}`}>
```

The `ledger`, `checklist` and `versus` branches render with no entrance at
all. On `/solutions/secure-access-for-github/` this is visible as a seam:
the `on-the-wire` section is a rail and its five steps arrive in sequence,
and the `ports` ledger immediately beneath it — the same component, the same
visual language, five rows again — is simply already there. Two adjacent
blocks of one component with two different entrances is a cohesion defect,
not a deliberate contrast.

## Target

`ledger` and `checklist` arm the same hook and stagger their rows on the
same `--i` custom property the rail already uses:

```css
/* target, in components/home2/iznewblocks.css next to the rail's reveal */
.izst-list.is-armed > li {
  opacity: 0;
  transform: translateY(6px);
}
.izst-list.is-armed.is-live > li {
  opacity: 1;
  transform: none;
  transition:
    opacity var(--dur) var(--ease) calc(var(--i, 0) * 0.04s),
    transform var(--dur) var(--ease) calc(var(--i, 0) * 0.04s);
}
```

40ms per row, capped: with seven rows the last one starts at 240ms and the
whole entrance is over inside 540ms. Stagger is decorative and must never
gate reading, so the cap matters more than the step.

`versus` stays as it is. Its rows are a comparison read across, not a list
read down, and staggering them implies a sequence the content does not have.

## Repo conventions to follow

- Reuse `useScrollReveal` exactly as the rail branch calls it. Do not write
  a second observer, and do not convert it to an IntersectionObserver — its
  header comment at `IzSpecTable.tsx:75` records that an IO that never fires
  is precisely how this failed the first time.
- The rail already sets `style={{ ["--i"]: i }}` per row
  (`IzSpecTable.tsx:201`). Set the same property on the ledger and checklist
  `<li>` elements; do not invent a second index variable.
- Durations and curves from `components/home2/iz-system.css:147-152`.
- The armed state hides content, so the no-JS and reduced-motion paths must
  render finished. The hook already guarantees that — keep every guard.

## Steps

1. In `IzSpecTable.tsx`, call `useScrollReveal<HTMLUListElement>()` once
   more at the top of the component, next to the existing `railRef`. Two
   calls are fine; hooks are unconditional and only one branch mounts.
2. In the `checklist` branch, put the ref and class on the `<ul
   className="izst-list">`, and add `style={{ ["--i" as string]: i }}` to
   each `<li>`. Note the index to use is the row's position **within its
   rendered group**, not the global `i` used for the tick set — restarting
   the stagger per group is what keeps a seven-row three-group checklist
   from ending on a 280ms delay.
3. In the `ledger` branch, put the ref and class on the `<ul className="izst-list
   izst-list--flat">` and set `--i` per `<li>` the same way.
4. Add the CSS above to `components/home2/iznewblocks.css`, immediately
   after the existing `.izst-rail` reveal rules so the two live together.
5. Add the reduced-motion guard alongside the rail's existing one: under
   `prefers-reduced-motion: reduce`, `.izst-list.is-armed > li` is
   `opacity: 1; transform: none`.

## Boundaries

- Do NOT touch the `versus` or `rail` branches.
- Do NOT change `useScrollReveal` itself — not the 6s ceiling, not the rAF
  polling, not the 88% threshold.
- Do NOT add a transition to `.izst-row`, which already has a background
  transition for hover; a second transition on the same subtree during
  entrance double-animates the hover colour.
- This component renders on roughly forty pages. Do NOT change any resting
  style, spacing, border or colour.
- If `IzSpecTable.tsx` no longer matches the excerpt above, STOP and report.

## Verification

- **Mechanical**: `npx tsc --noEmit` exits 0, and
  `node lib/scripts/audit-links.mjs` still reports its route count.
- **Feel check**:
  - On `/solutions/secure-access-for-github/`, scroll from `on-the-wire`
    into `ports`: both blocks now arrive the same way, and the seam is gone.
  - Scroll fast past a ledger and back: rows are visible, never stranded
    mid-fade.
  - Disable JavaScript and reload: every row is visible.
  - Set `prefers-reduced-motion: reduce`: every row is visible immediately,
    with no transform.
  - Check one unrelated high-traffic consumer — `/zero-trust-network-access/`
    or any industry page — and confirm its ledger still reads correctly and
    nothing above the fold is hidden on load.
- **Done when**: a ledger and a rail on the same page enter identically, and
  no ledger anywhere renders blank under no-JS, reduced motion, or a fast
  scroll.
