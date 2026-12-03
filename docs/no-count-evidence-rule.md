# No count-as-evidence language

**Rule:** a number is never the claim. Do not write "4 ways to…", "7 methods",
"6 reasons", "3 things every CISO should…", "Six security controls" — on a
headline, an eyebrow, a sub-head, a stat-cell label, a link, a page title or a
meta description.

Set 2026-11-26, alongside the loud-type pass on the homepage.

## Why

**A count is not proof of anything.** "8 ways to sign in" does not tell a buyer
whether their identity provider is one of the eight. "6 extra methods" does not
say whether hardware keys are among them. The number occupies the slot where
the actual fact should be, and the reader leaves knowing nothing they can act
on. Say the thing: *passkeys, OTP, biometrics*.

**It is the register of content farms.** "N ways to", "N methods", "N tips" is
listicle grammar. It is also the single most obvious tell of machine-written
marketing copy — the reference the user pointed at (aviatrix.ai) reads as
AI-made largely because of it. This site is not going to read that way.

**The counts rot.** Every tally is a promise to keep a number true across the
product, the deck, the datasheet and the blog. The seventh sign-in method
ships and six pages are quietly wrong.

**It collides with the labels.** See `docs/no-index-numbers-rule.md`: a count
beside a value that is itself a number reads as one number. `01` + `7 kinds of
app` is the same failure as `01` + `4 layers`.

## What is still allowed

- **A product spec stated as a fact, beside the thing it describes.** "25
  device checks", "202 event types", "144 policy rules", "7 export formats".
  These are things the console can be held to, not a tally invented to look
  like evidence. Keep the noun concrete — *export formats*, not *ways to
  export*.
- **A real sequence.** "Phase 2 / 3" in a walkthrough, numbered steps in a
  procedure. The number is doing work.
- **Counts inside simulated UI.** A console screenshot that reads "6 methods"
  in a status cell is depicting a product surface, not making an argument.
- **A number that IS the argument's shape and is shown, not asserted.** "Five
  tools go in. One comes out." sits directly above a slider that collapses
  five named tools into one console. The reader can count them.

## How to rewrite

| Instead of | Write |
| --- | --- |
| "One system. Six security controls." | "One system. Every control in one place." |
| "8 ways to sign in" | "your existing accounts" |
| "6 extra methods" | "passkeys, OTP, biometrics" |
| "7 kinds of app" | "any app, not just web" |
| "Six methods. Pick per group." | "Pick the method per group, not per company." |
| "7 ways to export your logs" | "7 export formats for your logs" |

The test: **delete the number. If the line still says something useful, the
number was decoration. If the line collapses, the number was the whole claim —
rewrite it.**

## Applied so far

- `components/home2/IzAccessEngine.tsx` — deck headline, and the 01–06 indices
  on the six control tabs (which also broke the no-index-numbers rule).
- `components/home2/Home2.tsx` — the six capability rows' right-hand cells, the
  01–06 row indices, and the proof band's export stat.
- `components/home2/IzMfaHub.tsx` — "Six methods" headline and card.

Not yet swept: the rest of the site, and the blog/glossary corpora.
