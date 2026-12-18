---
slug: post-quantum-cryptography-and-your-vpn
title: Post-quantum cryptography and your VPN
excerpt: Remote access is where recorded traffic and long sessions meet. Which half of a tunnel a quantum computer threatens, why the bulk cipher stays exactly where it is, and what to ask the vendor whose client your people already run.
pillar: /post-quantum-cryptography/
status: draft
---

If you are going to worry about harvest now, decrypt later anywhere, worry about it on remote access first.

The reason is not that VPNs are weak. It is that they are the part of the estate where the two conditions the attack needs are both met at once. The traffic is carried over networks you do not own, which makes it easy to capture. And the sessions carry exactly the material that still matters years later: internal systems, file shares, administrative access, the contents of whatever your people were working on.

A recorded web request to a public site is worth very little in 2035. A recorded remote access session is worth a great deal.

## A tunnel has two halves and only one of them is in trouble

This is the single most useful thing to understand, because it decides how much work the migration actually is.

**The key exchange** is how the two ends agree on a session key, in the open, protected by mathematics. Classically that is Diffie-Hellman over elliptic curve, typically X25519. Shor's algorithm solves the discrete logarithm problem that this relies on, which means a sufficiently capable quantum computer recovers the session key from a recording of the handshake. This half is the problem.

**The bulk cipher** is what encrypts your actual traffic once the key is agreed, almost always AES-256-GCM. The relevant quantum result here is Grover's algorithm, which speeds up brute-force search. Against a symmetric key it costs roughly half the key's strength and no more. Half of 256 bits is still far out of reach. This half is fine.

So the correct description of the work is not "replace your VPN encryption". It is "change how the key in front of the encryption is agreed". The cipher carrying your traffic does not need replacing, and the hashing underneath it is in the same position.

That distinction is worth holding onto when a vendor tells you their product needs a forklift upgrade for post-quantum readiness. Ask which half they are talking about.

## The session key is agreed once and the session lasts all day

Remote access has a second property that makes it worse than most TLS traffic: session length.

A browser negotiates a fresh key constantly, across short connections to many hosts. A remote access tunnel negotiates and then stays up. If that one key exchange is recorded and later opened, everything that went through the tunnel during that session opens with it. The ratio of captured handshakes to captured content is enormously worse than it is for web browsing.

Long-lived sessions are convenient for users and they concentrate risk for exactly this attack.

## Hybrid is the right answer, and it is a negotiation not a rebuild

The approach the standards bodies have converged on is hybrid key exchange: combine a classical secret and a post-quantum secret into the same session key. You will see it as X25519 with ML-KEM-768, written X25519MLKEM768, and in the CNSA 2.0 world as ML-KEM-1024.

A session protected this way only opens if both are broken. A quantum computer that defeats the elliptic curve half still faces the lattice half. A cryptanalytic result against the lattice half still faces the elliptic curve half.

The important practical point is that key exchange in a modern tunnel is negotiated per connection. The two ends agree on a group from a list of what both accept. That means a stronger method is added to the accepted list, then preferred, then required, without a new protocol and without changing the transport underneath. Each of those steps is a configuration change and each is reversible until the last one.

This is also why "can your transport negotiate its key exchange rather than have it compiled in" is a better vendor question than "is your product post-quantum". The first one is about whether you can move at all; the second one invites a yes.

## What a larger handshake does to remote users

Post-quantum key material is bigger. The handshake grows, which means more packets before the tunnel comes up.

On a good network, nobody notices. On the networks your remote people actually use, three things can surface:

- **MTU and fragmentation problems** that existed all along and never mattered, because the old handshake fitted inside the path. These present as connections that hang rather than connections that fail, which makes them slow to diagnose and easy to blame on the wrong thing.
- **Middleboxes with size assumptions**, particularly anything that inspects or re-originates the session. An appliance that has never seen a handshake this size may simply drop it.
- **Connection establishment time** on lossy links. Throughput is unaffected. The extra round trips are at the start.

The mitigation is not clever: turn hybrid on for a pilot group first, and watch connection establishment rather than throughput. The population that will find the problem is the one on hotel wifi and mobile tethering, so make sure the pilot group includes them rather than only head office.

## Questions worth putting to your vendor

Most post-quantum vendor conversations go badly because the question is too broad. These are narrow enough to produce answers:

- Which key exchange groups does the gateway accept today, on the version we are running?
- What can our current client builds negotiate, and what is the oldest build still in our fleet?
- Can we prefer a hybrid group without requiring it, so we can stage the rollout?
- Can we see, per connection, which group was actually negotiated?
- When the next algorithm arrives, is adding it a configuration change or a release?
- What happens to connection establishment on a constrained path once the handshake grows?

The fourth one matters more than it looks. Without per-connection visibility you cannot tell which teams are still on the classical path, which means the step from preferred to required is a guess, and the evidence an auditor wants does not exist.

## Where this sits in your programme

Remote access is rarely the biggest item in a post-quantum inventory, but it is usually the one with the worst ratio of effort to exposure reduction. The handshake is negotiated, the change is configuration, the bulk cipher stays where it is, and the traffic it protects is the traffic most worth recording.

If you are starting a programme and want one thing done before the planning finishes, make it this one.

---

The full picture of what breaks and what holds, including the standards and the published national timelines, is on the [post-quantum cryptography page](/post-quantum-cryptography/). The companion piece on running the migration as a project covers the inventory, the sequencing and the MTU work in more detail.
