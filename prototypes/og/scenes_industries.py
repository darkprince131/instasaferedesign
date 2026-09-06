#!/usr/bin/env python3
"""
scenes_industries.py — Lane I of the OG scene kit: thirteen INDUSTRY pages
and eight CASE STUDIES.

Nothing here is new style. Every scene is the same sentence the fifteen
originals speak: a faint ground trace, one plinth, one subject standing on
it, the orange access route arriving at the plinth's front-left corner, and
a two-line mono caption plate.

What varies — and it is the only thing allowed to vary — is the SUBJECT.
An industry page's subject is that sector's BUILDING, drawn small, at one
storey of detail, in the kit's own prisms: a portico is a stylobate, six
columns and a pediment; a dome is stacked shrinking discs; a sawtooth shed
is four slanted roof planes with their glazed drops; a pylon is four
tapering legs with cross braces; a warehouse is a long low body whose front
face is nothing but dock doors. No two silhouettes repeat, because the
whole job of these cards is to be told apart at 300 px in a related rail.

Case studies are anonymised by construction: no names, no logos, no
customer marks anywhere in the module. Each carries the sector object plus
a QUOTE CARD — two mono lines and a role — which is the only place a human
voice appears.
"""
import math
import os

from gen_scene_kit import *          # noqa: F401,F403  (the kit IS the vocabulary)
from gen_og_kit import *             # noqa: F401,F403  (its extensions likewise)

from gen_scene_kit import (
    C, Scene, iso, rrect, circ, body, prism, bandprism, face, pad, quad,
    panel, route, trace, ghost_stack, xmark, glow_ring, laptop, panel_svg,
    mono, mono_width, tick, shield, screen_canvas, screen_caption, cardpx,
)
from gen_og_kit import (
    TEXT_PAD, bar, lines_block, check_glyph, padlock, chip_dims, chip_svg,
    slab, sheet, ghost_laptop, led_strip, cap_panel, cap_side, phosphor,
)


# ═════════════════════════════════════════════ the shared blocking
def stage(sc, w, d, o=6, tx=0.0, ty=0.0, c=13, leds=True, tail=0.55):
    """Ground trace + the one plinth, in the kit's standard blocking.

    The trace is the same dashed elbow every scene in the set carries; its
    tail length is the one dial, because a trace that runs too far right
    drags the content box wide and costs fill for nothing.
    """
    trace(sc, [(tx - 84, ty + d + 86), (tx - 6, ty + d + 86),
               (tx - 6, ty + d + 34), (tx + w * tail, ty + d + 34)], o=0,
          nodes=[(tx - 84, ty + d + 86), (tx + w * tail, ty + d + 34)])
    return pad(sc, tx, ty, w, d, 0, o=o, c=c, h1=10, hb=3.4, h2=7, leds=leds)


def approach(sc, tx, ty, d, hd, o=9, glow=.8):
    """The access route in from the lower left, landing on the plinth's
       front-left base corner — never across a deck, never over a face."""
    route(sc, [(tx - 54, ty + d + 74, 12), (tx - 22, ty + d + 40, 14),
               (tx, ty + d, hd + 3)], o=o, glow=glow)


# ═════════════════════════════════════════════ building vocabulary
def wire(sc, pts3, o=0, col=None, sw=1.3, dash=None, op=1.0):
    """A 3D polyline. The kit's trace() is planar (one z); a lattice, a
       crane jib and a flag mast are not, so they need this."""
    d = "M" + " L".join("%.2f %.2f" % iso(*p) for p in pts3)
    sc.mark([iso(*p) for p in pts3])
    sc.add(o, '<path d="%s" fill="none" stroke="%s" stroke-width="%.2f" '
              'opacity="%.2f" stroke-linecap="round" stroke-linejoin="round"%s/>'
              % (d, col or C["edge"], sw, op,
                 (' stroke-dasharray="%s"' % dash) if dash else ""))


def colonnade(sc, x, y, z, span, n, cw, cd, h, o, sw=1.0):
    """n thin column prisms evenly spaced along +x."""
    step = (span - cw) / float(max(1, n - 1))
    for i in range(n):
        body(sc, rrect(x + i * step, y, cw, cd, cw * 0.26), z, h,
             o=o + i * 0.01, sw=sw)


def gable(sc, x, y, w, z, h, o, fill=None, sw=1.2):
    """A triangular pediment face standing on the +y plane at y."""
    quad(sc, [(x, y, z), (x + w, y, z), (x + w / 2.0, y, z + h)],
         fill or C["top"], o=o, stroke=C["edge"], sw=sw)


def dome(sc, cx, cy, z, r, o, tiers=4, h=13.0, k=0.76):
    """Stacked shrinking discs — a dome without a single curved surface."""
    zz = z
    for i in range(tiers):
        body(sc, circ(cx, cy, r * (k ** i), 36), zz, h * (k ** (i * .5)),
             o=o + i * .1, sw=1.0)
        zz += h * (k ** (i * .5))
    return zz


def sector_chip(sc, x, y_front, z_deck, t, o=0, hot=False):
    """The regulator / sector chip, standing on a deck edge."""
    cw, ch, fs = chip_dims(t)
    panel(sc, x, y_front, z_deck + ch, cw, ch, chip_svg(cw, ch, t, hot, fs), o=o)
    return cw


def win_face(w, h, cols, rows, m=8.0, lit=()):
    """Window grid content for an upright building face."""
    cw = (w - m * 2) / float(cols)
    ch = (h - m * 2) / float(rows)
    s = ""
    for r_ in range(rows):
        for c_ in range(cols):
            f = C["acc_soft"] if (r_, c_) in lit else C["screen"]
            s += ('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="1.4" '
                  'fill="%s" stroke="%s" stroke-width="0.9"/>'
                  % (m + c_ * cw + 1.3, m + r_ * ch + 1.3, cw - 2.6, ch - 2.6,
                     f, C["edge_soft"]))
    return s


def gate_frame(sc, x, y, w, z, h, o, t=13.0, lamp=True, cap=9.0):
    """Two piers and a lintel: the barrier a route passes through."""
    body(sc, rrect(x, y, t, t, 2), z, h, o=o, sw=1.0)
    body(sc, rrect(x + w - t, y, t, t, 2), z, h, o=o + .02, sw=1.0)
    body(sc, rrect(x - 3, y - 1, w + 6, t + 2, 2), z + h, cap, o=o + .04, sw=1.0)
    if lamp:
        quad(sc, [(x + w / 2 - 6, y + t, z + h + 2.4),
                  (x + w / 2 + 6, y + t, z + h + 2.4),
                  (x + w / 2 + 6, y + t, z + h + 6.4),
                  (x + w / 2 - 6, y + t, z + h + 6.4)], C["acc"], o=o + .06)


