# Images to commission for the GitHub pair

Short version: **almost none**, and that is the finding rather than a dodge.

Every mechanism on these two pages is a path, a boundary, a set, a sequence
or a timeline. All five are things this codebase already draws natively —
`izgh-station` connectors, `UcConnector`, `IzAccessFlow` wires, the new
`izgh-stop` / `izgh-surf` / `izgh-funnel` / `izghs` blocks. A drawn SVG beats
a commissioned raster for all of them on three counts that matter here: it
follows both themes and the data-system colour switcher for free, its labels
are selectable text at the page's own type size, and it can be corrected in a
pull request when GitHub changes a port or a hostname.

So the list below is **two** plates, both optional, both for the one slot that
is genuinely scenic rather than schematic: the line-art plate in the
overview's plain-answer block.

---

## Why that slot needs anything at all

It currently renders `dark-pipeline`, which already exists in
`components/lineart/plates.ts` and is already used on
`/solutions/devops-security`. It was moved there today from
`phish-dead-end` — "a hooded figure with a stolen key card, second factor
missing, door stays shut" — which is a multi-factor-authentication picture
attached to a claim about *network origin*. A reader studying it was being
taught the wrong mechanism.

`dark-pipeline` is correct for the claim. Its only flaw is that it is a reuse,
so the two pages share a picture.

---

## House style these must match

Study three existing files before drawing: `public/lineart/dark-pipeline.svg`,
`two-corridors.svg` and `request-corridor.svg`.

- **Medium**: flat vector line art. Single-weight charcoal hairlines, no
  fills, no gradients, no shading, no perspective tricks beyond a gentle
  axonometric.
- **Palette**: charcoal line work on transparent. **Exactly one** element in
  the orange accent — the thing the caption is about and nothing else.
- **Labels**: short, ALL CAPS, set in the drawing as text, as `GIT` / `CI` /
  `STAGE` / `PROD` is on `dark-pipeline`. Four to seven labels is the range;
  more than that and they fall below the 12px the page can render them at.
- **Format**: SVG, with the text as real `<text>` so it can be re-coloured.
  Landscape, roughly 1.6:1, around 1400 × 880. No `<image>`, no embedded
  raster, no clip paths that depend on a font being installed.
- **Never** a person's face, a logo that is not ours to draw, or a screenshot
  of a real product.

---

## Plate 1 — `token-two-origins` (the one worth making)

**Where it goes**: the overview's plain-answer slot, replacing the borrowed
`dark-pipeline`. Section id `a-valid-token-is-a-valid-token`.

**The claim it must carry, in one line**: the same valid credential is
accepted from one origin and refused from every other — the check is on the
path, not on the secret.

**Prompt**

> Flat vector line art, single-weight charcoal hairlines on transparent, no
> fills or shading, gentle axonometric. One subject repeated twice: an
> identical small key-card token, drawn the same both times.
>
> Left: the token travels a clean lane through a narrow gate marked `GATEWAY`
> and continues into a tall cabinet marked `REPOSITORY`. The lane is
> continuous and open.
>
> Right: the identical token approaches the same cabinet from open ground,
> along a lane that simply stops — a short perpendicular bar across it, drawn
> like a buffer stop, with nothing beyond. No door, no lock, no guard figure:
> the point is that there is nothing there to try.
>
> Labels in caps, no more than five: `SAME TOKEN` on each of the two tokens,
> `GATEWAY`, `REPOSITORY`, `NO PATH` at the stopped lane.
>
> The accent colour appears on exactly one element: the buffer stop at the end
> of the right-hand lane. Everything else is charcoal.
>
> Landscape, about 1400 × 880, SVG, text as real text.

**Why this composition**: the two tokens must be visibly identical or the
drawing says "we block bad tokens", which is both wrong and the thing every
competitor's picture says. What is refused is the route.

---

## Plate 2 — `scanner-finds-nothing` (only if you want the pair to stop sharing)

**Where it would go**: nowhere new. It would replace `dark-pipeline` on
*this* page and let the devops page keep its own, or vice versa. Make it only
if the shared plate bothers you.

**Prompt**

> Flat vector line art, single-weight charcoal hairlines on transparent, no
> fills or shading.
>
> A rack-mounted appliance in the centre, drawn as a plain slab with five
> small sockets down its face, labelled `443` `22` `122` `8443` `9418`. Every
> socket is drawn closed — a flat plate across it, not a hole.
>
> From the left, a fan of five thin probe lines reaches toward the appliance
> and stops short of it in open space, each one ending in a small open circle
> rather than touching anything. Label the fan `SCAN`.
>
> The accent colour appears on exactly one element: a single short arrow
> entering the appliance from below, through a gate marked `AGENT`, which is
> the only line that reaches it.
>
> Landscape, about 1400 × 880, SVG, text as real text.

**Note**: this overlaps deliberately with the `izgh-surf` block now on the
brief, which draws the same five sockets in two states. If you commission it,
the plate is the *poster* version for the overview's answer slot and the DOM
block stays the *working* version on the brief. Do not put both on one page.

---

## What NOT to commission

Asked for completeness, because the temptation on a page like this is to brief
an illustrator for everything:

| Section | Why it stays code |
|---|---|
| The two deployment tracks | `IzGhPaths` — a topology whose station labels change when GitHub changes a port |
| The eight threat cards | `izgh-stop` — eight variants of one strip, generated from one `stopAt` value each |
| The port split, the exposure inventory, Pattern A | `izgh-surf` — one drawing, two states, three placements; a raster would be three rasters that drift |
| The seven destinations | `izgh-funnel` — the hostnames must stay selectable text, and they go stale |
| The brief's hero | `izghs` — it is the scope sentence's own shape, and the sentence may be edited |
| The contractor grant | `UcSession` — it has a running clock; a still frame of a countdown proves nothing |
| Anything with a number in it | numbers get corrected; pictures of numbers do not |
