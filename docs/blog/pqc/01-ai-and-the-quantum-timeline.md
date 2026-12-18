---
slug: ai-and-the-quantum-timeline
title: What actually changed about the quantum timeline
excerpt: A paper, a warning and a reaffirmation landed in the same fortnight, and the reporting ran ahead of all three. Here is what was said, what was not, and which date your plan should actually run on.
pillar: /post-quantum-cryptography/
status: draft
---

For about two weeks at the end of 2026, a lot of people were told that encryption had broken. It had not. What happened was that three separate things landed close together, each one got summarised by someone who had not read the one before it, and the summaries got stapled into a single headline.

The three things are worth separating, because two of them change what you should be doing and one of them does not.

## A paper described an attack that nobody can run

In late November, an AI-assisted paper described a theoretical quantum attack on the lattice problems that ML-KEM and ML-DSA are built on. That sounds like the end of the story and it is not the story at all. Reviewers put the cost of the attack far beyond any machine that will exist. NIST did not withdraw its standards.

This is a normal thing for cryptography. A new line of attack appears, people work out what it would cost, and the cost turns out to be enormous. The result is a slightly better understanding of the margin, not a broken algorithm. The useful signal in it is not "lattices are weak". It is that the research is moving fast enough that the ability to swap one algorithm for another is now a design requirement rather than a nice idea.

## The NSA told people to move faster

On 2 December the NSA told national security system owners and their vendors to accelerate. The instruction had four parts, and they are the same four parts whoever you are:

- Inventory where public-key cryptography is in use.
- Adopt the post-quantum algorithms.
- Build in the ability to swap algorithms later.
- Ask your vendors where they stand.

On the same day, a joint statement with CISA and the national cyber director's office said the recent advances are not an immediate, widespread threat.

Both halves of that are real. "Not an immediate threat" and "accelerate" are not in tension, because the thing being defended against is not immediate either. It is a recording.

## NIST reaffirmed the standards and signalled a shorter runway

On 3 December NIST reaffirmed the post-quantum standards and said a faster retirement schedule for RSA and elliptic curve is coming. Separately, Google said Chrome will stop trusting certificate chains that include an ECDSA P-256 certificate authority key from 15 March 2027.

That second one is the item most likely to appear in your own calendar first, and it has nothing to do with quantum computers arriving. It is a browser vendor moving a date, and it will move things in your estate whether or not you have a post-quantum programme.

## The date your plan runs on is not in any of this

Here is the part that the headlines keep getting backwards. The planning date is not the date a quantum computer arrives. Nobody has that date, and the forecasts are wide enough to be useless for budgeting.

The planning date is set by arithmetic you already have the inputs for. Take how long your data has to stay secret. Add how long your migration will take. If the total runs past the point where a capable machine might plausibly exist, the exposure started the day the traffic was recorded, not the day the machine is switched on.

That framing is usually called Mosca's inequality, and the reason it is useful is that two of the three terms are yours. You can shorten your migration. You cannot shorten the secrecy lifetime of a contract, a patient record, a source identity or a negotiating position, and you cannot un-record a session that was captured last year.

## Harvest now, decrypt later is the only attack that cares about today

An attacker who captures encrypted traffic today does not need to break anything today. Storage is cheap and patience is free. The session sits on disk until there is a machine able to open the key exchange, and at that point everything inside it is readable.

This is why "not an immediate, widespread threat" does not mean "nothing to do this year". The threat to a session recorded in 2027 is not a 2027 threat. It is a threat to 2027 data, arriving later, and the only moment you can do anything about it is before the recording is made.

## What to do with the fortnight

If you want one action out of all of it: find out what your own systems negotiate today. Not what your vendor's datasheet says, and not what the standard allows. What the handshake actually agrees on, per connection, on the builds your people are running.

Everything else in a post-quantum programme is sequencing, and you cannot sequence a list you have not written.

The companion piece to this one walks the migration as a project, including the inventory and the parts that surprise people the first time they turn hybrid key exchange on. The overview of the whole problem, including which algorithms move and which stay exactly where they are, is on the [post-quantum cryptography page](/post-quantum-cryptography/).
