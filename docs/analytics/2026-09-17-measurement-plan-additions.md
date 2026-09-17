# Measurement Plan — corrections and additions

Companion to **InstaSafe Measurement Plan** (2026-09-17). Read that first; this does not replace it.

Prepared 17 Sep 2026 against the live site, the repo and the production server. Everything below was verified by loading the live site or reading the code, not inferred.

**The plan's shape is right and should not be relitigated:** three tiers, a short key-event list, downloads as intent rather than conversion, the open funnel, the backwards path exploration, no predictive audiences, the product tenant kept out of this property, and LinkedIn over Google Display for retargeting.

What follows is what changes now that the site and product are known.

---

## 1. Five things in the plan that are out of date or wrong

### 1.1 The apex Search Console verification is deployed

The plan closes by calling this "still undeployed, three days now". It went live on 17 Sep. Both methods are serving:

```
curl -s https://instasafe.com/ | grep -o '<meta name="google-site-verification"[^>]*>'
curl -s https://instasafe.com/google7fc3031f2f3de4e3.html
```

Remove it from the build list. The remaining action is a human clicking **Verify** in Search Console on the `https://instasafe.com/` property.

### 1.2 All GA4 data before 17 Sep 2026 is undercounted

This is new information the plan did not have.

The site's Content-Security-Policy allowed `https://*.analytics.google.com` in `connect-src`. A `*.` wildcard does not match the bare host, and GA4 sends to `analytics.google.com/g/collect` and `www.google.com/g/collect`. **Every GA4 hit was built by the tag and then refused by the browser, from 17 Aug to 17 Sep.** Google Ads and PageSense were blocked the same way.

Fixed 17 Sep. Verified: `page_view`, `scroll` and `generate_lead` now reach GA4 with consent granted, and PageSense click data reaches `pagesense-collect.zoho.com`.

Consequences for this plan:

- **17 Sep is the baseline.** Comparisons across that date are meaningless.
- Volume will rise sharply. That is recovered measurement, not growth. Say so in the first report that shows it.
- Every "you don't have the volume yet" judgement (cohorts, predictive, attribution modelling) should be re-checked around **8 Oct**, after three clean weeks.
- The trap to remember: **GTM Preview showed the tag firing correctly the whole time.** The tag fires, builds the hit, and the browser refuses to send it. Verify hits in the browser console or the network log, never by watching the tag fire.

### 1.3 `contact_request` does not need building — it needs separating

The plan says the Contact Us form has no dataLayer push and "this was missed". Incorrect, and the reality is worse.

`/contact-us` renders the same component as `/book-a-demo` in a `contact` variant (`app/contact-us/page.tsx` → `IzBookDemo variant="contact"`). It already pushes `demo_lead_submitted`, carrying `lead_form_name: "contact"`. GTM fires `generate_lead` on that event with no condition on the variant.

**Contact submissions are already counted as `generate_lead` today.** That is exactly the inflation the plan warns against, inside the one number Sales is judged on.

Fix, GTM only, no deploy:
- Add a trigger condition so the `generate_lead` tag fires only when `lead_form_name` equals `book_a_demo`.
- Add a second GA4 event tag firing `contact_request` when `lead_form_name` equals `contact`.

This should sit near the top of the build order. It is small, and it corrects a live number.

### 1.4 `pricing_view` cannot be built

There are no pricing or comparison pages. They were retired and their URLs redirected. Replace the event with a **high-intent page group** (see 3.1); the question the plan wanted to answer is better served that way.

### 1.5 `video_start` is not firing

The plan lists it as already working through Enhanced Measurement. It is not. Videos embed through `youtube-nocookie.com/embed/...` without `enablejsapi=1`, and GA4 cannot observe those players. Enabling it is a small code change and belongs in the deploy list.

### 1.6 Minor: the CTA class mapping is incomplete and partly ambiguous

The homepage carries classes the plan's table does not list, including `qa-demo`, `izhw-primary` and a bare `iz-btn iz-btn-pri`. The same generic button class appears in the nav, the hero and the mobile menu, so a class lookup will mislabel them.

Use the lookup as a stopgap, then add an explicit `data-cta="<location>"` attribute to each CTA at the next deploy and key the GTM variable on that. Durable, unambiguous, and it survives a design-system refactor.

