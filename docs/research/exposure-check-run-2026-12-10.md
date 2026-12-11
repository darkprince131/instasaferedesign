# Exposure Check — run sheet, 2026-12-10

Produced by `node lib/exposure-check/sheet.ts`. Every row is the live engine: one unauthenticated GET per live host, root path only, identified user agent. Read the per-domain sections, not just the summary — the summary cannot tell you whether an identification was *right*.

## Summary

| Domain | Kind | Verdict | Removes | Depends | Not ours | Unid. | Excluded | Reachable | Time |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `instasafe.com` | control | **clean** | 0 | 0 | 0 | 1 | 2 | 9/10 | 8.0s |
| `example.com` | control | **clean** | 0 | 0 | 0 | 0 | 0 | 2/2 | 1.3s |
| `microsoft.com` | control | **clean** | 0 | 0 | 0 | 0 | 9 | 2/7 | 9.5s |
| `vulnweb.com` | testbed | **unconfirmed** | 0 | 0 | 0 | 0 | 0 | 0/2 | 9.2s |
| `testfire.net` | testbed | **clean** | 0 | 0 | 0 | 0 | 0 | 2/2 | 3.8s |
| `pentest-ground.com` | testbed | **clean** | 0 | 0 | 0 | 0 | 0 | 3/3 | 4.5s |
| `webappsecurity.com` | testbed | **clean** | 0 | 0 | 0 | 0 | 0 | 2/2 | 3.6s |
| `httpforever.com` | testbed | **clean** | 0 | 0 | 0 | 0 | 0 | 10/10 | 1.7s |
| `stanford.edu` | estate | **clean** | 0 | 0 | 0 | 0 | 3 | 13/21 | 10.7s |
| `berkeley.edu` | estate | **exposed** | 2 | 0 | 0 | 0 | 0 | 16/20 | 25.3s |
| `iitb.ac.in` | estate | **clean** | 0 | 0 | 0 | 0 | 0 | 7/8 | 10.9s |
| `iitm.ac.in` | estate | **clean** | 0 | 0 | 0 | 0 | 0 | 3/4 | 10.7s |
| `du.ac.in` | estate | **clean** | 0 | 0 | 0 | 1 | 0 | 5/9 | 11.5s |
| `ucla.edu` | estate | **clean** | 0 | 0 | 0 | 0 | 1 | 2/4 | 12.2s |
| `umich.edu` | estate | **clean** | 0 | 0 | 0 | 0 | 0 | 4/6 | 14.6s |
| `utexas.edu` | estate | **exposed** | 1 | 0 | 0 | 0 | 0 | 4/5 | 6.4s |
| `nyu.edu` | estate | **exposed** | 1 | 0 | 0 | 0 | 4 | 3/5 | 14.5s |
| `iisc.ac.in` | estate | **clean** | 0 | 0 | 0 | 0 | 1 | 5/6 | 11.3s |
| `iitk.ac.in` | estate | **exposed** | 1 | 0 | 0 | 0 | 0 | 4/7 | 11.1s |
| `jnu.ac.in` | estate | **exposed** | 1 | 0 | 0 | 0 | 0 | 4/5 | 14.5s |
| `annauniv.edu` | estate | **clean** | 0 | 0 | 0 | 0 | 0 | 3/3 | 3.2s |

## `instasafe.com`

**Expected:** clean — our own estate, nothing employee-facing is public

**Verdict:** `clean` · names considered 68 · probed 10 · reachable 9

```
> dns: wildcard record answers every name — hostnames alone prove nothing here
> dns: 3 hostnames with a record of its own
> ct logs: unavailable, continuing on dns
> excluded 1 host pointing at third-party saas
> probing 10 hosts — one GET each
> 9 reachable over https
> excluded 1 more host that redirected to third-party saas
> 0 remote-access surfaces identified
```

| Host | Bucket | Product | Evidence | Resolves to |
| --- | --- | --- | --- | --- |
| `access.instasafe.com` | UNIDENTIFIED | Unidentified credential prompt | `body matches <input[^>]+type=["']password["']` | `https://access.instasafe.com/signin` |

**Excluded as third-party SaaS**

- `mail.instasafe.com` — resolves to go.domains.live.com — third-party SaaS, not your infrastructure
- `intranet.instasafe.com` — redirects to accounts.zoho.com — third-party SaaS, not your infrastructure

## `example.com`

**Expected:** clean — a page with nothing behind it

**Verdict:** `clean` · names considered 2 · probed 2 · reachable 2

```
> dns: 0 remote-access hostnames resolved
> ct logs: 0 relevant names, 0 new
> probing 2 hosts — one GET each
> 2 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

## `microsoft.com`

**Expected:** clean or SaaS-excluded — must NOT report Microsoft's own mail as exposed

**Verdict:** `clean` · names considered 16 · probed 7 · reachable 2

```
> dns: 14 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> excluded 9 hosts pointing at third-party saas
> probing 7 hosts — one GET each
> 2 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

**Excluded as third-party SaaS**

