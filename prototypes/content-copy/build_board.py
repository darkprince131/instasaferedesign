# -*- coding: utf-8 -*-
"""Copy-review board: current site language vs proposed plain language.

Nothing here touches the site. The current strings were captured from the
rendered pages into docs/content/backup/2026-08-20/ (that folder is the
backup the rewrite can always be rolled back against). This script renders
the side-by-side sheet at prototypes/content-copy/index.html, served at
http://localhost:8123/content-copy/.

Editing rules the proposals follow:
  - A reader who runs a business, not a network, understands every line.
  - Keywords Google ranks the pages for stay in headlines and titles:
    Zero Trust, ZTNA, ZTAA, MFA, SSO, IAM, VPN alternative, device posture.
  - Jargon is translated, not deleted: the technical term can stay in a
    spec chip or a second sentence, but never as the load-bearing word.
  - Internal vocabulary (storyboard labels like "Signature interactive")
    never faces a visitor.
  - No em dashes in proposed copy (humanizer rule; they read as machine
    voice at this density).
"""
import html, io, os

P = []  # (page, url, rows) ; row = (where, current, proposed, why)

P.append(("Home", "/", [
 ("Hero sub",
  "InstaSafe checks identity, device and policy on every request — and logs the decision in a format your auditor can read.",
  "InstaSafe checks who is asking, what device they are on, and what the rules allow. Every request, every time. Each decision goes into a log your auditor can actually read.",
  "Same promise, no abstract nouns doing the work. Keeps identity/device/policy ideas for crawlers in plain words."),
 ("'The problem' section sub",
  "Keep your applications invisible to the internet. No open network, no lateral movement — just secure, per-session access.",
  "Your applications stay invisible to the internet. There is no open network for an attacker to wander through. Each person gets one private, encrypted connection to one app at a time.",
  "'Lateral movement' and 'per-session' are analyst words. The picture of wandering a network is the plain version of the same claim."),
 ("Proof chip",
  "Works at the IP layer _ Access for legacy, thick-client and custom applications, not just browsers.",
  "Works below the browser _ Older software, desktop apps and custom tools connect too, not just websites. (Engineers: this is IP-layer, L3/L4.)",
  "Lead with what it means; keep the technical term as an aside for the technical reader and the crawler."),
 ("ZTNA deep-dive heading",
  "Access at the IP layer, for the applications a browser can't reach.",
  "For the applications a browser can't open.",
  "The homepage-plain rule. The IP-layer detail already lives in the spec chips right under it."),
 ("ZTNA deep-dive body (2nd para)",
  "InstaSafe ZTNA carries them. The gateway runs drop-all with single packet authorization, so it answers nothing until a verified request arrives. Then it opens one tunnel to one resource.",
  "InstaSafe ZTNA carries them. Our gateway stays silent until a verified request arrives, so a scanner sees nothing there at all. Then it opens one tunnel, to one application, for one session.",
  "'Drop-all with single packet authorization' stays in the spec chip below; the sentence now says what that feels like from outside."),
 ("Control-surface eyebrow + heading",
  "Control surface _ / Decide the session, then govern it.",
  "one agent, every control_ / First decide the session. Then control what happens inside it.",
  "'Control surface' is our internal name for the section. 'Govern' is policy-speak."),
 ("Console section heading",
  "Five tools in, one way in out.",
  "Five tools go in. One comes out.",
  "The current line reads like a typo ('one way in out'). Short fix, same joke."),
 ("MFA hub headline (COUNT CONFLICT)",
  "Nine methods. Pick per group, not per company.",
  "Six methods. Pick per group, not per company.",
  "FLAG, needs your ruling: home says nine; the MFA page, the nav and the Content Master all say six. The hub counts SMS OTP, backup codes and device certificates on top of the official six. Either the six is wrong everywhere else or this hub over-counts. Proposal assumes six is the truth."),
 ("Kept as is",
  "Password sprawl isn't a user problem, it's an offboarding problem. / MFA on every action trains people to approve without reading. / Ditch the VPN. Keep your apps invisible.",
  "(no change)",
  "These already sound like a person. The pass protects lines like these, it does not flatten them."),
]))

