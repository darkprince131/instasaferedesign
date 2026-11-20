# NotebookLM extraction prompts — customer conditional-access transcripts

Three prompts, run in order, each as its own message in the notebook. They are split
because a single prompt this size gets truncated, and because each one wants a different
shape of answer.

**Paste the output back as files**, not into chat: save each reply as
`docs/research/ca-transcripts-1-facts.md`, `-2-voice.md`, `-3-gaps.md`. Then they persist,
and reading them costs one pass instead of one per question.

---

## Prompt 1 — the fact ledger

> You are extracting evidence from call transcripts with a customer who uses conditional
> access. The output feeds a marketing page, so accuracy matters more than completeness,
> and anything you are not sure of must be marked rather than smoothed over.
>
> **Scope.** Conditional access means a binary rule on device state: is this device
> managed, enrolled, bound and compliant, yes or no, evaluated at the identity provider
> before the cloud application opens. It is NOT risk scoring, NOT step-up authentication
> driven by a risk profile, NOT time-of-day or geo-fencing policy. If something in the
> transcripts is about risk profiles or adaptive/contextual access, still capture it, but
> set `category: contextual` so it can be separated out.
>
> **Attribution is the most important field.** For every item, say whether it was said by
> the CUSTOMER, by INSTASAFE (the vendor), by a PARTNER/reseller, or whether the speaker
> is unclear. Customer statements are evidence. Vendor statements are sales claims and
> carry no weight on their own.
>
> **Output format.** Return a flat list of records, nothing else. No preamble, no
> conclusion, no summary paragraph. One record per fact, in this exact shape:
>
> ```
> ---
> id: F01
> claim: <one sentence, plain English, no adjectives>
> speaker: customer | instasafe | partner | unclear
> source: <transcript file name> — <date or section or timestamp if present>
> quote: "<verbatim, 40 words maximum, exactly as spoken>"
> category: licence | mdm | enrolment | app-install | device-posture | desktop-agent | agentless | mfa | apps | policy | rollout | outcome | objection | terminology | contextual | other
> confidence: explicit | implied
> sensitive: yes | no
> ```
>
> `confidence: explicit` means the claim is stated outright. `implied` means you inferred
> it; if you inferred it, the quote must still be real.
>
> `sensitive: yes` for anything that identifies the customer, its people, its internal
> hostnames, its deal terms, or its security weaknesses. Mark it, do not omit it.
>
> **Cover at least these, if the transcripts touch them:**
> - which device-management platform they run, and what it does for them today
> - which cloud applications are behind the condition
> - what they were using before, and what broke or annoyed them about it
> - any mention of Microsoft licence tiers, Business Premium, E3, Entra, Intune, or the
>   cost of getting conditional access from Microsoft
> - how the mobile app is distributed, and whether sideloading ever came up
> - what "compliant" means to them concretely — which specific checks they care about
> - what happens on desktops versus phones
> - populations with no agent and no enrolment: contractors, auditors, personal devices
> - MFA: where it is enforced, where it is skipped, and why
> - device binding, approval of new devices, lost or stolen devices
> - the rollout: order of events, pilot scope, how long, who was involved
> - anything that went wrong, took longer than expected, or needed a workaround
> - what changed for them afterwards, in their own words
>
> If the transcripts do not cover something, say nothing about it. Do not fill gaps.
>
> End with a single line: `RECORDS: <count>`.

---

## Prompt 2 — voice, objections and numbers

Run after prompt 1.

