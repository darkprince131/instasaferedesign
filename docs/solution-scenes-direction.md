# Solution scenes — direction contract (SRA-01 rebuild, 2026-09-03)

Written before code, per the impeccable new-work flow. This is an *extension of the established `.iz` world*, not a new visual identity: tokens, type, surface language and motion vocabulary are the site's. What is decided here is the scene grammar every solution use-case will reuse.

## What the last build got wrong (evidence, not blame)

- Connector lines between a photograph and a panel read as a diagram laid over a picture. Gone.
- The matte was mine and it was unrefined; the user has clean background-removed exports (Canva, 2×). Those are the assets now.
- UI painted onto the laptop's screen with no window chrome looked like a fake desktop. Real screens have title bars, tabs, an address bar. A 164-px screen cannot hold that at readable size, so **nothing goes on the laptop**.
- The compact tile marks were unreadable. There is no compact variant any more; a tile is a mark at 28 px with its name.

## Contract

**THESIS.** One login, and every tool she needs opens in the same window. The scene refuses the category default — a dashboard mock floating beside a stock photo, joined by arrows — and instead shows the actual thing: a browser window whose tabs change on their own, from the portal to SAP to Salesforce to a private database, without a second sign-in. The tab switch *is* the argument.

**OWN-WORLD.** The `.iz` console: 1 px `--line-strong` borders, `--r-lg` radius, `--surface-2` title bars with the three dots, `--mono` for anything that is data. One orange per scene, and it lives on the active tab's underline and the active tile. Photography is a clean cutout on the theme ground; no backdrop, no frame around the person. Shadows exist only where a real window would cast one — an offset, blurred `--panel-sh`, never a halo.

**STORY.** A visitor sees a real person at a real laptop and, floating where she is looking, a browser that keeps opening her tools. They understand *one door, many rooms* before they read a word. Hovering the window pauses it; clicking a tab takes it. The caption beneath names who and what: `sophia.s · managed laptop · one session`.

**FIRST VIEWPORT (≥ 900 px).** Two-column stage. Left, the photograph cropped bust-to-desk, laptop lid dark. Right, overlapping the photograph's top-right corner by ~40 px so the two are one composition, the browser window at 440–520 px wide: title bar (dots · `InstaSafe Portal`), tab strip (Portal · SAP · Salesforce · reports-db), address bar that changes with the tab, content pane. Portal tab: Sophia's real tiles, 3 × 2, marks + names. App tabs: an honest placeholder — app name, three grey rows, and a chip `reached via InstaSafe · TCP 8443` — never invented app content. Under the stage, one mono caption line.

**FORM.** Browser window as the product's native form; no concept tournament — this extends the site's console grammar. Motion: **shared-element underline** (layoutId) between tabs, **crossfade + 4 px slide** on content (AnimatePresence, ease-out, 320 ms), address bar **text morph** by crossfade. Auto-advance every 2.6 s while in view; pauses on hover/focus; `prefers-reduced-motion` renders the Portal tab static with no timer. Mobile (< 640): photograph cropped to bust, window full width beneath it, same behaviour.

## What this retires

`UcDeviceScreen`, the matrix3d registration and the sidecar screen quads are parked, not deleted — a later scene (two monitors, cut-09) may earn them at a size that works. `UcConnector` is parked for the same reason. No scene in this family draws a line.

## Acceptance

- Photograph is the Canva export, untouched; edges clean on both themes.
- Nothing rendered on the laptop screen.
- Window chrome reads as a real browser: dots, title, tabs, address bar. Tab labels ≥ 4.5:1; underline ≥ 3:1; tile names ≥ 4.5:1 — measured, both themes.
- Tabs advance on their own, pause on hover, respect reduced motion.
- 1200 / 760 / 375: composition holds, no horizontal scroll, all copy present.
- One orange.

## SRA-01 as built (2026-09-03) — the grammar the other scenes reuse

Six tiles orbit the person, layered behind the transparent cutout. Selecting a tile (click, keyboard, or 2.6 s auto-advance that pauses on hover/focus) shows the InstaSafe **session console** big beside the person, and the same console mini-mapped onto the photographed screen via `UcStage`'s `screen` prop. Under 640 px the mapping is dropped and the tiles become a row. Files: `UcConsole.tsx`, `scenes/Sra01.tsx`, orbit + console blocks in `usecases.css`. The browser-window build (`UcWindow.tsx`) is unused.

## SRA-02 · Extend compliance outward — "The office follows the person"

