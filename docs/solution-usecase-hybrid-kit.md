# Solution Use-Case Illustrations — Hybrid Kit v2
Cut-out photography (raster) + live console UI (DOM) · 14 cutouts · 12 components · 53 scenes

---

## How this works

Nothing that is a screen gets generated. The person and the physical objects are photographs with the background removed. Every screen, tile, panel, connector, badge and label is real DOM rendered in the existing InstaSafe console style, pulled from the repo — so it themes with `--il-*` tokens, is crisp at any DPI, holds real text, and is hoverable, clickable and animatable.

**The registration trick:** every generated laptop, phone, monitor and tablet is produced with a *completely blank matte screen*. The DOM screen component is positioned over that blank rectangle with a CSS transform. The device is real; the interface is live.

**Pipeline per cutout:** generate in ChatGPT with the persona character sheet attached → remove background → export PNG with alpha at 2× → drop into the illustration repo under `/people/` → record the screen-rectangle corner coordinates in a sidecar JSON so the DOM screen registers without hand-tuning per scene.

---

# PART 1 — THE FOURTEEN CUTOUT PROMPTS

Each prompt is complete. Attach the persona character sheet and replace the bracket. Do not add anything else.

Persona assignment follows the role mapping already in the illustration repo — the pose is the slot, the persona fills it. Poses 11–14 are external roles and must **not** use the four personas; generate distinct one-off people so vendors visibly read as outsiders.

---

**CUT-01 · Seated, three-quarter rear, gaze down-right**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Seated at a plain desk in three-quarter rear view, body angled thirty degrees from camera, head turned slightly down and to the right as if reading something just off the lower-right edge of frame; face largely hidden, no eye contact with the camera. Both hands resting on the keyboard of a slim silver laptop. The laptop screen is completely blank matte dark grey — no glow, no reflection, no interface, no icons, no text of any kind. Wearing a plain muted slate blue-grey knit sweater and dark trousers, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture beyond the desk and laptop. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to just below the desk edge, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-02 · Seated, front three-quarter, gaze up-left**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Seated at a plain desk in front three-quarter view, body angled thirty degrees from camera, chin slightly raised and head turned up and to the left as if looking at something floating above the left edge of frame; calm attentive expression, not smiling at the camera, no eye contact with the camera. One hand resting on a slim silver laptop, the other relaxed on the desk. The laptop screen is completely blank matte dark grey — no glow, no reflection, no interface, no icons, no text of any kind. Wearing a plain charcoal collared shirt, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture beyond the desk and laptop. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to just below the desk edge, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-03 · Standing with phone, gaze down-left**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Standing upright, body angled fifteen degrees to the left of camera, head tilted down and turned to the left, looking at a phone held in both hands at chest height on the left side of the body; absorbed in the phone, no eye contact with the camera. The phone screen is completely blank matte dark grey — no glow, no reflection, no interface, no icons, no text of any kind. Wearing a plain white cotton shirt and warm tan trousers, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture of any kind. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to mid-calf, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-04 · Standing with phone, gaze down-right (mirror of CUT-03)**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Standing upright, body angled fifteen degrees to the right of camera, head tilted down and turned to the right, looking at a phone held in both hands at chest height on the right side of the body; absorbed in the phone, no eye contact with the camera. The phone screen is completely blank matte dark grey — no glow, no reflection, no interface, no icons, no text of any kind. Wearing a plain white cotton shirt and warm tan trousers, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture of any kind. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to mid-calf, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-05 · Seated side profile, gaze level-right**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Seated on a plain chair in full side profile facing right, back straight, head level and looking straight ahead to the right as if at something at eye height off the right edge of frame; composed and unhurried, no eye contact with the camera. Hands folded loosely in the lap, no device held. Wearing a plain muted slate blue-grey sweater and dark trousers, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture beyond the plain chair. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to mid-shin, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-06 · Standing, arms folded, level gaze left**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Standing upright with arms folded across the chest, body squared to camera, head turned to the left with a level gaze as if reviewing something at eye height off the left edge of frame; assured and unhurried expression, no eye contact with the camera. No device held. Wearing a plain dark charcoal shirt with sleeves slightly rolled, dark trousers, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture of any kind. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to mid-calf, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-07 · Seated leaning back, relaxed, gaze up-right**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Seated and leaning back comfortably in a plain chair, body angled twenty degrees to the right of camera, one hand resting lightly on the trackpad of a slim silver laptop on the desk, the other arm relaxed on the chair arm; head raised and turned up to the right as if glancing at something floating above the right edge of frame, relaxed and unbothered, no eye contact with the camera. The laptop screen is completely blank matte dark grey — no glow, no reflection, no interface, no icons, no text of any kind. Wearing a plain oatmeal knit sweater and dark trousers, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture beyond the desk, chair and laptop. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to just below the desk edge, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-08 · Half-turn walking with laptop bag, gaze forward-left**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Mid-stride walking to the left, body in three-quarter view turned fifteen degrees from camera, a plain unbranded shoulder laptop bag on the near shoulder held with one hand on the strap; head facing forward-left in the direction of travel, purposeful and calm, no eye contact with the camera. No device held or visible. Wearing a plain slate blue-grey overshirt, dark trousers, plain shoes, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture of any kind. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to the ankles, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-09 · Seated at a two-monitor desk, three-quarter rear**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Seated at a plain desk in three-quarter rear view, body angled thirty degrees from camera, facing two identical slim monitors on simple stands positioned side by side in front; head level, attention on the monitors, face largely hidden, no eye contact with the camera. One hand on a plain keyboard, the other on a plain mouse. Both monitor screens are completely blank matte dark grey — no glow, no reflection, no interface, no icons, no text of any kind. Wearing a plain dark charcoal t-shirt, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture beyond the desk, chair, keyboard, mouse and two monitors. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to just below the desk edge, both monitors fully inside frame, subject and monitors centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-10 · Standing at a high counter with tablet, gaze down**

