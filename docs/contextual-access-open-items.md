# /platform/contextual-access — what shipped, and what is still unconfirmed

Built from `contextual-access-content.md` (marketing brief, expansion + merge). The brief carried
nine `==[CONFIRM]==` markers and retired a route. This file records what the page says today and
what to change once each item is signed off.

⚑ = close before this page carries a campaign or a sales deck links to it.

## What shipped

| What | File |
|---|---|
| Every list on the page | [components/izpages/contextual/contextual-data.ts](../components/izpages/contextual/contextual-data.ts) |
| Page structure, all 14 sections | [components/izpages/contextual/ContextualPage.tsx](../components/izpages/contextual/ContextualPage.tsx) |
| Policy Trace (signature interactive) | [components/izpages/contextual/ContextualPolicyTrace.tsx](../components/izpages/contextual/ContextualPolicyTrace.tsx) |
| Mid-session timeline | [components/izpages/contextual/ContextualScenes.tsx](../components/izpages/contextual/ContextualScenes.tsx) |
| The 301 | [lib/redirects.ts](../lib/redirects.ts) |

## The geofencing merge

`/platform/geofencing` is retired. Its registry record is gone from `lib/site-ia.ts` and the path
**301s to `/platform/contextual-access/#geofencing`** — with the fragment, deliberately: a redirect
to the page top drops someone who searched "geofencing access control" into a hero about something
else, which is how merges lose the traffic they were meant to consolidate. Verified: one hop, and
the heading lands clear of the sticky table of contents.

The section carries a sub-answer written as a featured-snippet target, three granularity tiers, the
composition argument, an honesty passage about geo-IP, the travel-exception pattern, and the
residency wording. Four of the twelve FAQ entries are the geofencing ones. The meta description and
the SEO title both name geofencing.

**The risk, stated plainly:** a standalone geofencing page would have been easy to rank — narrow
query, thin competition. This trades that easy small win for one stronger asset. Revisit in two
quarters if the query is not landing; the brief's own view, which I agree with, is that two thin
pages rank worse than one substantial one.

Platform drops from 18 pages to 17. The review-build index may need updating.

## The nine gated claims

| # | Brief asked to confirm | Page says now | To close |
|---|---|---|---|
| 1 ⚑ | **Mid-session re-evaluation** — cadence, which of the 25 checks re-run, whether location is among them, enforcement actions | Claims **device** conditions are re-evaluated during the session, with narrow / re-verify / terminate as the response. Says nothing about cadence. Says nothing about location. The 16:20 timeline row is a **network** change, not a country change, precisely so it cannot be read as mid-session geolocation. | Product + Engineering. Note this is **not a new claim** — `/platform/device-posture` already publishes it in detail, which is why it shipped. What is genuinely open is location: if mid-session geo IS detected, the timeline earns another row and the page gets stronger. Do not add that row before the answer. |
| 2 ⚑ | **Geofencing granularity** — are country / region / radius all supported, and what is the geo-IP data source and refresh cadence? | All three tiers ship, and radius also drives the map mode of the interactive and one FAQ answer. No data source or refresh cadence is named anywhere. | Product. This is the load-bearing one for the merge: three FAQ entries, a tier card and the interactive's premise all rest on radius. If radius is not supported, the brief's instruction was to remove the tier rather than soften it — and the interactive needs reworking at the same time, so raise it before the copy edit. |
| 3 ⚑ | **Data-residency wording** — must not claim a regulation is satisfied | Says geofencing "adds the enforcement layer underneath" contractual and architectural controls, and carries an explicit line: it **supports demonstrating a control, and does not by itself discharge an obligation**. The FAQ answer says the same. | Legal + Trust Center. The phrasing was written to be defensible as-is; it still needs the review the brief asked for, and must match what Trust Center claims. |
| 4 | **Combination logic** — AND/OR grouping, nesting depth, and the "21 policy combinations" figure | The figure is **dropped**, per the brief's own recommendation. The page says signals combine, and gives three worked examples in prose. No nesting or grouping depth is claimed. | Product, if we want to say more. Nothing on the page is wrong today; it is simply quieter than it could be. |
| 5 | **Time-window expiry dates** | The contractor recipe says the window expires "on the engagement end date". | Product: confirm end-dated windows exist. If not, that clause comes out of the recipe — it is one sentence. |
| 6 | **Attribute sources beyond the five signals** (directory group, department, custom attributes) | Not claimed. The comparison table positions us as role-plus-circumstances and explicitly does **not** claim full ABAC. | Product, if there are more attribute sources worth naming. |
| 7 | **Concurrent-session behaviour** — displace or refuse, configurable? | The recipe says "either displaces the first or is refused", which is true under either answer. | Product, to make it specific. |
| 8 | **Monitor / dry-run mode** | Not mentioned. | Product. Worth chasing: the brief is right that "watch what the policy would have done before it does it" is the single most reassuring thing you can tell a nervous admin. If it exists it becomes a step between 2 and 3 in the setup section. |
| 9 | **Named-regulation phrasing in FAQ** | The DPDP/RBI answer says it produces least-privilege enforcement and a per-decision evidence trail, and closes with "supports demonstrating a control; does not by itself discharge an obligation". | Legal, alongside item 3. |

## Two site rules applied

**No vanity numbers.** Nothing on this page claims customer, device or endpoint counts. The stat
strip and body copy use capability facts — 5 signals, 25 device checks, 4 outcomes, 202 event log
types, 7 SIEM formats — all of which the console can demonstrate.

**No index numbers** except the setup sequence, which is a real sequence.

## A note on the interactive

The brief specified a Policy Trace plus a separate Drag-the-Pin widget from the retired page. They
are one component: the map is a mode of the trace, and dragging the pin re-resolves the policy
rather than showing a green tick. One interactive at ~45% scroll, per the archetype contract.

The resolver is deterministic and ordered, and **the order is the argument** — hard conditions
first, then the ones that degrade rather than refuse. That ordering is why `restrict` can exist as
an outcome at all. When a hard condition short-circuits, the remaining rows render as "not
evaluated" rather than disappearing, because the short-circuit is the lesson.

It models our policy shape, not a general rules engine. If it ever needs nesting or precedence
controls it has stopped being an illustration and become a toy version of the product.

## Verifying

```bash
npm run dev
```

- `/platform/contextual-access` — all 14 sections, sticky TOC with nine entries.
- The trace: five presets, a draggable map pin, a radius slider, three toggles and a device class.
  All four outcomes are reachable; "Login from a new country" short-circuits at the geofence.
- `/platform/geofencing` — one hop to `#geofencing`, landing on the heading.
- Mobile: the TOC and the comparison table scroll inside their own containers; the body does not
  scroll sideways.
