# Related-card thumbnails + social cards for the missing routes (brief, 2026-09-05)

## What exists
`prototypes/og/gen_og_kit.py` (extends `gen_scene_kit.py`) draws fifteen isometric scenes: bone ground `#F7F4EF`, ink `#2B2B2E`, one orange `#F2621A`, dashed ground traces, pads with LED strips, consoles, laptops, ghost (greyed, crossed) stacks, a two-line mono CAP PANEL naming the page, glow rings. `lib/scripts/gen-og-pages.mjs` bakes each into a 1200x630 social card and a 16:9 thumbnail (`public/og/scenes/`, `lib/og-scenes.ts`, read by IzRelatedRail). Review board: `prototypes/og/index.html`. Three compositions so far: HUB (plinth + satellites), FLOW (stations left to right), PEDESTAL (one centred subject).

## What is missing
44 routes that appear in related rails or the case-study hub fall back to the drawn placeholder. Every one gets its own scene below. Rule from the user: meaningful, spacious, unique. A visitor must tell two cards apart at thumbnail size. So: (1) every scene names its noun in the CAP PANEL (two words), (2) no two scenes in the same family share a primary object, (3) new composition families join the three: GATE (a barrier the route passes), LEDGER (a sheet with rows, one row lit), SPLIT (two halves, a dashed line between), RING (countdown / expiry), STACK (tiers docking). A rail of four cards should mix families.

Card titles are SHORT (28 characters or fewer). The generator solves one type size for the whole set, and a 70-character H1 would shrink every card. Eyebrow = the family.

## Lane S: `prototypes/og/scenes_solutions.py` (eyebrow "Solutions")

| slug | title | comp | primary object (unique) | cap panel | the one orange |
|---|---|---|---|---|---|
| /solutions/vpn-alternative | VPN Alternative | SPLIT | a hatched network slab (ghost, crossed) left; one lit app console right; a single route between | NO NETWORK / ONE APP | the route |
| /solutions/secure-remote-access | Secure Remote Access | HUB | three small location pads (home, office, hotel: tiny glyphs) converging on one door plinth | ONE DOOR / ANYWHERE | the door |
| /solutions/third-party-access | Third-Party Access | RING | a vendor pass card on a pad with a countdown ring around it; a dashed, faded node where the ring ends | PASS / EXPIRES | the ring |
| /solutions/byod | BYOD | SPLIT | one phone standing on a pad with a dashed policy line down the middle; owner half mute, work half lit | THEIR DEVICE / YOUR RULES | the work half |
| /solutions/secure-cloud-access | Cloud Access | STACK | three cloud slabs (AWS, Azure, GCP marks via `integration`) floating over ONE stratum plinth | ONE LOGIN / EVERY CLOUD | the stratum edge |
| /solutions/devops-security | DevOps Security | FLOW | six small cubes in a pipeline row inside a dashed envelope; a terminal console at the end | TOOLCHAIN / INVISIBLE | the envelope |
| /solutions/secure-voip | Secure VoIP | PEDESTAL | a handset on a plinth; two small meter panels (latency, jitter) beside it, both flat | VOICE / DIRECT | the call path |
| /solutions/hybrid-work | Hybrid Work | STACK | one four-tier stack; three location chips docking onto it flat | SAME DOOR / EVERY DAY | the docking chip |
| /solutions/privileged-access | Privileged Access | GATE | an admin console behind a tall step-up gate with a hardware key in its slot; a record reel on the pad | HARDER / GATES | the key |
| /solutions/compliance | Compliance | LEDGER | a stamped ledger sheet with six ticked rows and an export tray at its foot | THE CONTROL / IS EVIDENCE | the stamp |
| /solutions/mergers-acquisitions | M&A Access | SPLIT | two company pads with a dashed company line between them; tiles crossing on a bridge route; networks below stay apart | DAY ONE / NO MERGER | the bridge |
| /solutions/legacy-apps | Legacy Apps | GATE | a green 3270 terminal (dark screen, green mono lines) inside a governed frame gate | IN FRONT / NOT INSIDE | the frame |
| /solutions/database-access | Database Access | PEDESTAL | three database cylinders on one pad, each with a named session tag; a struck-through shared-key tag on the ground | NAMED / SESSIONS | the live tag |
| /solutions/vdi-alternative | VDI Alternative | PEDESTAL | a nested desktop frame (window inside a window) collapsing; app tiles standing free beside it | ACCESS / NOT A FARM | the freed tile |

