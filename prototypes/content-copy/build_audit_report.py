# -*- coding: utf-8 -*-
"""Builds audit-report.html: the UI/UX audit next to the content state.

Findings are split three ways on purpose. A list that mixes real defects with
detector noise is worth nothing, so anything I could not stand behind after
looking at it is in the rejected table with the reason.
"""
import collections
import html
import io
import json

A = json.load(io.open("prototypes/content-copy/audit.json", encoding="utf-8"))
C = json.load(io.open("prototypes/content-copy/contrast.json", encoding="utf-8"))


def esc(s):
    return html.escape(str(s))


def pages_with(kind, view=None):
    out = []
    for p, vs in A.items():
        for v, items in vs.items():
            if view and v != view:
                continue
            if any(i["kind"] == kind for i in items):
                out.append((p, v))
    return out


# ---- contrast, grouped by the token that causes it -------------------------
ctoken = collections.Counter()
cex = {}
for p, items in C.items():
    for it in items:
        k = (it["cls"], it["color"], it["ratio"], it["fs"])
        ctoken[k] += 1
        cex.setdefault(k, (p, it["text"]))
top_contrast = [(k, n) for k, n in ctoken.most_common() if n >= 2]

# decorative mock text: inside depicted screens, not page content
DECOR = ("epk-", "izmd-", "ep-wm", "izpro-wm", "iaw-", "tag", "hidden")

CONFIRMED = [
 ("A11Y", "critical", "Two design tokens fail WCAG AA as text, everywhere",
  "The orange accent (#f2480a) measures 2.99:1 to 3.49:1 as text on the paper backgrounds, and the muted grey "
  "(#7a766e) measures 4.29:1. Both sit under the 4.5:1 that text below 24px needs. This is not a page bug, it is "
  "the palette: every eyebrow, kicker, footer label and 'We're hiring' link on the site inherits it.",
  "604 failures on all 84 pages. Widest: .skip-link 3.68:1 (84 pages), .izfg-colhead 4.29:1 (81), "
  ".izfg-hiring 2.99:1 (81), .izsc-kicker 3.25:1 (61), .iz-ey 3.49:1 (15).",
  "Darken the accent for text use only (keep the current orange for fills and graphics), and take the muted grey "
  "to about #6c6862. Two token edits fix roughly 450 of the 604."),

 ("LAYOUT", "high", "Four pages scroll sideways, and it is the same 5px",
  "The decorative plus marker (.iz-cross--br / --tr) is centred on a section corner, so half of it hangs outside "
  "the layout. Where no ancestor clips it, the document gets 5px wider than the viewport and the whole page can be "
  "dragged horizontally.",
  "/integrations, /careers, /zero-trust-features/single-sign-on, /zero-trust-features/single-sign-on/login-race "
  "(desktop and mobile), plus 4px on the home page at 390px.",
  "Pull the marker inside its corner, or give the sections that carry it overflow-x: clip. One rule in izgrid.css."),

 ("MOBILE", "high", "The consent banner covers most of the first screen on a phone",
  "At 390x844 the privacy panel occupies roughly the bottom 40% of the viewport, with three full-width stacked "
  "buttons. On the home page and /platform it hides the hero illustration completely until it is dismissed, which "
  "is the first thing a phone visitor sees.",
  "Every page, mobile. Seen in the screenshots for /, /platform and /platform/endpoint-controls.",
  "Put the three actions on one row, or make the panel a slim bar with Customize behind a link. The scroll-to-top "
  "badge also sits on top of it in the bottom-left corner."),

 ("PERF", "high", "Footer badge images ship about ten times the pixels they render",
  "The award and certification marks are served at their full size and scaled down in CSS. The largest is a 889px "
  "SVG painted at 86px; several 300px rasters paint at 72px. It is the same footer on every page, so the waste is "
  "on every page load.",
  "2,830 instances, which is roughly 34 images x 84 pages, at both widths.",
  "Export the raster badges at 2x their painted size (about 176px) and let the SVGs stay as SVG. Biggest single "
  "byte win available on the site."),

 ("MOBILE", "med", "Content shows through the sticky header",
  "The header background is translucent, so body text scrolling underneath stays partly visible behind the logo "
  "and buttons. On /platform at 390px the ZTNA paragraph reads through the brand mark.",
  "Mobile, all pages with the sticky nav.",
  "Raise the header background opacity, or add a backdrop blur with a solid fallback."),

 ("A11Y", "med", "Interactive controls at 10.5 to 11px, and 18 tap targets under 24px",
  "The footer sets six text styles below 11.5px. Two of them are interactive: the 'Privacy choices' button and the "
  "'We're hiring' link. Separately, 18 footer links measure about 182x19px, under the 24px minimum for touch.",
  "text-tiny 1,087 instances (roughly 816 from six footer styles x 84 pages); tap-small on 72 pages.",
  "Mono eyebrows at 10.5px are the house style and can stay. Interactive text should not go below 12px, and footer "
  "links need vertical padding to clear 24px."),

 ("STRUCTURE", "low", "Card grids jump from H1 straight to H3",
  "Awards, blog, newsroom and book-a-demo render card titles as H3 with no H2 above them, so the outline has a "
  "hole in it. The login-race page jumps H2 to H4.",
  "21 instances across 10 page types.",
  "Either demote the card titles to the level below the section, or give each grid a real H2."),
]