> Studio photograph, cut-out ready. [PERSONA — character sheet attached]. Standing at a plain waist-height counter, body squared to camera and leaning very slightly forward, both hands holding a tablet flat on the counter surface; head tilted down looking at the tablet, focused, no eye contact with the camera. The tablet screen is completely blank matte dark grey — no glow, no reflection, no interface, no icons, no text of any kind. Wearing a plain olive work shirt with sleeves rolled to the forearm and dark trousers, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture beyond the plain counter and tablet. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to just below the counter edge, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-11 · External: IT AMC vendor engineer** *(do not use a persona — generate a new person)*

> Studio photograph, cut-out ready. A man in his forties with short greying hair and a trimmed beard, a practical field-service look. Standing upright, body angled fifteen degrees to the right of camera, holding an older scuffed dark grey laptop open on one forearm like a clipboard, the other hand poised over its keyboard; head tilted down and turned to the right looking at the screen, businesslike, no eye contact with the camera. The laptop screen is completely blank matte dark grey — no glow, no reflection, no interface, no icons, no text of any kind. Wearing a plain mid-blue button shirt with the sleeves rolled, dark work trousers, and a plain blank visitor lanyard with an empty white card and no writing or logo of any kind on it. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture of any kind. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to mid-calf, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-12 · External: statutory auditor** *(do not use a persona — generate a new person)*

> Studio photograph, cut-out ready. A woman in her fifties with short dark hair and rimless glasses, composed and formal. Seated upright on a plain chair in three-quarter view angled twenty degrees to the left of camera, an open plain manila document folder held in both hands at desk height, a second closed folder squared on the desk beside her; head tilted down and turned to the left as if reading a page in the folder, methodical, no eye contact with the camera. The folder pages are entirely blank cream paper with no writing, no lines, no marks of any kind. No device visible. Wearing a plain dark navy blazer over a plain white blouse, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture beyond the plain desk, chair and folders. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to just below the desk edge, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-13 · External: OEM support technician** *(do not use a persona — generate a new person)*

> Studio photograph, cut-out ready. A woman in her thirties with dark hair tied back, a technical field-support look. Standing upright, body squared to camera, a plain grey hard-shell tool case held in one hand at her side, the other hand raised to chest height holding a small plain diagnostic handset with a completely blank matte dark grey screen — no glow, no reflection, no interface, no icons, no text of any kind; head turned to the right with a level gaze as if assessing equipment off the right edge of frame, focused, no eye contact with the camera. Wearing a plain dark grey technical work shirt with the sleeves rolled, dark trousers, and a plain blank visitor lanyard with an empty white card and no writing or logo of any kind on it. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture of any kind. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to mid-calf, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

**CUT-14 · External: offshore development partner** *(do not use a persona — generate a new person)*