## Lane I: `prototypes/og/scenes_industries.py` (eyebrow "Industries"; case studies eyebrow "Case study")

Industry scenes: the sector's BUILDING in the kit's pad language (small, one storey of detail), a regulator or sector chip, and the access route into it. No two buildings alike.

| slug | title | primary object | cap panel |
|---|---|---|---|
| /industries/banking | Banking & BFSI | bank portico (columns + pediment) on a pad; an RBI chip | RBI / ALIGNED |
| /industries/nbfc | NBFC & Lending | a branch block with a signboard post; a lending ledger sheet | BRANCH / GOVERNED |
| /industries/fintech | Fintech | a payments terminal + a stack of API cubes; NPCI/PCI chips | PAYMENTS / SECURED |
| /industries/insurance | Insurance | an umbrella-roofed pavilion + agent laptops on pads; IRDAI chip | POLICY DATA / GOVERNED |
| /industries/it-ites | IT / ITES | a glass slab tech park with two client partitions (dashed) | CLIENT / PARTITIONS |
| /industries/bpo | BPO & Contact Centres | a transparent floorplate with desk rows + a headset glyph | SEATS / CONTAINED |
| /industries/healthcare-pharma | Healthcare & Pharma | a hospital block with a cross sign at the gate + a pill-capsule chip | PATIENT DATA / LEAST PRIVILEGE |
| /industries/manufacturing | Manufacturing | a sawtooth shed + chimney + a boom gate with a time-window chip | OEM / TIME-BOXED |
| /industries/government-psu | Government & PSU | a domed secretariat with a flag mast; CERT-In chip; on-premise plinth | SOVEREIGN / DEPLOYMENT |
| /industries/education | Education | a campus gate arch + clock tower; LMS/exam consoles | CAMPUS / GOVERNED |
| /industries/energy-utilities | Energy & Utilities | a lattice pylon + substation boxes; CEA chip | GRID / GOVERNED |
| /industries/logistics | Logistics | a warehouse with a dock door + a Linux server glyph blackened | WAREHOUSES / ONE MODEL |
| /industries/real-estate | Real Estate | a construction site block with a crane + a drawing sheet | SITES / ALWAYS ON |

> **SUPERSEDED, 2026-09-05 — case-study routes now use photography.** The eight `/case-studies/*` story pages are photographed (`docs/case-study-imagery-plan.md`), so their rail thumbnails and social cards point at `/case-studies/<key>/hero-og.jpg` — the baked 1200×630 crop of each story's own hero — not at the drawn scene. A shared link has to show what the page shows. The scenes below still build and the override is in the generator (`PHOTO_THUMB` / `EXTRA_THUMB` in `lib/scripts/gen-og-pages.mjs`), so a re-run keeps the photographs; do not "fix" `lib/og-scenes.ts` back to the drawings. The eighth story, `/case-studies/zero-trust-for-life-insurance`, never had a drawn scene and does not need one. `/case-studies` (the hub) keeps its drawn scene.

Case studies (stories are anonymised: no names, no logos; the scene is the sector object plus a QUOTE CARD panel with two mono lines and a role):

| slug | title | primary object | cap panel |
|---|---|---|---|
| /case-studies | Customer stories | a rail of seven small story cards on a plinth, one lit | STORIES / IN PRODUCTION |
| /case-studies/Zero-trust-for-banking | Bank mail server | a mail-server tower reached from two phones through a posture gate | MAIL SERVER / CHECKED DEVICES |
| /case-studies/Zero-trust-for-IT-sector | BPM voice | a handset + portal console, clientless (ghost laptop crossed) | VOICE / NO VPN |
| /case-studies/Zero-trust-for-logistics | Logistics Linux | an exposed Linux server going dark (hatched to blackened) behind a gate | EXPOSED / BLACKENED |
| /case-studies/Zero-trust-for-real-estate | Real estate Always-On | a laptop on a site pad with an always-on tunnel lit at boot | ALWAYS / ON |
| /case-studies/Zero-trust-for-SAP-Access | Fertiliser SAP | a SAP console reached by three unmanaged laptops through device gating | SAP / OFF THE INTERNET |
| /case-studies/Zero-trust-for-ERP-Access | Snacks ERP | a cloud ERP slab + an on-prem web app slab under one policy panel | ONE POLICY / BOTH |
| /case-studies/Zero-trust-On-Premise-for-Government-enterprises | Insurance PSU on-prem | a controller box inside a data-centre plinth with an MFA ring | ON-PREMISE / MFA |

