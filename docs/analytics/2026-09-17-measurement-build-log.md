# Measurement build log — 17 Sep 2026

What was actually changed today, where, and what is still open. Companion to
`2026-09-17-measurement-plan-additions.md` (the plan this executes) and
`2026-09-16-measurement-audit-handoff.md` (the audit that preceded it).

Build order numbers below refer to § 5 of the plan-additions document.

---

## Done and live

### 1 · The All-Pages Google Ads conversion tag — verified already published

Checked rather than assumed. The live `gtm.js` payload reports
`Book-A-Demo` **0 times**, so the paused tag is genuinely out of the published
container. Nothing to do; the item is closed.

### 2 · `contact_request` split out of `generate_lead` — GTM version 42, published

This was the one item correcting a number that was live and wrong. Until today
a `/contact-us/` submission fired `generate_lead`, so the single number Sales is
judged on included job applicants and support questions.

| Object | Change |
|---|---|
| Trigger `Custom Event - demo_lead_submitted (lead booked)` | was **All Custom Events**; now fires only when `{{DLV - lead_form_name}}` **equals** `book_a_demo` |
| Trigger `Custom Event - demo_lead_submitted (contact form)` | **new** — same event, `{{DLV - lead_form_name}}` **equals** `contact` |
| Tag `GA4 Event - contact_request (contact form)` | **new** — a copy of the `generate_lead` tag, so it carries the identical **17** attribution parameters, firing event `contact_request` |

Published as **version 42, "Split contact_request out of generate_lead"**.
Rollback is one click: republish version 41.

Verified against the live payload after publishing, not against the GTM UI —
the UI was showing tags as firing correctly all through the month the CSP was
silently refusing every hit, so the UI is not evidence:

```
contact_request 1 · generate_lead 2 · book_a_demo 1 · lead_form_name 4 · Book-A-Demo 0
```

**Expect the demo number to fall.** That is the fix working. Do not read the
step down in `generate_lead` from 18 Sep as a drop in demand — the same volume
now arrives split across two events.

### 3 · Key events

`generate_lead` is now **starred as a key event** in GA4. It appears in
Admin → Events → Recent events, which also confirms the CSP fix landed: twelve
events are arriving, including `demo_cta_click`, `form_start` and `file_download`.

`partner_signup` **could not be starred** — GA4 only offers the star to events
seen in the last 28 days, and no partner form has been submitted in that window.
Submit one test partner form, then star it. One click, nothing else needed.

`contact_request` will appear in that list on its own within about a day of the
first contact submission. **Leave it unstarred** unless the business decides it
is a third key event — the whole point of today's split was to stop counting it
as one.

`ads_conversion_Book_appointment_1` is still starred. It cannot fire any more
(its tag is paused and out of the published container), so it will simply go
quiet. Left alone deliberately: unstarring it changes nothing going forward and
loses the historical label on twelve months of data.

---

## Written into the repo, waiting for a deploy

**None of this is live.** `npx tsc --noEmit` passes clean across the whole
project; `next build` could not be run from the Cowork sandbox (the Linux
workspace has no route to `registry.npmjs.org`, so Next cannot fetch the
platform SWC binary). **Run a full `next build` before deploying.**

### 4 · `page_type` and `page_topic` on every page and every event

New: **`lib/page-taxonomy.ts`**, **`components/analytics/PageContext.tsx`**,
mounted from `app/layout.tsx`.

93 pages is 93 rows of noise. Two dimensions make the budget question readable:

- `page_type` — `home`, `solution`, `industry`, `feature`, `case_study`,
  `explainer`, `resource`, `company`, `legal`, `blog`, `careers`,
  `conversion`, `internal`, `other`
- `page_topic` — `ztna`, `mfa` (the identity bucket: MFA, SSO, IAM),
  `vpn_replacement`, `secure_browser`, `device_posture`, `privileged_access`,
  `compliance`, `none`

Four values beyond the plan's list, each for a reason the plan's eight could not
cover: `home` and `conversion` because the homepage and the two forms are the
funnel's ends and belong in neither `company` nor `resource`; `blog` because it
is a different system; `careers` because § 3.5 of the plan requires excluding it
from the lead funnel and that needs a value to exclude.

**A path classifier, not the page registry.** `lib/site.ts` carries a `kind`
already, but it only covers the ~72 scaffolded routes — the 50 bespoke
`app/**/page.tsx` routes are absent, and those are the pages that convert.
Importing the registry into the client bundle would also ship the whole content
registry to every visitor.

**Published three ways, and the DOM attribute is the one that matters.**
`document.documentElement[data-page-type|data-page-topic]` is read by GTM at
*tag-fire* time, so the value is correct regardless of the order in which
gtm.js, hydration and the component happen to run. `window.InstaSafePage` and a
`page_data` dataLayer event exist for debugging and for anything that would
rather read JS than the DOM — nothing depends on them.

**When you add a route, add it here in the same change.** A route with no rule
falls through to `other` / `none` — honest and visible, rather than silently
mislabelled.

### 4b · `data-cta` on the demo CTAs