def rack(sc, x, y, w, d, z, h, o, slots=5, dark=False):
    """A cabinet: charcoal band body (or matte) with drive slots on its face."""
    if dark:
        bandprism(sc, rrect(x, y, w, d, 2.4), z, h, o=o)
    else:
        body(sc, rrect(x, y, w, d, 2.4), z, h, o=o, sw=1.0)
    col = C["led"] if dark else C["edge_soft"]
    s = ""
    for i in range(slots):
        s += bar(7, 9 + i * ((h - 18.0) / max(1, slots - 1)), w - 14, 4.2, col)
    panel(sc, x, y + d, z + h, w, h, s, o=o + .06)


def quote_card(sc, x, y_front, z_base, l1, l2, role, o=18, lift=6.0):
    """The case-study voice: two mono lines and a role. No name, no logo,
       no company — the stories are anonymised and the drawing has to be
       anonymised with them, so this plate is the only human in the scene."""
    QS = cardpx(15.0)
    RS = cardpx(14.6)
    tw = max(mono_width(l1, QS, ".06em"), mono_width(l2, QS, ".06em"),
             mono_width(role, RS, ".10em"))
    W = int(math.ceil(tw + 17.0 + 14.0))
    top, qh = 12.0, 11.0
    b1 = top + qh + QS * 1.02
    b2 = b1 + QS * 1.38
    ry = b2 + RS * 0.70
    b3 = ry + RS * 1.40
    H = int(math.ceil(b3 + RS * 0.34 + 9.0))
    inner = ('<rect x="17" y="%.1f" width="6.6" height="%.1f" rx="3.3" fill="%s"/>'
             '<rect x="27.5" y="%.1f" width="6.6" height="%.1f" rx="3.3" fill="%s"/>'
             % (top, qh, C["acc"], top, qh, C["acc"]) +
             mono(17, b1, l1, QS, C["ink"], 700, ".06em") +
             mono(17, b2, l2, QS, C["ink"], 700, ".06em") +
             bar(17, ry, W - 34, 1.4, C["trace"], .7) +
             mono(17, b3, role, RS, C["mid"], 700, ".10em"))
    panel(sc, x, y_front, z_base + lift + H, W, H, panel_svg(W, H, inner, 8), o=o)
    return W, H


# ═══════════════════════════════════════════════════════ industries
# ── 1. /industries/banking — the portico ────────────────────────────────
def ind_banking():
    sc = Scene("ind-banking")
    hd = stage(sc, 196, 152)
    body(sc, rrect(16, 16, 164, 122, 3), hd, 9, o=7)              # stylobate
    body(sc, rrect(32, 26, 132, 44, 2), hd + 9, 50, o=7.4)        # cella
    panel(sc, 32, 70, hd + 59, 132, 50, win_face(132, 50, 4, 2, 9), o=7.5)
    colonnade(sc, 28, 102, hd + 9, span=140, n=6, cw=14, cd=14, h=50, o=8)
    body(sc, rrect(20, 20, 156, 116, 2), hd + 59, 11, o=9)        # entablature
    # The roof ridge runs along y, so the gable END faces the viewer and the
    # pediment is a real triangle rather than a fold in one big white plane.
    RZ = hd + 70
    quad(sc, [(98, 20, RZ + 30), (20, 20, RZ), (20, 136, RZ), (98, 136, RZ + 30)],
         C["top"], o=9.2, stroke=C["edge"], sw=1.1)
    quad(sc, [(98, 20, RZ + 30), (176, 20, RZ), (176, 136, RZ), (98, 136, RZ + 30)],
         C["right"], o=9.25, stroke=C["edge"], sw=1.1)
    gable(sc, 20, 136, 156, RZ, 30, o=9.4, fill=C["left"])        # pediment
    sector_chip(sc, 10, 152, hd, "RBI", o=10)
    approach(sc, 0, 0, 152, hd)
    cap_side(sc, "RBI", "ALIGNED", o=20, green=True)
    return sc


# ── 2. /industries/nbfc — the branch and its signboard ──────────────────
def ind_nbfc():
    sc = Scene("ind-nbfc")
    hd = stage(sc, 194, 150)
    body(sc, rrect(22, 26, 114, 90, 4), hd, 60, o=8)
    panel(sc, 22, 116, hd + 60, 114, 60, (
        bar(11, 9, 92, 4.5, C["edge_soft"]) +
        "".join('<rect x="%.1f" y="21" width="24" height="19" rx="2" fill="%s" '
                'stroke="%s" stroke-width="0.9"/>' % (13 + i * 30, C["screen"],
                                                      C["edge_soft"])
                for i in range(3)) +
        '<rect x="45" y="44" width="24" height="16" rx="2" fill="%s" stroke="%s" '
        'stroke-width="1.1"/>' % (C["screen"], C["edge"])), o=8.4)
    body(sc, rrect(152, 58, 10, 10, 2), hd, 86, o=9)              # sign post
    panel(sc, 130, 68, hd + 106, 54, 26, panel_svg(54, 26,
          bar(8, 7, 32, 4.6, C["ink"]) + bar(8, 15, 21, 3.4, C["edge_soft"]) +
          bar(45, 7, 3.2, 13, C["acc"], 1.6), 4), o=9.4)
    slab(sc, 24, 124, 86, 8, hd, 58, (
        bar(9, 8, 40, 4.4, C["ink"]) +
        "".join(bar(9, 20 + k * 9, 62 - k * 6, 3.0) for k in range(4)) +
        '<circle cx="70" cy="24" r="4.2" fill="%s"/>' % C["acc"]), o=11, inset=5)
    sector_chip(sc, 118, 150, hd, "NBFC", o=11.6)
    approach(sc, 0, 0, 150, hd)
    cap_side(sc, "BRANCH", "GOVERNED", o=20, green=True)
    return sc


# ── 3. /industries/fintech — terminal and the API stack ─────────────────
def ind_fintech():
    sc = Scene("ind-fintech")
    hd = stage(sc, 200, 156)
    # the payments terminal: keypad deck, upright display, card slot
    body(sc, rrect(26, 62, 66, 48, 5), hd, 13, o=8)
    for r_ in range(4):
        for c_ in range(3):
            face(sc, rrect(33 + c_ * 18, 70 + r_ * 9, 14, 6, 1.4), hd + 13.05,
                 C["screen_dark"], o=8.1, op=.88)
    body(sc, rrect(28, 34, 62, 12, 2.4), hd + 13, 46, o=8.4)
    panel(sc, 28, 46, hd + 59, 62, 46, panel_svg(62, 46,
          bar(8, 8, 30, 4.4, C["ink"]) + bar(8, 17, 20, 3.4, C["edge_soft"]) +
          '<rect x="8" y="26" width="46" height="13" rx="3" fill="%s"/>' % C["acc_soft"] +
          bar(12, 31, 20, 3.4, C["acc"]), 4), o=8.6)
    quad(sc, [(34, 110, hd + 5), (84, 110, hd + 5), (84, 110, hd + 8.4),
              (34, 110, hd + 8.4)], C["acc"], o=8.8)              # card slot
    # the API cubes, one docking
    for k in range(4):
        body(sc, rrect(124 + k * 3.0, 30 + k * 2.4, 40, 34, 3), hd + k * 17, 15,
             o=10 + k * .1, sw=1.0)
        panel(sc, 124 + k * 3.0, 64 + k * 2.4, hd + k * 17 + 15, 40, 15, (
            bar(7, 5, 18, 3.4, C["acc"] if k == 3 else C["edge_soft"]) +
            bar(29, 5, 5, 3.4, C["edge_soft"])), o=10 + k * .1 + .05)
    sector_chip(sc, 8, 156, hd, "NPCI", o=12)
    sector_chip(sc, 84, 156, hd, "PCI DSS", o=12.1)
    approach(sc, 0, 0, 156, hd)
    cap_side(sc, "PAYMENTS", "SECURED", o=20, green=True)
    return sc