---

## 2. The largest gap: the blog is invisible to attribution

The plan says not to measure "anything on the blog beyond entry and exit". Reasonable for engagement, but it leaves the most valuable thing on the site broken.

### What is actually true

The blog is 330 posts on a **separate Ghost server**, proxied at `instasafe.com/blog`. Verified on a live post:

| Present on a blog post? | |
|---|---|
| GTM container `GTM-WTSSPHW` | **Yes**, hardcoded in the Ghost theme |
| Consent Mode default snippet | **No** |
| Attribution script (`is_attr_*` cookies) | **No** |

### Why that breaks attribution

The attribution script records first touch — the campaign and referrer someone originally arrived from — and stores it for up to two years. It runs **only on the main site**.

The most common real journey:

1. Someone finds a blog post via Google or LinkedIn, with UTM tags on the link.
2. They read it. Nothing records the source, because the script is not there.
3. Later they click through to the main site. The attribution script runs for the first time, sees the referrer is `instasafe.com` (internal, correctly ignored) and finds no UTM parameters in the URL.
4. **First touch is recorded as empty. The lead lands in Zoho as Direct.**

Consequences:

- The blog, the highest-traffic area on the site, **can never be credited with a lead**.
- "Which page convinced them" is unanswerable for the largest entry point.
- It is a strong candidate for why **Direct is 51.9%** of sessions.

### The fix, and its scope

Add two things to the Ghost blog: the Consent Mode default snippet and the attribution script, both from `components/consent/` in this repo.

**Decision taken 17 Sep: the blog stays on Ghost permanently. What changes is the server** — Ghost moves off the legacy box at `172.31.28.21` and onto the main app server. It stays Ghost, and it stays served at `instasafe.com/blog`.

That makes this fix **permanent, not interim**. It is not throwaway work, and it should be done properly rather than patched:

- Put both scripts in Ghost's **Code injection → Site header**, or in the theme's `default.hbs`. Code injection is stored in Ghost's own database, so it **travels with the blog when the server moves** and survives theme updates. Prefer it.
- The blog is already same-origin (`instasafe.com/blog`), before and after the server move, so cross-domain linker configuration is not needed and should not be added.
- The server move does not fix this on its own. Moving Ghost onto the main box changes nothing about what loads in the visitor's browser. **Do not wait for the migration to do this.**

The only thing the server move changes for measurement is reliability: one less box that can fail, and Caddy proxying to localhost instead of a private IP with no DNS name.

### Keep the two scripts in step

Because the blog now keeps its own copy of these scripts permanently, they can drift from the main site's. Two rules:

- The cookie names are an interface. `is_attr_first`, `is_attr_last`, `is_attr_gclid` and `is_attr_pages`, and the short keys inside them, are read by the main site and by GTM. If they are renamed in one place they must be renamed in both, or attribution silently blanks.
- The consent region list (EEA, UK, Switzerland) exists once in `components/consent/consent-config.ts`. When it changes, the blog's copy must change too.

Worth a line in the deploy runbook so this is not discovered a year from now.

### A second, separate issue for whoever owns DPDP

The blog has GTM but **no Consent Mode defaults**, so EEA visitors reading a post do not get the denied-by-default treatment the main site gives them. That is a compliance gap, not a measurement one, and it is worth raising on its own.

---

## 3. What to add, given what the site actually is

### 3.1 Page grouping — without this, "which page convinces" is unreadable

The sitemap is 93 pages:

| Section | Pages |
|---|---|
| `/solutions` | 33 |
| `/industries` | 16 |
| `/case-studies` | 8 |
| `/zero-trust-features` | 5 |
| `/platform` | 3 |
| Explainers (`/what-is-zero-trust`, `/glossary`, `/craft-a-zero-trust-strategy`, `/vpn-alternative`, `/secure-enterprise-browser`, …) | ~20 |
| Company, legal, resources | rest |

A per-URL report is 93 rows of noise. Add two event-scoped dimensions to every page:

- **`page_type`** — `solution`, `industry`, `feature`, `case_study`, `explainer`, `resource`, `company`, `legal`
- **`page_topic`** — `ztna`, `mfa`, `vpn_replacement`, `secure_browser`, `device_posture`, `privileged_access`, `compliance`

Then the budget question becomes answerable: do industry pages or solution pages produce more demos, and which topic does the market actually shop on.

Interim via a GTM lookup on URL path; durable via a `data-page-type` / `data-page-topic` attribute rendered by the page templates. Given the page data is already structured in the repo, go durable at the first deploy.

### 3.2 The interactive product demos — the strongest intent signal, currently unmeasured

The site has genuine hands-on product experiences that no competitor site has:

| Experience | Where |
|---|---|
| Secure Enterprise Browser simulator | `/secure-enterprise-browser` |
| Windows login MFA simulator | `/multifactor-authentication/windows-login` |
| Stolen-laptop / always-on demo | always-on pages |
| Zero Trust access flow | homepage |
| Exploded laptop, device-posture visuals | feature pages |
| Draw-a-zero interaction | `/craft-a-zero-trust-strategy` |

Someone who completes a simulator is far closer to buying than someone who scrolls to 90%. Add two intent events:

- **`demo_sim_start`** — parameters: `sim_name`, `page_location`
- **`demo_sim_complete`** — parameters: `sim_name`, `page_location`

Needs a deploy (the components push to the dataLayer). This is the most differentiated measurement available here and it is worth more than any scroll metric.

### 3.3 Resource topics are already structured data — skip the "cheap" option

The plan offers a GTM lookup of 27 filenames versus a `data-resource-topic` attribute, and recommends starting cheap.

Skip that. The 27 assets and their six topics already live as typed data in `lib/resource-center.ts`:

| Topic | Assets |
|---|---|
| Comparisons | 8 |
| Use Cases | 6 |
| Overview | 5 |
| Whitepapers | 4 |
| Compliance | 2 |
| VPN Alternative | 2 |

Render the topic as an attribute from that data. It cannot go stale, because adding an asset means editing that file.

### 3.4 Close the loop into Zoho — the plan stops one step short

The plan treats Zoho attribution as a separate, better system and leaves it there. Two fields were deployed on 10 Sep specifically to join the two:

- **Web Lead ID** (`LEADCF170`) — a UUID minted at submit, sent to both GA4 (`lead_id`) and Zoho
- **GA Client ID** (`LEADCF171`) — the GA4 visitor id, stored on the lead

These exist so Zoho can report **stage changes back into GA4** via the Measurement Protocol: `qualify_lead` when a lead reaches Qualified, `close_convert_lead` and `purchase` when it closes, carrying the stored UTM fields and deal value.

That turns "this channel produced 20 demos" into "this channel produced 3 deals", which is the ROI question the plan's monetary-value section is reaching for. It also means the **real** deal value can be reported instead of an estimated per-event value.

