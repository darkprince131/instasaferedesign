# The brand SERP for "instasafe"

What a Google search for the brand name returns today, why it reads weaker
than Zscaler's, Accops' or Scalefusion's, and which parts of that are ours
to fix.

Observed 2026-10-21, signed-in, India.

---

## 1. What is actually wrong

Three separate problems, often confused for one:

**1.1 A customer's name is the top result.** `wns.app.instasafe.io` ranks
above `instasafe.com` for the brand query. The title reads *"InstaSafe
ZTAA | Login"* and the hostname names the customer. Nobody needs to click
it: the SERP alone discloses that WNS is an InstaSafe customer and gives an
attacker the exact hostname of their access portal. Every other tenant
subdomain is presumably indexable on the same terms, so this is a list, not
an incident.

**1.2 No company knowledge panel.** The panel on the right is a *Google
Business Profile* for "InstaSafe Technologies Bhubaneswar", categorised
*Association*, with three reviews. That is a local-business listing for the
second office, not the company entity. Zscaler's panel is a company entity,
fed by Wikipedia and Wikidata, and says "IT security company".

**1.3 No AI Overview.** Zscaler, Scalefusion and Zoho PageSense all got
one; InstaSafe got none. AI Overviews are assembled from corroborated
definitional statements — "X is a Y that does Z" — repeated across sources
Google already trusts. There is no switch, and no markup that forces one.

None of 1.2 or 1.3 is directly controllable. Both become *likelier* once
the entity is unambiguous and once instasafe.com is the dominant result for
its own name, which is what 1.1 is blocking.

---

## 2. Not ours to fix in this repo: the tenant subdomains

`*.app.instasafe.io` is the ZTAA platform, not this site. Caddy here serves
`instasafe.com` only (`deploy/Caddyfile`), and nothing on this site links to
a named tenant — the nav's Log in menu points at the bare
`https://app.instasafe.io/`, and the customer domain → tenant table behind
/login is `server-only` and answers one domain at a time. Google found
those hostnames elsewhere: TLS certificate transparency logs publish every
subdomain a certificate is issued for, and customers link their own portal.

**What the platform team has to do**, in this order:

1. **Serve `X-Robots-Tag: noindex, noarchive` on every `*.app.instasafe.io`
   response.** This is the one that works. robots.txt alone does not: a
   disallowed URL that is linked from elsewhere can still be indexed as a
   bare title, which is exactly the failure mode here. Send the header on
   the login page and on every tenant hostname, wildcard, at the edge.
2. **Also add `/robots.txt` with `Disallow: /`** on those hosts, after the
   header is live — not before, or the crawler can never fetch the page to
   see the noindex.
3. **Remove the live URLs now.** Search Console → the `instasafe.io`
   property → Removals → Temporary removal for `wns.app.instasafe.io` and
   any other tenant host that is indexed. Takes hours. It lasts ~6 months,
   which is the window the noindex needs to take permanent effect.
4. **Find the rest.** `site:instasafe.io -www` in Google, and the
   certificate transparency log (`crt.sh/?q=%25.instasafe.io`) for the full
   subdomain list, including ones not yet indexed.
5. **Stop the leak at issuance.** A wildcard `*.app.instasafe.io`
   certificate publishes nothing per-tenant; per-tenant certificates publish
   every customer name in a public, permanently archived log. If tenant
   hostnames are meant to be non-public, the certificate has to be a
   wildcard.

Until step 1 ships, everything else on this page is secondary.

---

## 3. Done in this repo (2026-10-21)

`app/layout.tsx` — the JSON-LD graph was one thin Organization node plus a
SoftwareApplication. It is now three cross-referenced nodes:

- **Organization** with `legalName`, `alternateName`, `logo` (a real
  555×555 PNG at `/brand/instasafe-logo-square.png` — Google will not show
  a panel logo it cannot fetch), `foundingDate` 2012-11, `founder`,
  postal address for the Bengaluru HQ, two contact points, `areaServed`,
  `knowsAbout`, and `sameAs` pointing at LinkedIn, YouTube and G2.
