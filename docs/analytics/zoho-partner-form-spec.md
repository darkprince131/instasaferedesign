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
- Duplicates go to the manual-approval queue, same as the demo form.

**Workflow "Partner Signup Routing"** — on Lead create, when `Form Type IS Partner`:

1. Field update: `Leads Stage = Try Again (0%)`.
2. Create Record → Channel Partners, with `Channel Partner Name` from the lead's Company and
   `Email` from the lead's Email.

Verified twice in the CRM on 25 Aug: lead created with Form Type=Partner and Lead Source=Channel
Partner, all 15 attribution fields populated, First Touch Date parsed correctly in IST, stage set
instantly, Channel Partners record created and correctly mapped. All test records deleted.

### Two things to know about the Channel Partners module

- **It is thin.** Name and Email are the only fields the workflow can map. NDA Signed, Segment,
  Type and Distributor stay manual on the record that now appears automatically.
- **It has no duplicate check on Name.** A repeat signup from the same company creates a second
  record, and junk signups create records too — so offline triage now includes deleting the
  occasional junk partner record alongside the junk lead.

An approval-queued duplicate lead only creates its Channel Partners record **after** approval, since
the workflow runs on record creation.

## Live in the site

| What | Where |
|---|---|
| Per-form config and the shared POST | [components/izdemo/zoho-lead.ts](../../components/izdemo/zoho-lead.ts) — `ZohoFormConfig`, `submitLead`, `DEMO_FORM`, `PARTNER_FORM` |
| Application → Zoho fields | [components/izpages/partners/partner-lead.ts](../../components/izpages/partners/partner-lead.ts) |
| The form, and the `partner_signup` push | [components/izpages/partners/PartnersApply.tsx](../../components/izpages/partners/PartnersApply.tsx) |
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

Container state as of 25 Aug 2026: published as Version 38, "Attribution + demo funnel (repo import
v1)" — 31 tags, 10 triggers, 44 variables. Safe to be live ahead of the site deploy, since the new
triggers listen for events the current live site never sends. The Ads conversion tag and the
fallback capture tag are paused.

## Where this differs from the original spec

The spec put the form at **`/partner/`** (singular) and registered that as the form-location URL in
Zoho. The form shipped at **`/partners/apply/`** instead, because `/partners` (plural) is a live,
indexed URL and a near-identical singular path would be a duplicate competing with it in the index —
on a site currently repairing exactly that kind of migration damage.

`/partner` **301s to `/partners/apply/`** in one hop ([lib/redirects.ts](../../lib/redirects.ts)),
so the URL recorded in Zoho resolves and anyone following it out of the CRM lands on the
application. Worth updating the form-location field in Zoho to the plural path when convenient.

The form-location URL is metadata; it does not gate submission, which is why the POST works from
`/partners/apply/` today.

## Verifying

```bash
npm run dev
```

Submit at `/partners/apply/` in a dev build: the POST is skipped and the console prints the full
payload. Check for `Lead Source: Channel Partner`, `LEADCF169: Partner`, the partner form's tokens,
`returnURL` ending `/thank-you-partner/`, the composed LEADCF21, and all 15 attribution fields. Then
check `window.dataLayer` for one `partner_signup`.

For the production round-trip: deploy, submit a real application, then confirm in Zoho that the lead
arrived with Form Type=Partner and stage Try Again (0%), and that a Channel Partners record was
created. Delete both test records afterwards.
