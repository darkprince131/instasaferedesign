# /conditional-access — what shipped, and what is open

A **dedicated, standalone** page about conditional access over a federated Microsoft 365 domain.
Built here because the design system, the cast photographs and the component library are here.
Intended to be served from **its own domain** later.

Source: an evaluation call with a device-management vendor and a customer security team, October
2026. The transcript was reference, not a script.

## What it is, and what it deliberately is not

It is the narrow, concrete thing: federate the domain, put our login page in front of the whole
tenant, and make the machine answer for itself before the mailbox opens.

It is **not** contextual access and **not** step-up driven by a risk profile. Those are the trust
engine's subject and already have `/platform/contextual-access`. Keeping the two apart was the
explicit brief. If the two pages ever start quoting each other's vocabulary, this one loses the
thing that makes it sellable.

## Files

| What | File |
|---|---|
| Route, metadata, FAQ structured data, `noindex` | [app/conditional-access/page.tsx](../app/conditional-access/page.tsx) |
| Page structure, all twelve bands, the slim bar and footer | [components/izpages/condaccess/CondAccessPage.tsx](../components/izpages/condaccess/CondAccessPage.tsx) |
| The signature interactive | [components/izpages/condaccess/CondAccessGate.tsx](../components/izpages/condaccess/CondAccessGate.tsx) |
| The agent section (robot + the reading) | [components/izpages/condaccess/CondAccessReads.tsx](../components/izpages/condaccess/CondAccessReads.tsx) |
| The robot itself | [components/izpages/condaccess/CondAccessAgent.tsx](../components/izpages/condaccess/CondAccessAgent.tsx) |
| The agent section's sheet | [components/izpages/condaccess/condaccess-agent.css](../components/izpages/condaccess/condaccess-agent.css) |
| The glass section | [components/izpages/condaccess/CondAccessGlass.tsx](../components/izpages/condaccess/CondAccessGlass.tsx) |
| Federation fan, approval queue, outcome ladder | [components/izpages/condaccess/CondAccessScenes.tsx](../components/izpages/condaccess/CondAccessScenes.tsx) |
| The glass section's sheet | [components/izpages/condaccess/condaccess-glass.css](../components/izpages/condaccess/condaccess-glass.css) |
| Every list and every paragraph of body copy | [components/izpages/condaccess/condaccess-data.ts](../components/izpages/condaccess/condaccess-data.ts) |
| The page sheet | [components/izpages/condaccess/condaccess.css](../components/izpages/condaccess/condaccess.css) |

## Why it carries no site furniture

No `IzNav`, no mega menu, no `IzSideNav`, no `IzRelatedRail`, no `IzFooterGrid`. Those components
hold dozens of hrefs into instasafe.com, and every one of them becomes a cross-domain link the day
this page moves. The page has a slim bar (lockup, theme toggle, one CTA) and a four-line footer.

**Exactly three links leave the page**, and they are the only strings to rewrite on the cutover:
`/book-a-demo/` twice, the lockup to `https://www.instasafe.com/`, and one ghost CTA to
`https://www.instasafe.com/platform/`.

It is absent from `lib/site-ia.ts`, so nothing in the nav, the footer or the sitemap points at it,
and the route carries `robots: { index: false, follow: false }` so the staged copy cannot compete
with the real one for the same query. **Drop the robots block on cutover, or leave it and let the
new domain carry the index.**

## The hero plate

A generated night still — a laptop on a plinth in front of a lit arch — with four
browser-drawn layers over it. No video anywhere: `public/condaccess/threshold.webp`,
45KB at its native 1774x887 after an ffmpeg pass off a 1.6MB PNG.

`CondAccessHero.tsx` + `condaccess-hero.css`.

- **One plate, one transform.** The glow, the dust, the screen plane and the scrim all
  live INSIDE `.cah-plate`, so a single scale moves the picture and its overlays
  together. Register them as siblings and the same transform has to be maintained in
  four places, and they come apart the first time the aspect ratio changes.
- **`transform-origin` sits on the arch**, not the centre of the frame, so the scroll
  push reads as moving toward the doorway rather than a flat zoom.
- **Every coordinate was measured, not estimated.** A luminance pass over the plate put
  the arch mouth at 0.741/0.484 with its peak at 0.902/0.458 and confirmed the left 42%
  is empty, which is where the copy sits. The laptop lid's four corners were read off a
  percentage grid rendered over the plate and then checked by filling the quad and
  looking at it.
- **The scan lives in the screen's plane**, via a homography from a 100x100 box onto
  those four corners (`toMatrix3d`). A plain translate travels down the VIEWPORT, which
  reads as a bar passing in front of the machine rather than its surface being read.
  Solved at runtime and recomputed on resize, because `object-fit: cover` crops
  differently at every width.
- **The plane is positioned in LAYOUT space** — `clientWidth`, never
  `getBoundingClientRect` — because the parent carries the scroll scale and the plane
  must be placed before that transform, not after it.

### Traps, all of them measured rather than spotted

- ⚠ **`translateY(%)` resolves against the element's own box.** The scan bar is 20% of
  the plane, so `translateY(122%)` moved it 24px down a 100px screen and the sweep died
  a fifth of the way across. Travel is in px; the plane is exactly 100px by
  construction, so there a pixel IS a percent of the screen.
