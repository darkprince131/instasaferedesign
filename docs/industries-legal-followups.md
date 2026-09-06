# Industry pages — claims dropped or softened, for the legal pass

**Built:** 2026-09-01 · **Source:** `docs/content/InstaSafe_Content_Master_Vol3_Industries.md`
**Where the copy lives:** `components/izpages/industries/industries-data.tsx`

Vol3 carries `[CONFIRM …]`, `[SOURCE NEEDED]`, `[Legal review …]` and
`[Guardrail …]` markers through its draft. None of them render. Where a
marker flagged a claim as unverified, **the claim itself was dropped, not
just its bracket** — a softened sentence with the warning removed is the
worst of both outcomes, because it ships the risk and loses the flag.

This file is the record of what came out. It is the hand-off to the legal
pass: work down it, and when a claim is cleared, restore it in
`industries-data.tsx` **and strike it here**. A stale version of this file
is worse than none, for the same reason the footer's honesty paragraph
says so.

---

## 1 · Dropped entirely

| # | Page | Claim as Vol3 wrote it | Why it is out | What renders instead |
|---|---|---|---|---|
| 1 | BPO | `[DoT/OSP framing — CONFIRM current status with legal]` in the regulatory strip | Flagged as status-unknown. OSP registration rules changed materially and citing a stale framing on a compliance strip is the worst place to be wrong. | The strip runs Client-contractual controls · PCI DSS · DPDP Act · Per-seat attribution. No telecom-licensing reference anywhere on the page. |
| 2 | Healthcare & Pharma | "the vendor-access channel — **the classic path in healthcare incidents** `[SOURCE NEEDED]`" | An incident-attribution statistic with no source. Cannot ship as fact. | "the vendor-access channel is usually the least governed part of the estate" — an observation about governance, not a claim about breach causation. |
| 3 | Energy & Utilities | `[NCIIPC framing — CONFIRM citable references with legal]` in the regulatory strip | Naming a national critical-infrastructure body without a cleared citation. | Strip is CEA cyber security guidelines · CERT-In directions · ISO 27001. |
| 4 | Government & PSU | `[MeitY/sector-specific frameworks — CONFIRM citable set with legal]` | Same: an uncleared framework list on a compliance strip. | Strip is NIST SP 800-207 alignment · CERT-In directions · DPDP Act. |
| 5 | Manufacturing | "sector advisories `[CERT-In references — legal review]`" | The CERT-In reference here was flagged specifically, unlike Government and Energy where it was not. | Strip is DPDP Act · ISO 27001 · Customer-contract IP protections. |
| 6 | Education | "UGC/institutional IT norms `[CONFIRM citable set]`" | Uncleared. | Strip leads on DPDP Act and minors' data; the remaining rail cells are that page's own capability facts (see §4). |
| 7 | Banking | SEO meta: "**500,000+ endpoints secured**" | Vanity number — `docs` rule bans endpoint, user and customer counts. | Meta ends at "complete audit trails." |
| 8 | Government & PSU | Scale FAQ: "**500,000+ endpoints** in production across the customer base" | Same rule. | "The architecture is software rather than appliance-bound, so capacity is added by provisioning rather than by racking hardware." The architecture point was the useful half; the count was not. |
| 9 | Education | Rollout FAQ: "**30,000 students**" | Same rule. | "population scale" / "at population scale". Also removed from the hero sub, which Vol3 wrote as "30,000-user campuses". |
| 10 | IT / ITES | "several clients accept exactly this evidence pattern `[no named-client claims]`" | Unverifiable and unattributable as written — how many clients, and accepted for what. | "the evidence pattern clients ask for", stated as what the controls constitute rather than as who has signed off on them. |
| 11 | Banking | Rollout FAQ: "`[CONFIRM typical timeline — Shiba]`" | A timeline promise with no verified basis. | The answer describes the *shape* of rollout (staged by group, alongside existing infrastructure, posture mirroring your endpoint standard) and promises no duration. |
| 12b | Healthcare & Pharma | Regulatory strip: "**GxP-adjacent audit expectations**" `[Legal review — especially any GxP phrasing]` | Vol3 singles out the GxP wording for review. GxP is a regulated-manufacturing term of art; "GxP-adjacent" asserts a relationship to that regime without saying which practice or which authority, and it sat in the loudest strip on the page. Caught on the second pass, after the plate hero moved the strip into the hero rail. | Strip runs DPDP Act · health data · HIPAA where applicable · Least privilege · Vendor access recorded · Audit trails. **If legal clears specific GxP phrasing, it goes back in `industry-hero-data.ts` (`proof`) and `industries-data.tsx` (`reg`) — both, or the hero rail and the fallback strip disagree.** |
| 12 | IT / ITES | Related: **Geofencing** | Not a claim — there is simply no route. Nothing in `lib/site.ts`, `lib/site-ia.ts` or `app/` serves it, and the prebuild link audit fails on dead links. | Dropped from the rail; Endpoint Controls takes the slot and covers the same ground. Geofencing is still described in the page body. |

