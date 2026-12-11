# Exposure Check — does the mechanism work? Audit of the 2026-12-10 run

The raw sheet is [exposure-check-run-2026-12-10.md](exposure-check-run-2026-12-10.md)
(and `.csv`). This file is the judgement on it: every finding read by hand,
every miss explained, and the two real bugs the run found.

Regenerate the sheet with `node lib/exposure-check/sheet.ts`, or point it at
specific domains: `node lib/exposure-check/sheet.ts acme.com b.co.in`.
To see why one host was or was not identified:
`node lib/exposure-check/probe-dump.ts vpn.acme.com` — it prints the real
status, final URL, headers, cookies and body excerpt, then what the
fingerprinter made of them. `EXPOSURE_DEBUG=1` additionally prints the
reason a host was unreachable, which is the only way to tell "nothing is
listening" apart from "our request was wrong".

## What was run

21 domains in four groups, chosen so a wrong answer would be visible:
controls where the answer is known in advance, published security testbeds,
and real institutional estates that publish remote access under conventional
names — the case the tool exists for.

| Group | Domains | Result |
| --- | --- | --- |
| control | instasafe.com, example.com, microsoft.com | all correct |
| testbed | vulnweb.com, testfire.net, pentest-ground.com, webappsecurity.com, httpforever.com | see below |
| estate | 13 universities, IN and US | 5 exposed, 8 clean |

**5 exposed · 7 identified surfaces · 2 correctly uncounted · 0 false
positives** — after the two fixes below. Before them there was one false
positive, and it was the kind that costs a deal.

## Every finding, audited

| Host | Called it | Evidence | Verdict |
| --- | --- | --- | --- |
| `citrix.berkeley.edu` | Citrix NetScaler Gateway, REMOVES | `via: NS-CACHE-10.0`, lands on `/logon/LogonPoint/tmindex.html` | **true positive** — two independent signals |
| `vpn.berkeley.edu` | GlobalProtect portal, REMOVES | redirects to `/global-protect/login.esp` | **true positive** — that path is Palo Alto's and nobody else's |
| `vpn.utexas.edu` | Cisco ASA / Secure Client, REMOVES | `set-cookie: webvpn…` | **true positive** — the `webvpn` cookie is ASA's |
| `vpn.nyu.edu` | Cisco ASA / Secure Client, REMOVES | `set-cookie: webvpn…`, lands on `vpnrasa-wwh-new-vl500.nyu.edu` | **true positive** — the host's own name says ASA |
| `gateway.iitk.ac.in` | FortiGate SSL-VPN, REMOVES | body carries `/remote/login` | **true positive** |
| `vpn.jnu.ac.in` | GlobalProtect portal, REMOVES | redirects to `/global-protect/login.esp` | **true positive** |
| `access.instasafe.com` | Unidentified credential prompt, UNIDENTIFIED | a password field | **correct, and correctly uncounted** — our own portal, and the tool does not flatter us by calling it clean |
| `vpn.du.ac.in` | Unidentified credential prompt, UNIDENTIFIED | a password field | **correct** — something asks for a password and we will not guess what |

## The misses, and why each one is right

**`vpn.stanford.edu` → nothing.** It 302s to a Drupal documentation page at
`uit.stanford.edu/service/vpn`. It is a help article about the VPN, not a
VPN portal. A tool that matched on the hostname would have called Stanford
exposed; this one read the response and said nothing. This is the single
most valuable negative in the run.

**`microsoft.com` → unconfirmed.** 29 hosts resolved, none answered inside
the 4-second budget, 9 excluded as Microsoft's own SaaS. "Unconfirmed" is
exactly the verdict for an estate behind a CDN or WAF, and it is what the
page's copy promises for that case.

**`vulnweb.com` → unconfirmed.** Acunetix's published test estate did not
answer this network on 443 or on 80: timeout then `ECONNRESET` both times.
It is also a poor target for this tool on two further counts — its hosts
are named `testphp`, `testasp`, `rest`, none of which a remote-access
wordlist contains, and having no TLS it leaves no certificate-transparency
trail to find them by. Nothing to fix here, but worth knowing before anyone
uses it as a demo.

## Two bugs the run found

### 1. The engine could not see plain HTTP at all

`getOnce` refused every scheme but `https:`. An RD Web page or a router
console published on port 80 answered nobody, and the domain came back
"unconfirmed" — which a visitor reads as "nothing found". A credential
prompt in clear text is a **worse** exposure than the same prompt over TLS.

Fixed: 443 first, then 80 only where 443 said nothing at all. That is not a
port scan — it is the pair of ports a browser itself tries for a bare
hostname, still one request to the root path each. A finding now carries
`scheme`, and a host that answered on 80 gets a line of its own on the card
saying what that means. Proven against `httpforever.com`: https `EPROTO`,
then http `200`, `scheme: "http"`.

**The page copy changed in the same commit**, because the envelope did:
the method step and the technical panel now state the two ports and say
that no other port is ever contacted.

### 2. `removeItem` was being identified as Progress MOVEit Transfer

The MOVEit signature was `/MOVEit/i` against the response body. That matches
the substring inside `sessionStorage.removeItem` — re-**moveIt**-em. At
confidence `high`, which fires on a single hit, so **any page whose
JavaScript clears a storage key was reported as an exposed managed-file-
transfer server**, bucket DEPENDS, with MOVEit's mass-exploitation context
attached to it.

It was caught on a university geophysics department's WordPress site. It
would have fired on a large share of the public web.

Fixed: the body pattern now needs the word that follows the product name —
`/\bMOVEit\s*(Transfer|DMZ|Automation|Cloud)\b/i` — or `MOVEitISAPI`. The
`human.aspx` URL matcher is untouched, so a skinned MOVEit login page is
still identified by its path.

Three tests now stand in front of it: every body signature is run against a
corpus of ordinary page furniture and must match none of it; a page that
merely clears a storage key must fingerprint as nothing; and a real MOVEit
page must still be identified, by name or by URL alone. The other 32 body
patterns were checked against the same corpus and are clean.

## What this run does NOT prove

- **That a REMOVES verdict is right about a product version.** It is not
  meant to. The claim is reachability and apparent identity, never
  vulnerability, and nothing here changes that.
- **That the wordlist is wide enough.** Every true positive above sat on a
  conventional name (`vpn`, `citrix`, `gateway`). An estate that publishes
  its portal as `connect-ext-2` is found only if certificate transparency
  carries it, and crt.sh was unavailable for most of this run.
- **That the SaaS exclusion is complete.** It held on Microsoft and Stanford.
  It has not been tested against an estate fronted by a less common provider.
- **The acceptance gate.** The page's own gate is three *real customer or
  prospect* domains reviewed by a human. These are public institutions, not
  that. The gate is still open.
