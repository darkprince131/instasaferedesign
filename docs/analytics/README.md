# Demo-form attribution & funnel analytics

Site side of the Phase 2 plan (`phase2-funnel-analytics-guide.md`, prepared 20 Aug 2026 against
GTM `GTM-WTSSPHW` / GA4 `G-973B1YXSBD`). This file records what was built here and, more
importantly, the three places where the plan assumed the old WordPress page and had to change.

## What ships in the site

| File | Role |
|------|------|
| [components/consent/attribution.ts](../../components/consent/attribution.ts) | First/last-touch recorder. Cookies when `marketing` consent is granted, module memory when it is not. |
| [components/consent/AttributionCapture.tsx](../../components/consent/AttributionCapture.tsx) | Mounts it on every client route; publishes `window.InstaSafeAttribution`. |
| [components/izdemo/zoho-lead.ts](../../components/izdemo/zoho-lead.ts) | Appends the 15 `LEADCF*` attribution fields to the existing WebToLead POST. |
| [components/izdemo/IzBookDemo.tsx](../../components/izdemo/IzBookDemo.tsx) | Pushes `demo_lead_submitted` to the dataLayer on a successful submit. |

`gtm-instasafe-attribution-import.json` here is the corrected container import — use it instead of
the one in the original hand-off.

## The three corrections

**1. `generate_lead` would never have fired.** The plan triggers it on a pageview of
`/thank-you-demo`. That route does not exist in this app, and the form never navigates: it POSTs
with `mode: "no-cors"` and swaps to its granted state in place, so the Zoho `returnURL` is inert.
The page now pushes a custom event `demo_lead_submitted` instead, and trigger 12 in the corrected
import listens for that. The paused Google Ads conversion tag hangs off the same trigger, so it
will work when it is un-paused.

**2. Attribution capture must not live in GTM here.** Tag 24 (Custom HTML) writes four two-year
cookies for every visitor with no consent check, in every country. That tag stays **paused
permanently** — the site code owns the capture and respects the `marketing` category, which is
denied by default in the EEA/UK/CH (see the next section). The Custom HTML copy self-disables when
`window.InstaSafeAttribution` already exists, so an accidental un-pause is survivable, but do not
rely on the load order.

Consequence to expect in the numbers: a visitor who refuses marketing — every EEA/UK/CH visitor
who has not yet accepted, and anyone anywhere who turns it off — gets attribution for the current
visit only (module memory), and none across sessions. Their lead reaches Zoho with the UTMs of the
visit they converted on, and blank first-touch fields if that visit began before the page load.
This is the intended trade, not a bug.

**3. GA4 event params read the dataLayer, not the page.** The container's `JS - … UTM …` variables
call `window.InstaSafeAttribution`, which is a React-mounted object; the event now carries the same
three values in its own dataLayer push, and the corrected import reads those (`DLV - …`) so the tag
does not depend on mount timing. The JS variables are left in place — nothing else uses them yet,
and they are still the right source for a tag firing on an ordinary pageview.

## Consent regime (added 25 Aug 2026)

The relaunch shipped Consent Mode with `analytics_storage: "denied"` as the default **worldwide**. GA4
sessions fell 83% on 15 Aug while Search Console showed organic clicks flat — GA4 was seeing about
13% of the clicks Google actually delivered. The consent default was the cause, not the traffic.

The default is now regional:

| Where | Default | Notice |
|-------|---------|--------|
| EEA, UK, Switzerland | everything denied | Reject all · Customize · Accept all, equal weight |
| Everywhere else | everything granted | "These are on by default" + Manage preferences · **Accept**, and a close button |

Two mechanisms, deliberately different:

- **Google tags** use Consent Mode's own `region:` parameter — a granted global default, then a
  denied default scoped to the 32 codes in `OPT_IN_REGION_CODES`. Google resolves the visitor's
  region server-side from the request, so no geo-IP of ours is involved.
- **Our own gates** — the notice's wording, the attribution cookies, PageSense, Clearbit — cannot
  ask Google where the visitor is, and an IP lookup would mean calling a third party before consent
  exists. They use the browser's time zone (`Europe/*` and a few Atlantic/Arctic zones), applied
  over-inclusively: anything that looks European is treated as opt-in. A VPN defeats it; being wrong
  in that direction costs measurement, being wrong the other way costs compliance.

A stored choice always beats both defaults, and the `<head>` snippet reads it directly rather than
waiting for React — a returning visitor who refused is never granted for the ~500ms before
hydration.

