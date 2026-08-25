# -*- coding: utf-8 -*-
"""Batch 2 of the plain-language pass.

Three groups, all hand-written rather than swept:
  1. H1s to sentence case, with product names, standards and acronyms kept.
     Titles of actual documents (Privacy Policy, iOS App Terms of Use, The
     State of Zero Trust Security 2023) keep their capitals, because those
     are names, not headlines.
  2. Em dashes out of the page descriptions. A colon where the second half
     explains the first, a comma where it is a short aside, a full stop
     where it is a sentence of its own. A blanket comma swap was tried
     first and produced comma splices, which is why these are written out.
  3. The three factual items, resolved the only way the evidence allows and
     flagged in the report.
"""
import io

H1 = [
    ("One Platform for Every Access Decision.", "One platform for every access decision."),
    ("The Browser That Doesn't Leak.", "The browser that doesn't leak."),
    ("Filter the Web. Without the Appliance.", "Filter the web. Without the appliance."),
    ("Privileged Access, Fully Accountable.", "Privileged access, fully accountable."),
    ("Stop Data Before It Walks Out.", "Stop data before it walks out."),
    ("Record and Govern Every Privileged Session.", "Record and govern every privileged session."),
    ("Privileged Credentials, Under Control.", "Privileged credentials, under control."),
    ("Secure Web Gateway, Documented.", "Secure Web Gateway, documented."),
    ("Zero Trust for Every Way You Work.", "Zero Trust for every way you work."),
    ("Secure Every Remote Worker. Every Device. Everywhere.", "Secure every remote worker. Every device. Everywhere."),
    ("Zero Trust Access. Zero Install.", "Zero Trust access. Zero install."),
    ("Ship Fast. Stay Secure.", "Ship fast. Stay secure."),
    ("Secure VoIP for Remote Teams.", "Secure VoIP for remote teams."),
    ("Extend Zero Trust to Every Cloud App.", "Extend Zero Trust to every cloud app."),
    ("Domain-Join Remote Devices. Keep Your DC Private.", "Domain-join remote devices. Keep your DC private."),
    ("The Security of VDI. Without the Cost.", "The security of VDI. Without the cost."),
    ("Publish Apps Without a VDI Farm.", "Publish apps without a VDI farm."),
    ("Secure Access, Not Virtual Desktops.", "Secure access, not virtual desktops."),
    ("The DaaS Bill, Without the DaaS.", "The DaaS bill, without the DaaS."),
    ("Filter Web Traffic at the Edge.", "Filter web traffic at the edge."),
    ("Control What the Internet Can Reach.", "Control what the internet can reach."),
    ("Your VPN Trusts the Whole Network. InstaSafe ZTNA Trusts One App.",
     "Your VPN trusts the whole network. InstaSafe ZTNA trusts one app."),
    ("Zscaler Routes Your Traffic Through Their Cloud. We Don't.",
     "Zscaler routes your traffic through their cloud. We don't."),
    ("Hardware and Legacy Pricing, or Cloud-Native Zero Trust.",
     "Hardware and legacy pricing, or cloud-native Zero Trust."),
    ("Zero Trust, in Production.", "Zero Trust, in production."),
    ("What Is Zero Trust? The Complete Guide.", "What is Zero Trust? The complete guide."),
    ("Craft a Zero Trust Strategy.", "Craft a Zero Trust strategy."),
    ("The Zero Trust Glossary.", "The Zero Trust glossary."),
    ("Simplifying Cybersecurity Since 2012.", "Simplifying cybersecurity since 2012."),
    ("Enterprise Security. Startup Pricing.", "Enterprise security. Startup pricing."),
    ("Talk to the Team.", "Talk to the team."),
    ("Grow With Zero Trust.", "Grow with Zero Trust."),
    ("Security You Can Verify.", "Security you can verify."),
    ("Thanks. We have your request.", "Thanks. We have your request."),
    ("Find Your Way Around.", "Find your way around."),
    # left in Title Case on purpose, they are proper names:
    #   The State of Zero Trust Security 2023.  (report title)
    #   Privacy Policy. / Terms & Conditions. / iOS App Terms of Use.  (document names)
    #   Procure InstaSafe ZTNA on GeM.  (already sentence case)
]