- `connect.microsoft.com` — resolves to reroute443.trafficmanager.net — third-party SaaS, not your infrastructure
- `portal.microsoft.com` — resolves to admin-portal.office.com — third-party SaaS, not your infrastructure
- `secure.microsoft.com` — resolves to reroute443.trafficmanager.net — third-party SaaS, not your infrastructure
- `pulse.microsoft.com` — resolves to pulsevml-dgfubxfpe6cyg5cj.b02.azurefd.net — third-party SaaS, not your infrastructure
- `ts.microsoft.com` — resolves to ts-microsoft.msappproxy.net — third-party SaaS, not your infrastructure
- `horizon.microsoft.com` — resolves to fd-nas-ui-prd-wus3-ceacf2frhxg9d8dw.b01.azurefd.net — third-party SaaS, not your infrastructure
- `login.microsoft.com` — resolves to www.tm.a.prd.aadg.trafficmanager.net — third-party SaaS, not your infrastructure
- `admin.microsoft.com` — resolves to admin-portal.office.com — third-party SaaS, not your infrastructure
- `manage.microsoft.com` — resolves to manage-pe.trafficmanager.net — third-party SaaS, not your infrastructure

## `vulnweb.com`

**Expected:** Acunetix's published test estate — http only, unconventional names

**Verdict:** `unconfirmed` · names considered 2 · probed 2 · reachable 0

```
> dns: 0 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 2 hosts — one GET each
> 0 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

## `testfire.net`

**Expected:** IBM AltoroMutual demo bank

**Verdict:** `clean` · names considered 2 · probed 2 · reachable 2

```
> dns: 0 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 2 hosts — one GET each
> 2 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

## `pentest-ground.com`

**Expected:** Pentest-Tools' published practice lab

**Verdict:** `clean` · names considered 3 · probed 3 · reachable 3

```
> dns: 1 remote-access hostname resolved
> ct logs: unavailable, continuing on dns
> probing 3 hosts — one GET each
> 3 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

## `webappsecurity.com`

**Expected:** Micro Focus zero.webappsecurity.com

**Verdict:** `clean` · names considered 2 · probed 2 · reachable 2

```
> dns: 0 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 2 hosts — one GET each
> 2 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

## `httpforever.com`

**Expected:** published http-only host — must come back reachable over http, not unconfirmed

**Verdict:** `clean` · names considered 68 · probed 10 · reachable 10

```
> dns: wildcard record answers every name — hostnames alone prove nothing here
> dns: 0 hostnames with a record of its own
> ct logs: unavailable, continuing on dns
> probing 10 hosts — one GET each
> 10 reachable — 10 of them answering on plain http
> 0 remote-access surfaces identified
```

_No findings._

## `stanford.edu`

**Expected:** vpn.stanford.edu is publicly documented

**Verdict:** `clean` · names considered 24 · probed 21 · reachable 13

```
> dns: 22 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> excluded 3 hosts pointing at third-party saas
> probing 21 hosts — one GET each
> 13 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

**Excluded as third-party SaaS**

- `portal.stanford.edu` — resolves to stanford-portal.github.io — third-party SaaS, not your infrastructure
- `vdi.stanford.edu` — resolves to hcs-vanityurl-prod-akhwf3exedbre8bf.a02.azurefd.net — third-party SaaS, not your infrastructure
- `webmail.stanford.edu` — resolves to stanford-webmail-redirect-c0hwatejd9andgd2.westus-01.azurewebsites.net — third-party SaaS, not your infrastructure

## `berkeley.edu`

**Expected:** large estate, published remote access

**Verdict:** `exposed` · names considered 20 · probed 20 · reachable 16

```
> dns: 18 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 20 hosts — one GET each
> 16 reachable — 1 of them answering on plain http
> 2 remote-access surfaces identified
```

| Host | Bucket | Product | Evidence | Resolves to |
| --- | --- | --- | --- | --- |
| `citrix.berkeley.edu` | REMOVES | Citrix NetScaler Gateway | `via: NS-CACHE-10.0:  33` | `https://citrix.berkeley.edu/logon/LogonPoint/tmindex.html` |
| `vpn.berkeley.edu` | REMOVES | Palo Alto Networks GlobalProtect portal | `resolves to https://vpn.berkeley.edu/global-protect/login.esp` | `https://vpn.berkeley.edu/global-protect/login.esp` |

## `iitb.ac.in`

**Expected:** Indian institutional estate

**Verdict:** `clean` · names considered 8 · probed 8 · reachable 7

```
> dns: 6 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 8 hosts — one GET each
> 7 reachable — 1 of them answering on plain http
> 0 remote-access surfaces identified
```

_No findings._

## `iitm.ac.in`

**Expected:** Indian institutional estate

**Verdict:** `clean` · names considered 4 · probed 4 · reachable 3

