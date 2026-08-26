# /partners — what shipped, and what is still unconfirmed

The page is built from `partners-page-content.md` (marketing brief, rewrite of the thin scaffold).
The brief carried twelve `==[CONFIRM]==` markers and five open decisions. This file records what
each one says on the live page today, and what to change it to once it is signed off.

**Nothing in this list blocks the page from being useful.** Every gated claim was either rewritten
to something true today or dropped. But four of them are worth closing before the page is promoted
in a campaign — they are marked ⚑.

## Where the copy lives

| What | File |
|---|---|
| Every list on the page | [components/izpages/partners/partners-data.ts](../components/izpages/partners/partners-data.ts) |
| Page structure | [components/izpages/partners/PartnersPage.tsx](../components/izpages/partners/PartnersPage.tsx) |
| Objection Handler (signature interactive) | [components/izpages/partners/PartnerObjections.tsx](../components/izpages/partners/PartnerObjections.tsx) |
| Application form | [components/izpages/partners/PartnerForm.tsx](../components/izpages/partners/PartnerForm.tsx) |
| Hero artifact and gazette rail | [components/izpages/partners/PartnerScenes.tsx](../components/izpages/partners/PartnerScenes.tsx) |
| CRM submit | [components/izpages/partners/partner-lead.ts](../components/izpages/partners/partner-lead.ts) |

## Two site rules overrode the brief

**Vanity numbers, removed.** The brief's hero strip carried "500,000+ endpoints secured" and its
proof rail carried "150+ enterprises including 100+ Fortune 2000". Both are exactly what the
no-vanity-numbers rule bans site-wide (customer counts, device counts, per-user pricing), and the
rest of the site was swept clean of them on 11 Aug 2026. They are replaced with capability facts —
"202 event log types · 7 SIEM formats" — which a partner can repeat without being asked for a
source. If these are wanted back, the rule has to change first, everywhere, not just here.

**Index numbers.** Only "How to join" is numbered, because only it is a sequence. The tracks, the
enablement tiles and the arguments are sets.

## The twelve gated claims

⚑ = close this before the page carries a campaign.

| # | Brief said | Page says now | To close |
|---|---|---|---|
| 1 ⚑ | MSSP multi-tenancy: per-tenant policy and posture separation, per-tenant billing | Kept — "multi-tenant management, with policy and posture separated per tenant". Per-tenant **billing** was dropped. | Product + Engineering. The brief called this "the single highest-value claim on the page and the one a serious MSSP will test first", and it is the load-bearing sentence of an entire track. If it is not true today, the MSSP track needs rewriting, not editing. |
| 2 ⚑ | Reseller margin bands | FAQ answers "bands are set per track and discussed on the qualification call". | Sales + Finance. The brief recommended publishing a band; that remains the better answer and the current wording is the honest placeholder, not the destination. |
| 3 ⚑ | Deal registration protection window | "Protected on your name, written into the partner agreement rather than left to goodwill." No window stated. | Sales leadership. A partner will ask "for how long" in the first call; the page should answer it. |
| 4 | Distributor wall: nine names | **Resolved 26 Aug** — all fourteen from the previous site'''s partner page now render as a logo wall (`PARTNER_LOGOS`), which is the company'''s own prior published claim rather than a fresh assertion. Marks are placeholders until PNGs land. | Marketing: confirm currency and **written logo permission** before a campaign points here, and drop a stale entry rather than carry it. Logos go in `public/logos/partners/` — see the README there. |
| 5 | Referral commission rate and payout trigger | Not stated. Track says "commission on closed business". | Finance. |
| 6 | Certification tracks (sales + technical) | Softened to "one commercial session and one technical session" — matches the join steps, claims no certification program. | Product Marketing: if certifications exist or are planned, restore the stronger wording. |
| 7 | Response SLA, proposed "within 5 business days" | Not stated. | Partner team: commit to a number and put it on the apply page. |
| 8 | India cybersecurity market $6.5B in 2026 → $15B+ by 2031 | Dropped. Card 2 makes the argument qualitatively. | Marketing: a citable primary source, then restore the figures. Per the brief: do not ship a stat we cannot link. |
| 9 | ~18% market CAGR | Dropped. | As above. |
| 10 | NASSCOM talent shortfall "hundreds of thousands"; in-house SOC "well into crores annually" | Shortfall kept unquantified; the crores figure dropped. | Marketing: NASSCOM citation. |
| 11 | DPDP dates and ₹250 crore penalty | **Kept in full** — gazette G.S.R. 846(E), 13 Nov 2025; enforcement 13 Nov 2026; compliance 13 May 2027. These are primary-source facts, not market estimates. | Verify the gazette reference once; it is the page's opening argument. |
| 12 | Objection responses | Shipped as written, with the target pages corrected to routes that exist. | Sales review. These are the partner's actual words in a customer meeting and must match what our SEs say. |

Two objection links changed target because the brief's did not exist as routes: the Zscaler/Netskope
objection points at `/instasafe-zero-trust-vs-zscaler-private-access`, and the VPN objection at
`/zero-trust-vs-vpn`.

## The five open decisions

1. **Tier ladder (Silver/Gold/Platinum)** — shipped **without** tiers, per the brief's own
   recommendation. A fake ladder is worse than none. Add in v2 once a benefit matrix is signed off.
2. **Publish margin** — not published. See #2 above; this is the one decision the brief argued
   hardest for and it is still open.
3. **Partner testimonials** — none shipped, because we have none. The brief recommends two before
   launch. There is no section for them yet; when the quotes exist they slot under S5, and the
   layout has room.
4. **Separate `/partners/apply` route** — **reversed 26 Aug.** It shipped as its own route and is
   now a section of `/partners`, anchored at `#apply`: a partner convinced by the objection
   handler is convinced at that moment, and spending it on a page load was the wrong trade. The
   argument still does not carry a form fold — the form is the last thing on the page rather than
   an interruption in the middle of it. `/partner` and `/partners/apply` both 301 to `/partners/`.
   Free-mail addresses are rejected on the same grounds as the demo form.
5. **Partner portal URL** — no URL exists, so the "Partner portal login" secondary CTA in the hero
   **was not built**. The brief said the button comes off without a real destination; it is off.
   The hero's second action is "See the demo you would run" instead. Add the portal button back
   when there is somewhere for it to go.

## The application goes to Zoho as a Lead — now on its own form

**Superseded 26 Aug 2026.** The first version of this page composed everything into the demo form's
free-text field under a `PARTNER APPLICATION` prefix, because one Zoho web form existed. A real
"Website Partner Form" now exists, with its own tokens, `Lead Source = Channel Partner`,
`Form Type = Partner`, and a workflow that sets the lead's stage and creates a Channel Partners
record on arrival. The prefix is gone — `Form Type` differentiates now, and it does it where
automation can see it.

Track, region and accounts are still composed into LEADCF21, because the Zoho form has no columns
for them. Full record: [docs/analytics/zoho-partner-form-spec.md](analytics/zoho-partner-form-spec.md).

## Verifying

```bash
npm run dev
```

`/partners` — the Objection Handler is the page's one signature interaction: click a chip, or use
arrow keys / Home / End with the tablist focused. Below 720px the chips disappear and all five
answers show at once, which is the mobile design rather than a fallback. The form is the `#apply`
section near the foot of the same page; submit it in a dev build and the console prints the full
Zoho payload instead of sending it.