> Studio photograph, cut-out ready. A man in his late twenties with dark curly hair, a relaxed engineering look, plain over-ear headphones resting around his neck. Seated at a plain desk in three-quarter view angled twenty-five degrees to the left of camera, both hands on the keyboard of a slim dark grey laptop; head raised and turned up to the right as if glancing at something floating above the right edge of frame, mid-thought, no eye contact with the camera. The laptop screen is completely blank matte dark grey — no glow, no reflection, no interface, no icons, no text of any kind. Wearing a plain dark green t-shirt, no logos, no patterns, no lanyard. Single soft key light from the upper left at forty-five degrees, gentle fill from the right, no rim light, no coloured light, neutral white balance. Seamless flat mid-grey studio backdrop, evenly lit, no cast shadow on the backdrop, no props or furniture beyond the desk, chair and laptop. Shot at eye level on a 50mm lens, no perspective distortion. Framed from the top of the head to just below the desk edge, subject centred with even margin on both sides. Photorealistic, sharp focus throughout, natural skin texture, no retouching gloss, no film grain. No text anywhere in the image.

---

### Post-generation checklist per cutout
- Screen rectangles genuinely blank. Any hint of UI means regenerate, not retouch.
- Key light reads as upper-left. A cutout lit from the right cannot sit beside the others.
- Background removed cleanly at hair and between fingers; export PNG with alpha at 2×.
- Record the four screen-rectangle corner coordinates into `people/<id>.json` alongside the PNG.
- No lanyard text, no bag branding, no visible logos anywhere.

---

# PART 2 — THE DOM COMPONENT KIT

All twelve render in the existing InstaSafe console style taken from the repo — same surface treatment, same border weight, same radius scale, same IBM Plex Mono data layer, same `#FF5C1A` accent, no drop shadows. Claude Code should extend the console's existing primitives rather than author new visual language. Every component themes from `--il-*` tokens, so light and dark come free.

**`uc-stage`** — layout wrapper. CSS grid with named anchor areas (`gaze-near`, `gaze-far`, `opposite`, `overhead`, `screen`). Takes a cutout id and reads its sidecar JSON to place the `screen` area over the device rectangle. Enforces the composition rule: primary component always lands in the cutout's gaze direction.

**`uc-device-screen`** — the live screen that registers to a raster device. Accepts any child component. Handles the perspective transform and a subtle screen-edge inner border so it seats into the physical bezel.

**`uc-tile-grid`** — portal application tiles. Tile states: `available`, `in-scope`, `out-of-scope` (rendered as absent, not greyed — the point is invisibility), `hover`, `active`. This is the workhorse; it appears in over half the scenes.

**`uc-auth-card`** — authentication method list with one method selected and a step-up state. Methods come from the real six; no third-party authenticator logos, name them in text.

**`uc-status-pip`** — `granted` / `denied` / `pending` / `expired`. Small, monospace label, animatable transition between states.

**`uc-connector`** — SVG path between two anchors. States: `active` (accent, draw-on animation), `ghost` (dashed, dimmed — the old path), `blocked` (terminates in a stop cap, never reaches). Draw-on respects `prefers-reduced-motion`.

**`uc-policy-chips`** — inline chip row for constraints: time window, engagement dates, geo condition, device posture, clipboard, download, watermark. Chips are toggleable in interactive scenes.

**`uc-session-panel`** — session recording panel: record indicator, elapsed timer, device/location lines, scrolling activity ticks. Modelled directly on the console's session view.

**`uc-resource-row`** — a server, database, application or appliance as a row with a reach state (`reachable`, `unreachable`, `session-scoped`). Stacks into walls of resources.

**`uc-scope-wall`** — grid of resource rows where only the in-scope few render and the rest are visibly absent. The visual argument for least privilege.

**`uc-log-strip`** — event ticker in IBM Plex Mono, one line per event, append animation. Used wherever "the control is the evidence" is the point.

**`uc-session-overlay`** — containment treatment applied over a `uc-device-screen`: faint diagonal watermark lattice plus clipboard and download state badges. Never claims screenshot blocking.

### Interaction contract
Hover reveals detail on a single element, never the whole scene. Click toggles a state that is the actual argument of the use case. Scroll advances multi-step scenes one step per viewport third. Reduced motion renders the end state. Mobile renders one composed static state with all copy intact — the interaction is a progressive enhancement, never the only way to get the message.

---

# PART 3 — SCENE ASSEMBLY MAP

Format: `ID · cutout · components · the interaction`

### /solutions/secure-remote-access
- **SRA-01** Collaboration & ERP through one portal · CUT-01 · `device-screen` + `tile-grid` + `connector` · hover a tile, its connector draws to a `resource-row`; one arch, many rooms
- **SRA-02** Extend compliance outward · CUT-01 and CUT-03 side by side · two `auth-card`s + `status-pip`s · toggling any policy chip updates *both* cards identically — the point is that they are the same policy
- **SRA-03** Monitor everything · CUT-06 · `log-strip` + `connector` fan from four small `device-screen`s · hover any source, its events isolate in the strip

