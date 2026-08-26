# Partner logos

Drop-in folder for the distribution and channel wall on `/partners`.

## Adding a logo

1. Save the file here as `<slug>.png` — lowercase, hyphenated, no spaces.
   e.g. `ingram-micro.png`, `ivalue-infosolutions.png`.
2. Open `components/izpages/partners/partners-data.ts`, find the partner in
   `PARTNER_LOGOS`, and change `logo: null` to `logo: "<slug>"`.

That is the whole change. Until step 2 happens the tile renders a monogram
plate — initials on a bordered square — which is deliberate: a `null` never
produces a broken-image box, so a half-finished wall still looks finished.

## Sizing

The tile caps the mark at **28px tall** and 132px wide, and the file is
displayed with `object-fit: contain`, so any aspect ratio fits without
distortion — but a very wide wordmark ends up a hairline at 28px. Prefer:

- **Wordmarks**: roughly 4:1 or squarer. Anything past 6:1 will read as a line.
- **Square marks**: fine as-is.
- **Export at 2x** (so ~56px tall) for retina. PNG with transparency.

Do not bake a background colour into the file. The wall renders on both the
paper and dark themes, and a white plate behind a mark will glow on dark.
A mark that is unreadable on dark needs a second file and a code change —
raise it rather than shipping a light-only asset.

## Before publishing a mark

A name in a sentence and a logo on a wall are different risks. These fourteen
were published with their marks on the previous site, but confirm currency and
written permission before a campaign points at this page — and drop an entry
rather than carry a stale one. Tracked as item 4 in
`docs/partners-open-items.md`.