```
> dns: 3 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 4 hosts — one GET each
> 3 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

## `du.ac.in`

**Expected:** Indian institutional estate

**Verdict:** `clean` · names considered 9 · probed 9 · reachable 5

```
> dns: 7 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 9 hosts — one GET each
> 5 reachable over https
> 0 remote-access surfaces identified
```

| Host | Bucket | Product | Evidence | Resolves to |
| --- | --- | --- | --- | --- |
| `vpn.du.ac.in` | UNIDENTIFIED | Unidentified credential prompt | `body matches <input[^>]+type=["']password["']` | `https://vpn.du.ac.in/` |

## `ucla.edu`

**Expected:** large estate, published remote access

**Verdict:** `clean` · names considered 5 · probed 4 · reachable 2

```
> dns: 3 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> excluded 1 host pointing at third-party saas
> probing 4 hosts — one GET each
> 2 reachable — 1 of them answering on plain http
> 0 remote-access surfaces identified
```

_No findings._

**Excluded as third-party SaaS**

- `www.ucla.edu` — resolves to d1zev4mn1zpfbc.cloudfront.net — third-party SaaS, not your infrastructure

## `umich.edu`

**Expected:** large estate, published remote access

**Verdict:** `clean` · names considered 6 · probed 6 · reachable 4

```
> dns: 4 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 6 hosts — one GET each
> 4 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

## `utexas.edu`

**Expected:** large estate, published remote access

**Verdict:** `exposed` · names considered 5 · probed 5 · reachable 4

```
> dns: 3 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 5 hosts — one GET each
> 4 reachable — 1 of them answering on plain http
> 1 remote-access surface identified
```

| Host | Bucket | Product | Evidence | Resolves to |
| --- | --- | --- | --- | --- |
| `vpn.utexas.edu` | REMOVES | Cisco ASA / Secure Client portal | `set-cookie matches ^webvpn` | `https://vpn.utexas.edu/` |

## `nyu.edu`

**Expected:** large estate, published remote access

**Verdict:** `exposed` · names considered 9 · probed 5 · reachable 3

```
> dns: 7 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> excluded 4 hosts pointing at third-party saas
> probing 5 hosts — one GET each
> 3 reachable over https
> 1 remote-access surface identified
```

| Host | Bucket | Product | Evidence | Resolves to |
| --- | --- | --- | --- | --- |
| `vpn.nyu.edu` | REMOVES | Cisco ASA / Secure Client portal | `set-cookie matches ^webvpn` | `https://vpnrasb-10wp-new-vl500.nyu.edu/` |

**Excluded as third-party SaaS**

- `mail.nyu.edu` — resolves to d1q5ku5vnwkd2k.cloudfront.net — third-party SaaS, not your infrastructure
- `sso.nyu.edu` — resolves to shibboleth-prod-5-lb-external-1431225473.us-east-1.elb.amazonaws.com — third-party SaaS, not your infrastructure
- `auth.nyu.edu` — resolves to wso2-prod-ext-alb-700-489791899.us-east-1.elb.amazonaws.com — third-party SaaS, not your infrastructure
- `www.nyu.edu` — resolves to d1q5ku5vnwkd2k.cloudfront.net — third-party SaaS, not your infrastructure

## `iisc.ac.in`

**Expected:** Indian institutional estate

**Verdict:** `clean` · names considered 6 · probed 6 · reachable 5

```
> dns: 4 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 6 hosts — one GET each
> 5 reachable over https
> excluded 1 more host that redirected to third-party saas
> 0 remote-access surfaces identified
```

_No findings._

**Excluded as third-party SaaS**

- `intranet.iisc.ac.in` — redirects to indianinstituteofscience.sharepoint.com — third-party SaaS, not your infrastructure

## `iitk.ac.in`

**Expected:** Indian institutional estate

**Verdict:** `exposed` · names considered 7 · probed 7 · reachable 4

```
> dns: 5 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 7 hosts — one GET each
> 4 reachable over https
> 1 remote-access surface identified
```

| Host | Bucket | Product | Evidence | Resolves to |
| --- | --- | --- | --- | --- |
| `gateway.iitk.ac.in` | REMOVES | Fortinet FortiGate SSL-VPN portal | `body matches \/remote\/login` | `https://gateway.iitk.ac.in/` |

## `jnu.ac.in`

**Expected:** Indian institutional estate

**Verdict:** `exposed` · names considered 5 · probed 5 · reachable 4

```
> dns: 3 remote-access hostnames resolved
> ct logs: unavailable, continuing on dns
> probing 5 hosts — one GET each
> 4 reachable over https
> 1 remote-access surface identified
```

| Host | Bucket | Product | Evidence | Resolves to |
| --- | --- | --- | --- | --- |
| `vpn.jnu.ac.in` | REMOVES | Palo Alto Networks GlobalProtect portal | `resolves to https://vpn.jnu.ac.in/global-protect/login.esp` | `https://vpn.jnu.ac.in/global-protect/login.esp` |

## `annauniv.edu`

**Expected:** Indian institutional estate

**Verdict:** `clean` · names considered 3 · probed 3 · reachable 3

```
> dns: 1 remote-access hostname resolved
> ct logs: unavailable, continuing on dns
> probing 3 hosts — one GET each
> 3 reachable over https
> 0 remote-access surfaces identified
```

_No findings._

