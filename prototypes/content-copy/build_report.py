# -*- coding: utf-8 -*-
"""Page-by-page content report.

Three things per page: what the page says right now, what this batch changed
locally (applied but unpublished), and what is still proposed but NOT applied
because it needs a decision.

Inputs:  docs/content/backup/2026-08-20/_digest.json  (before the pass)
         docs/content/backup/2026-08-20/_after.json   (after the pass)
Output:  prototypes/content-copy/report.html
"""
import html
import io
import json
import os

B = os.path.join("docs", "content", "backup", "2026-08-20")
after = json.load(io.open(os.path.join(B, "_after.json"), encoding="utf-8"))

APPLIED = {
    "/": [
        ("Browser-tab title",
         "InstaSafe ZTNA - Stop Juggling Security Tools. Start Controlling Access.",
         "InstaSafe ZTNA - Secure Access to Every App, Without the VPN"),
        ("Hero sub",
         "InstaSafe checks identity, device and policy on every request, and logs the decision in a format your auditor can read.",
         "InstaSafe checks who is asking, what device they are on, and what the rules allow. Every request, every time. Each decision goes into a log your auditor can actually read."),
        ("ZTNA section heading",
         "Access at the IP layer, for the applications a browser can't reach.",
         "For the applications a browser can't open."),
        ("Console section heading",
         "Five tools in, one way in out.",
         "Five tools go in. One comes out."),
    ],
    "/platform/iam": [
        ("Section eyebrow", "Signature interactive", "watch it decide_"),
        ("Problem heading", "Identity drifts. Quietly, and in every direction.",
         "User lists go stale. Quietly, and in every direction."),
        ("Problem card", "Access nobody can evidence", "Access nobody can prove"),
        ("Directory heading", "Consume identity. Then issue it.", "Bring the accounts you already have."),
    ],
    "/multifactor-authentication": [("Section eyebrow", "Signature interactive", "watch it decide_")],
    "/zero-trust-application-access": [("Section eyebrow", "Signature interactive", "watch it decide_")],
    "/zero-trust-features/device-posture-check": [("Section eyebrow", "Signature interactive", "watch it decide_")],
    "/zero-trust-features/device-binding": [
        ("Section eyebrow", "Signature interactive", "watch it decide_"),
        ("Hero lead",
         "Every device is reviewed, approved and certificated before its first session, and revocable in one click after its last.",
         "Every device is reviewed and approved before its first session, and can be cut off in one click after its last."),
        ("FAQ answer", "a machine an administrator has already reviewed and certificated.",
         "a machine an administrator has already reviewed and approved."),
    ],
    "/platform/endpoint-controls": [("Outcome title", "Insider risk gets guardrails", "Insider mistakes hit a wall")],
    "/platform/trust-engine": [
        ("H1", "The Trust Engine (deep-dive)", "The Trust Engine, explained."),
        ("Lead", "The policy evaluation layer behind every InstaSafe session...",
         "The decision-maker behind every InstaSafe session..."),
        ("Description", "21 policy combinations... The decision layer behind every session.",
         "21 rule combinations... The decision-maker behind every session."),
    ],
    "/solutions": [("Section heading", "One policy engine. Every access case.", "One set of rules. Every access case.")],
    "/why-instasafe-zero-trust": [
        ("Numbers section", "Enumerable controls are the difference between a security posture and a security story.",
         "Numbers you can count are the difference between security and a security story."),
    ],
    "/zero-trust-features/single-sign-on": [
        ("What-is answer", "vouches for them to each application using a cryptographic assertion, most commonly SAML.",
         "vouches for them to every app with a signed pass the apps trust. The standard behind the pass is called SAML."),
    ],
    "/careers": [
        ("Meta description", "Discover InstaSafe: a cybersecurity leader offering innovative solutions... join our team!",
         "Open roles at InstaSafe. We build zero trust access for banks, PSUs and regulated industries, from Bengaluru. Engineering, sales and support."),
        ("Page intro", "Working at InstaSafe is more than just a Job... then this the place to be for you.",
         "We build security products from Bengaluru, and we hire people who like hard problems. If that sounds like your kind of work, the open roles are below."),
    ],
    "/zero-trust-features/always-on": [
        ("Title", "Always-On Verification - Zero Trust Features | InstaSafe | InstaSafe (brand twice)",
         "Always-On Verification: Zero Trust Features | InstaSafe"),
    ],
    "/zero-trust-features/single-sign-on/login-race": [
        ("Title", "One login beats six - the SSO login race | InstaSafe | InstaSafe (brand twice)",
         "One login beats six: the SSO login race | InstaSafe"),
    ],
    "/solutions/idam-access-control": [
        ("Description", "21 policy combinations across source identity and destination, with Allow / Deny / Bypass and contextual conditions.",
         "Decide access with 21 rule combinations: who is asking, what they want to reach, and the conditions around the request. Allow it, deny it, or wave it through."),
    ],
    "/solutions/idam-directory-sync": [
        ("Description", "Azure AD / Entra, Google Workspace and SCIM 2.0, inbound and outbound, with full AD bind.",
         "Syncs your users from Azure AD / Entra, Google Workspace, or anything that speaks SCIM. Both directions, with full Active Directory support."),
    ],
    "/zero-trust-vs-vpn": [
        ("Description", "A side-by-side on trust model, attack surface, lateral movement and data path, and a migration path off the VPN.",
         "A side-by-side comparison: what each one trusts, what each one exposes, and how far an attacker can travel inside. Plus the path off your VPN."),
    ],
    "/craft-a-zero-trust-strategy": [
        ("Description", "A practical maturity model and implementation path, from VPN replacement to full microsegmentation.",
         "A step-by-step path from replacing the VPN to locking down every part of your network, mapped to how InstaSafe actually deploys."),
    ],
}

