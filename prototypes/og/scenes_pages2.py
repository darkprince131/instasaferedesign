#!/usr/bin/env python3
"""
scenes_pages2.py — Lane D of the OG scene kit: the routes added after the
first three lanes shipped (9 scenes).

    /craft-a-zero-trust-strategy        FLOW      five steps, one order
    /instasafe-on-gem                   PEDESTAL  the listing and the seal
    /glossary                           STACK     a card index
    /the-state-of-zero-trust-security-2023  PEDESTAL  the report and its bars
    /contact-us                         GATE      a front desk, two slots
    /privacy-policy                     PEDESTAL  a document under a seal
    /terms-and-conditions               PEDESTAL  (same drawing, own caption)
    /ios-app-terms-of-use               PEDESTAL  (same drawing, own caption)
    /sitemap                            LEDGER    every page as one tree

Same vocabulary as gen_og_kit.py — nothing here rewrites a kit primitive,
and the caption is the kit's own `cap_side`. Three of the nine share
`document_seal`: a privacy policy, a terms page and an app-terms page are
the same object, and drawing three different objects for them would be
inventing a difference the pages do not have. The caption is what tells
them apart, which is exactly what a caption is for.

Composition families are mixed against the lane that ships beside them so
a rail of four cards never repeats a silhouette.
"""
import math
import sys

from gen_scene_kit import *          # noqa: F401,F403  (the kit IS the vocabulary)
from gen_og_kit import *             # noqa: F401,F403
import gen_og_kit as K


# The two-module problem, documented in scenes_company.py: gen_og_kit is
# both the script and the library, so a lane sees a second copy with its
# own id counter. Start past anything the other lanes will reach.
K._LOGO_N[0] = max(K._LOGO_N[0], 900)


