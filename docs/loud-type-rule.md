# Type is loud by default

**Rule:** reaching copy — heroes, section heads, leads, row names, stat
numerals — is set a full step larger than it was before 2026-11-26, and
**nothing a visitor is meant to read sits under 12px.** The small tail of the
scale exists for chrome inside simulated UI, not for body copy.

Set 2026-11-26. The complaint was plain: "lots of text are small throughout
the website."

## The measurement that settled it

The reference is zscaler.com — not its layout, its **volume**. Measured at a
1024 viewport:

| | Zscaler | InstaSafe (before) |
| --- | --- | --- |
| Hero head | 96px / lh 1.0 | 36px (plate-bound) |
| Section head | 48px / lh 1.0 | 37px |
| CTA head | 60px | — |
| Lead | 24px / lh 1.5 | 18px |
| Card head | 36px | 20–24px |
| Stat numeral | 72px | 28–44px |
| Body | 16px | 16px |
| Smallest text on the page | 10px (one a11y line); nav 16, cards 14 | 9px, used 116 times |

Every band of ours was a step small, and the floor was far too low.

## The top end came back down (26 Nov, same day)

`--fs-hero` shipped at 84 and the user called it: *too much — a balance between
readability and not looking unsightly.* At 1440 a one-word page hero like
"Phishing-resistant" stopped being a headline and became a slab. **`--fs-hero`
is 42–72**, and the two tokens pegged above it came with it:
`--fs-display-xl` 46–96 → **44–80**, `--fs-stat-xl` 44–76 → **42–66**. Section
heads (`--fs-h2`, 56) did not move — the loud section heads are the part that
works.

The loud pass is still a real raise over where this started (68 hero, 44 heads),
because leading and tracking came in with it; it is the top end alone that
was overdone.

## The scale now

`components/home2/iz-system.css` §1 is the single source of truth. At a 1440
viewport the loud end lands at: hero 84, h2 56, display 68, stat 56, h3 28,
lead 22, body 17, body-sm 15.5, sm 14.5. The small tail is label 13, mono 12.5,
mono-xs 12, 2xs 11.5, 3xs 10.5, micro 10.

Leading comes **down** as size goes up (`--lh-h2` 1.15 → 1.08, `--lh-hero` 1.1 →
1.04) and tracking comes **in** (`--ls-h2` -0.015 → -0.022em). Leading that
reads as neutral at 44px reads as a paragraph break at 56px.

`--measure` moved 65ch → 60ch, because the measure is in ch and the body size
changed: 60ch at 17px is the line length 65ch at 16px used to give.

## The three traps this pass hit

1. **A half-column head is not a full-bleed head.** `--fs-h2` at 56px is right
   across a 1144 wrap and wrong in a 450px column — `ConsoleRow` broke "For the
   applications a browser can't open." into four ragged lines. Components whose
   head lives in a narrow column cap it themselves
   (`.cr-text .iz-h2 { font-size: clamp(30px, 3.1vw, 42px); }`).

2. **Fixed-track strips break before anything else.** The access-engine tabs
   are six equal 190px tracks; one step up in label size put "SINGLE SIGN-ON"
   on two lines and the whole strip went ragged. Same class of failure as the
   "See ZTNA architecture" pill in a 245px column. Look at every `repeat(n,
   1fr)` strip and every pill whose label nearly fills its column.

3. **Plate-bound copy has a hard boundary.** The homepage hero sits inside the
   doorway plate's light panel. Louder type pushed the last line of the
   sub-head onto the corridor photograph. The fix is geometry, not a smaller
   size: pull the stack up (`.ihp-copy` padding 5.5% → 4.2%), widen the measure
   so it takes fewer lines (38ch → 42ch), and carry the scrim further down.

## How to check

`document.querySelector` measurements are not enough — several of these are
only visible as a picture. Render the page headless at 1440 and at 390 and
*look* (see the capture pattern in `lib/scripts/motion-capture.mjs`), then run
an overflow sweep for elements painting past their parent.

## Read, or experienced

The scale governs **text somebody stops and reads**. It does not govern
artwork — the hero plate, the consoles, the diagrams, the simulated desktops
and portals. Their text is sized to the picture it lives in, and it is
supposed to look like the interface it is depicting. Raising it to "match the
site" is how you break a composition that was traced by hand.

So: before changing a size, ask which one it is. Reading copy takes the
tokens. A picture takes whatever the picture needs.

**The phone hero is out of scope entirely** (user call, 26 Nov: the live site's
mobile hero already looks right). Everything in the `max-width: 767px` block of
`iz-hero-portal.css` is back at its original size — eyebrow 10.5, h1 26–34, sub
14, buttons 14, verdict 14/11, and the original scrim. The phone plate cannot
absorb a taller stack: the copy is absolutely positioned inside the door's
upper panel, so extra height does not push anything down, it runs out the
bottom of the panel and over the corridor. The sub-head is what shows first.