### /solutions/vpn-alternative
- **VPN-01** Network membership vs one application · CUT-01 · `scope-wall` + `connector` · toggle switches the wall from fully reachable to one lit row; the ghost connectors stay visible
- **VPN-02** Scannable concentrator vs blackened · no cutout · `resource-row` wall + `connector` in `blocked` state · scanning probes animate in and terminate at stop caps; one `active` connector for the authenticated user
- **VPN-03** Backhaul vs direct · CUT-01 · `connector` ghost detour + `connector` active direct · toggle; a monospace latency figure updates with it
- **VPN-04** Hardware economics vs software scaling · no cutout · `resource-row` stack + `status-pip` · a user-count control adds rows instantly on one side and shows a procurement stall on the other
- **VPN-05** Staged migration · CUT-08 · `tile-grid` + two `connector` sets + `status-pip` · three-step scroll: pilot, expansion, decommission; rollback affordance stays present throughout

### /solutions/third-party-access
- **TPA-01** IT AMC vendor · CUT-11 · `device-screen` + `session-panel` + `policy-chips` (business hours, engagement dates) + `resource-row` ×2 · click outside the time window and the connector drops to `blocked`
- **TPA-02** Statutory auditor · CUT-12 · `device-screen` + `session-overlay` (watermark, download blocked) + `log-strip` · attempting the download badge writes a denial line into the log — evidence of the control is the control
- **TPA-03** Offshore dev partner · CUT-14 · `tile-grid` (three in-scope) + `scope-wall` with production absent + `policy-chips` (clipboard) · hover the absent production region, nothing resolves; that is the message
- **TPA-04** OEM support · CUT-13 · `resource-row` wall + `connector` + a countdown in `policy-chips` · the timer runs down live and the connector retracts to `expired`
- **TPA-05** The pattern · CUT-11 · all five in sequence · scroll steps: scope, deliver, constrain, record, end — ending with one deprovision action that clears everything but the `log-strip`

### /solutions/byod
- **BYD-01** Identity first · CUT-04 · `device-screen` on the phone + `auth-card` with six methods · click a method, the card steps up and the `status-pip` resolves
- **BYD-02** Contained delivery · CUT-03 · `device-screen` + `session-overlay` + `tile-grid` · drag a work item toward the edge of the screen area; it will not leave
- **BYD-03** Session controls · CUT-04 · `device-screen` + `session-overlay` + `policy-chips` · toggle each control and watch the screen treatment change; no screenshot-block claim anywhere
- **BYD-04** Context limits · CUT-03 · `policy-chips` (geo, time, single-device) + `status-pip` · move the geo or time control outside the window, access resolves to `denied`
- **BYD-05** Graduated trust · CUT-04 · `auth-card` + `tile-grid` + `status-pip` · opting in to posture unlocks a second tile group; opting out returns it, no penalty framing

### /solutions/secure-cloud-access
- **CLD-01** SaaS under one login · CUT-02 · `auth-card` + `tile-grid` of six · one sign-in resolves every tile at once
- **CLD-02** Cloud-private gateways · CUT-02 · three `resource-row` groups + `connector` split · hover any group, identical policy chips appear on all three
- **CLD-03** Hybrid, one policy · no cutout · `policy-chips` + two `resource-row` groups · edit one chip, both groups update — policy extends rather than duplicates
- **CLD-04** One log across everything · CUT-06 · `log-strip` + `connector` fan · filter by source; the strip stays one strip

### /solutions/devops-security
- **DEV-01** SSH and RDP server access · CUT-09 · `resource-row` wall + `session-panel` + `connector` · request opens one row, closing it seals the row again
- **DEV-02** The toolchain goes dark · CUT-14 · `scope-wall` public view vs portal view + `tile-grid` · toggle between what the internet sees and what the authenticated developer sees
- **DEV-03** Segmentation · CUT-14 · two `tile-grid`s with different `policy-chips` · switch between intern and SRE; the tiles and the chips both change
- **DEV-04** Database lane · CUT-09 · `resource-row` with engine labels + `status-pip` · GA, beta and alpha states render distinctly; beta and alpha never read as GA
- **DEV-05** Privacy first · CUT-14 · `connector` direct + a vendor `resource-row` with no connector attached · hover the vendor row; there is nothing to reveal