# ═════════════════════════════════════════════ 1. /craft-a-zero-trust-strategy
def strategy_steps():
    """Five blocks climbing, an orange route over their tops, a checklist
    standing on the last one. A strategy is an ORDER — the drawing has to
    be a sequence you can count, not a cycle."""
    sc = Scene("strategy")
    trace(sc, [(-170, 236), (-56, 236), (-56, 166), (250, 166)], o=0,
          nodes=[(-170, 236), (250, 166)])

    hd = pad(sc, -18, -6, 214, 150, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    STEP_W, STEP_D, GAP = 30, 34, 6.0
    tops = []
    for i in range(5):
        h = 22 + i * 17
        x = 8 + i * (STEP_W + GAP)
        body(sc, rrect(x, 44, STEP_W, STEP_D, 2.4), hd, h, o=8 + i * .2, sw=1.05)
        face(sc, rrect(x + 5, 49, STEP_W - 10, STEP_D - 10, 1.6), hd + h,
             C["edge_soft"], o=8 + i * .2 + .05, op=.5)
        tops.append((x + STEP_W / 2.0, 44 + STEP_D / 2.0, hd + h))

    # the climb runs over the plinth deck on purpose — that is what a
    # staircase is — so it declares deck_ok, the way the careers stair does
    route(sc, [(t[0], t[1], t[2] + 5) for t in tops],
          o=12, sw=2.6, glow=.8, deck_ok=True)

    # the checklist that the fifth step is carrying
    CW, CT, CH = 62, 8, 74
    inner = (bar(9, 9, 34, 5.4, C["ink"], 2.7) +
             bar(9, 20, CW - 20, 1.3, C["trace"], .65))
    for k in range(4):
        y = 27 + k * 12
        inner += tick(15, y + 4, 5.4)
        inner += bar(25, y + 1.6, 26 - k * 3, 4.2, C["edge_soft"] if k else C["ink"], 2.1)
    slab(sc, 158, 26, CW, CT, hd + tops[-1][2] - hd, CH, panel_svg(CW, CH, inner, 5),
         o=14, inset=4)

    cap_side(sc, "FIVE STEPS", "ONE ORDER", o=20, drop=58)
    return sc


# ═════════════════════════════════════════════════════ 2. /instasafe-on-gem
def gem_pedestal():
    """A catalogue listing standing on a plinth, with a stamped seal at its
    foot. The seal is the whole point of the page: the product is already
    on the government marketplace, so the drawing is a listing that has
    been approved, not a shop."""
    sc = Scene("gem")
    trace(sc, [(-172, 238), (-58, 238), (-58, 168), (248, 168)], o=0,
          nodes=[(-172, 238), (248, 168)])

    hd = pad(sc, -20, -12, 208, 168, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    LW, LT, LH = 140, 11, 128
    inner = (bar(12, 11, 52, 6, C["ink"], 3) +
             bar(12, 23, 34, 4, C["edge_soft"], 2) +
             bar(11, 33, LW - 22, 1.4, C["trace"], .7))
    for k in range(3):
        y = 42 + k * 26
        inner += ('<rect x="11" y="%.1f" width="%.1f" height="21" rx="3.4" '
                  'fill="%s" stroke="%s" stroke-width="1"/>'
                  % (y, LW - 22, C["bg"], C["trace"]))
        inner += bar(11, y, 3.2, 21, C["acc"] if k == 0 else C["edge_soft"], 1.6)
        inner += bar(22, y + 5.2, 62 - k * 8, 4.6, C["ink"] if k == 0 else C["edge_soft"], 2.3)
        inner += bar(22, y + 13, 44 - k * 6, 3.2, C["edge_soft"], 1.6)
    slab(sc, 6, 22, LW, LT, hd, LH, panel_svg(LW, LH, inner, 8), o=8, inset=5)

    # the seal: a struck disc leaning at the listing's foot
    SW_, ST, SH = 56, 9, 56
    r = SW_ / 2.0 - 5
    sinner = ('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" stroke="%s" '
              'stroke-width="2"/>' % (SW_ / 2.0, SH / 2.0, r, C["top"], C["ink"]) +
              '<circle cx="%.1f" cy="%.1f" r="%.1f" fill="none" stroke="%s" '
              'stroke-width="1.1"/>' % (SW_ / 2.0, SH / 2.0, r - 5, C["edge_soft"]))
    for t in range(12):
        a = math.radians(t * 30.0)
        sinner += ('<path d="M%.1f %.1f L%.1f %.1f" stroke="%s" stroke-width="1.5" '
                   'stroke-linecap="round"/>'
                   % (SW_ / 2.0 + (r - 4) * math.cos(a), SH / 2.0 + (r - 4) * math.sin(a),
                      SW_ / 2.0 + r * math.cos(a), SH / 2.0 + r * math.sin(a),
                      C["edge_soft"]))
    sinner += check_glyph(SW_ / 2.0 - 8, SH / 2.0 + 1, 1.5, C["acc"])
    slab(sc, 116, 108, SW_, ST, hd, SH, panel_svg(SW_, SH, sinner, 6), o=11, inset=4)

    cap_side(sc, "LISTED", "ON GEM", o=20, drop=58)
    return sc


# ═════════════════════════════════════════════════════════════ 3. /glossary
def glossary_stack():
    """A card index: a tray of upright cards with tabs, one pulled forward
    and lit. Ninety-six definitions is a drawer, not a page."""
    sc = Scene("glossary")
    trace(sc, [(-168, 234), (-54, 234), (-54, 164), (252, 164)], o=0,
          nodes=[(-168, 234), (252, 164)])

    hd = pad(sc, -16, -4, 206, 152, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    # the tray
    TW, TD, TH = 172, 118, 18
    body(sc, rrect(6, 14, TW, TD, 4), hd, TH, o=8)
    face(sc, rrect(12, 20, TW - 12, TD - 12, 3), hd + TH, C["right"], o=8.1)

    # the cards, back to front; the third is out of the tray and lit
    for i in range(6):
        y = 28 + i * 15
        # the third card is OUT of the tray: higher, further forward and
        # taller than its neighbours, because a card that is only lit reads
        # as a colour change rather than as a card someone pulled
        lift = 46 if i == 2 else 0
        cw, ct, ch = 138, 7, 62 + (18 if i == 2 else 0)
        x = 22 + (26 if i == 2 else 0)
        acc = i == 2
        inner = (bar(10, 10, 40 if acc else 30, 5.2 if acc else 4.4,
                     C["ink"] if acc else C["edge_soft"], 2.6) +
                 lines_block(10, 24, cw - 34, 3 if acc else 2, 8.0, 3.0,
                             fill=C["edge_soft"] if acc else C["trace"]))
        if acc:
            inner += bar(0, 6, 4.0, ch - 12, C["acc"], 2.0)
            inner += bar(10, 40, 62, 4.0, C["acc_soft"], 2.0)
        body(sc, rrect(x, y, cw, ct, 2.2), hd + TH + lift, ch, o=9 + i * .3, sw=1.0)
        panel(sc, x, y + ct, hd + TH + lift + ch, cw, ch,
              panel_svg(cw, ch, inner, 4), o=9 + i * .3 + .1)
        # the tab that makes it an index rather than a stack of paper
        tabw = 22
        body(sc, rrect(x + 96 - i * 14, y, tabw, ct, 2.0),
             hd + TH + lift + ch, 9, o=9 + i * .3 + .2, sw=.9)

    cap_side(sc, "PLAIN", "DEFINITIONS", o=20, drop=58)
    return sc


# ══════════════════════════════════ 4. /the-state-of-zero-trust-security-2023
def report_pedestal():
    """The report standing on a plinth, four survey bars beside it, the
    tallest one lit. A research page's noun is the document; the bars are
    what is inside it, which is what the share card has to promise."""
    sc = Scene("report")
    trace(sc, [(-170, 236), (-56, 236), (-56, 166), (250, 166)], o=0,
          nodes=[(-170, 236), (250, 166)])

    hd = pad(sc, -18, -10, 210, 162, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    RW, RT, RH = 108, 12, 142
    inner = (bar(12, 14, 30, 4.6, C["acc"], 2.3) +
             bar(12, 26, 74, 7.4, C["ink"], 3.7) +
             bar(12, 38, 58, 7.4, C["ink"], 3.7) +
             bar(12, 54, RW - 24, 1.4, C["trace"], .7) +
             lines_block(12, 64, RW - 30, 3, 9.0, 3.4) +
             '<rect x="12" y="98" width="%.1f" height="30" rx="4" fill="%s" '
             'stroke="%s" stroke-width="1.1"/>' % (RW - 24, C["bg"], C["trace"]))
    for k in range(4):
        inner += bar(20 + k * 19, 104 + (12 - k * 3), 11, k * 3 + 6,
                     C["acc"] if k == 3 else C["edge_soft"], 1.6)
    slab(sc, 4, 18, RW, RT, hd, RH, panel_svg(RW, RH, inner, 8), o=8, inset=5)

    # the four readings, drawn as blocks so they are objects and not a chart
    for k in range(4):
        h = 34 + k * 22
        body(sc, rrect(126, 22 + k * 30, 22, 22, 2.2), hd, h,
             o=10 + k * .3, sw=1.0)
        if k == 3:
            face(sc, rrect(126, 22 + k * 30, 22, 22, 2.2), hd + h, C["acc"],
                 o=10 + k * .3 + .1, op=.92)

    cap_side(sc, "FOUR", "FINDINGS", o=20, drop=58)
    return sc


# ═══════════════════════════════════════════════════════════ 5. /contact-us
def contact_desk():
    """A front desk with two slots — one for sales, one for marketing — and
    an orange route arriving at the first. Two slots, because the page
    gives out two addresses and a card that promised one would be wrong."""
    sc = Scene("contact")
    trace(sc, [(-174, 238), (-60, 238), (-60, 170), (246, 170)], o=0,
          nodes=[(-174, 238), (246, 170)])

    hd = pad(sc, -20, -8, 210, 156, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    DW, DD, DH = 154, 74, 46
    body(sc, rrect(10, 52, DW, DD, 4), hd, DH, o=8)
    face(sc, rrect(18, 60, DW - 16, DD - 16, 3), hd + DH, C["top"], o=8.1)

    # the board behind the desk, carrying the two slots
    BW, BT, BH = 132, 10, 92
    binner = (bar(12, 10, 44, 5.2, C["ink"], 2.6) +
              bar(11, 22, BW - 22, 1.3, C["trace"], .65))
    for k in range(2):
        y = 32 + k * 28
        binner += ('<rect x="11" y="%.1f" width="%.1f" height="22" rx="3.4" '
                   'fill="%s" stroke="%s" stroke-width="1"/>'
                   % (y, BW - 22, C["bg"], C["trace"]))
        binner += bar(11, y, 3.2, 22, C["acc"] if k == 0 else C["edge_soft"], 1.6)
        binner += ('<path d="M%.1f %.1f h26 v16 h-26 z M%.1f %.1f l13 9 l13 -9" '
                   'fill="none" stroke="%s" stroke-width="1.4" '
                   'stroke-linejoin="round"/>'
                   % (22, y + 3, 22, y + 3, C["ink"] if k == 0 else C["edge_soft"]))
        binner += bar(58, y + 8, 48 - k * 10, 4.4,
                      C["ink"] if k == 0 else C["edge_soft"], 2.2)
    slab(sc, 18, 20, BW, BT, hd, BH, panel_svg(BW, BH, binner, 7), o=10, inset=5)

    # the route arrives at the FOOT of the board rather than climbing over
    # the desk: a line crossing the desk top reads as a wire, not a message
    route(sc, [(-44, 96, 6), (4, 96, 6), (4, 44, hd + 6)],
          o=12, dot_start=True, dot_end=True, glow=.8, deck_ok=True)

    cap_side(sc, "SALES AND", "SUPPORT", o=20, drop=58)
    return sc


# ═════════════════════════ 6-8. /privacy-policy, /terms-and-conditions, /ios…
def document_seal():
    """A document standing under a seal, with two pages tucked behind it.
    One drawing serves the privacy policy, the terms and the app terms —
    they are the same object, and the caption is what separates them."""
    sc = Scene("legal")
    trace(sc, [(-166, 234), (-52, 234), (-52, 164), (248, 164)], o=0,
          nodes=[(-166, 234), (248, 164)])

    hd = pad(sc, -14, -6, 196, 152, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    sheet(sc, 44, 26, 118, 6, hd, 118, o=7)
    sheet(sc, 30, 34, 122, 6, hd, 110, o=7.4)

    DW, DT, DH = 126, 10, 132
    inner = (bar(12, 12, 56, 6.4, C["ink"], 3.2) +
             bar(12, 24, 38, 4.4, C["edge_soft"], 2.2) +
             bar(11, 34, DW - 22, 1.4, C["trace"], .7) +
             lines_block(12, 44, DW - 28, 6, 9.5, 3.2))
    r = 15.0
    cx, cy = DW - 34, DH - 30
    inner += ('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="none" stroke="%s" '
              'stroke-width="1.8"/>' % (cx, cy, r, C["acc"]))
    inner += ('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="none" stroke="%s" '
              'stroke-width="1.1"/>' % (cx, cy, r - 4.6, C["acc_soft"]))
    inner += check_glyph(cx - 7, cy + 1, 1.35, C["acc"])
    slab(sc, 14, 44, DW, DT, hd, DH, panel_svg(DW, DH, inner, 8), o=9, inset=5)

    return sc


def privacy_doc():
    sc = document_seal()
    cap_side(sc, "WHAT WE", "COLLECT", o=20, drop=58)
    return sc


def terms_doc():
    sc = document_seal()
    cap_side(sc, "THE TERMS", "IN FULL", o=20, drop=58)
    return sc


def app_terms_doc():
    sc = document_seal()
    cap_side(sc, "APP TERMS", "IN FULL", o=20, drop=58)
    return sc


# ════════════════════════════════════════════════════════════ 9. /sitemap
def sitemap_tree():
    """One tall sheet: four section headings with their pages indented under
    them, the first page lit. The first attempt drew a trunk with branch
    plates and read as a keypad — the plates hid the connectors, and a tree
    whose branches you cannot see is a grid. A sitemap IS a list, so the
    list is the drawing."""
    sc = Scene("sitemap")
    trace(sc, [(-168, 232), (-54, 232), (-54, 162), (250, 162)], o=0,
          nodes=[(-168, 232), (250, 162)])

    hd = pad(sc, -16, -8, 202, 158, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    sheet(sc, 44, 30, 118, 6, hd, 132, o=7)
    sheet(sc, 30, 38, 122, 6, hd, 124, o=7.4)

    LW, LT, LH = 132, 11, 172
    inner = (bar(12, 12, 50, 6.2, C["ink"], 3.1) +
             bar(11, 24, LW - 22, 1.4, C["trace"], .7))
    y = 34
    for g, kids in enumerate((3, 2, 3, 2)):
        inner += bar(12, y, 30 - g * 2, 4.6, C["ink"], 2.3)          # section
        y += 10
        for k in range(kids):
            lit = (g == 0 and k == 0)
            inner += bar(20, y + 1.2, 3.0, 3.0, C["acc"] if lit else C["edge_soft"], 1.5)
            inner += bar(27, y, 62 - k * 9 - g * 4, 3.4,
                         C["ink"] if lit else C["edge_soft"], 1.7)
            y += 8
        y += 4
    slab(sc, 12, 40, LW, LT, hd, LH, panel_svg(LW, LH, inner, 8), o=9, inset=5)

    cap_side(sc, "EVERY PAGE", "ONE LIST", o=20, drop=58)
    return sc


# ══════════════════════════════════════════════════════════════ 10. /about-us
def about_ring():
    """One mark at the centre of a lit ring, four office blocks standing
    around it. The company page's noun is the company: founded in one city
    in 2012, four offices now. Drawn as a RING rather than as a skyline
    because thirteen industry scenes already own buildings-in-a-row, and
    an about page that looks like an industry page tells you nothing."""
    sc = Scene("about")
    trace(sc, [(-170, 234), (-56, 234), (-56, 164), (250, 164)], o=0,
          nodes=[(-170, 234), (250, 164)])

    hd = pad(sc, -18, -10, 208, 164, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    CX, CY = 86.0, 72.0
    # 64, not 74: at the wider radius the ring crossed the plinth edge
    # and read as a hoop lying half off the table
    glow_ring(sc, CX, CY, hd + 1, 64, o=7.4, sw=3.0)

    # the four offices, on the ring
    for i, (ang, h) in enumerate(((205, 30), (295, 24), (25, 34), (115, 27))):
        a = math.radians(ang)
        x = CX + 64 * math.cos(a) - 13
        y = CY + 64 * math.sin(a) - 13
        body(sc, rrect(x, y, 26, 26, 2.4), hd, h, o=9 + i * .2, sw=1.0)
        face(sc, rrect(x + 5, y + 5, 16, 16, 1.6), hd + h, C["edge_soft"],
             o=9 + i * .2 + .05, op=.45)

    # the company, at the centre: a plate on a short plinth
    MW, MT, MH = 74, 9, 82
    inner = (bar(12, 12, 38, 6.4, C["ink"], 3.2) +
             bar(12, 24, 24, 4.2, C["edge_soft"], 2.1) +
             bar(11, 34, MW - 22, 1.4, C["trace"], .7) +
             lines_block(12, 44, MW - 28, 3, 9.0, 3.2))
    body(sc, rrect(CX - 42, CY - 12, 84, 30, 3), hd, 12, o=10, sw=1.0)
    slab(sc, CX - 37, CY - 8, MW, MT, hd + 12, MH, panel_svg(MW, MH, inner, 6),
         o=11, inset=5)

    cap_side(sc, "ONE COMPANY", "SINCE 2012", o=20, drop=58)
    return sc


# ═══════════════════════════════════════════════════════════════════ PAGES
PAGES = [
    dict(slug="/craft-a-zero-trust-strategy", eyebrow="Resources",
         h1="Craft a Zero Trust plan", comp="FLOW", fn=strategy_steps, trim="",
         alt="Five blocks climbing like steps with an orange route running "
             "over their tops, and a checklist standing on the highest one."),
    dict(slug="/instasafe-on-gem", eyebrow="Company", h1="InstaSafe on GeM",
         comp="PEDESTAL", fn=gem_pedestal, trim="",
         alt="A catalogue listing on a plinth with three rows, the first one "
             "marked in orange, and a stamped seal leaning at its foot."),
    dict(slug="/glossary", eyebrow="Resources", h1="Zero Trust glossary",
         comp="STACK", fn=glossary_stack, trim="",
         alt="A tray of upright index cards with staggered tabs, one card "
             "pulled forward and marked with an orange spine."),
    dict(slug="/the-state-of-zero-trust-security-2023", eyebrow="Resources",
         h1="State of Zero Trust", comp="PEDESTAL", fn=report_pedestal, trim="",
         alt="A report standing on a plinth with a small bar chart on its "
             "cover, beside four blocks of rising height, the tallest orange."),
    dict(slug="/contact-us", eyebrow="Company", h1="Talk to InstaSafe",
         comp="GATE", fn=contact_desk, trim="",
         alt="A front desk with a board behind it carrying two envelope rows, "
             "the first marked orange, and an orange route arriving at it."),
    dict(slug="/privacy-policy", eyebrow="Company", h1="Privacy Policy",
         comp="PEDESTAL", fn=privacy_doc, trim="",
         alt="A document standing on a plinth with two pages tucked behind "
             "it and an orange seal stamped in its lower corner."),
    dict(slug="/terms-and-conditions", eyebrow="Company", h1="Terms & Conditions",
         comp="PEDESTAL", fn=terms_doc, trim="",
         alt="A document standing on a plinth with two pages tucked behind "
             "it and an orange seal stamped in its lower corner."),
    dict(slug="/ios-app-terms-of-use", eyebrow="Company", h1="iOS App Terms",
         comp="PEDESTAL", fn=app_terms_doc, trim="",
         alt="A document standing on a plinth with two pages tucked behind "
             "it and an orange seal stamped in its lower corner."),
    dict(slug="/about-us", eyebrow="Company", h1="About InstaSafe", comp="RING",
         fn=about_ring, trim="",
         alt="A company plate standing at the centre of a lit orange ring "
             "with four office blocks placed around it."),
    dict(slug="/sitemap", eyebrow="Company", h1="Sitemap", comp="LEDGER",
         fn=sitemap_tree, trim="",
         alt="A trunk plate on the left with four branches of small page "
             "plates running off it, the first plate marked in orange."),
]
