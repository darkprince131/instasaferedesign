# Website Partner Form — Zoho setup and site implementation

Record of the partner intake path, end to end. The Zoho half was built and verified in the CRM on
25 Aug 2026; the site half was implemented on 26 Aug 2026 and is described here as it actually
shipped, which differs from the original spec in one place (the route — see the last section).

## Live in Zoho

**Leads field `Form Type`** — picklist Demo / Contact Us / Partner, api name `Form_Type`, web-form
column **LEADCF169**. A per-form differentiator that does not depend on the crowded 35-value Lead
Source picklist.

**Web form "Website Partner Form"** — id `1379240000131983001`, module Leads.

- Visible fields: First Name\*, Last Name\*, Email\*, Mobile\*, Company\*, Requirement Notes
  (LEADCF21) — the same required set as the demo form.
- Hidden defaults: `Lead Source = "Channel Partner"`, `Form Type = "Partner"`. The value
  "Channel Partners" (plural) exists historically but is an **inactive** picklist value; the active
  one is singular.
- All 15 attribution fields present as optional, same LEADCF numbers as the demo form.
- Redirect on submit: `https://instasafe.com/thank-you-partner/`
- Form location URL: updated to `https://instasafe.com/partners/` on 26 Aug. Zoho's own UI
  states this field is "tracked internally for Analytics based on URL" — it is metadata only
  and never gates or validates a submission, so the `/partner` → `/partners/` 301 is
  irrelevant to Zoho's handling.
- Duplicates go to the manual-approval queue, same as the demo form.

**Tokens survive form edits.** Saving the form in Zoho makes the *served* embed code carry
freshly generated `xnQsjsdp`/`xmIwtLD` values, but previously issued tokens stay valid —
verified 26 Aug by editing the form and then POSTing with the original tokens: the lead and
its Channel Partners record were still created. The hardcoded tokens in `zoho-lead.ts` are
therefore safe across routine form edits. If a POST ever starts failing silently, re-read the
current tokens from the served form at the form's zcform.com link.

**Workflow "Partner Signup Routing"** — on Lead create, when `Form Type IS Partner`:

1. Field update: `Leads Stage = Try Again (0%)`.
2. Deluge function **`partnersignup_create_org_contact`** ("Partner Signup - Create Partner Org
   and Contact"), passed the Lead Id. Reworked on 26 Aug from a plain Create Record action after
   DJ's call that a partner is an organisation, not a person — and the CRM agrees: Contacts
   already carries a `Channel_Partner` lookup to the Channel Partners module. The function:
   - finds a Channel Partners record whose Name equals the lead's Company, creating it only if
     absent (**company-level dedupe for free** — a second signup from the same company reuses
     the existing org record);
   - finds a Contact by the lead's email, creating one if absent (First/Last/Email/Mobile), and
     sets its `Channel_Partner` lookup to the org — so the person hangs off the partner
     organisation the way the module was designed. An existing Contact just gets the lookup set.
   - The org record itself carries only Name; the person's email lives on the Contact, matching
     how the existing Channel Partners data looks (mostly Name-only).

**Nothing in the site code changes for this.** The POST payload is identical — the function reads
the Lead the form already creates. It is recorded here because the shape of what lands in the CRM
changed, and the next person reading `partner-lead.ts` should know a signup now produces three
records rather than one.

Verified 26 Aug, twice: first signup created lead (stage Try Again 0%, Form Type Partner) + one
Channel Partners org + one Contact linked to it via `Channel_Partner`. A second signup from the
same company with a different email created **no** second org — just a second Contact linked to
the same org. All test records deleted.

The Channel Partners module stays thin: NDA Signed, Segment, Type and Distributor remain manual
on the org record. Junk signups still create a junk lead + org + contact trio to delete during
the same offline triage that already handles junk leads.

An approval-queued duplicate lead only runs the workflow **after** approval, since the workflow
fires on record creation.

## Live in the site

| What | Where |
|---|---|
| Per-form config and the shared POST | [components/izdemo/zoho-lead.ts](../../components/izdemo/zoho-lead.ts) — `ZohoFormConfig`, `submitLead`, `DEMO_FORM`, `PARTNER_FORM` |
| Application → Zoho fields | [components/izpages/partners/partner-lead.ts](../../components/izpages/partners/partner-lead.ts) |
| The form, and the `partner_signup` push | [components/izpages/partners/PartnerForm.tsx](../../components/izpages/partners/PartnerForm.tsx) |
| The page it is a section of | [components/izpages/partners/PartnersPage.tsx](../../components/izpages/partners/PartnersPage.tsx) |
| returnURL target | [app/thank-you-partner/page.tsx](../../app/thank-you-partner/page.tsx) |

`submitDemoLead` is now a thin wrapper over `submitLead(DEMO_FORM, …)`, so nothing that imports it
changed. Verified after the refactor: the demo POST carries its original tokens and returnURL,
carries **no** `LEADCF169` and no `Lead Source`, and still fires `demo_lead_submitted` once.

**Hidden defaults are sent explicitly.** This code posts with `fetch`, never fetching the form HTML
Zoho serves, so the form's hidden inputs are not applied server-side. `Lead Source` and `LEADCF169`
are appended by `PARTNER_FORM.hidden` for exactly that reason.

**`LEADCF169` is not sent on the demo form.** `Form Type` is not part of the demo form's definition
in Zoho, and Zoho silently drops a column a form does not declare — it would look like it was
working while recording nothing. Add "Form Type = Demo" to the demo web form first, then send it.

**Track, region and accounts** have no columns of their own, so they are composed into LEADCF21 as
labelled lines. They are for the human reading the lead; `Form Type = Partner` is what the workflow
routes on. If Zoho ever gains real fields for them, delete `composeNote` and send them directly.

## Analytics

`partner_signup` fires on the dataLayer at the moment the POST succeeds, carrying the same three
attribution parameters as `demo_lead_submitted` and no personal data. It is deliberately a separate
event: a partner application is not a sales conversion, and folding it into `generate_lead` would
inflate the number the funnel and every future Ads conversion are built on.

The trigger and GA4 tag are in
[gtm-instasafe-attribution-import.json](gtm-instasafe-attribution-import.json) — trigger 14, tag 25,
reusing the three existing DLV variables. The repo file is the source of truth: edit it, import with
Merge + Overwrite, then publish.

**Do not mark `partner_signup` as a GA4 Key event.** The three custom dimensions are event-scoped
and already apply to it automatically.

**`thank_you_page` was un-starred as a Key event on 26 Aug** — it can only report zero on the new
site. `generate_lead` gets starred once the deploy sends its first real event (GA4 only lets you
star an event it has received).

Container state as of 26 Aug 2026: **Version 39**, "partner_signup event (repo import v2)" — the
repo file was imported (Merge + Overwrite, diff exactly 0 modified / 2 added / 0 deleted) and
published. The container is now byte-equivalent to the repo file plus the pre-existing tags: 32
tags, 11 triggers, 44 variables. Trigger 14 and tag 25 are live and waiting for the site deploy.
Safe ahead of the deploy, since the new triggers listen for events the current live site never
sends. The Ads conversion tag and the fallback capture tag remain paused.

## Where the form actually lives — resolved

The original spec put it at `/partner/` (singular) and registered that as the form-location URL in
Zoho. It briefly shipped at `/partners/apply/`. It is now a **section of `/partners` itself**,
anchored at `#apply`.

Why it moved twice: `/partners` (plural) is a live, indexed URL, so a near-identical singular path
would be a duplicate competing with it — on a site currently repairing exactly that migration
damage. And a partner convinced by the objection handler is convinced at that moment; spending it
on a page load was the wrong trade, so the form came back onto the page.

Both old paths 301 to `/partners/` in one hop ([lib/redirects.ts](../../lib/redirects.ts)) —
`/partner`, which is what the CRM had on record, and `/partners/apply`, which was never deployed.
The form-location field in Zoho was updated to the plural path on 26 Aug, and Zoho's own UI
confirms the field is metadata tracked for analytics rather than anything that gates a
submission — so neither redirect affects how a POST is handled.

## Spam: the bot wave, the Zoho firewall, and the permanent fix

**What happened.** From ~24 Aug (peaking at 33/day on 28 Aug) a bot network began POSTing junk
straight to Zoho's `WebToLeadForm` endpoint with the forms' public tokens — both the demo and
partner forms were hit. Submitter IPs were Tor exit nodes, names gibberish, companies following one
fingerprint: a single random word + " LLC". The email domains were **real corporate domains**
(harvested), which is why "verify the email domain" alone cannot stop this — and Tor means the
sender is anonymous and not traceable or block-listable by IP. Junk partner signups also spawned
junk Channel Partners orgs and Contacts, and 51 junk leads piled up invisibly in the lead Approval
Process queue.

**Cleanup (done 30 Aug).** All 65 junk leads removed — the 51 stuck in the approval queue were
batch-rejected first — plus the 13 junk Channel Partners orgs and 13 junk Contacts they had
created. Zero legitimate records touched (every deletion was individually verified first).

**Zoho-side firewall (live 30 Aug).** Workflow **"Junk Lead Firewall"** — on every Lead create,
Deluge function `junk_lead_firewall` checks (a) Company against the bot fingerprint
`^[A-Za-z]{3,15} LLC$` and (b) the email domain against a 30-entry disposable/temp-mail blocklist
(mailinator, yopmail, temp-mail.org, …). Matches are **quarantined, not deleted**: Lead Status →
`Junk Lead`, stage → Try Again (0%) — so a false positive costs nothing and junk can be reviewed
in a filtered view before bulk-deleting. `partnersignup_create_org_contact` got the same guard at
the top, so a junk partner signup can never create an org or Contact. Verified 30 Aug with one
junk-pattern POST (quarantined; no org, no contact) and one normal POST (untouched; org + linked
contact created); all test records deleted.

**The site side — items 1-3 shipped 31 Aug 2026; item 4 is still yours.** The firewall catches
the current wave's fingerprint. The durable fix is to stop naked POSTs reaching Zoho at all:

1. **Server proxy for BOTH forms — DONE.** The browser posts JSON to `/api/lead/`
   ([app/api/lead/route.ts](../../app/api/lead/route.ts)), which screens the submission and only
   then forwards to `WebToLeadForm`. The four tokens moved to
   [lib/lead/zoho-forms.ts](../../lib/lead/zoho-forms.ts), which is `server-only` — importing it
   from a client component is now a *build* error, not a leak nobody notices. **Verified: the two
   token strings appear nowhere in the built client bundle.**
   Turnstile is wired but **inert until keys are set** — with no
   `NEXT_PUBLIC_TURNSTILE_SITE_KEY` no widget renders, and with no `TURNSTILE_SECRET_KEY` the
   server skips verification. That is deliberate: the rest of the screening works today and no
   deploy waits on a Cloudflare account. Create the widget, set both keys together, redeploy.
2. **Domain blocklist at the proxy — DONE.** ~120 disposable/temp-mail families in
   [lib/lead/spam.ts](../../lib/lead/spam.ts), matched on the registrable domain so
   `foo.mailinator.com` is caught too. *Deviation from this spec:* it is a static list, not a
   live-fetched maintained one — a maintained list means a third-party network call in the path of
   every lead, which is the one request on this site that must not fail for an outside reason. The
   file names the upstream to diff against. Free-mail rejection is on for **both** forms, not just
   partner: both already refused free-mail in their client-side validation, and this only moves
   that somewhere a bot cannot skip.
3. **Honeypot + minimum-fill-time — DONE.** An off-canvas `website` field (not `display:none`,
   which is the first thing a good bot skips) and a 4s floor / 2h ceiling on fill time, both in
   [components/izdemo/HumanCheck.tsx](../../components/izdemo/HumanCheck.tsx) and re-checked
   server-side. Plus a per-IP rate limit of 5 per 10 minutes.
4. **Rotate the Zoho forms — HALF DONE (31 Aug 2026).** The non-breaking half is complete: two
   replacement forms were cloned in Zoho — **Website Partner Form v2** and **Website Demo Form v2**,
   field-for-field copies (same hidden defaults, redirects, owners, duplicate handling) with fresh
   tokens, both active and verified end-to-end with test POSTs (partner v2 ran the whole
   org+contact pipeline; all test records deleted). The v2 token values are deliberately NOT in
   this repo — DJ has them for the `ZOHO_*` env vars below.
   The breaking half — **deactivating the old forms** — waits until the proxy build is actually
   serving production: as of 31 Aug, `instasafe.com/api/lead/` returns **404**, so the live site
   still posts client-side with the old tokens, and killing them today would kill real leads.
   Deactivation order: deploy the proxy with the four `ZOHO_*` env vars set to the **v2** tokens →
   confirm a real submission lands in Zoho via a v2 form → deactivate "Website Partner Form" and
   "Website Demo Form" (id `1379240000131983001` / `1379240000080652085`) in Setup → Webforms.
   That last click is what finally kills the harvested tokens, git history included.

> **Read this before assuming the spam has stopped.** Items 1-3 do not end the current wave. The
> harvested tokens still work, so a bot that already has them keeps POSTing to Zoho directly and
> never sees the proxy. What shipped stops the *next* harvest and makes the site's own forms
> unusable as an attack path. **Step 4 is what kills the current one**, and the Zoho-side Junk Lead
> Firewall is what holds the line until then.

When you rotate: set the four `ZOHO_*` env vars on the app box (`ZOHO_DEMO_XNQSJSDP`,
`ZOHO_DEMO_XMIWTLD`, `ZOHO_PARTNER_XNQSJSDP`, `ZOHO_PARTNER_XMIWTLD` — values are the **v2** form
tokens, from DJ), and delete the fallback literals in `lib/lead/zoho-forms.ts` in the same commit —
otherwise a missing env var silently falls back to a dead token and every lead fails quietly.

### Why "fails quietly" is literal, and what to do about it

**Zoho's response cannot tell you whether the lead was created.** Measured 31 Aug 2026: POSTing
sixty-four zeroes as both tokens returns

```
HTTP/1.1 302
Location: https://instasafe.com/thank-you-demo/
```

— byte-for-byte what a valid submission returns. No body, no error code, no distinguishing header.
So the proxy can catch a transport failure (4xx/5xx, timeout, DNS) and can **never** catch a dead or
wrong token. Nothing downstream can. There is no cleverer success test to write.

That makes a typo in one of the four variable names a time bomb: the form falls back to the old
pair, works perfectly, and starts losing every lead in silence at the exact moment the old forms are
deactivated — while still showing the visitor a success panel.

**So `GET /api/lead/` now reports the live configuration** instead of answering 405. Run it
immediately after the rotation deploy:

```bash
curl https://instasafe.com/api/lead/
```

```json
{
  "ok": true,
  "forms": [
    { "form": "demo",    "source": "env", "xnQsjsdp": "9834876d", "xmIwtLD": "3e744b9d" },
    { "form": "partner", "source": "env", "xnQsjsdp": "64daa44a", "xmIwtLD": "730f75da" }
  ],
  "turnstile": "verifying"
}
```

Every form must read `"source": "env"`. A `"fallback"` or `"mixed"` means a variable did not arrive,
and **do not deactivate the old forms until it does**. The eight hex characters are the first eight
of the SHA-256 of each token — hash the v2 token you expect and compare, to prove it is the right
pair and not merely *a* pair. No token value is disclosed and the hash is not reversible.

`"turnstile": "verifying"` means the secret is set and challenges are actually being checked;
`"off"` means they are not, however convincing the widget looks on the page.

For reference, the fingerprints of the **old** tokens — if you see either of these after rotation,
the env var did not take:

| Form | `xnQsjsdp` (old) |
|---|---|
| demo | `8127e39a` |
| partner | `437b14be` |

**Cloudflare Turnstile — widget created 31 Aug 2026.** Account debajyoti@instasafe.com, widget
"InstaSafe lead forms", hostname `instasafe.com` (subdomains included), mode **Managed**,
pre-clearance off. Site key (public by design, goes in `NEXT_PUBLIC_TURNSTILE_SITE_KEY`):
`0x4AAAAAAEitoSYFSadw6qXB`. The **secret key** is intentionally not written here — copy it from
dash.cloudflare.com → Turnstile → "InstaSafe lead forms" into `TURNSTILE_SECRET_KEY` on the app
box. Set both keys together and rebuild (the site key is baked in at build time), then run the
empty-token curl from [turnstile-setup.md](turnstile-setup.md) and expect `challenge_failed`.

The site key is also recorded in `.env.example`, since it is public by design and having it in one
place beats retyping it from a dashboard. `GET /api/lead/` reporting `"turnstile": "verifying"` is
the proof the *secret* arrived — the widget rendering proves only that the site key did.

**The CSP had to change for any of this to work.** `challenges.cloudflare.com` is now in both
`script-src` and `frame-src` in [deploy/Caddyfile](../../deploy/Caddyfile). It was in neither, and a
CSP-blocked widget never renders and logs nothing helpful — indistinguishable from a wrong site key.
If the box is running an older Caddyfile, that change has to go up with the deploy.

**The GitHub repo went private on 31 Aug 2026** — verified: anonymous API and
raw.githubusercontent both 404. That closes the harvest route, but the old tokens already taken
from public history stay valid until the old forms are deactivated (step 4 above).

**One structural consequence.** `/api/lead` is a POST route handler, so it cannot exist in a static
export — `npm run build:static` / `build:preview` fail outright on it. `lib/scripts/build-static.mjs`
parks `app/api` outside the tree for the duration of an export and restores it in a `finally`.
Production is unaffected: instasafe.com is a **server** build under pm2, which is the only reason
the proxy can exist at all. If a static host ever becomes the production target, the proxy has to
move to a platform function.

## Verifying

```bash
npm run dev
```

Submit at `/partners/#apply` in a dev build. The browser posts to `/api/lead/`; the **server**
console (not the browser one) prints the full payload it would have forwarded, and nothing is sent.
Check for `Lead Source: Channel Partner`, `LEADCF169: Partner`, `returnURL` ending
`/thank-you-partner/`, the composed LEADCF21, and all 15 attribution fields. Then check
`window.dataLayer` for one `partner_signup`.

To exercise the screening directly, POST to `/api/lead/` — note the trailing slash, the app sets
`trailingSlash: true` and the unslashed path answers 308:

| Case | Expected |
|---|---|
| `website` non-empty (honeypot) | `200 {"ok":true}` — accepted-looking, silently dropped |
| `renderedAt` = now (too fast) | `200 {"ok":true}` |
| email at a disposable domain | `200 {"ok":true}` |
| company matching `^[A-Za-z]{3,15} LLC$` | `200 {"ok":true}` |
| free-mail address | `400 {"error":"free_mail"}` |
| a real-looking lead | `200 {"ok":true,"dev":true}` |
| the 6th POST in 10 minutes | `429 {"error":"rate_limited"}` |
| `GET` | `200` with the token-source report — see above |

A bot is told the same thing a person is, deliberately — a precise rejection is a free oracle for
tuning the next attempt. The exceptions are the two a human can actually hit: a free-mail address
and a form left open for hours, which get a real message. Every rejection is logged server-side
with its code, so the next wave can be read off the log rather than reconstructed from the CRM.

For the production round-trip: deploy, submit a real application, then confirm in Zoho that

- the **Lead** arrived with Form Type=Partner and stage Try Again (0%),
- a **Channel Partners org** record exists for the company,
- a **Contact** exists for the person with its `Channel_Partner` lookup pointing at that org.

Then submit a second application from the same company with a different email and confirm it
produces **no second org** — one more Contact on the same org. Delete all test records afterwards.