P.append(("Identity & Access Management", "/platform/iam", [
 ("Section eyebrow (the one you flagged)",
  "Signature interactive",
  "watch it decide_",
  "'Signature interactive' is the storyboard's internal slot name. It leaks on FOUR pages: IAM, MFA, Device Binding, Posture Check. Same replacement everywhere; the heading under it already sells the section."),
 ("Hero lead",
  "One identity layer across on-prem, cloud and hybrid — directory sync, SSO, MFA and risk-based decisions from a single control plane.",
  "One place that knows who your people are and what they may open. It syncs with the directory you already run, handles single sign-on and MFA, and weighs the risk before every login. On-prem, cloud, or both.",
  "'Identity layer' and 'control plane' are architect words. SSO, MFA, directory sync all stay for search."),
 ("Directory section eyebrow + heading",
  "Directory & provider / Consume identity. Then issue it.",
  "your accounts, one place_ / Bring the accounts you already have.",
  "'Consume identity, then issue it' is a systems diagram in verb form. The body under it already explains the issuing half."),
 ("Problem section heading",
  "Identity drifts. Quietly, and in every direction.",
  "User lists go stale. Quietly, and everywhere.",
  "'Identity drifts' is abstract; a stale user list is the thing a buyer has actually seen."),
 ("Problem card title",
  "Access nobody can evidence",
  "Access nobody can prove",
  "'Evidence' as a verb is auditor dialect."),
 ("Quick-scan eyebrow",
  "Quick scan",
  "at a glance_",
  "Small, but 'quick scan' is our label, not the reader's."),
 ("Kept as is",
  "The right user, the right resource, the right time. / One person. Four contexts. Four answers. / A login page is not access control. What it opens is.",
  "(no change)",
  "The heading you asked about is fine; only its eyebrow was jargon."),
]))

P.append(("Endpoint Controls", "/platform/endpoint-controls", [
 ("Outcome title",
  "Insider risk gets guardrails",
  "Insider mistakes hit a wall",
  "'Guardrails' is consultant furniture. 'Insider' stays; it is the keyword."),
 ("Kept as is",
  "Access granted is not the end of the story. / Six things a session will not do for you. / The session ends. The evidence stays.",
  "(no change)",
  "This page was written after the plain-language turn and mostly passes."),
]))

P.append(("Platform overview", "/platform", [
 ("Hero sub",
  "Identity, device, network and application — every layer verified on every request. One console, one agent, one policy engine.",
  "Every request is checked four ways: the person, their device, the network they are on, and the app they want. You run all of it from one console, with one agent on the device and one set of rules everywhere.",
  "'Policy engine' becomes 'one set of rules'. The four layers become a countable sentence."),
 ("Pillar card",
  "One policy engine — Consistent access decisions across every user, app and location.",
  "One rulebook — The same access rules apply to every person, every app, every location.",
  "Same idea, household word."),
]))

P.append(("Multi-Factor Authentication", "/multifactor-authentication", [
 ("Section eyebrow",
  "Signature interactive",
  "watch it decide_",
  "Same internal-label leak as IAM."),
 ("Kept as is",
  "A password is a guess. Prove it's really them. / Two kinds of proof, not two secrets. / something you know, something you have, something you are",
  "(no change)",
  "This page is the plain-language benchmark the others should meet. MFA keyword solidly placed."),
]))

P.append(("Zero Trust Network Access", "/zero-trust-network-access", [
 ("Hero sub",
  "Connect users to IP-layer resources — thick clients, legacy systems, network protocols — without putting your network on the internet.",
  "Connect people to the systems a browser can't open: older software, desktop clients, remote machines. Your network itself never touches the internet.",
  "'IP-layer resources' means nothing to a buyer. ZTNA keyword stays in the H1 and title."),
 ("Kept as is",
  "Network access that assumes nothing and verifies everything.",
  "(no change)",
  "Clear, and it is the ZTNA H1 Google sees."),
]))

P.append(("Zero Trust Application Access", "/zero-trust-application-access", [
 ("Kept as is",
  "One portal. Every app. No network exposed. / The person signing in gets a page of applications, not a network.",
  "(no change)",
  "Already the plainest of the platform pages."),
]))

P.append(("Solutions", "/solutions", [
 ("Section heading",
  "One policy engine. Every access case.",
  "One set of rules. Every access case.",
  "Third 'policy engine' on the crawl path; a rulebook is the same thing in plain sight."),
 ("Kept as is",
  "Same platform. Fourteen access problems. / You bought virtual desktops to keep data off unmanaged machines. That's an access control problem solved with a hardware bill.",
  "(no change)",
  "The VDI line is the best sentence on the site. Untouched."),
]))