> Same sources. Three sections this time, in this order, and nothing else.
>
> **SECTION A — VERBATIM QUOTES.** The 15 to 25 most useful things the CUSTOMER actually
> said, as exact quotes. Prefer: how they describe the problem in their own words, what
> they were worried about, what they told their own stakeholders, and any moment of
> frustration or relief. Skip anything said by the vendor. Format each as:
>
> ```
> Q01 | <speaker role, e.g. "IT manager"> | <file> | "<verbatim quote>"
> ```
>
> Do not clean up grammar. Keep the hesitations if they carry meaning. If a quote
> identifies the company or a person, append ` [SENSITIVE]`.
>
> **SECTION B — QUESTIONS AND OBJECTIONS.** Every question the customer asked, and every
> doubt, hesitation or push-back they raised, whether or not it was answered. These become
> FAQ entries, so the wording of the question matters more than the answer. Format:
>
> ```
> O01 | <the question, as close to their words as possible> | answered: yes/no/partly | <the answer given, one sentence, or "none">
> ```
>
> Include the awkward ones. A question nobody answered on the call is the most valuable
> item in this section.
>
> **SECTION C — NUMBERS.** Every figure mentioned, with its unit and what it counts.
> Format:
>
> ```
> N01 | <figure with unit> | <what it measures> | <who said it> | <file> | "<quote>"
> ```
>
> Include device counts, user counts, timeframes, licence costs, percentages, versions.
> If a figure was given without a unit or a baseline, write `UNIT UNCLEAR` — do not guess
> one. Mark any figure about the customer's own size or spend as `[SENSITIVE]`.

---

## Prompt 3 — audit our page against the transcripts

Run last. This is the one that changes the page.

> Same sources. Below are claims an InstaSafe marketing page currently makes about
> conditional access. For each, judge it against the transcripts only.
>
> Answer with one record per claim, nothing else:
>
> ```
> C01 | SUPPORTS | COMPLICATES | CONTRADICTS | NOT MENTIONED
> evidence: "<verbatim quote, or "none">"
> source: <file> — <section>
> note: <one sentence, only if the verdict is COMPLICATES or CONTRADICTS>
> ```
>
> `COMPLICATES` means it is broadly true but the transcripts show a condition, exception
> or nuance the claim leaves out. Use it freely; it is more useful than SUPPORTS.
>
> The claims:
>
> 1. The device condition is evaluated at the identity provider, before the cloud
>    application opens.
> 2. The customer's existing device-management platform is the source of compliance
>    state; InstaSafe does not replace it or duplicate its policies.
> 3. The mobile app must be deployed through the management platform with a unique secret
>    key, and a copy installed from the public app store is refused access.
> 4. The answer is binary and is re-checked on every connection, with no scoring.
> 5. Getting conditional access from Microsoft requires moving to Business Premium or E3.
> 6. Setup is four steps: enrol the device, push the app from the MDM, point the cloud
>    app's sign-in at InstaSafe, done.
> 7. On desktops the agent carries the condition, and disconnecting the agent loses access
>    to the Office 365 web applications.
> 8. Without an agent or enrolment, three conditions are still enforceable: system serial
>    number, trusted IP range, and permitted location.
> 9. "Compliant" is definable from 25 check types expressed as 144 named rules.
> 10. New devices can be held for administrator approval before they reach anything.
> 11. MFA can be skipped from trusted IP ranges and enforced from everywhere else.
> 12. It works with the customer's management platform without locking them into one
>     vendor's ecosystem.
>
> Then, separately, add a final section:
>
> **MISSING FROM OUR PAGE.** Up to 10 things the customer treated as important that none
> of the 12 claims above covers. One line each, with a quote. These are the gaps worth
> knowing about — including anything they asked for that it sounds like the product does
> not do.

---

## What to watch for in the replies

- **Vendor statements laundered as customer facts.** The `speaker` field exists for this.
  Anything attributed to InstaSafe is a sales claim, not evidence, and cannot go on the
  page as a customer finding.
- **`confidence: implied` on anything load-bearing.** Treat as unverified until the quote
  is read.
- **`category: contextual`.** Out of scope for this page by design; keep it, use it
  elsewhere.
- **Everything marked `[SENSITIVE]` or `sensitive: yes`.** The page names no customer and
  no partner. These are for our understanding, not for publication.
- **The COMPLICATES verdicts in prompt 3.** More useful than anything else in the three
  replies: they are the places the page is technically true and practically misleading.