REJECTED = [
 ("Contrast ratios of 1.00:1 and 1.20:1 on real text",
  "200 findings in the first pass",
  "My own parser bug, not a site bug. Chrome serialises a color-mix() background as color(srgb 0.96 0.89 0.86) on "
  "a 0-1 scale, and the first parser divided those by 255 again, so every element on a mixed background looked "
  "near-black. Re-measured with both notations: '.izvz-session-who' is 15.95:1, not 1.20:1. Fixed the parser and "
  "re-ran the whole sweep, which is where the 604 real failures come from."),
 ("Overlapping text blocks",
  "64 findings",
  "Nearly all are watermark tiles sitting over the document they watermark, on /platform and "
  "/platform/endpoint-controls. That is the feature being illustrated. Two mobile candidates on /platform were "
  "checked in a screenshot and are not overlapping."),
 ("Text cut off inside containers",
  "56 findings",
  "Mostly .epk-screen and .ep-wm, the miniature desktop mocks. They are deliberately clipped windows, which is what "
  "makes them read as screens. Not content loss."),
 ("Large empty gaps between sections",
  "113 findings",
  "The detector matched nested elements as if they were siblings, so it measured gaps that do not exist. A '1,056px "
  "gap' on /platform/iam is two elements at different nesting depths, not whitespace. Detector too naive to report."),
 ("Illustration text below 8px failing contrast",
  "included in the 604",
  "Watermark tiles at 1.58:1 and desktop-icon labels at 1.08:1 sit inside depicted screens. WCAG exempts incidental "
  "text in pictures, and a watermark that met AA would not look like a watermark. Worth a legibility note, not an "
  "accessibility fix."),
]

CONTENT = [
 ("Applied, batch 1", "38 edits across 27 pages",
  "Home title (the hover text you flagged), home hero sub, 'Access at the IP layer', the 'one way in out' garble, "
  "'Signature interactive' on five pages, trust-engine '(deep-dive)', the nine duplicate secure-access descriptions "
  "(one template), careers description and intro, two doubled '| InstaSafe' titles, and the jargon rows on IAM, "
  "solutions, why, SSO, binding and endpoint."),
 ("Applied, batch 2", "about 94 more strings",
  "35 Title Case H1s to sentence case, hand-written so SAP, VDI, DaaS, GeM, iOS, ZTNA and InstaSafe keep their "
  "capitals. 57 page descriptions with the em dashes rewritten one at a time: a colon where the second half "
  "explains the first, a comma for a short aside, a full stop where it is its own sentence."),
 ("Applied, factual", "3 items",
  "MFA count on the home hub moved from nine to six, matching Content Master, the nav and the MFA page. About us "
  "dropped the uncited 'one of Asia's fastest-growing' for the datable version. Platform hero sub and the 'one "
  "policy engine' pillar rewritten."),
 ("Left alone on purpose", "4 things",
  "The careers title is SEO-locked in code as the exact indexed string. 'The State of Zero Trust Security 2023', "
  "the legal document names and the product names keep their capitals because they are names. Contact's 'Urbar' "
  "still needs your confirmation that it is the German town."),
]

rows_conf = "".join(
    '<tr class="s-{}"><td><span class="cat">{}</span></td><td><b>{}</b><div class="dsc">{}</div></td>'
    '<td class="ev">{}</td><td class="fix">{}</td></tr>'.format(
        esc(sev), esc(cat), esc(title), esc(desc), esc(ev), esc(fix))
    for cat, sev, title, desc, ev, fix in CONFIRMED)

rows_rej = "".join(
    '<tr><td><b>{}</b></td><td class="ev">{}</td><td class="dsc">{}</td></tr>'.format(esc(t), esc(n), esc(w))
    for t, n, w in REJECTED)

rows_cont = "".join(
    '<tr><td><b>{}</b></td><td class="ev">{}</td><td class="dsc">{}</td></tr>'.format(esc(t), esc(n), esc(d))
    for t, n, d in CONTENT)

rows_ctr = "".join(
    '<tr><td class="mono">{}</td><td class="mono">{}</td><td class="mono">{}px</td><td class="mono">{}</td>'
    '<td class="dsc">{} <span class="ev">e.g. {}</span></td></tr>'.format(
        esc(k[0]), esc("%.2f:1" % k[2]), esc(k[3]), esc(n),
        esc(cex[k][1][:44]), esc(cex[k][0]))
    for k, n in top_contrast[:22])