## 2 · Softened, not dropped

| # | Page(s) | Marker | How it reads now |
|---|---|---|---|
| 13 | Banking, Government & PSU, Energy & Utilities | Deployment / residency: `[CONFIRM — Sachin/legal before publishing commitments]`, and on Government "this is the make-or-break question here; **do not improvise**" | One shared sentence, written once in `industries-data.tsx` as `DEPLOYMENT_ANSWER` so the three pages cannot drift apart: *"Deployment model and residency options are covered in a demo — cloud, on-premise or hybrid, with the split-plane design keeping application data on your own paths in every one of them."* It commits to nothing about jurisdiction, hosting party or data location. **This is the highest-value item on this list** — Vol3 says it decides these evaluations, and the page currently declines to answer it. |
| 14 | Energy & Utilities | Connectivity FAQ: `[CONFIRM offline/latency behaviour specifics — Product]` | "Sessions are lightweight and the access decision is made at connection rather than requiring a constant heavy channel. Behaviour at specific latency and connectivity profiles is worth walking through against your actual sites." No numbers, no offline-mode claim. |
| 15 | Education | Minors' data FAQ: `[legal review for specific claims]` | Answered with the general posture only — least-privilege scoping and audit — plus an explicit hand-off: "Specific institutional obligations are worth walking through directly." |
| 16 | Government & PSU | Sovereignty row: `[CONFIRM — Sachin]` | Describes the mechanism (split-plane data paths, geofencing) and says deployment-model specifics are put on the table early. No deployment commitment. |
| 17 | Banking, Fintech, NBFC, Insurance, Manufacturing, Healthcare | `[Legal review]` on the regulatory strips generally | Framework and regulator **names** are retained; no clause-level mapping is asserted anywhere on any page. Banking's FAQ routes mapping questions to the Trust Center, which Vol3 says owns them. Everything on these strips is a name, not a compliance claim. |
| 18 | Fintech | Bank-partner FAQ: `[no specific-partner claims]` | "materially shortening review cycles" became "usually the part that sends a questionnaire back for a second round" — a statement about what the section does, not about outcomes achieved with named partners. |

## 3 · Guardrails honoured (nothing to clear — do not reintroduce)

| # | Page | Guardrail | Status |
|---|---|---|---|
| 19 | IT / ITES | "The Virtual ODC" — `[Guardrail: no screenshot-block claims]` | Held. The page claims watermarking, clipboard control, download control, session recording and geofencing. It does **not** claim screenshot blocking. |
| 20 | Manufacturing, Energy & Utilities | "Honest scope" — must be explicit on the page | Held, and given its own bordered aside in the body rather than a footnote. Both pages state that InstaSafe governs user-to-application access, is not an OT/ICS network-segmentation product, and makes no OT-protocol claims. The same sentence is repeated in each page's FAQ and in its proof wall, because it is an asset with this audience rather than a disclaimer. |
| 21 | Fintech | Database engines — "GA engines; beta/alpha stated" | Held. The page says engine coverage "is stated per engine — GA, beta and alpha are labelled rather than blurred," and asserts no blanket support. |
| 22 | All eleven | `docs/no-index-numbers-rule.md` | Held. Vol3 numbers its outcomes 01/02/03; `IzOutcomes` renders them unnumbered. |

## 4 · Testimonials — two of four cleared quotes could not be found

