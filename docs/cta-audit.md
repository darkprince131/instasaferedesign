# CTA audit

A running record of calls-to-action **removed from a page because the
destination was not worth sending a reader to**, so they can be put
back when it is. One section per page.

## Why a link that returns 200 can still be a dead CTA

`lib/scripts/audit-links.mjs` checks that a path is a *known route*,
which includes every path listed in `lib/indexable.ts`. That is the
right check for the sitemap gate, and the wrong check for a CTA:

- **18 routes still render the generic scaffold** — hero, one
  six-point grid, a CTA, and nothing else. No illustration, no FAQ, no
  related rail. The nine `/solutions/idam-*` pages (plus
  `identity-governance-and-administration`) and the nine per-application
  `/solutions/secure-access-for-*` pages. All are live-indexed URLs, so
  they stay in the sitemap and cannot be retired — and **none of them
  is in the nav or the footer**, for exactly the reason below.
- A scaffold page answers 200, has a real `<h1>`, and passes the link
  audit. A reader who clicks a specific promise and lands on a stub has
  still been let down, and on a page that has just spent four sections
  earning trust that costs more than the click was worth.

So the test for a CTA is not "does it resolve" but **"does the
destination keep the promise in the label"**.

### How to re-test

```bash
curl -sL "http://localhost:3000<path>" | python -c "import re,sys,html; s=sys.stdin.read(); print([html.unescape(re.sub('<[^>]*>','',x)).strip()[:60] for x in re.findall('<h2[^>]*>(.*?)</h2>',s,re.S)])"
```

Two H2s, both of them `Built on the same policy engine…` and `See it
running against your own apps.`, means the page is still a scaffold:
those two come from the shared footer blocks, so the body is empty.

---

## /zero-trust-features/single-sign-on — audited 2026-11-12

15 destinations rendered by the page itself (global nav, footer, the
mobile menu sheet and the help widget are out of scope). 13 pass.

### Removed — restore when the destination is built

| Label | Destination | Why | Where it was |
| --- | --- | --- | --- |
| Every supported application | `/solutions/idam-authentication-protocols/` | Scaffold route. The label promises the full protocol list; the SSO page's own protocol slider keeps that promise better than the destination does. | `SsoOrange.tsx`, the `IzIntegrationGrid` copy block in the "If it speaks SAML" section |
| See identity reporting and analytics | `/solutions/idam-reporting-and-analytics/` | Scaffold route. Sending a reader straight from "here is what gets logged" to a stub undoes the section. `AggregateStack` now takes `href={null}` and renders no link. | `SsoOrange.tsx`, the "A record of every sign-in" section |

Both are commented in place with the date and a pointer back here, so
whoever builds those pages finds the restore point from the code.

### Passing — no action

| Destination | Checked |
| --- | --- |
| `/book-a-demo/` (×4) | 200, real page |
| `/contact-us/` (×2) | 200, real page |
| `/platform/iam/` | 200, 14 H2s |
| `/platform/contextual-access/` | 200, real page |
| `/zero-trust-network-access/` | 200, real page |
| `/zero-trust-features/always-on/` | 200, real page |
| `/zero-trust-features/device-posture-check/` | 200, real page |
| `/secure-enterprise-browser/` | 200, real page |
| `/solutions/legacy-apps/` | 200, 6 H2s |
| `/why-instasafe-zero-trust/` | 200, real page |
| `/glossary/#what-is-user-provisioning-and-deprovisioning` | 200, anchor present in the rendered HTML |
| `/blog/identity-provider-sso-vs-service-provider-sso/` | 200 on the live Ghost instance |
| `#race` (hero → sign-in simulator) | in-page anchor, target exists |

### Not checked here

The global nav, the lattice footer, the mobile menu sheet
(`docs.instasafe.com`) and the help widget (`mailto:sales@instasafe.com`,
`support.instasafe.com`) are shared chrome, not this page's CTAs. They
want their own pass.

---

## /multifactor-authentication — audited 2026-11-12

21 destinations rendered by the page itself. **All pass. Nothing
removed.** The ten in-page anchors are the section index and the
sticky rail; every target id exists.

| Destination | Checked |
| --- | --- |
| `/book-a-demo/` (×5) | 200, real page |
| `/contact-us/` (×2) | 200, real page |
| `/platform/iam/` (×2) | 200, 14 H2s |
| `/platform/contextual-access/` | 200, real page |
| `/zero-trust-features/single-sign-on/` | 200, real page |
| `/zero-trust-features/always-on/` | 200, real page |
| `/multifactor-authentication/windows-login/` | 200, real page |
| `/case-studies/zero-trust-for-life-insurance` | 200, 5 H2s |
| `/why-instasafe-zero-trust/` | 200, real page |
| CISA phishing-resistant MFA fact sheet (PDF) | 200, `application/pdf` |
| `#what` `#methods` `#strongest` `#applies` `#adaptive` `#windows-login` `#quickscan` `#signature` `#outcomes` `#faq` | all targets present |

This page links none of the 18 scaffold routes, which is why it came
through clean where the SSO page did not.

## Still to audit

- The other 16 scaffold routes: anything elsewhere on the site linking
  into `/solutions/idam-*` or `/solutions/secure-access-for-*` has the
  same problem this page had.
