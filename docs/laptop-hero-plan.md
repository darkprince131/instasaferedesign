# Scroll-driven laptop hero — plan (2026-09-09)

Reference: monday CRM's scroll hero (outline figure → filled/lit figure, floating product cards converging). Ours swaps the person for **our laptop**, and the cards for **our** integrations, personas, use-case surfaces.

Nothing here is built yet. This is the plan the user asked for before the build.

---

## 1 · What already exists (reuse, do not recreate)

| Asset | Where | What it gives this hero |
|---|---|---|
| **ExplodedLaptop** | `components/iz-fx/ExplodedLaptop.tsx` | The whole spine. One rAF listener writes **one `--progress`** on the root; every layer animates off `[--a,--b]` phase windows in pure CSS `calc`. |
| **The lid already opens** | same file + `explodedlaptop.css:136` | `--ang: calc(--pe * 90deg)` feeding `matrix(0.866, 0.42, calc(-0.866*cos(--ang)), calc(0.42*cos(--ang) - sin(--ang)))`. θ=0 is exactly the closed/flat iso plane, θ=90° the standing screen. **The closed→open fold is done.** |
| **Laptop geometry** | `components/iz-fx/laptop-geometry.ts` | Generated from `gen_laptop.py`, ported verbatim. 9 layers + `OPEN_SCREEN`. Never redraw it. |
| **Screen glass rect** | `OPEN_SCREEN` | Inner panel is `x −238 → 238, y 34 → 334` (476×300 local units). That is the paint surface for wallpaper + lock screen. |
| **Material tokens** | `explodedlaptop.css:22-39` | `--xl-line / -dim / -grid / -text / -accent / -fill / -fill2`, already themed per light/dark. The outline→colour transition is a **token cross-fade**, not new art. |
| **Wallpaper** | `components/home2/izminidesktop.css:32-49` | `linear-gradient(140deg,#1b1622,#2a2030,#191521)` + three radial blooms (two orange, one violet). Exactly the gradient style asked for. |
| **Lock screen** | `components/izpages/mfa/WindowsLoginPage.tsx` (`.wl-glass`) | Clock + "Prove it's really you" + six factor tiles, with `lock → verify → pick` states. |
| **Product surfaces** | `components/usecases/` | `UcTileGrid`, `UcConsole`, `UcLogStrip`, `UcSession`, `UcDeviceScreen`. |
| **Captured stills** | `public/case-studies/_screens/` | `portal-tiles`, `session-console`, `session-log`, `windows-login` — shot last session at 2× on the paper theme. |
| **Integration logos** | `public/logos/integrations/` | **54** SVGs. |
| **Personas** | `public/people/cutouts/` | **21** background-removed cutouts + sidecars. |
| **Posture families** | `components/izpages/posture/PostureDisassembly.tsx` | The 8 check-family clusters. |

**Do not touch `ExplodedLaptop.tsx`.** It is live on three pages — `MfaPage`, `WindowsLogin`, `PostureDisassembly`. This hero is a **new component** that imports the same `laptop-geometry.ts` and reuses the same choreography grammar.

---

## 2 · Which library does what

The user named GSAP and Framer Motion. Honest split:

- **GSAP ScrollTrigger — yes, for the pin and the scrub.** It replaces the hand-rolled rAF listener with `pin: true` + `scrub`, and it is the only sane way to fly seven cards along seven different curved paths with per-card stagger and easing.
- **CSS custom properties — keep, for the laptop itself.** The fold, the layer positions and the material cross-fade already work off one `--progress`. GSAP will **write that same variable** (`gsap.quickSetter(el, "--progress")`) instead of the rAF loop. The proven machinery stays; only the driver changes.
- **Framer Motion — no, and deliberately.** It is built for gesture, layout and enter/exit animation, not for a scrubbed timeline. Running two animation systems over one pinned surface is where jank and double-transform bugs come from. If a later pass wants hover-lift on the settled cards, Framer is the right tool *then*.

---

## 3 · The six phases

One pinned section, ~320vh of scroll, `--progress` 0 → 1.

| # | `--progress` | What happens |
|---|---|---|
| **1 · Closed blueprint** | 0.00 – 0.12 | Laptop **lid shut**, pure outline on the iso plane, faint `--xl-grid`. Headline holds. Nothing else on screen. |
| **2 · The lid opens** | 0.12 – 0.34 | The existing cos/sin fold, 0° → 90°. Screen is dark glass with one faint diagonal reflection (already in `OPEN_SCREEN`). |
| **3 · Everything arrives** | 0.30 – 0.64 | Seven cards fly in from beyond the frame edges on curved paths, staggered ~0.045 apart, scaling 1 → 0.35 and fading as they reach the screen plane — each one **absorbed into the glass** with a brief accent bloom at the moment it lands. |
| **4 · It becomes a real machine** | 0.46 – 0.82 | Outline → colour. Token cross-fade (below), contact shadow grows under the deck, one specular band sweeps the lid left→right. |
| **5 · The screen wakes** | 0.64 – 0.90 | Wallpaper gradient fades up with its orange blooms, then the lock card resolves: clock, "Prove it's really you", six factor tiles. |
| **6 · Settle** | 0.90 – 1.00 | Gloss and reflection settle, the InstaSafe mark on the lid lights, sub-copy + CTA resolve. |