# ── 4. /industries/insurance — the pavilion under one canopy ────────────
def ind_insurance():
    sc = Scene("ind-insurance")
    trace(sc, [(-190, 246), (-70, 246), (-70, 196), (140, 196)], o=0,
          nodes=[(-190, 246), (140, 196)])
    ad = pad(sc, -148, 116, 96, 84, 0, o=4, c=9, h1=6, hb=2.4, h2=4)
    laptop(sc, -142, 128, ad, o=5, w=84, d=40,
           screen_svg=screen_caption(*screen_canvas(84), lines=["AGENT", "PORTAL"]))

    hd = pad(sc, 0, 0, 190, 150, 0, o=8, c=13, h1=10, hb=3.4, h2=7)
    body(sc, rrect(40, 40, 110, 70, 5), hd, 30, o=8.6)            # counter block
    for cx, cy in ((26, 26), (152, 26), (26, 112), (152, 112)):
        body(sc, rrect(cx, cy, 12, 12, 3), hd, 54, o=9)
    RZ, AZ = hd + 54, hd + 84                                     # parasol
    ap = (95, 75, AZ)
    quad(sc, [(10, 10, RZ), (180, 10, RZ), ap], C["top"], o=9.4,
         stroke=C["edge"], sw=1.1)
    quad(sc, [(10, 10, RZ), (10, 140, RZ), ap], C["top"], o=9.42,
         stroke=C["edge"], sw=1.1)
    quad(sc, [(180, 10, RZ), (180, 140, RZ), ap], C["right"], o=9.6,
         stroke=C["edge"], sw=1.1)
    quad(sc, [(10, 140, RZ), (180, 140, RZ), ap], C["left"], o=9.62,
         stroke=C["edge"], sw=1.1)
    body(sc, circ(95, 75, 6, 24), AZ, 9, o=9.7, sw=1.0)           # knob
    panel(sc, 10, 140, RZ, 170, 20, (
        '<path d="M0 0 H170 V6 %s z" fill="%s" stroke="%s" stroke-width="1.2" '
        'stroke-linejoin="round"/>'
        % (" ".join("q-10.6 9 -21.2 0" for _ in range(8)), C["top"], C["edge"])),
        o=10.2)
    sector_chip(sc, 8, 150, hd, "IRDAI", o=11)
    route(sc, [(-52, 158, ad + 3), (-26, 152, 14), (0, 150, hd + 3)], o=12, glow=.8)
    cap_side(sc, "POLICY DATA", "GOVERNED", o=20, green=True)
    return sc


# ── 5. /industries/it-ites — two towers, one dashed partition ───────────
def ind_itites():
    sc = Scene("ind-itites")
    hd = stage(sc, 198, 150)
    body(sc, rrect(24, 30, 68, 84, 2), hd, 146, o=8)
    panel(sc, 24, 114, hd + 146, 68, 146, win_face(68, 146, 3, 7, 8), o=8.3)
    body(sc, rrect(112, 30, 68, 84, 2), hd, 116, o=8.6)
    panel(sc, 112, 114, hd + 116, 68, 116, win_face(68, 116, 3, 6, 8, lit=((2, 1),)),
          o=8.9)
    trace(sc, [(102, 24), (102, 126)], o=9.4, z=hd + .3)
    wire(sc, [(102, 120, hd), (102, 120, hd + 150)], o=9.5, col=C["trace"],
         sw=1.4, dash="7 7")
    sector_chip(sc, 16, 150, hd, "CLIENT A", o=11)
    sector_chip(sc, 112, 150, hd, "CLIENT B", o=11.1)
    approach(sc, 0, 0, 150, hd)
    cap_side(sc, "CLIENT", "PARTITIONS", o=20, green=True)
    return sc


# ── 6. /industries/bpo — the glass floorplate ───────────────────────────
def ind_bpo():
    sc = Scene("ind-bpo")
    hd = stage(sc, 208, 158)
    body(sc, rrect(18, 18, 172, 122, 4), hd, 9, o=8)
    for r_ in range(4):
        for c_ in range(5):
            x, y = 30 + c_ * 32, 30 + r_ * 28
            body(sc, rrect(x, y, 22, 12, 2), hd + 9, 5, o=8.2 + (x + y) / 900.0,
                 sw=.9)
            face(sc, circ(x + 11, y + 19, 4.4, 20), hd + 9.1, C["edge_soft"],
                 o=8.25 + (x + y) / 900.0, op=.55)
    prism(sc, rrect(16, 16, 176, 126, 5), hd + 9, 44, C["top"], C["right"],
          C["left"], o=9.4, sw=1.0, op=.30)
    panel(sc, 40, 158, hd + 50, 50, 50, panel_svg(50, 50,
          '<path d="M11 28 V22 Q25 5 39 22 V28" fill="none" stroke="%s" '
          'stroke-width="2.6" stroke-linejoin="round"/>' % C["ink"] +
          '<rect x="7" y="25" width="9" height="15" rx="3.5" fill="%s"/>' % C["ink"] +
          '<rect x="34" y="25" width="9" height="15" rx="3.5" fill="%s"/>' % C["ink"] +
          '<path d="M38.5 40 Q38.5 45 31 45 H27" fill="none" stroke="%s" '
          'stroke-width="2.2"/>' % C["acc"] +
          '<circle cx="25" cy="45" r="2.8" fill="%s"/>' % C["acc"], 6), o=11)
    sector_chip(sc, 110, 158, hd, "PCI DSS", o=11.4)
    approach(sc, 0, 0, 158, hd)
    cap_side(sc, "SEATS", "CONTAINED", o=20, green=True)
    return sc


# ── 7. /industries/healthcare-pharma — the block and its gate cross ─────
def ind_healthcare():
    sc = Scene("ind-healthcare")
    hd = stage(sc, 196, 156)
    body(sc, rrect(26, 22, 128, 88, 3), hd, 76, o=8)
    panel(sc, 26, 110, hd + 76, 128, 76, win_face(128, 76, 4, 3, 9), o=8.3)
    body(sc, rrect(54, 110, 72, 22, 2), hd, 36, o=9)              # gate porch
    quad(sc, [(80, 132, hd + 8), (92, 132, hd + 8), (92, 132, hd + 30),
              (80, 132, hd + 30)], C["ink"], o=9.3)               # cross, upright
    quad(sc, [(70, 132, hd + 15), (102, 132, hd + 15), (102, 132, hd + 23),
              (70, 132, hd + 23)], C["ink"], o=9.35)              # cross, arms
    body(sc, rrect(160, 40, 26, 13, 6.5), hd, 13, o=10, sw=1.0)   # capsule
    prism(sc, rrect(160, 40, 13, 13, 6.5), hd, 13, C["acc_soft"], C["acc_soft"],
          "#F2EFEA", o=10.1, stroke=C["edge"], sw=1.0)
    sector_chip(sc, 8, 156, hd, "CDSCO", o=11)
    approach(sc, 0, 0, 156, hd)
    cap_side(sc, "PATIENT DATA", "LEAST PRIVILEGE", o=20, green=True)
    return sc


