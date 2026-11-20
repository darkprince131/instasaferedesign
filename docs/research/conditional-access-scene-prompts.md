# Conditional-access hero scene — ChatGPT image prompts

Four competing concepts for the standalone `/conditional-access` page. The subject in
every one is the same: **a device arriving at a threshold and being let through, or not.**

## How these are meant to be used

ChatGPT makes the **still**. Code makes the **motion**. No video tool is involved.

That split decides how the prompts are written:

- **Depth planes are requested explicitly.** Volumetric haze separating foreground,
  midground and background is not atmosphere for its own sake — it is what lets the
  layers be parallaxed against each other at different rates in CSS. A flat image
  cannot be animated into a moving one.
- **Copy space is reserved in the prompt**, not cropped in afterwards. Every prompt
  names the region that must stay empty.
- **No text, ever.** Stated twice in each prompt because image models add signage,
  labels and invented wordmarks by reflex. All type is real DOM text.
- **One light source.** Two light sources cannot be animated convincingly, and the
  accent has to be the only warm thing in frame for the verdict to read.

Generate each at the widest landscape ratio available. Run every prompt two or three
times: the composition that leaves the cleanest empty quadrant wins, not the prettiest.

## Palette, taken from `components/home2/iz-system.css`

| Token | Dark | Paper |
|---|---|---|
| `--bg` | `#0a0b0d` | `#f9f9f7` |
| `--bg-2` | `#0e0f12` | `#f2f1ec` |
| `--surface` | `#121417` | `#ffffff` |
| `--tx` | `#f1f1f3` | `#1b1a17` |
| `--accent` | `#ff6a2c` | `#f2480a` |

The hex values are written into the prompts directly. "Orange" on its own comes back as
a different orange every time, and the scene has to sit next to real `--accent` pixels.

## The theme problem, which is not solved yet

Three of these four are night scenes. The page is paper-default with a toggle, and a
black slab dropped into a light page is the exact mistake already recorded against the
glass band in `project_conditional_access_page`. Two ways out, and one has to be chosen
before any of this is built:

1. Generate a daylight second still per concept and swap the source on theme change.
2. Confine the scene to one deliberately inverted band, as the glass section already is.

Concept C is the only one that is paper-native, which is a real argument in its favour.

---

## A — The Gatehouse

*Monolith DNA. Dark. Candidate for a full-bleed band with a chapter rail.*

> A single monolithic stone gateway standing alone on a vast dark reflective plain, shot
> on a cinema camera. The gateway is a plain massive rectangular block of pale grey
> concrete with one tall arched opening cut through its centre. The opening glows warm
> from deep inside, colour #ff6a2c, and that glow is the only warm light in the entire
> frame. Everything else is near-black blue, #0a0b0d. The ground is a still dark mirror
> plane faintly marked with a very subtle technical grid, reflecting the arch glow as a
> long vertical streak. A single small open laptop sits on the ground in the midground,
> far from the gateway, tiny against it, silhouetted and rim-lit by the arch. Low
> volumetric haze separates the foreground ground, the gateway, and the distant forms
> behind it into three clearly distinct depth planes. Night. Wide cinematic landscape
> frame, symmetrical, gateway centred, horizon low. Shallow depth of field, soft
> anamorphic lens falloff, fine film grain. The left third and the bottom third of the
> frame are empty dark plane with nothing in them. Absolutely no text, no letters, no
> numbers, no signage, no logos, no user interface elements anywhere in the image.

**Code motion:** haze and reflection drift, arch glow breathes, slow push toward the
opening on scroll. Verdict is the glow colour shifting.

---

## B — The Terminal

*Logistics DNA. Dark. Top-down. The vertical track is the page's layout spine.*

> Direct overhead aerial view, camera pointing straight down, of a single narrow track
> running perfectly vertically down the exact centre of the frame through black volcanic
> rock terrain dusted with pale grey ash. The track is a clean pale line. Spaced along
> it, travelling down the frame, are four small identical dark rectangular objects that
> read as closed laptops seen from directly above, each with one thin glowing edge in
> #ff6a2c. One of them has been shunted off onto a short side spur to the right of the
> main track and sits there alone, its edge unlit and dark. The terrain is near-black,
> #0a0b0d, with cold grey rock detail and thin drifting mist. Strong single top light.
> Wide cinematic landscape frame. Fine film grain, slight motion blur on the objects
> travelling down the track. The left and right thirds of the frame are empty rock
> terrain with nothing in them. Absolutely no text, no letters, no numbers, no signage,
> no logos, no user interface elements anywhere in the image.

**Code motion:** one scroll-scrubbed Y offset. Terrain and devices travel, a fixed
scanner line stays put. Copy hangs left and right of the track, exactly as the reference
does.

---

## C — The Causeway

*Wayfinder DNA. Paper-native. Cheapest to build, and the only one with no theme problem.*

> A fine antique engraving in the style of a 19th-century steel-plate illustration,
> drawn entirely in dense crosshatched line work in one single dark ink colour,
> #1b1a17, on a plain flat warm off-white paper background, #f9f9f7. The subject is a
> long stone viaduct of many repeating tall arches running horizontally across the full
> width of the lower third of the image, seen from slightly below. On top of the viaduct,
> travelling left to right along its deck, are three small modern open laptops drawn in
> the same engraved line style, trailing a small puff of engraved dust behind them. At
> the midpoint of the viaduct one arch is taller and narrower than all the others, like a
> gate, and the inside of that one arch is filled with solid flat #f2480a. No other
> colour appears anywhere in the image. Wide cinematic landscape frame. The entire upper
> two thirds of the image is completely empty blank paper with nothing drawn in it.
> Absolutely no text, no letters, no numbers, no signage, no logos, no user interface
> elements anywhere in the image.

**Code motion:** the arcade is a seamless tile repeated and translated on X, so the
travel costs almost nothing. White ground drops out under `mix-blend-mode: multiply`
exactly as in the Wayfinder reference, and the drawing sits on real paper.

---

## D — The Threshold

*A detail shot, not a hero. The literal reading of "a device getting access".*

> Extreme close-up, shot on a cinema camera with a long lens. A single modern open
> laptop sits alone on a low plain concrete plinth, directly in front of a massive
> arched stone opening that fills the background and is thrown completely out of focus.
> The inside of the arch glows warm, colour #ff6a2c, and that glow is the only light in
> the frame: it rim-lights the top edge and the open screen of the laptop from behind,
> leaving the front of the machine in near-silhouette. The laptop screen itself is dark
> and blank, reflecting a thin sliver of the arch glow. Background near-black blue,
> #0a0b0d. Fine airborne dust drifts through the light beam. Very shallow depth of
> field, strong background bokeh, soft anamorphic lens falloff, fine film grain. Wide
> cinematic landscape frame. The laptop sits in the right third; the entire left half of
> the frame is empty dark out-of-focus background with nothing in it. Absolutely no text,
> no letters, no numbers, no signage, no logos, no user interface elements anywhere in
> the image.

**Code motion:** dust drift, glow breathing, a scan line crossing the screen. Smallest
scope of the four, and the safest if the scene has to sit below the fold.

---

## What has to be decided after the four images exist

- Which one, and whether it **replaces** a set piece rather than joining them. The page
  already carries the glass, the agent, the belt and the source toggle. A fifth would
  break the one-signature-per-page rule, and the glass argues the same thing this scene
  would.
- Theme strategy, per the section above.
- Whether it is the hero or fold two. Heavy interactives never go in the hero, and a
  static fallback is required either way.
