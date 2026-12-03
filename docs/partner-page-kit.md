# Partner page kit

A hostable InstaSafe product page we hand to distributors and resellers as a zip.
Same page for everybody, different campaign tags per partner, so a lead that starts
on ZNetLive's site is still readable as ZNetLive's lead six months later.

```bash
npm run partner-kit                 # build every partner in partners.json
node lib/scripts/partner-kit.mjs znetlive     # just that one
node lib/scripts/partner-kit.mjs --zip        # also write the zips to send
```

Output lands in `dist/partner-kit/` (git-ignored): one folder per partner.
**Zips are opt-in** — while the page is still under review, a zip in `dist/` is
something that can be emailed by mistake. Pass `--zip` once it is signed off.

Preview a build: `.claude/launch.json` has a `partner-kit` entry serving
`dist/partner-kit` on :8124, so `http://localhost:8124/znetlive/index.html`.

## Why it exists

ZNetLive already runs <https://www.znetlive.com/instasafe/> and Frux lists us on
their Zero Trust page. Both were written from material that is years old — the
znet page still offers a "2 months free trial", claims a 40% cost reduction, and
describes the product the way we described it before the platform consolidated.
Neither links back to us in a way we can count.

The kit fixes all three at once: current copy, links we can attribute, and a page
a partner can publish without a designer.

## What a partner gets

| File | Why |
|---|---|
| `index.html` | Upload the folder, done |
| `embed.html` | Same markup as a fragment for their CMS |
| `assets/instasafe-partner.css`, `.js` | Scoped to `.izp`; the JS is optional |
| `assets/instasafe-lockup*.svg` | Light and dark lockups, already outlined |
| `README.md` | Hosting both ways, what they may edit, how the tracking works |
| `partner.json` | The slug, tags and build date this copy carries |

No framework, no build step, **no external request** — no webfont, no CDN, no
analytics tag, no cookie. A partner's IT review is three readable files, which is
the difference between publishing this quarter and never.

## The pictures are the site's own

Every illustration is lifted from `public/og/scenes/` — the isometric artwork
that already serves as each page's OG card. That buys three things: a customer
who follows a link lands on a page that looks like where they came from, nobody
has to commission or approve a second set, and the files are plain SVG with baked
fills, so they render inside `<img>` with no stylesheet of ours attached.

The map from `public/` to the kit is the `SCENES`, `PHOTOS`, `CUSTOMERS`,
`COMPLIANCE` and `RATINGS` tables at the top of the generator. Customer marks are
drawn with the site's own greyscale-then-invert recipe from
`components/home2/izlogomarquee.css`, blend mode included, because several of
those files ship with an opaque white rectangle instead of transparency.

Nothing on the page is a drawing invented for it. The one piece of generated
geometry is the hero: `instasafe-mark-color.svg` stacked into eighteen slices
along Z inside a CSS 3D container, which gives the mark a real edge that catches
the light as it turns. No WebGL, no model, no second asset — and with JavaScript
off it is one flat logo.

## Who it is written for

A CIO, a CEO and whoever runs procurement — reading it on the partner's site as
part of an evaluation, not to be taught what Zero Trust is. So the page opens
with **The case, in one screen** (five claims, each with a link), carries the
full platform in the middle for the technical reader, and then answers the
evaluation directly: head-to-head guides against the vendor they are also
looking at, case studies by sector, an evidence pack of every datasheet and
whitepaper sorted by who in the room needs it, and how it is bought and
supported. 113 tagged links, because every point that piques interest has to
end somewhere on instasafe.com.

Two rules for anything added here. **No stock photography** — an empty laptop on
a desk tells an evaluator nothing. **No unsourced claim** — if a number is not in
the content master or a primary source, it does not go on a page a reseller
publishes under their own name.

### Documents go to the resource centre, not to a PDF