- **Cutout:** cut-02 (Sophia, front ¾, gaze up-left, lid faces away → no mapping, honestly).
- **Tiles = contexts, not apps:** `Office LAN` · `Home Wi-Fi` · `Hotel` · `Mobile 4G` · `Airport` · `Client site`. Six, orbiting her; because she looks up-left the console goes left and the ring leans right/up.
- **Console:** the same four checks — identity, device, policy, route — and every context resolves them *identically*. The only line that changes is a fifth row, `network`, naming the context. That sameness is the argument; do not vary the verdicts.
- Caption: `sophia.s · same laptop · same policy`.

## SRA-03 · Monitor everything — "The activity leaves a trail"

- **Cutout:** cut-09 (Alen, two monitors, rear ¾). Face matches registry: Alen Joseph, it-operations. Both monitor quads are in the sidecar.
- **Tiles = access paths:** `sophia.s · office` · `sophia.s · home` · `alen.joseph · SSH` · `arjun.m · contractor` · `neha.v · analyst` · `olive.ketta · design`. Six, orbiting above the monitors.
- **Console:** a **log strip** — four mono lines for the selected path (`09:41:22 · allow · sophia.s → erp-frontend`, etc., handles and apps from `izUsers.tsx`, times invented, nothing else), with a head row `202 event types · one trail`. That number is an established platform fact on the site; no others.
- **Mapping:** left monitor = mini log strip (same component, mini). Right monitor = mini list of the six paths with the selected one lit. `UcStage` needs `screens` (array) instead of `screen`; sidecar screens[0] is the left monitor, [1] the right.
- Caption: `alen.joseph · it-operations · audit view`.

## /solutions/vpn-alternative — VPN-01 · "Network membership vs one application"

Same grammar as SRA-01, one change of subject: the tiles are **resources on the network**, not apps she uses, and the console shows two verdicts side by side.

- **Cutout:** cut-01 (Sophia, rear ¾, laptop mapped). Reused deliberately — the same person on two solution pages is continuity, not repetition.
- **Tiles = six things on the corporate network**, from her record and the site's own vocabulary: `erp-frontend` · `reports-db` · `file-share` · `hr-portal` · `prod-bastion` · `build-farm`. The first two are hers; the last four she has no business reaching.
- **Console = two columns under one bar, `InstaSafe · reach`.** Left column head `VPN · network member`, right head `InstaSafe · per-app`. For the selected tile, each column shows one verdict line: VPN column is *always* `reachable` (in `--tx-mute`, never green — being reachable is the problem); InstaSafe column is `allow` in `--allow` for her two, `not visible` in `--tx-mute` for the other four, with the resource rendered *absent* (dashed empty row) rather than crossed out. Below, one mono line: `lateral movement · VPN: possible · InstaSafe: none`.
- **Mini on the laptop:** the InstaSafe column only.
- Caption: `sophia.s · same laptop · no network membership`.
- Auto-advance and click as SRA-01. One orange: the selected tile.

The page's section (`VpnScenes`) carries the copy from `docs/content/InstaSafe_Content_Master_Vol2_Solutions.md` § /solutions/vpn-alternative; one scene for now, the other four wait for the kit's cutouts that don't exist yet (CUT-08 walking with bag is Alen and does exist — VPN-05 staged migration can follow).

## /solutions/third-party-access — the four externals, one page

The only page where every cutout was shot for its exact job. Same grammar; the console is `UcConsole`-shaped with the rows a contractor session actually has.

**External personas** are registry entries with `external: true` (so a face always matches a name), vendor-domain emails, head portraits cut from their own cutouts: `ext-amc` R. Iyer · AMC engineer · `r.iyer@amc-services.in`; `ext-auditor` M. Sundaram · statutory auditor · `m.sundaram@auditfirm.in`; `ext-oem` P. Nair · OEM support · `p.nair@oem-support.in`; `ext-dev` J. Fernandes · offshore developer · `j.fernandes@devpartner.io`. Fictional; domains obviously so.