- ⚠ **An eased sweep is wrong.** `cubic-bezier(0.45, 0, 0.3, 1)` had the bar covering a
  third of the lid at 85% of its cycle and crossing the rest in the last fifth, which
  reads as a dropped frame. Linear; the opacity ramps handle entry and exit.
- ⚠ **The travel must be the plane, not a multiple of it.** An earlier version ran to
  500% and spent most of its visible window already clipped past the bottom edge.
- ⚠ **A transparent bar over a hero that starts below it just shows the page.** The bar
  is sticky and first in flow, so it held the hero 66px down and the band opened with a
  light seam. The hero is pulled up by the bar's MEASURED height (`--ca-bar-h`, kept
  current by a ResizeObserver), not an assumed one: it is set by the lockup size and
  the gutter padding.
- ⚠ **The band is dark on both themes** and therefore has to re-declare `color`,
  `--orange` and `--orange-text`. `.ca` sets `color` on itself so children inherit the
  computed paper ink, and home2.css aliases the oranges on `.iz`. Site-wide trap.

### Composition

Copy left on desktop, hanging off the empty half the picture reserves. **Centred on
phone**, where the plate drops below the text as its own band: there is no right-hand
mass to balance against, and left-aligned type under a centred picture reads as a column
that lost its other half. The eyebrow's rule draws on both sides when centred.

The verdict table used to sit beside the headline. It now takes the first band under the
fold, because a data table printed over a night photograph is unreadable at any scrim.

## The glass

A tenant printed on thick glass shards: the applications the company runs, the five people holding
sessions, an inbox, an open message, the week. The slab leans toward the cursor, the shard under the
pointer lifts and tips, the cuts breathe, and the whole thing comes apart.

Built on the `three` already in the project (0.184), not a CDN import map. `RoomEnvironment` through
PMREM, `MeshPhysicalMaterial` with iridescence, `ExtrudeGeometry` of rounded polygons rebuilt about
24 times a second, and a pointer glow injected through `onBeforeCompile`.

### It is not the hero, and that was the point of moving it

The first version was the hero band, and a hero has to carry a headline, a lead paragraph and two
buttons. All of it sat on top of the glass, hiding the thing it was introducing. Moved down to the
third section it has the full width and the full height to itself, nothing is printed over it, and
the break can take the whole band. The hero went back to copy plus `HeroRedirect`.

**It is a scene, not a second signature interactive.** The gate at `#gate` is still the one operable
thing. Nothing is behind the break: it fires on scroll by itself, clicking the glass only brings it
forward, and `#gap` above has already made the same argument in prose.

### How it fires

A scroll trigger with two conditions: more than 70% of the band on screen, then a 650ms hold so the
reader sees the slab intact before it goes. An earlier version used a `rootMargin` strip and fired
the moment the band's top crossed the middle of the viewport, which shattered it before anyone had
seen it whole. Leaving the band re-arms it off screen, so scrolling back up plays it again.

The reveal is three beats, each waiting on the one before it: tagline at 0.30s, the paragraph at
0.58s, the buttons at 0.82s. That stagger is the whole difference between a reveal and three things
appearing at once.

### Both themes, for real

The band follows the page theme rather than being pinned dark. A black slab in the middle of a paper
page read as a different website.

Every colour comes in a pair in `PAL` and the component is keyed on `theme`, so a theme change
rebuilds the scene rather than trying to re-tint every material in place. Paper gets near-white
glass, low iridescence (an oil-slick sheen on white glass reads as a bug), a brighter environment
because pale glass lives on its reflections, and a warm glow instead of the lavender.

**The alert cannot be an additive glow on paper**, because adding light to a light surface cannot
make it look wrong. Both themes tint the glass itself toward their own `--deny` instead.

**Paper needs a deeper ground.** The first paper pass used glass darker than the field it floated
on, so the gaps between shards disappeared and the slab read as one flat panel. The glass is now
near-white and `.cgh-field` is overridden to a deeper warm grey under `[data-theme="paper"]`.

### Things that cost time here, recorded so they do not again

1. **Pieces must be recentred on their own centroid**, or a hover tip swings the shard around the
   middle of the slab.
2. **The z push has to be small.** "Fly toward the camera" at 500 units up a 1400-unit camera
   distance scales a shard by nearly two and leaves the biggest piece filling the frame instead of
   leaving it. Pieces also fade over the last third of the flight, so nothing can sit over the
   reveal copy.
3. **Portrait is its own cut, not the landscape one transposed.** Transposing moves the cuts and not
   the printed app, which put the inbox behind everything.
4. **Print zones are fractions of the panel and must agree with `CUT`.** They were a fixed
   1730-pixel grid at first and drifted straight out of their cells.
5. **A canvas painter must not throw on a degenerate size.** A ResizeObserver fires once before the
   band is laid out; that measurement produced a negative scale and a thrown `arc()` with a negative
   radius before a single frame had rendered.
6. **`.iz-inverted` does not fix inherited colour.** This bit while the band was pinned dark: `.ca`
   declares `color: var(--tx)` on itself, so children inherit the computed paper ink and never
   re-read the variable. home2.css aliases `--orange` and `--orange-text` **on `.iz`** with the same
   consequence. Both are re-declared where needed. Worth knowing for any `.iz-inverted` band on this
   site, and the reason the glass band no longer uses one.

## The agent

One ceramic agent on a plinth, one canvas, three chapters of page scrolling past it. The camera
glides from the whole figure to a close-up of the face without cutting, so it reads as one object
the page moves around rather than three illustrations.