The page lists what exists and sends every one of them to `/resource-center`
with its own `utm_content`, so the download happens on our side: we see which
document pulled the interest, and the gate stays ours to move. Direct PDF links
were tried and removed on 16 Nov 2026, because a file a partner links to
directly is a version we can no longer update or count.

The `{{D:/docs/x.pdf|slot}}` form still exists in the generator and is checked
against `public/` if anybody needs it again. `ALSO_LIVE`
at the top of the generator is the short list of pages that serve a 200 but are
missing from `indexable.ts` — each entry carries the date it was checked and why
it is worth linking anyway. The fix is to add the path to `indexable.ts`, not to
grow that list.

Today it holds one entry: `/case-studies/Zero-trust-On-Premise-for-Government-enterprises`.
That page is built from `lib/site.ts` and returns 200, but it is absent from
`indexable.ts`, so it is in no sitemap and no nav — and it is the only public
evidence that InstaSafe has been deployed inside a customer's own data centre,
which is the first thing a government or PSU evaluator asks. Worth a decision.

## The console is drawn in HTML

The big feature slots used to carry the isometric scenes. They now carry the
console: window chrome, sidebar, KPI cards, a 24-hour activity chart built from
CSS heights, an access log with allow and deny chips, a policy read as a
sentence, and a posture check list. Plain HTML and CSS, about 9 KB of styles,
no image to download and nothing to go stale when the product UI moves on.

Three rules for it. It carries its own dark palette (the console is dark in
both themes on instasafe.com, and a product UI that flips with the page reads
as a mock-up of a mock-up). It uses the sanitized sample data from
`lib/console-data.ts`, so no real customer, user or host name appears. And every
one of them is captioned "Representative view", because a drawing presented as
a screenshot is a lie an evaluator will catch in the demo.

The isometric scenes stay in the small "Also in the console" cards, where they
work, and nowhere else.

## Structure, and where it came from