- **TPA-01 · IT AMC vendor** — cut-11 (laptop mapped). Tiles = six systems: `erp-frontend`, `sap` (in scope), `reports-db`, `file-share`, `prod-bastion`, `hr-portal` (out). Console `InstaSafe · vendor session`: rows `scope · 2 of 6 systems`, `engagement · 01–30 Sep`, `hours · 09:00–18:00 IST`, `recording · on`, `clipboard · off`, then the verdict for the selected tile (`allow` / `not visible`). Mini = the six-row list like VPN-01's. Caption `r.iyer · own laptop · time-boxed`.
- **TPA-02 · Statutory auditor** — cut-12 (no device; console left, she looks down-left). Tiles = six read-only things: `general-ledger`, `reports-db`, `access-review`, `policy-register`, `session-replay`, `audit-export`. Console `InstaSafe · read-only session`: `watermark · on`, `download · blocked`, `clipboard · blocked`, `print · blocked`, verdict `read-only`; log line `deny · download · m.sundaram → <tile>` — the control is the evidence. Caption `m.sundaram · firm laptop · read-only`.
- **TPA-03 · Offshore dev partner** — cut-14 (laptop mapped). Tiles = `staging-api`, `bitbucket`, `jira`, `slack` (in scope) + `production`, `customer-db` (absent). Console rows `scope · 4 of 6`, `clipboard · off`, `session · recorded`, verdict. Mini = six-row list. Caption `j.fernandes · partner laptop · production not visible`.
- **TPA-04 · OEM support** — cut-13 (no mapping; handset). Tiles = plant systems: `plc-line-3`, `scada-hmi`, `historian`, `vendor-portal` (in scope), `plant-wifi`, `corporate-lan` (absent). Console `InstaSafe · maintenance window`: a **live countdown** `expires in 00:14:59` ticking each second (tabular numbers; reduced motion shows a static value), rows `window · 2h · approved by alen.joseph`, `recording · on`, verdict `allow` → when the countdown reaches zero (demo: it wraps at 00:00 back to 00:14:59) verdict flips to `expired` in `--deny`. Caption `p.nair · site visit · window closes on its own`.

Page section `TpaScenes`: copy from Vol2 § /solutions/third-party-access (kicker/lead per scenario; h2 from its hero: *Give vendors a door, not the keys.*).

## Signature interactions (2026-09-03) — one gesture per scene, no two alike

The orbit→console grammar stays the *material*; what changes is the move each scene owns. Shared primitives: `UcSwitch` (two-state segmented control, role="switch", mono labels, accent thumb slides with a spring, keyboard space/arrows) and `UcPip` (status pip: pending pulses, approved/denied/expired settle). Chips get a `whileInView` stagger entrance once (y 6→0, 40 ms apart). Motion: 240–360 ms, ease [0.2,0.7,0.2,1]; pips spring 400/28; `prefers-reduced-motion` renders end states, no entrance, no loops. Loops (stream, countdown) pause on hover and stop when out of view.

- **SRA-01** keeps the orbit; ambient: the session log timestamp ticks every 2.6 s on both consoles.
- **SRA-02** loses the six-chip orbit. One `UcSwitch` *Office ↔ Home Wi-Fi* above the console, the office and house pictograms as its two ends. Rows never change; the `network` row crossfades. Caption gains the other contexts in mono: `also hotel · airport · mobile · client site`.
- **SRA-03** chips stay as filters; the audit strip becomes a **live stream**: a new line every 1.8 s at the top from the selected path's pool, max five, oldest fades out, new one slides in from −6 px. Mini on the left monitor mirrors it.
- **VPN-01** `UcSwitch` *VPN ↔ InstaSafe* above a **single-column** reach console of six rows with framer `layout`: VPN = all six present, amber *reachable*; InstaSafe = the four non-entitled collapse to absent (height animates), the two entitled turn *allow*. Chips stay; clicking one highlights its row. Mini mirrors.
- **TPA-01** a **time-of-day scrubber** (`input[type=range]`, 00–24 h, mono readout `14:30 IST`) under the console; inside 09–18 and the engagement dates the verdict is *allow*, outside it flips to `outside hours · blocked` in `--deny`. Mini mirrors.
- **TPA-02** three **attempt buttons** under the console — Download · Copy · Print (Phosphor icons). Press: the button shakes (x ±3, 240 ms), a deny line is prepended to the log, the matching control row pulses once.
- **TPA-03** the two absent systems render as **dashed empty chips** in the orbit; hover/focus pops a `no such host` pip beside them. Nothing resolves — that is the message.
- **TPA-04** countdown stays; a **Request 1 h extension** button: press → `pending · alen.joseph` pulsing 1.6 s → `approved` and the countdown jumps +01:00:00 with a digit ticker. One extension per window; second press disabled with that reason.


## Eleven more pages (2026-09-03) — one scene each, one NEW gesture each

Breadth first: every solution page gets one built case with a gesture that exists nowhere else in the kit (the existing eight: orbit, two-state switch, live stream, hour scrubber, attempt buttons, dashed-absent chips + pip, extension pip, chip stagger). Cutout casting keeps face = registry name: Arjun is a contractor, so his cutouts (03/04/07) carry personal-device and contractor stories, which is what those pages are about anyway. Copy (kicker, h, p) lifts from `docs/content/InstaSafe_Content_Master_Vol2_Solutions.md` for the page; the section shell is `VpnScenes.tsx` (copy above, scene below). Registry entries for cut-03/06/07/08/10 are added by the lane that first uses them (crop chosen so any sidecar screen bbox lies inside the rendered box).