## Lane C: `prototypes/og/scenes_company.py` (eyebrow per row)

| slug | eyebrow | title | primary object | cap panel |
|---|---|---|---|---|
| /platform/iam | Platform | Identity & Access | three directory sources converging into one record card | ONE RECORD / OF TRUTH |
| /platform/contextual-access | Platform | Contextual Access | three dials (time, place, device) on a console feeding one verdict | CONTEXT / DECIDES |
| /platform/trust-engine | Platform | The Trust Engine | a balance-scales mechanism on a plinth, signals as weights, one verdict lamp | WEIGHED / PER REQUEST |
| /zero-trust-features/always-on | Platform | Always-On | a laptop with lid half-open on a pad, tunnel already lit before the screen | UP AT / BOOT |
| /clientless-remote-access | Platform | Clientless Access | a browser window console standing alone; a ghost agent laptop crossed out | NOTHING / INSTALLED |
| /secure-enterprise-browser | Platform | Secure Browser | a browser window with watermark tiles and a clipboard padlock | GOVERNED / BROWSER |
| /integrations | Platform | Integrations | a lattice board with six integration marks docked (`integration`) | PLUGS IN / EVERYWHERE |
| /secure-voip-access | Platform | Secure VoIP Access | a PBX rack + one direct route to a handset (the RACK is the subject; the solution page's scene is the handset pedestal) | PBX / OFF THE INTERNET |
| /why-instasafe-zero-trust | Company | Why InstaSafe | two rails: control plane (ours, small) and data plane (yours, wide) never touching | SPLIT / PLANE |
| /why-instasafe/privacy-first | Company | Privacy First | a data-plane route running device to app past a control tower that only lamps a verdict | WE DECIDE / YOU CARRY |
| /instasafe-zero-trust-pricing | Company | Pricing | a ledger with one lit line and four struck point-product lines | ONE LINE / NOT FIVE |
| /security | Company | Trust Center | a vault door plinth with three certificate sheets leaning on it | CONTROLS / DOCUMENTED |
| /what-is-zero-trust | Resources | What is Zero Trust | a doorway with three check lamps (identity, device, context) before the threshold | VERIFY / THEN CONNECT |

## Contract for every lane
- Module exports `PAGES = [dict(slug, eyebrow, h1=<title>, comp, fn, trim="", alt=<one sentence describing the drawing for screen readers>), ...]`. Scene functions use the kit exactly as the functions in `gen_og_kit.py` do (`Scene`, `pad`, `panel`, `body`, `route`, `trace`, `ghost_stack`, `xmark`, `glow_ring`, `cap_panel`, `scene_text`, `laptop`, `ghost_laptop`, `slab`, `sheet`, `led_strip`, `integration`, `phosphor`, `mono`, `tick`, `padlock`, `shield`). Import them with `from gen_og_kit import *` plus `from gen_scene_kit import *`.
- Palette: kit colours only (`C[...]`), one orange per scene, no reds. `verify()` must pass: fill 55 to 75 percent, at least 30 units of pad, canvas 1.250.
- Run `python prototypes/og/gen_og_kit.py` and read the board `prototypes/og/index.html` yourself (Chrome screenshot) before reporting; fix any scene that reads like another at thumbnail size.

## Lane P: pipeline
`gen-og-pages.mjs` refuses a route without an `app/<route>/` folder. Routes served by `app/[...slug]` (all of the above except the ones with real folders: check `app/`) must instead get `public/og/pages/<slug>.png` plus a generated `lib/og-cards.ts` (`OG_CARD: Record<route, url>`), and `app/[...slug]/page.tsx#generateMetadata` adds `openGraph.images` and `twitter.images` from it. ALT comes from the manifest's `alt` when the hand-written map has no entry. `verify()` and the board copy stop saying "fifteen". SCENE_THUMB regenerates with every scene so IzRelatedRail stops showing placeholders.
