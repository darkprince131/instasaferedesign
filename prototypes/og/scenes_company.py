#!/usr/bin/env python3
"""
scenes_company.py — Lane C of the OG scene kit: the PLATFORM, COMPANY and
RESOURCES routes (13 scenes).

Same vocabulary as gen_og_kit.py, nothing here rewrites a kit primitive.
Two things are local to this module:

  cap_place   the caption-plate solver. cap_side() proves the plate clear of
              PLINTHS; several scenes in this lane carry free-standing plates
              (a verdict lamp on a tower, a payload cube on a rail) that a
              plinth silhouette does not describe, so the same step-out loop
              runs against panels and labels too, and solves to a chosen
              content aspect instead of the fixed 1.36.

  needle      a dial hand. Contextual access is the only page whose subject
              is a reading rather than an object, and a hand on a face is
              the one drawing of "a reading" that survives 360px.

Composition families used here: HUB, FLOW, PEDESTAL, SPLIT, LEDGER, GATE,
STACK — mixed on purpose so a rail of four cards never repeats a silhouette.
"""
import math
import os
import sys

from gen_scene_kit import *          # noqa: F401,F403  (the kit IS the vocabulary)
from gen_og_kit import *             # noqa: F401,F403
import gen_og_kit as K               # for the audit geometry helpers (_poly_dist)


# ── the two-module problem ───────────────────────────────────────────────
# gen_og_kit.py is the script AND the library, so running it loads the file
# twice: once as `__main__` and once as `gen_og_kit` when a lane imports it.
# Two module objects, two sets of module state. Two pieces of that state are
# global registries, and a mark drawn from a lane lands in the wrong copy:
#
#   LOGO_COLORS  verify() reads __main__'s copy, so a brand colour recorded
#                in the imported copy is reported as OFF-PALETTE even though
#                logo() recorded it exactly as designed.
#   _LOGO_N      the per-instance id prefix counter. Both copies start at 1,
#                so the same file drawn from a lane and from __main__ can be
#                handed the same "lg7-" prefix and cross-wire its gradients
#                in index.html, which holds every scene at once.
#
# Both are fixed from this side without touching the kit: the counter starts
# well past anything __main__ will reach, and the colour sets are unioned
# after every mark. The clean fix belongs in logo() itself — see the report.
K._LOGO_N[0] = max(K._LOGO_N[0], 500)


def _sync_logo_colors():
    sets = [m.LOGO_COLORS for m in (sys.modules.get("__main__"),
                                    sys.modules.get("gen_og_kit"))
            if m is not None and hasattr(m, "LOGO_COLORS")]
    if len(sets) == 2 and sets[0] is not sets[1]:
        both = sets[0] | sets[1]
        sets[0].update(both)
        sets[1].update(both)


# ═══════════════════════════════════════════════════════ local placement
def cap_place(sc, l1, l2, o=20, green=False, glyph="", target=1.30, drop=62.0):
    """Caption plate at the subject's lower left, solved for `target` content
    aspect and stepped out until it clears every plinth, panel and label.

    Why a target of 1.30: fit_vb pads by 10% of the content box's geometric
    mean and then normalises to 1.250, so a content box already at aspect a
    delivers fill = 1.25 / (sqrt(a) + 0.2)^2. At 1.30 that is 69.6% — the
    middle of the 55-75 band — for every scene in the lane regardless of how
    big the artwork is. The plate is what makes the box that shape, so the
    plate placement and the fill are one decision, not two.

    If the artwork is already wider than the target, the plate cannot buy
    width, so it buys height instead: the drop grows until the box comes
    back to aspect. Called LAST — it reads the finished bounding box.
    """
    w, h, _s = cap_dims(l1, l2, green)
    pw, ph = w * COS30, w * SIN30 + h
    sil = ([pad_silhouette(p) for p in sc.pads] +
           [p["poly"] for p in sc.panels] +
           [K._rect_poly(lb["rect"]) for lb in sc.labels])
    x0, x1, y0, y1 = sc.bx
    Wc, Hc0 = x1 - x0, y1 - y0
    drop = max(drop, Wc / target - Hc0)          # too wide to widen: go down
    sx = sy = 0.0
    for step in range(0, 40):
        extra = step * 8.0
        Hc = Hc0 + drop + extra
        want_w, Wf = Wc, Wc
        for _ in range(4):
            pad_ = scene_pad(Wf, Hc)
            want_w = target * (Hc + pad_ * 2) - pad_ * 2
            Wf = max(Wc, want_w)
        sx = x0 - max(0.0, want_w - Wc) - extra
        sy = y1 + drop + extra - ph
        quad_ = [(sx, sy), (sx + pw, sy + w * SIN30),
                 (sx + pw, sy + ph), (sx, sy + h)]
        if all(K._poly_dist(quad_, s) >= MIN_CLEAR_PX + 2.0 for s in sil):
            break
    else:
        raise AssertionError("%s: caption plate never cleared the scene" % sc.name)
    yw = 340.0
    xw = yw + sx / COS30
    zw = (xw + yw) / 2.0 - sy
    cap_panel(sc, xw, yw, zw, l1, l2, o=o, w=w, h=h, green=green, glyph=glyph)


def needle(sc, cx, cy, z, deg, r, o, col=None):
    """A dial hand lying on a disc's top face, plus its boss."""
    a = math.radians(deg)
    x0, y0 = iso(cx, cy, z)
    x1, y1 = iso(cx + r * math.cos(a), cy + r * math.sin(a), z)
    sc.add(o, '<path d="M%.2f %.2f L%.2f %.2f" stroke="%s" stroke-width="2.6" '
              'stroke-linecap="round"/>'
              '<circle cx="%.2f" cy="%.2f" r="3.0" fill="%s"/>'
              % (x0, y0, x1, y1, col or C["ink"], x0, y0, C["ink"]))