P.append(("Why InstaSafe", "/why-instasafe-zero-trust", [
 ("Hero sub",
  "Most Zero Trust vendors inspect your traffic on their infrastructure. We architected ourselves out of your data path — and publish the numbers others keep vague.",
  "Most Zero Trust vendors pass your traffic through their own servers and read it on the way. Ours never touches us: it goes straight from your people to your apps. And every number we claim links to its proof.",
  "'Architected ourselves out of your data path' is the claim in engineer voice; the rewrite is the same claim in buyer voice."),
 ("Section heading",
  "We are not in it.",
  "Your data path. We are not in it.",
  "Alone on the page the line has no antecedent; four words give it one."),
 ("Numbers section sub (first line)",
  "Enumerable controls are the difference between a security posture and a security story.",
  "Numbers you can count are the difference between security and a security story.",
  "'Enumerable controls' is a phrase only we enjoy."),
]))

P.append(("Single Sign-On", "/zero-trust-features/single-sign-on", [
 ("What-is answer (last clause)",
  "...the user authenticates once to an identity provider, which then vouches for them to each application using a cryptographic assertion, most commonly SAML.",
  "...the user signs in once, and that one login then vouches for them to every app with a signed pass the apps trust. The standard behind the pass is called SAML.",
  "SAML stays (it is searched for); 'cryptographic assertion' becomes what it is: a signed pass."),
 ("Kept as is",
  "Log in once. Get everything you're allowed. / Onboarding is 'add to group'. Offboarding is 'disable user'.",
  "(no change)",
  "Good, human, keyworded."),
]))

P.append(("Browser-tab titles (what you saw on hover)", "title tags", [
 ("Home <title>",
  "InstaSafe ZTNA — Stop Juggling Security Tools. Start Controlling Access.",
  "InstaSafe ZTNA — Secure Access to Every App, Without the VPN",
  "The line you flagged. 'Stop juggling' is ad-speak; the proposal states the product and keeps ZTNA, secure access and VPN for search."),
 ("Login-race + Always-on <title>",
  "One login beats six — the SSO login race | InstaSafe | InstaSafe  /  Always-On Verification — Zero Trust Features | InstaSafe | InstaSafe",
  "(bug fix) drop the doubled '| InstaSafe'",
  "Two pages append the brand twice. Template bug, not copy; fixed in the same pass."),
 ("Careers <title> + meta description",
  "Instasafe Careers | Instasafe Jobs / 'Discover InstaSafe: a cybersecurity leader offering innovative solutions... Explore our offerings and join our team!'",
  "Careers at InstaSafe | InstaSafe / 'Open roles at InstaSafe. We build zero trust access from Bengaluru, and we hire for engineering, sales and support.'",
  "Lowercase 'Instasafe' twice, keyword-stuffed, and the description is old-site boilerplate with a sales exclamation."),
 ("All other titles",
  "e.g. Multi-Factor Authentication (MFA) — InstaSafe / VPN Alternative — Replace Your VPN with Zero Trust",
  "(no change)",
  "The rest are clean: keyword first, brand last, no slogans."),
]))

P.append(("Trust Engine", "/platform/trust-engine", [
 ("H1",
  "The Trust Engine (deep-dive)",
  "The Trust Engine, explained.",
  "'(deep-dive)' is the storyboard's archetype label, same leak family as 'Signature interactive'."),
 ("Lead",
  "The policy evaluation layer behind every InstaSafe session — what it weighs, what raises risk, and what it does when risk crosses the line.",
  "The decision-maker behind every InstaSafe session: what it weighs, what raises risk, and what happens when risk crosses the line.",
  "'Policy evaluation layer' is architecture; 'decision-maker' is the same thing in one word."),
]))

P.append(("Careers", "/careers", [
 ("Page intro",
  "Working at InstaSafe is more than just a Job. It is an opportunity to find solutions to hard problems. It's about innovating the next generation of cybersecurity. So, if you have a knack...",
  "We build security products from Bengaluru, and we hire people who like hard problems. The open roles are below.",
  "Old-site boilerplate: 'more than just a Job', 'innovating the next generation', 'knack'. Two honest sentences beat four borrowed ones."),
]))

P.append(("About us", "/about-us", [
 ("Hero / description (YOUR CALL)",
  "InstaSafe is one of Asia's fastest-growing cybersecurity companies — building zero trust access for regulated sectors from Bengaluru, California and Germany.",
  "InstaSafe has built zero trust access since 2012, from Bengaluru, California and Germany, for banks, PSUs and regulated industries.",
  "'One of Asia's fastest-growing' is a promo claim with no citation on the page. If it has a source, keep it and cite it; otherwise the dated, checkable version reads stronger."),
]))

