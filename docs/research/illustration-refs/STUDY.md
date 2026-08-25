# Vector-scene reference study — 2026-08-21

Three stock EPS sets the user supplied (files beside this doc; more EPS
batches will follow). Purpose: learn WHY these scenes feel warm and
relatable, then rebuild the mechanics in the iz design language — never
copy the style wholesale (purple corporate flat is exactly the generic
look the site must avoid).

## What actually does the work in these references

1. **People are silhouettes, not portraits.** No facial features beyond
   a hairline (iso set) or dot-eyes+smile (flat set). Identity is
   carried by HAIR SHAPE + ONE GARMENT COLOUR. A figure reads at 40px.
   → Ours: ink-outline figure, paper fill, one clothing tint per cast
   member. Alen = short dark hair + tealish-ink shirt; recognisable
   across scenes without a face.

2. **Limbs taper, hands are mittens.** Arms are two tapering capsules,
   hands one blob. Nothing articulated below the wrist. Elbows/knees
   are curve inflections, not joints. This is what keeps figures cheap
   AND warm — precision would tip into uncanny.

3. **Proportions ~1:5.5 head:height seated, forward lean at the desk.**
   The seated pose that reads "working": spine tilted ~12°, forearms
   horizontal to keyboard, one leg tucked. Chair overlaps hip — figure
   and chair are ONE silhouette.

4. **Furniture is slab + waterfall edge.** Desk = thick rounded slab
   whose side face curves down to the floor in one sweep. Monitor is
   a rounded rect on a tiny foot. Chair = two curved planes + stem +
   ellipse base. 6-8 shapes per prop, max.

5. **Everything stands on a ground shape.** Iso set: floating platform
   with thick extruded edge. Flat set: big ellipse rug. Objects cast
   soft ellipse shadows onto it. The ground shape is what makes a
   collection of props read as a PLACE.
   → Ours: dashed-line platform/ellipse (rail language) with a faint
   tint fill (color-mix of --il-ink into transparent), props shadowed by dashed ellipses or 8%-ink
   fills.

6. **One dominant hue + neutrals + 1-2 accents.** Purple set: purple
   field, white furniture, navy chairs, one yellow figure. The accent
   is SPENT ON ONE THING per scene.
   → Ours: paper field, ink lines, grey tints for volume, orange spent
   once (catalog rule: one orange focal per artifact).

7. **Depth without perspective math.** Flat set fakes depth with
   overlapping organic blobs at different tints. Cheap, effective,
   theme-aware friendly (blobs = color-mix tints of --il-ink).

8. **Devices get real proportions.** The laptop/monitor/phone shapes
   are accurate even when people are stylised. Device credibility
   anchors the scene.

## Translation contract for iz scenes

- Outline: 1.5-2px var(--il-ink) stroke, round joins, patent lineage.
- Volume: flat fills as color-mix(in srgb, var(--il-ink) N%, transparent),
  N in {6, 10, 16, 26} (no gradients on figures). Real tokens: --il-ink,
  --il-accent, --il-chip, --il-faint (iz-system.css ~line 287).
- Figures: silhouette rules above; NO faces (dot-face only if scene
  is >200px tall and warmth is the point — decide per scene).
- Ground: dashed platform/ellipse + tint.
- Orange: exactly one focal per scene (verdict lamp, trail, badge).
- Labels: Geist Mono uppercase, --tx-mute, like blueprint callouts.
- Theme-aware: every colour a token; test both themes.
- Motion: approved easings only; prefers-reduced-motion = jump to end.

## Where first used

IAM signature ("One person. Four contexts. Four answers.") context
stage — person constant, scene morphs per scenario tab. See
components/izpages/iam/ for the build.