DESC = [
    ("A hardened Chromium browser with built-in DLP, MFA and granular controls — block copy-paste, downloads and screen recording on sensitive web apps.",
     "A hardened Chromium browser with built-in DLP, MFA and granular controls: block copy-paste, downloads and screen recording on sensitive web apps."),
    ("AES-256-encrypted access to VoIP infrastructure for remote agents and contact centres — works with your existing VoIP gateways.",
     "AES-256-encrypted access to VoIP infrastructure for remote agents and contact centres. Works with the VoIP gateways you already have."),
    ("Allow, deny or bypass internet destinations per user, group and device — enforced cloud-side with no appliance to rack.",
     "Allow, deny or bypass internet destinations per user, group and device. Enforced in the cloud, with no appliance to rack."),
    ("Bring AD/LDAP identity, MFA and device trust to your SaaS and cloud workloads — and cut access-related OpEx by up to 40%.",
     "Bring AD/LDAP identity, MFA and device trust to your SaaS and cloud workloads, and cut access-related OpEx by up to 40%."),
    ("Cloud-delivered web filtering — URL, content category, file type and domain controls enforced through the same access rules as the rest of InstaSafe ZTNA.",
     "Cloud-delivered web filtering: URL, content category, file type and domain controls, enforced through the same access rules as the rest of InstaSafe ZTNA."),
    ("Compare the cost of Desktop-as-a-Service against zero trust access — and see why most DaaS deployments only ever needed secure access.",
     "Compare the cost of Desktop-as-a-Service against zero trust access, and see why most DaaS deployments only ever needed secure access."),
    ("Deliver remote applications securely over the InstaSafe tunnel — the access security of a published-app server, none of the hosting overhead.",
     "Deliver remote applications securely over the InstaSafe tunnel: the access security of a published-app server, without the hosting overhead."),
    ("From retiring the VPN to securing remote teams, DevOps, cloud apps and VoIP — InstaSafe ZTNA maps one platform onto every access use case.",
     "Retiring the VPN, securing remote teams, DevOps, cloud apps, VoIP. InstaSafe ZTNA maps one platform onto every access use case."),
    ("Give developers governed SSH, RDP and web access to Jenkins, GitLab, Jira and production — with session recording and zero exposed ports.",
     "Give developers governed SSH, RDP and web access to Jenkins, GitLab, Jira and production, with session recording and no exposed ports."),
    ("Give your distributed workforce fast, verified access to exactly the apps they need — with device posture, MFA and full session visibility built in.",
     "Give your distributed workforce fast, verified access to exactly the apps they need, with device posture, MFA and full session visibility built in."),
    ("How InstaSafe collects, uses and protects your data — DPDP-aligned, with clear data-handling statements.",
     "How InstaSafe collects, uses and protects your data. DPDP-aligned, with clear data-handling statements."),
    ("InstaSafe is listed on the Government e-Marketplace — on-premise zero trust built for PSUs, ministries and regulated public-sector buyers.",
     "InstaSafe is listed on the Government e-Marketplace: on-premise zero trust built for PSUs, ministries and regulated public-sector buyers."),
    ("InstaSafe unifies ZTNA, identity, MFA, device trust, endpoint control and session recording in a single console — replacing four or five point products. Aligned with NIST SP 800-207 and the CSA Software-Defined Perimeter.",
     "InstaSafe unifies ZTNA, identity, MFA, device trust, endpoint control and session recording in a single console, replacing four or five point products. Aligned with NIST SP 800-207 and the CSA Software-Defined Perimeter."),
    ("Join remote machines to Active Directory and push group policies — without exposing domain-controller ports to the internet.",
     "Join remote machines to Active Directory and push group policies, without exposing domain-controller ports to the internet."),
    ("Most teams deploy VDI just for secure access. InstaSafe ZTNA delivers that security — device trust, session control, DLP — without the virtualisation overhead.",
     "Most teams deploy VDI just for secure access. InstaSafe ZTNA delivers that security (device trust, session control, DLP) without the virtualisation overhead."),
    ("Record every RDP, SSH and VNC session. Watermark it. Block copy-paste and downloads. Grant time-boxed elevated access — all without a separate PAM product.",
     "Record every RDP, SSH and VNC session. Watermark it. Block copy-paste and downloads. Grant time-boxed elevated access, all without a separate PAM product."),
    ("Reseller, referral, MSSP and technology-alliance tracks — with MDF support, a partner portal and dedicated enablement. Gartner projects 60% of enterprises will phase out VPNs within five years.",
     "Reseller, referral, MSSP and technology-alliance tracks, with MDF support, a partner portal and dedicated enablement. Gartner projects 60% of enterprises will phase out VPNs within five years."),
    ("Security used to be a castle with a moat. Then the walls disappeared. Here's the model that replaced them — and how to implement it.",
     "Security used to be a castle with a moat. Then the walls disappeared. Here's the model that replaced them, and how to implement it."),
    ("Three plans, billed annually. Start small and scale — talk to us for a quote against your own user count.",
     "Three plans, billed annually. Start small and scale. Talk to us for a quote against your own user count."),
    ("Vault, rotate and broker privileged credentials so secrets never live on the endpoint — access is granted just-in-time and fully logged.",
     "Vault, rotate and broker privileged credentials so secrets never live on the endpoint. Access is granted just in time and fully logged."),
    ("WEB, RDP, SSH and VNC apps open straight from the browser. Perfect for contractors, BYOD and new joiners — full security, nothing to deploy.",
     "WEB, RDP, SSH and VNC apps open straight from the browser. Good for contractors, BYOD and new joiners: full security, nothing to deploy."),
    ("When the goal is secure access — not a full virtual desktop — InstaSafe ZTNA delivers device trust, DLP and session control without virtualization licensing.",
     "When the goal is secure access rather than a full virtual desktop, InstaSafe ZTNA delivers device trust, DLP and session control without virtualization licensing."),
    ("25 posture check types, 144 named rules, 1,500+ OS/device combinations. Only compliant devices connect — evaluated at login and continuously.",
     "25 posture check types, 144 named rules, 1,500+ OS/device combinations. Only compliant devices connect, and the check repeats during the session."),
    ("Access decisions from context — IP, geolocation, time, device, role. The same credentials mean different things at 3 a.m. from a new country.",
     "Access decisions from context: IP, geolocation, time, device, role. The same credentials mean different things at 3 a.m. from a new country."),
    ("Browser-only secure access to web apps — no agent, any OS, any device. Built for third parties, BYOD, and instant scale.",
     "Browser-only secure access to web apps, with no agent, on any OS and any device. Built for third parties, BYOD, and instant scale."),
    ("Campus systems, research data, and a population that turns over every year — access control built for churn, BYOD, and lean IT.",
     "Campus systems, research data, and a population that turns over every year. Access control built for churn, BYOD, and lean IT."),
    ("Client-auditable access control for delivery centres — project-scoped access, ODC-equivalent controls without the physical ODC, clean evidence for every client audit.",
     "Client-auditable access control for delivery centres: project-scoped access, ODC-equivalent controls without the physical ODC, and clean evidence for every client audit."),
    ("Contractors reach exactly the systems in scope — clientless, time-boxed, recorded. Access ends when the contract does.",
     "Contractors reach exactly the systems in scope, clientless, time-boxed and recorded. Access ends when the contract does."),
    ("Critical-infrastructure operators under CEA/CERT-In expectations — governed access to enterprise and plant-adjacent applications, vendor channels with replay, honest OT scope.",
     "Critical-infrastructure operators under CEA/CERT-In expectations: governed access to enterprise and plant-adjacent applications, vendor channels with replay, and an honest account of OT scope."),
    ("DBAs and analysts connect through identity-bound, logged sessions — not shared connection strings. PostgreSQL, MSSQL, SQL Server GA.",
     "DBAs and analysts connect through identity-bound, logged sessions rather than shared connection strings. PostgreSQL, MSSQL, SQL Server GA."),
    ("DPDP, RBI, SEBI, IRDAI, PCI DSS, HIPAA, ISO 27001 — the access-control evidence layer, built in.",
     "DPDP, RBI, SEBI, IRDAI, PCI DSS, HIPAA, ISO 27001. The access-control evidence they ask for, built in."),
    ("Directories, identity providers, SIEM, and the app stack — where InstaSafe plugs into what you already run.",
     "Directories, identity providers, SIEM, and the app stack: where InstaSafe plugs into what you already run."),
    ("Does your ZTNA vendor see your traffic? Ours can't. Control plane and data plane, separated by design — with an honest table of what we can and cannot see.",
     "Does your ZTNA vendor see your traffic? Ours can't. Decisions and traffic travel separately by design, and there is an honest table of what we can and cannot see."),
    ("Draw the map your access respects. Country, region, and radius conditions on every session — with drag-the-pin live demo.",
     "Draw the map your access respects. Country, region, and radius conditions on every session, with a drag-the-pin live demo."),
    ("Honest comparisons with the criteria that matter — architecture, depth, deployment, and what happens to your data.",
     "Honest comparisons on the criteria that matter: architecture, depth, deployment, and what happens to your data."),
    ("IRDAI-aligned access control for insurers, brokers, and corporate agents — agent networks, TPAs, and policyholder data under one governed access model.",
     "IRDAI-aligned access control for insurers, brokers, and corporate agents. Agent networks, TPAs, and policyholder data under one governed access model."),
    ("Identity & Access Management explained: directories, authentication, authorization and lifecycle — and how IAM feeds every zero trust access decision in InstaSafe.",
     "Identity & Access Management explained: directories, authentication, authorization and lifecycle, and how IAM feeds every zero trust access decision in InstaSafe."),
    ("Impersonation detection from behaviour patterns — because a stolen credential can't steal habits.",
     "Impersonation detection from behaviour patterns, because a stolen credential can't steal habits."),
    ("Join remote devices to your corporate AD domain over ZTNA — push GPO, enforce compliance, no VPN and no office visit.",
     "Join remote devices to your corporate AD domain over ZTNA. Push GPO and enforce compliance, with no VPN and no office visit."),
    ("Making enterprise security simple, scalable, and honest — from Bengaluru to five continents.",
     "Making enterprise security simple, scalable, and honest, from Bengaluru to five continents."),
    ("Modular per-user pricing — SSO, MFA, or the full Zero Trust platform. No appliances, no hidden tiers.",
     "Modular per-user pricing: SSO, MFA, or the full Zero Trust platform. No appliances and no hidden tiers."),
    ("Most VDI exists to solve an access problem. Solve the access problem directly — RDP/apps through a governed portal at a fraction of the operational weight.",
     "Most VDI exists to solve an access problem. Solve the access problem directly: RDP and apps through a governed portal, at a fraction of the operational weight."),
    ("Move fast without exposed staging servers. Developer-speed Zero Trust — SSH, CI/CD, and production access governed, invisible, and audit-ready for partner due diligence.",
     "Move fast without exposed staging servers. SSH, CI/CD, and production access stay governed, invisible, and audit-ready for partner due diligence."),
    ("NIST SP 800-207-aligned access for departments and public enterprises — vendor oversight, data sovereignty posture, and audit evidence at institutional scale.",
     "NIST SP 800-207-aligned access for departments and public enterprises: vendor oversight, data sovereignty posture, and audit evidence at institutional scale."),
    ("One access model for employees, contractors, and BYOD — office, home, or field. Every app type, every device class, one policy engine.",
     "One access model for employees, contractors, and BYOD, whether they are in the office, at home, or in the field. Every app type, every device class, one set of rules."),
    ("Patient data, research IP, and third-party ecosystems under least-privilege access — DPDP/HIPAA-supporting evidence built in.",
     "Patient data, research IP, and third-party ecosystems under least-privilege access, with DPDP and HIPAA evidence built in."),
    ("Plant systems, OEM support access, design IP, and a multi-site workforce — governed remote access for the shop-floor era of connectivity.",
     "Plant systems, OEM support access, design IP, and a multi-site workforce. Governed remote access for a connected shop floor."),
    ("RBI's NBFC cyber norms with a lean IT team — MFA, vendor control, and audit evidence without enterprise-scale overhead.",
     "RBI's NBFC cyber norms with a lean IT team: MFA, vendor control, and audit evidence without enterprise-scale overhead."),
    ("RBI-aligned access control — MFA everywhere, vendor session recording, geofenced admin access, complete audit trails.",
     "RBI-aligned access control: MFA everywhere, vendor session recording, geofenced admin access, and complete audit trails."),
    ("Recorded, step-up-gated, time-boxed admin access to servers and consoles — the practical core of PAM through Zero Trust.",
     "Recorded, step-up-gated, time-boxed admin access to servers and consoles. The practical core of PAM, through Zero Trust."),
    ("SSH, Git, Jenkins, Jira, staging — governed and invisible to the internet, without changing how developers work.",
     "SSH, Git, Jenkins, Jira and staging: governed and invisible to the internet, without changing how developers work."),
    ("Split-plane privacy, published console-level depth, Gartner recognition, and 13+ years of Zero Trust — the case in one page.",
     "Split-plane privacy, published console-level depth, Gartner recognition, and 13+ years of Zero Trust. The case in one page."),
    ("The Software-Defined Perimeter explained: dark infrastructure, single packet authorization and verify-then-connect — and how the SDP pattern relates to ZTNA products like InstaSafe.",
     "The Software-Defined Perimeter explained: dark infrastructure, single packet authorization and verify-then-connect, and how the SDP pattern relates to ZTNA products like InstaSafe."),
    ("Work-from-home seats with floor-grade controls — VoIP-friendly access, watermarking, per-seat attribution, and client-auditable evidence.",
     "Work-from-home seats with floor-grade controls: VoIP-friendly access, watermarking, per-seat attribution, and client-auditable evidence."),
    ("Zero Trust Network Access explained: verify-then-connect access to single applications instead of network-wide VPN trust — how it works, how it differs from a VPN, and where InstaSafe fits.",
     "Zero Trust Network Access explained: verify-then-connect access to single applications instead of network-wide VPN trust. How it works, how it differs from a VPN, and where InstaSafe fits."),
    ("Zero Trust explained from first principles — the model, the architecture (NIST SP 800-207), ZTNA vs ZTAA vs SDP, and how to actually start. No jargon required to begin.",
     "Zero Trust explained from first principles: the model, the architecture (NIST SP 800-207), ZTNA vs ZTAA vs SDP, and how to actually start. No jargon required to begin."),
    ("Zero Trust for voice — remote VoIP without VPN latency, jitter, or exposure. Privacy-first by architecture.",
     "Zero Trust for voice: remote VoIP without VPN latency, jitter, or exposure. Private by architecture."),
    # the three factual items
    ("InstaSafe is one of Asia's fastest-growing cybersecurity companies — building zero trust access for regulated sectors from Bengaluru, California and Germany.",
     "InstaSafe has built zero trust access since 2012, from Bengaluru, California and Germany, for banks, PSUs and other regulated industries."),
]

