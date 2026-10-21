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