**The head is a coin.** A flat disc carrying the InstaSafe mark, whose purple centre is the face.
The mark is used rather than the lockup because the mark is already a circle; the lockup is
horizontal and carries the wordmark, so it goes on the plinth front. The eye screen is sized off
the SVG itself: the purple ellipse is `r 154.52` in a `917.98` viewBox, so
`PURPLE_R = 154.52 / 917.98`, and anything else puts the eyes off the purple.

**Pills inside the sentence, not instead of it.** An earlier version made each reading its own
floating capsule: six labelled boxes, a dashboard, no argument. It is one paragraph of prose with
small pills set into it, so the facts add up — he belongs to X, which may open Y, but he is on Z.

**The agent watches the sentence being written.** The head target is measured off the pill that just
landed, as a fraction of the sticky layer, so it follows the writing rather than fixed coordinates
kept in step with the CSS by hand.

### Not a boxed section

A fixed canvas with the content scrolling over it, not a bordered band. The canvas is
`position: sticky` for a nine-screen stage and the paragraphs fall into it.

**Sticky rather than ScrollTrigger's `pin`:** no pin-spacing, no cloned element, no refresh
dependency on everything above it. Sticky survives resize by itself and leaves ScrollTrigger doing
the thing it is unbeatable at, turning scroll into a number.

**Progress is a ref, not state.** ScrollTrigger writes it every frame and the three.js loop reads
it; React never re-renders for camera movement. Only the beat index goes through state.

**The field is flat.** Two radial washes behind the figure made it look like a hero slide and
fought the guides. The only tone is the floor under the plinth.

### Nine beats, no step numbers

An earlier build counted "Reading 3 of 5" and labelled each stage, which read like a wizard. The
sequence explains itself: an anonymous request arrives, a face and name resolve, a factor is
checked, a gateway takes it, entitlements load, applications appear, one is asked for, the answer
comes back. The camera eases between each beat's own shot rather than tracking scroll linearly, so
it settles while a paragraph is read instead of drifting the whole way down.

### No cards. Type on the field.

Every paragraph used to be a rounded box and the stage read as a stack of chips. The reference puts
type straight on the paper with hairline rules, so that is what this does. **The only framed thing
on screen is the active cell in the strip.**

- **The grid strip** across the top is the reference's tab carousel: hairline cells, a tick cell
  divided from a label cell, the active one drawn in full with registration marks and the rest left
  at 8-14% ink as structure. The run slides so the active cell sits on the left guide. It carries
  no numbers, because the step counter is the thing that was cut.
- **Active left, next ghosted right.** The paragraph after this one sits past the right guide at a
  tenth of the ink and is promoted into the active slot on the next beat, so the reader can always
  see what is coming and the movement is a promotion rather than a swap.
- **Applications are a hairline grid**, not pills, using the real marks from
  `public/logos/integrations`. Every logo sits on a white tile: those files are mostly
  dark-on-transparent and half of them would vanish on the dark theme, and one tile is cheaper than
  a light and a dark copy of every file.
- **Transmission is a level meter, not a spinner.** Pills moving data carry four bouncing bars; the
  factor check carries a bar filling downward. Both CSS, both stop under reduced motion.
- **Scroll is the only clock in the section.** There is no keyframe, no transition on the type and
  no interval anywhere in the stage: every paragraph's position and ink, the ghost beside it, the
  grid strip's slide and the camera are written each frame from one number measured off the stage's
  own rect. So the reader can stop halfway through a handoff and it stops with them, and scrolling
  back up runs it backwards exactly as it came.
  It was a trigger before: a beat change remounted the paragraph and a 1.15s `cag3-promote` carried
  it up the screen whatever the scroll then did. That reads as a slideshow the scroll happens to
  advance.
- **The dwell is what makes it readable.** A paragraph pinned linearly to scroll never stops
  moving, and moving type cannot be read. The raw position `f` is reshaped into `fs`, which sits
  still on whole numbers for the first 58% of each beat's screen and travels the rest. Same
  reversibility, with a stretch of scroll where the words hold still. `fs` is published as `--fs`
  and the handoff fraction as `--u`.
- **Every beat is in the DOM at once**, stacked in one place and pushed apart by the loop — a
  conveyor, not a slot that gets refilled. There is no remount to replay, which is the mechanical
  reason it can be scrubbed, and the parallax falls out of it: the ghost column runs one beat ahead
  and travels 1.34x as far for the same scroll.
- **The line types itself out by scroll too**, with a block caret: the detail line's length is a
  share of the rest stretch, so it finishes well before the paragraph starts to leave and un-types
  on the way back up. An interval would have been the one thing left running on its own clock.
  The pills and the application grid are carried on opacity rather than mounted when the line
  finishes, so the block's height never changes under the reader.
- **The leaving paragraph is cut by a mask, not by a steeper fade.** It climbs past the top of the
  stage and into the grid strip; tuning its falloff sharply enough to clear those cells made it
  vanish almost as soon as it started moving. The column's own mask takes out the strip's band
  instead. The fade is asymmetric all the same — ink is lost about twice as fast going up as it is
  gained coming in — so two paragraphs are never both the subject.
- **Nothing on the plinth.** The mark there was a second logo competing with the one on the agent's
  own face, which is the thing being looked at.
- **The camera aims above the agent**, so the figure sits low in the band with the foot of the
  plinth running out of frame. Aiming at it put the top of the head under the sticky bar at almost
  every shot.