FACTUAL = [
    ("components/home2/IzMfaHub.tsx", "Nine methods. Pick per group, not per company.",
     "Six methods. Pick per group, not per company.", 1,
     "MFA count aligned to Content Master, the nav and the MFA page, which all say six"),
    ("components/home2/IzMfaHub.tsx", "Nine methods, assigned per user group rather than one choice for the whole company.",
     "Six methods, assigned per user group rather than one choice for the whole company.", 1,
     "same count, the hub's second reference"),
]

applied, failed = [], []


def swap(path, pairs, label_fn):
    src = io.open(path, encoding="utf-8").read()
    out = src
    for old, new in pairs:
        c = out.count(old)
        if c == 0:
            failed.append((path, label_fn(old), "no match"))
            continue
        out = out.replace(old, new)
        applied.append((path, label_fn(old), c))
    if out != src:
        io.open(path, "w", encoding="utf-8", newline="").write(out)


for f in ["lib/site.ts", "lib/site-ia.ts"]:
    swap(f, [(a, b) for a, b in H1 if a != b], lambda o: "H1 sentence case: " + o[:52])
    swap(f, DESC, lambda o: "description: " + o[:52])

for path, old, new, n, why in FACTUAL:
    src = io.open(path, encoding="utf-8").read()
    c = src.count(old)
    if c != n:
        failed.append((path, why, "expected %d, found %d" % (n, c)))
        continue
    io.open(path, "w", encoding="utf-8", newline="").write(src.replace(old, new))
    applied.append((path, "FACTUAL: " + why, c))

print("APPLIED", len(applied))
for p, l, c in applied:
    print("  +", l)
print("\nNO MATCH (already changed, or lives elsewhere):", len(failed))
for p, l, w in failed:
    print("  .", p, "|", l, "|", w)
