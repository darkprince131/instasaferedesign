# Page language — the GitLab/GitHub standard

**The reference page is `/solutions/secure-access-for-gitlab`** (and the same body at
`/solutions/secure-access-for-github`), source in
[components/izpages/solutions/data-f.tsx](../components/izpages/solutions/data-f.tsx). When DJ says
"refer to that language style", this is the page and this is the file. Read the headings and the
card titles there before writing a line of new copy.

Set 2026-12-10, from review feedback on `/solutions/usb-boot-client`: *more humane, less pitching
marketing, more showing, direct headings, not questions or idioms.*

---

## The rule in one line

**Say the thing. Do not perform it.**

Marketing copy fails here in a specific way: it reaches for a turn of phrase when a plain statement
was available, and the reader hears a pitch instead of a fact. The GitLab page almost never does
this, which is why it is the reference.

---

## Headings

**A heading is a statement.** Subject, verb, object. It tells the reader what the section says, so
that somebody who reads only the headings still learns what the product does.

From the reference page, every one of them:

> Protect your source code without slowing your developers.
> Your code platform is a prime target.
> Legacy access puts your code and your network at risk.
> Zero Trust access for every repository.
> Secure for you. Simple for developers.
> Stop the attacks that target code platforms.
> Self-hosted or cloud. One policy, one console.
> Everything you need in one platform.
> Modernise access to your code.

Three things are true of all nine. They are **declarative**. They are **about the reader's
situation or the product's behaviour**, never about the writing. And they would still make sense
read aloud to somebody who had not seen the page.

**Never:**

| Don't | Why | Do |
|---|---|---|
| "What happens when the laptop is not yours?" | A question makes the reader do the work the heading was supposed to do. | "The laptop is not yours to check." |
| "The tunnel is only as trustworthy as the machine at the end of it." | An aphorism. It sounds wise and says less than the plain version. | "A session is only checked at one end." |
| "What a clean boot takes off the table" | Idiom. Non-native readers stall, and it is vaguer than the literal verb. | "What a clean boot stops" |
| "Boot into a clean machine." | Fine, actually — imperative, literal, concrete. | keep |
| "Just enough to reach a desktop." | Coy. It withholds the inventory the section is about to give. | "The agent, a desktop client, and nothing else." |
| "Hand them a drive. Not a laptop." | A slogan. Two fragments doing the work of one sentence. | "Give them a drive instead of a laptop." |

**No rhetorical devices in headings at all**: no questions, no idioms, no proverbs, no
"X, meet Y", no "Here's the thing", no one-word fragments for emphasis ("Correct. Slow.
Expensive."), no sentence that only works because of its rhythm.

**No counts as evidence** — that rule already exists in [no-count-evidence-rule.md](no-count-evidence-rule.md)
and it applies to headings first. Not "Four steps to use", not "Three ways to".

---

## Body copy

**Show the mechanism, do not assert the benefit.** The difference, both from the reference page:

> ✗ InstaSafe keeps your servers safe from attackers.
> ✓ The InstaSafe gateway stays silent to everyone else. Self-hosted servers disappear from the
>   internet; cloud repositories accept only your company's path.

The second sentence is longer and it is better, because the reader can check it. A claim the reader
can picture is a claim the reader can believe.

**Concrete nouns beat categories.** "AD, Entra ID, Okta or Google Workspace", not "your identity
infrastructure". "Splunk, Elastic, ArcSight, syslog and S3", not "leading SIEM platforms".

**Second person, present tense, active voice.** "You set the hours and the end date." Not "Hours
and end dates can be configured."

**Short sentences, but not clipped ones.** The reference page runs 12 to 25 words. Staccato
fragments are a style, and style is what we are removing.

**Banned vocabulary**: seamless, robust, empower, unlock, leverage, journey, posture (except the
literal product term "device posture"), game-changing, next-generation, best-in-class, holistic,
cutting-edge, revolutionise, supercharge, effortless, frictionless, peace of mind.

**Banned moves**: the em dash as a dramatic pause (see [the humanize pass](../.claude/) and the
`humanizer` skill), the rule of three for its own sake, the negative parallelism
("It's not X. It's Y."), and the one-sentence paragraph used as a drum beat.

---

## Card titles and keyed rows

Card titles are **imperative verb phrases**, from the reference page:

> Lock credentials to your company · Hide self-hosted servers · Bind sessions to trusted devices ·
> Check every device, all session long · Offboard in one step · Contain mistakes ·
> Lock down admin access · Give runners their own identity

Each is a thing the product does, phrased as an instruction the reader could give it. Not
"Credential security" (a category), not "Your credentials, protected" (a slogan).

Keyed-row keys are **mono, uppercase, and name the subject**: `YOUR PRODUCT`, `DEVELOPER`,
`YOUR NETWORK OR CLOUD`. The sentence under it is one sentence and states a fact.

---

## FAQ answers

Open with the answer word, then the reason. From the reference page:

> **Do my developers need a VPN?**
> No. They install the InstaSafe agent once and keep using the same URLs, git commands and IDE.

> **Does our code pass through InstaSafe's cloud?**
> No. Code travels from the laptop to your own gateway. Our controller only verifies users and
> devices.

Never open with "Great question", never restate the question, never answer a question the reader
did not ask.

---

## What stays

Honesty blocks stay exactly as they are. The reference page's trademark note and the boot client's
"what this does not do" aside are the most important copy on either page, because they are the part
a security reviewer tests first. Write the limits in plain words too — plain words are what make a
limit credible.
