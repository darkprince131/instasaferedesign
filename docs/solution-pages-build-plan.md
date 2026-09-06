# Solution pages — full build plan (2026-09-04)

Source of truth for copy: `docs/content/InstaSafe_Content_Master_Vol2_Solutions.md` (= instasafecontentreview.netlify.app, Vol 2). Every block the master holds for a page lands on the page. Bracketed `[SOURCE NEEDED]` / `[CONFIRM]` items are NOT published: the claim is dropped or written without the unconfirmed number (no invented weeks, no CVE statistics, no residency specifics).

## Shape
One renderer (`components/izpages/solutions/SolutionPage.tsx`), fourteen bodies (`data-a/b/c.tsx` → `solutions-data.tsx`), a section vocabulary (`solutions-types.ts`). A page = hero + ordered sections. Variety is in WHICH kinds a page uses and their order; consistency is that every kind is one component with one layout. The hero keeps the scaffold's copy layout for now (illustration is next session) but carries the master's real H1 and sub.

Section kinds → components: `answer` IzAnswerStrip · `versus`/`ledger` IzSpecTable · `keyed` **IzKeyedList (new: rail / grid / tiers)** · `matrix` **IzAccessMatrix (new)** · `cards` IzProblemCards · `aside` **IzAside (new)** · `scenes` the page's built use-case scenes · `outcomes` IzOutcomes + artifact · `faq` ChatFaq · `related` IzRelatedRail + **docs cards** · `cta` IzFinalCta.

## Per page (order = page order; artifact unique per page)
1. **vpn-alternative** — answer(proof, 4 structural problems as points, slot grant-deny "a VPN grants / InstaSafe grants") → versus `#compare` (the C20 table) → keyed rail (three stages; durations omitted) → aside (Privacy First → /why-instasafe-zero-trust) → keyed grid tone=retire (what you retire) → cards (Proxy · RDP · CASB · SDP · ZTNA) → scenes → outcomes `migration-timeline` → faq ×10 → related → cta
2. **secure-remote-access** — answer(ledger, slot posture) → matrix (6 rows, cast avatars) → scenes ×3 → outcomes `remote-access-plane` → faq ×4 → related → cta
3. **third-party-access** — answer(band, slot terminal: one deprovision) → keyed rail SCOPE→END → scenes ×4 → outcomes `vendor-pass` → faq ×5 → related → cta
4. **byod** — answer(proof, slot grant-deny "used on the device / kept on the device") → keyed grid (control stack ×5) → scenes → outcomes `byod-boundary` → faq ×4 → related → cta
5. **secure-cloud-access** — answer(ledger, slot json one policy) → keyed grid (what unifies ×4) → scenes → outcomes `cloud-access-layer` → aside (shadow-SaaS discovery is a CASB job) → faq ×4 → related → cta
6. **devops-security** — answer(proof, slot terminal ssh) → ledger checklist (coverage ×6, DB row notes GA/beta/alpha) → scenes → outcomes `devops-enclosure` → faq ×4 → related → cta
7. **secure-voip** — answer(band, slot terminal registration) → versus (VPN for VoIP vs direct: QoS, privacy, latency, drops, validation, MFA, IdP) → scenes → outcomes `voip-session` → faq ×3 → related → cta
8. **hybrid-work** — answer(proof, slot grant-deny Tuesday/Wednesday identical) → keyed grid (checklist ×5, recognition line as footnote) → scenes → outcomes `hybrid-stack` → faq ×3 → related → cta
9. **privileged-access** — answer(ledger, slot terminal step-up) → keyed rail (pattern ×6) → aside (not a vault) → scenes → outcomes `privileged-session-record` → faq ×3 → related → cta
10. **compliance** — hero secondary "Visit the Trust Center" → answer(proof, facts 202 / 11 / 7, slot json event) → keyed grid (framework mapping ×6) → scenes → outcomes `stamp-record` → faq ×3 → related → cta
11. **mergers-acquisitions** — answer(band, slot grant-deny acquirer/acquired) → keyed rail (day one · integration · divestiture) → scenes → outcomes `boundary-plate` → faq ×3 → related → cta
12. **legacy-apps** — answer(proof, slot terminal auth-in-front) → keyed grid (three patterns) → scenes → outcomes `concentric-rings` → faq ×3 → related → cta
13. **database-access** — answer(ledger, slot json session) → keyed tiers GA/BETA/ALPHA → scenes → outcomes `session-stream` → faq ×3 → related → cta
14. **vdi-alternative** — answer(band, slot grant-deny "what VDI was for / what the portal delivers") → aside (when NOT to replace VDI) → scenes → outcomes `ledger-plate` → faq ×3 → related → cta

## Docs CTAs (from the research in Downloads/docs-cta-integration.md)
Decided for THIS session: (a) `lib/docs-map.ts` route → 2–3 docs cards, rendered as DOCS cards inside each solution page's related block (kicker DOCS, `↗`, new tab, `rel="noopener"`, utm appended at render); (b) footer Resources column gets "Documentation" first; (c) header Resources pane gets a Documentation cell. All 28 SaaS-tab URLs + root + on-prem deployment were HEAD-checked 200 on 2026-09-04. Deferred to the next session: hero tertiary links (hero is frozen), platform one-liners, industry FAQ inline links. Never link the legacy ISA tab from a solution page.

## Checks per page before moving on
1240 / 375 both themes: no leaf text touching the viewport edge (audit text nodes, not sections); every master block present; first paragraph in plain words, acronyms expanded on first use; no `[CONFIRM]` residue; one h1; artifacts render (illustrations.css `.izo.in` reveal); FAQ opens; related + docs cards resolve.

## Status 2026-09-04 — built and verified
All fourteen bodies live; every page checked at 1240 and 375 (one h1, no bracketed residue, no horizontal overflow, no leaf text at a viewport edge, docs cards present, artifact renders); dark theme spot-checked. Fixes made during verification: band answer keeps heading + points; DevOps coverage moved from checklist ledger to keyed grid (paragraph values); hybrid proof slot is a two-run terminal; headings highlight the accent phrase in place (`Emph.tsx`); access matrix stacks to cards under 760px; code panels and figure captions wrap under 640px; section padding tightened. Open for next session: hero illustration per page; hero tertiary docs link; platform one-liners; industry FAQ inline docs links.
