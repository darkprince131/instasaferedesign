# Exposure Check — the campaign the page now carries

Set 2026-12-09. Companion to `docs/exposure-check.md`, which covers the engine
and the operating envelope. This file covers the **framing**: what the page
argues, where every figure came from, how the campaign is measured, and the
things that must be checked before the page leaves the gate.

---

## 1. What changed, and why

The page shipped on 2026-11-17 built on **FortiBleed**: four stat cells
(86,644 devices, 194 countries, 0 new CVEs, 1 shared trait), a lesson section
named after it, and five sources that were all FortiBleed coverage.

That framing was retired on 2026-12-09, for two reasons out of the Q4 campaign
index:

1. **FortiBleed is a dead hook.** It broke in June, it has no CVE, and the news
   cycle is six months gone. The lesson it taught — that reachability rather
   than a flaw was the exposure — is carried better by the 2026 DBIR.
2. **The spine sentence cannot be "you cannot attack what you cannot see."**
   That line is Zscaler's. Their CEO used it verbatim a month ago, in a widely
   shared post about the same PHP CVEs this project started from, inside their
   #ZeroTrustEverywhere push. Anyone senior in this market has seen it. Running
   it now makes us look derivative of the largest vendor in our own category.

   **The campaign kit contradicts itself on this point.** Its own CTA block,
   quoted for use at the end of every blog post, opens with that exact
   sentence. The ban is right and the CTA block is wrong; §6 below has the
   rewritten block.

The idea survives. The sentence is now **"A patched door is still a door."**

## 2. The argument, in four beats

Use this order everywhere: page, blog, post, email, call. It is one argument at
different lengths.

1. Exploitation of vulnerabilities is now the most common way in — 31% of
   breaches, overtaking credential abuse at 13%, for the first time in the
   DBIR's nineteen years.
2. Edge devices and VPNs went from 3% to 22% of exploitation-driven breaches in
   one year.
3. Patching is losing the race — 26% of KEV-listed criticals fully remediated,
   down from 38%, median time to resolution 43 days, up from 32.
4. So the fix is not patching faster. A patched VPN portal is still a login page
   with a public address. The fix is removing the address.

**The caveat is not optional.** Identity-related access is still larger in
aggregate: phishing 16% + credential abuse 13% + pretexting 6% = 35%, against
exploitation's 31%. A page that omits it gets corrected by the first competent
CISO who reads it, and the accurate version is stronger anyway: *attackers
exploit the edge to get in, then live on credentials once inside.* That argues
for both halves of what we sell. It lives in `CAVEAT` in
`components/izpages/exposure/exposure-copy.ts` and is rendered in the callout
under the stat row.

## 3. Two registers, paired

Every section reads straight through in plain English, and carries a collapsed
`TECH` panel with the figures, the dates, the limits and the method. One button
in the hero opens every panel at once, which is what a pre-sales rep wants
before a call; a visitor reading down the page gets none of it until they ask.

The panels are in `TECH` in `exposure-copy.ts`, keyed by section id. Everything
in the `check` and `method` panels is a fact about the engine and has to stay
true of `lib/exposure-check/` — if a `CONFIG` value moves, the panel moves with
it. The figures currently asserted there:

| Panel claim | Where it comes from |
|---|---|
| 66 hostnames | `WORDLIST` in `signatures.ts` |
| 48 SaaS exclusion patterns | `SAAS_EXCLUSIONS` in `signatures.ts` |
| 19 product signatures | `SIGNATURES` in `signatures.ts` |
| 40 hosts, 4s timeout, 48 KB, 5 hops, 12/hour | `CONFIG` in `engine.ts` |
| high fires on one hit, medium needs two, low never counts | `fingerprint()` in `engine.ts` |

## 4. Measurement, and the one thing it must not do

The campaign wants a weekly report by source: checks run by source, the
exposed-versus-clean split, CTA clicks split by result state, demos booked by
source, domains checked more than once.

**`src` does not go into the stored record.** `lib/exposure-check/lead-record.ts`
keeps four fields — domain, verdict, headline, timestamp — because the page
says in writing that it records the domain checked and a summary of the result
and nothing else. A fifth field fails `lib/exposure-check/record.test.ts`, and
the fix for that failure is to change the page copy in the same commit, not to
delete the assertion.

Attribution goes to the GTM container instead, via
`components/izpages/exposure/exposure-track.ts`:

| Event | Parameters |
|---|---|
| `exposure_check_run` | `src`, `verdict`, `removes`, `depends`, `not_ours`, `unidentified` |
| `exposure_cta_click` | `src`, `cta` (`result` / `fix` / `talk`), `result_state` |

**No domain is sent to the container either.** The verdict and the bucket counts
answer every question on the report; the domain a visitor typed is theirs.

`src` is validated against `/^[a-z0-9][a-z0-9_-]{0,31}$/` before it is pushed —
a query string is attacker-controlled, and an unvalidated value in the dataLayer
is an unvalidated value in somebody's report. Anything else becomes `other`.

### The src taxonomy

| Value | Entry point |
|---|---|
| `blog-fortinet` | Blog: seven edge devices in three weeks |
| `blog-patching` | Blog: patching is losing the race |
| `blog-recon` | Blog: what an attacker sees before they touch you |
| `linkedin` | Posts from Sandip's profile, link in the first comment |
| `email-cold` | The four-touch cold sequence |
| `webinar` | The live run on a volunteer domain |
| `partner` | Partner and ABM accounts |
| `direct` | No `src` on the URL — set by the code, not by a link |

**Carry UTMs as well as `src`.** The site already banks
`utm_source` / `utm_medium` / `utm_campaign` into Zoho on a real enquiry
(`components/izdemo/zoho-lead.ts`), and `src` is read only by this page. A
campaign link should carry both: `src` for the on-page narrative attribution,
UTMs so a booked demo is traceable in the CRM. The demo CTA on this page
appends `src` across the hop, which gets it as far as the booking page; turning
that into a Zoho field is a separate piece of work and has not been done.

`?src=` also gets `X-Robots-Tag: noindex, follow` in `next.config.ts`, for the
same reason `?domain=` does: these links are posted publicly, so they are the
ones a crawler reaches first, and one indexed page per narrative is index bloat.

## 5. What is still unverified — do not promote the page until this is done

The page is deliberately out of `SHIPPED` in `lib/indexable.ts`, so it answers
at its URL and carries a canonical but is not in the sitemap, the nav or the
footer. Before it goes in:

- [ ] **Every KEV date.** Rows in `OCTOBER` that read `October` rather than a
      date have not been checked against CISA's catalogue. Fill them in or drop
      the row. The campaign index says this in its own words: *verify any
      specific figure against the CISA KEV catalogue before it goes into
      published collateral.*
- [ ] **The 26% and 43-day figures.** The campaign kit cites them as general,
      but the link it gives is the **DBIR retail snapshot**, not the main
      report. If they are retail-sector figures they cannot be quoted as
      all-industry. The `race` tech panel already says they are a sector
      snapshot; confirm against the full report and tighten or correct.
- [ ] **The seven products.** The kit lists seven (NetScaler, PAN-OS, Ivanti
      Connect Secure, Cisco Secure Email Gateway, FortiOS, FortiMail,
      BeyondTrust Remote Support); the campaign index's own sentence lists six
      and omits FortiMail. Seven is used here. Confirm it.
- [ ] **Three real domains reviewed**, which was the original acceptance gate
      and is still open.

Two claims were dropped on purpose rather than published unsourced:

- **"Censys detects a new internet-facing service in an average of 12.3 hours."**
  It appears in the campaign kit with no source. The page makes the same point
  without a number, citing CISA's own Shodan paper, which is linkable.
- **Anything about a named vendor beyond the catalogue entry.** "Added to CISA
  KEV on this date" is a fact. Everything past it is a claim we would have to
  defend, and half the readership owns one of these boxes.

## 6. The CTA block, rewritten

The kit's version opens with Zscaler's sentence. This one does not, and it is
the block to paste at the end of every post:

> **A patched door is still a door.** Our Exposure Check reads what your
> organisation publishes to the public internet: VPN portals, remote desktop
> gateways, webmail, admin consoles. One domain, about ten seconds, no signup.
> It shows the surface layer, and it will never tell you that you are
> vulnerable. What sits behind it needs a conversation.
>
> **[Run the check →]**

## 7. Re-skinning for the next CVE moment

The engine does not change. Copy the page to a new research path, rewrite the
framing sections for the event, narrow `WORDLIST` and `SIGNATURES` to the
affected vendor. The sections that are event-specific and therefore the ones to
rewrite are `race`, `october` and `door`; `check`, `method`, `reading`, `fix`,
`talk` and `sources` carry over. Two days, not two weeks. That reusable rig is
the asset, not any single page.

---

## 2026-12-10 — the page moved onto the site, and the engine grew two fixes

