# Exposure Check — `/research/exposure-check/`

A free tool that takes a domain and reports every **remote-access surface that
organisation publishes to the public internet**: VPN portals, remote desktop
gateways, webmail, management interfaces.

It is **not** an attack-surface-management product and must never be described as
one. InstaSafe does not sell ASM. The tool does not demo the product — **it demos
the problem the product deletes.** Every piece of copy holds that line.

## The two rules

**Reachability is the finding, never vulnerability.** The tool reports what is
reachable and what it appears to be. It never says a host is vulnerable, never
claims a CVE applies, and never sends anything a vulnerability scanner would
send. The `context` field on a signature is editorial framing about a product
*class* — never a claim about the host being checked.

**Every finding declares what InstaSafe can honestly claim about it.** Four
buckets, and only the first gets the orange treatment:

| Bucket | Shown as | What goes in it |
|---|---|---|
| `REMOVES` | InstaSafe removes this | Employee-only access: SSL-VPN portals, remote desktop/VDI, access gateways, management interfaces. ZTNA deletes the public address entirely. |
| `DEPENDS` | Depends who needs it | On-prem webmail, file transfer. Employees only → we remove it. Customers or partners sign in → it stays, and we say so. |
| `NOT_OURS` | Not ours to fix | Public identity/federation endpoints (AD FS). Must answer publicly to work. Flagged for completeness only. |
| `UNIDENTIFIED` | Unidentified | A credential prompt we could not attribute. Listed for follow-up. **Never counted in the verdict.** |

`UNIDENTIFIED` not counting is what stops the tool shouting "exposed" at
everything. The `NOT_OURS` row is the most persuasive element on the page
precisely because it costs us something — do not let anyone optimise it away.

## Where everything lives

```
lib/exposure-check/signatures.ts    fingerprints, buckets, SaaS exclusions, wordlist
lib/exposure-check/engine.ts        discovery, exclusion, probe, fingerprint, classify
lib/exposure-check/abuse.ts         rate limit + origin gate
lib/exposure-check/lead-record.ts   the four fields that are kept (pure, testable)
lib/exposure-check/record.ts        the JSONL sink
lib/exposure-check/*.test.ts        21 cases, run by `npm test`
lib/scripts/exposure-probe.mjs      the tuning rig — real responses, dumped to disk
app/api/exposure-check/route.ts     thin HTTP wrapper
app/research/exposure-check/page.tsx            route, metadata, canonical
components/izpages/exposure/exposure-copy.ts    ALL page copy, incl. the two promises
components/izpages/exposure/ExposurePage.tsx    the page around the tool
components/izpages/exposure/ExposureCheck.tsx   the checker and the bucketed result
components/izpages/exposure/exposure.css        `.xc` sheet, all `.iz` tokens
```

No Cloudflare Worker, no separate deploy, no proxy rule: it ships with the site
and is same-origin by construction.

## How a check runs