def dial(sc, cx, cy, z, r, hgt, deg, o):
    """Disc + rim ticks + hand. The one drawing of a reading."""
    body(sc, circ(cx, cy, r, 34), z, hgt, o=o, sw=1.0)
    face(sc, circ(cx, cy, r * .70, 30), z + hgt + .02, "none", o=o + .04,
         stroke=C["edge_soft"], sw=.9, op=.6)
    for t in range(8):
        a = math.radians(t * 45.0)
        p0 = iso(cx + r * .80 * math.cos(a), cy + r * .80 * math.sin(a), z + hgt + .03)
        p1 = iso(cx + r * .94 * math.cos(a), cy + r * .94 * math.sin(a), z + hgt + .03)
        sc.add(o + .05, '<path d="M%.2f %.2f L%.2f %.2f" stroke="%s" '
                        'stroke-width="1.3" stroke-linecap="round"/>'
                        % (p0[0], p0[1], p1[0], p1[1], C["edge_soft"]))
    needle(sc, cx, cy, z + hgt + .06, deg, r * .74, o + .06)


_CLIPN = [0]


def clipped(x, y, w, h, content):
    """Bound `content` to a rectangle of the plate.

    The plate audit walks path data and bounds a curve by its CONTROL points,
    which for an arc means the centre plus the radii — so a Phosphor mark made
    of arcs measures up to 2.5x its own drawn size and reads as off-plate when
    it is nowhere near the edge. A clip is the honest answer rather than
    shrinking the mark to a size that satisfies an over-estimate: it makes
    containment true by construction, which is the same reason the audit
    already exempts clipped groups.
    """
    _CLIPN[0] += 1
    cid = "izcap%d" % _CLIPN[0]
    return ('<clipPath id="%s"><rect x="%.2f" y="%.2f" width="%.2f" height="%.2f" '
            'rx="2.5"/></clipPath><g clip-path="url(#%s)">%s</g>'
            % (cid, x, y, w, h, cid, content))


def glyph_plate(w, h, name, gw=None):
    """A small standing plate carrying one Phosphor mark."""
    gw = gw or min(w, h) * .62
    return ('<rect x="0.8" y="0.8" width="%.1f" height="%.1f" rx="3.4" fill="%s" '
            'stroke="%s" stroke-width="1"/>' % (w - 1.6, h - 1.6, C["screen"], C["edge"]) +
            clipped(1.6, 1.6, w - 3.2, h - 3.2,
                    '<g transform="translate(%.2f,%.2f)">%s</g>'
                    % ((w - gw) / 2.0, (h - gw) / 2.0, phosphor(name, gw, gw))))


def chrome_bar(w, h=16.0, tabw=0.0):
    """Console/browser title bar: dark strip, three lights, optional live tab."""
    s = (bar(0, 0, w, h, C["screen_dark"], h * .42) +
         bar(0, h * .55, w, h * .45, C["screen_dark"], 0) +
         "".join('<circle cx="%.1f" cy="%.1f" r="2.1" fill="#8E8A84"/>'
                 % (10 + i * 9, h * .46) for i in range(3)))
    if tabw:
        s += ('<rect x="%.1f" y="3.2" width="%.1f" height="%.1f" rx="3" fill="%s"/>'
              % (w - tabw - 6, tabw, h - 5.4, C["screen"]) +
              bar(w - tabw - 6, h - 2.6, tabw, 2.6, C["acc"], 1.3))
    return s


