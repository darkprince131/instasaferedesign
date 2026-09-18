# Measurement audit — findings, changes made, and what still needs a deploy

Prepared 16 Sep 2026 against GA4 `G-973B1YXSBD` (property 330360878, stream 4035371860),
GTM `GTM-WTSSPHW`, and Search Console. Companion to `README.md` in this folder, which remains
correct — nothing here contradicts it.

**Read the "Deploy task" section first if you are Claude Code or whoever runs the next deploy.**
Two files are already committed and waiting for a build; they do nothing until then.

---

## 1. Why the numbers looked like a collapse

GA4 shows sessions falling from **573/day** (14 Jul – 16 Aug) to **94/day** (1 – 14 Sep). That is
two unrelated things stacked, and neither is "marketing stopped working".

**The consent break, already documented in `README.md` § Consent regime.** Confirmed still only
partially recovered: 84/day in the week of global-deny (18–24 Aug), 94/day after the regional fix
(1–14 Sep). The fix is live and correct — the deployed head snippet carries `region`, 32 country
codes and `wait_for_update` — but it recovered roughly **12%**, not the whole gap. Nobody checked
after shipping it. Do not treat the 25 Aug fix as having closed the incident.

**The bots, which are the larger half.** Over twelve months Direct was 209,368 sessions (68% of
all traffic) at **5 seconds** average engagement with a 13% "conversion" rate. InstaSafe did not
receive 31,000 demo requests. The giveaway that these were bots and not customers: when volume
collapsed, **engagement time went up** — 11s → 30s overall, and Organic Search 18s → 33s. Real
visitors stayed; the filler left.

Why they left, in order of confidence:

1. **The site is no longer WordPress.** WP attracts a specific enormous class of automation —
   `wp-login`/`xmlrpc` probes, plugin-vulnerability scanners, comment spam, and scrapers that
   enumerate WP's predictable URL shapes (tag pages, category and author archives, paginated
   archives, feeds, `?p=` ids). On WordPress every one of those loads a real page carrying the
   tag. Here they 404, and **a 404 does not load GTM**, so it never becomes a session.
2. **GTM now loads `afterInteractive`, not from the HTML.** Anything that fetches HTML without
   executing JS, or leaves before hydration, is invisible. This also filters some real humans —
   see § 4, it has a cost.
3. **The URL surface shrank by orders of magnitude** across the WordPress → Gatsby → React →
   Next.js migrations.

They have **not** stopped. 1–14 Sep by country: Singapore 279, United States 225, India 171,
China 169 — `ap-southeast-1` and `us-east-1` outranking our actual market. Any report built on
All Users is still mostly a report about data centres.

**The SEO agency is not the explanation.** They stopped ~Oct 2025; the bot pattern runs unbroken
to 16 Aug 2026. Timing rules it out.

---

## 2. Changes made 15–16 Sep 2026

### GA4 — done and live

| Change | Was | Now |
|--------|-----|-----|
| Enhanced measurement → Form interactions | off | **on** (`form_start`, `form_submit`) |
| Stream URL | `http://instasafe.com` | `https://instasafe.com` |
| `debajyoti@instasafe.com` | no access at all | **Administrator** |

Data retention was already 14 months on both event and user data. No change needed.

### GTM — saved but **NOT PUBLISHED**

`Google Ads conversion Tracking` (tag 36) is **paused in the workspace**. One pending change,
by `marketing@instasafe.com`.

That tag is Conversion ID `10935602736`, label `Book-A-Demo`, firing on **All Pages / Page View**.
It is the source of `ads_conversion_Book_appointment_1` and of every inflated conversion number in
GA4 and in Google Ads — 30,996 of them from Direct traffic alone over twelve months. 71 of the 72
key events in the last 28 days came from Direct.

**Someone must click Submit in GTM for this to take effect.** The GTM SPA would not open its
submit dialog under browser automation. Name the version something like
`Pause All-Pages Ads conversion (fake conversions)` so it is one click to roll back.

### Repo — committed, waiting for a build

| File | What it does |
|------|--------------|
| `app/layout.tsx` | `metadata.verification.google` — server-rendered GSC meta tag |
| `public/google7fc3031f2f3de4e3.html` | the same verification by the file method, as a second anchor |

---

## 3. Deploy task

The site now runs on **3.108.204.3** (user `ubuntu`, key `instasafe.com.pem`), not Netlify.
DNS confirms `instasafe.com → 3.108.204.3`; 443 is open, 22 is not reachable from the Cowork
sandbox, which is why this is a handoff and not a completed job.

**Do not change anything else in the same deploy.** The two files above are additive and touch
no rendering path — that is deliberate, so that if the site breaks, the cause is not this change.

After deploying, verify **all four** of these before calling it done:

```bash
# 1. the meta tag is in the SERVED HTML, not just the bundle
curl -s https://instasafe.com/ | grep -o 'google-site-verification[^>]*'

# 2. the verification file is served as a plain file
curl -s https://instasafe.com/google7fc3031f2f3de4e3.html

# 3. the site still renders (not a 5xx, not an empty shell)
curl -s -o /dev/null -w '%{http_code}\n' https://instasafe.com/
curl -s https://instasafe.com/book-a-demo/ | grep -c 'Book a Demo'

# 4. tagging still loads
curl -s https://instasafe.com/ | grep -c 'analytics_storage'
```

Check 1 is the one that matters and the one most likely to fail: if `verification` is dropped by
the build or the meta lands only after hydration, Search Console still cannot see it.

Then, in Search Console as `marketing@instasafe.com`, open the **unverified** `https://instasafe.com/`
property and verify by HTML tag (or HTML file). Token is in `app/layout.tsx`.

**Why this is the only method available.** GTM verification was attempted and failed with
*"We could not find a Google Tag Manager container ID on the home page of your site."* Google's
verifier does not execute JavaScript, and `GatedScripts.tsx` injects `gtm.js` via `next/script`
`afterInteractive`. The Google Analytics method fails for exactly the same reason. A DNS TXT record
would also work and needs no deploy, if registrar access is easier to get than a build.

**Why it matters more than it looks.** The only *verified* Search Console property is
`https://www.instasafe.com/` — the wrong host. It reports 91 clicks in 90 days, every one of them a
brand search (`instasafe`, `instasafe technologies`, `instasafe bangalore`). Apex is what Google
actually indexes. Until apex is verified there is **no bot-free measure of organic performance at
all**, which is also the only way to answer the open question in § 5.

---

## 4. PageSense

The site is already wired for it: `GatedScripts.tsx` has a hard-gated block and `consent-config.ts`
reads `NEXT_PUBLIC_ZOHO_PAGESENSE_ID`. Setting that env var and deploying is the whole install.

**Delete or pause the three legacy PageSense tags in GTM first** — `PageSense_Snippet` (tag 6yr),
`Zoho Page Sense`, `instasafe-ZP-GA`. If you skip this, PageSense loads two to four times and every
heatmap is unusable.

Expect PageSense to report **fewer visits than GA4, permanently**. It is hard-gated to the
`analytics` category while GTM runs under Consent Mode for everyone outside the EEA. That is the
intended behaviour under DPDP, not a discrepancy to reconcile. Say so before anyone spends an
afternoon on it.

If a deploy is not available, PageSense can instead be added as a GTM Custom HTML tag with
*Additional consent required: `analytics_storage`*. Same privacy behaviour, no deploy. Move it back
to the env var when convenient, and pause the GTM copy in the same change so it never double-loads.

---

## 5. Open items for a human

**The question this audit could not answer.** Organic Search went 221 → 38 sessions/day. Some of
that was bots, because organic engagement time *rose* over the same break. But the relaunch also
changed URLs and a new site takes time to re-index, so some of it is likely a genuine loss needing
SEO work rather than analytics work. Comparing verified apex Search Console clicks against GA4
organic sessions for the same days settles it in about five minutes. Nothing else can.

**Access that should be reviewed.** GA4 property access currently lists 23 entries:

- **Three Google Ads accounts are linked** — `158-500-3872`, `865-402-0792`, `970-974-1033` — each
  with Editor and Marketer roles. This is worth reconciling against the belief that InstaSafe has
  no Google Ads account. `AW-10935602736` is live on the site today.
- **Two external personal Gmail accounts hold Viewer access** — `ruglasfour@gmail.com`
  ("Ruglas Digital Marketing") and `s.hemant11@gmail.com`. If these are the agency that stopped
  ~a year ago, they have had read access to all site analytics since.

Neither was changed. Removing a user is not one-click reversible like a GTM version, and it is a
contract decision rather than a technical one.

**Container cleanup, not yet done.** 33 tags, 484 KB live payload, GTM self-reports
*"Container quality: Urgent"*. Still shipping `UA-123484582-2` (Universal Analytics, dead since
July 2023) via `GA PageSense` and `generic clicks`; three Conversion Linkers where one is needed;
three LinkedIn Insight tags firing together; two LeadSquared tags; and the Zoho/PageSense overlap
above. Pausing is preferred to deleting — paused tags are excluded from the published payload, so
it shrinks the container *and* stays reversible.

**Key events.** GA4 will not let `generate_lead` or `partner_signup` be marked as key events until
each has fired at least once. The site pushes both correctly and the container tags are live and
published — verified by fetching the live `gtm.js` payload and searching the production bundle — so
the only thing missing is a real submission. Submit one test demo form from an obviously internal
address, then star the event in **Admin → Events → Recent events**.