- **The active cell is framed on all four sides.** Its right edge belongs to the next cell, drawn at
  14% ink, so the box read as unfinished; two inset shadows draw both verticals at full strength.
- **The agent scans rather than stares.** A sweep bar travels down the face, the eyes narrow to
  slits as it passes, ticks count along the edge, and the face canvas repaints every frame while
  scanning.

### Things that cost time here, recorded so they do not again

1. **Pieces must be recentred on their own centroid**, or a hover tip swings the shard around the
   middle of the slab.
2. **The z push has to be small.** "Fly toward the camera" at 500 units up a 1400-unit camera
   distance scales a shard by nearly two and leaves the biggest piece filling the frame instead of
   leaving it. Pieces also fade over the last third of the flight, so nothing can sit over the
   reveal copy.
3. **Portrait is its own cut, not the landscape one transposed.** Transposing moves the cuts and not
   the printed app, which put the inbox behind everything.
4. **Print zones are fractions of the panel and must agree with `CUT`.** They were a fixed
   1730-pixel grid at first and drifted straight out of their cells.
5. **A canvas painter must not throw on a degenerate size.** A ResizeObserver fires once before the
   band is laid out; that measurement produced a negative scale and a thrown `arc()` with a negative
   radius before a single frame had rendered.
6. **`.iz-inverted` does not fix inherited colour.** This bit while the band was pinned dark: `.ca`
   declares `color: var(--tx)` on itself, so children inherit the computed paper ink and never
   re-read the variable. home2.css aliases `--orange` and `--orange-text` **on `.iz`** with the same
   consequence. Both are re-declared where needed. Worth knowing for any `.iz-inverted` band on this
   site, and the reason the glass band no longer uses one.

## The agent

One ceramic agent on a plinth, one canvas, three chapters of page scrolling past it. The camera
glides from the whole figure to a close-up of the face without cutting, so it reads as one object
the page moves around rather than three illustrations.

**The head is a coin.** A flat disc carrying the InstaSafe mark, whose purple centre is the face.
The mark is used rather than the lockup because the mark is already a circle; the lockup is
horizontal and carries the wordmark, so it goes on the plinth front. The eye screen is sized off
the SVG itself: the purple ellipse is `r 154.52` in a `917.98` viewBox, so
`PURPLE_R = 154.52 / 917.98`, and anything else puts the eyes off the purple.

**Pills inside the sentence, not instead of it.** An earlier version made each reading its own
floating capsule: six labelled boxes, a dashboard, no argument. It is one paragraph of prose with
small pills set into it, so the facts add up — he belongs to X, which may open Y, but he is on Z.

**The agent watches the sentence being written.** The head target is measured off the pill that just
landed, as a fraction of the sticky layer, so it follows the writing rather than fixed coordinates
kept in step with the CSS by hand.

### Not a boxed section

A fixed canvas with the content scrolling over it, not a bordered band. The canvas is
`position: sticky` for a nine-screen stage and the paragraphs fall into it.

**Sticky rather than ScrollTrigger's `pin`:** no pin-spacing, no cloned element, no refresh
dependency on everything above it. Sticky survives resize by itself and leaves ScrollTrigger doing
the thing it is unbeatable at, turning scroll into a number.

**Progress is a ref, not state.** ScrollTrigger writes it every frame and the three.js loop reads
it; React never re-renders for camera movement. Only the beat index goes through state.

**The field is flat.** Two radial washes behind the figure made it look like a hero slide and
fought the guides. The only tone is the floor under the plinth.

### Nine beats, no step numbers

An earlier build counted "Reading 3 of 5" and labelled each stage, which read like a wizard. The
sequence explains itself: an anonymous request arrives, a face and name resolve, a factor is
checked, a gateway takes it, entitlements load, applications appear, one is asked for, the answer
comes back. The camera eases between each beat's own shot rather than tracking scroll linearly, so
it settles while a paragraph is read instead of drifting the whole way down.

**The blocks fall like Tetris**: four lanes, two widths, new ones landing at the foot and pushing
the older ones up and back. The column is capped at 46vh with a mask, so the oldest scrolls out of
the top rather than the newest running off the bottom, which is the one that matters.

**Transmission is a level meter, not a spinner.** Pills moving data carry four bouncing bars; the
factor check carries a bar filling downward. Both are CSS and both stop under reduced motion.

**The agent scans rather than stares.** A sweep bar travels down the face, the eyes narrow to slits
as it passes, and ticks count along the edge. While scanning the face canvas is repainted every
frame instead of only on a blink.

### Things that cost time here

1. **A coin cannot yaw like a box head.** Half a radian on a boxy head still reads as a head; on a
   flat disc it is an edge and the face disappears. Clamped to ±0.34; the body does the looking.
2. **Truck the camera, do not move the figure**, or the robot stands on the edge of its own plinth.
3. **The plinth top has to meet the soles**, or it stands shin-deep in it.
4. **`TextureLoader` is wrong for these SVGs** — a viewBox-only SVG gets the 300x150 default
   intrinsic size and the mark comes out an oval. Rasterise to canvas at a chosen size.
5. **No `backdrop-filter` in the sticky layer.** Over a WebGL canvas it re-samples stale tiles and
   ghosts the previous block through one whose opacity is measurably zero.
6. **An error inside the agent's effect removes the whole section**, not just the canvas, so a
   missing constant looks like the band vanishing.