**Layout.** The page used to carry its own fixed left rail, its own wordmark
and a two-line footer, deliberately, so a research page could be copied to a
new path in two days without depending on the site's furniture. On the screen
that argument lost: with no nav bar and a rail nobody else has, it read as a
different product that happened to share a typeface. It now runs

- `IzNav` + `IzFooterGrid` — the real ones,
- `IzDocNav` on the `.izso--tech` inset, which is the layout
  `/solutions/secure-access-for-gitlab` and `/solutions/usb-boot-client` use,
- the site's theme, `paper` by default, sharing Home2's `is-theme` key,
- `IzAnswerStrip` for the argument section, with `AnswerPatchedDoor` in its
  proof column.

The page's own sheet lost the rail and footer rules entirely; it is a shorter
file than it was. Copying it to the next edge CVE now means copying the
sections, which is where the work actually was.

**A bug on every page of that layout.** `IzDocNav` is `position: fixed` and
had nothing telling it to stop, so at the bottom of a page it sat on top of
the footer — eleven footer links were underneath it on the GitLab page,
unreadable and unclickable. Worse at 110% browser zoom, where the viewport is
shorter in CSS pixels and the footer fills more of it, which is how it was
reported. It now fades out as the footer arrives and comes back on the way up,
`aria-hidden` while away. Fixed in the component, so the GitLab, USB-boot and
exposure pages all get it.

**Engine: plain HTTP.** See
[docs/research/exposure-check-audit-2026-12-10.md](research/exposure-check-audit-2026-12-10.md).
The probe was HTTPS-only and therefore blind to a login page on port 80, which
is a worse exposure than the same page over TLS. It now tries 80 where 443 says
nothing at all, a finding carries which port answered, and the card says so.
**The method copy and the technical panel changed in the same commit**, per the
rule that the page's promises move with the code.

**Engine: a false positive that mattered.** `/MOVEit/i` matched the substring
in `sessionStorage.removeItem`, so any page clearing a storage key was called
an exposed MOVEit Transfer server at confidence `high`. Tightened, and three
tests now stand in front of it. The audit has the detail.

**The result sheet** is `node lib/exposure-check/sheet.ts` → two files in
`docs/research/`. Run it before any copy change that quotes what the tool
finds, and read the per-domain sections rather than the summary: the summary
cannot tell you whether an identification was *right*.

---

## 2026-12-10, later — the language and the look

**"InstaSafe removes this" is gone from the product.** It was the bucket
label on every primary finding, and it reads as a vendor taking something off
you. The GitLab page never makes that mistake — "Hide self-hosted servers",
"Take GitLab and GitHub off the internet", "Offboard in one step" — the
customer acts, the customer gains, and the product is how. The buckets now
read:

| was | now |
| --- | --- |
| InstaSafe removes this | Can come off the internet |
| Depends who needs it | Depends who signs in |
| Not ours to fix | Meant to be public |
| Unidentified | Not identified |

The headline moved with it: **"4 surfaces InstaSafe would remove"** became
**"4 of these can come off the internet."** Same count, same honesty rule —
the REMOVES bucket still leads and UNIDENTIFIED is still never counted — but
nothing in it is InstaSafe doing something to the reader. `record.test.ts`
was updated in the same commit, because those assertions ARE the copy
contract; the rule is that they move together, never that one is deleted.

**The register.** The page was written in an essay voice that gives itself
away — "This is not the argument that it was pointless. It is the argument
that…". The GitLab page is flat declaratives in the second person, and that
is the house voice now. Cut throughout: the hero lede, the race intro (two
paragraphs to one), the caveat, the October intro and callout, the argument's
opening, the method and verdict intros, the CTA. The benefit cards went from
passive architecture statements ("Posture is continuous") to verbs the reader
does ("Keep checking while they work").

**The look.**

- *The bloom.* It was centred at 50% / 0% at 80% size — a peach ellipse
  sitting directly behind the H1 and the lede, which iz-backdrops.css warns
  against in as many words, and it was still coloured where `inset: 0` clipped
  it, so it ended on a visible horizontal band. Now 84% / −12% at 46% and half
  strength: a corner light that is gone before the section ends.
- *The stat grid.* Four 175px cells on one row, each a display numeral plus
  three lines, all at one weight. `auto-fit` at a wider minimum only fitted
  three and orphaned the fourth beside an empty cell. There are four numbers
  and there always will be, so the count is declared: a 2×2 that balances, one
  column under 680px.