# ── 8. /industries/manufacturing — sawtooth shed, chimney, boom ─────────
def ind_manufacturing():
    sc = Scene("ind-manufacturing")
    hd = stage(sc, 206, 158)
    body(sc, rrect(20, 24, 136, 96, 0), hd, 34, o=8)
    for k in range(4):
        x = 20 + k * 34
        z0 = hd + 34
        quad(sc, [(x, 24, z0 + 9), (x + 34, 24, z0 + 30), (x + 34, 120, z0 + 30),
                  (x, 120, z0 + 9)], C["top"], o=8.3 + k * .02, stroke=C["edge"],
             sw=1.1)
        quad(sc, [(x + 34, 24, z0 + 9), (x + 34, 120, z0 + 9),
                  (x + 34, 120, z0 + 30), (x + 34, 24, z0 + 30)], C["screen"],
             o=8.35 + k * .02, stroke=C["edge"], sw=1.1)
    panel(sc, 20, 120, hd + 34, 136, 34, (
        "".join('<rect x="%.1f" y="8" width="26" height="20" rx="2" fill="%s" '
                'stroke="%s" stroke-width="1"/>' % (12 + i * 38, C["screen"],
                                                    C["edge_soft"])
                for i in range(3))), o=8.6)
    body(sc, circ(176, 48, 10, 28), hd, 92, o=9, sw=1.0)          # chimney
    bandprism(sc, circ(176, 48, 10.8, 28), hd + 74, 9, o=9.1)
    body(sc, rrect(26, 132, 9, 9, 2), hd, 30, o=10, sw=1.0)       # boom post
    wire(sc, [(31, 136, hd + 28), (118, 136, hd + 46)], o=10.2, sw=4.2)
    wire(sc, [(31, 136, hd + 28), (118, 136, hd + 46)], o=10.3, sw=1.6,
         col=C["acc"], dash="9 9")
    sector_chip(sc, 130, 158, hd, "06:00-18:00", o=11)
    approach(sc, 0, 0, 158, hd)
    cap_side(sc, "OEM", "TIME-BOXED", o=20, green=True)
    return sc


# ── 9. /industries/government-psu — the domed secretariat ───────────────
def ind_government():
    sc = Scene("ind-government")
    hd = stage(sc, 200, 158)
    body(sc, rrect(18, 20, 164, 118, 3), hd, 44, o=8)
    panel(sc, 18, 138, hd + 44, 164, 44, win_face(164, 44, 6, 2, 9), o=8.3)
    body(sc, rrect(64, 46, 72, 66, 20), hd + 44, 16, o=8.6)       # drum
    top = dome(sc, 100, 79, hd + 60, 34, o=9, tiers=4, h=15.0)
    wire(sc, [(100, 79, top), (100, 79, top + 52)], o=9.8, sw=2.4)
    quad(sc, [(100, 79, top + 52), (100, 79, top + 34), (100, 44, top + 43)],
         C["acc_soft"], o=9.9, stroke=C["acc"], sw=1.2)           # pennant
    sector_chip(sc, 8, 158, hd, "CERT-IN", o=11)
    sector_chip(sc, 108, 158, hd, "ON-PREM", o=11.1, hot=True)
    approach(sc, 0, 0, 158, hd)
    cap_side(sc, "SOVEREIGN", "DEPLOYMENT", o=20, green=True)
    return sc


# ── 10. /industries/education — gate arch and clock tower ───────────────
def ind_education():
    sc = Scene("ind-education")
    hd = stage(sc, 208, 152)
    body(sc, rrect(22, 62, 28, 28, 3), hd, 66, o=8, sw=1.0)
    body(sc, rrect(114, 62, 28, 28, 3), hd, 66, o=8.02, sw=1.0)
    body(sc, rrect(18, 60, 128, 32, 3), hd + 66, 14, o=8.1)
    panel(sc, 22, 90, hd + 66, 120, 66, (
        '<path d="M8 66 V36 Q60 6 112 36 V66 H102 V44 Q60 20 18 44 V66 Z" '
        'fill="%s" stroke="%s" stroke-width="1.3" stroke-linejoin="round"/>'
        % (C["left"], C["edge"]) +
        bar(52, 14, 16, 3.4, C["acc"], 1.7)), o=8.4)
    body(sc, rrect(160, 26, 42, 42, 3), hd, 124, o=9)             # clock tower
    panel(sc, 160, 68, hd + 118, 42, 34, (
        '<circle cx="21" cy="17" r="12" fill="%s" stroke="%s" stroke-width="1.4"/>'
        % (C["screen"], C["edge"]) +
        '<path d="M21 17 V9 M21 17 l7 4" stroke="%s" stroke-width="1.8" '
        'fill="none" stroke-linecap="round"/>' % C["ink"]), o=9.3)
    body(sc, rrect(156, 22, 50, 50, 4), hd + 124, 8, o=9.5, sw=1.0)
    body(sc, rrect(166, 32, 30, 30, 3), hd + 132, 11, o=9.6, sw=1.0)
    wire(sc, [(181, 47, hd + 143), (181, 47, hd + 160)], o=9.7, sw=2.2)
    body(sc, circ(181, 47, 4, 20), hd + 160, 7, o=9.72, sw=1.0)
    slab(sc, 104, 122, 78, 8, hd, 50, (
        bar(8, 8, 34, 4.2, C["ink"]) + lines_block(8, 18, 56, 3, 7.0, 2.8) +
        bar(8, 40, 20, 3.6, C["acc"], 1.8)), o=11, inset=5)
    sector_chip(sc, 12, 152, hd, "EXAM", o=11.4)
    approach(sc, 0, 0, 152, hd)
    cap_side(sc, "CAMPUS", "GOVERNED", o=20, green=True)
    return sc