7. **The pane's screenshots lag this stage.** Several "bugs" here were stale captures: always
   confirm against computed styles and `getBoundingClientRect` before changing code.

Still rough, for the next pass: the reference's tab carousel and scroll affordance are not built,
and the phone stage could use a proper design pass rather than the reflow it has.

### Superseded notes

1. **A coin cannot yaw like a box head.** Half a radian on a boxy head still reads as a head; the
   same angle on a flat disc is an edge and the face disappears. The head is clamped to ±0.34 and
   the body does the looking.
2. **Truck the camera, do not move the figure.** Offsetting the root sideways while the camera kept
   looking at x=0 stood the robot on the left edge of its own plinth.
3. **The plinth top has to meet the soles**, or the figure stands shin-deep in it.
4. **`TextureLoader` is wrong for these SVGs.** It loads into an image element, and an SVG carrying
   only a viewBox gets the 300x150 default intrinsic size, which squashes the mark into an oval.
   Both marks are rasterised into a canvas at a chosen size.
5. **No `backdrop-filter` in the sticky layer.** Over a WebGL canvas it made the compositor
   re-sample stale tiles and the previous chapter ghosted through a box whose opacity was
   measurably zero. Near-solid grounds instead, and inactive chapters take `visibility: hidden`
   after their fade so they have no compositing layer at all.
6. **`DEG` was used before it was defined** in this module and the throw during mount silently
   removed the whole section. Worth remembering that an error inside the effect takes the band with
   it rather than just the canvas.

Still rough, for the next pass: the phone layout wants another look, the guides are faint, and the
reference's tab carousel and scroll affordance are not built.

## The glass

A tenant printed on thick glass shards: the applications the company runs, the five people holding
sessions, an inbox, an open message, the week. The slab leans toward the cursor, the shard under the
pointer lifts and tips, the cuts breathe, and the whole thing comes apart.

Built on the `three` already in the project (0.184), not a CDN import map. `RoomEnvironment` through
PMREM, `MeshPhysicalMaterial` with iridescence, `ExtrudeGeometry` of rounded polygons rebuilt about
24 times a second, and a pointer glow injected through `onBeforeCompile`.

### It is not the hero, and that was the point of moving it

The first version was the hero band, and a hero has to carry a headline, a lead paragraph and two
buttons. All of it sat on top of the glass, hiding the thing it was introducing. Moved down to the
third section it has the full width and the full height to itself, nothing is printed over it, and
the break can take the whole band. The hero went back to copy plus `HeroRedirect`.

**It is a scene, not a second signature interactive.** The gate at `#gate` is still the one operable
thing. Nothing is behind the break: it fires on scroll by itself, clicking the glass only brings it
forward, and `#gap` above has already made the same argument in prose.

### How it fires

A scroll trigger with two conditions: more than 70% of the band on screen, then a 650ms hold so the
reader sees the slab intact before it goes. An earlier version used a `rootMargin` strip and fired
the moment the band's top crossed the middle of the viewport, which shattered it before anyone had
seen it whole. Leaving the band re-arms it off screen, so scrolling back up plays it again.

The reveal is three beats, each waiting on the one before it: tagline at 0.30s, the paragraph at
0.58s, the buttons at 0.82s. That stagger is the whole difference between a reveal and three things
appearing at once.

### Both themes, for real

The band follows the page theme rather than being pinned dark. A black slab in the middle of a paper
page read as a different website.

Every colour comes in a pair in `PAL` and the component is keyed on `theme`, so a theme change
rebuilds the scene rather than trying to re-tint every material in place. Paper gets near-white
glass, low iridescence (an oil-slick sheen on white glass reads as a bug), a brighter environment
because pale glass lives on its reflections, and a warm glow instead of the lavender.

**The alert cannot be an additive glow on paper**, because adding light to a light surface cannot
make it look wrong. Both themes tint the glass itself toward their own `--deny` instead.

**Paper needs a deeper ground.** The first paper pass used glass darker than the field it floated
on, so the gaps between shards disappeared and the slab read as one flat panel. The glass is now
near-white and `.cgh-field` is overridden to a deeper warm grey under `[data-theme="paper"]`.

### Things that cost time here, recorded so they do not again

1. **Pieces must be recentred on their own centroid**, or a hover tip swings the shard around the
   middle of the slab.
2. **The z push has to be small.** "Fly toward the camera" at 500 units up a 1400-unit camera
   distance scales a shard by nearly two and leaves the biggest piece filling the frame instead of
   leaving it. Pieces also fade over the last third of the flight, so nothing can sit over the
   reveal copy.
3. **Portrait is its own cut, not the landscape one transposed.** Transposing moves the cuts and not
   the printed app, which put the inbox behind everything.
4. **Print zones are fractions of the panel and must agree with `CUT`.** They were a fixed
   1730-pixel grid at first and drifted straight out of their cells.
5. **A canvas painter must not throw on a degenerate size.** A ResizeObserver fires once before the
   band is laid out; that measurement produced a negative scale and a thrown `arc()` with a negative
   radius before a single frame had rendered.
6. **`.iz-inverted` does not fix inherited colour.** This bit while the band was pinned dark: `.ca`
   declares `color: var(--tx)` on itself, so children inherit the computed paper ink and never
   re-read the variable. home2.css aliases `--orange` and `--orange-text` **on `.iz`** with the same
   consequence. Both are re-declared where needed. Worth knowing for any `.iz-inverted` band on this
   site, and the reason the glass band no longer uses one.

