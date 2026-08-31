# Partner logos

Assets for the distribution-and-channel wall on `/partners`
(`.ptr-eco` in `components/izpages/partners/PartnersPage.tsx`).

## Format

Each partner ships TWO files, WebP, alpha preserved, trimmed to the
mark's ink: `<slug>.webp` at 160px tall and `<slug>-80.webp` at 80px
for small viewports. Slugs are lowercase-hyphenated
(`ingram-micro`, `arrow-pc`, …).

## Adding a partner

1. Trim the artwork to its ink and export the two WebP sizes here.
   Check the file's INK box, not its canvas — several supplied files
   carry 70-80% empty canvas, and a canvas-sized crop renders the
   mark at a fraction of its intended size.
2. In `components/izpages/partners/partners-data.ts`, set the
   partner's `logo` to the slug and record the mark's measured INK
   aspect ratio and density — the wall sizes marks by optical area
   (`h ≈ 41·aspect^-0.32·(0.33/density)^0.25`), not by a shared
   height cap, because the set spans a 6:1 aspect spread.
3. A partner without artwork keeps `logo: null` and renders as type —
   deliberate, never a broken-image box.

## Rendering contract

The wall shows marks MONOCHROME (multiply on paper / screen on dark,
which also erases baked white backgrounds) with brand colour restored
on hover and focus. Do not pre-flatten a logo onto a white plate if a
transparent original exists.

## Known derived assets

`ivalue` and `codegreen` were reconstructed from pure-white-on-
transparent originals by filling the alpha with ink. Exact for solid-
colour artwork, but replace them if the partners supply light-ground
versions. `ingram-micro` and `intelidata` ship with mostly-empty
canvases — ask for trimmed transparent files.