### Read copy is three tiers, picked by the reader's job

| token | 1440 | for |
| --- | --- | --- |
| `--fs-lead` | 20 | the single paragraph under a section head — an invitation, read at a glance |
| `--fs-prose` | 18 | a running argument, two or more paragraphs someone sits and reads |
| `--fs-body` | 17 | everything else that is read |

`--fs-body-sm` (15.5) and below are **UI copy** — card chrome, panel rows,
table cells, anything inside a depicted interface. Prose never takes them.

This came out of the 26 Nov review: the identical job, "the paragraph under a
section head", was **22px** on the live-device section and **15.5px** on
Integrations and on SSO. Six and a half points apart, on one page, because each
component had picked for itself. `--fs-lead` came down to 20, the two prose
blocks and the ConsoleRow bodies came up to 18, and the tier is now chosen by
what the reader is doing rather than by which file the text is in.

### Applied site-wide

Every route already imported `iz-system.css` and rendered inside `.iz`, so the
scale reached all pages the moment the tokens changed — including the catch-all
`app/[...slug]`. What did NOT reach them were the two new tiers, because each
component had hardcoded its own. Twenty-five rules were re-tiered on 26 Nov:
the section sub directly under a head went to `--fs-lead` (`.izpro-sub`,
`.izac-sub`, `.izts-sub`, `.izso-sub`, `.izvz-sub`, `.izsg-sub`, `.izuc-sub`,
`.izdb-sub`, `.cap-sub`, `.fx-lead`, `.spl-sub`, `.izas-sub`, `.ap-sub`,
`.iw-lead`, `.izqs-lead`, `.izfl-sub`) and running argument went to
`--fs-prose` (`.izpro-body`, `.izts-copybody`, `.izug-copy p`,
`.izans-long-body`, `.izuc-panel > p`, `.pst-body-txt`, `.aos-body`,
`.ctxm-body`, `.izae-lede`).

Page heroes were left alone — `condaccess`, `seb`, `exposure`, the industry
plates, `windowslogin`: each is sized to its own artwork, and that is the
read-vs-experienced rule, not an oversight.

## The consistency sweep (same day)

Raising the tokens exposed everything that was NOT on them. Three findings,
all fixed:

**One rank, four sizes.** Heads that sit inside a column or panel each carried
their own hardcoded clamp — 24–32 in the capability deck, 26–38 in the
with/without toggle, 23–31 in ProblemSolution, 30–42 in ConsoleRow, 26–36 in
FeatureSplit, 24–32 in SplitShowcase. At a 44px `--fs-h2` the spread was
survivable; at 56px it read as six different ranks. They are now one token,
**`--fs-h2-col`** (28–42). If a head is not full-bleed, it takes this.

**Two displays documented as "larger than the hero" had become smaller.**
QaTriptych's opener (76) and the UnificationSlider stat (60) both carried a
comment claiming they beat `--fs-hero` — true at 68, false at 84. They are now
**`--fs-display-xl`** (46–96) and **`--fs-stat-xl`** (44–76), so the claim and
the value cannot drift apart again.

**The hero looked like the odd one out — and wasn't.** `.ihp-h1` is sized in
`cqw` against the frame, so its clamp max never binds: it renders ~45px at 1440
while every section head under it renders 56. That was read as an inversion to
fix, and it was pushed to 3.6cqw (~52). The user reverted it, with the rule
that settles the whole question — **some type is to be read, some is to be
experienced.** The hero headline sits inside the doorway plate; the plate is a
picture. Type that fights the picture wins nothing: the copy panel runs out,
the sub-head slides onto the corridor, and the composition the plate was traced
for comes apart. It is back at 3.15cqw and is *meant* to sit under `--fs-h2`.

Stale comments were the common thread — a dozen cited `--fs-h3(20-24)`,
`--fs-body(16)`, `--fs-lead(18)`, `--fs-micro(9px)`. **A comment that quotes a
token's value is a comment that will lie.** Reference the token, not the
number, or point the rule at the token itself.

### Known one-offs, left deliberately

`.izrw-score` (46) and `.uj-photo-fallback` (44) are sized to the circle and
the box they live in. `.cr-lead` (19) is a lead in a narrow column. The two
near-identical body tiers — `--fs-body-sm` 15.5 (199 elements) and `--fs-sm`
14.5 (178) — are the next thing worth collapsing if the site still reads busy.

## Not this

Bigger type is not the same as the generic AI-made landing page. Keep what
already separates this site: Geist, relaxed tracking on small caps, generous
section rhythm, light-first, one signature interactive per page. See
`feedback_avoid_generic_ai_look` and `docs/no-count-evidence-rule.md`.
