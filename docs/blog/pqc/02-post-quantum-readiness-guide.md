---
slug: post-quantum-readiness-guide
title: A post-quantum readiness guide you can run as a project
excerpt: The algorithms are the easy part. The inventory, the sequencing and the handshake-size problems are where programmes stall. A working order for the migration, and the traps in each step.
pillar: /post-quantum-cryptography/
status: draft
---

Most post-quantum advice stops at "adopt ML-KEM and ML-DSA". That is the conclusion, not the work. The work is finding every place public-key cryptography is already running in your estate, deciding what moves first, and discovering that a larger handshake interacts with equipment nobody has touched in years.

This is the order that holds up, and the parts of each step that catch people out.

## Write the inventory before anything else

Every national timeline that puts a date on discovery puts it years before the date on migration, and the UK's NCSC timeline is explicit about it: discovery by 2028, high-priority migration by 2031, complete by 2035. The order is not an accident. You cannot sequence what you have not listed.

Six surfaces cover most estates:

**Gateways and TLS termination.** Every place a session is negotiated with the outside world. This is usually the shortest list and the one people start with, which is why it is also the one most often mistaken for the whole inventory.

**Client builds.** What your laptops, phones and managed devices can actually negotiate, which is a function of the version installed rather than the version shipped. An estate with four years of build drift in it has four different answers.

**Your own certificate authority.** Internal PKI tends to be older than the perimeter, less monitored, and holding issuance keys with long lives.

**Signing keys.** Code signing, firmware signing, release artefacts, anything whose signature has to verify years after it was made. These are the keys where the migration is hardest to reverse, because the verifier is in the field.

**SaaS and third parties.** Every vendor holding your data is making their own decision about this on their own schedule. The NSA's instruction to ask vendors where they stand exists because this is the part of the estate you cannot change yourself.

**Middleboxes.** Load balancers, inspection appliances, WAFs, old VPN concentrators, anything that terminates or re-originates a session. This is where handshake size becomes a real problem, and it is the surface people find last.

None of these six is a prerequisite for another. They are concurrent, and treating them as a chain is a good way to spend a year on gateways and discover the certificate authority in month thirteen.

## Sort the list by secrecy lifetime, not by system importance

The instinct is to migrate the most important systems first. The better sort is by how long the data has to stay secret.

A high-traffic system carrying data that is worthless in a week is a lower priority than a quiet system carrying something that must hold for twenty years. Harvest now, decrypt later only pays an attacker when the contents still matter at the point of decryption. Contracts, health records, source identities, long-term credentials, negotiating positions and anything with a statutory retention period all belong near the top regardless of how much traffic they carry.

This is also the sort that survives contact with a budget conversation, because it produces a reason rather than a ranking.

## Move key exchange before signatures

These two do not have the same urgency and treating them as one task slows both down.

Key exchange is retrospective. A recording made today is opened later, so the exposure starts now and the only fix is to change what is negotiated before the capture happens.

Signatures are not retrospective in the same way. A signature forged in 2035 is a 2035 problem. It is serious, and the migration is in some ways harder because verifiers are scattered and long-lived, but it does not have today's recordings sitting behind it.

So: key exchange first, everywhere traffic is recorded or could be. Signatures on a planned schedule, starting with the keys whose verifiers you cannot easily update.

## Use hybrid, and understand what it is buying

Hybrid key exchange combines a classical secret and a post-quantum secret into the same session key. The pairing you will see most is X25519 with ML-KEM-768, usually written as X25519MLKEM768.

The reason to prefer hybrid over a pure post-quantum exchange is not nostalgia. It is that the new algorithms are younger, and a recording protected by both only opens if both are broken. If a weakness appears in the lattice side, the classical side is still holding. If the classical side falls to a quantum computer, the lattice side is still holding. You are not choosing which one to trust.

Deploy it in three moves rather than one: add the new group to the accepted list, make it preferred, then require it. Each step is reversible until the last.

## Expect the handshake to get bigger, and plan for what that breaks

This is the step that surprises people, and it has nothing to do with cryptography.

Post-quantum key material is substantially larger than elliptic curve key material. The handshake grows. A larger handshake means more packets before a session is established, and that interacts badly with three things:

**Path MTU problems** that were always there but never mattered, because the old handshake fitted. Fragmentation and blackholed packets show up as connections that hang rather than fail, which makes them slow to diagnose.

**Middleboxes with size assumptions**, including some that parse the handshake and reject what they do not recognise. An appliance that was happy with every handshake it had ever seen now sees one it was not written for.

**First-connection latency** on slow or lossy links, which is where your remote users are. The effect is small on a good network and visible on a bad one.

None of these is a reason not to migrate. They are the reason to turn hybrid on in a pilot group before you turn it on everywhere, and to watch connection establishment rather than only throughput.

## Build in the ability to swap algorithms

The NSA's December instruction included this, and the late-November paper is the argument for it. Nobody expects ML-KEM to fall. Everybody now expects the research to keep moving.

In practice this means preferring systems that negotiate their key exchange per connection over systems with an algorithm compiled in, keeping the accepted list in configuration rather than in a release, and being able to answer "what would it take to add a group" without a vendor roadmap conversation.

## Know which dates apply to you

The published timelines differ in shape, and reading someone else's as though it were yours is a common way to get the urgency wrong.

- **NIST IR 8547**, for US federal civilian systems, deprecates RSA and elliptic curve after 2030 and disallows them after 2035. NIST said in December 2026 that a faster schedule is coming.
- **CNSA 2.0**, for US national security systems, expects support from 2026 and exclusive use by 2030, requires new acquisitions to be compliant from 2027, names VPNs and routers directly, and is the suite that calls for ML-KEM-1024.
- **The EU coordinated roadmap** sets high-risk systems by 2030 and the rest by 2035, with member-state roadmaps following the same two-stage shape.
- **The UK NCSC timeline** sets discovery by 2028, high-priority migration by 2031 and completion by 2035.

Procurement language moves ahead of all of these. If you sell to anyone covered by one of them, the date that affects you first is the date it starts appearing in tenders, not the date it becomes mandatory.

## Measure the thing you changed

A migration you cannot evidence is a migration you will have to argue about. Log what each connection negotiated, so you can tell which teams are still on the classical path before you require the new one, and so that the step from "preferred" to "required" is a decision made against data.

That log is also the answer to the auditor's question, and to the vendor questionnaire you are about to start receiving.

---

The overview of what breaks, what holds and why the cipher carrying your traffic does not need replacing is on the [post-quantum cryptography page](/post-quantum-cryptography/). If remote access is the part of your estate you are most worried about, the companion piece on post-quantum cryptography and your VPN covers that specifically.