- *The verdict cards.* Three 233px columns of body copy is three narrow
  newspaper columns; widened to two.

**Links say where they go.** The sources were `text-decoration: none` on
body-coloured text with nothing marking them as outbound. Each one now carries
an underline, a ↗, the publisher's host printed in the line beneath, and
screen-reader text naming the destination. `rel` is `noopener noreferrer`.

---

## 2026-12-10, the figure

The "patched door" explainer was redrawn. The old one failed the only
test that matters for a figure — **it has to read with the words
covered** — and it failed every specific complaint too: the page's
macro lattice ran straight through the drawing, the people were 10px
grey stick figures, the loop arrow hung outside the frame, and the one
colour in it was an orange line.

**What it is now.** Three panels, left to right, identical in every
respect but one. Same people, same arrow, same wall, same position. The
only thing that changes between panel one and panel two is the colour
of the lock — and the arrow still lands. That is the argument, drawn.
Panel three changes the wall instead, and the arrow stops. The three
words along the bottom are the whole case:

> OLD LOCK · NEW LOCK · NO DOOR

**Rules it now follows.**

- *Built from materials, like its siblings.* AnswerMfa is a browser
  window and a phone; AnswerPosture is a checklist with status pills.
  Neither is boxes and arrows. This one is a wall with a door in it,
  with its own surfaces under `.iz-ans--door`.
- *Colour carries meaning.* The two reachable panels take the same
  deny tint on the same strip, so the eye sees one repeated state and
  then a break. The accent is spent on exactly two things: the new lock
  (what you did) and the approved user inside (what you get).
- *Nothing says vulnerable.* The old lock is muted, not red. A red lock
  reads as "this host is exploitable", which this page may never say.
  The red is on reachability — the only claim the tool makes.

**Four traps, each caught on screen and worth knowing.**

1. **A bare `<figure>` renders blank.** illustrations.css hides every
   `.iz-art` child by default because the outcomes shell restores it
   with `.izo.in`. Answer-art outside that shell must be wrapped in
   `IzAnswerArt`, which supplies `.izans-art.in`. Without it the figure
   was an empty box on desktop — and *looked fine on a phone*, because
   the reduced-motion branch shows everything. Check desktop.
2. **A door the same fill as its panel is invisible.** `.ad-door` was
   `--surface`, which is the panel's own fill, so only the outline
   survived. It needs a material of its own.
3. **The `@container` phone floor scales type UP.** That floor assumes
   art drawn at ~720 units in a narrow column (~0.44 scale). The
   stacked layout is drawn at 320 and renders near 1:1, so the floor
   doubled its labels to 22px and overran the panels. `.ad-tall` opts
   out.
4. **`.iz-art` is `width: 100%`, so a narrow drawing stretches.** On an
   880px tablet the 320-unit stacked copy scaled to 2.4x and put 15px
   labels on screen at 37px. Capped at 380px and centred.

**Breakpoint, measured rather than guessed.** The page measure caps at
810px, which holds the wide layout at 0.84 and its labels at 12.7px,
from 940 up. Below ~900 the measure tracks the viewport again and the
labels fall under the site's 12px floor — at 800 they were 10.9px. So
the wide layout runs to 900 and stacks from there.

Verified: 375 (309px, 14.5px), 880 (380px, 17.8px), 940 / 1024 / 1280 /
1440 (810px, 12.7px). No label out of its viewBox or past a panel edge
at any of them, both themes.

### The lattice, and the plain boxes

`iz-bd-macro` is off the page wrapper. That class paints the site's
macro grid rails behind everything, and on a page that is mostly prose
in rectangles it read as lines running through the content. Giving the
figure its own opaque surface treated the symptom; the rails were the
problem, across the whole page.

The two closing bands now run as splits with real art beside the copy.
They were a heading, a paragraph and two buttons on an empty half-wrap
— the plainest thing on the page, closing it. Both take components the
site already ships:

- the fix CTA takes `IzWalkthroughDial`, the stopwatch face written for
  exactly this ("the pages close on a plain band: heading, one line,
  one button, and nothing on the right half"). Needs `scaffold.css`.
- the contact band takes `MechanismEmblem`, the movement from the
  platform hub's engine band. Needs `mechanism-emblem.css`.

On a phone the art drops below the copy and the buttons: it is
support, not the message.

(Two wrong turns first, both pulled back out: an `IzPanel` console in
the fix section, and line-art plates in these bands. Neither was what
was asked for.)