Recommendation: still assign the estimated value per key event now (the plan's decision 2), because the Zoho loop takes longer to build. Replace the estimate with real revenue once the loop runs.

### 3.5 Exclude careers traffic from the lead funnel

Job applicants use the contact form. Once contact is split out of `generate_lead` (1.3), make sure `/careers` is excluded from the intent funnel, or the conversion rate quietly includes people applying for jobs.

### 3.6 Container cleanup note

`/thank-you-demo` and `/thank-you-partner` still exist as routes and old GTM tags still reference them. Worth checking during the container cleanup so nothing fires on a page that no longer plays a part in the funnel.

---

## 4. Decision taken 17 Sep: the resource PDFs have moved

The plan flags no risk here, but there was one. The 27 PDFs were served from the legacy Ghost box, which **went offline on 9 Sep and took every download with it**. Downloads are a measured intent signal, so an outage there shows up in GA4 as a tracking fault that it is not.

**Done on 17 Sep:** all 27 PDFs and 25 video posters now live in this app (`public/docs/`, `public/resources/thumbs/`), `SELF_HOSTED = true`, and the old human-readable WordPress filenames 301 to the new slugs so anything indexed or externally linked keeps working. The legacy box is no longer in the path for a single download.

Ghost still runs on that box today and is scheduled to move onto the main app server, staying on Ghost throughout. Once it does, the legacy box holds nothing and can be retired.

For measurement this means:

- `file_download` remains same-origin, so Enhanced Measurement keeps firing on every PDF.
- **`file_name` values have changed** from human-readable filenames with spaces to slugs. Any report or lookup keyed on the old names must use the slugs. This is the moment to build the topic mapping (3.3), since the names changed anyway.

---

## 5. Suggested build order

| # | Task | Deploy? | Why here |
|---|---|---|---|
| 1 | Publish the paused All-Pages Ads conversion tag in GTM | No | Fake conversions are flowing again now the CSP block is gone |
| 2 | Split `contact_request` out of `generate_lead` on `lead_form_name` | No | Corrects a live, wrong number |
| 3 | Star `generate_lead` and `partner_signup` as key events | No | Both now fire and reach GA4 |
| 4 | `page_type` / `page_topic` and `data-cta` labels | Small | Everything downstream reads better with these |
| 5 | Blog: consent snippet + attribution script via Ghost code injection | Ghost admin | Biggest attribution gap. Permanent, and independent of the server move — do not wait for it |
| 6 | Simulator events, YouTube `enablejsapi`, resource topic attributes | Yes | One deploy, three wins |
| 7 | Zoho stage changes into GA4 via Measurement Protocol | Zoho side | Turns demos into deals |
| 8 | Explorations and audiences | No | Needs three clean weeks of post-17-Sep data |

Items 1–3 are the same day's work and fix numbers that are currently wrong.

---

## 6. Decisions still open

Carried from the plan, plus what this adds.

**Answered 17 Sep:**
- **Resource PDFs** — moved onto the main domain. Done.
- **Blog** — **stays on Ghost permanently.** Ghost itself moves off the legacy box onto the main app server, still served at `instasafe.com/blog`. The attribution fix is therefore permanent, and is **not** blocked by or dependent on that move.

**Still needed from the business:**

1. **Three key events, not more.** `generate_lead`, `partner_signup`, `contact_request`. *Recommend yes.*
2. **A monetary value per key event.** Needs average deal size and demo-to-close rate, or a relative weight. *Recommend yes,* as an estimate now, replaced by real revenue once 3.4 runs.
3. **Gate 3–5 resources, keep the rest open.** Likely the compliance whitepapers and comparison guides. *Recommend yes; you pick which.*
4. **Who owns the three linked Google Ads accounts** (`158-500-3872`, `865-402-0792`, `970-974-1033`). Unresolved, and it blocks audience activation.
5. **Retargeting runs on LinkedIn, not Google Display.** *Recommend yes.*
6. **No predictive audiences.** *Recommend dropping from scope.*
7. **The product tenant stays out of this GA4 property.** *Recommend yes.*
8. **Open funnel with elapsed time on.** *Recommend yes.*
9. **NEW — who has Ghost admin access, to add the two scripts via code injection?** Blocks the single biggest attribution fix. This needs a Ghost login, not server access, and it is not blocked by the migration.
10. **NEW — when does Ghost move onto the main app server?** An infrastructure and reliability decision, not a measurement one. It removes a single point of failure with no DNS name. Worth scheduling, but nothing in this plan waits for it.

---

## 7. What was verified, and how

So the next person does not have to re-derive it.

| Claim | How it was checked |
|---|---|
| CSP was blocking GA4, Ads and PageSense | Browser console on the live site; the blocked requests are named in the errors |
| GA4 now receives `generate_lead` | Live form submit with the CRM call stubbed; hit inspected with `en=generate_lead` and its parameters |
| Contact fires `generate_lead` | `app/contact-us/page.tsx` and the push in `components/izdemo/IzBookDemo.tsx` |
| Only two dataLayer pushes exist | `grep -rn "dataLayer.push"` across `components/` and `app/` |
| Blog lacks consent and attribution | Fetched a live post and grepped for the consent snippet, `is_attr` and the GTM id |
| No pricing or comparison pages | Route listing plus the live sitemap |
| Videos lack `enablejsapi` | The embed builder in `lib/resource-center.ts` |
| 27 assets across 6 topics | The typed data in `lib/resource-center.ts` |
| 93 pages by section | `https://instasafe.com/sitemap.xml` |
