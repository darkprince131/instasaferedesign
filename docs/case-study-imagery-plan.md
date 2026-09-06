# Case-study imagery — research, decision, build contract, prompts (2026-09-05)

Companion to `docs/case-studies-build-plan.md`. That file is the page structure; this one adds photography to it. Nothing here is built yet — the images come first (Part 4), then the build (Part 3).

---

## Part 1 · What the PDF added

`Instasafe - Case Study.pdf` (15 pages, InstaSafe's own collateral). Seven of the stories are the ones already built at the old URLs. Two pages are not:

| PDF | What it is | Verdict |
|---|---|---|
| p.7–8 "Strengthening Zero Trust Access for a Leading BFSI Organization" — government-owned insurer, ~1,00,000 users, on-premise, 1 laptop + 1 mobile per user, DC-DR, AD sync, time-based access, SIEM | **Almost certainly the same customer as CS7** (`/case-studies/Zero-trust-On-Premise-for-Government-enterprises`: public-sector insurer, 100k+ employees, on-premise, MFA, posture, clipboard/download blocking). Same org, newer write-up template, richer detail. | **Do not create an eighth page for it. Enrich CS7** with DC-DR, AD sync, time-based access windows and SIEM export. **CONFIRM with Debajyoti that it is the same organisation** before merging. |
| p.9–10 "Enabling Secure and Compliant Access for a Leading Private Life Insurance Provider" — ~9,000 users, **Windows MFA at endpoint login**, device binding, posture (OS validation), AD, DC-DR, app-level access, IRDAI. Has a testimonial. | **Genuinely new.** A private life insurer, distinct from the public-sector one. First story that features the Windows-login MFA product (`/multifactor-authentication/windows-login` is SHIPPED). | **New page:** `/case-studies/zero-trust-for-life-insurance` (new route, lowercase — the capitalised paths are inherited, not a convention). `/industries/insurance`'s story band switches to it; CS7 stays on government-psu. |

Two corrections to earlier judgments, both from the PDF:

- **The fertiliser quote IS attributed "— CISO" in InstaSafe's own PDF.** The landing-page extraction called that attribution fabricated; it isn't — it's in the source collateral. The story's `quote.role` can read `CISO` instead of the generic `IT leadership`. Still no company name.
- **p.8 claims "prevention of screen capture, screen recording and unauthorized printing."** The case-study build spec forbids a screenshot-block claim (Vol3 guardrail, held on every page so far). **When CS7 is enriched, that line does not come across.** Clipboard and download blocking do.

---

## Part 2 · What competitors put on a customer story

Twelve customer hubs and six individual story pages captured at 1440×900 (screens in the session scratchpad, `comp/`).

| Site | Hub imagery | Story-page hero |
|---|---|---|
| **Zscaler** | Real-world photo of the customer's *domain* — a solar-field technician in hi-vis, a cockpit, two people at a laptop — with the logo set over it | **Short dark header** (eyebrow · h1 · sub) then a **contained media panel** (876×510) with a "snapshot" profile card on its left |
| **Okta** | Cinematic domain photo (McLaren F1 car) with a stat overlaid | **Full-bleed photo hero**, text over a blue duotone scrim, then a stats row |
| Netskope | Video thumbnails, wide 1280×544 stills | video-led |
| Cato | Video thumbnails | video-led |
| Twingate | Abstract illustrated cards | text hero, no photo |
| Tailscale | Product dashboard SVG | product UI |
| Fingerprint | Illustrated "use case" cards | illustration |
| Cloudflare, Vercel | **Logo-only text cards** | text |
| Accops (Indian peer) | Generic 420×162 card images | — |

**The read.** The two strongest (Zscaler, Okta) photograph the **customer's world, never the product**. No padlocks, no glowing networks, no dashboards — a plane, a race car, a solar field. The security is invisible; the picture says *who we protect*. That principle fits InstaSafe's stories *better* than it fits theirs: our customers are anonymised, so the environment has to carry the identity that a logo would. A fertiliser dealer's counter, a night-shift agent's home desk, a warehouse floor at dawn — those are recognisable to the buyer on that page without a name.

Our current pages, side by side with those: typographically strong, zero photographs, hub cards text-only. They read as wireframes next to Zscaler's. That is the gap.

---

## Part 3 · Decision and where to build what

### Contained photo plate, not full-bleed text-over-photo

Four reasons, in order of weight:

1. **One image has to work in five places** — hero, hub card (4:3), industry story band (wide strip), related-rail thumbnail (16:9), OG social card (1200×630). A contained plate authored with a centre-safe subject survives every crop. A full-bleed hero is composed for one crop and its text placement.
2. **The industry pages already own the full-bleed immersive hero** (the Ember plates). A case study has to read as a different surface, or the two page types blur (twin-components doctrine).
3. **Paper theme + text over photo = scrim.** Okta gets away with it by tinting everything blue. Our system is off-white paper with one orange; a duotone scrim would fight it, and AA contrast over photography is a permanent tax.
4. **Our hero already has the Zscaler shape** — lead copy left, profile card right. The photo slots in as the media panel; the profile card overlaps its corner so the two read as one composition (the same ~40px overlap the solution scenes use).

### The seven build targets

| # | Where | What | Geometry |
|---|---|---|---|
| 1 | `CaseStudyPage` hero, right column | **Photo plate** replaces the bare aside slot; the existing profile card overlaps the plate's lower-left corner by ~40px | plate 3:2, ~640×427 at 1440; `object-position` from a per-image focus point; `--r-lg`, 1px `--line-strong`, no shadow (house rule) |
| 2 | `CaseStudyPage` situation section | **Wide editorial figure** between "Where they started." and the prose, one mono caption line beneath | 21:9, full `iz-wrap` width, cropped from the situation image |
| 3 | `CaseStudyPage` put-in-place section | **Detail figure** beside the keyed rail — the control moment, a hand/device, no UI | 4:5 portrait, ~40% column on ≥1100px, stacks above the rail on mobile |
| 4 | `CaseStudyHub` cards | 4:3 crop of the **hero** image at the top of each `.izcs-card`, chip over it | card image height ~200px at 3-up |
| 5 | `IndustryPage` story band (`.izin-story`) | Band becomes two-column: copy left, **hero image** right as a plate; single column under 860px with the image first | image 4:3 in the band; the same file as #1 |
| 6 | `IzRelatedRail` + OG | Every `kind: "case study"` link passes `thumb: <hero>`; `lib/og-scenes.ts` case-study routes point at a baked 1200×630 crop of the hero (photo supersedes the drawn isometric scene for these routes only — note this in `docs/og-scenes-brief.md`) | 16:9 thumb, 1200×630 OG |
| 7 | New story + enrichment | `/case-studies/zero-trust-for-life-insurance` (full `Story` record, artifact from the free list — `mfa-engine` fits: the noun is the second factor at the endpoint); CS7 enriched per Part 1 | — |

Order: run the **eight hero prompts first** — they unlock #1, #4, #5, #6 in one build. Section photos (#2, #3) follow. #7 needs the same-organisation confirmation.

### File conventions

```
public/case-studies/<key>/hero.jpg        3000×2000 master → hero.webp (2400w) + hero-og.jpg (1200×630)
public/case-studies/<key>/situation.jpg   3000×2000 master → situation.webp (2400w, cropped 21:9 at build)
public/case-studies/<key>/detail.jpg      2000×2500 master → detail.webp (1600w)
```
`key` = `banking` · `it-sector` · `logistics` · `real-estate` · `sap-access` · `erp-access` · `government` · `life-insurance`.

In `casestudies-data.tsx` each story gains:
```ts
images: {
  hero:      { src: "/case-studies/<key>/hero.webp",      focus: [x, y], alt: "…" },
  situation: { src: "/case-studies/<key>/situation.webp", focus: [x, y], alt: "…" },
  detail:    { src: "/case-studies/<key>/detail.webp",    focus: [x, y], alt: "…" },
}
```
`focus` is the subject's centre as a percentage of width/height — it drives `object-position` so the 4:3, 16:9 and 21:9 crops all keep the subject. Measure it once per image when the file lands.

**Alt text** describes the scene, never the company, never a claim ("A dealer at an agricultural-supplies counter, typing on a laptop" — not "Secure SAP access for distributors").

### Post-generation checklist (every image)
- No legible text anywhere: no signage, no screen content, no labels, no number plates, no documents that can be read. Regenerate, don't retouch.
- No logos or brand marks — on devices, bags, vests, packaging, vehicles.
- Exactly one orange object. If the model added a second (a traffic cone, a sign), regenerate.
- No face turned to camera. Profiles and backs only.
- Subject inside the central 60% width × 50% height. Check by imagining the 21:9 strip through the middle.
- No padlocks, shields, binary, glowing lines, floating UI. If "security" is *depicted*, it's wrong.

---

## Part 4 · The prompts

Twenty-four. Three per story: **hero** (the customer's world, wide), **situation** (the place the problem lived), **detail** (the moment the control happens — hands, a device, no interface). Every prompt is complete on its own; paste it as written, nothing to attach, nothing to fill in.

---

### S1 · Private-sector bank — mail server, third-party support on phones
Story: `/case-studies/Zero-trust-for-banking` · key `banking` · serves industries banking, nbfc

**S1-HERO · `banking/hero.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/4, natural morning light through tall louvred windows, muted palette of warm greys, aged teak brown, slate blue and off-white. The back-office operations floor of an established older Indian private-sector bank branch, just after opening: a long counter with brass rails, ledgers and bound files on shelves, ceiling fans, a wall clock. In the middle distance a support engineer in a plain mid-blue shirt stands in three-quarter rear view at a standing desk, holding a phone at chest height, his face turned away towards a small glazed door marked only by a blank frosted panel. Two bank staff further back in partial profile, absorbed in their work. Exactly one orange-coloured object in the frame: the clip of the engineer's visitor lanyard. No other saturated colour. No person looks at the camera; no posed smiles. No text, no readable signage, no logos or brand marks anywhere. The phone's screen is angled away and shows only a soft neutral glow, no interface. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the engineer held inside the central 60% of the width and central 50% of the height so the frame survives 4:3, 16:9 and 21:9 crops. Natural skin texture, gentle film-like tonality, no HDR, no heavy grain, no lens flare, no motion blur.

**S1-SITUATION · `banking/situation.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/4, cool fluorescent light mixed with a little daylight from a corridor, muted palette of grey, slate blue and off-white. A narrow server and communications room in the back of an Indian bank branch: a single half-height equipment rack with an older tower server and a patch panel, neat bundled cables to a wall-mounted router, a small fan, a whiteboard wiped clean. No fire extinguisher, no red or yellow safety equipment, no hazard striping — nothing red in the room. The rack door stands ajar. Hanging from the rack's handle, a visitor pass on a lanyard, the card face turned to the wall. Exactly one orange-coloured object in the frame: that lanyard. No other saturated colour. No people. No text, no readable labels, no logos or brand marks anywhere — cable tags and equipment faces are blank or out of focus. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the rack held inside the central 60% of the width and central 50% of the height so the frame survives a 21:9 strip crop through the middle. Gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S1-DETAIL · `banking/detail.jpg`**

> Photorealistic editorial close-up photograph, 50mm lens at f/2.8, soft window light from the upper left, muted palette of warm grey, teak brown and off-white. A bank counter surface seen from slightly above: a hand holds an Android phone at an angle, the screen catching a soft neutral glow with no visible interface, icons or text; beside it a rubber-banded stack of forms, a date stamp, a glass of tea, the edge of a bound ledger. Only the hand and forearm of the person are visible, wearing a plain white shirt cuff. Exactly one orange-coloured object in the frame: the rubber band around the forms. No other saturated colour. No text that can be read on any paper or screen, no logos or brand marks. No padlocks, shields, binary or floating graphics. 4:5 portrait aspect, 2000×2500 pixels, the phone and hand inside the central 60% of the frame. Natural skin texture, gentle film-like tonality, shallow depth of field with the far edge of the counter softly out of focus, no HDR, no heavy grain.

---

### S2 · Global BPM firm — VoIP and applications for a remote workforce
Story: `/case-studies/Zero-trust-for-IT-sector` · key `it-sector` · serves industries it-ites, bpo

**S2-HERO · `it-sector/hero.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/2.8, night, a single warm desk lamp and the cool glow of a laptop, muted palette of deep slate, warm amber and off-white. A small home workspace in an Indian apartment: a contact-centre agent in three-quarter rear view at a compact desk, wearing an over-ear headset with a boom microphone, one hand resting on the laptop's trackpad, the other holding a pen over a notepad; the laptop screen angled away from the camera and showing only a soft neutral glow, no interface. Behind the window, distant city lights out of focus; on the wall a small clock; a folded blanket on the chair back. Exactly one orange-coloured object in the frame: the headset's ear-cushion accent. No other saturated colour. The agent's face is turned away, no eye contact, no posed smile. No text, no readable signage, no logos or brand marks anywhere. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the agent and laptop held inside the central 60% of the width and central 50% of the height so the frame survives 4:3, 16:9 and 21:9 crops. Natural skin texture, gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S2-SITUATION · `it-sector/situation.jpg`**

> Photorealistic editorial documentary photograph, 24mm lens at f/5.6, night, overhead panel lighting on a half-lit floor, muted palette of grey, slate blue and off-white. A large contact-centre floor in an Indian tech park, empty after the shift moved home: long rows of identical workstations with the chairs pushed in, headsets hung on hooks at every position, monitors dark, a few desk lamps still on, a whiteboard at the far end wiped clean, floor-to-ceiling windows showing the night outside. Exactly one orange-coloured object in the frame: the headband of one headset in the near row. No other saturated colour. No people. No text, no readable signage, no logos or brand marks anywhere; screens are dark. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the near row of headsets held inside the central 60% of the width and central 50% of the height so the frame survives a 21:9 strip crop through the middle. Gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S2-DETAIL · `it-sector/detail.jpg`**

> Photorealistic editorial close-up photograph, 50mm lens at f/2.5, warm lamp light from the left, muted palette of warm amber, slate and off-white. A home desk at night seen from slightly above: an over-ear headset resting on the edge of a laptop keyboard, the laptop screen angled away with only a soft neutral glow and no visible interface; beside it a phone face-down, a notepad with a pen laid across a blank page, a ceramic mug. No hands or people in the frame. Exactly one orange-coloured object in the frame: the headset's ear-cushion accent. No other saturated colour. No text that can be read on any surface, no logos or brand marks on the headset, laptop or phone. No padlocks, shields, binary or floating graphics. 4:5 portrait aspect, 2000×2500 pixels, the headset inside the central 60% of the frame. Gentle film-like tonality, shallow depth of field with the far side of the desk softly out of focus, no HDR, no heavy grain.

---

### S3 · Air-express and logistics operator — the exposed Linux server
Story: `/case-studies/Zero-trust-for-logistics` · key `logistics` · serves industries logistics, retail

**S3-HERO · `logistics/hero.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/4, dawn light through high clerestory windows mixed with sodium floor lighting, muted palette of grey, cardboard brown, slate blue and off-white. A large parcel sorting floor in an Indian logistics hub at the start of the day: conveyors carrying plain brown parcels, roller cages, a forklift far in the background, chalked floor lines. In the middle distance a floor supervisor in a plain hi-vis vest over a grey shirt stands in three-quarter rear view holding a handheld scanner low at his side, his face turned towards the conveyor line. Two more workers further back in partial profile, lifting cartons. Exactly one orange-coloured object in the frame: the supervisor's hi-vis vest. No other saturated colour. No person looks at the camera; no posed smiles. No text, no readable signage, no logos or brand marks anywhere — parcel labels are blank or out of focus. Any screens are angled away with a soft neutral glow. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the supervisor held inside the central 60% of the width and central 50% of the height so the frame survives 4:3, 16:9 and 21:9 crops. Natural skin texture, gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S3-SITUATION · `logistics/situation.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/4, mixed daylight from a mezzanine window and a bare tube light, muted palette of grey, cardboard brown and off-white. A small warehouse office on a mezzanine overlooking a loading floor in India: a cluttered desk with an older desktop computer tower on the floor beside it, cables running up to a wall-mounted router and out through a conduit, a modest flat screen turned away and dark, stacked dispatch sheets, a tape gun, a kettle. Through the window, blurred rows of shelving and a parked truck. Exactly one orange-coloured object in the frame: the tape gun's body. No other saturated colour. No people. No text that can be read on any paper, label or screen, no logos or brand marks anywhere. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the desk and tower held inside the central 60% of the width and central 50% of the height so the frame survives a 21:9 strip crop through the middle. Gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S3-DETAIL · `logistics/detail.jpg`**

> Photorealistic editorial close-up photograph, 50mm lens at f/2.8, overcast daylight from the open rear door of a delivery van, muted palette of grey, cardboard brown and off-white. A courier's hands holding a handheld scanner over a plain brown parcel, mid-motion, the scanner's small screen angled away with only a soft neutral glow and no visible interface; the van's interior shelving and more parcels softly out of focus behind. Only the hands and forearms are visible, in a plain grey uniform sleeve. Exactly one orange-coloured object in the frame: a strip of packing tape on the parcel. No other saturated colour. No text that can be read on any label or screen, no logos or brand marks on the scanner, parcel or uniform. No padlocks, shields, binary or floating graphics. 4:5 portrait aspect, 2000×2500 pixels, the hands and scanner inside the central 60% of the frame. Natural skin texture, gentle film-like tonality, shallow depth of field, no HDR, no heavy grain.

---

### S4 · Residential developer — SAP and AutoCAD, always-on between sites
Story: `/case-studies/Zero-trust-for-real-estate` · key `real-estate` · serves industries real-estate, energy-utilities

**S4-HERO · `real-estate/hero.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/5.6, early morning haze and low warm sunlight, muted palette of concrete grey, dust beige, slate blue and off-white. A residential high-rise construction site in a South Indian city: a partly built tower with scaffolding and a tower crane, rebar bundles and formwork in the foreground yard, a concrete pump, workers far off. In the middle distance a site engineer wearing a hard hat and a plain grey shirt stands in three-quarter rear view holding a tablet at his side, his face turned up towards the tower; the tablet screen is angled away and shows only a soft neutral glow. Exactly one orange-coloured object in the frame: the engineer's hard hat. No other saturated colour. No person looks at the camera; no posed smiles. No text, no readable signage, no hoarding graphics, no logos or brand marks anywhere. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the engineer held inside the central 60% of the width and central 50% of the height so the frame survives 4:3, 16:9 and 21:9 crops. Natural skin texture, gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S4-SITUATION · `real-estate/situation.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/4, daylight through a glazed front and cool ceiling panels, muted palette of grey, pale wood, slate blue and off-white. The sales office at a residential project site in India: a long table with a scale model of an apartment block under a plain acrylic cover, rolled drawings and a printed floor plan, a large monitor on a side desk turned away from the camera and dark, sample tiles and paint chips on a shelf, a water dispenser. At the far end a sales executive in partial profile in a plain white shirt, on a phone held to his ear, looking out of the window. Exactly one orange-coloured object in the frame: the elastic band around a roll of drawings. No other saturated colour. No person looks at the camera. No text that can be read on any drawing, plan, screen or brochure, no logos or brand marks anywhere. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the table and model held inside the central 60% of the width and central 50% of the height so the frame survives a 21:9 strip crop through the middle. Gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S4-DETAIL · `real-estate/detail.jpg`**

> Photorealistic editorial close-up photograph, 50mm lens at f/2.8, bright diffuse daylight under a site canopy, muted palette of dust beige, concrete grey and off-white. A folding site table seen from slightly above: a pair of hands on a laptop's keyboard, the screen angled away with only a soft neutral glow and no visible interface; a tablet propped against a water bottle, a steel tea glass, a pencil, a folded drawing, a fine layer of dust on everything. Only the hands and forearms are visible, in a plain khaki sleeve; a hard hat rests on the corner of the table. Exactly one orange-coloured object in the frame: that hard hat. No other saturated colour. No text that can be read on any drawing or screen, no logos or brand marks. No padlocks, shields, binary or floating graphics. 4:5 portrait aspect, 2000×2500 pixels, the hands and laptop inside the central 60% of the frame. Natural skin texture, gentle film-like tonality, shallow depth of field, no HDR, no heavy grain.

---

### S5 · Fertiliser producer — SAP for a dealer network on unmanaged devices
Story: `/case-studies/Zero-trust-for-SAP-Access` · key `sap-access` · serves industries manufacturing, b2b-ecommerce

**S5-HERO · `sap-access/hero.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/4, late-afternoon sunlight through an open shopfront, muted palette of jute beige, dust brown, slate blue and off-white. An agricultural-supplies dealer's shop in a small North Indian town: woven sacks of fertiliser stacked high along both walls, a weighing scale, a wooden counter with a worn laptop on it angled away from the camera, its screen a soft neutral glow. The dealer in a plain cream kurta sits behind the counter in three-quarter profile, one hand on the laptop, looking towards a farmer standing backlit in the doorway with a bicycle outside; neither face is turned to the camera. Exactly one orange-coloured object in the frame: the painted rim of the weighing scale's dial. No other saturated colour. No posed smiles. No text, no readable signage, no printed sack graphics, no logos or brand marks anywhere — the sacks are plain woven jute or unprinted white. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the dealer and counter held inside the central 60% of the width and central 50% of the height so the frame survives 4:3, 16:9 and 21:9 crops. Natural skin texture, gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S5-SITUATION · `sap-access/situation.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/5.6, golden-hour light with long shadows, muted palette of dust beige, steel grey, slate blue and off-white. The dispatch yard of a large fertiliser plant in India: a row of trucks being loaded with plain white sacks from a covered bay, a conveyor feeding the bay, silos and a pipe rack beyond, a weighbridge cabin with a small window at the edge of the yard. Workers in the middle distance in partial profile, lifting and stacking, none facing the camera. Exactly one orange-coloured object in the frame: the folded corner of a truck's tarpaulin. No other saturated colour — no yellow-and-black hazard striping on kerbs, bumpers, bollards or the weighbridge, no painted safety markings, no red or yellow anywhere. No text, no readable signage, no number plates that can be read, no logos or brand marks on trucks, sacks or buildings. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the loading bay held inside the central 60% of the width and central 50% of the height so the frame survives a 21:9 strip crop through the middle. Gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S5-DETAIL · `sap-access/detail.jpg`**

> Photorealistic editorial close-up photograph, 50mm lens at f/2.5, warm side light from a shop doorway, muted palette of jute beige, dust brown and off-white. A dealer's wooden counter seen from slightly above: a pair of hands typing on an older, dusty laptop whose screen is angled away with only a soft neutral glow and no visible interface; beside it a phone face-up but dark, a long cloth-bound ledger held open with a rubber band, a pen, a steel tea glass, the corner of a jute sack at the edge of frame. Only the hands and forearms are visible, in a plain cream sleeve. Exactly one orange-coloured object in the frame: the rubber band on the ledger. No other saturated colour. No text that can be read in the ledger or on any screen, no logos or brand marks. No padlocks, shields, binary or floating graphics. 4:5 portrait aspect, 2000×2500 pixels, the hands and laptop inside the central 60% of the frame. Natural skin texture, gentle film-like tonality, shallow depth of field, no HDR, no heavy grain.

---

### S6 · Confectionery and snacks manufacturer — cloud ERP for its retail chain
Story: `/case-studies/Zero-trust-for-ERP-Access` · key `erp-access` · serves industries manufacturing, retail

**S6-HERO · `erp-access/hero.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/2.8, warm interior lighting with daylight from a glass frontage, muted palette of warm cream, brass, walnut brown and off-white. A modern Indian sweets-and-snacks shop in a city: long glass display counters with trays of sweets and plain-packaged snacks, brass scales, a wall of unprinted gift boxes, ceiling pendant lights. Behind the counter a store assistant in a plain white uniform stands in three-quarter rear view at a point-of-sale terminal whose screen faces away from the camera with only a soft neutral glow, weighing a box; a customer in partial profile waits on the near side. Exactly one orange-coloured object in the frame: the ribbon on one gift box. No other saturated colour. No person looks at the camera; no posed smiles. No text, no readable signage, no printed packaging graphics, no logos or brand marks anywhere — packaging is plain foil, kraft or white. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the assistant and counter held inside the central 60% of the width and central 50% of the height so the frame survives 4:3, 16:9 and 21:9 crops. Natural skin texture, gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S6-SITUATION · `erp-access/situation.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/4, cool even factory lighting, muted palette of stainless steel, pale grey, slate blue and off-white. A packing line in an Indian snacks factory: a stainless conveyor carrying plain unprinted foil packets towards a cartoning station, an operator in a white coat, hairnet and gloves in three-quarter rear view checking packets as they pass, a second operator far down the line in partial profile, cartons stacked on a pallet. Exactly one orange-coloured object in the frame: the near operator's gloves. No other saturated colour. No person looks at the camera. No text, no readable labels, no printed packet graphics, no logos or brand marks anywhere. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the near operator and conveyor held inside the central 60% of the width and central 50% of the height so the frame survives a 21:9 strip crop through the middle. Gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S6-DETAIL · `erp-access/detail.jpg`**

> Photorealistic editorial close-up photograph, 50mm lens at f/2.8, warm light from a small window, muted palette of cream, walnut brown and off-white. A store's back-office desk seen from slightly above: a pair of hands holding a tablet at an angle, its screen showing only a soft neutral glow with no visible interface; beside it a small receipt printer with a blank paper tail, a stack of plain cartons, a calculator, a cup of tea. Only the hands and forearms are visible, in a plain white sleeve. Exactly one orange-coloured object in the frame: a strip of ribbon lying across the cartons. No other saturated colour. No text that can be read on the receipt, cartons or screen, no logos or brand marks. No padlocks, shields, binary or floating graphics. 4:5 portrait aspect, 2000×2500 pixels, the hands and tablet inside the central 60% of the frame. Natural skin texture, gentle film-like tonality, shallow depth of field, no HDR, no heavy grain.

---

### S7 · Public-sector insurer — contextual access and MFA inside their own data centre
Story: `/case-studies/Zero-trust-On-Premise-for-Government-enterprises` · key `government` · serves industries government-psu (insurance moves to S8)

**S7-HERO · `government/hero.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/4, morning daylight through tall windows and rows of tube lights, muted palette of pale institutional green, grey, teak brown and off-white. A large regional office hall of a public-sector insurance organisation in India: long rows of desks with desktop computers, ceiling fans turning, bundled files in cabinets along the walls, a wall clock, a notice board with blank pinned sheets. Employees seen from behind and in partial profile at their desks, monitors angled away and showing only a soft neutral glow; one employee in the middle distance walking down the aisle carrying a file, face turned away. Exactly one orange-coloured object in the frame: that file's cover. No other saturated colour. No person looks at the camera; no posed smiles. No text, no readable signage, no legible notices or screens, no logos, emblems or brand marks anywhere. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the aisle and walking employee held inside the central 60% of the width and central 50% of the height so the frame survives 4:3, 16:9 and 21:9 crops. Natural skin texture, gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S7-SITUATION · `government/situation.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/4, cool blue-white cold-aisle lighting, muted palette of slate, steel grey and off-white. A corridor of an organisation's own data centre in India, seen through and past a glass partition: rows of full-height equipment racks with blank grey doors, raised-floor tiles, overhead cable trays, a fire-suppression sign panel left blank. An engineer in a plain dark grey shirt stands in three-quarter rear view at one open rack, a laptop balanced on a service cart with its screen angled away and showing only a soft neutral glow, his face turned into the rack. Exactly one orange-coloured object in the frame: a single cable tie on the cart's cable bundle. No other saturated colour. No person looks at the camera. No text, no readable rack labels, no logos or brand marks on any equipment. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the engineer and rack held inside the central 60% of the width and central 50% of the height so the frame survives a 21:9 strip crop through the middle. Gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S7-DETAIL · `government/detail.jpg`**

> Photorealistic editorial close-up photograph, 50mm lens at f/2.8, soft daylight from the left, muted palette of grey, teak brown and off-white. An office desk seen from slightly above: a hand places a small hardware security key beside a plain keyboard; next to it a phone propped against a pen holder with its screen showing only a soft neutral glow and no visible interface, an identity card lying face-down on its lanyard, a bound file, a steel tea glass. Only the hand and forearm are visible, in a plain white shirt cuff. Exactly one orange-coloured object in the frame: the body of the hardware key. No other saturated colour. No text that can be read on the card, file or screen, no logos or brand marks. No padlocks, shields, binary or floating graphics. 4:5 portrait aspect, 2000×2500 pixels, the hand and key inside the central 60% of the frame. Natural skin texture, gentle film-like tonality, shallow depth of field, no HDR, no heavy grain.

---

### S8 · Private life insurer — Windows MFA at the endpoint, device binding, DC-DR (NEW)
Story: `/case-studies/zero-trust-for-life-insurance` (new) · key `life-insurance` · serves industries insurance

**S8-HERO · `life-insurance/hero.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/2.8, bright diffuse daylight through floor-to-ceiling glass, muted palette of pale grey, light oak, soft sage green and off-white. A modern life-insurance branch floor in an Indian city: glass-partitioned meeting bays, low planters, clean desks. In the near bay an advisor in a plain navy blazer sits in three-quarter rear view across a desk from a customer couple seen in partial profile, a laptop between them angled away from the camera with only a soft neutral glow, a printed form and a pen on the desk; none of the three faces is turned to the camera. Further back, colleagues at desks out of focus. Exactly one orange-coloured object in the frame: the binder clip on the form. No other saturated colour. No posed smiles. No text, no readable signage, no legible forms or screens, no logos or brand marks anywhere. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the advisor's desk held inside the central 60% of the width and central 50% of the height so the frame survives 4:3, 16:9 and 21:9 crops. Natural skin texture, gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S8-SITUATION · `life-insurance/situation.jpg`**

> Photorealistic editorial documentary photograph, 35mm lens at f/2.8, early-morning window light, muted palette of warm grey, pale wood, slate blue and off-white. A tidy home desk in an Indian apartment at the start of a workday: an employee in a plain light-blue shirt seen in three-quarter rear view, seated, in the act of opening a laptop whose screen is just lifting and shows only a soft neutral glow with no visible interface; a phone lying face-up beside the laptop, dark; a lanyard and a notebook on the desk; a window with a balcony railing and a potted plant behind. Face turned away, no eye contact. Exactly one orange-coloured object in the frame: the phone's case. No other saturated colour. No text, no readable content on any screen or page, no logos or brand marks anywhere. No padlocks, shields, binary, glowing lines or floating graphics. 3:2 aspect, 3000×2000 pixels; the employee and laptop held inside the central 60% of the width and central 50% of the height so the frame survives a 21:9 strip crop through the middle. Natural skin texture, gentle film-like tonality, no HDR, no heavy grain, no lens flare.

**S8-DETAIL · `life-insurance/detail.jpg`**

> Photorealistic editorial close-up photograph, 50mm lens at f/2.5, soft window light from the upper left, muted palette of pale grey, light oak and off-white. A desk seen from slightly above: one hand rests on a laptop's keyboard while the other holds a phone upright beside the screen, both screens angled away and showing only a soft neutral glow with no visible interface, icons or text — the gesture of confirming something on the phone before the laptop opens. A lanyard and an identity card face-down on the desk, a pen, a small plant. Only the hands and forearms are visible, in a plain light-blue sleeve. Exactly one orange-coloured object in the frame: the lanyard. No other saturated colour. No text that can be read anywhere, no logos or brand marks on either device. No padlocks, shields, binary or floating graphics. 4:5 portrait aspect, 2000×2500 pixels, the two hands and devices inside the central 60% of the frame. Natural skin texture, gentle film-like tonality, shallow depth of field, no HDR, no heavy grain.

---

## Part 5 · What happens next

1. **Confirm** the PDF's government-owned insurer (p.7–8) is the same organisation as CS7. If yes, CS7 gets enriched; if no, it becomes a ninth story and needs its own three prompts.
2. Run the **eight HERO prompts** first and drop the files in Downloads as `<key>-hero.png`. They unlock the hero plate, hub cards, industry story band, related-rail thumbnails and OG cards in one build.
3. Run the sixteen SITUATION and DETAIL prompts when convenient — they only affect the story pages themselves.
4. Build order on my side: targets 1, 4, 5, 6 together → 2, 3 → 7 (new story + CS7 enrichment) → re-measure the story band depth and the hub, re-run the edge audit.

Optional, not in this plan: a hub header mosaic from the eight heroes. Worth doing only after the cards carry photos — the cards may be enough.