Vol3's appendix assigns one of four cleared G2 quotes per page and says
"no inventions". Two of the four exist in this repository verbatim and are
used unchanged. Two could not be located in the repo or in any content
master, so **five pages render no testimonial at all** rather than a
near-miss.

| Slot | Vol3 descriptor | Assigned to | Status |
|---|---|---|---|
| T1 | ISG / IS Audit | Banking, Government & PSU, Energy & Utilities | ✅ Found — `components/sections/SocialProof.tsx`, Ranjith P., Chief Manager, ISG & IS Audit. Renders. |
| T2 | VP, cloud/ERP | Manufacturing, IT / ITES | ❌ **Not found.** No quote anywhere speaks to cloud or ERP from a VP. The nearest is a VP, IT Infrastructure & Governance whose quote is about VPN setup and support — a different claim. **Both pages render no testimonial.** |
| T3 | diverse workforce | BPO, Education, Insurance | ❌ **Not found.** Nothing in `IzReviewWall` or the masters speaks to a diverse or mixed workforce. **All three pages render no testimonial.** |
| T4 | retail / cloud adaptability | Fintech, NBFC | ✅ Found — `components/home2/IzReviewWall.tsx`, Vaibhav S., Assistant Consultant. Renders. |
| — | *(none assigned)* | Healthcare & Pharma | Vol3's appendix assigns T1–T4 across ten pages and leaves Healthcare & Pharma out. Not an oversight on this build — the page renders no testimonial because none was ever assigned to it. Worth deciding which slot it should take. |

So **six of the eleven pages carry no testimonial**: five because T2 and
T3 are missing, and Healthcare & Pharma because Vol3 never assigned it a
slot.

To fill T2 and T3: supply the cleared quote text, the designation, and the
slot, and add it to `CLEARED_QUOTES` in `industries-data.tsx`. The five
pages pick it up with no other change. **Do not fill these by choosing the
nearest-sounding review from the wall** — the assignment is by cleared
quote, and "close enough" is exactly how an uncleared quote ships.

## 5 · Regulatory strips topped up with capability facts

Four pages' Vol3 strips lost entries to §1 and were left with too few
cells to fill the hero's proof rail (Education was down to one). Those
strips lead with every regulator name Vol3 cleared, then continue with
**capability facts already stated elsewhere on the same page** — no new
claims, no regulators that were not in Vol3.

- **Education** — DPDP Act · Minors' data in scope · Campus-scale access · Exam-grade isolation · BYOD governed
- **NBFC** — RBI Master Directions (NBFC) · DPDP Act · ISO 27001 · Vendor access time-boxed · MFA everywhere
- **Manufacturing** — DPDP Act · ISO 27001 · Customer-contract IP protections · OT / IT segmented · Sessions recorded
- **Energy & Utilities** — CEA guidelines · CERT-In directions · ISO 27001 · Vendor JIT access · Every action recorded

If legal clears the UGC set for Education or the NCIIPC framing for
Energy, those names go back at the front of their strip and the
capability cells drop off the end.

---

# The five 2026-09-05 verticals — a second source, the same rules

**Built:** 2026-09-05 · **Source:** the twelve old Zoho campaign landing
pages (`instasafe.zoholandingpage.com`, extracted 05 Sep 2026) plus the
seven old case studies.
**Pages:** `/industries/logistics`, `/industries/real-estate`,
`/industries/retail`, `/industries/saas`, `/industries/b2b-ecommerce`.

The landing pages are marketing copy that was never held to the guardrails
this site runs on, so this section records what came out of them on the way
in. Two of the twelve were not rebuilt at all: `/Payment/` is
content-identical to the fintech page already live, and `/IPO/` describes a
financing moment rather than a sector.

## 6 · Vanity numbers dropped (docs rule — do not restore)

| Number | Landing page | What carries the argument now |
|---|---|---|
| 12 million+ shipments a day; 500 districts | Logistics | "shipment volumes that never pause"; "warehouses, hubs and franchise sites" |
| Among the five largest developers in south India; 2 megacities | Real Estate | dropped without replacement — the page argues from the access problem |
| Hundreds of storefronts; thousands of employees | Retail | "the estate grows faster than the team that has to secure it" |
| 1.6M+ MSMEs selling on B2B platforms; 40% increase since 2023; 35,000+ pin codes; Tier-2/3 = 62% of volume; 80% of B2B interactions digital | B2B E-commerce | the same claim qualitatively: "most B2B buying now starts in a browser", "digital procurement long ago stopped being a metro phenomenon" |
| Go live in under 30 days | B2B E-commerce | the FAQ answers with the mechanism (a group membership and a tile set, no hardware, no firewall change) and explicitly hands the calendar back to the customer's approval process |