**Lane A — `usecases-a.css`**
- **BYD-01 · /solutions/byod · cut-03 (Arjun, phone screen mapped) — "Identity first".** Six auth-method chips (push, TOTP, security key, SMS, biometric, device certificate; flat-color pictograms). Picking one runs a **three-step progress** — prompt → challenge → verified — as three dots that fill in sequence on an auth card beside him AND mini on the phone; the card's rows: `device · personal · unmanaged`, `data · stays in the session`, `method · <chosen>`; a pip settles `verified`. Reduced motion: all three dots filled at once.
- **CLD-01 · /solutions/secure-cloud-access · cut-02 (Sophia) — "SaaS under one login".** Auth card with one accent `Sign in` button; pressing it lights six SaaS tiles in a **60 ms cascade**, each gaining an allow pip; the button becomes `Sign out` and reverses the cascade. Console row `identity · verified once`; tiles from her `webApps`.
- **HYB-02 · /solutions/hybrid-work · cut-06 (Alen, arms folded) — "No ceremony".** The only scene that **starts finished**: console already `granted` on load. Gesture: a **day stepper** ‹ Tue · office › ‹ Wed · home › ‹ Thu · client site › — each step re-resolves in one beat and a mono readout reads `granted · 0 prompts`; nothing else on the card changes.
- **VDI-01 · /solutions/vdi-alternative · cut-07 (Arjun, leaning back) — "You wanted access, not a farm".** Big panel shows a **desktop inside a desktop**: outer chrome `VDI pool · session` containing an inner app window with tiles. Button `Remove the farm` collapses the outer frame (AnimatePresence + layout) so the inner window becomes the whole panel; becomes `Put it back`.

**Lane B — `usecases-b.css`**
- **DEV-01 · /solutions/devops-security · cut-09 (Alen, both monitors mapped) — "SSH and RDP without the subnet".** Server wall of six sealed rows; `Request SSH` on the selected row → pip `pending · approver` → `approved` → the row **opens** (allow) and the right monitor shows the session line `ssh alen@prod-bastion · recording`; `Close session` seals it and writes the log line. Left monitor mirrors the wall.
- **PRV-03 · /solutions/privileged-access · cut-09 — "Recorded sessions".** A **tick timeline** (≈12 discrete ticks, play/pause) with a playhead; each tick is one privileged command with time and who (avatar). Clicking a tick or letting it play shows that command on the left monitor and in the big panel, verdict `recorded`. Reduced motion: no autoplay.
- **DBA-01 · /solutions/database-access · cut-09 — "The shared key retires".** One row `db_admin · shared connection string`; `Retire shared key` **strikes it through** and slides in three named sessions with avatars (alen, neha, sophia) — the log gains names; button locks as `retired`.
- **LGY-02 · /solutions/legacy-apps · cut-01 (Sophia, laptop mapped) — "Green screen in a new frame".** Mini on the laptop = a green 3270-style terminal; big = the same terminal inside a governed session frame with a session strip. `Run transaction` **types** `ORD1 CUST=48211 ⏎` onto both terminals character by character, then the strip logs it `recorded · clipboard off`.

**Lane C — `usecases-c.css`**
- **VOI-01 · /solutions/secure-voip · cut-10 (Neha, tablet mapped) — "Call quality survives security".** Softphone call card on the tablet (avatar, running call timer) mirrored big; beside it two **live jitter sparklines** — `VPN backhaul` (noisy) and `InstaSafe direct` (flat) — with mono ms readouts updating every 400 ms from a seeded walk. `Hold` / `Mute` toggles on the softphone reflect on both. Loops stop out of view; reduced motion shows a still trace.
- **CMP-01 · /solutions/compliance · cut-12 (M. Sundaram) — "The control is the evidence".** Six evidence types listed **already ticked** (access reviews, session recordings, policy history, device posture, sign-ins, third-party sessions). `Export evidence` runs a 0.6 s progress line and a **file chip** `evidence-2026-09.zip · ready` slides out with a pip; caption `nothing assembled on demand`.
- **MNA-01 · /solutions/mergers-acquisitions · cut-08 (Alen, walking) — "Day-one bridge".** Two tile groups either side of a dashed line (`acquirer` · `acquired`); `Publish` moves three tiles **across the line** with `layoutId` so they travel; the two `networks stay separate` rows under the groups never merge; `Unpublish` reverses.
