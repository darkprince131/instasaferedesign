# Case studies — build spec (phase 1, 2026-09-04)

Decision record: `docs/case-studies-plan.docx` (option C: standalone story pages at the EXISTING URLs + a filterable hub + cross-links). This file is the build contract.

## Sources
Old pages: `D:\InstaSafe old website\instasafe-website\src\pages\case-studies\*.jsx` (title, About the company, challenge/solution/benefit bullets are in `src/site-data.jsx` as `case1Data`…`case7Data`: case1 = BPM/IT sector, case2 = ERP snacks, case3 = logistics, case4 = bank mail server, case5 = fertiliser SAP, case6 = real estate, case7 = insurance PSU on-premise). Quotes are in the page files. Current stubs: `lib/site.ts` (`caseStudies` list + `/case-studies` PageDef, kind "industry").

## Routes (unchanged, case-sensitive)
/case-studies · /case-studies/Zero-trust-for-banking · /case-studies/Zero-trust-for-IT-sector · /case-studies/Zero-trust-for-logistics · /case-studies/Zero-trust-for-real-estate · /case-studies/Zero-trust-for-SAP-Access · /case-studies/Zero-trust-for-ERP-Access · /case-studies/Zero-trust-On-Premise-for-Government-enterprises (seventh; add to `lib/site.ts` so it resolves; NOT added to SHIPPED yet).

## Story body (data-driven, one renderer)
```ts
type Story = {
  path; slug; sector: SectorKey[]; useCases: UseCaseKey[];
  headline: string; highlight?: string;          // outcome-led, no numbers
  summary: string;                                // one sentence
  profile: { sector: string; footprint: string; geography: string; deployment: "cloud" | "on-premise" | "hybrid"; products: { label; href }[] };
  situation: string[];                            // 2–3 plain paragraphs (About + challenge)
  inTheWay: { k: string; text: string }[];        // challenge bullets → IzKeyedList grid
  putInPlace: { k: string; text: string; href?: string }[];   // solution bullets → IzKeyedList rail, each linking to a platform page or docs
  outcomes: { tag; title: string[]; accentFrom?; sub; artifact: ArtifactSlug; side; items: [Outcome,Outcome,Outcome] };
  metrics?: { label: string; value: string; cleared: boolean }[];  // old-site figures, cleared:false → NOT rendered
  quote: { text: string; role: string; org: string };            // org = sector descriptor, never a name
  related: RelatedLink[];                         // industry page + two solution pages
  docs: { label; url }[];                         // from lib/docs-map.ts style, 2 cards
  cta: { title; emphasis?; sub };
};
```
Sections in order: hero band (sector chip · headline · summary · profile card on the right) → situation (prose, max 62ch) → in the way (keyed grid) → put in place (keyed rail) → outcomes (IzOutcomes) → quote (IzTestimonial with strip → /case-studies) → related + docs (same treatment as SolutionPage's related block) → IzFinalCta. Artifacts, one each, none repeated: banking `bound-devices` · IT sector `voip-session` · logistics `remote-access-plane` · real estate `hybrid-stack` · SAP `vendor-pass` · ERP `cloud-access-layer` · government `boundary-plate`.

## Hub
`/case-studies`: head (eyebrow Customers, h1 "Zero Trust, in production.", the sub from lib/site.ts) → filter chips (sector row + use-case row; `aria-pressed`; "All" resets; client-side; unfiltered grid rendered on the server) → card grid (sector chip · headline · summary · three control marks from `putInPlace[0..2].k` · "Read the story →") → sector chips band → IzFinalCta. Cards are plain `.izcs-card` (hairline, --r-card, hover lifts border to --line-strong) — BookCard's book metaphor is wrong for a proof grid.

## Guardrails
No customer/device counts on the page (33,000 / 500 / 50,000 / 200 distributors / 50% → `metrics[].cleared:false`). No names, no logos. Every control named must exist on a platform page. No screenshot-blocking claim. Quotes verbatim from the old pages (fix typography only). `[CONFIRM — Shiba]` comments in data, never in rendered text.