- A one-sentence **definitional description** in the "InstaSafe is a …"
  shape, which is the form the competitor AI Overviews were all built from.
- **WebSite** and an **ItemList of SiteNavigationElement** in the requested
  sitelink preference: MFA first, Book a Demo second, then ZTNA, Platform,
  SSO, Login, Solutions, About.

**Also removed: the published price.** The old SoftwareApplication carried
`price: "2"` / USD / "per user per month" in an `Offer`. That is per-user
pricing in the one format built for machines to quote back verbatim — into
exactly the AI Overview this page is trying to earn — and it contradicts the
standing rule against publishing per-user pricing. Gone.

### The sentence now appears on the pages too

Schema alone is a claim no human reader can see, and Google weighs visible
copy more heavily than markup it cannot corroborate on the page. So:

- **/about-us** carries the sentence **verbatim**, as its own paragraph at
  the top of the hero, with the founding story demoted to a second
  paragraph beneath it. Verbatim because this is the string the LinkedIn,
  Crunchbase and G2 profiles are meant to match.
- **The homepage** carries the same *claims* in plain words, under the
  "Before and after" heading at fold two: Zero Trust security company,
  Bengaluru, 2012, replaces the VPN, one app at a time, identity and device
  checked. The homepage rule forbids jargon, so ZTNA, SSO, posture and
  privileged session recording are named on the deeper pages instead.

That is a deliberate departure from "paraphrase defeats it". What the
entity resolver needs is independent sources asserting the same *claims*;
the matching string matters for the off-site profiles, where there is no
plain-language constraint and no other context to disambiguate. A homepage
that reads like a datasheet would cost more than the markup gains.

Checked in both themes at the narrow pane: 6.65:1 on paper, 7.68:1 dark,
both past AA for 18px body.

**Sitelink order is a preference, not an instruction.** Google builds
sitelinks from its own view of the site's structure and from what people
click. `SiteNavigationElement` is a hint it has historically read and may
ignore. MFA is already first in both the Platform nav pane and the Platform
footer column, which is the stronger signal of the two; the markup now
agrees with it. Nothing makes it binding.

---

## 3b. What the Business Profile actually turned out to be (2026-10-21)

Checked in the manager, signed in as marketing@instasafe.com.

**There is only ONE profile, and it is Bengaluru, not Bhubaneswar.** It is
verified, 4.7 from 14 reviews, 709 customer interactions, ~2,400 search
impressions a month. The "InstaSafe Technologies Bhubaneswar" listing on
the brand SERP, the one categorised *Association*, is **not in this
account** and never was. Justdial lists the Bhubaneswar office under
"Associations" too, which is almost certainly where that category came
from. It has to be claimed separately before it can be corrected.

**The primary category was "Corporate office."** That is what made the
panel read "Corporate office in Bengaluru, Karnataka" — a description of a
building, not of a company. Software company sat underneath it as a
secondary, doing nothing.

**"Computer security service" does not exist in Google's picker here.**
Searching the category field for "security" returns only physical security
(guard service, system supplier, system installation); "computer" returns
only retail and repair. So the intended category is not available, and
Software company is the closest one Google will accept.

**The description field was keyword-stuffed.** An alphabetical list of
about forty terms, with "Multi Factor Authentication", "Multi-Factor
Authentication" and "Multifactor Authentication" as three separate
entries. That is against Google's content policy, it can suppress a
listing, and it spends the one free-text field that could hold the
definitional sentence.

**The address did not match the site.** The profile, ZaubaCorp and Tracxn
all give 2nd Floor, 194, Akruti Chambers, Paramahansa Yoganand Road, Stage
2, Hoysala Nagar, Indiranagar, Bengaluru 560038. The site and the schema
said 62, 9th Main Road, Eshwara Layout. Same pincode, which is why it had
gone unnoticed. Name, address and phone are what an entity resolver uses
to decide two records describe the same company, so a wrong address is
worse than a missing one. The site now carries the profile's version.