## The agent

A small ceramic robot on a charcoal plinth, between the federation section and the gate, which is
the order the product works in: the domain is federated, the request is READ, then it is DECIDED.

**The head is a coin.** A flat disc with real thickness carrying the InstaSafe mark, whose purple
centre is the face. The mark is used rather than the lockup because the mark is already a circle;
the lockup is horizontal and carries the wordmark, so it goes on the plinth front where it reads at
its own aspect ratio. The eye screen is sized off the SVG itself: the purple ellipse is
`r 154.52` in a `917.98` viewBox, so `PURPLE_R = 154.52 / 917.98` and anything else puts the eyes
off the purple.

**Pills inside the sentence, not instead of it.** The first version made each reading a floating
capsule scattered around the robot: six labelled boxes, a dashboard, no argument. It is now one
paragraph of prose with small pills set into it, so the facts add up to something — he belongs to
X, which may open Y, but he is on Z.

**The agent watches the sentence being written.** The head target is measured off the pill that just
landed, as a fraction of the band, and handed to the renderer, so it follows the writing rather than
looking at fixed coordinates kept in step with the CSS by hand. Re-measured on resize.

Laid out to the reference: a warm field with thin vertical guides at 17%, 50% and 83%, the figure
right of centre, a right-aligned list of the readings hanging off the 83% guide, and the sentence
bottom-left in an outlined box with corner brackets under a mono label.

### Four things that cost time here

1. **A coin cannot yaw like a box head.** Half a radian on a boxy head still reads as a head; the
   same angle on a flat disc is an edge and the face disappears. The head is clamped to ±0.34 and
   the BODY does the looking, which is what a person does anyway.
2. **Truck the camera, do not move the figure.** Offsetting the root sideways while the camera kept
   looking at x=0 viewed the group from an angle and stood the robot on the left edge of its own
   plinth. Moving camera position and look-at by the same amount slides the subject across the
   frame square-on.
3. **The plinth top has to meet the soles.** The feet sit at y -2.13, so the box has to be placed
   from that, or the figure stands shin-deep in it.
4. **`TextureLoader` is wrong for these SVGs.** It loads into an `<img>`, and an SVG carrying only a
   viewBox gets the 300x150 default intrinsic size, which squashes the mark into an oval. Both
   marks are rasterised into a canvas at a size we choose.

Still rough, for the next pass: the phone layout wants another look, the guides are very faint,
and the reference's tab carousel and scroll affordance are not built.

## The belt

Outlined laptops drift left past a scanner line at the middle of the screen. Right of it, a machine
somebody is sitting at. At it, a cloud of orange pixels. Left of it, the packet lines and posture
flags the gateway actually receives. `CondAccessBelt.tsx` + `condaccess-belt.css`, at `#seen`.

**The laptop is not redrawn.** Its chrome is `.wl-front` and friends from
`components/izpages/mfa/windowslogin.css`, the outlined machine built for the Windows-login page.
Setting `--wl-p: 1` puts it in its open state without `.wl-stage`, which carries a 210vh scroll run
that would wreck a belt. The only new markup is the boot screen on the glass.

**`--mw` must be a length.** windowslogin.css derives the deck height as
`calc(var(--mw) * .625 + 11px)`. Handing it `100%` made that percentage resolve against the deck
wrapper's HEIGHT rather than the machine's width, and the deck came out **1px tall**: no keys, no
trackpad, just a hairline under the lid. The machine is now sized as a share of `--cw`, which is
itself a vw length.

**The laptop needs three sheets, in order.** `explodedlaptop.css` defines every `--xl-*` token the
machine is drawn from, `izminidesktop.css` the screen, then `windowslogin.css`. Importing only the
last one leaves `border: 1.5px solid var(--xl-line)` as an invalid declaration, and the laptop
renders as **nothing at all**: no lid, no deck, no keys, just the wallpaper floating in the card.
The route now imports the same three the Windows-login page does.

**The dissolve only eats solid pixels.** It used to walk the whole card rectangle and threw
particles across the empty space above, below and between the machine and its pills, so the line
looked like it was grinding air. Each card's real content boxes (`.cab-machine`, `.cab-pill`) are
measured on resize, and the grid, the haze and the sparks are all clipped to them.

**The scanner and the counter live inside the belt.** Positioned against the section they were
offset from its padded top edge, which ran the line up through the heading and dropped the counter
on top of the headline.

**Two kinds of item**, because the argument needs both: a bare machine, and a machine with its
posture hanging off it as pills on leader lines running back to a spine. The dissolve does not care
which; it eats whatever is right of the line.

**The verdict is a CALLIGRAM.** The scanner eats a machine and prints the answer where it was, and
the answer's only substance is the vocabulary of what it just read: `OK`, `2FA`, `403`, `404` drawn
out of `AGENT·ON`, `BITLOCKER`, `NOT·BOUND`, `9/25·PASS`.

Technique borrowed from the zero on `/what-is-zero-trust`: slice the glyph into rows, solve each
row for the spans inside the shape, draw one word per span with SVG `textLength` so it fills its box
exactly. That is what makes a pile of words read as a letterform instead of ragged type. The
seven-character floor is kept for the same reason, with a middot padding short tokens.