CSS = """
:root{--bg:#F7F4EF;--ink:#22221F;--mid:#6E6A63;--hair:#E2DDD4;--acc:#F2621A;--ok:#1E9E52;--card:#fff;
--mono:ui-monospace,SFMono-Regular,Menlo,monospace}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-size:14px;line-height:1.55;
font-family:"Helvetica Neue",Inter,system-ui,Arial,sans-serif}
.w{max-width:1320px;margin:0 auto;padding:40px 24px 90px}
h1{font-size:25px;margin:0 0 6px;letter-spacing:-.02em}
.lede{color:var(--mid);max-width:96ch;margin:0 0 18px}
.kpi{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0 26px}
.kpi div{background:var(--card);border:1px solid var(--hair);border-radius:9px;padding:10px 14px}
.kpi b{display:block;font-size:20px}
.kpi span{color:var(--mid);font-size:10px;font-family:var(--mono);letter-spacing:.1em;text-transform:uppercase}
h2{font-size:16px;margin:36px 0 10px}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--hair);border-radius:9px;
overflow:hidden;margin-bottom:6px}
th{text-align:left;font-family:var(--mono);font-size:10px;letter-spacing:.11em;text-transform:uppercase;
color:var(--mid);font-weight:400;padding:8px 11px;border-bottom:1px solid var(--hair);background:#FBFAF7}
td{padding:11px 11px;border-bottom:1px solid var(--hair);vertical-align:top}
tr:last-child td{border-bottom:0}
.cat{font-family:var(--mono);font-size:9.5px;letter-spacing:.1em;border:1px solid var(--hair);border-radius:99px;
padding:3px 8px;color:var(--mid);white-space:nowrap}
tr.s-critical{background:#FEF6F3}tr.s-critical .cat{color:#fff;background:var(--acc);border-color:var(--acc)}
tr.s-high{background:#FEFBF7}tr.s-high .cat{color:var(--acc);border-color:var(--acc)}
.dsc{color:var(--mid);font-size:13px;margin-top:3px}
.ev{color:var(--mid);font-size:11.5px;font-family:var(--mono);line-height:1.5}
.fix{font-size:13px}
.mono{font-family:var(--mono);font-size:11.5px}
.note{background:var(--card);border:1px solid var(--hair);border-left:2px solid var(--acc);border-radius:8px;
padding:12px 15px;color:var(--mid);max-width:106ch;margin:14px 0}
"""

HEAD = ('<!doctype html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        "<title>UI/UX audit and content state</title><style>" + CSS + "</style></head><body><div class=\"w\">")

BODY = """<h1>UI/UX audit, and where the content stands</h1>
<p class="lede">Every one of the 84 indexable pages was loaded in a real browser at 1440px and 390px and measured:
overflow, contrast against the actually painted background, heading structure, image weight, tap targets, clipped
text, overlapping blocks, illustrations escaping their containers. The raw pass produced 4,845 findings. Most of
that was noise, so the three tables below separate what I can stand behind from what I threw out, with the reason
in each case.</p>
<div class="kpi">
<div><b>84</b><span>pages measured</span></div>
<div><b>2</b><span>viewports each</span></div>
<div><b>{nconf}</b><span>confirmed issues</span></div>
<div><b>{nrej}</b><span>rejected as noise</span></div>
<div><b>604</b><span>real contrast failures</span></div>
<div><b>{ncontent}</b><span>copy edits applied</span></div>
</div>
<div class="note">Nothing here is published. The copy edits are on your machine, typecheck and the link audit both
pass, and the pre-change wording for all 84 pages is in <code>docs/content/backup/2026-08-20/</code>.</div>

<h2>Confirmed: worth fixing</h2>
<table><tr><th style="width:8%">Area</th><th style="width:34%">What is wrong</th>
<th style="width:26%">Where, and how much</th><th>What I would do</th></tr>{rows_conf}</table>

<h2>Rejected: found, checked, not real</h2>
<table><tr><th style="width:24%">What the scan said</th><th style="width:13%">Volume</th>
<th>Why it is not a finding</th></tr>{rows_rej}</table>

<h2>The contrast failures, by cause</h2>
<p class="lede">Grouped by the class and colour that produce them. The two colours at the top of this table are
responsible for most of the list.</p>
<table><tr><th style="width:18%">Class</th><th style="width:8%">Ratio</th><th style="width:7%">Size</th>
<th style="width:7%">Pages</th><th>Example</th></tr>{rows_ctr}</table>

<h2>Content: what changed in this pass</h2>
<table><tr><th style="width:18%">Group</th><th style="width:14%">Volume</th><th>Detail</th></tr>{rows_cont}</table>
</div></body></html>"""

doc = HEAD + BODY.format(
    nconf=len(CONFIRMED), nrej=len(REJECTED), ncontent="130+",
    rows_conf=rows_conf, rows_rej=rows_rej, rows_ctr=rows_ctr, rows_cont=rows_cont)

io.open("prototypes/content-copy/audit-report.html", "w", encoding="utf-8").write(doc)
print("wrote audit-report.html:", len(doc), "bytes |", len(CONFIRMED), "confirmed,", len(REJECTED), "rejected")