# ── 11. /industries/energy-utilities — the lattice pylon ────────────────
def ind_energy():
    sc = Scene("ind-energy")
    hd = stage(sc, 200, 158)
    cx, cy = 136, 52
    lv = [(0.0, 30.0), (50.0, 22.0), (92.0, 15.0), (128.0, 10.0)]
    def corners(dz, r):
        return [(cx - r, cy - r), (cx + r, cy - r), (cx + r, cy + r), (cx - r, cy + r)]
    for i in range(len(lv) - 1):
        z0, r0 = lv[i]
        z1, r1 = lv[i + 1]
        a, b_ = corners(z0, r0), corners(z1, r1)
        for k in range(4):
            wire(sc, [(a[k][0], a[k][1], hd + z0), (b_[k][0], b_[k][1], hd + z1)],
                 o=9 + i * .1, sw=1.7)
        for k in (1, 2):
            wire(sc, [(a[k][0], a[k][1], hd + z0),
                      (b_[(k + 1) % 4][0], b_[(k + 1) % 4][1], hd + z1)],
                 o=9 + i * .1, sw=1.15, col=C["edge_soft"])
            wire(sc, [(a[(k + 1) % 4][0], a[(k + 1) % 4][1], hd + z0),
                      (b_[k][0], b_[k][1], hd + z1)],
                 o=9 + i * .1, sw=1.15, col=C["edge_soft"])
        wire(sc, [(b_[0][0], b_[0][1], hd + z1), (b_[1][0], b_[1][1], hd + z1),
                  (b_[2][0], b_[2][1], hd + z1), (b_[3][0], b_[3][1], hd + z1),
                  (b_[0][0], b_[0][1], hd + z1)], o=9 + i * .1, sw=1.4)
    for zz, arm in ((hd + 100, 40.0), (hd + 124, 28.0)):
        wire(sc, [(cx, cy - arm, zz), (cx, cy + arm, zz)], o=9.6, sw=2.4)
        for s in (-1, 1):
            wire(sc, [(cx, cy + s * arm, zz), (cx, cy + s * arm, zz - 12)],
                 o=9.6, sw=1.3, col=C["edge_soft"])
            face(sc, circ(cx, cy + s * arm, 2.9, 18), zz - 12, C["ink"], o=9.65)
    for k, (bx, by, bw) in enumerate(((14, 88, 42), (16, 30, 34), (62, 120, 32))):
        body(sc, rrect(bx, by, bw, 26, 3), hd, 22 + k * 4, o=8 + k * .1, sw=1.0)
        panel(sc, bx, by + 26, hd + 22 + k * 4, bw, 22 + k * 4,
              "".join(bar(6, 6 + i * 6, bw - 12, 2.6) for i in range(3)),
              o=8 + k * .1 + .05)
    sector_chip(sc, 108, 158, hd, "CEA", o=11)
    approach(sc, 0, 0, 158, hd)
    cap_side(sc, "GRID", "GOVERNED", o=20, green=True)
    return sc


# ── 12. /industries/logistics — the dock-door warehouse ─────────────────
def ind_logistics():
    sc = Scene("ind-logistics")
    hd = stage(sc, 226, 148)
    body(sc, rrect(14, 26, 196, 76, 2), hd, 50, o=8)
    quad(sc, [(14, 26, hd + 50), (210, 26, hd + 50), (210, 102, hd + 62),
              (14, 102, hd + 62)], C["top"], o=8.2, stroke=C["edge"], sw=1.1)
    quad(sc, [(14, 26, hd + 50), (14, 102, hd + 62), (14, 102, hd + 50)],
         C["left"], o=8.25, stroke=C["edge"], sw=1.0)
    panel(sc, 14, 102, hd + 62, 196, 62, (
        "".join('<rect x="%.1f" y="20" width="34" height="38" rx="2" fill="%s" '
                'stroke="%s" stroke-width="1.1"/>'
                % (16 + i * 44, C["screen"], C["edge"]) for i in range(4)) +
        "".join("".join('<rect x="%.1f" y="%.1f" width="30" height="3" rx="1.5" '
                        'fill="%s" opacity=".7"/>'
                        % (18 + i * 44, 24 + r_ * 7, C["edge_soft"])
                        for r_ in range(5)) for i in range(4)) +
        bar(16, 12, 164, 4.4, C["edge_soft"])), o=8.6)
    rack(sc, 168, 110, 34, 28, hd, 54, o=10, slots=4, dark=True)
    sector_chip(sc, 20, 148, hd, "LINUX", o=11)
    approach(sc, 0, 0, 148, hd)
    cap_side(sc, "WAREHOUSES", "ONE MODEL", o=20, green=True)
    return sc


# ── 13. /industries/real-estate — frame and tower crane ─────────────────
def ind_realestate():
    sc = Scene("ind-realestate")
    hd = stage(sc, 202, 156)
    for k in range(3):
        z = hd + k * 34
        body(sc, rrect(26, 30, 108, 82, 0), z, 7, o=8 + k * .3)
        if k < 2:
            for cx, cy in ((30, 34), (122, 34), (30, 100), (122, 100)):
                body(sc, rrect(cx, cy, 10, 10, 0), z + 7, 27, o=8.1 + k * .3, sw=1.0)
    panel(sc, 26, 112, hd + 75, 108, 82, (
        "".join(bar(10, 8 + k * 34, 88, 2.4, C["trace"], 1.2) for k in range(3)) +
        '<rect x="16" y="44" width="30" height="24" rx="2" fill="none" stroke="%s" '
        'stroke-width="1.2"/>' % C["edge_soft"]), o=8.9)
    mx, my = 168, 44
    for s in (0, 1):
        wire(sc, [(mx - 7 + s * 14, my, hd), (mx - 7 + s * 14, my, hd + 176)],
             o=10, sw=2.0)
    for k in range(8):
        z = hd + 10 + k * 21
        wire(sc, [(mx - 7, my, z), (mx + 7, my, z + 21)], o=10.1, sw=1.0,
             col=C["edge_soft"])
        wire(sc, [(mx + 7, my, z), (mx - 7, my, z + 21)], o=10.1, sw=1.0,
             col=C["edge_soft"])
    wire(sc, [(mx, my + 34, hd + 176), (mx, my - 112, hd + 176)], o=10.4, sw=2.6)
    wire(sc, [(mx, my + 34, hd + 190), (mx, my, hd + 196), (mx, my - 112, hd + 190)],
         o=10.5, sw=1.4, col=C["edge_soft"])
    wire(sc, [(mx, my, hd + 176), (mx, my, hd + 196)], o=10.5, sw=1.6)
    wire(sc, [(mx, my - 74, hd + 176), (mx, my - 74, hd + 116)], o=10.6, sw=1.2,
         col=C["edge_soft"])
    body(sc, rrect(mx - 5, my - 79, 10, 10, 2), hd + 104, 12, o=10.7, sw=1.0)
    slab(sc, 26, 122, 82, 8, hd, 52, (
        '<rect x="9" y="8" width="30" height="22" rx="1.5" fill="none" stroke="%s" '
        'stroke-width="1.2"/>' % C["edge_soft"] +
        '<rect x="43" y="8" width="22" height="22" rx="1.5" fill="none" stroke="%s" '
        'stroke-width="1.2"/>' % C["edge_soft"] +
        bar(9, 36, 56, 2.4, C["trace"], 1.2) + bar(9, 42, 30, 3.4, C["acc"], 1.7)),
        o=11.4, inset=5)
    sector_chip(sc, 118, 156, hd, "RERA", o=11.8)
    approach(sc, 0, 0, 156, hd)
    cap_side(sc, "SITES", "ALWAYS ON", o=20, green=True)
    return sc