**49 anchors across 43 components** now carry an explicit `data-cta="<location>"`.
The plan's class lookup is a stopgap and partly ambiguous — `iz-btn iz-btn-pri`
appears in the nav, the hero and the mobile menu, so a class lookup mislabels
three different clicks as one. The hand-written labels cover every CTA on the
homepage plus the two that appear on every page:

`nav`, `mobile_menu`, `hero`, `final_cta`, `access_engine`, `qa_triptych`,
`capabilities_deck`, `feature_split`, `find_the_flaw`, `signal_grid`,
`help_widget` — and one per page shell for the long tail (`industry_page`,
`case_study_page`, `scaffold_page`, `solutions_hero`, …).

### 6 · Simulator events, YouTube, resource attributes

New: **`lib/analytics.ts`** — `track()` and `useSimTelemetry()`. Before today the
entire site had exactly two dataLayer pushes, both inside the demo form.

**Five simulators instrumented.** `demo_sim_start` fires on the first pointer or
key event inside the simulator's own root, so no one has to decide which control
counts as starting, and a hover never counts. `demo_sim_complete` is explicit,
because there is no generic definition of "finished" for a sandbox and inventing
one produces a number that looks like intent and is not:

| `sim_name` | Where | Completion |
|---|---|---|
| `secure_enterprise_browser` | `/secure-enterprise-browser` | first refusal by policy |
| `windows_login_mfa` | `/multifactor-authentication/windows-login` | the granted phase |
| `endpoint_controls` | `/platform/endpoint-controls` | first deny toast |
| `always_on_laptop` | `/zero-trust-features/always-on` | first line in the access log |
| `draw_a_zero` | `/craft-a-zero-trust-strategy` | the zero closes |

Both fire at most once per mount, and `complete` emits a synthetic `start`
first if none was seen, so the funnel can never show more completions than
starts. The breach simulator was left alone — it lives only under `/v2`, which
is noindexed archive.

**`enablejsapi=1`** added to `embedSrc()` in `lib/resource-center.ts`. GA4's
Enhanced Measurement tracks video by subscribing to the YouTube IFrame API, and
a player that has not opted in cannot be subscribed to at all — which is why the
site has always reported zero video engagement. Still `youtube-nocookie.com`.
No `origin` parameter on purpose: a mismatch there does not degrade, it stops
playback.

**Resource attributes.** `BookCard` gained a `dataAttrs` prop; the resource
centre passes `data-resource-id`, `data-resource-topic` and
`data-resource-format` straight from the typed data in `lib/resource-center.ts`.
It cannot go stale — adding an asset means editing that file. This also matters
because the `file_name` values in GA4 changed from human-readable filenames to
slugs when the PDFs moved in-house on 17 Sep.

### Files touched

```
new     lib/page-taxonomy.ts
new     lib/analytics.ts
new     components/analytics/PageContext.tsx
edit    app/layout.tsx                              mounts <PageContext />
edit    lib/resource-center.ts                      enablejsapi=1
edit    components/home2/BookCard.tsx               dataAttrs prop
edit    components/izresources/IzResourceCenter.tsx resource data-*
edit    components/izpages/seb/SebSimulator.tsx     sim telemetry
edit    components/izpages/mfa/WindowsLogin.tsx     sim telemetry
edit    components/izpages/endpoint/EndpointSim.tsx sim telemetry
edit    components/izdraw/ZeroDraw.tsx              sim telemetry
edit    components/izpages/alwayson/AlwaysOnDemo.tsx sim telemetry
edit    43 components                               data-cta on 49 demo CTAs
```

Nothing was committed. `git add` cannot complete from the Cowork sandbox —
the mount refuses to unlink git's temporary objects, so the index cannot be
written. The working tree holds the changes; commit them from the machine.

Unrelated pre-existing churn sits in the same working tree (672 files, mostly
`public/**` JSON and SVG). **It is not from this work** — check with
`git diff --numstat` before staging, and stage only the files listed above.

---

## Done in GTM — container versions 43 and 44, published 18 Sep

The container half of items 4 and 6 is built and live. It does nothing visible
until the repo changes above are deployed, which is deliberate: the variables
read attributes the site does not render yet, so they return their defaults and
the new tags simply do not fire.

**Seven new variables**

| Name | Type | Reads |
|---|---|---|
| `JS - page_type` | Custom JavaScript | `html[data-page-type]`, else `window.InstaSafePage`, else `other` |
| `JS - page_topic` | Custom JavaScript | `html[data-page-topic]`, else `window.InstaSafePage`, else `none` |
| `JS - cta_location` | Custom JavaScript | clicked element's `[data-cta]`, else nearest `section[id]`, else `''` |
| `JS - resource_id` | Custom JavaScript | clicked element's `[data-resource-id]` |
| `JS - resource_topic` | Custom JavaScript | clicked element's `[data-resource-topic]` |
| `DLV - sim_name` | Data Layer Variable | `sim_name` |
| `DLV - sim_outcome` | Data Layer Variable | `sim_outcome` |