P.append(("Contact us", "/contact-us", [
 ("Description (CHECK)",
  "Offices in Bengaluru, Walnut CA and Urbar.",
  "(verify) 'Urbar' — is that the intended German office town?",
  "Reads like a typo to most visitors either way; if it is Urbar, Germany, say 'Urbar, Germany' so it doesn't look like one."),
]))

P.append(("Device Binding / Posture / Always-On", "/zero-trust-features/*", [
 ("Binding lead",
  "Every device is reviewed, approved and certificated before its first session — and revocable in one click after its last.",
  "Every device is reviewed and approved before its first session, and can be cut off in one click after its last.",
  "'Certificated' and 'revocable' are compliance dialect."),
 ("Kept as is",
  "Credentials say who. Binding says from what. / The user checked out. Is the laptop lying? / A password is a moment, not a perimeter. / Lose the laptop. Keep control.",
  "(no change)",
  "These four are the plain-language high bar on the whole site."),
]))

P.append(("Comparison + guide pages", "/zero-trust-vs-vpn · /craft-a-zero-trust-strategy", [
 ("zero-trust-vs-vpn description",
  "A side-by-side on trust model, attack surface, lateral movement and data path — and a migration path off the VPN.",
  "A side-by-side comparison: what each one trusts, what each one exposes, and how far an attacker can travel inside. Plus the path off your VPN.",
  "Four analyst nouns in a row; the rewrite says what each noun means."),
 ("craft-a-zero-trust-strategy description",
  "A practical maturity model and implementation path — from VPN replacement to full microsegmentation — mapped to how InstaSafe ZTNA deploys.",
  "A step-by-step path from replacing the VPN to locking down every part of your network, mapped to how InstaSafe actually deploys.",
  "'Maturity model' and 'microsegmentation' survive on the page for searchers; the description sells the plain version."),
]))

P.append(("Solutions detail pages", "/solutions/* (31 pages)", [
 ("Nine 'secure-access-for-X' descriptions (TEMPLATE, one fix covers all nine)",
  "Bring identity, MFA, device posture and session controls to [X] — secured through the InstaSafe access layer, agentless or with a lightweight client.",
  "Put a check in front of [X]: the right person, on an approved device, in a session you can audit. Works straight from the browser, or with a small client app.",
  "All nine pages (GitHub, GitLab, Jira, Salesforce, Zoho, Google Workspace, Microsoft 365, OWA, IceWarp) share this identical sentence — a duplicate-content signal for Google AND jargon. One new template, phrased per app."),
 ("idam-access-control description",
  "21 policy combinations across source identity and destination, with Allow / Deny / Bypass and contextual conditions.",
  "Decide access with 21 rule combinations: who is asking, what they want to reach, and the conditions around the request. Allow it, deny it, or wave it through.",
  "The numbers stay; the grammar becomes a sentence a buyer can say aloud."),
 ("idam-directory-sync description",
  "Azure AD / Entra, Google Workspace and SCIM 2.0 — inbound and outbound — with full AD bind.",
  "Syncs your users from Azure AD / Entra, Google Workspace, or anything that speaks SCIM. Both directions, with full Active Directory support.",
  "'Inbound and outbound with full AD bind' is a datasheet fragment."),
 ("Kept as is (group)",
  "Stop Data Before It Walks Out. / Joiner, Mover, Leaver — Handled. / The DaaS Bill, Without the DaaS. / Filter the Web. Without the Appliance. / Secure Access, Not Virtual Desktops.",
  "(no change)",
  "The legacy H1 set is better than its reputation; most already pass the plain test."),
]))

P.append(("Case studies / industries", "/case-studies/* (7 pages)", [
 ("Kept as is (group)",
  "Zero Trust for Banking & BFSI / ...for Logistics / ...for ERP Access / ...for SAP Access / ...for IT, ITES & BPM / ...for Real Estate — with their one-line descriptions.",
  "(no change)",
  "H1s are exact-match industry keywords and the descriptions are concrete (RBI-aligned, on-premise, geofencing). This is what these pages are for."),
]))

