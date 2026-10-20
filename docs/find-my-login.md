# Find My Login

Built 2026-10-16. Implements v1 of PRD-GTM-WEB-001 ("Find My Login — Unified
Login Finder for InstaSafe Portals"), scoped down to what the website can
own without product engineering.

## The problem it solves

End users of our customers — employees of banks, utilities and government
bodies — cannot sign in, search "InstaSafe login", land on instasafe.com,
and find exactly one door: the demo form. So they book a demo. That
submission reaches the sales CRM, costs an SDR a call, and never helps the
person, because their credentials are issued by their own IT helpdesk and
their login page is on their own company's domain.

The site now answers the question instead, at the domain level.

## What exists

| Piece | Path |
| --- | --- |
| The page | `app/login/page.tsx` → `/login` |
| The page body | `components/izlogin/IzFindLogin.tsx` |
| The widget (both placements) | `components/izlogin/IzLoginFinder.tsx` |
| Styles | `components/izlogin/findlogin.css` (imported by the widget, not the route) |
| Public constants, helpers, UTM | `lib/find-login/portals.ts` |
| **The tenant table** | `lib/find-login/tenants.ts` (`server-only`) |
| The lookup | `app/api/find-login/route.ts` |
| Rate limits, probe lockout, origin gate | `lib/find-login/abuse.ts` (`server-only`) |

Three entry points, in order of how many people they catch:

1. **`/book-a-demo` → "Already a user"** — the mandatory inquiry-type radio
   that shipped on 2026-10-03 (see `2026-10-03-inquiry-type-split.md`) now
   opens the finder in place instead of only showing helpdesk text. This is
   where the false leads were being filed, so this is where the answer is.
2. **One line above that radio** — "Trying to sign in to your company's
   InstaSafe? Find your login page." Small type: a buyer skips it for free.
3. **The nav "Log in" dropdown** — a third row under the two portal cards,
   "Not sure which one your company uses?", because an end user has never
   been told whether their company bought ZTA or i365.

Plus `/login` itself, which is what search and a typed URL reach.

## The flow

```
work email → domain extracted IN THE BROWSER → POST /api/find-login/
  match          product name + "Go to your login page" + the URL in full
  multi          one card per deployment, user picks
  known_no_url   "your organisation runs X on its own address, ask IT"
  no_match       "your access is managed by your own IT team", then support
  personal email never looked up at all; "use your work email"
  rate_limited   "wait a minute"
```

Every outcome ends in the same rail: **your IT helpdesk first**, then
`support@instasafe.com` and the support portal. That order is the point.
The helpdesk can reset a password and unlock an account; we cannot.

**No product chooser.** Until 2026-10-20 the no-match screen offered four
cards (ZTA / ZTNA / i365 / myInstaSafe) with a "choose this if..." line
each, and the form carried an "I know which product we use" toggle. Both
were removed: they asked the visitor the one question they provably
cannot answer, and a wrong pick sends them to a portal that will not
accept them, which is worse than sending them nowhere. The no-match
screen now carries a single weighted statement — *your access is managed
by your own IT team* — and then the support rail. `chooser_click` is
therefore a dead event; do not build a GTM tag for it. The multi-match
screen still shows cards, because there every option belongs to the
visitor's own organisation.

## Security posture

Reviewed 2026-10-20 before first deploy. The tenant table is the one piece
of this that is not already public, so the whole design is about keeping
bulk access to it expensive.

### The data boundary — verified, not assumed

- `lib/find-login/tenants.ts` starts with `import "server-only"`.
  Importing it from a client component is a build error.
- Exactly one file imports it: `app/api/find-login/route.ts`, a server
  route handler. Checked by grep across `app/`, `components/` and `lib/`.
- A production build was grepped for every tenant hostname and domain in
  the table. **Zero hits in `.next/static`** (the client bundle). The one
  apparent match, `logix.in`, is the Logix InfoSecurity partner logo that
  has always been on the site, not a tenant row.
- `productionBrowserSourceMaps` is not enabled, so no server source map
  ships either. `.next/server/**` is never served to browsers.

### What the response gives away, on purpose

The product name and the login URL, for one domain at a time. **Never the
company name.** A tenant's own hostname is its own public DNS; the
customer list is not. `silent: true` on a tenant makes it answer exactly
like an unknown domain — built, set on nobody, ready for the first BFSI or
government customer who objects.

The **full email address never leaves the page**: the browser drops the
local part and the route refuses any payload containing `@`. So "the full
email ID does not appear in any log" is a property of the wire format, not
of a log filter someone has to maintain. Nothing logs the domain either.

### Anti-enumeration (`lib/find-login/abuse.ts`)

Four controls, weakest first. Each one was exercised against the running
app, not just written.

1. **Origin gate.** `Sec-Fetch-Site` must be `same-origin`; browsers set
   it and page JavaScript cannot forge it. If it is absent, `Origin` then
   `Referer` must match our host. Everything else gets `403 forbidden`
   before any domain is read, so the refusal leaks nothing.
   *Verified:* plain `curl` → 403. Forged `cross-site` + evil `Origin` →
   403. The real page → answered.
2. **Tiered rate limits**, per IP: 5/minute, 20/hour, 40/day. A genuine
   visitor needs one, two if they mistype.
3. **The probe lockout — the control that actually bites.** A real
   visitor matches or stops; a scanner produces a run of misses. After
   **4 consecutive unmatched domains** the IP is quarantined for 6 hours
   and every later answer is `no_match`, byte-identical and HTTP 200. The
   scanner can no longer tell a customer from noise, which was the whole
   value of the exercise. The cost to an honest visitor who missed four
   times is nil: "ask your IT helpdesk" is already their right answer.
   The streak must stay **below** the per-minute budget, or the rate
   limiter trips first and this never fires inside a burst.
   *Verified:* four misses, then `licindia.com` and `cdslindia.com` both
   came back `{"kind":"no_match"}` with status 200.
4. **Global hourly breaker**, 600 lookups across all IPs, for the same
   attack spread over a botnet where per-IP counters never trip.

Methods other than POST answer `405`, so a lookup can never be reached by
a crawler, a link preview or a URL with a query string.

### One finding from the review: X-Forwarded-For

Caddy's `reverse_proxy` **appends** to `X-Forwarded-For` and
`deploy/Caddyfile` sets no `trusted_proxies`. A caller who sends
`X-Forwarded-For: 1.2.3.4` therefore reaches the app as
`1.2.3.4, <their real IP>` — so **the first entry is attacker-controlled**,
and a limiter keyed on it hands a scanner a fresh budget per request.
This route reads the **last** entry, which is the one Caddy itself wrote.
*Verified:* prepending a fake hop did not reset the bucket.

> **Fixed in `app/api/lead/route.ts` on 20 Oct 2026.** It read the first
> entry, so the lead form's spam rate limit could be bypassed with one
> header; its `clientIp()` now reads the last entry, the same way this
> route does. *Verified:* six POSTs from one real IP with a different
> forged hop prepended each time still tripped the 429 on the sixth, and
> a different real IP kept its own budget.
>
> **The edge-side fix is in the repo but NOT on the box.** All three
> `reverse_proxy 127.0.0.1:3000` blocks in `deploy/Caddyfile` now carry
> `header_up X-Forwarded-For {remote_host}`, so the header will hold
> only Caddy's own reading of the peer and the first entry becomes
> trustworthy too. That file is applied by hand: until someone copies it
> up and reloads Caddy, the live edge still appends, and the app-side
> fix above is what is actually protecting both routes.
>
> The two are deliberate duplicates — either closes the hole alone, so a
> mistake in one place is not a vulnerability. The exception is a CDN in
> front of Caddy: then `{remote_host}` is the CDN edge, every visitor
> shares one bucket, and `trusted_proxies` is the right answer instead.

### What none of this fixes

It matches a *domain*, not a *person*. Anyone who knows a customer's email
domain can ask one question and learn that the customer runs InstaSafe and
at which hostname. The controls above make *bulk collection* expensive;
the single targeted question is answered by design. Closing it needs
per-user data from every tenant (does not exist, needs product
engineering) or mailing the link to the address instead of showing it,
which proves control of the address first. Both are Phase 2. This was
raised and accepted before launch as the cost of shipping something while
user-level mapping does not exist.

**Turnstile is the next lever and is not pulled.** The lead form's
`useHumanCheck` is ready, but no `TURNSTILE_SECRET_KEY` /
`NEXT_PUBLIC_TURNSTILE_SITE_KEY` is configured, so adding it today would
be a no-op gate. Set the keys and it can be required on every lookup,
which raises the cost of control 1 being forged.

### If this is ever scaled

Every counter in `abuse.ts` lives in one process and resets on deploy,
which matches one pm2 process behind Caddy. Run a cluster and each budget
multiplies by the worker count; put a CDN in front of Caddy and the last
`X-Forwarded-For` entry becomes Caddy's own address, so every visitor
shares one bucket and the budgets collapse. Either change needs a shared
store and a `trusted_proxies` setting.

## Measurement

GA4 events, through `lib/analytics.ts` (`track`). Every one carries
`login_variant` (`page` or `inline`).

| Event | When |
| --- | --- |
| `find_login_submit` | the email is submitted and is a valid address |
| `result_match` | a tenant with a URL |
| `result_multi` | a domain mapped to more than one deployment |
| `result_known_no_url` | a customer we hold no URL for |
| `result_no_match` | unmapped (also `login_outcome: lookup_failed` if the API is down) |
| `result_personal_email` | free-mail address, no lookup made |
| `result_rate_limited` | the limiter tripped |
| `it_helpdesk_shown` | any outcome other than a clean match |
| `redirect_click` | the visitor clicked through to a login page |
| `support_ticket_click` | `support_channel: email \| portal`, `support_source: find_my_login \| demo_form` |

`result_no_match` is the only event carrying `email_domain`, deliberately:
an unmatched domain *is* the finding, and it gives CS the mapping-gap
report of PRD FR-13 without building a daily job. Company data, never an
address.

Outbound support-portal links carry
`?utm_source=instasafe_website&utm_medium=find_my_login&utm_campaign=login_help&utm_content=<outcome>`,
so the flow is countable on the Desk side too. A `mailto:` cannot carry
UTM, so the trail is in the subject instead: "Login help via Find My Login
(outcome)" — filterable in Zoho Desk.

**GTM / GA4 to-do:** none of these events exist in the container yet. They
need tags, and this page's traffic should be excluded from the lead funnel
so a login-seeker is not counted as a lost conversion.

## Maintaining the mapping

Data owner: Customer Success / Sales Ops.

To add a customer, add a record to `TENANTS` in `lib/find-login/tenants.ts`:

```ts
{
  company: "Acme Bank",          // internal label, never sent to the browser
  domains: ["acmebank.co.in"],   // every work-email domain they use
  product: "ztna",               // zta | ztna | i365 | isa | my
  loginUrl: "https://access.acmebank.co.in/",  // omit if we hold none
  status: "active",              // churned → "disabled", never delete
}
```

Sub-domains resolve to the parent automatically
(`mail.acmebank.co.in` → `acmebank.co.in`), so only the registrable
domain needs listing.

### Open items for CS

- **Odisha Secretariat** is mapped on `printlinkindia.com` and **Jana Bank**
  on `logix.in`, both taken as given from the source sheet. If their staff
  actually sign in with `@odisha.gov.in` or a bank domain, those domains
  need adding or those users hit the no-match screen.
- **NHPC** has no login URL in the sheet. It answers `known_no_url` until
  one is supplied.
- Per-tenant helpdesk contacts (PRD FR-11) are not built. Everything routes
  to `support@instasafe.com` for now. The field goes on `Tenant` when the
  list of accounts with their own helpdesk arrives.
- New-customer onboarding and churn SOPs need a "update login-finder
  mapping" step, or this table goes stale.

## Not built (Phase 2)

- User-level lookup against each product's user directory.
- Emailing the login link instead of displaying it (the real fix for the
  disclosure limit above).
- The authenticated admin screen (FR-09). Today the table is a code change
  and a deploy, which is fine for 13 tenants and will not be for 130.
- Turnstile on the finder. The lead form's `useHumanCheck` is available,
  but `TURNSTILE_SECRET_KEY` is unset in production, so adding it today
  would be a no-op gate. Worth doing when the key is configured.