TEMPLATE_PAGES = [
    "/solutions/secure-access-for-github", "/solutions/secure-access-for-gitlab",
    "/solutions/secure-access-for-jira", "/solutions/secure-access-for-salesforce",
    "/solutions/secure-access-for-zoho", "/solutions/secure-access-for-google-workspace",
    "/solutions/securing-access-for-microsoft-365", "/solutions/secure-access-for-outlook-web-access",
    "/solutions/securing-access-for-icewarp-email",
]
for _p in TEMPLATE_PAGES:
    APPLIED.setdefault(_p, []).append((
        "Description (one shared template, so this fixed all nine at once)",
        "Bring identity, MFA, device posture and session controls to [X], secured through the InstaSafe access layer, agentless or with a lightweight client.",
        "Put a check in front of [X]: the right person, on an approved device, in a session you can audit. Works straight from the browser, or with a small client app."))

PENDING = [
    ("Home and the MFA hub", "CONFLICT, your ruling",
     "The home page says 'Nine methods. Pick per group, not per company.' The nav, the MFA page and Content Master all say six.",
     "Tell me which number is true. The hub looks like it counts SMS OTP, backup codes and device certificates on top of the official six. I did not guess."),
    ("/about-us", "UNCITED CLAIM, your ruling",
     "'InstaSafe is one of Asia's fastest-growing cybersecurity companies'",
     "Either keep it and cite the ranking, or use the checkable version: 'InstaSafe has built zero trust access since 2012, from Bengaluru, California and Germany, for banks, PSUs and regulated industries.'"),
    ("/contact-us", "FACT CHECK",
     "Offices listed as 'Bengaluru, Walnut CA and Urbar'",
     "Confirm Urbar is the intended German town. If it is, write 'Urbar, Germany' so it stops looking like a typo."),
    ("/careers title", "SEO-LOCKED, deliberately left alone",
     "'Instasafe Careers | Instasafe Jobs' (lowercase brand, keyword-stuffed)",
     "I proposed changing this and then found the code marks it as the exact string Google has indexed, using title.absolute to avoid a third brand mention. That is an SEO call, not a copy call, so it stands. The description and the page intro were rewritten."),
    ("About 37 legacy H1s", "HELD",
     "Title Case headlines: 'Stop Data Before It Walks Out.', 'Sync Every Directory.', 'Govern Identity End to End.'",
     "New pages use sentence case, these use Title Case. Converting them is mechanical churn across indexed pages and several read fine as they are. Worth deciding once, on purpose, rather than smuggling it into a language pass."),
    ("58 meta descriptions", "TRIED IT, THEN REVERTED",
     "Em dashes joining clauses in most page descriptions",
     "I ran the conversion and read all 58 results. About 20 came out worse: comma splices and list ambiguity, for example 'delivers that security, device trust, session control, DLP, without the virtualisation overhead.' The dash is doing real grammatical work there, so this needs hand-writing per line rather than a sweep."),
    ("About 55 scaffold pages", "BATCH 3",
     "Body sections below the fold on registry-driven pages",
     "Title, H1 and description are done for all 84 pages. The scaffold body blocks are the remaining surface and are queued behind your review of this batch."),
    ("Blog", "OUT OF SCOPE", "330 posts", "They live in Ghost, not in this repo."),
]

