# Solution use-case scenes — hybrid build plan

Companion to [solution-usecase-hybrid-kit.md](solution-usecase-hybrid-kit.md) (the brief). That document says *what*; this one says how it lands in this repo without breaking the design system, and in what order. Planned on Fable, built on Opus.

## Why the pivot

The isometric route (`prototypes/remote-access-v2/`) spent five rounds compositing parts from four Freepik sets and paid for every seam: floating sitters, wrong-angle chairs, screen-space UI over iso furniture. The hybrid kit removes the seam entirely — the person and the physical object are one photograph, and *everything that is a screen or a panel is DOM*, so it themes, stays crisp, holds real text and animates. The prototype stays as an archive; nothing from it ships.

## Asset inventory (as delivered)

Fourteen cutouts under `public/people/cutouts/`. They arrived as flat RGB PNGs with the studio backdrop baked in (white for 13, mid-grey for CUT-05), not with alpha. Mattes were produced locally by `scratchpad/cutouts/prep.py`:

- **Model matte** (`rembg`, `isnet-general-use`) keeps the person and drops the furniture — including the laptop the DOM screen registers to.
- **White key** keeps the furniture and eats white shirts.
- **Shipped alpha = union of the two** for the white-backdrop shots; model matte alone for CUT-05. Output: `cut-NN-rgba.png`.

Persona mapping was done by face against `public/people/*-256.webp`:

| Cutout | Pose | Who | Screen to register |
|---|---|---|---|
| CUT-01 | seated rear ¾, laptop | Sophia | laptop |
| CUT-02 | seated front ¾, gaze up-left | Sophia | **none — lid faces away** |
| CUT-03 | standing, phone, gaze down-left | Arjun | phone |
| CUT-04 | standing, phone, gaze down-right | Arjun | phone |
| CUT-05 | seated side profile, no device | Sophia | none |
| CUT-06 | standing, arms folded, gaze left | Alen | none |
| CUT-07 | leaning back, laptop, gaze up-right | Arjun | **none — lid faces away** |
| CUT-08 | walking, laptop bag | Alen | none |
| CUT-09 | two monitors, rear ¾ | Alen | two monitors |
| CUT-10 | counter, tablet | Neha | tablet (near edge-on) |
| CUT-11 | external: AMC vendor | one-off | laptop (side, thin) |
| CUT-12 | external: auditor | one-off | none |
| CUT-13 | external: OEM tech | one-off | handset |
| CUT-14 | external: offshore dev | one-off | laptop |

Two things the brief did not anticipate:

1. **CUT-02 and CUT-07 show the lid back.** The prompt asked for a blank screen; the generator chose a pose where the screen faces the sitter. No registration surface, so their scenes put the primary component in the gaze direction (the composition rule already says that) and nothing on the device.
2. **Arjun is not a main persona** (decided 2026-09-02). He stays `Contractor · Integrations`, `extra: true`, external domain — exactly as `izUsers.tsx` has him. The consequence for the cutouts: CUT-03, CUT-04 and CUT-07 carry his face, so they may only appear in scenes where the person on screen *is a contractor on his own device* (third-party access, the vendor lane of BYOD). The employee scenes the brief assigned to those poses — SRA-02, BYD-01…05, HYB-01/02/03, VDI-01, VOI-01 — need the same three poses regenerated on a main persona: **CUT-03 and CUT-04 on Neha, CUT-07 on Alen**, using the kit's prompts unchanged with the character sheet swapped. Until those exist, those scenes are not built. Consistency rule: a face on screen always matches the name in the registry, no exceptions.

### Sidecar format

`public/people/cutouts/cut-NN.json`:

```json
{ "id": "cut-01", "w": 1200, "h": 896,
  "screens": [ { "corners": [[x,y],[x,y],[x,y],[x,y]], "bbox": [x,y,w,h] } ] }
```

Corners are TL, TR, BR, BL in source pixels. Auto-detection (`prep.py`) finds the big flat dark quads; small or edge-on screens (phones, tablet, handset) are hand-corrected from the debug overlays in `scratchpad/cutouts/debug/`. The stage maps corners → `matrix3d` on the screen element, so a corrected sidecar fixes every scene that uses the cutout.

## Composition revision (2026-09-03) — the screen is not the payload

The brief puts the argument on the device screen. Measured against the width a scene actually gets, that only half works. Frame width is ~780 CSS px on desktop (1200 wrap − 300 copy column − gap − rail inset) and ~271 px at 375.

| Cutout | Screen share | Desktop | Mobile |
|---|---|---|---|
| cut-14 laptop | 33% | **257 px** | 89 px |
| cut-09 monitors | 28 / 33% | **218 / 255 px** | 76 / 88 px |
| cut-01 laptop | 26% | **206 px** | 71 px |
| cut-11 laptop | 22% | **174 px** | 60 px |
| cut-10 tablet | edge-on | 190×**55 px** | 66×19 px |
| cut-03 phone | 8% | **61 px** | 21 px |
| cut-13 handset | 3% | **23 px** | 8 px |

So:

1. **The argument lives in DOM panels beside the person**, in the gaze direction — scope walls, connectors, policy chips, log strips. Those are as large as we choose, so they hold at 780 px and at 271 px. The screen carries a supporting detail only: four tiles without labels, a status line, a watermark lattice.
2. **Screens register on cut-01, cut-09, cut-11 and cut-14 only.** The phone, tablet and handset cutouts are people-with-a-device; their devices stay dark. Their sidecars already carry no usable quad, so this is honest rather than a workaround.
3. **Crop the people tighter.** A full-body standing cutout at 780 px gives a 40 px face. Standing poses get a bust-to-waist crop via `object-position` / `object-fit` on the stage — a crop, not a re-export, so sidecar coordinates still resolve.
4. **Mobile drops registration entirely**: portrait crop of the person, panels stacked beneath, all copy intact.