---

## 3c. Why the sitelinks went away (checked 2026-10-21)

The old site showed a block of menu-style links under the brand result,
the way Accops and Zoho still do. It shows none now. Four things happened,
and they are not equally to blame.

**1. The site is not the top result for its own name.** Google attaches
sitelinks to the dominant result for a navigational query, and
`wns.app.instasafe.io` is sitting in that slot. This on its own is enough
to explain their absence, and nothing on this list substitutes for fixing
it. Section 2.

**2. The pages that were probably the sitelinks no longer exist.** Twenty
three previously indexed URLs became 308s on 2026-09-06, and seven
WordPress pages answered 404 from 15 August until redirects were added —
Search Console's "Not found" went from about 25 to 61 in that week. Among
the retired set are `/instasafe-zero-trust-pricing` and the three
comparison pages. A pricing page is the single most common sitelink a B2B
brand has; the competitor screenshot that prompted this work shows "Zoho
PageSense Pricing Plans" as a sitelink. Redirecting one to /contact-us
passes its equity but does not hand the sitelink to the destination,
because nobody navigates to a contact page by name. The replacements start
from zero confidence and have had about six weeks.

**3. The advertised corpus is smaller by design.** The build serves 135
URLs and the sitemap advertises 94. That is the right call during a
migration — see lib/indexable.ts — but fewer advertised URLs means fewer
sitelink candidates, and it should be read as a cost that was accepted,
not an accident.

**4. Every internal link on the site is a redirect.** This one is new, and
it is a defect rather than a trade-off. next.config.ts sets
`trailingSlash: true`, so the canonical form of every page carries a
trailing slash, and both the canonical tags and all 94 sitemap entries use
it correctly. But every `href` in the source is unslashed — 82 distinct
internal paths, not one of them slashed — so the homepage's 69 internal
links all answer 308 before they answer 200:

    /multifactor-authentication   308 -> /multifactor-authentication/   200

For a retired page it is worse, because the slash hop lands in front of
the content redirect and the chain is three long again, which is the exact
shape lib/redirects.ts was written to remove from the destination side:

    /instasafe-zero-trust-pricing -> /instasafe-zero-trust-pricing/ -> /contact-us/

Google follows these and passes equity, so this is not why the sitelinks
went; it is a steady tax on crawl budget and a weaker internal-link graph
than the site actually has, at a moment when the link graph is what
sitelinks are rebuilt from.

**Fixed 2026-10-23.** 838 link literals across 115 files now carry the
slash, and the nine page URLs in the JSON-LD graph with them. The
rendered HTML of the homepage, MFA, About, Solutions and Platform pages
contains no unslashed internal page link at all. `trailingSlash` itself
was deliberately NOT touched: flipping it would invalidate every
canonical tag and all 94 sitemap entries currently in the index, which is
a far larger event than the hop it would save.