### /solutions/secure-voip
- **VOI-01** Call quality survives security · CUT-05 · `connector` ghost detour vs active direct + a monospace jitter figure · toggle
- **VOI-02** Telephony leaves the internet · no cutout · `resource-row` exposed vs blackened + `connector` in `blocked` · toggle
- **VOI-03** The remote seat equals the office seat · CUT-05 and CUT-10 · two identical `connector`s to one `resource-row` · hover either, identical policy chips

### /solutions/hybrid-work
- **HYB-01** Same door, Tuesday and Wednesday · CUT-01 and CUT-07 · two identical `auth-card`s + one shared `resource-row` · a location control switches context; nothing else changes
- **HYB-02** No ceremony · CUT-07 · `status-pip` already `granted` + `connector` already drawn on load · the only scene that starts finished
- **HYB-03** The personal-device lane is real · CUT-03 · `tile-grid` + `session-overlay` on one lane only · switch lanes; both arrive
- **HYB-04** One audit trail · CUT-06 · `log-strip` + `connector` fan from four contexts · filter by location; one trail

### /solutions/privileged-access
- **PRV-01** Harder gates · CUT-09 · `auth-card` in step-up state + `status-pip` · a standard factor is not enough here; the card demands the harder one
- **PRV-02** Narrow windows · CUT-09 · `policy-chips` time window + countdown + `connector` · runs down live, connector expires
- **PRV-03** Recorded sessions · CUT-09 · `session-panel` + `log-strip` · scrub the activity ticks; the record is the deliverable
- **PRV-04** Jump boxes retire · no cutout · `resource-row` wall with a struck-through jump host + `connector` direct · toggle old and new paths
- **PRV-05** Attribution on shared root · CUT-06 · three `status-pip`s into one `log-strip` · hover any line; it names a human, not an account

### /solutions/compliance
- **CMP-01** The control is the evidence · CUT-12 · `log-strip` + an export affordance · nothing is assembled on demand; the record already exists
- **CMP-02** Vendor oversight answered with replay · CUT-12 · `session-panel` in replay + `log-strip` · scrub a past third-party session
- **CMP-03** Residency and the fence · no cutout · `resource-row` + `policy-chips` geo · no map, no framework logos, no jurisdiction naming until legal signs off

### /solutions/mergers-acquisitions
- **MNA-01** Day-one bridge · CUT-08 · two `tile-grid`s + `connector` between + `status-pip` · publish tiles across the line; the two `resource-row` groups stay separate
- **MNA-02** Due diligence before the deal · CUT-12 · `tile-grid` scoped to one + `session-panel` · pre-close access is narrow and recorded
- **MNA-03** The clean unwind · no cutout · `tile-grid` + `log-strip` · one deprovision action; tiles clear, the log does not

### /solutions/legacy-apps
- **LGY-01** The unpatchable becomes unreachable · CUT-01 · `auth-card` + `resource-row` legacy · the app is untouched; everything happens in front of it
- **LGY-02** Green screen in a new frame · CUT-01 · `device-screen` + `session-panel` · the old front-end delivered inside a governed session
- **LGY-03** Old iron, new doorbell · CUT-10 · `auth-card` + `resource-row` appliance · modern authentication on gear that predates it

### /solutions/database-access
- **DBA-01** The shared key retires · CUT-09 · `resource-row` + `log-strip` · toggle from shared connection string to named human sessions; the log gains names
- **DBA-02** Session-scoped reach · CUT-09 · `scope-wall` of databases + `connector` · one session reaches one database, not the subnet
- **DBA-03** Audit as an export · CUT-12 · `log-strip` + export affordance · one motion

### /solutions/vdi-alternative
- **VDI-01** You wanted access, not a farm · CUT-07 · `device-screen` nested-desktop vs `tile-grid` direct · toggle; the nested frame disappears
- **VDI-02** Where true VDI stays, it gets a gate · CUT-06 · `resource-row` VDI pool + `auth-card` · the farm remains, the entry is examined

---

## Build order

1. Generate CUT-01 and remove background. It covers the most scenes.
2. Build `uc-stage`, `uc-device-screen`, `uc-tile-grid`, `uc-connector` — enough for SRA-01.
3. Assemble SRA-01 and verify on both themes at hero, card and grid widths before anything else is generated or built.
4. Generate the remaining thirteen cutouts in one batch once the registration workflow is proven.
5. Build the remaining eight components.
6. Compose the 53 scenes; they are configuration at that point, not authoring.