The shape follows how reseller pages for this market actually work (the
reference was Invitty's Zscaler page): a partner page is a buying page, not an
explainer. So the sections are ordered the way an evaluation runs.

| Section | Why it is there |
|---|---|
| What you can put in place | Ten outcomes in the buyer's words, each linking to the page that answers it |
| What your team looks at | The console, so the reader sees the thing they will run |
| Identity / Access / Data / Proof | Grouped the way a CIO shops: SSO, MFA and where it applies, conditional access, joiners and leavers, VPN replacement, browser-only access, data controls, compliance mapping, evidence |
| What it replaces | The supply table, for procurement |
| Against your VPN | The one comparison that is safe to publish: an access model, not a named competitor |
| Who runs it, deployments, documents | Evidence: logo wall, eight case studies, sixteen documents by role |
| Before you ask for a quote | The five answers that turn an enquiry into a number |
| Price and renewals | Honest about per-user licensing without publishing a rate |
| Why through the partner | The partner's own case, editable |

Two rules for anything added. **No stock photography**: an empty laptop on a
desk tells an evaluator nothing. **No unsourced claim**: if a number is not in
the content master or a primary source, it does not go on a page a reseller
publishes under their own name.

### Voice

Copy is written to match the SSO, MFA and GitLab/GitHub pages: short
declaratives, concrete nouns, the buyer's own question asked back at them
("who opened what, when, and from where"). Then the `humanizer` skill runs over
it. Current state: zero em dashes, one "rather than" (in a code comment), no
rule-of-three padding, no promotional vocabulary. Re-run it after any copy
edit, because the tells creep back in one sentence at a time.

### Saying it twice, on purpose

"What you can put in place" has a problem worth naming: somebody scanning for
"do they do MFA" will not read ten sentences, and the sentences are what make
the claims mean anything. So each row says it twice. A keyword column on the
left (MFA, SSO, Conditional access, ZTNA, WebVPN, DLP, PAM, Audit, Lifecycle,
On-premise) set in mono, which the eye runs down in three seconds, and the same
word inside the sentence in the accent colour, which is how headings mark their
key phrase everywhere else on the site. The icons are ten inline SVGs, one
stroke weight, no icon font and no external request.

### No competitor comparisons

Named head-to-head sections were removed on 16 Nov 2026. A distributor may carry
the other vendor as well, the feature tables age badly, and a reseller page is
the wrong place to pick that fight. The VPN comparison stays, because it argues
against an access model and not against a company.

## How it is built

Source lives in `partner-kit/src/` and the partner list in
`partner-kit/partners.json`. The generator is `lib/scripts/partner-kit.mjs`.

Three decisions worth keeping:

**Links are written as `{{L:/path|slot}}`.** The generator expands that to the
full tagged URL *in the href*, so attribution survives a reader with JavaScript
off, and it fails the build when the path is not in `lib/indexable.ts`. A dead
backlink on a partner's site is a 404 we asked them to publish.

**Breakpoints are container queries, not media queries.** The page is as likely to
sit in a 680px WordPress column as to own the viewport; a viewport query would
hand a narrow column the desktop layout. Media queries repeat the same two
breakpoints inside `@supports not (container-type: inline-size)` for old browsers.

**The cascade is defended, not hoped for.** The reset is `.izp :where(…)` (one
class of specificity) and every component rule is `.izp .izp-x` (two), so our own
rules beat the reset *and* beat the `.entry-content h2` kind of rule a host theme
will have. This is the one thing to preserve when editing the stylesheet — a new
rule written as a bare `.izp-x` will lose to the reset and silently do nothing.

A build fails if the page references an asset the kit does not contain, and the
page script is compiled before it is copied, because both failures are silent in
a browser and loud on a partner's website.

The zip is written by hand (a ~60-line deflate + central directory in the
generator) so the script keeps working in CI with no dependency to install.

## Adding a partner

Append a row to `partner-kit/partners.json`:

```json
{
  "slug": "newpartner",
  "name": "New Partner Pvt Ltd",
  "site": "https://newpartner.com/",
  "pageUrl": "https://newpartner.com/instasafe/",
  "region": "India",
  "contact": "mailto:sales@newpartner.com"
}
```

`slug` becomes `utm_source` and the zip filename. **It is the analytics key — do
not rename it once a partner has published.** `pageUrl` only feeds the canonical
tag and the JSON-LD, so a best guess is fine.

For a one-off campaign (an event, a mailshot) add `"utmCampaign": "gitex-2027"`
to that row and build a second copy rather than editing the zip by hand.

## Reading the results

Every outbound link carries `utm_source=<slug>`, `utm_medium=partner`,
`utm_campaign=partner-page` and a `utm_content` naming the position on the page
(`hero-primary`, `ledger-mfa`, `fit-pam`, `dock-cta`, …). In GA4 that answers two
different questions: which partner sends traffic, and what on the page made them
click — a page where every conversion comes from `dock-cta` is a page nobody read.

## Content rules this page follows

- **No vanity numbers.** No customer counts, no device counts, no per-user
  pricing. Capability facts only ("202 event types · 7 SIEM formats"), which a
  partner can repeat without being asked for a source.
- **No index numbers** on eyebrows or stat cells.
- **Only facts we can stand behind.** The DPDP dates are the gazette's
  (G.S.R. 846(E), 13 Nov 2025; enforcement 13 Nov 2026; compliance 13 May 2027).
  The spec block is the platform content master. Nothing on the page is an
  estimate we would have to withdraw.
- Accessibility: AA contrast measured in both themes (lowest pair 4.86:1), 44px
  touch targets, keyboard operation of all three interactives, reduced-motion
  respected.

## Open items

- **Logo permission.** The kit ships our lockup for them to use. Confirm the
  reverse — that we may list each partner — before building a partner wall on
  instasafe.com from these names.
- **Support line.** The FAQ says first-line support sits with the partner. True
  for distribution, worth confirming per contract before a kit goes to a referral
  partner.
- **A translated variant** has not been built. The markup is ready for it (one
  template, one JSON row); only the copy would need a pass.