GROUPS = [
    ("Home", ["/"]),
    ("Platform", ["/platform", "/platform/iam", "/platform/endpoint-controls", "/platform/trust-engine", "/integrations"]),
    ("Core product pages", ["/multifactor-authentication", "/zero-trust-network-access", "/zero-trust-application-access",
                            "/zero-trust-features/single-sign-on", "/zero-trust-features/device-binding",
                            "/zero-trust-features/device-posture-check", "/zero-trust-features/always-on",
                            "/zero-trust-features/single-sign-on/login-race"]),
    ("Why, compare, guides", ["/why-instasafe-zero-trust", "/vpn-alternative", "/zero-trust-vs-vpn", "/what-is-zero-trust",
                              "/craft-a-zero-trust-strategy", "/instasafe-zero-trust-vs-zscaler-private-access",
                              "/instasafe-zero-trust-vs-fortinet-vpn", "/the-state-of-zero-trust-security-2023", "/glossary"]),
    ("Solutions", sorted(p for p in after if p.startswith("/solutions"))),
    ("Industries and case studies", sorted(p for p in after if p.startswith("/case-studies"))),
    ("Use-case pages", ["/secure-remote-access", "/secure-cloud-applications", "/secure-devops-access", "/secure-voip-access",
                        "/secure-enterprise-browser", "/clientless-remote-access", "/domain-joining"]),
    ("Company and resources", ["/about-us", "/careers", "/contact-us", "/partners", "/awards", "/instasafe-newsroom",
                               "/blog", "/resource-center", "/book-a-demo", "/instasafe-zero-trust-pricing",
                               "/instasafe-on-gem", "/security", "/sitemap"]),
    ("Legal", ["/privacy-policy", "/terms-and-conditions", "/ios-app-terms-of-use"]),
]


def esc(s):
    return html.escape(str(s))


seen = set()
body = []
total_edits = sum(len(v) for v in APPLIED.values())

for gname, paths in GROUPS:
    rows = []
    edited = 0
    for p in paths:
        if p in seen or p not in after:
            continue
        seen.add(p)
        a = after[p]
        ch = APPLIED.get(p, [])
        if ch:
            edited += 1
        chg = "".join(
            '<div class="chg"><b>{}</b><span class="was">{}</span><span class="now">{}</span></div>'.format(
                esc(w), esc(o), esc(n)) for w, o, n in ch)
        if not chg:
            chg = '<span class="none">read, left alone</span>'
        h1 = a["h1"][0] if a.get("h1") else ""
        rows.append(
            '<tr class="{}"><td class="p">{}</td><td><div class="t">{}</div><div class="h">{}</div>'
            '<div class="d">{}</div></td><td>{}</td></tr>'.format(
                "has" if ch else "", esc(p), esc(a.get("title", "")), esc(h1), esc(a.get("desc", "")[:230]), chg))
    if rows:
        body.append(
            '<h2>{} <span class="c">{} pages, {} edited</span></h2><table><tr><th style="width:19%">Page</th>'
            '<th style="width:42%">What the page says now</th><th>What changed in this batch</th></tr>{}</table>'.format(
                esc(gname), len(rows), edited, "".join(rows)))

pend_rows = "".join(
    '<tr><td class="p">{}</td><td><span class="tag">{}</span></td><td>{}</td><td>{}</td></tr>'.format(
        esc(w), esc(s), esc(c), esc(r)) for w, s, c, r in PENDING)