Phases overlap on purpose — the machine starts gaining colour while the last cards are still arriving, which is what makes it read as *filling up* rather than as two separate animations.

---

## 4 · What flies in — seven cards, all from our own material

| Card | Content | Source |
|---|---|---|
| **Integrations** | 4 logo discs + `+50` | `public/logos/integrations/` (54 available) |
| **Who is asking** | 3 persona busts, mono name/role labels | `public/people/cutouts/` (21) |
| **Published apps** | Portal tile grid — SAP, AutoCAD, ERP + dim tiles | `UcTileGrid` live, or `portal-tiles.png` |
| **The session check** | identity · device · policy · route → allow | `UcConsole` / `session-console.png` |
| **Activity log** | 4 timestamped rows, one highlighted | `UcLogStrip` / `session-log.png` |
| **Device posture** | 3 check families with tick states | `PostureDisassembly` clusters |
| **Second factor** | 6 method tiles (SMS, email, authenticator, push, hardware key, biometric) | `WindowsLoginPage` factor grid |

Live DOM where the card is legible at final size; the captured PNG where it would be under ~140px. Same judgement as the case-study screen registration.

**The argument the sequence makes:** every app, person, device and factor an organisation has converges on one machine — and the machine still asks for a second factor. The lock screen at the end is the punchline, not decoration.

---

## 5 · Outline → colour, concretely

Two token sets, cross-faded on one variable. No new artwork.

```css
/* --mat runs 0 → 1 across phase 4 */
--mat: clamp(0, calc((var(--progress) - 0.46) / 0.36), 1);

--xl-lid:   color-mix(in srgb, var(--xl-fill) calc((1 - var(--mat)) * 100%), #cfd3d8);
--xl-deck:  color-mix(in srgb, var(--xl-fill) calc((1 - var(--mat)) * 100%), #2c2f34);
--xl-keys:  color-mix(in srgb, var(--xl-fill) calc((1 - var(--mat)) * 100%), #16181b);
--xl-line:  color-mix(in srgb, #b9ae9c calc((1 - var(--mat)) * 100%), rgba(255,255,255,.18));
```

The stroke doesn't vanish — it *becomes* the specular edge, which is what stops the filled state looking like flat vector clip-art.

Three lighting layers, all on `--mat`:
1. **Specular sweep** — an SVG `linearGradient` band, `x1/x2` scrubbed across the lid once during phase 4, `mix-blend-mode: screen`.
2. **Screen bloom** — a radial glow behind the open panel; the machine lights the scene once the wallpaper is up.
3. **Contact shadow** — a blurred ellipse under the deck, scaling `0.9 → 1` opacity `0 → 0.45`. Cheapest single cue that the object has weight.

---

## 6 · Responsive, motion, performance

- **Mobile (< 860px): the scroll mechanism is removed, not shrunk** — the house rule (`UcStage`, `IzProStack`). Static composed end state: open laptop, full colour, lock screen lit, cards docked in a 2-column grid beneath. All copy present.
- **`prefers-reduced-motion`**: same static end state on desktop. No pin, no scrub.
- Only `transform` and `opacity` animate. Cards get `will-change: transform` while in flight and lose it on settle.
- Card stills preloaded before the pin starts; a card that pops in mid-flight is worse than no card.
- LCP is the headline, not the SVG — the laptop is decorative and `aria-hidden`; the section's meaning lives in real copy beside it.

---

## 7 · Build order

1. `components/iz-fx/LaptopHero.tsx` + `laptophero.css` — new component, imports `laptop-geometry.ts`, GSAP pin/scrub writing `--progress`. Phases 1, 2, 6 only. **Review point.**
2. Material tokens + the three lighting layers — phase 4. **Review point** (this is the one most likely to look like plastic; expect a tuning round).
3. Wallpaper + lock screen inside the screen quad — phase 5.
4. The seven cards and their flight paths — phase 3. Last because it is the most tunable and the least structural.
5. Mobile static twin + reduced-motion, then `/dev/laptop-hero` review page in both themes.

Where it lands is open — homepage hero, `/platform`, or `/why-instasafe`. Worth deciding before step 5, since the copy beside it changes with the page.