The page dimensions read a DOM attribute rather than the dataLayer because GTM
evaluates variables at **tag-fire** time. That removes the ordering race between
gtm.js, hydration and the React effect entirely — a push is a moment that can be
missed, an attribute is a state that cannot.

**Tag changes**

- **Google Tag (`GA4`, All Pages)** — `page_type` and `page_topic` added as
  *configuration* parameters. Set there they ride **every** event, including the
  Enhanced Measurement ones the container does not own, which is the only way
  `file_download` and `scroll` get a page type.
- **`GA4 Event - demo_cta_click`** — gained `cta_location`.
- **`GA4 Event - demo_sim_start`** — new, on `Custom Event - demo_sim_start`;
  parameters `sim_name`, `page_location`.
- **`GA4 Event - demo_sim_complete`** — new, plus `sim_outcome`.
- **`GA4 Event - resource_download`** — new, on `Click - Resource download (PDF)`
  (Just Links, Click Element matches CSS `[data-resource-topic], [data-resource-topic] *`);
  parameters `resource_id`, `resource_topic`.

`resource_format` was dropped from the plan's list. Every asset is a PDF today,
so the parameter would carry no information; add it when a second format exists.

**A trap worth recording.** Setting a Custom JavaScript variable's code through
the CodeMirror API (`cm.setValue`) *looks* like it works — the editor shows the
new code and Save enables — but the value Angular serialises on save is the old
one. Three variables saved silently wrong this way. Verify a Custom JavaScript
variable by fetching the live `gtm.js` and grepping for a string unique to its
code, never by looking at the editor.

**All three were retyped and republished as container version 44** on 18 Sep,
verified against the live `gtm.js`: `data-page-type`, `data-page-topic`,
`data-cta`, `data-resource-id` and `data-resource-topic` each appear in the
payload exactly where they should. No live number was ever affected, because
none of those attributes exist on the site until the deploy.

The editor will not accept keystrokes until the card is in **edit mode** — click
into the code box first; focusing it through the CodeMirror API is not enough,
and the API's `setValue` is what caused the original defect.

---

## Done in GA4 — nine custom dimensions registered, 18 Sep

All **event-scoped**. The property went from 17 registered dimensions to 26.

| Dimension name | Parameter |
|---|---|
| Page Type | `page_type` |
| Page Topic | `page_topic` |
| CTA Location | `cta_location` |
| CTA Page | `cta_page` |
| CTA Text | `cta_text` |
| Simulator Name | `sim_name` |
| Simulator Outcome | `sim_outcome` |
| Resource ID | `resource_id` |
| Resource Topic | `resource_topic` |

`lead_form_name` was already registered, so the `generate_lead` /
`contact_request` split is reportable from day one.

**`cta_page` and `cta_text` were not in the plan.** They have been collected on
every `demo_cta_click` since 24 Aug and were not registered, which means a month
of "which page did they click the CTA from" data existed and could not be
reported on. Registering is not retroactive, so that month stays unreadable —
but from today it works, and it is half the answer to the question the plan asks
`cta_location` to finish.

---

## Still to do

**The deploy is now the only thing standing between all of the above and real
data.** Every container and property change is live; nothing more is needed in
GTM or GA4 for this phase.

### The deploy

Build, deploy, then verify — all four, on the live host:

```bash
curl -s https://instasafe.com/ | grep -o 'data-page-type="[^"]*"'
curl -s https://instasafe.com/ | grep -c 'data-cta='
curl -s https://instasafe.com/resource-center/ | grep -o 'data-resource-topic="[^"]*"' | head -3
curl -s -o /dev/null -w '%{http_code}\n' https://instasafe.com/
```

The first is expected to return **nothing**: `data-page-type` is set by a client
effect and will not be in the served HTML. Check it in the browser's element
inspector on `<html>` instead — and check a second page, because a value that
never changes between routes means the effect is not re-running.

Then open GTM Preview on the live site and confirm `page_type` and `page_topic`
resolve on a page view, `cta_location` resolves on a demo CTA click, and
`demo_sim_start` appears after touching a simulator.

### Still blocked on a person

Unchanged from § 6 of the plan-additions document, and none of it is technical:

1. **A monetary value per key event** — needs average deal size and the
   demo-to-close rate. Until then the ROI reports cannot be built.
2. **Which 3–5 resources to gate** — likely the compliance whitepapers and the
   comparison guides.
3. **Who owns the three linked Google Ads accounts** (`158-500-3872`,
   `865-402-0792`, `970-974-1033`). Blocks audience activation.
4. **Who has Ghost admin** — the blog is still invisible to attribution, and it
   is the single biggest remaining gap. Needs a Ghost login, not server access,
   and is not blocked by the server move.
5. **Two external personal Gmail accounts hold Viewer access** to the GA4
   property. A contract decision, not a technical one.

### Not yet started

Item 5 (blog consent + attribution via Ghost code injection), item 7 (Zoho stage
changes into GA4 via the Measurement Protocol), item 8 (explorations and
audiences — these need three clean weeks of post-17-Sep data, so **re-check
around 8 Oct**, not before).