Dismissing the notice under opt-out stores an accepted record flagged `implied: true`, so an audit
can tell a dismissal from a click. Dismissing under opt-in stores nothing at all.

**Open with counsel:** India's DPDP Act asks for consent by clear affirmative action, which a
default-on state is not. Running opt-out outside the EEA is a business decision taken with that
known — prominent notice, refusal one click away in the same card, withdrawal as easy as granting.
Worth a review before the next audit, and worth re-reading before anyone widens the opt-out region
further.

## Deploy checklist

1. **Done 25 Aug 2026.** The container was imported with **Merge + Overwrite**, not Merge + Rename:
   the workspace already held ten near-duplicate objects, and Rename would have produced two
   `generate_lead` tags firing per lead and double-counted every conversion. Those ten were
   abandoned first, then this file imported into a clean workspace — 15 added, 0 modified. If you
   ever re-import into a dirty workspace, make the same check before choosing.
2. Confirm tag 24 shows as paused after the merge. **Done.**
3. Delete the tags failing in preview — `GA - All Pages` (Universal Analytics `UA-123484582-2`,
   endpoint dead since July 2023) is **deleted**. The Google Ads, LinkedIn, Apollo, Leadsquared,
   Clearbit and Zoho tags fail for a different reason: the server's Content-Security-Policy does not
   allowlist their hosts. That is a Caddy config fix, not a repo change — see "Before Ads run".
4. GA4 → the three custom dimensions **exist**. `generate_lead` cannot be starred as a Key event
   until it has fired once, i.e. after this deploy plus one real submit.
5. Build the funnel in GA4: `session_start` → `demo_cta_click` → `form_start_demo` →
   `generate_lead`.
6. Un-star the legacy key events `thank_you_page` and `ads_conversion_Book_appointment_1`. They fire
   on a WordPress thank-you page the new site does not have, so they can only ever report zero —
   and if that URL is ever restored, they would double-count against `generate_lead`.

## Before Ads run

Two things outside this repo have to be true, or the conversion tag reports nothing:

- **CSP.** The live Content-Security-Policy blocks `connect-src` to `ad.doubleclick.net`,
  `pagead2.googlesyndication.com`, `www.google.com` and `www.googleadservices.com`. It is set by
  Caddy on the server, not by Next, so it is not in this repo. Add those hosts — and only the hosts
  for tools actually still in use — before spending on clicks.
- **The conversion label.** The paused Ads tag carries `REPLACE_WITH_LABEL_FROM_GOOGLE_ADS`. Create
  the conversion action in Ads, paste its label, un-pause. Or skip the tag entirely: link Ads to GA4
  and auto-import `generate_lead`, which is one fewer thing to keep in sync.

Nothing else about launching Ads touches code. New campaigns, UTMs and `gclid` are already captured
and forwarded to Zoho, and offline conversion import (deal-won, keyed on the stored `gclid`) is a
Zoho→Ads upload. The one code-level exception is **enhanced conversions**: hashing the visitor's
email and phone into the dataLayer at submit time would be a change to `IzBookDemo`, and it needs a
privacy decision first.

## Verifying end to end

```bash
npm run dev
```

Then, in the browser:

1. Open `/?utm_source=test&utm_medium=verify&utm_campaign=e2e-check`, **accept marketing** in the
   consent banner.
2. `document.cookie` should show `is_attr_first` and `is_attr_last`; `InstaSafeAttribution.getData()`
   should return the trail with `pages_count` rising as you navigate.
3. Go to `/book-a-demo` and submit. In a dev build the lead is logged, not sent — the console line
   from `zoho-lead.ts` prints the full FormData including every `LEADCF*` value.
4. Repeat with marketing **rejected**: no `is_attr_*` cookies exist, and `getData()` still returns
   the current visit's UTMs.

For the real Zoho round-trip, the plan's own step 3 applies — a production build, a test lead named
"Attribution Test", then check the Leads record.

- [turnstile-setup.md](turnstile-setup.md) — turning Cloudflare Turnstile on for the two lead
  forms. It ships switched off; this is the ten-minute procedure, the two variables that must be
  set together, and the check that proves the server is actually verifying rather than just
  rendering a box.

- [go-live-runbook.md](go-live-runbook.md) — the whole path from here to the proxy running on
  instasafe.com with the old Zoho forms dead. Five different keys are involved and two of them are
  both SSH keys; the table at the top says which is which, where each comes from and where each
  goes. Read step 5 before doing step 6.