**The solver could not be borrowed.** That one is a superellipse ring solved in Python and shipped
as a table — right for a single hand-tuned hero glyph, no use for four short words built at runtime
at whatever size the belt is. `condaccess-calligram.ts` rasterises the word on a canvas in the
page's own heavy mono and reads the runs back out, so any string works, the real typeface decides
the letterform, and there is no hand-authored bitmap font to maintain. It waits on
`document.fonts.ready`: solving before then measures a fallback face and the shape comes out wrong.

**Width per glyph, not per word.** Pinned at a fixed total width, a three-character verdict gets
glyphs two thirds the width of a two-character one, its strokes fall under `MIN_SPAN`, and every
run in them is dropped: `OK` came out whole while `403` and `404` came out in pieces (55 slots
against 25). Sizing by glyph count keeps stroke weight constant in viewBox units whatever the word,
and the SVG scales to its box afterwards. The numerals now get 69-79 slots.

**The words scramble, a few at a time**, the way the zero does on hover. There is nothing to hover
here, so it runs by itself: the verdict is a live readout of a machine being read, and a readout
that never moves is a photograph of one. It writes `textContent` on the nodes directly — fifty-odd
slots re-rendering five times a second would be the most expensive thing on the page, and React has
no opinion worth having about a character that changes again in 70ms. Middots are held steady or
the whole field flickers instead of the words.

**Loose bits are seeded, not found.** Thin stems were meant to carry single digits, but once the
raster is sized per glyph almost no stem is thin enough to qualify. One slot in five now takes a run
of bits (`0110`, `0x7F`, `4096`) instead of a phrase, quieter than the words, so the letterform
reads as a machine's output rather than a word cloud.

**A band at the line, not a field over the machine.** At 42% of a card the cloud covered most of
the laptop and read as a texture laid over it. It is now `min(17% of a card, 118px)` with a steeper
falloff, so the line looks like it is doing the work.

**Superseded: the block-font verdict.** It was 26 neat lines of `key = value`, which read as
a tidy column of information — the opposite of what the moment is. The scanner does not file a
report, it answers. The machine comes apart and what lands in its place is the answer in a six-row
block font (`OK`, `2FA`, `403`, `404`) with three terse lines under it.

**No pills.** Every item is a bare machine now; the spec stacks were a second thing to read in a
shot whose whole point is the one machine crossing the line.

**The cloud must follow the laptop, not its bounding box.** The particle field was clipped to
`.cab-machine`, a rectangle noticeably taller than the laptop inside it, so once most of a machine
had passed the only thing left was a hard orange BOX hanging in the air. It now measures `.wl-lid`
and `.wl-deckwrap` — the two parts actually drawn — and density tapers over the last 14px of each
solid's top and bottom edge, so the cloud ends in air rather than on a rule.

**The code side has to fill the card.** Six lines left three quarters of the area empty, so the
half of the picture meant to read as "this is what actually arrives" read as "almost nothing
arrives". `report()` builds ~26 lines from each machine's own facts, filling about 94% of the card
height, and no two print the same wall of text.

**Smooth, not dithered.** The first dissolve lit each cell by a hash threshold and drew it fully
opaque: binary noise with visible holes and a hard outer edge. The threshold now decides only
whether a cell exists, and the same probability is carried into its ALPHA, so density and opacity
fall off together. Two numbers hold the balance: the cull is capped near 0.68 so the field never
fills in solid at the line and keeps its grain, and the dot size stays under the 2px grid so
neighbours cannot close up. Letting the cap reach 0.95 turned it into an orange rectangle.

**The dissolve is lit by a hash, not stored particles.** The grid is in card-local coordinates so
the dots travel with the machine rather than sitting in a cloud it slides through, and nothing is
allocated per frame. Probability falls as `(1 − d/R)^1.7` over 30% of a card width, the three
palest colours are used within 10px of the line so the edge reads white-hot, and about a fifth of
the cells blink nine times a second.

## The gate

`CondAccessGate` is the one interactive, at roughly 40% scroll, and nothing else competes with it.

It is **not** the policy trace from `/platform/contextual-access` with new labels. That one is a
map, because location is its argument. Conditional access over a federated domain has nothing to do
with where somebody is standing, and its whole subject is the sign-in page, so the stage here is
the login screen itself, with the policy as a rail beside it and the verdict replacing the sign-in
button.

**Two levers, deliberately.** The toggles answer "what does the policy let through". The one remedy
per request answers "what does the person do about it". Toggles alone teach that security is a dial
you turn down; remedies alone hide the cost of relaxing a condition.

**The resolver is deterministic and ordered, and the order is the argument.** Hard conditions run
first and short-circuit. Graded ones run afterwards and degrade, which is the only reason
`restrict` can exist as an outcome at all. A short-circuited row renders as NOT EVALUATED rather
than disappearing, because the short-circuit is the lesson.

**The cast produces all four outcomes under the full policy** (allow, step up, restrict, deny),
which is what lets the heading above it promise four answers. An earlier cast gave three denials
and an allow and argued something the page does not believe. Two of the four have nothing to fix,
for opposite reasons: Priya is compliant, and Neha's reduced session is the correct answer for a
phone that will never be domain-joined. Arjun's remedy resolves him to **restrict, not allow**,
which is the most useful thing in the widget.

Nothing inside it scrolls in any state. If a later addition does not fit, cut something.

## Claims, and where they came from

Everything capability-shaped is the site's existing canon: 25 named posture checks, four decision
outcomes, device binding behind administrator approval, binding that follows the operating-system
profile. Nothing claims a count of customers, devices or seats.

