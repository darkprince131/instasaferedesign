# brand-src — the originals the kit is baked from

Not served. `public/` is the web root, and these three were sitting in it
with their 2026 export filenames, which meant instasafe.com answered on
`/InstaSafe%20Light%20Bg%20Horizontal%20(2).png`. They belong in a source
folder instead.

They are the glossy-sphere rasters that predate the outlined vector
masters in `public/brand/*.svg`. `lib/scripts/bake-brand-kit.mjs` renames
and recompresses them into `public/brand/original/`, which is the copy
anyone downloads.

If a better original ever arrives — a layered file, a higher-resolution
export — replace the file here and re-run the baker. Do not edit the copy
in `public/brand/original/`; the baker overwrites it.