The B2B market statistics carried **no citation anywhere in the source**.
They are not softened, they are gone: a vaguer number is still a number
nobody can stand behind. If a sourced figure turns up, it goes back as a
figure with the source beside it.

The customer counts that were doing real work still exist — on the case
studies, gated behind `metrics[].cleared: false`, where nothing renders
them until someone clears them.

## 7 · Testimonials — nothing lifted off a landing page

- **Logistics** and **Real Estate** carry real, unattributed customer
  quotes on their landing pages. Those quotes are already on the two case
  studies (`Zero-trust-for-logistics`, `Zero-trust-for-real-estate`), which
  is where a quote with a customer behind it belongs. They are **not**
  repeated on the industry pages.
- **SaaS** (and BFSI, Payment, IPO) carried a boilerplate paragraph
  presented as a quote — "Organizations using InstaSafe's Zero Trust
  platform benefit from…". That is not a testimonial and is not used.
- **Manufacturing's** "CISO, Leading Fertilizer & Chemical Manufacturing
  Company" attribution does not appear in the case study it was drawn
  from. Not used, and not to be reintroduced.

Assignments made from the two cleared quotes that exist:

| Page | Quote | Why |
|---|---|---|
| Retail | **T4** | The quote names the sector — "I would recommend InstaSafe for any company in the retail sector" — and its subject, adaptability to expanding cloud environments, is the retail page's own argument. |
| SaaS | **T1** | "A natural extension of our own network. No latency complaints, and we scaled it fast." Latency and scale are the two things the SaaS page is about; the fit is the substance, not the sector. |
| Logistics, Real Estate, B2B E-commerce | none | Neither cleared quote speaks to a distributed physical estate, a field workforce or a partner portal. `testimonial` is left undefined and the section omits itself. |

## 8 · Frameworks NOT cited (declined on purpose)

- **RERA** on real estate. It governs project registration and disclosure,
  not information security. Citing it would be a category error a
  regulated buyer would notice.
- **PCI DSS as a blanket claim** on retail and B2B. The strips say "PCI DSS
  **where card data is in scope**", and the retail page's honest-scope note
  states plainly that this is not a payment-terminal or CDE product.
- **"RBI, GDPR, ISO compliant"** and **"Make-in-India, data residency
  met"** from the B2B landing page. Compliance is not a property InstaSafe
  can assert on a customer's behalf, and residency is answered by the
  shared deployment answer rather than promised in a strip.
- **No named regulator invented** for retail, SaaS or B2B: their strips
  carry DPDP, ISO 27001, SOC 2 expectations and contractual controls,
  which is what is actually true of those buyers.

## 9 · Source bugs not propagated

- The ITES landing page says "Internet Access"; the case study behind it
  says **Intranet** access. The correct word is used wherever this comes up.
- The Manufacturing landing page's Solutions intro references "the NBFC's
  field operations", copied from the NBFC page. No phrasing was carried
  across from that block.
- The real-estate landing page claims "secure access of a single AutoCAD
  licence by multiple personnel with a single login". That is a statement
  about someone else's licence agreement, not about our product. The page
  says what is true — the licensed workstation is published and reached
  over a governed session — and the FAQ hands the licensing question back
  to the software vendor's agreement.

## 10 · Still open

- **No plate hero art** for any of the five. They render the scaffold hero
  plus the static regulatory strip, exactly as healthcare-pharma does.
  First thing to fix when the next batch of plates is drawn.
- **Retail, SaaS and B2B have no customer proof of their own.** Retail
  borrows the confectionery ERP story (`Zero-trust-for-ERP-Access`), which
  genuinely covers retail-chain stores reaching a cloud ERP; SaaS and B2B
  argue entirely from platform capability. If anonymised stories exist for
  either, they are the strongest thing those two pages could gain.