# ═══════════════════════════════════════════════════════ case studies
# ── 14. /case-studies — the rail of stories ─────────────────────────────
def cs_hub():
    sc = Scene("cs-hub")
    hd = stage(sc, 236, 132, tail=0.42)
    body(sc, rrect(16, 34, 204, 64, 3), hd, 7, o=8)
    for k in range(7):
        x = 24 + k * 28
        lit = (k == 3)
        h = 74 if lit else 52 - abs(3 - k) * 3
        body(sc, rrect(x, 44, 20, 44, 2), hd + 7, h, o=9 + k * .1, sw=1.0)
        panel(sc, x, 88, hd + 7 + h, 20, h, (
            bar(4, 7, 12, 3.0, C["acc"] if lit else C["ink"]) +
            bar(4, 13, 9, 2.4, C["edge_soft"]) +
            "".join(bar(4, 20 + i * 5, 12 - i * 2, 2.0, C["trace"])
                    for i in range(3))), o=9 + k * .1 + .05)
        if lit:
            glow_ring(sc, x + 10, 66, hd + 7 + h * .58, 26, o=13.4, o_back=8.6)
    sector_chip(sc, 18, 132, hd, "7 STORIES", o=12)
    approach(sc, 0, 0, 132, hd)
    cap_side(sc, "STORIES", "IN PRODUCTION", o=20, green=True)
    return sc


# ── 15. bank mail server ────────────────────────────────────────────────
def cs_bank_mail():
    sc = Scene("cs-bank-mail")
    hd = stage(sc, 214, 156)
    rack(sc, 128, 26, 52, 44, hd, 96, o=9, slots=5)
    quad(sc, [(128, 70, hd + 96), (180, 70, hd + 96), (180, 70, hd + 132),
              (128, 70, hd + 132)], C["top"], o=9.4, stroke=C["edge"], sw=1.2)
    panel(sc, 128, 70, hd + 132, 52, 36, (
        '<path d="M7 6 H45 V30 H7 z" fill="none" stroke="%s" stroke-width="2.1"/>'
        '<path d="M7 6 l19 14 l19 -14" fill="none" stroke="%s" stroke-width="2.4"/>'
        % (C["ink"], C["acc"])), o=9.5)
    gate_frame(sc, 60, 40, 44, hd, 78, o=10, t=11)
    for k, (px, py) in enumerate(((10, 116), (46, 82))):
        body(sc, rrect(px, py, 18, 11, 2), hd, 36, o=11 + k * .1, sw=1.0)
        panel(sc, px, py + 11, hd + 36, 18, 36, (
            '<rect x="2.6" y="3" width="12.8" height="29" rx="2.8" fill="%s" '
            'stroke="%s" stroke-width="1"/>' % (C["screen"], C["edge"]) +
            bar(5, 7.5, 8, 2.6, C["acc"] if k == 0 else C["edge_soft"])),
            o=11 + k * .1 + .05)
    route(sc, [(28, 126, hd + 22), (60, 104, hd + 18), (82, 62, hd + 24),
               (128, 52, hd + 20)], o=8.4, glow=.7, dot_end=False, deck_ok=True)
    cap_side(sc, "MAIL SERVER", "CHECKED DEVICES", o=20, green=True)
    quote_card(sc, 310, 122, 8, "CHECKED", "THEN MAIL", "IT MANAGER", o=19)
    return sc


# ── 16. BPM voice, clientless ───────────────────────────────────────────
def cs_bpm_voice():
    sc = Scene("cs-bpm-voice")
    hd = stage(sc, 206, 152)
    ghost_laptop(sc, 150, -128, 92, o=1.2, w=58, d=34)
    trace(sc, [(152, -104), (128, -34)], o=1.3, z=96)
    xmark(sc, (180, -102, 130), o=1.6, r=7.4)

    body(sc, rrect(16, 26, 80, 50, 5), hd, 14, o=8)              # handset base
    for kx in (22, 80):
        body(sc, rrect(kx, 32, 14, 30, 4), hd + 14, 13, o=8.2, sw=1.0)
    body(sc, rrect(22, 40, 72, 14, 6), hd + 23, 10, o=8.3, sw=1.0)  # receiver
    for r_ in range(3):
        for c_ in range(3):
            face(sc, rrect(28 + c_ * 13, 64 + r_ * 4.6, 10, 3.2, .8), hd + 14.05,
                 C["screen_dark"], o=8.4, op=.85)
    body(sc, rrect(122, 30, 66, 14, 3), hd, 8, o=9)              # portal console
    body(sc, rrect(124, 32, 62, 10, 2), hd + 8, 78, o=9.2)
    panel(sc, 124, 42, hd + 86, 62, 70, panel_svg(62, 70,
          bar(0, 0, 62, 11, C["screen_dark"], 5) +
          "".join('<circle cx="%d" cy="5.5" r="1.7" fill="#8E8A84"/>' % (9 + i * 8)
                  for i in range(3)) +
          bar(8, 20, 34, 4.2, C["ink"]) + lines_block(8, 30, 44, 3, 7.0, 2.8) +
          '<rect x="8" y="52" width="30" height="11" rx="3" fill="%s"/>' % C["acc_soft"] +
          bar(12, 56, 16, 3.2, C["acc"]), 5), o=9.4)
    route(sc, [(96, 52, hd + 24), (110, 46, hd + 18), (122, 40, hd + 12)],
          o=10, glow=.7)
    cap_side(sc, "VOICE", "NO VPN", o=20, green=True)
    quote_card(sc, 302, 118, 8, "NO CLIENT", "TO INSTALL", "OPS LEAD", o=19)
    return sc


# ── 17. logistics Linux, blackened ──────────────────────────────────────
def cs_logi_linux():
    sc = Scene("cs-logi-linux")
    hd = stage(sc, 202, 150)
    ghost_stack(sc, 140, -136, 96, o=1.2, w=44, d=36)
    xmark(sc, (172, -112, 122), o=1.6, r=7.6)
    trace(sc, [(146, -104), (128, -30)], o=1.3, z=100)

    gate_frame(sc, 40, 96, 116, hd, 66, o=9, t=12, cap=11)
    rack(sc, 56, 30, 40, 40, hd, 104, o=10, slots=5, dark=True)
    rack(sc, 112, 34, 34, 34, hd, 78, o=10.2, slots=4, dark=True)
    panel(sc, 56, 70, hd + 128, 40, 22, panel_svg(40, 22,
          bar(6, 8, 20, 4.2, C["acc"]) + bar(30, 8, 5, 4.2, C["edge_soft"]), 4),
          o=10.4)
    route(sc, [(-14, 172, 14), (34, 140, 16), (76, 120, hd + 30)], o=11, glow=.7,
          dot_end=False)
    cap_side(sc, "EXPOSED", "BLACKENED", o=20, green=True)
    quote_card(sc, 298, 116, 8, "NOTHING", "TO SCAN", "IT LEAD", o=19)
    return sc


