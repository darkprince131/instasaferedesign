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

## Verifying

```bash
npm run dev
```

Submit at `/partners/#apply` in a dev build: the POST is skipped and the console prints the full
payload. Check for `Lead Source: Channel Partner`, `LEADCF169: Partner`, the partner form's tokens,
`returnURL` ending `/thank-you-partner/`, the composed LEADCF21, and all 15 attribution fields. Then
check `window.dataLayer` for one `partner_signup`.

For the production round-trip: deploy, submit a real application, then confirm in Zoho that

- the **Lead** arrived with Form Type=Partner and stage Try Again (0%),
- a **Channel Partners org** record exists for the company,
- a **Contact** exists for the person with its `Channel_Partner` lookup pointing at that org.

Then submit a second application from the same company with a different email and confirm it
produces **no second org** — one more Contact on the same org. Delete all test records afterwards.
