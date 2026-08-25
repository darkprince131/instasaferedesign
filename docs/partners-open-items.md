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
| Application form | [components/izpages/partners/PartnersApply.tsx](../components/izpages/partners/PartnersApply.tsx) |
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
| 4 ⚑ | Distributor wall: Ingram Micro, ZNet, iValue, Intelidata, Syscom, Celestix, Frux, CodeGreen, Hitachi Systems | Only **ZNet, Syscom, iValue** — the three with a press release in our own newsroom. Six are held back. | Marketing: confirm currency **and written logo permission** for the other six, then add to `ECOSYSTEM.distribution`. Ingram Micro in particular is a strong name to be missing. |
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
4. **Separate `/partners/apply` route** — **done.** The main page carries no form fold; the CTA
   goes to its own page. Free-mail addresses are rejected there on the same grounds as the demo
   form.
5. **Partner portal URL** — no URL exists, so the "Partner portal login" secondary CTA in the hero
   **was not built**. The brief said the button comes off without a real destination; it is off.
   The hero's second action is "See the demo you would run" instead. Add the portal button back
   when there is somewhere for it to go.

## The application goes to Zoho as a Lead

There is one Zoho web form wired to this site and it creates Leads. A partner application is a
different object and deserves its own form. Until it exists, the application composes track, region
and existing accounts into `LEADCF21` — the demo form's free-text field — prefixed
`PARTNER APPLICATION` so nobody in the CRM mistakes it for an inbound demo request. It also carries
the same fifteen attribution fields as the demo form, so the channel team can see which campaign
brought the partner in.

**The proper fix** is a dedicated Zoho web form with real fields for track, region and accounts,
and a Lead Source of Partner rather than Website. Ten minutes in Zoho, then delete the composition
in `partner-lead.ts` and post the fields directly.

## Verifying

```bash
npm run dev
```

`/partners` — the Objection Handler is the page's one signature interaction: click a chip, or use
arrow keys / Home / End with the tablist focused. Below 720px the chips disappear and all five
answers show at once, which is the mobile design rather than a fallback. `/partners/apply` — submit
in a dev build and the console prints the full Zoho payload instead of sending it.