The call mentioned "17 plus parameters". The page says **25 named checks**, which is what the rest
of the site publishes and what `/zero-trust-features/device-posture-check` details. One number,
everywhere.

No partner is named anywhere. The integration is described as shallow on purpose: the agent reports
whether a management agent and its container are present, and policy reads that as a condition.
That sentence stays true whichever platform the customer runs, and it is also the honest
description.

## Open before this goes to its own domain

1. **Consent.** The page currently inherits the site's CMP from `app/layout.tsx`. A separate domain
   needs its own consent record and its own GTM container, or none at all.
2. **OG image.** No card is generated for this route. The catch-all pipeline keys off the registry
   and this page is deliberately not in it, so the card has to be made by hand or the route added
   to `og-cards.ts` as a one-off.
3. **The two CTAs.** Both point at `/book-a-demo/` on this domain. Decide whether the new domain
   gets its own form or posts to the same one.
4. **Analytics.** `data-cta` attributes are on all three buttons and nothing reads them here, since
   the page does not import the site's analytics helpers.
5. **Robots.** See above.

## Verifying

```bash
npm run dev
```

- `/conditional-access` at desktop width: twelve bands, no horizontal scroll, the gate in three
  columns.
- The glass at `#glass`: scroll into it and it holds for a beat, then shatters into the reveal.
  Clicking the glass does it sooner. "Put it back" reassembles with a slight overshoot. Scroll away
  and back and it plays again.
- Both themes on that band: near-white shards on a warm ground in paper, smoked shards on near-black
  in dark, and the alert a wash in its own red either way.
- With WebGL off, the static CSS slab under the canvas stands in and the band still reads.
- With motion reduced, the slab is drawn once and does not breathe, lean or shatter. The break
  control skips the transitional phases outright, because with no loop running nothing would ever
  advance "breaking" to "broken" and Put it back would stay disabled for good.
- The gate: four chips reading allow, step up, restrict, deny before anything is clicked. Switch
  off Management enrolment and Arjun resolves to restrict rather than deny. Click his remedy and he
  resolves to restrict with the policy untouched. Reset returns all eight conditions.
- Both themes. The page owns its own toggle and shares the `is-theme` key with the rest of the site.
- 375px: the gate stacks policy, login page, trace. The dashed vertical rails become horizontal
  ones. Nothing scrolls sideways.

## The glass, retimed

### Timing and alignment, 2026-11-07

- **The break needs most of the band and a beat and a half.** At ratio 0.70 plus 650ms
  it fired before the band had settled, and on a fast scroll sometimes before it was
  fully in frame — so the thing the shot exists to show, the whole tenant printed on
  glass, was never read. Now 0.88 and 1600ms. Clicking the glass is unchanged and
  brings it forward immediately.
- ⚠ **The threshold list has to carry the trigger value.** `[0, 0.12, 0.7, 0.9]` with a
  `> 0.88` test only worked by landing on the 0.9 crossing.
- ⚠ **A band taller than the viewport can never reach a fixed high ratio**, which would
  strand the break for good on a short window. The requirement is derived from what is
  reachable: `min(0.88, (rootH / bandH) * 0.94)`.
- **The reveal copy is centred at every width.** It sat left while there was a slab to
  sit beside; once the shards clear, the field is empty and symmetrical and left-pinned
  type reads as orphaned.

## Rewritten vendor-neutral, 2026-11-16

The page was a Microsoft 365 page with a licence-tier argument for a hero. That is one
case of a general thing, and it meant two of the three live deployments we have evidence
for did not fit their own product page.

**The spine is now the three ways a device gets established** — device binding,
management enrolment, agent posture — chosen by whose hardware it is rather than by
preference, and combined in most estates. Microsoft 365, Google Workspace and "anything
else that speaks SAML" are DESTINATIONS in one section at `#suites`. Management platforms
are one path among three, not the architecture.

### Claims rescoped, because an audit of deployment transcripts contradicted them

- **"A store-installed app is refused"** is a property of the ENROLMENT path, where the
  catalogue issues a copy carrying a key the store copy does not. It was written as a
  product-wide claim; `#source` now says "on the enrolment path" in its eyebrow and the
  data file records why.
- **"Disconnect and the applications stop being reachable"** overstated it. Sign-in is
  refused immediately; an open browser session runs to expiry. A standard SAML
  integration cannot reach into a live session and end it. The page now says so in the
  FAQ, the spec sheet and the Google Workspace notes.
- **Agentless parameters are evaluated at the GATEWAY and are not device posture.** The
  two were described as one capability. `#gateway` now separates them explicitly.

### No documentation CTAs

The reference pages for these paths are out of date, so every section carries its detail
inline rather than linking out. A link would send a technical reader somewhere that
contradicts this page. When the docs are current, the inline detail collapses and the
links go back in. Verified: zero `docs.` hrefs on the route.

### Blueprint

Follows the C1 feature-page order used by the MFA and SSO rewrites — hero, problem, what
it is, paths, capabilities, destinations, use cases, outcomes, rollout, spec sheet, FAQ,
CTA — with the house standards: preconditions beside their claim rather than in small
print, no ceiling counts, UK spelling, no index numbers.

It does NOT carry `IzSectionIndex` or `IzSideNav`, which both pages gained. Those are
shared site components and this page has to survive being lifted to its own domain. The
reader comparing three products is served by the spec sheet at `#specs` instead, which
travels.