Three things were left alone on purpose. The `path:` keys in lib/site.ts
and the BESPOKE list in app/sitemap.ts are registry keys, not links —
`loc()` appends the slash when it builds the sitemap, and slashing the
keys would double it. The `alternates: { canonical }` values in each
page's metadata are normalised by Next itself, which is why the live
canonicals were already slashed while the links were not. And asset paths
are untouched: a trailing slash on /brand/instasafe-logo-square.png or
/docs/*.pdf breaks the file. The codemod skipped any path whose last
segment contains a dot, and the diff was checked for exactly that.

**Ruled out:** the navigation is server-rendered. A Googlebot fetch of the
homepage returns all 69 internal links in the static HTML, so the mega
menu being React is not costing anything.

---

## 3d. Getting the menu-style sitelinks back (2026-10-23)

The target is the Accops result: five labelled links with a line of
description each — Career, About Us, HySecure, Digital Workspace, Contact
Us.

**There is no feature to switch on.** Not in Search Console, not in the
Business Profile, not in markup. Google generates sitelinks and has
offered no way to request them since the demotion tool was withdrawn in
2021. Anyone selling "sitelink submission" is selling nothing. What can
be done is to make the choice easy and obvious, and then wait.

**What Accops has that this site does not:**

1. **They are the top result for their own name.** Sitelinks attach to a
   dominant result. Section 2 again, and it is still the whole game.
2. **Their navigation is about six top-level items.** Every one of their
   sitelinks is one of them. This site's mega menu carries roughly eighty
   links across Platform, Solutions, Industries and Resources, so from
   outside there is no small stable set of "the main pages" to choose
   from — there are eighty candidates of equal weight. A flatter top level
   would be the single biggest structural change available, and it is a
   navigation decision, not an SEO one.

   **Asked and declined, 2026-10-23: the menu stays as it is.** Recorded
   here so it is not proposed again as though it were an oversight. The
   mega menu is doing a job the sitelinks are not — it carries fourteen
   solutions, sixteen industries and the whole platform surface to people
   who are already on the site, and no sitelink block would replace that.
   What this costs is listed above; it is a known price, not a defect.
3. **Their sitelink pages are the generic ones.** Career, About Us,
   Contact Us are the pages every visitor looks for by name, which is
   what gives Google the click evidence it picks on. This site has all
   three; they are simply buried deeper in the menu.

**Fixed today, because the audit turned them up:**

Four pages carried the brand twice in the title, because the page set
`title: "X — InstaSafe"` while the layout template appends " | InstaSafe":

    Multi-Factor Authentication (MFA) — InstaSafe | InstaSafe
    Zero Trust Network Access (ZTNA) — InstaSafe | InstaSafe
    Awards & Recognition — InstaSafe | InstaSafe

The careers page spelled the brand "Instasafe", lower-case s, twice in one
title — on the page most likely of all of them to be picked as a sitelink,
since "Career" is the first one Accops gets. Its keyword shape is kept;
only the capital letter changed.

**Left alone, with reasons.** The /platform title is 81 characters and
will be truncated in the SERP, and the /platform and /contact-us meta
descriptions run past 160; both are cosmetic and neither page is a strong
ranker, so they are not worth the risk of editing live metadata. The
"Book a demo" button that points at /contact-us rather than /book-a-demo
is in SplitShowcase, which is only ever rendered in the noindexed
component lab, so it reaches no crawler. Anchor text on the real pages is
already consistent: the nav, the footer and the body all call
/multifactor-authentication "Multi-Factor Authentication".

**Expect months, not weeks.** Sitelinks come back when Google has rebuilt
confidence in the structure, and the clock does not start until the site
is the top result for its own name.

---

## 3e. What sitelinks are actually made of (measured 2026-10-30)

Section 3d guessed that sitelinks come from the top-level navigation. That
was wrong, and the way it was arrived at was wrong too: the SERP was read
in a narrow, signed-out browser pane, and Google drops the sitelink block
at narrow widths. A full-width signed-in view shows both miniOrange and
Scalefusion carrying a six-link block. The guess was built on a layout
artefact.

What they actually carry:

    miniOrange   Careers · About Us · Identity and Access Management ·
                 Single Sign-On (SSO) Solution · Product Datasheets
    Scalefusion  Mobile Device Management · Download Scalefusion Agent ·
                 About Us · Scalefusion Account · Scalefusion Pricing

"Download Scalefusion Agent", "Scalefusion Account" and "Product
Datasheets" are not top-level navigation on either site. What the set has
in common is something else: every one is a page a visitor arrives
intending to reach. Download the agent. Sign in. See the price. Find a
job. That is the pattern, not the menu.

**Where the two halves come from, fetched and compared:**

| page | its own title tag | label Google showed |
|---|---|---|
| miniorange.com/career/ | `Openings` | **Careers** |
| scalefusion.com/about-us | `About Scalefusion` | **About Us** |

So the **label is not the title tag**. Google substitutes a short generic
navigational word, which tracks the anchor text a site uses to link the
page rather than the title it gives it.

The **description usually is the meta description, verbatim**. miniOrange's
careers description begins "Be a part of our enthusiastic and fast growing
team and get an opportunity to work with..." and the SERP prints "Be a
part of our enthusiastic and fast growing team and get an ...". Same for
its About page. Three of the five checked matched exactly; on the two that
did not, Google substituted a generic sentence of its own, which is what it
does when it judges the supplied description unhelpful.

That matters because it splits the problem in two: the line under each
link is fully ours, while which pages get chosen and what they are called
is not.

**A separate mechanism, often mistaken for the same thing.** The
Scalefusion block that started this was under "Sponsored Results". Those
are Google Ads sitelink assets: hand-written, four to six per ad, live
within hours of approval, and nothing to do with the organic block.
JumpCloud was buying Scalefusion's brand name on the same page and showing
its own inline sitelinks underneath. See section 5.

---

## 5. The plan, fastest first

### Today, and fully ours: a brand-term ad

A Google Ads campaign on "instasafe" and its misspellings, carrying
sitelink assets. This is the only path where the links are written by us
rather than chosen by Google, and the only one that can be live this week.
It also solves the ranking problem sideways: an ad sits above the organic
results, so instasafe.com appears above the tenant login host without
waiting for that host to be deindexed.

Four assets minimum, six better. Each needs its own landing page, and the
policy expects those pages to be substantially different from one another,
which these are:

    Book a Demo                 -> /book-a-demo/
    Multi-Factor Authentication -> /multifactor-authentication/
    Replace Your VPN            -> /zero-trust-network-access/
    Find Your Login Page        -> /login/
    Platform Overview           -> /platform/
    About InstaSafe             -> /about-us/

Two constraints worth knowing before writing them: two assets with the
same or near-identical text means only one of them serves, and sitelinks
should not be scheduled differently from the ads. Budget on own-brand
terms is small because almost nobody else bids on it — though JumpCloud
bidding on "scalefusion" is a reminder that a competitor can start any
day, and a brand campaign is the defence against that too.

### Weeks, ours to control: the descriptions

Because sitelink descriptions are lifted from the meta description, the
candidate pages' descriptions should be written as if they will appear
under a link, because that is where they will appear. Measured today:

    /careers/          141 chars   fine
    /book-a-demo/      147 chars   fine
    /about-us/         156 chars   fine
    /resource-center/  161 chars   borderline
    /login/            175 chars   will truncate
    /contact-us/       204 chars   will truncate badly

The first clause has to carry the meaning, since everything past roughly
160 characters becomes an ellipsis.

### Weeks: make the anchor text the label we want

Since the label tracks anchor text rather than the title, the words used
to link these pages should be the words we want printed: Careers, About
Us, Pricing, Login. Nav and footer already agree with each other; what is
missing is that several of these pages are barely linked at all.

### A pricing page, and the stale one already live

"Scalefusion Pricing" is one of their six. Pricing is among the most
reliable sitelinks a B2B brand gets, because it is one of the few pages
people navigate to by name. The position here is worse than not having
one.

`https://instasafe.com/pricing/` **answers 200 right now**, with
`index, follow`, a self-canonical, the title "InstaSafe Pricing |
Per-User, No Hardware" and a meta description reading "Modular per-user
pricing: SSO, MFA, or the full Zero Trust platform." It is linked from
nowhere on the site, appears in neither lib/site.ts nor lib/indexable.ts
nor the sitemap, and no current build produces it. It is a stale artefact
of an older export still sitting on the production box, and it publishes
per-user pricing, which the brand rules say never to do. Meanwhile
`/instasafe-zero-trust-pricing` redirects to /contact-us rather than to
it.

This needs a decision rather than a task: delete the stale file, or
replace it with a real "how InstaSafe is priced" page that names no
per-user number, link it from the nav and footer, add it to the sitemap,
and point the old pricing URL at it instead of at /contact-us.

### Months, and still blocked on someone else

Being the top result for the brand name. Nothing above substitutes for it,
and section 2 is unchanged except that it is now worse. As of 2026-10-30
the brand SERP carries **two** tenant login hosts, not one:
`wns.app.instasafe.io` at the top and `ssfl.app.instasafe.io` further
down. A second customer is now disclosed by the same mechanism, which is
what section 2 said would keep happening until the `X-Robots-Tag` lands.

**One thing did improve.** There is now an AI Overview for "instasafe",
where on 2026-10-21 there was none: "InstaSafe is a cloud-based
cybersecurity company that provides Zero Trust Network Access (ZTNA) and
Secure Access Service Edge (SASE) solutions as a modern replacement for
traditional corporate VPNs." One observation does not prove the entity
work caused it, but that sentence has the shape the Organization
description was written in.

---

## 6. The pricing page, and every other sitelink candidate

### 6.1 Pricing: build it, do not delete it and do not redirect it

Three options, and the two obvious ones are both wrong.

**Deleting the stale file** throws away a URL people type on purpose.
"instasafe pricing" is a query that exists, it is one of the handful of
brand-modifier searches every B2B company gets, and it is one of the six
links Scalefusion earns. Removing the page does not remove the demand; it
removes the only answer we control.

**Redirecting to /contact-us**, which is what `/instasafe-zero-trust-pricing`
does today, is worse than it looks. Someone searching the price has a
specific question, and a contact form does not answer it. It does not even
acknowledge it. The page they land on opens with "Reach the InstaSafe
team", which reads as though they arrived by accident. A redirect also
guarantees Pricing can never become a sitelink, because the destination is
a contact page and nobody navigates to a contact page by the word
"pricing".

**Build the page.** It does not need a number to be worth having, and the
rule against publishing per-user pricing is not a rule against discussing
how pricing works. Those are different things, and enterprise security
vendors routinely do the second without the first. What a buyer actually
needs before a call is the shape of the deal: what is being licensed, what
moves the figure up or down, what is included so they do not discover an
appliance charge later, and what the next step is.

The existing stale page has to go either way, because its title says
"Per-User, No Hardware" and its description says "Modular per-user
pricing", which publishes the licensing model as a headline. That is the
part the rules actually reach. Replace the file rather than leave it.

**Draft copy, to be reviewed before it ships.** Nothing here states a
rate.

> **How InstaSafe is priced**
>
> Straight answer: it depends on how many people you are protecting and
> which parts of the platform you turn on. There is no appliance to buy
> and no per-gateway charge, so the quote you get is the cost of the
> thing, not the cost of the hardware it runs on.
>
> **What the figure is built from**
>
> *People, not devices.* Licensing follows the people who need access.
> Someone who works from a laptop, a phone and a desktop is one of them,
> not three.
>
> *What you switch on.* ZTNA, single sign-on and MFA, privileged session
> recording, endpoint controls and the secure browser are separate
> modules. Most customers start with one problem and add to it.
>
> *Term.* Annual commitments cost less than monthly ones, and multi-year
> less again.
>
> **What is already included**
>
> Every deployment gets the full policy engine, all six MFA methods, the
> twenty-five device posture checks, SIEM export and the audit trail.
> These are not a higher tier. A smaller deployment is a smaller
> deployment, not a weaker one.
>
> **What happens next**
>
> Tell us roughly how many people and which of those modules matter, and
> you get a written quote. If you are comparing us against a VPN renewal
> or another ZTNA vendor, say so and the quote will be laid out so you can
> compare it line by line.
>
> [ Get a quote ]  [ Book a 45-minute walkthrough ]

**Wiring, once the copy is approved.** Serve it at `/pricing/`, which is
the URL already indexed and already answering 200. Point
`/instasafe-zero-trust-pricing` at `/pricing/` instead of at
`/contact-us/`, so the old pricing URL's equity lands on a pricing page.
Add `/pricing` to lib/site.ts and to SHIPPED in lib/indexable.ts so it
enters the sitemap, which it is currently absent from. Link it from the
nav and the footer with the anchor text "Pricing", because the label
Google prints tracks the anchor text.

### 6.2 Every candidate link, and what each one needs

Counted across the source today. "nav" and "footer" are appearances in
iz-nav-data.tsx and iz-footer-data.ts.

| page | links | nav | footer | what it needs |
|---|---|---|---|---|
| /book-a-demo/ | 80 | 0 | 0 | nothing structural; it is everywhere as a button |
| /zero-trust-network-access/ | 48 | 1 | 1 | nothing |
| /platform/ | 39 | 3 | 1 | nothing |
| /multifactor-authentication/ | 23 | 1 | 1 | nothing |
| /contact-us/ | 22 | 1 | 1 | shorten the 204-character description |
| /resource-center/ | 15 | 3 | 1 | nothing |
| /careers/ | 7 | 1 | 1 | more body links; it is a strong sitelink elsewhere |
| /about-us/ | 5 | 1 | 1 | more body links |
| **/login/** | **2** | **0** | **0** | **the big one, below** |
| /pricing/ | 0 | 0 | 0 | build it, then nav and footer |

### 6.3 /login is two links, and the nav sends people to the tenant hosts

This is the most valuable fix on the list and it connects straight back to
section 2.

`/login/` — the page that answers "where do I sign in" for every customer
— is linked twice in the entire codebase, and from neither the nav nor the
footer. Meanwhile the nav's Log in menu points at
`https://app.instasafe.io/` and `https://core.instasafe.com/`.

So the site's own navigation sends Google and every visitor to the portal
domain, and `/login` is left with almost no internal support. "instasafe
login" is a real query; Google currently answers it with
`wns.app.instasafe.io`. We are not merely failing to compete for it, we
are pointing at the competitor, and the competitor is our own customer's
hostname.

Put `/login/` first in the Log in menu, labelled "Find your login page",
above the two portal links, and add it to the footer with the anchor text
"Login". That gives the page the internal support it has never had, gives
Google a page on instasafe.com to answer the login query with, and reduces
how much the site itself argues for the portal domain. It costs two
entries in two data files.

---

## 4. Off-site, in priority order

Everything here is someone's account, not a deploy.

1. **Fix the Google Business Profile.** "InstaSafe Technologies
   Bhubaneswar" is categorised *Association*. Claim it, set the category to
   *Software company* or *Computer security service*, and make the
   **Bengaluru HQ** the primary listing with Bhubaneswar as a branch. A
   mis-categorised local listing is actively competing with the company
   entity for the panel slot.
2. **Create a Wikidata item.** Free, same day, no notability bar as high as
   Wikipedia's: company, founded 2012, Bengaluru, industry computer
   security, official website, LinkedIn and Crunchbase identifiers. This is
   the single cheapest entity signal and it is how Google learns "InstaSafe
   *is a* cybersecurity company" rather than "a word on a website".
3. **Make the external profiles agree.** The LinkedIn About, Crunchbase,
   G2 vendor profile and the company's own /about-us should open with the
   *same* sentence as the schema description. Corroboration across
   independent sources is the mechanism; paraphrase defeats it.
4. **Claim the G2 and Gartner Peer Insights profiles** and keep the
   category consistent (ZTNA). Both are sources AI Overviews cite for this
   category.
5. **Wikipedia is a later problem.** It needs independent, substantial
   press coverage — not a page someone writes. Zscaler's panel is as strong
   as it is because of its Wikipedia article. Treat it as the output of PR
   over quarters, not a task.
6. **Brand-term paid search.** Not a fix for any of the above, but while
   `wns.app.instasafe.io` outranks the site, a cheap brand-term ad puts
   instasafe.com at the top of the page the same day.

---

## 5. How to tell whether it worked

- `site:instasafe.io -www` returns nothing. (1–3 weeks after the noindex.)
- A brand search returns instasafe.com first, with sitelinks.
- Rich Results Test on instasafe.com parses the Organization node with a
  logo and no warnings.
- The panel, if one appears, says what the company does rather than listing
  an office. This one can take months and may not happen at all.