CSS = """
:root{--bg:#F7F4EF;--ink:#22221F;--mid:#6E6A63;--hair:#E2DDD4;--acc:#F2621A;--ok:#1E9E52;--card:#fff;
--mono:ui-monospace,SFMono-Regular,Menlo,monospace}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-size:14px;line-height:1.5;
font-family:"Helvetica Neue",Inter,system-ui,Arial,sans-serif}
.w{max-width:1400px;margin:0 auto;padding:40px 24px 90px}
h1{font-size:25px;margin:0 0 6px;letter-spacing:-.02em}
.lede{color:var(--mid);max-width:96ch;margin:0 0 18px}
.kpi{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0 24px}
.kpi div{background:var(--card);border:1px solid var(--hair);border-radius:9px;padding:10px 14px}
.kpi b{display:block;font-size:20px}
.kpi span{color:var(--mid);font-size:10px;font-family:var(--mono);letter-spacing:.1em;text-transform:uppercase}
h2{font-size:15px;margin:34px 0 9px}
h2 .c{font-family:var(--mono);font-size:11px;color:var(--acc);font-weight:400;margin-left:8px}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--hair);border-radius:9px;overflow:hidden}
th{text-align:left;font-family:var(--mono);font-size:10px;letter-spacing:.11em;text-transform:uppercase;color:var(--mid);
font-weight:400;padding:8px 11px;border-bottom:1px solid var(--hair);background:#FBFAF7}
td{padding:10px 11px;border-bottom:1px solid var(--hair);vertical-align:top}
tr:last-child td{border-bottom:0}
tr.has{background:#FEFBF7}
.p{font-family:var(--mono);font-size:11.5px;color:var(--acc);word-break:break-all}
.t{font-weight:600;font-size:13px}
.h{font-size:12.5px;margin-top:2px}
.d{color:var(--mid);font-size:11.5px;margin-top:4px}
.chg{margin-bottom:9px}
.chg b{display:block;font-size:10px;font-family:var(--mono);color:var(--mid);letter-spacing:.06em;text-transform:uppercase}
.was{display:block;color:#A8A198;text-decoration:line-through;font-size:12px}
.now{display:block;color:var(--ok);font-weight:600;font-size:12.5px}
.none{color:#B4ADA3;font-size:12px}
.tag{font-family:var(--mono);font-size:9.5px;letter-spacing:.08em;border:1px solid var(--hair);border-radius:99px;
padding:3px 8px;color:var(--acc);white-space:nowrap}
.note{background:var(--card);border:1px solid var(--hair);border-left:2px solid var(--acc);border-radius:8px;
padding:12px 15px;color:var(--mid);max-width:106ch;margin:14px 0}
"""

doc = (
    '<!doctype html><html lang="en"><head><meta charset="utf-8">'
    '<meta name="viewport" content="width=device-width,initial-scale=1">'
    "<title>Content report: every page, what changed, what is pending</title>"
    "<style>" + CSS + "</style></head><body><div class=\"w\">"
    + (
        "<h1>Content report: every page, what changed, what is pending</h1>"
        '<p class="lede">All of this is on your machine only. Nothing has been published. The middle column is what '
        "each page says after this batch of edits; the right column shows what those edits replaced, so you can read "
        "the before and after together. Pages marked \"read, left alone\" were reviewed and deliberately not touched.</p>"
        '<div class="kpi">'
        "<div><b>84</b><span>pages reviewed</span></div>"
        "<div><b>{}</b><span>edits applied locally</span></div>"
        "<div><b>{}</b><span>pages touched</span></div>"
        "<div><b>{}</b><span>items pending your call</span></div>"
        "<div><b>0</b><span>published</span></div>"
        "</div>"
        '<div class="note">The pre-change wording for all 84 pages is backed up in '
        "<code>docs/content/backup/2026-08-20/</code>. Typecheck and the link audit both pass with these edits in "
        "place.</div>"
        '<h2>Pending: not applied, and why <span class="c">needs a decision from you</span></h2>'
        '<table><tr><th style="width:14%">Where</th><th style="width:13%">Status</th>'
        '<th style="width:32%">What it is</th><th>What I need, or what I recommend</th></tr>{}</table>'
        "{}</div></body></html>"
    ).format(total_edits, len(APPLIED), len(PENDING), pend_rows, "".join(body))
)

io.open("prototypes/content-copy/report.html", "w", encoding="utf-8").write(doc)
print("wrote report.html:", len(doc), "bytes |", total_edits, "edits across", len(APPLIED), "pages")