Images are not generated for whole scenes. 53 scenes × 2 themes = 106 rasters that bake in text (no selection, no SEO, no translation, no 2× crispness, no measurable contrast) and cannot hold state — and state *is* the argument in most of these scenes. Generation stays on the people.

## Design-system translation

The brief was written against a generic console. Where it names a literal, the repo token wins:

| Brief says | Repo uses |
|---|---|
| IBM Plex Mono | `var(--mono)` (Geist Mono) |
| `#FF5C1A` | `var(--accent)`; text-on-surface uses `--accent-text` |
| `--il-*` tokens | `.iz` tokens (`--bg-2`, `--surface`, `--line`, `--tx`, `--tx-mute`, `--allow`, `--deny`) — `--il-*` is the illustration layer, not the console |
| "no drop shadows" | agreed; cards use `--inset` and `--line` like `IzAppWindow` |
| console style | extend `IzAppWindow` / `IzConsole` / `IzUseCaseSwitch` primitives — do not author a new surface language |

Rules that still apply: one orange focal per scene; no index numbers; no vanity numbers; interactives at fold 2+ with a static fallback; AA contrast on every label (measure, don't eyeball — the last round shipped 1.07:1).

## Components — `components/usecases/`

Twelve in the brief plus `UcPanel` from the composition revision; five are enough for SRA-01 and are built first.

| Component | Contract |
|---|---|
| `UcStage` | grid wrapper with named areas `gaze-near · gaze-far · opposite · overhead · screen`; takes a cutout id, reads the sidecar, places `screen` over the device via `matrix3d`; holds the per-cutout crop (`object-position`); enforces "primary component lands in gaze direction" through a `gaze` entry per cutout baked into a small registry |
| `UcPanel` | the workhorse the revision adds: a console-surface panel that sits in a gaze area and holds any data component. Border, radius and inset from `IzAppWindow`. This is where the argument lives, so this is what gets the space |
| `UcDeviceScreen` | the live screen; any child; perspective transform from the sidecar corners; 1px inner edge so it seats in the bezel; renders nothing when the sidecar has no screen. Supporting detail only — four tiles, a status line, never a console |
| `UcTileGrid` | portal tiles; states `available · in-scope · out-of-scope (absent, not greyed) · hover · active`; tile content from `IZ_USERS[id].webApps` so the apps match the persona. Compact variant (marks only) for on-screen use, full variant with labels for panels |
| `UcConnector` | SVG path between two anchors; `active` (accent, draw-on), `ghost` (dashed, dim), `blocked` (stop cap); draw-on respects `prefers-reduced-motion` |

Then, in the brief's order: `UcAuthCard`, `UcStatusPip`, `UcPolicyChips`, `UcSessionPanel`, `UcResourceRow`, `UcScopeWall`, `UcLogStrip`, `UcSessionOverlay`.

Interaction contract (from the brief, unchanged): hover reveals one element, click toggles the argument, scroll steps multi-step scenes, reduced motion renders the end state, mobile renders one composed static state with all copy intact.

## Direction (2026-09-03, supersedes the composition revision above)

The user's clean background-removed exports (Canva, 2×) replaced the local mattes; the local matte pipeline is retired. The scene grammar is now fixed in [solution-scenes-direction.md](solution-scenes-direction.md): **no connector lines, nothing on the laptop screen, the product is a browser window with real chrome whose tabs change on their own.** Registration, `UcDeviceScreen` and `UcConnector` are parked, not deleted.

## Build order

1. ~~Cutouts into repo, mattes, sidecars~~ - done. Screens verified on cut-01/09/11/14; the phone, tablet and handset cutouts carry no registerable quad and are not meant to.
2. `UcStage`, `UcPanel`, `UcDeviceScreen`, `UcTileGrid`, `UcConnector`.
3. **SRA-01** on `/dev/usecases`: CUT-01 (Sophia, rear three-quarter, gaze down-right). Compact four-tile grid on the laptop (206 px - marks, no labels). A `UcPanel` of resource rows in `gaze-near`, down-right of her. Hovering a tile draws its connector from tile to row and drops the others to ghost; the first tile is active on load so the static and mobile renders still make the point. Verify both themes at 1200 / 760 / 375 and with reduced motion. **Show before anything else is built.**
4. Remaining eight components: `UcAuthCard`, `UcStatusPip`, `UcPolicyChips`, `UcSessionPanel`, `UcResourceRow`, `UcScopeWall`, `UcLogStrip`, `UcSessionOverlay`.
5. Compose the 53 scenes as configuration (`components/usecases/scenes/*.ts`), wired through the existing `SOLUTION_SCENES` map in `ScaffoldPage.tsx`.

## Acceptance for SRA-01

- Person and laptop are one photograph; the screen content is DOM and selectable.
- Tile content is Sophia's real app list from `izUsers.tsx`.
- Connector originates at the hovered tile and terminates at a resource row placed down-right of her gaze; ghost state for the non-hovered tiles.
- Both themes; measured contrast ≥ 3:1 for every non-text graphic against its background, ≥ 4.5:1 for labels.
- 1440 / 960 / 375 — at 375 the scene is one static composed state with all copy.
- No literal hex outside the tonal palette; no new font.
