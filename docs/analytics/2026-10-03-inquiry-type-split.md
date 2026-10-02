# Inquiry-type split on the demo and contact forms — 3 Oct 2026

## Why

Employees of existing customers were landing on `/book-a-demo` and `/contact-us`
(usually after searching "InstaSafe login") and submitting the form for password
or access help. Every one became a Zoho CRM lead and a wasted sales call, and the
person still was not helped: their ZTNA credentials are issued by their own IT
helpdesk, not by InstaSafe.

## What changed on the site

`components/izdemo/IzBookDemo.tsx` (both variants) now opens with a required
choice, nothing preselected:

| Option | Value (`inquiry_type`) | What happens |
|---|---|---|
| New to InstaSafe | `new_visitor` | The form, unchanged. Submits to `/api/lead` → Zoho CRM as before. |
| Already a user | `existing_customer` | Fields replaced by the IT-helpdesk notice and a "Raise a ticket" mailto to support@instasafe.com (subject + ticket template prefilled), the support portal link, and a sales@ line for customer admins who want to expand. **No submit, no `/api/lead` call — never reaches the CRM.** |

Submitting with no choice shows "Pick one so we can send you to the right team."

The choice sits outside the `<form>`, so PageSense Form Analytics does not count a
support seeker as a form starter, and the `form_start_demo` click trigger (keyed
on the field ids) does not fire for them either.

## dataLayer events

| Event | Parameters | When |
|---|---|---|
| `inquiry_type_selected` | `inquiry_type`, `lead_form_name` | Each time the choice changes |
| `support_ticket_click` | `support_channel` (`email` / `portal` / `sales_expansion`), `lead_form_name` | Click on any route out of the existing-user panel |

`demo_lead_submitted` / `generate_lead` / `contact_request` are untouched.

## GTM — container version 47, published 3 Oct

Six additions, nothing modified:

- Variables `DLV - inquiry_type`, `DLV - support_channel`
- Triggers `Custom Event - inquiry_type_selected`, `Custom Event - support_ticket_click`
- Tags `GA4 Event - inquiry_type_selected`, `GA4 Event - support_ticket_click`
  (copies of `demo_sim_start`: same measurement ID, same page-dimensions event
  settings variable, once per event)

Verified in the live `gtm.js` payload, not the UI. Rollback: republish the version before 47.

## GA4

Custom dimensions registered (event scope): **Inquiry Type** (`inquiry_type`) and
**Support Channel** (`support_channel`). Property now at 30.

Useful report: `inquiry_type_selected` by Inquiry Type and Lead Form Name — the
existing_customer share is the volume that used to land in the CRM as junk.

## Not done: Zoho Desk Web-to-Ticket

The ask included routing existing users to Zoho Desk via Web-to-Ticket. That needs
a Desk web form (Setup → Channels → Web Forms) and its tokens, which do not exist
yet. Today the route is the mailto to support@instasafe.com, which becomes a Desk
ticket only if that mailbox is connected to Desk's email channel (unverified). If an in-page ticket form is wanted later: create the
Desk form, add a `desk` target to `app/api/lead/route.ts` with the tokens kept
server-side (same pattern as `lib/lead/zoho-forms.ts`), and swap the mailto CTA
for a short form in the existing-user panel.