# ── 18. real estate, always-on at boot ──────────────────────────────────
def cs_realestate_on():
    sc = Scene("cs-re-alwayson")
    hd = stage(sc, 198, 150)
    laptop(sc, 22, 26, hd, o=10, w=104, d=48,
           screen_svg=screen_caption(*screen_canvas(104), lines=["UP AT", "BOOT"]))
    glow_ring(sc, 74, 44, hd + 20, 52, o=15, o_back=9.4)
    body(sc, rrect(148, 24, 34, 30, 4), hd, 62, o=9)
    panel(sc, 148, 54, hd + 62, 34, 62, (
        '<path d="M6 52 V22 Q17 2 28 22 V52" fill="none" stroke="%s" '
        'stroke-width="2.4"/>' % C["edge"] +
        bar(12, 34, 10, 3.2, C["acc"], 1.6)), o=9.3)
    route(sc, [(126, 44, hd + 16), (140, 40, hd + 22), (148, 40, hd + 28)],
          o=9.1, glow=.7)
    slab(sc, 24, 112, 78, 8, hd, 46, (
        bar(8, 8, 32, 4.2, C["ink"]) + lines_block(8, 18, 54, 3, 7.0, 2.6) +
        bar(8, 38, 18, 3.4, C["acc"], 1.7)), o=12, inset=5)
    cap_side(sc, "ALWAYS", "ON", o=20, green=True)
    quote_card(sc, 294, 116, 8, "TUNNEL UP", "THEN LOGIN", "SITE IT", o=19)
    return sc


