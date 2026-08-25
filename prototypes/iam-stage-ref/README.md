# IAM — "One identity · four contexts" component

## What's here
- `iam-four-contexts.html` — the component: one inline SVG, four interchangeable states on `data-state`
  (`office | travel | device | offboard`), theme via `data-theme`. All motion is CSS.
- `desk-scene.svg` — the recolored desk scene, grouped: `#plate #cabinet #plant #chair #person #desk #laptop #papers #drawer #lamp`.
- `prop-cabinet.svg` (from `14309213`), `prop-drawer.svg` (from `31773`) — extra props, recolored.
- `gen_iso.py` — `airliner(cx,cy,sc,heading)`: depth-sorted twin-engine airliner in true iso. Built, not sourced (no plane in the sets). Reusable for any 'in transit' scene.
- `illustration-tokens.css` — the `--il-*` palette (dark default, light override). Map to the repo token file.
- `extract.py / regroup_desk.py / regroup_fig.py` — the pipeline that produced the above from the Freepik sources.

## Sources (Freepik, free licence)
- Desk scene: `14309213` — seated man, desk, laptop, lamp, plant, plate. Woman/chart/cabinet/gears removed.
Shapes are untouched; only fills were remapped. Every leaf keeps `data-src="rgb(...)"` so the original colour is recoverable.

## Object colour families
Each object class has its own token family so nothing merges on the grey ramp:
`--il-plate*` slate floor · `--il-desk*` walnut · `--il-chair*` indigo (echoes the logo purple) ·
`--il-device*` graphite laptop · `--il-lamp*` brass · `--il-paper` · person `--il-cloth/skin/hair/trouser/shoe`.
Orange stays reserved: LED strip, lamp bulb when on, route, plane nose.

## Draw order matters
The chair back was sorting into the desk group by colour and drawing over the man. Group assignment is colour + region (see `inChair` in `regroup_desk.py`); always verify z-order visually after recolouring.

## State hooks
- office: `#led` (orange strip on lid) on; lamp bulb off.
- device: laptop lid → `--il-surface`, `#stickers` on, lamp bulb → `--il-warn` + `#lamp-glow`.
- travel: `#scene` compacts into `#avatar`; `#plane` (`gen_iso.airliner`) bobs on the dashed `#route`; `#clouds` drift.
- offboard: `#person` hidden, `#person-ghost` shown — the SAME shapes, dashed stroke with a ground-coloured fill on top so only the outer perimeter reads. Chair stays. `#lock-badge`.
- Verdict cards `#v-*`, context labels `#lab-*`. `prefers-reduced-motion` disables animation.

## Pipeline (for the next illustration)
1. `python3 extract.py <src.svg> <out.svg> x0 y0 x1 y1 inside` — keeps shapes whose centre is in the box,
   inlines computed fills, flattens gradients, strips Illustrator classes.
2. Inspect the fill histogram it prints; write the colour→token map.
3. `python3 regroup_fig.py <out.svg> <fig.svg> '<json map>' <id>` — recolors, consolidates transforms, reports bbox.
   Use `"DROP"` as the token to delete a colour (platform shadows, stray props).

## Tonal remap (current method — replaces the category map)
`tonal.py` keeps every source colour's **lightness** and moves only hue/saturation into a family
(plate, desk, chair, laptop, lamp, plant, pot, paper, skin, cloth, trouser, hair, shoe, indigo, brass, cream).
Each source colour becomes its own CSS variable `--c-<family>-<srchex>` with a dark and a light value, generated into the page.
That is why the reference's 4–5 shading steps per object now survive. `regroup_desk2.py` (scene) and `regroup_tonal.py` (any piece) emit the SVG plus a `.css` sidecar.
State swaps are generated per colour too (e.g. laptop → cream for the personal device; desk → brass for the kitchen table), so a swap keeps the shading.
Tune a family's look in one place: the `FAM` table in `tonal.py` (hue, sat, dark-L curve, light-L curve).
