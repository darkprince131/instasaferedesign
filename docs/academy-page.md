# /academy — InstaSafe Academy

Built 2026-11-18. The reason it exists is the SBI cybersecurity
empanelment RFP (Category A, Appendix-B1), which asks a bidder to show
training capability. What it IS, though, is a vendor academy page in the
shape Zscaler, Quick Heal and every other security vendor runs one:
learning paths, a catalogue, a certification ladder, labs.

That distinction is the whole design note. The first build mapped the
evaluation sheet section for section — role rosters for SOC analysts and
auditors, boardroom crisis sessions, a workshop grid of quantum and
GenAI and fintech fraud — and read exactly like what it was. The rewrite
threw all of it out and replaced it with the product the Academy
actually teaches. The RFP criteria are still answered (see the table
below), but by a page a customer would want to read.

## Files

| What | Where |
| --- | --- |
| Route, metadata, schema | `app/academy/page.tsx` |
| Page body | `components/izpages/academy/AcademyPage.tsx` |
| Left sidebar (contents rail) | `components/izpages/academy/AcademyRail.tsx` |
| Sheet | `components/izpages/academy/academy.css` |
| Hero | reused from `components/izpages/careers/careers.css` (`czr-hero--shot`) |

## Layout

The hero is the /careers office photograph pair, imported rather than
copied, so the two company pages open on the same room. This page adds
`izac-hero`, its own scrim: the careers ramp was measured for a shorter
copy block, and this hero carries two buttons and a badge row, so the
background is held opaque to 58% of the frame (80% on phones) and fades
after. Re-measure if the copy block grows again.

One rail trap worth keeping written down: `.izac-rail a` as a bare
descendant selector also matches the catalogue button at the foot of
the rail, which turned that button into the rows' two-column icon grid
and collapsed it to a 30px pill with the label wrapped inside. The row
rules are scoped to `.izac-rail ul a`, and the button carries
`white-space: nowrap`.

Below the hero: a two-track grid, rail left, sections right — GitLab's
solution-page pattern. The rail is sticky and does NOT scroll inside
itself; an early version with `overflow-y: auto` gave the page a second
scroll area that swallowed the wheel. Seven rows fit any laptop. If the
list grows past the viewport, shorten the list rather than restoring the
scrollbar. Below 1024px the grid collapses and the rail becomes a
contents block above the body; below 640px that block is one column.

## Sections

`#overview` · `#paths` · `#certifications` · `#formats` · `#labs` ·
`#who` · `#enrol`

Learning paths are product-led, not role-led: zero trust foundations,
platform administrator, deployment engineer, identity/MFA/SSO, browser
and endpoint controls, audit and reporting.

## The certification ladder

Three tiers, our own programme, nobody else's accreditation:

| Tier | Proves | Exam |
| --- | --- | --- |
| InstaSafe Certified Associate | operating the platform | 60 min, online, multiple choice |
| InstaSafe Certified Professional | deploying and running it | 120 min, online proctored, with a lab task |
| InstaSafe Certified Expert | designing it | lab exam plus design defence |

Plus four stackable specialist badges: MFA and SSO, Secure Enterprise
Browser, device posture and binding, government and air-gapped
deployment. Stated facts: proctored at Professional and Expert, one free
retake then a cooling-off period, certificates verifiable on request,
valid two years.

The section ends at the platform: an "Enrol on the learning platform"
button beside a line saying what is on the other end of it. The ladder
describes three credentials, so it has to offer the one link that acts
on them rather than sending the reader back to the hero.

**None of this exists on the platform yet.** The names, the exam formats
and the validity period are commitments made on a web page, so they need
a sign-off before the page goes live and a build-out behind it. That is
the single biggest open item on this page.

## Where the courses live

Every enrolment path ends at <https://instasafe.trainercentralsite.com/>.
The page names no individual course, so the catalogue can fill up and
change without a site edit. It was empty the day the page shipped.

## RFP Category A, answered without saying so

| Appendix-B1 parameter | Marks | Where |
| --- | --- | --- |
| Organization profile, financial strength | 10 | Bid enclosure, not a page item |
| Five years' training experience | 15 | Work orders and completion certificates in the bid |
| BFSI training experience | 10 | Bid enclosure |
| Certified trainers | 15 | Trainer CVs and certificates in the bid; the page says the engineers who build the platform teach it |
| Training infrastructure, labs, simulation | 10 | `#labs` |
| Executive / leadership training | 15 | Bid enclosure (was a page section, removed as too obviously RFP-shaped) |
| Emerging technology training capability | 15 | `#paths`, `#certifications` |
| Client references | 5 | Bid enclosure |
| Presentation / demonstration | 5 | Not a web page |

The trade is deliberate and the user's call: a page that reads as
marketing, with the evidence that is genuinely document-shaped moved
into the bid where it belongs.

## Claim discipline

- **No client is named**, and no delivery history is claimed on the
  page. Sector-level phrasing was on the first draft; the rewrite drops
  the track-record section entirely.
- **No third-party credential is claimed.** The page does not say CISSP,
  CISM or CEH anywhere. InstaSafe is not an authorised training centre
  for any of them, and the earlier "exam-aligned preparation" wording
  invited the question.
- **No vanity numbers.** No learner counts.
- **No lab photography placeholders.** Photographs go in the brochure
  and the proposal annexures.

## Wiring

- `lib/indexable.ts` — `/academy` is in `SHIPPED`, which is what lets
  the footer link it (the prebuild link audit gates on that list).
- `app/sitemap.ts` — `/academy` is in `BESPOKE`.
- `components/home2/iz-footer-data.ts` — **Company** column, under
  Partner Program, beside Careers.

## Open items

- Certification programme: names, exam content, proctoring, badge
  issuance. The page promises it; nothing behind it exists yet.
- Courses on TrainerCentral. The catalogue link is live and empty.
- `/careers` is missing from `app/sitemap.ts`'s `BESPOKE` list, so a
  live indexed URL is not being advertised. Found while wiring this
  page, not fixed here.