1. **Discovery.** ~60 conventional remote-access hostnames (`vpn.`, `rdweb.`,
   `owa.`, `gateway.`…) resolved through the **system resolver on named public
   servers** (1.1.1.1 / 8.8.8.8 / 9.9.9.9, then the box's own), capturing the
   full CNAME chain hop by hop.
   *An earlier cut used DNS-over-HTTPS. Several Indian ISPs reset TLS to the
   known DoH hostnames — `cloudflare-dns.com`, `dns.google` and `1.1.1.1` all
   answered ECONNRESET from the build machine — and a discovery step behind one
   third-party HTTPS endpoint returns "unconfirmed" for every domain on the day
   that endpoint is blocked, reported to the visitor as their result rather than
   as our outage.*
2. **Wildcard detection.** Two random labels. If they resolve, the domain
   answers every name, the count is meaningless, and the trace says so instead
   of printing a number the reader can disprove with one `dig`. The probe budget
   drops to 10, because forty requests to one address inside a second is
   indistinguishable from an attack at the far end.
3. **Enrichment.** crt.sh certificate transparency, 2.5s, best effort. It is
   deliberately *not* the primary path: crt.sh is slow and frequently
   unavailable, and a user-facing check must never hang on it. Names found this
   way get their CNAME chains resolved too — without that they would skip the
   SaaS exclusion entirely.
4. **SaaS exclusion.** Drop any host whose CNAME chain or final redirect lands
   on a third-party SaaS. **The most important correctness control in the tool.**
5. **Probe.** One unauthenticated `GET /` per surviving host, redirects followed
   by hand, 4s timeout, first 48KB of body. Root path only. Max 40 hosts.
6. **Fingerprint.** Cookies (tested per cookie, so `^`-anchored patterns work),
   headers, body and final URL. Named products always outrank the catch-all.
7. **Classify.** Each finding gets its bucket.

### The false positive that would have killed this

`mail.company.com` usually points at **Microsoft 365**, not a customer-run
Exchange server. Reporting it as their exposed infrastructure is wrong, and the
prospect knows it is wrong the moment they read it — which destroys the
credibility of everything else on the page.

`SAAS_EXCLUSIONS` catches M365 (including `msappproxy.net` and `.live.com`),
Google, Okta, Auth0, Ping, OneLogin, JumpCloud, Zscaler, Netskope, Cloudflare
Access, Twingate, Tailscale, Duo, Salesforce, Zoho, ServiceNow, bare cloud and
CDN hostnames, and our own control plane. **Add to it whenever a real check
surfaces a new SaaS. Err toward excluding** — a surface we failed to report costs
a talking point; a surface we reported wrongly costs the deal.

Showing the exclusions is a feature, not an apology: it demonstrates the tool
knows the difference, which is exactly what a sceptical network lead is testing
for.

## Probing other people's infrastructure

The defensible shape, and the whole of it:

- identified user agent with a contact address (`abuse@instasafe.com`)
- unauthenticated, one request per host
- **root path only**
- rate limited per visitor
- method published in full on the page

Anything that adds **path enumeration, port scanning, payloads or auth attempts**
leaves that envelope. Do not extend the engine in that direction without counsel.

Two controls that are not obvious from the list:

- **Public addresses only.** A `lookup` hook refuses any connection to a private,
  loopback, link-local or carrier-NAT address. Without it, a domain whose A
  record points at `10.x` or `169.254.169.254` would have the app box probe its
  own network or its cloud metadata service and report the result as the
  visitor's exposure.
- **Certificates are not verified on the probe.** A large share of the
  appliances this tool exists to find present self-signed or expired
  certificates, and `fetch` rejects those outright — so the engine would report
  the one class of host it exists to find as unreachable. It is set per request,
  never through `NODE_TLS_REJECT_UNAUTHORIZED`, which would also disable
  verification for the Zoho and Ghost calls that genuinely need it.

Forty outbound requests per check from one address will eventually draw rate
limiting from targets. Not a blocker; monitor it as volume grows.

## Rate limiting

In-process, `lib/exposure-check/abuse.ts`: **4/minute, 12/hour, 30/day per IP**,
plus a **300/hour global breaker**. Twelve an hour is the figure written on the
page, so it is the figure enforced. The IP is the **last** `X-Forwarded-For` hop,
because Caddy appends and the first hop is caller-controlled.

A `Sec-Fetch-Site` origin gate refuses the check to anything that is not the
site's own page. To run it by hand:

```bash
curl -s https://instasafe.com/api/exposure-check/ -H 'content-type: application/json' -H 'sec-fetch-site: same-origin' -d '{"domain":"instasafe.com"}'
```

**All state is in one pm2 process** and resets on deploy, the same assumption as
`lib/find-login/abuse.ts` and `lib/lead/spam.ts`. Scale the app to a cluster and
every budget multiplies by the worker count.

**Still open:** a second limit at the edge, so a burst is refused before it
reaches Node. Caddy's `rate_limit` is a plugin and this box runs a stock build,
so it needs a Caddy rebuild — see `deploy/Caddyfile`.

## What is stored

Four fields, and the page says which four:

> We record the domain checked and a summary of the result; we never store
> response contents.

`{ domain, verdict, headline, checkedAt }` — no host list, no evidence, no final
URLs, no headers, no bodies, no IP, no user agent.
`lib/exposure-check/record.test.ts` fails if a fifth field appears, and the fix
is to change the page copy in the same commit. A ZTNA vendor caught overstating
its own data handling loses considerably more than this page will ever earn.

One JSON object per line, appended to `.data/exposure-check.jsonl` (gitignored;
survives `git reset --hard`, which `deploy.sh` runs, but not a fresh clone).
Override with `EXPOSURE_CHECK_RECORD=/abs/path`, or `=off` to keep nothing.

**Treat it as a buffer to be drained, not as storage.** It is not a Zoho lead,
because a Zoho lead needs a person and nobody filled in a form; loading it into
the CRM beside a real enquiry is a deliberate human step. The commercial point is
that a domain which checked itself and came back with `removes: 4` is a
self-qualified account arriving with its own exposure data.

## SEO

- Canonical points at the clean URL, set on the page, so a shared result concedes
  its identity to it.
- `?domain=` URLs carry `X-Robots-Tag: noindex, follow` (`next.config.ts`
  `headers()`, `has: query domain`). Without it the site grows one thin,
  near-identical page per domain anybody ever typed in.
- Title: `Free VPN & Remote Access Exposure Check | InstaSafe`
- The path is **deliberately absent from `lib/indexable.ts` (SHIPPED)**, so it is
  reachable and canonical but not submitted in the sitemap and not in the nav or
  footer. Promote it by adding `/research/exposure-check` to `SHIPPED` once the
  acceptance list below is signed off.
- Do not expect a traffic spike. This is evergreen, not a news event — the return
  is in sales usage and the ABM loop, not organic search.

## Tuning signatures against real responses

The tests prove the matching logic, not the signatures. Signatures tuned against
invented data are a liability in a tool that makes claims about real
infrastructure.

```bash
node lib/scripts/exposure-probe.mjs yourdomain.com another.example
```

Domains are arguments, never a list the script knows about: every run names its
targets out loud. **Your own domains, customers who have given permission, and
public portals you can legitimately reach — nothing else.**

For each result, check by hand: is the product identification right, is the
*bucket* right (read it as if the prospect's own network team is reading it), did
any SaaS slip through, and did a plain marketing site produce a finding. Then fix
`signatures.ts` and re-run `npm test`.

Tuning notes:

- Match on **cookie names and redirect targets** before page HTML. Vendors
  restyle login pages constantly; `SVPNCOOKIE` has been stable for a decade.
- `confidence: 'high'` fires on one evidence hit, `'medium'` needs two, `'low'`
  needs two and lands in `UNIDENTIFIED` where it never counts.
- A new signature **must** choose a bucket. Choose it as if the prospect's own
  network team is reading the result.
- Keep the negative tests passing. Calling a prospect's marketing site a VPN is
  the single failure that costs a deal.

### Findings from the 17 Nov 2026 run

Against `instasafe.com` (our own domain, verdict `clean`):

- `mail.instasafe.com` → `go.domains.live.com`. Microsoft's legacy mail-for-your-
  domain target, and it was **not** in the exclusion list — it would have been
  reported as our own exposed Exchange front-end. `/\.live\.com$/i` added.
- `intranet.instasafe.com` → redirects to `accounts.zoho.com`. Caught by the
  post-probe redirect check, which is the only thing that sees it: the DNS chain
  gives nothing away.
- The domain has a **wildcard A record**, which is what prompted the wildcard
  handling above.
- `access.instasafe.com` lands in `UNIDENTIFIED` — it is our own tenant sign-in,
  and it is genuinely a public credential prompt, so the muted, uncounted row is
  the honest place for it. For a customer it would be CNAMEd to
  `*.instasafe.com` and excluded instead.
- crt.sh timed out at both 2.5s and 8s from the build network, so only the
  graceful-degradation path has been exercised. The CT step is **untested against
  a live response.**

## Acceptance list

- [x] `npm test` passes, negative tests included (21 cases)
- [x] A domain using Microsoft 365 does **not** report an exposed Exchange server
- [x] A plain marketing site returns `clean`, not `exposed`
- [ ] A domain with a real SSL-VPN portal reports it under `REMOVES` with visible
      evidence — *verified in the UI with a crafted response; not yet against a
      real portal, which needs a permitted target*
- [x] An AD FS endpoint appears under `NOT_OURS`, not as something we claim to fix
- [x] Headline leads with the `REMOVES` count, never a raw total
- [x] `?domain=` URLs carry `noindex`; canonical points at the clean URL
- [x] Nothing anywhere on the page asserts that a checked host is vulnerable
- [x] Rate limiting active and verified (403 without origin, 400 on an IP, 405 on GET)
- [x] Stored record contains domain + verdict + headline only, enforced by a test
- [ ] Reviewed against three real domains before the page is linked or submitted

## Re-skinning for the next CVE moment

When the next edge/VPN CVE lands — and it will — **the engine does not change.**
Copy `app/research/exposure-check/` and `components/izpages/exposure/` to a new
research path, rewrite the framing sections in `exposure-copy.ts` for that event,
and narrow `WORDLIST` and `SIGNATURES` to the affected vendor. Two days, not two
weeks. That reusable rig is the real asset, not any single page.

This is also why the page carries its own rail and short footer instead of the
site nav and footer grid: a page that depends on the site's furniture cannot be
copied in two days.