P.append(("Site-wide rules (apply after consent, mechanical)", "global", [
 ("Legacy H1 capitalisation",
  "Stop Data Before It Walks Out. / Sync Every Directory. / Govern Identity End to End. (Title Case on ~50 legacy pages)",
  "Stop data before it walks out. / Sync every directory. / Govern identity end to end.",
  "New pages use sentence case; legacy pages shout Title Case. One convention across the site, and sentence case is the house style."),
 ("Em dashes in meta descriptions",
  "Nearly every description joins clauses with ' — ' (often twice per sentence).",
  "Replace with periods or colons during the apply pass.",
  "House tic that machine-voice detectors and humans both notice at this density. Titles and H1s are already clean of it."),
 ("'Signature interactive' eyebrow",
  "Visible on /platform/iam, /multifactor-authentication, /zero-trust-features/device-binding, /zero-trust-features/device-posture-check",
  "watch it decide_",
  "Internal storyboard vocabulary, replaced in one sweep."),
]))

NOTE = ("Coverage: all 84 indexable pages were captured to docs/content/backup/2026-08-20/ (verbatim, with "
        "titles and descriptions) — that's the rollback point. This sheet reviews every page: the ten "
        "deep-dive pages row by row, the rest at title/H1/description level, plus template and site-wide "
        "rules that cover the long tail (the nine secure-access pages share one template row, the 50 legacy "
        "Title-Case H1s share one rule row). Pages marked '(no change)' were read and deliberately left "
        "alone. Scaffold body sections (feature bullets inside the ~55 registry pages) are batch 3, after "
        "this direction is approved. Blog posts live in Ghost and are out of scope. Nothing is applied "
        "until you say so.")

def esc(s): return html.escape(s)

rows_html = []
for page, url, rows in P:
    rows_html.append(f'<h2>{esc(page)} <span class="u">{esc(url)}</span></h2><table>'
                     '<tr><th style="width:14%">Where</th><th style="width:34%">Current</th>'
                     '<th style="width:34%">Proposed</th><th>Why</th></tr>')
    for where, cur, prop, why in rows:
        cls = ' class="keep"' if prop == "(no change)" else ""
        rows_html.append(f'<tr{cls}><td>{esc(where)}</td><td>{esc(cur)}</td>'
                         f'<td>{esc(prop)}</td><td>{esc(why)}</td></tr>')
    rows_html.append("</table>")

doc = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Copy review — plain language pass, batch 1</title>
<style>
:root{{--bg:#F7F4EF;--ink:#22221F;--mid:#6E6A63;--hair:#E2DDD4;--acc:#F2621A;--card:#fff;
--mono:ui-monospace,SFMono-Regular,Menlo,monospace}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);
font-family:"Helvetica Neue",Inter,system-ui,Arial,sans-serif;line-height:1.55;font-size:14.5px}}
.w{{max-width:1280px;margin:0 auto;padding:44px 26px 90px}}
h1{{font-size:26px;letter-spacing:-.02em;margin:0 0 6px}}
.lede{{color:var(--mid);max-width:88ch;margin:0 0 8px}}
.note{{border-left:2px solid var(--acc);padding:10px 14px;background:var(--card);
border:1px solid var(--hair);border-left:2px solid var(--acc);border-radius:8px;
color:var(--mid);max-width:100ch;margin:18px 0 8px}}
h2{{font-size:15px;margin:40px 0 10px;letter-spacing:-.01em}}
h2 .u{{font-family:var(--mono);font-size:11px;color:var(--acc);font-weight:400;margin-left:8px}}
table{{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--hair);
border-radius:10px;overflow:hidden}}
th{{text-align:left;font-family:var(--mono);font-size:10px;letter-spacing:.12em;
text-transform:uppercase;color:var(--mid);font-weight:400;padding:9px 12px;
border-bottom:1px solid var(--hair);background:#FBFAF7}}
td{{padding:11px 12px;border-bottom:1px solid var(--hair);vertical-align:top}}
tr:last-child td{{border-bottom:0}}
td:nth-child(2){{color:#6E6A63}}
td:nth-child(3){{font-weight:500}}
tr.keep td:nth-child(3){{color:#1E9E52;font-weight:600}}
td:nth-child(4){{color:var(--mid);font-size:13px}}
</style></head><body><div class="w">
<h1>Plain-language pass, batch 1</h1>
<p class="lede">Ten pages, current copy against proposed copy. Green rows are lines the pass
deliberately protects. Every current string is also backed up verbatim in
<code>docs/content/backup/2026-08-20/</code>. Nothing on the site changes until you approve;
say which rows to apply, or "all", or mark edits.</p>
<div class="note">{esc(NOTE)}</div>
{''.join(rows_html)}
</div></body></html>"""

out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "index.html")
io.open(out, "w", encoding="utf-8").write(doc)
print("wrote", out, len(doc), "bytes,", sum(len(r) for _,_,r in P), "rows across", len(P), "pages")