# ── 19. fertiliser SAP, three unmanaged devices ─────────────────────────
def cs_sap():
    sc = Scene("cs-sap")
    hd = stage(sc, 214, 164)
    body(sc, rrect(124, 40, 74, 20, 3), hd, 10, o=9)
    body(sc, rrect(126, 42, 70, 16, 2), hd + 10, 92, o=9.2)
    panel(sc, 126, 58, hd + 102, 70, 84, panel_svg(70, 84,
          bar(0, 0, 70, 12, C["screen_dark"], 5) +
          "".join('<circle cx="%d" cy="6" r="1.9" fill="#8E8A84"/>' % (10 + i * 8)
                  for i in range(3)) +
          "".join('<rect x="%d" y="%d" width="13" height="13" rx="3" fill="none" '
                  'stroke="%s" stroke-width="1.5"/>'
                  % (10 + (i % 3) * 17, 22 + (i // 3) * 17, C["ink"])
                  for i in range(6)) +
          '<rect x="10" y="58" width="50" height="16" rx="4" fill="%s"/>' % C["acc_soft"] +
          bar(15, 64, 26, 3.6, C["acc"]), 5), o=9.4)
    gate_frame(sc, 78, 44, 34, hd, 74, o=10, t=10, cap=8)
    for k in range(3):
        y = 26 + k * 46
        body(sc, rrect(14, y, 40, 22, 3), hd, 6, o=11 + k * .1, sw=1.0)
        quad(sc, [(16, y + 3, hd + 6), (52, y + 3, hd + 6), (52, y - 2, hd + 34),
                  (16, y - 2, hd + 34)], C["screen_dark"], o=11 + k * .1 + .04,
             stroke=C["edge"], sw=1.1)
        quad(sc, [(19, y + 2.4, hd + 8.4), (49, y + 2.4, hd + 8.4),
                  (49, y - 1.4, hd + 31.6), (19, y - 1.4, hd + 31.6)],
             C["screen"], o=11 + k * .1 + .05)
        route(sc, [(54, y + 11, hd + 14), (72, y * .4 + 40, hd + 18),
                   (86, 68, hd + 20)], o=12 + k * .1, glow=.55, dot_end=False)
    cap_side(sc, "SAP", "OFF THE INTERNET", o=20, green=True)
    quote_card(sc, 310, 130, 8, "UNMANAGED", "STILL GATED", "PLANT IT", o=19)
    return sc


# ── 20. snacks ERP, cloud and on-prem under one policy ──────────────────
def cs_erp():
    sc = Scene("cs-erp")
    hd = stage(sc, 216, 156)
    slab(sc, 22, 34, 76, 9, hd, 78, (
        '<path d="M14 30 a11 11 0 0 1 21 -5 a9 9 0 0 1 15 5 a8 8 0 0 1 -2 15 H17 '
        'a8 8 0 0 1 -3 -15 z" fill="none" stroke="%s" stroke-width="1.8" '
        'stroke-linejoin="round"/>' % C["ink"] +
        bar(14, 54, 40, 4.2, C["ink"]) + bar(14, 63, 26, 3.2, C["edge_soft"])),
        o=9, inset=5)
    slab(sc, 122, 34, 76, 9, hd, 78, (
        '<rect x="14" y="12" width="40" height="30" rx="3" fill="none" stroke="%s" '
        'stroke-width="1.8"/>' % C["ink"] +
        bar(18, 18, 32, 3.4, C["edge_soft"]) + bar(18, 25, 22, 3.4, C["edge_soft"]) +
        bar(14, 54, 40, 4.2, C["ink"]) + bar(14, 63, 30, 3.2, C["edge_soft"])),
        o=9.2, inset=5)
    body(sc, rrect(30, 108, 160, 16, 3), hd + 96, 10, o=11)
    panel(sc, 30, 124, hd + 106, 160, 34, panel_svg(160, 34,
          bar(12, 9, 3.4, 16, C["acc"], 1.7) +
          '<g transform="translate(22,11)">%s</g>' % padlock(0, 0, 1.2) +
          bar(46, 11, 74, 4.6, C["ink"]) + bar(46, 20, 52, 3.4, C["edge_soft"]) +
          check_glyph(136, 18, 1.7, C["ink"]), 6), o=11.4)
    wire(sc, [(60, 118, hd + 78), (60, 118, hd + 96)], o=10.6, sw=1.4,
         col=C["trace"], dash="6 6")
    wire(sc, [(160, 118, hd + 78), (160, 118, hd + 96)], o=10.6, sw=1.4,
         col=C["trace"], dash="6 6")
    route(sc, [(-16, 226, 14), (30, 190, 16), (60, 156, hd + 3)], o=12, glow=.7)
    cap_side(sc, "ONE POLICY", "BOTH", o=20, green=True)
    quote_card(sc, 312, 122, 8, "ONE POLICY", "TWO ESTATES", "ERP OWNER", o=19)
    return sc


# ── 21. insurance PSU, on-premise controller ────────────────────────────
def cs_gov_onprem():
    sc = Scene("cs-gov-onprem")
    hd = stage(sc, 196, 154)
    for cx, cy in ((24, 26), (148, 26), (24, 104), (148, 104)):
        body(sc, rrect(cx, cy, 10, 10, 2), hd, 118, o=8, sw=1.0)
    wire(sc, [(29, 31, hd + 118), (153, 31, hd + 118), (153, 109, hd + 118),
              (29, 109, hd + 118), (29, 31, hd + 118)], o=8.2, sw=1.4,
         col=C["edge_soft"])
    for k in range(5):
        wire(sc, [(29 + k * 31, 109, hd), (29 + k * 31, 109, hd + 118)],
             o=8.3, sw=1.0, col=C["trace"], dash="7 7")
    rack(sc, 62, 44, 54, 48, hd, 82, o=10, slots=5)
    glow_ring(sc, 89, 68, hd + 62, 34, o=14.4, o_back=9.4)
    body(sc, circ(89, 68, 17, 32), hd + 82, 9, o=10.6, sw=1.0)
    panel(sc, 72, 85, hd + 106, 34, 24, (
        '<g transform="translate(4,0)">%s</g>' % phosphor("Fingerprint", 24, 24, C["acc"])),
        o=10.8)
    sector_chip(sc, 12, 154, hd, "ON-PREM", o=11.4, hot=True)
    approach(sc, 0, 0, 154, hd)
    cap_side(sc, "ON-PREMISE", "MFA", o=20, green=True)
    quote_card(sc, 292, 120, 8, "OUR RACK", "OUR KEYS", "SECURITY", o=19)
    return sc


# ═════════════════════════════════════════════════════════ page table
PAGES = [
    dict(slug="/industries/banking", eyebrow="Industries", h1="Banking & BFSI",
         comp="PEDESTAL", fn=ind_banking, trim="",
         alt="A small isometric bank with columns and a pediment stands on a "
             "plinth beside an RBI chip, with one orange access route arriving "
             "at its corner."),
    dict(slug="/industries/nbfc", eyebrow="Industries", h1="NBFC & Lending",
         comp="PEDESTAL", fn=ind_nbfc, trim="",
         alt="A lending branch block with a signboard post and a ledger sheet "
             "on a plinth, reached by one orange access route."),
    dict(slug="/industries/fintech", eyebrow="Industries", h1="Fintech",
         comp="STACK", fn=ind_fintech, trim="",
         alt="A card payment terminal beside a stack of four API cubes on a "
             "plinth, with NPCI and PCI DSS chips at its edge."),
    dict(slug="/industries/insurance", eyebrow="Industries", h1="Insurance",
         comp="FLOW", fn=ind_insurance, trim="",
         alt="An agent laptop on a small pad connects by one orange route to a "
             "pavilion under a scalloped canopy carrying an IRDAI chip."),
    dict(slug="/industries/it-ites", eyebrow="Industries", h1="IT / ITES",
         comp="SPLIT", fn=ind_itites, trim="",
         alt="Two glass office towers of different heights stand on one plinth "
             "with a dashed partition line drawn between them."),
    dict(slug="/industries/bpo", eyebrow="Industries",
         h1="BPO & Contact Centres", comp="LEDGER", fn=ind_bpo, trim="",
         alt="Rows of desks sit inside a translucent glass floorplate on a "
             "plinth, with a headset badge standing at the front edge."),
    dict(slug="/industries/healthcare-pharma", eyebrow="Industries",
         h1="Healthcare & Pharma", comp="GATE", fn=ind_healthcare, trim="",
         alt="A hospital block with a cross above its gate porch and a capsule "
             "beside it, reached by one orange access route."),
    dict(slug="/industries/manufacturing", eyebrow="Industries",
         h1="Manufacturing", comp="GATE", fn=ind_manufacturing, trim="",
         alt="A sawtooth-roofed factory shed with a chimney and a raised boom "
             "gate, labelled with a six-to-six time window."),
    dict(slug="/industries/government-psu", eyebrow="Industries",
         h1="Government & PSU", comp="PEDESTAL", fn=ind_government, trim="",
         alt="A domed secretariat with a flag mast on an on-premise plinth, "
             "carrying CERT-In and on-prem chips."),
    dict(slug="/industries/education", eyebrow="Industries", h1="Education",
         comp="GATE", fn=ind_education, trim="",
         alt="A campus gate arch beside a clock tower on one plinth, with an "
             "exam console sheet at the front."),
    dict(slug="/industries/energy-utilities", eyebrow="Industries",
         h1="Energy & Utilities", comp="HUB", fn=ind_energy, trim="",
         alt="A tapering lattice transmission pylon rises over three "
             "substation boxes on a plinth marked with a CEA chip."),
    dict(slug="/industries/logistics", eyebrow="Industries", h1="Logistics",
         comp="FLOW", fn=ind_logistics, trim="",
         alt="A long warehouse whose front face is four dock doors, with a "
             "blackened Linux server cabinet standing at its corner."),
    dict(slug="/industries/real-estate", eyebrow="Industries", h1="Real Estate",
         comp="PEDESTAL", fn=ind_realestate, trim="",
         alt="An unfinished concrete frame under a lattice tower crane, with a "
             "site drawing sheet propped at the front of the plinth."),

    dict(slug="/case-studies", eyebrow="Case study", h1="Customer stories",
         comp="LEDGER", fn=cs_hub, trim="",
         alt="A rail of small story cards stands on one plinth, one of them "
             "taller and ringed in orange."),
    dict(slug="/case-studies/Zero-trust-for-banking", eyebrow="Case study",
         h1="Bank mail server", comp="GATE", fn=cs_bank_mail, trim="",
         alt="Two phones route through a posture gate to a mail-server rack, "
             "beside a quote card from an IT manager."),
    dict(slug="/case-studies/Zero-trust-for-IT-sector", eyebrow="Case study",
         h1="BPM voice", comp="SPLIT", fn=cs_bpm_voice, trim="",
         alt="A desk phone connects to a browser portal console while a ghosted "
             "laptop above is crossed out."),
    dict(slug="/case-studies/Zero-trust-for-logistics", eyebrow="Case study",
         h1="Logistics Linux", comp="PEDESTAL", fn=cs_logi_linux, trim="",
         alt="Two blackened Linux server cabinets stand behind a gate on a "
             "plinth, with the exposed estate ghosted and crossed out above."),
    dict(slug="/case-studies/Zero-trust-for-real-estate", eyebrow="Case study",
         h1="Real estate Always-On", comp="FLOW", fn=cs_realestate_on, trim="",
         alt="A site laptop with its tunnel already lit at boot, ringed in "
             "orange and routed to a small app tower."),
    dict(slug="/case-studies/Zero-trust-for-SAP-Access", eyebrow="Case study",
         h1="Fertiliser SAP", comp="HUB", fn=cs_sap, trim="",
         alt="Three unmanaged laptops route through one device gate into a SAP "
             "console tower on a plinth."),
    dict(slug="/case-studies/Zero-trust-for-ERP-Access", eyebrow="Case study",
         h1="Snacks ERP", comp="STACK", fn=cs_erp, trim="",
         alt="A cloud ERP sheet and an on-premise web app sheet stand side by "
             "side under one policy bar."),
    dict(slug="/case-studies/Zero-trust-On-Premise-for-Government-enterprises",
         eyebrow="Case study", h1="Insurance PSU on-prem", comp="RING",
         fn=cs_gov_onprem, trim="",
         alt="A controller cabinet stands inside a caged data-centre frame with "
             "an orange MFA ring around its fingerprint reader."),
]