def app_tiles(x, y, cols=3, rows=2, s=13.0, gap=5.0):
    return "".join('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="3" '
                   'fill="none" stroke="%s" stroke-width="1.6"/>'
                   % (x + (i % cols) * (s + gap), y + (i // cols) * (s + gap),
                      s, s, C["ink"])
                   for i in range(cols * rows))


# ═════════════════════════════════════════════════════════════════ scenes
# ── 1. /platform/iam — HUB ───────────────────────────────────────────────
def iam_hub():
    """Three directory sources, one record. The sources are real marks so the
    convergence is read as 'your directories', not 'three boxes'."""
    sc = Scene("iam")
    trace(sc, [(-190, 250), (-70, 250), (-70, 172), (340, 172)], o=0,
          nodes=[(-190, 250), (340, 172)])

    srcs = [((-104, 56), "active-directory"), ((-8, 152), "google-workspace"),
            ((88, 248), "workday")]
    decks = []
    for i, ((sx, sy), tag) in enumerate(srcs):
        o = 4 + i * .4
        sd = pad(sc, sx, sy, 74, 62, 0, o=o, c=8, h1=5.5, hb=2.2, h2=3.5, leds=False)
        decks.append(sd)
        body(sc, rrect(sx + 18, sy + 12, 38, 34, 4), sd, 28, o=o + .2, sw=1.0)
        panel(sc, sx + 18, sy + 46, sd + 28, 38, 28,
              '<rect x="0.8" y="0.8" width="36.4" height="26.4" rx="3.4" fill="%s" '
              'stroke="%s" stroke-width="1"/>' % (C["screen"], C["edge"]) +
              '<g transform="translate(9,4)">%s</g>' % integration(tag, 20, 20),
              o=o + .3)

    hd = pad(sc, 152, -62, 158, 138, 0, o=10, c=13, h1=10, hb=3.4, h2=7)
    body(sc, rrect(172, -44, 120, 102, 9), hd, 6, o=10.5)

    RW, RH = 118, 116
    inner = (chrome_bar(RW, 15) +
             '<g transform="translate(5.5,2.4)">%s</g>' % iz_mark(10, 10) +
             '<circle cx="24" cy="42" r="11" fill="%s"/>' % C["ink"] +
             '<path d="M11 62 q13 -15 26 0 z" fill="%s"/>' % C["ink"] +
             bar(44, 32, 58, 8, C["ink"], 3) +
             bar(44, 46, 40, 8, C["edge_soft"], 3) +
             bar(11, 66, RW - 22, 1.4, C["trace"], .7))
    for k in range(3):
        y = 76 + k * 13
        inner += check_glyph(13, y + 3.0, 1.25, C["ink"])
        inner += bar(31, y, 66 - k * 12, 5.4, C["edge_soft"], 2.7)
    panel(sc, 172, 58, hd + 6 + RH, RW, RH, panel_svg(RW, RH, inner, 8), o=12)

    legs = [[(-30, 87, decks[0] + 2), (62, 40, 16), (152, -8, 6)],
            [(66, 183, decks[1] + 2), (112, 128, 16), (152, 44, 6)],
            [(125, 248, decks[2] + 2), (150, 176, 16), (174, 76, 6)]]
    for i, r in enumerate(legs):
        route(sc, r, o=9 + i * .05, dot_end=False, glow=.72)

    _sync_logo_colors()
    cap_place(sc, "ONE RECORD", "OF TRUTH", o=20, green=True, drop=58)
    return sc


# ── 2. /platform/contextual-access — FLOW ────────────────────────────────
def contextual_flow():
    """Three dials on a console; one verdict console downstream. The dials
    are the subject — nothing else in the set carries a reading."""
    sc = Scene("context")
    trace(sc, [(-160, 268), (-46, 268), (-46, 198), (350, 198)], o=0,
          nodes=[(-160, 268), (350, 198)])

    cd = pad(sc, -20, -14, 226, 178, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    body(sc, rrect(6, 12, 182, 122, 10), cd, 9, o=6.5)
    top = cd + 9

    faces = [(38, 70, 30.0, "Clock"), (96, 70, 152.0, "MapPin"),
             (154, 70, 250.0, "Laptop")]
    for i, (dx, dy, deg, icon) in enumerate(faces):
        dial(sc, dx, dy, top, 24, 11, deg, o=7 + i * .3)
        body(sc, rrect(dx - 20, 140, 40, 5, 1.6), cd, 34, o=7.6 + i * .3, sw=1.0)
        panel(sc, dx - 20, 145, cd + 34, 40, 34, glyph_plate(40, 34, icon, 22),
              o=7.7 + i * .3)

    vd = pad(sc, 258, -112, 110, 98, 0, o=12, c=10, h1=7, hb=2.6, h2=5, leds=False)
    body(sc, rrect(274, -96, 78, 66, 7), vd, 7, o=12.2)
    VW, VH = 84, 92
    VS = cardpx(15.0)
    vinner = (chrome_bar(VW, 14) +
              '<rect x="9" y="26" width="%.1f" height="%.1f" rx="5" fill="#EBF7EF" '
              'stroke="%s" stroke-width="1.2"/>' % (VW - 18, VH - 40, C["trace"]) +
              mono(VW / 2.0, 26 + VS * 1.42, "ALLOW", VS, C["ink"], 700, ".06em", "middle") +
              tick(VW / 2.0, VH - 26, 10.5))
    panel(sc, 272, -30, vd + 7 + VH, VW, VH, panel_svg(VW, VH, vinner, 8), o=13)

    route(sc, [(206, 46, cd + 3), (236, 8, 16), (284, -14, 5)], o=12.5,
          glow=.8, cube_at=(236, 8, 12))

    cap_place(sc, "CONTEXT", "DECIDES", o=20, drop=60)
    return sc


# ── 3. /platform/trust-engine — PEDESTAL ─────────────────────────────────
def trust_engine_pedestal():
    """A balance: signals in one pan, the request in the other, a lamp on the
    pivot. Weighing is the mechanism the page describes, so it is drawn as a
    mechanism rather than as a flowchart."""
    sc = Scene("trust-engine")
    trace(sc, [(-170, 234), (-56, 234), (-56, 160), (250, 160)], o=0,
          nodes=[(-170, 234), (250, 160)])

    hd = pad(sc, -36, -14, 224, 182, 0, o=6, c=14, h1=10, hb=3.4, h2=7)

    body(sc, rrect(64, 62, 28, 28, 5), hd, 52, o=8)          # pivot column
    body(sc, rrect(70, 68, 16, 16, 3), hd + 52, 12, o=8.2)   # knife edge

    ZB = hd + 64
    body(sc, rrect(-8, 69, 172, 14, 3), ZB, 9, o=9)          # the beam

    for px, n in ((2, 3), (154, 1)):
        body(sc, rrect(px - 2.6, 73.4, 5.2, 5.2, 1.3), hd + 18, ZB - hd - 18,
             o=9.1, sw=.9)
        body(sc, circ(px, 76, 26, 32), hd + 12, 5.5, o=9.3, sw=1.0)
        for w_ in range(n):
            body(sc, rrect(px - 15 + w_ * 11, 70 + w_ * 2.2, 10.5, 10.5, 2),
                 hd + 17.5, 10.5, o=9.4 + w_ * .05, sw=.9)

    body(sc, rrect(67, 70, 22, 12, 3), ZB + 9, 30, o=10)     # verdict lamp
    panel(sc, 67, 82, ZB + 39, 22, 30,
          '<rect x="0.8" y="0.8" width="20.4" height="28.4" rx="3.4" fill="%s" '
          'stroke="%s" stroke-width="1"/>' % (C["screen"], C["edge"]) +
          tick(11, 15, 8.4), o=10.2)
    glow_ring(sc, 78, 76, ZB + 46, 31, o=10.6, o_back=8.6)

    cap_place(sc, "WEIGHED", "PER REQUEST", o=20, drop=64)
    return sc


# ── 4. /zero-trust-features/always-on — PEDESTAL ─────────────────────────
def always_on_pedestal():
    """Lid half open, screen still on the mark, tunnel already lit. The half
    lean is what separates this laptop from the other four in the set."""
    sc = Scene("always-on")
    trace(sc, [(-170, 222), (-58, 222), (-58, 152), (250, 152)], o=0,
          nodes=[(-170, 222), (250, 152)])

    hd = pad(sc, -18, -8, 192, 152, 0, o=6, c=13, h1=10, hb=3.4, h2=7, leds=False)
    led_strip(sc, -18, 144, 192, 7 + 3.4 + 10 * .30, 7 + 3.4 + 10 * .68,
              n=6, lit=(0, 1, 2, 3, 4, 5), o=6.4)

    LW, LH = screen_canvas(112, lean=24.0, hgt=48.0)
    laptop(sc, 8, 30, hd, o=10, w=112, d=48, lean=24.0, hgt=48.0,
           screen_svg=('<g transform="translate(%.1f,%.1f)">%s</g>'
                       % (LW / 2.0 - 11, LH / 2.0 - 15, iz_mark(22, 22)) +
                       bar(LW / 2.0 - 22, LH / 2.0 + 12, 44, 4.2, C["edge_soft"], 2.1) +
                       bar(LW / 2.0 - 22, LH / 2.0 + 12, 26, 4.2, C["acc"], 2.1)))

    ad = pad(sc, 240, -104, 112, 98, 0, o=12, c=10, h1=7, hb=2.6, h2=5, leds=False)
    body(sc, rrect(256, -88, 80, 66, 7), ad, 7, o=12.2)
    AW, AH = 86, 86
    panel(sc, 254, -22, ad + 7 + AH, AW, AH, panel_svg(AW, AH,
          chrome_bar(AW, 14) + app_tiles(13, 26, 3, 2, 16.0, 6.0), 8), o=13.2)

    route(sc, [(152, 44, hd + 3), (200, -4, 20), (248, -46, ad + 3)],
          o=12.6, glow=.85, cube_at=(200, -4, 16))

    _sync_logo_colors()
    cap_place(sc, "UP AT", "BOOT", o=20, green=True, drop=62)
    return sc


# ── 5. /clientless-remote-access — PEDESTAL ──────────────────────────────
def clientless_pedestal():
    """A browser window standing on its own, and the agent that is not there.
    Chrome + URL pill, no watermark — that belongs to the secure browser."""
    sc = Scene("clientless")
    trace(sc, [(-190, 236), (-76, 236), (-76, 166), (270, 166)], o=0,
          nodes=[(-190, 236), (270, 166)])

    hd = pad(sc, -18, -12, 226, 190, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    # the agent that is not installed — on the SAME deck as the window, not
    # floating off in the corner: the pair is the point, and a ghost 200
    # units away reads as unrelated furniture at thumbnail size.
    ghost_laptop(sc, -16, 134, hd, o=10, w=72, d=36)
    xmark(sc, (20, 140, hd + 46), o=10.6, r=9.0)
    trace(sc, [(56, 152), (146, 122)], o=9.6, z=hd + 8)

    body(sc, rrect(58, 4, 148, 104, 10), hd, 7, o=7)

    BW, BH = 148, 126
    inner = (chrome_bar(BW, 17, tabw=0) +
             '<rect x="8" y="3.4" width="52" height="11.6" rx="3" fill="%s"/>' % C["screen"] +
             bar(8, 15.0, 52, 2.6, C["acc"], 1.3) +
             '<rect x="8" y="24" width="%.1f" height="14" rx="7" fill="%s" '
             'stroke="%s" stroke-width="1.1"/>' % (BW - 16, C["bg"], C["trace"]) +
             '<g transform="translate(13,26.5)">%s</g>' % padlock(0, 0, .72) +
             bar(28, 29.4, 74, 3.4, C["edge_soft"], 1.7) +
             app_tiles(12, 48, 3, 2, 22.0, 8.0) +
             lines_block(12, 106, BW - 24, 2, 7.4, 3.0))
    panel(sc, 58, 108, hd + 7 + BH, BW, BH, panel_svg(BW, BH, inner, 8), o=9)

    cap_place(sc, "NOTHING", "INSTALLED", o=20, green=True, drop=58)
    return sc


# ── 6. /secure-enterprise-browser — PEDESTAL ─────────────────────────────
def secure_browser_pedestal():
    """The same window, governed: every page tiled with the watermark, and a
    padlocked clipboard beside it. Note the clip id is renamed — index.html
    holds every scene at once and two identical clipPath ids would cross-wire
    this window's tiles into the endpoint-controls laptop's screen."""
    sc = Scene("secure-browser")
    trace(sc, [(-172, 230), (-60, 230), (-60, 158), (256, 158)], o=0,
          nodes=[(-172, 230), (256, 158)])

    # A LANDSCAPE page, and the clipboard on a second plinth. Clientless
    # draws a portrait window alone on one plinth; two windows of the same
    # proportion on the same silhouette would be one card twice.
    hd = pad(sc, -20, -12, 218, 152, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    body(sc, rrect(6, 10, 178, 88, 10), hd, 7, o=7)

    BW, BH = 176, 106
    wm = watermark_svg(BW, BH - 20).replace("wmclip", "wmclipsb")
    inner = (chrome_bar(BW, 17, tabw=52) +
             '<g transform="translate(0,20)">%s</g>' % wm)
    panel(sc, 6, 98, hd + 7 + BH, BW, BH, panel_svg(BW, BH, inner, 8), o=9)

    kd = pad(sc, 228, 44, 96, 88, 0, o=11, c=10, h1=7, hb=2.6, h2=5, leds=False)
    body(sc, rrect(248, 62, 52, 10, 2), kd, 80, o=11.4, sw=1.0)
    panel(sc, 248, 72, kd + 80, 52, 80, panel_svg(52, 80,
          bar(9, 9, 34, 4.0, C["edge_soft"], 2.0) +
          bar(9, 18, 24, 4.0, C["edge_soft"], 2.0) +
          '<g transform="translate(14,32)">%s</g>' % padlock(0, 0, 1.75), 5), o=11.6)

    _sync_logo_colors()
    cap_place(sc, "GOVERNED", "BROWSER", o=20, green=True, drop=60)
    return sc


# ── 7. /integrations — STACK ─────────────────────────────────────────────
def integrations_board():
    """Six real marks docked into a lattice, one live rail threading the row
    gap. The marks do the naming; nothing here is a labelled box."""
    sc = Scene("integrations")
    trace(sc, [(-190, 262), (-70, 262), (-70, 196), (330, 196)], o=0,
          nodes=[(-190, 262), (330, 196)])

    hd = pad(sc, -32, -22, 250, 198, 0, o=6, c=14, h1=10, hb=3.4, h2=7)

    for j in range(2):
        for i in range(3):
            cx, cy = i * 64, 10 + j * 68
            face(sc, rrect(cx, cy, 48, 44, 5), hd + .03, "none", o=6.4,
                 stroke=C["edge_soft"], sw=1.0, op=.55)
    trace(sc, [(-18, 32), (194, 32)], o=6.2, z=hd + .05)
    trace(sc, [(-18, 100), (194, 100)], o=6.2, z=hd + .05)
    for i in range(3):
        trace(sc, [(i * 64 + 24, -8), (i * 64 + 24, 142)], o=6.2, z=hd + .05)

    marks = ["active-directory", "aws", "azure", "github", "salesforce", "slack"]
    for k, tag in enumerate(marks):
        i, j = k % 3, k // 3
        cx, cy = i * 64 + 6, 10 + j * 68 + 5
        o = 8 + j * .6 + i * .15
        body(sc, rrect(cx, cy, 36, 34, 4), hd, 26, o=o, sw=1.0)
        panel(sc, cx, cy + 34, hd + 26, 36, 26,
              '<rect x="0.8" y="0.8" width="34.4" height="24.4" rx="3.4" fill="%s" '
              'stroke="%s" stroke-width="1"/>' % (C["screen"], C["edge"]) +
              '<g transform="translate(8,3.5)">%s</g>' % integration(tag, 20, 19),
              o=o + .1)

    route(sc, [(-14, 66, hd + 1.5), (88, 66, hd + 1.5), (190, 66, hd + 1.5)],
          o=7.4, deck_ok=True, cube_at=(88, 66, hd + 1), glow=.75)

    _sync_logo_colors()
    cap_place(sc, "PLUGS IN", "EVERYWHERE", o=20, green=True, drop=58)
    return sc


# ── 8. /secure-voip-access — FLOW ────────────────────────────────────────
def voip_rack_flow():
    """The RACK is the subject here (the solutions page draws the handset).
    One direct leg to the phone, and the internet path ghosted out."""
    sc = Scene("voip")
    trace(sc, [(-180, 244), (-70, 244), (-70, 176), (330, 176)], o=0,
          nodes=[(-180, 244), (330, 176)])

    ghost_stack(sc, 208, -186, 96, o=1, w=42, d=34)
    trace(sc, [(228, -152), (186, -66)], o=1.4, z=100)
    xmark(sc, (244, -156, 126), o=1.6, r=7.6)

    rd = pad(sc, -12, -22, 152, 136, 0, o=6, c=12, h1=10, hb=3.4, h2=7)
    RW, RD, RH = 98, 76, 132
    body(sc, rrect(12, 4, RW, RD, 5), rd, RH, o=8)
    rinner = ""
    for k in range(6):
        y = 8 + k * 19.5
        rinner += ('<rect x="7" y="%.1f" width="%.1f" height="16" rx="3" fill="%s" '
                   'stroke="%s" stroke-width="1"/>' % (y, RW - 14, C["screen"], C["trace"]))
        rinner += bar(13, y + 6, 40 - k * 3, 3.4, C["edge_soft"], 1.7)
        rinner += ('<circle cx="%.1f" cy="%.1f" r="2.4" fill="%s"/>'
                   % (RW - 15, y + 8, C["acc"] if k == 0 else C["led"]))
        rinner += ('<circle cx="%.1f" cy="%.1f" r="2.4" fill="%s"/>'
                   % (RW - 24, y + 8, C["led"]))
    panel(sc, 12, 80, rd + RH, RW, RH, panel_svg(RW, RH, rinner, 6), o=8.4)

    pdk = pad(sc, 212, 58, 106, 92, 0, o=11, c=10, h1=7, hb=2.6, h2=5, leds=False)
    body(sc, rrect(230, 74, 70, 58, 6), pdk, 8, o=11.3)
    panel(sc, 230, 132, pdk + 8 + 70, 70, 70, panel_svg(70, 70,
          clipped(4, 4, 62, 62, '<g transform="translate(11,9)">%s</g>'
                  % phosphor("Phone", 46, 46)) +
          bar(14, 60, 42, 3.4, C["edge_soft"], 1.7), 8), o=11.6)

    route(sc, [(70, 114, rd + 3), (150, 122, 16), (212, 104, 5)],
          o=11.4, glow=.85, cube_at=(150, 122, 12))

    cap_place(sc, "PBX", "OFF THE INTERNET", o=20, green=True, drop=64)
    return sc


# ── 9. /why-instasafe-zero-trust — SPLIT ─────────────────────────────────
def split_plane():
    """Two rails that never touch: a narrow control rail carrying one tower
    that lamps a verdict, and a wide data rail carrying the traffic. The gap
    between them is dashed, so the separation is the drawing."""
    sc = Scene("split-plane")
    trace(sc, [(-200, 250), (-90, 250), (-90, 186), (360, 186)], o=0,
          nodes=[(-200, 250), (360, 186)])

    ra = pad(sc, 0, -84, 300, 46, 0, o=5, c=9, h1=6, hb=2.4, h2=4, leds=False)
    rb = pad(sc, 0, 26, 320, 66, 0, o=6, c=11, h1=8, hb=3.0, h2=5)
    trace(sc, [(-18, -6), (338, -6)], o=4.6, z=12, nodes=[(-18, -6), (338, -6)])

    for k, bx in enumerate((16, 52, 214, 250)):
        body(sc, rrect(bx, -70, 20, 20, 3), ra, 15, o=6.6 + k * .05, sw=1.0)
    body(sc, rrect(128, -72, 42, 24, 4), ra, 48, o=7)
    panel(sc, 128, -48, ra + 48, 42, 32,
          '<rect x="0.8" y="0.8" width="40.4" height="30.4" rx="3.6" fill="%s" '
          'stroke="%s" stroke-width="1"/>' % (C["screen"], C["edge"]) +
          tick(21, 16, 9.4), o=7.4)
    glow_ring(sc, 149, -60, ra + 54, 31, o=7.8, o_back=6.6)

    laptop(sc, 18, 42, rb, o=9, w=80, d=38)
    body(sc, rrect(238, 42, 68, 42, 6), rb, 8, o=9.4)
    panel(sc, 238, 84, rb + 8 + 76, 68, 76, panel_svg(68, 76,
          chrome_bar(68, 13) + app_tiles(11, 24, 2, 2, 17.0, 7.0), 7), o=9.8)

    route(sc, [(106, 60, rb + 3), (172, 68, rb + 3), (232, 84, rb + 3)],
          o=9.2, deck_ok=True, cube_at=(172, 68, rb + 2), glow=.85)

    scene_text(sc, -34, -62, 40, ["CONTROL"], o=4.8, px=15.0, fill=C["ink"])
    scene_text(sc, -46, 66, 10, ["DATA"], o=4.9, px=15.0, fill=C["ink"])

    cap_place(sc, "SPLIT", "PLANE", o=20, drop=60)
    return sc


# ── 10. /why-instasafe/privacy-first — SPLIT ─────────────────────────────
def privacy_split():
    """The same separation, framed the other way up: one long data rail with
    a padlocked payload riding it, and the control tower set back on its own
    plinth with a standoff that stops short of the traffic."""
    sc = Scene("privacy")
    trace(sc, [(-210, 262), (-96, 262), (-96, 196), (360, 196)], o=0,
          nodes=[(-210, 262), (360, 196)])

    ca = pad(sc, 148, -156, 96, 82, 0, o=8, c=9, h1=6, hb=2.4, h2=4, leds=False)
    body(sc, rrect(172, -138, 48, 44, 5), ca, 66, o=8.4)
    panel(sc, 172, -94, ca + 66, 48, 34,
          '<rect x="0.8" y="0.8" width="46.4" height="32.4" rx="3.6" fill="%s" '
          'stroke="%s" stroke-width="1"/>' % (C["screen"], C["edge"]) +
          tick(24, 17, 9.6), o=8.8)
    glow_ring(sc, 196, -116, ca + 72, 33, o=9.1, o_back=7.9)
    trace(sc, [(196, -74), (196, 6)], o=5.0, z=22, nodes=[(196, 6)])

    rb = pad(sc, 0, 40, 334, 72, 0, o=6, c=11, h1=8, hb=3.0, h2=5)
    laptop(sc, 16, 58, rb, o=10, w=82, d=38)
    body(sc, rrect(244, 58, 74, 46, 6), rb, 8, o=10.4)
    panel(sc, 244, 104, rb + 8 + 78, 74, 78, panel_svg(74, 78,
          chrome_bar(74, 13) + app_tiles(12, 24, 2, 2, 19.0, 8.0), 7), o=10.8)

    route(sc, [(106, 78, rb + 3), (168, 82, rb + 3), (238, 96, rb + 3)],
          o=10.2, deck_ok=True, glow=.85)
    body(sc, rrect(150, 66, 38, 30, 4), rb + 2, 42, o=10.32, sw=1.0)
    panel(sc, 150, 96, rb + 44, 38, 42, panel_svg(38, 42,
          '<g transform="translate(9.5,12)">%s</g>' % padlock(0, 0, 1.4), 5), o=10.36)

    cap_place(sc, "WE DECIDE", "YOU CARRY", o=20, drop=62)
    return sc


# ── 11. /instasafe-zero-trust-pricing — LEDGER ───────────────────────────
def pricing_ledger():
    """One line lit, four point-product lines struck. No figures anywhere:
    a share card is not the place to quote a price, and a drawn number reads
    as a claim whether or not it is one."""
    sc = Scene("pricing")
    trace(sc, [(-166, 224), (-52, 224), (-52, 156), (240, 156)], o=0,
          nodes=[(-166, 224), (240, 156)])

    hd = pad(sc, -16, 0, 200, 136, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    sheet(sc, 46, 12, 142, 6, hd, 130, o=7)
    sheet(sc, 30, 22, 148, 6, hd, 122, o=7.4)

    W, T, H = 158, 9, 138
    inner = (bar(14, 12, 62, 8, C["ink"], 3) +
             bar(14, 26, 40, 5, C["edge_soft"], 2.5) +
             bar(13, 36, W - 26, 1.4, C["trace"], .7))
    for k in range(5):
        y = 44 + k * 17
        if k == 0:
            inner += ('<rect x="12" y="%.1f" width="%.1f" height="14" rx="3.4" '
                      'fill="%s" stroke="%s" stroke-width="1"/>'
                      % (y, W - 24, C["bg"], C["trace"]))
            inner += bar(12, y, 3.4, 14, C["acc"], 1.7)
            inner += bar(24, y + 4.6, 76, 5.2, C["ink"], 2.6)
            inner += tick(W - 26, y + 7, 7.4)
        else:
            inner += bar(24, y + 4.6, 70 - k * 7, 5.2, C["edge_soft"], 2.6)
            inner += bar(19, y + 6.6, 104, 1.9, C["mid"], .95)
    slab(sc, -4, 38, W, T, hd, H, inner, o=9, inset=5)

    cap_place(sc, "ONE LINE", "NOT FIVE", o=20, drop=60)
    return sc


# ── 12. /security — PEDESTAL (vault) ─────────────────────────────────────
def trust_center_pedestal():
    """A vault door with a hub, three certificate sheets leaning at its foot.
    The disc is the noun; the sheets are what the page actually hands over."""
    sc = Scene("trust-center")
    trace(sc, [(-176, 238), (-62, 238), (-62, 168), (252, 168)], o=0,
          nodes=[(-176, 238), (252, 168)])

    hd = pad(sc, -22, -16, 212, 174, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    DW, DT, DH = 132, 16, 132
    body(sc, rrect(6, 8, DW, DT, 5), hd, DH, o=8)
    cxy = DW / 2.0
    dinner = ('<circle cx="%.1f" cy="%.1f" r="55" fill="%s" stroke="%s" '
              'stroke-width="2.2"/>' % (cxy, cxy, C["top"], C["edge"]) +
              '<circle cx="%.1f" cy="%.1f" r="45" fill="none" stroke="%s" '
              'stroke-width="1.3"/>' % (cxy, cxy, C["edge_soft"]) +
              '<circle cx="%.1f" cy="%.1f" r="31" fill="none" stroke="%s" '
              'stroke-width="1.3"/>' % (cxy, cxy, C["edge_soft"]))
    for t in range(8):
        a = math.radians(t * 45.0)
        dinner += ('<circle cx="%.1f" cy="%.1f" r="3.1" fill="%s"/>'
                   % (cxy + 50 * math.cos(a), cxy + 50 * math.sin(a), C["edge_soft"]))
    for t in range(4):
        a = math.radians(t * 90.0 + 45.0)
        dinner += ('<path d="M%.1f %.1f L%.1f %.1f" stroke="%s" stroke-width="3.4" '
                   'stroke-linecap="round"/>'
                   % (cxy + 12 * math.cos(a), cxy + 12 * math.sin(a),
                      cxy + 31 * math.cos(a), cxy + 31 * math.sin(a), C["ink"]))
    dinner += ('<circle cx="%.1f" cy="%.1f" r="13" fill="%s" stroke="%s" '
               'stroke-width="1.6"/>' % (cxy, cxy, C["right"], C["edge"]))
    dinner += '<circle cx="%.1f" cy="%.1f" r="6" fill="%s"/>' % (cxy, cxy, C["acc"])
    panel(sc, 6, 24, hd + DH, DW, DH, panel_svg(DW, DH, dinner, 10), o=8.4)

    certs = [(6, 98, 42, 76), (56, 108, 42, 92), (106, 98, 42, 68)]
    for i, (cx, cy, cw, ch) in enumerate(certs):
        body(sc, rrect(cx, cy, cw, 7, 2), hd, ch, o=10 + i * .3, sw=1.0)
        cinner = ('<circle cx="%.1f" cy="18" r="9.5" fill="none" stroke="%s" '
                  'stroke-width="1.6"/>' % (cw / 2.0, C["ink"]) +
                  '<circle cx="%.1f" cy="18" r="4.6" fill="%s"/>' % (cw / 2.0, C["ink"]) +
                  lines_block(9, 36, cw - 18, 4, 8.0, 3.0))
        panel(sc, cx, cy + 7, hd + ch, cw, ch, panel_svg(cw, ch, cinner, 5),
              o=10 + i * .3 + .1)

    cap_place(sc, "CONTROLS", "DOCUMENTED", o=20, green=True, drop=60)
    return sc


# ── 13. /what-is-zero-trust — GATE ───────────────────────────────────────
def zero_trust_gate():
    """A doorway with three check lamps standing before the threshold, and
    the connection only starting on the far side of it. The definition of the
    model, drawn as one object."""
    sc = Scene("what-is-zt")
    trace(sc, [(-190, 250), (-76, 250), (-76, 180), (300, 180)], o=0,
          nodes=[(-190, 250), (300, 180)])

    hd = pad(sc, 0, -76, 198, 248, 0, o=6, c=14, h1=10, hb=3.4, h2=7)

    face(sc, rrect(56, 56, 76, 22, 3), hd + .04, C["acc_soft"], o=6.5,
         stroke=C["acc"], sw=1.4, op=.9)
    body(sc, rrect(36, 56, 20, 22, 3), hd, 112, o=8)
    body(sc, rrect(132, 56, 20, 22, 3), hd, 112, o=8.1)
    body(sc, rrect(36, 56, 116, 22, 3), hd + 112, 22, o=8.4)

    lamps = [(20, 124, "Fingerprint"), (72, 124, "Laptop"), (124, 124, "Clock")]
    for i, (lx, ly, icon) in enumerate(lamps):
        body(sc, rrect(lx, ly, 22, 18, 3), hd, 46, o=9 + i * .2, sw=1.0)
        panel(sc, lx - 5, ly + 18, hd + 46, 32, 34, glyph_plate(32, 34, icon, 20),
              o=9.1 + i * .2)
        body(sc, circ(lx + 11, ly + 9, 13, 26), hd + 46, 7, o=9.15 + i * .2, sw=1.0)

    ad = pad(sc, 224, -196, 106, 92, 0, o=12, c=10, h1=7, hb=2.6, h2=5, leds=False)
    body(sc, rrect(240, -180, 74, 60, 7), ad, 7, o=12.2)
    panel(sc, 240, -120, ad + 7 + 80, 74, 80, panel_svg(74, 80,
          chrome_bar(74, 13) + app_tiles(12, 24, 2, 2, 19.0, 8.0), 7), o=12.6)

    route(sc, [(94, 54, hd + 2), (126, -36, hd + 2), (190, -134, 14),
               (224, -150, 5)], o=11, deck_ok=True, glow=.8)

    cap_place(sc, "VERIFY", "THEN CONNECT", o=20, green=True, drop=62)
    return sc


# ═════════════════════════════════════════════════════════════ page table
PAGES = [
    dict(slug="/platform/iam", eyebrow="Platform", h1="Identity & Access",
         comp="HUB", fn=iam_hub, trim="",
         alt="Three directory sources on small plinths feed orange routes into "
             "one identity record card on a central platform."),
    dict(slug="/platform/contextual-access", eyebrow="Platform",
         h1="Contextual Access", comp="FLOW", fn=contextual_flow, trim="",
         alt="Three dials for time, place and device sit on a console whose "
             "single orange route runs to a verdict panel reading ALLOW."),
    dict(slug="/platform/trust-engine", eyebrow="Platform", h1="The Trust Engine",
         comp="PEDESTAL", fn=trust_engine_pedestal, trim="",
         alt="A balance on a plinth weighs three signal blocks in one pan "
             "against a single request block in the other, with a lit verdict "
             "lamp on the pivot."),
    dict(slug="/zero-trust-features/always-on", eyebrow="Platform", h1="Always-On",
         comp="PEDESTAL", fn=always_on_pedestal, trim="",
         alt="A laptop with its lid half open still showing the boot mark, "
             "while an orange tunnel already runs from it to an application "
             "console."),
    dict(slug="/clientless-remote-access", eyebrow="Platform",
         h1="Clientless Access", comp="PEDESTAL", fn=clientless_pedestal, trim="",
         alt="A browser window stands alone on a plinth while a greyed, "
             "crossed-out agent laptop floats away above it."),
    dict(slug="/secure-enterprise-browser", eyebrow="Platform", h1="Secure Browser",
         comp="PEDESTAL", fn=secure_browser_pedestal, trim="",
         alt="A browser window whose page is tiled with a repeating watermark, "
             "with a padlocked clipboard standing beside it."),
    dict(slug="/integrations", eyebrow="Platform", h1="Integrations",
         comp="STACK", fn=integrations_board, trim="",
         alt="Six product marks stand docked in the cells of a lattice board, "
             "with one orange rail running through the row between them."),
    dict(slug="/secure-voip-access", eyebrow="Platform", h1="Secure VoIP Access",
         comp="FLOW", fn=voip_rack_flow, trim="",
         alt="A PBX rack of six units connects by one direct orange route to a "
             "handset on its own plinth, with the internet path ghosted and "
             "crossed out above."),
    dict(slug="/why-instasafe-zero-trust", eyebrow="Company", h1="Why InstaSafe",
         comp="SPLIT", fn=split_plane, trim="",
         alt="Two rails that never meet: a narrow control rail carrying one "
             "tower that lamps a verdict, and a wide data rail carrying the "
             "route from laptop to application."),
    dict(slug="/why-instasafe/privacy-first", eyebrow="Company", h1="Privacy First",
         comp="SPLIT", fn=privacy_split, trim="",
         alt="A padlocked payload rides the wide data rail from device to "
             "application while a control tower set back on its own plinth "
             "only lamps a verdict."),
    dict(slug="/instasafe-zero-trust-pricing", eyebrow="Company", h1="Pricing",
         comp="LEDGER", fn=pricing_ledger, trim="",
         alt="A ledger sheet on a plinth with one line lit and ticked and four "
             "point-product lines struck through."),
    dict(slug="/security", eyebrow="Company", h1="Trust Center",
         comp="PEDESTAL", fn=trust_center_pedestal, trim="",
         alt="A vault door with a spoked hub stands on a plinth with three "
             "sealed certificate sheets leaning at its foot."),
    dict(slug="/what-is-zero-trust", eyebrow="Resources", h1="What is Zero Trust",
         comp="GATE", fn=zero_trust_gate, trim="",
         alt="A doorway with a lit threshold, three check lamps for identity, "
             "device and context standing before it, and the connection "
             "starting only on the far side."),
]
