#!/usr/bin/env python3
"""
scenes_solutions.py — Lane S: the fourteen /solutions/* scenes.

Extends gen_og_kit.py, which extends gen_scene_kit.py. Nothing here edits a
kit primitive; the five new composition families (SPLIT, RING, STACK, GATE,
LEDGER) are compositions built out of the existing vocabulary:

  SPLIT   two halves with a dashed line straight down the screen between
          them  (vpn-alternative, byod, mergers-acquisitions)
  RING    one small subject inside a countdown glow_ring  (third-party)
  STACK   tiers or slabs docking onto one base  (cloud, hybrid-work)
  GATE    a barrier the route has to pass  (privileged, legacy-apps)
  LEDGER  a sheet of ruled rows with a stamp  (compliance)

plus the kit's own HUB / FLOW / PEDESTAL.

Two local helpers do the arithmetic the rest of the file leans on:
`at_screen` inverts iso() so a plate can be placed by where it LANDS rather
than by scene coordinates, and `cap_fit` uses it to drop the caption plate
exactly as far below (or below-left of) the drawing as the 1.250 canvas
wants — the cap_side idea, for scenes whose subject is not a single tall
pedestal.
"""
import math
import sys

from gen_scene_kit import *        # noqa: F401,F403  (the kit IS the vocabulary)
from gen_og_kit import *           # noqa: F401,F403
import gen_og_kit as _K


# ═══════════════════════════════════════════════════════════ local helpers
def _join_logo_registries():
    """Make the two copies of the kit share ONE third-party-colour registry.

    `python gen_og_kit.py` loads that file as `__main__`; the extension
    modules it then imports load it a SECOND time, under its own name. Two
    module objects, two LOGO_COLORS sets — a lane's integration() writes to
    the one the lane imported, verify() reads the one in `__main__`, and so
    every brand-accurate colour any lane's mark brings in is reported
    off-palette. Google Cloud's mark carries #EA4335, so it also trips the
    no-reds check and the build exits non-zero.

    Aliasing the two names to one set (contents merged first) fixes the
    accounting for every lane, at import time, before a single scene is
    drawn. Nothing is laundered: only logo() ever adds to this set, so a
    hand-written off-palette colour is still caught exactly as before.

    The real fix belongs in gen_og_kit — reported, not patched there, since
    that file is shared with two other in-flight lanes.
    """
    m = sys.modules.get("__main__")
    s = getattr(m, "LOGO_COLORS", None)
    if isinstance(s, set) and s is not _K.LOGO_COLORS:
        _K.LOGO_COLORS.update(s)
        m.LOGO_COLORS = _K.LOGO_COLORS


_join_logo_registries()



def at_screen(px, py, z=0.0):
    """The scene (x, y) whose projection at height z lands on (px, py).

    iso() is invertible: x - y = px / cos30 and x + y = 2 (py + z). Placing
    a caption plate or a split line by its FINISHED position, instead of by
    a pair of scene coordinates guessed until it looked right, is the
    difference between "the dashes run down the middle" being a statement
    and being a hope.
    """
    s = px / COS30
    t = 2.0 * (py + z)
    return ((t + s) / 2.0, (t - s) / 2.0)


def vline(px, sy0, sy1, z=0.0):
    """Two ground points whose dashed trace projects as a VERTICAL screen
       line at screen-x `px` — the SPLIT family's divider."""
    return [at_screen(px, sy0, z), at_screen(px, sy1, z)]


def cap_fit(sc, l1, l2, o=20, green=False, glyph="", target=1.25, z=26.0,
            gap=34.0, dx=0.0, max_gap=250.0):
    """Caption plate placed to land the finished content box on `target`.

    Same argument as cap_side, one family wider. fit_vb pads and then grows
    the short axis, so the fill fraction is a function of the CONTENT box's
    aspect alone: 1.00 and 1.68 are the two aspects that render at the 55%
    floor, and 1.25 sits in the middle of the band at 67%. The caption is
    the last thing every scene draws and it is free to sit anywhere below
    the drawing, so it is the natural place to spend that adjustment:
    straight down (adding height) when the scene is already wide, down and
    out to the left (adding width) when it is not.
    """
    w, h, _s = cap_dims(l1, l2, green)
    x0, x1, y0, y1 = sc.bx
    W, H = x1 - x0, y1 - y0
    capW, capH = w * COS30, w * SIN30 + h
    need = W / target - H - capH
    if need >= gap:
        py = y1 + min(need, max_gap)
        px = (x0 + x1) / 2.0 - capW / 2.0 + dx
    else:
        py = y1 + gap
        want = target * ((py + capH) - y0)
        px = x0 - max(0.0, want - max(W, capW))
    X, Y = at_screen(px, py, z)
    cap_panel(sc, X, Y, z, l1, l2, o=o, w=w, h=h, green=green, glyph=glyph)


def cyl(sc, cx, cy, r, z, h, o=0, n=26, band=None):
    """A cylinder: a many-sided body on a circular footprint. The kit's
       prism() already picks a left/right fill per facet from the face
       normal, so a 26-gon shades like a turned solid."""
    body(sc, circ(cx, cy, r, n), z, h, o=o, sw=1.0)
    if band is not None:
        bandprism(sc, circ(cx, cy, r - 0.8, n), z + band, h * 0.16, o=o + .05)


def win_bar(w, barh, dots=3, fill=None):
    """A window/console title bar: one rounded band, squared off at the
       bottom, with the three chrome dots."""
    f = fill or C["screen_dark"]
    return (bar(0, 0, w, barh, f, min(7.0, barh / 2)) +
            bar(0, barh * 0.55, w, barh * 0.45, f, 0) +
            "".join('<circle cx="%.1f" cy="%.1f" r="2.1" fill="#8E8A84"/>'
                    % (10 + i * 9, barh * 0.5) for i in range(dots)))


def tile_face(w, h, hot=False):
    """One app tile's face — a rounded plate with a glyph block, orange when
       it is the tile the scene is about."""
    col = C["acc"] if hot else C["edge_soft"]
    return ('<rect x="1" y="1" width="%.1f" height="%.1f" rx="4" fill="%s" stroke="%s" '
            'stroke-width="%.1f"/>' % (w - 2, h - 2, C["screen"],
                                       C["acc"] if hot else C["edge"], 1.6 if hot else 1.1) +
            bar(7, h * 0.22, w - 14, h * 0.20, col, 2.2) +
            bar(7, h * 0.52, w - 14, 3.0, C["edge_soft"], 1.5, .7) +
            bar(7, h * 0.68, (w - 14) * .62, 3.0, C["edge_soft"], 1.5, .7))


# ═════════════════════════════════════════════════════════════════ scenes
# ── 1. /solutions/vpn-alternative — SPLIT ────────────────────────────────
def vpn_split():
    """The network estate on one side of the dashes, one application on the
       other, and a single route that never touches the first."""
    sc = Scene("vpn-alt")
    trace(sc, [(-130, 250), (-30, 250), (-30, 186), (250, 186)], o=0,
          nodes=[(-130, 250), (250, 186)])

    # left half — the flat network, ghosted and crossed
    ghost_stack(sc, -78, 118, 8, o=1, w=80, d=64, tiers=3)
    xmark(sc, (-38, 128, 62), o=1.8, r=9.4)
    trace(sc, [(-78, 182), (-6, 150)], o=1.4, z=16)

    # the split itself
    trace(sc, vline(8.0, -70, 210), o=2, z=0.0)

    # right half — one application console, lit
    ad = pad(sc, 120, -70, 156, 136, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    body(sc, rrect(146, -46, 104, 90, 9), ad, 6, o=6.6)
    CW, CH = 108, 116
    inner = (win_bar(CW, 15) +
             "".join('<rect x="%.1f" y="%.1f" width="20" height="20" rx="4.4" fill="none" '
                     'stroke="%s" stroke-width="1.8"/>'
                     % (14 + (i % 3) * 27, 28 + (i // 3) * 27,
                        C["acc"] if i == 4 else C["ink"]) for i in range(6)) +
             '<rect x="10" y="86" width="88" height="22" rx="5" fill="#EBF7EF" stroke="%s" '
             'stroke-width="1.1"/>' % C["trace"] + tick(84, 97, 9.0))
    panel(sc, 148, 44, ad + 6 + CH, CW, CH, panel_svg(CW, CH, inner), o=7)

    route(sc, [(-14, 148, 22), (58, 62, 26), (120, 4, ad + 3)], o=5.4, glow=.8)
    cap_fit(sc, "NO NETWORK", "ONE APP", o=20)
    return sc


# ── 2. /solutions/secure-remote-access — HUB ─────────────────────────────
def remote_hub():
    """Three places, one doorway: a real three-piece door frame on the hub
       plinth with the opening lit, and a route in from each location."""
    sc = Scene("remote")
    trace(sc, [(-150, -60), (300, -60), (300, 300), (-150, 300), (-150, -60)], o=0,
          nodes=[(-150, -60), (300, -60), (300, 300), (-150, 300)])

    hd = pad(sc, 40, 40, 152, 132, 0, o=10, c=13, h1=10, hb=3.4, h2=7)
    # the opening, then the two jambs and the lintel in front of it
    panel(sc, 78, 86, hd + 96, 76, 96, (
        '<rect x="2" y="2" width="72" height="92" rx="5" fill="%s" stroke="%s" '
        'stroke-width="2.2"/>' % (C["acc_soft"], C["acc"]) +
        bar(10, 78, 56, 5.0, C["acc"], 2.5)), o=10.6)
    body(sc, rrect(64, 82, 16, 48, 2), hd, 100, o=11)
    body(sc, rrect(152, 82, 16, 48, 2), hd, 100, o=11)
    body(sc, rrect(64, 82, 104, 48, 2), hd + 100, 16, o=11.4)

    sats = [(-88, 96, "House"), (66, -96, "Buildings"), (238, 58, "Bed")]
    for i, (sx, sy, gl) in enumerate(sats):
        sd = pad(sc, sx, sy, 78, 66, 0, o=4 + i * .5, c=8, h1=5.5, hb=2.2, h2=3.5)
        cx, cy = sx + 39, sy + 33
        body(sc, rrect(cx - 17, cy - 15, 34, 30, 4), sd, 30, o=4 + i * .5 + .6)
        panel(sc, cx - 17, cy + 15, sd + 30, 34, 30,
              '<g transform="translate(2,0)">%s</g>' % phosphor(gl, 30, 30), o=4 + i * .5 + .7)
        hx, hy = rect_exit((40, 40, 192, 172), 116, 106, cx, cy)
        ex, ey = min(((sx, sy), (sx + 78, sy), (sx, sy + 66), (sx + 78, sy + 66)),
                     key=lambda q: (q[0] - hx) ** 2 + (q[1] - hy) ** 2)
        route(sc, [(ex, ey, sd + 2), ((ex + hx) / 2, (ey + hy) / 2, 12), (hx, hy, 6)],
              o=8 + i * .1, dot_end=False, glow=.7)

    cap_fit(sc, "ONE DOOR", "ANYWHERE", o=20, green=True)
    return sc


# ── 3. /solutions/third-party-access — RING ──────────────────────────────
def pass_ring():
    """A vendor's pass standing on a plinth inside a countdown ring, and the
       dashed line out to the faded node where the ring runs out."""
    sc = Scene("third-party")
    trace(sc, [(-160, 240), (-50, 240), (-50, 176), (210, 176)], o=0,
          nodes=[(-160, 240), (210, 176)])

    hd = pad(sc, 0, 0, 156, 132, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    PW, PH = 92, 74
    card = ('<rect x="8" y="9" width="26" height="30" rx="4" fill="none" stroke="%s" '
            'stroke-width="1.6"/>' % C["edge_soft"] +
            '<circle cx="21" cy="20" r="6.2" fill="%s" opacity=".55"/>' % C["edge_soft"] +
            '<path d="M12 36 q9 -11 18 0" fill="%s" opacity=".55"/>' % C["edge_soft"] +
            bar(42, 12, 40, 6.0, C["ink"], 3) + bar(42, 24, 30, 5.0, C["edge_soft"], 2.5) +
            bar(42, 34, 36, 5.0, C["acc"], 2.5) +
            bar(8, 48, PW - 26, 3.0, C["trace"], 1.5))
    slab(sc, 32, 44, PW, 9, hd, PH, card, o=9, inset=6)

    glow_ring(sc, 78, 66, hd + 3, 74, o=13, o_back=5.4)
    trace(sc, [(196, 22), (272, -14)], o=3, z=hd + 3, nodes=[(272, -14)])
    xmark(sc, (300, -28, hd + 3), o=3.4, r=8.0)

    cap_fit(sc, "PASS", "EXPIRES", o=20, green=True)
    return sc


# ── 4. /solutions/byod — SPLIT ───────────────────────────────────────────
def byod_split():
    """One phone, one policy line straight through it: the half that is
       theirs stays grey, the half that is the company's is lit."""
    sc = Scene("byod")
    trace(sc, [(-150, 230), (-40, 230), (-40, 168), (220, 168)], o=0,
          nodes=[(-150, 230), (220, 168)])

    hd = pad(sc, 0, 0, 148, 128, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    # The line is solved to pass through the CENTRE OF THE PHONE'S FACE, not
    # through the middle of the plinth: the phone's face is what the split
    # is about, and at 360px "the dashes run beside the phone" and "the
    # dashes run through it" are two different pictures.
    SPX = (46 + 28 - 62) * COS30
    face(sc, [(SPX / COS30, 0), (148, 0), (148, 128), (SPX / COS30 + 128, 128)],
         hd + .04, C["acc"], o=6.6, op=.13)
    trace(sc, vline(SPX, -46, 200), o=6.7, z=hd + .06)

    PW, PH = 56, 120
    body(sc, rrect(46, 46, PW, 16, 4), hd, PH, o=9)
    face_svg = ('<rect x="1.4" y="1.4" width="%.1f" height="%.1f" rx="7" fill="%s" '
                'stroke="%s" stroke-width="1.4"/>' % (PW - 2.8, PH - 2.8, C["screen"], C["edge"]) +
                bar(11, 9, PW - 22, 3.4, C["edge_soft"], 1.7, .8))
    for r_ in range(3):
        face_svg += ('<rect x="8" y="%.1f" width="17" height="17" rx="4" fill="%s" '
                     'opacity=".55"/>' % (22 + r_ * 24, C["edge_soft"]))
        face_svg += ('<rect x="31" y="%.1f" width="17" height="17" rx="4" fill="none" '
                     'stroke="%s" stroke-width="2.0"/>' % (22 + r_ * 24, C["acc"]))
    face_svg += tick(39, 104, 9.0)
    panel(sc, 46, 62, hd + PH, PW, PH, face_svg, o=9.4)

    cap_fit(sc, "THEIR DEVICE", "YOUR RULES", o=20)
    return sc


# ── 5. /solutions/secure-cloud-access — STACK ────────────────────────────
def cloud_stack():
    """Three clouds hovering in a staircase over one stratum: the plinth's
       lit edge is the single login they all sit on."""
    sc = Scene("cloud")
    trace(sc, [(-140, 210), (-40, 210), (-40, 148), (250, 148)], o=0,
          nodes=[(-140, 210), (250, 148)])

    hd = pad(sc, 0, 0, 224, 152, 0, o=6, c=14, h1=13, hb=3.6, h2=8, leds=False)
    led_strip(sc, 0, 152, 224, 8 + 3.6 + 13 * .28, 8 + 3.6 + 13 * .68,
              n=9, lit=(3, 4, 5), o=6.6)

    decks = [(18, 82, hd + 22, "aws"), (58, 44, hd + 56, "azure"),
             (98, 6, hd + 90, "google-cloud")]
    for i, (sx, sy, z, mark) in enumerate(decks):
        body(sc, rrect(sx, sy, 92, 68, 7), z, 28, o=9 + i * .4)
        panel(sc, sx, sy + 68, z + 28, 92, 28, (
            '<rect x="0.8" y="0.8" width="90.4" height="26.4" rx="4" fill="%s" stroke="%s" '
            'stroke-width="1.1"/>' % (C["screen"], C["edge"]) +
            '<g transform="translate(31,2)">%s</g>' % integration(mark, 30, 24)),
            o=9 + i * .4 + .2)

    cap_fit(sc, "ONE LOGIN", "EVERY CLOUD", o=20, green=True)
    return sc


# ── 6. /solutions/devops-security — FLOW ─────────────────────────────────
def devops_flow():
    """Six build stages in a row, wrapped in one orange envelope, and the
       only console anyone actually looks at standing at the end of it."""
    sc = Scene("devops")
    trace(sc, [(-120, 210), (-20, 210), (-20, 150), (250, 150)], o=0,
          nodes=[(-120, 210), (250, 150)])

    ld = pad(sc, 0, 26, 252, 80, 0, o=6, c=10, h1=8, hb=2.8, h2=5)
    for i in range(6):
        cx = 26 + i * 40
        body(sc, rrect(cx - 15, 51, 30, 30, 3.4), ld, 28, o=7 + i * .1, sw=1.0)
    route(sc, [(6, 34, ld + 2), (246, 34, ld + 2), (246, 98, ld + 2),
               (6, 98, ld + 2), (6, 34, ld + 2)],
          o=13, dot_start=False, dot_end=False, glow=.45, sw=2.2, deck_ok=True)

    td = pad(sc, 316, -46, 128, 116, 0, o=9, c=12, h1=10, hb=3.4, h2=7)
    body(sc, rrect(336, -24, 90, 76, 8), td, 6, o=9.5)
    TW, TH = 92, 98
    TS = cardpx(15.0)
    term = ('<rect x="0" y="0" width="%d" height="%d" rx="7" fill="%s"/>' % (TW, TH, C["screen_dark"]) +
            "".join(bar(12, 16 + r_ * 11, (52 - r_ * 12), 3.4, C["led"], 1.7, .55)
                    for r_ in range(3)) +
            mono(12, 68, "BUILD", TS, C["screen"], 700, ".10em") +
            tick(TW - 18, TH - 18, 9.0))
    panel(sc, 338, 52, td + 6 + TH, TW, TH, term, o=10)
    # lands on the plinth's front-left BASE corner, not across its console
    # face — the route audit is what says which of the two you drew.
    route(sc, [(252, 66, ld + 2), (284, 68, 12), (316, 70, 6)], o=11, glow=.7)

    cap_fit(sc, "TOOLCHAIN", "INVISIBLE", o=20)
    return sc


# ── 7. /solutions/secure-voip — PEDESTAL ─────────────────────────────────
def voip_pedestal():
    """A handset on a plinth with its two meters flat beneath it, and the
       call running straight past on the ground — no detour, no hairpin."""
    sc = Scene("voip")
    MS = cardpx(15.0)
    MW = int(math.ceil(max(mono_width("DELAY", MS, ".10em"),
                           mono_width("JITTER", MS, ".10em")) + 2 * TEXT_PAD + 18.0))
    PADW = MW * 2 + 44

    trace(sc, [(-150, 250), (-40, 250), (-40, 188), (PADW + 60, 188)], o=0,
          nodes=[(-150, 250), (PADW + 60, 188)])

    hd = pad(sc, 0, 0, PADW, 156, 0, o=8, c=13, h1=11, hb=3.4, h2=7)
    cx = PADW / 2.0
    body(sc, rrect(cx - 34, 44, 68, 26, 5), hd, 10, o=10)
    HW, HH = 116, 84
    hand = ('<path d="M18 66 C18 16 98 16 98 66" fill="none" stroke="%s" stroke-width="11" '
            'stroke-linecap="round"/>' % C["edge"] +
            '<rect x="4" y="56" width="34" height="24" rx="7" fill="%s" stroke="%s" '
            'stroke-width="2.4"/>' % (C["top"], C["edge"]) +
            '<rect x="78" y="56" width="34" height="24" rx="7" fill="%s" stroke="%s" '
            'stroke-width="2.4"/>' % (C["top"], C["edge"]) +
            '<path d="M40 30 h36" stroke="%s" stroke-width="3.2" stroke-linecap="round" '
            'opacity=".5"/>' % C["edge_soft"])
    plane3(sc, (cx - HW / 2.0, 52, hd + 10 + HH), (1, 0, 0), (0, 0, -1), hand, o=11)
    sc.mark([iso(cx - HW / 2.0, 52, hd + 10 + HH), iso(cx + HW / 2.0, 52, hd + 10)])

    MH = int(math.ceil(MS * 1.5 + 40))
    for i, (word, green) in enumerate((("DELAY", True), ("JITTER", False))):
        mx = 14 + i * (MW + 16)
        inner = (mono(TEXT_PAD + 6, MS * 1.3, word, MS, C["ink"], 700, ".10em") +
                 bar(TEXT_PAD + 5, MS * 1.85, MW - 2 * TEXT_PAD - 10, 1.4, C["trace"], .7) +
                 '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="4" fill="%s" '
                 'stroke="%s" stroke-width="1"/>'
                 % (TEXT_PAD + 5, MS * 2.2, MW - 2 * TEXT_PAD - 10, MH - MS * 2.2 - 10,
                    C["bg"], C["trace"]) +
                 bar(TEXT_PAD + 10, MH - 20, MW - 2 * TEXT_PAD - 20, 2.6, C["acc"], 1.3))
        if green:
            inner += tick(MW - 16, MH - 16, 8.4)
        panel(sc, mx, 156, hd + MH, MW, MH, panel_svg(MW, MH, inner, 7), o=12 + i * .2)

    route(sc, [(-46, 268, 8), (PADW * .55, 208, 16), (PADW + 96, 130, 8)], o=5, glow=.8)
    cap_fit(sc, "VOICE", "DIRECT", o=20)
    return sc


# ── 8. /solutions/hybrid-work — STACK ────────────────────────────────────
def hybrid_stack():
    """One four-tier stack and three places docking onto it flat — the same
       door on the day you are at a desk and the day you are not."""
    sc = Scene("hybrid")
    trace(sc, [(-170, -40), (280, -40), (280, 280), (-170, 280), (-170, -40)], o=0,
          nodes=[(-170, -40), (280, -40), (280, 280), (-170, 280)])

    hd = pad(sc, 0, 0, 204, 174, 0, o=6, c=14, h1=10, hb=3.4, h2=7)
    tiers = [(22, 22, 160, 130, 10), (40, 40, 124, 94, 9),
             (58, 58, 88, 58, 8), (76, 76, 52, 22, 6)]
    for i, (tx, ty, tw, td_, tc) in enumerate(tiers):
        body(sc, rrect(tx, ty, tw, td_, tc), hd + i * 19, 19, o=8 + i * .3)
    face(sc, rrect(84, 84, 36, 6, 3), hd + 76 + .04, C["acc"], o=9.6)

    cw, ch, cfs = chip_dims("OFFICE")
    chips = [(-96 - cw, 34, "HOME", False), (-40, 236, "DESK", False),
             (250, 96, "OFFICE", True)]
    for i, (bx, by, word, hot) in enumerate(chips):
        body(sc, rrect(bx, by, cw, 48, 3), 0, 9, o=4 + i * .2, sw=1.0)
        panel(sc, bx, by + 48, 9 + ch, cw, ch, chip_svg(cw, ch, word, hot, cfs), o=4 + i * .2 + .1)
    # off the chip's BACK edge: a route leaving its front edge projects
    # inside the chip's own label plate, which the route audit calls a
    # drawing over a panel face, and is right to.
    route(sc, [(250, 96, 9), (232, 86, 14), (208, 74, hd + 2)], o=12, glow=.75)

    cap_fit(sc, "SAME DOOR", "EVERY DAY", o=20, green=True)
    return sc


# ── 9. /solutions/privileged-access — GATE ───────────────────────────────
def privileged_gate():
    """The admin console is up a step and behind a wall; the way through it
       is a hardware key lying in a lit slot, with the session on a reel."""
    sc = Scene("privileged")
    trace(sc, [(-170, 300), (-60, 300), (-60, 236), (240, 236)], o=0,
          nodes=[(-170, 300), (240, 236)])

    cd = pad(sc, 0, -40, 152, 122, 0, o=4, c=12, h1=10, hb=3.4, h2=34)
    body(sc, rrect(24, -16, 104, 76, 8), cd, 6, o=4.5)
    AW, AH = 104, 96
    AS = cardpx(15.0)
    inner = (win_bar(AW, 15) +
             mono(13, 15 + AS * 1.5, "ADMIN", AS, C["ink"], 700, ".10em") +
             lines_block(13, 15 + AS * 2.2, 62, 3, 8.0, 3.0) +
             '<rect x="11" y="%.1f" width="82" height="20" rx="5" fill="#EBF7EF" stroke="%s" '
             'stroke-width="1.1"/>' % (AH - 30, C["trace"]) +
             tick(AH - 22, AH - 20, 8.6))
    panel(sc, 26, 60, cd + 6 + AH, AW, AH, panel_svg(AW, AH, inner), o=5)

    # The gate is a WALL with a step in its top and one dark slot, not a
    # portal: the doorway idiom already belongs to /secure-remote-access,
    # and a wall lets the console's top half stay visible over it, which is
    # the whole sentence — the admin console is still there, it is just
    # further away than it used to be.
    body(sc, rrect(-14, 124, 190, 22, 3), 0, 84, o=8)
    body(sc, rrect(-14, 124, 84, 22, 3), 0, 106, o=8.1)
    quad(sc, [(96, 146, 22), (112, 146, 22), (112, 146, 72), (96, 146, 72)],
         C["screen_dark"], o=8.4, stroke=C["edge"], sw=1.0)

    kd = pad(sc, -34, 196, 176, 124, 0, o=12, c=12, h1=9, hb=3.0, h2=6)
    face(sc, rrect(-28, 276, 130, 26, 4), kd + .04, C["acc"], o=12.4, op=.22)
    key_prism(sc, -24, 280, kd + .1, o=13, ln=112, sh=16, bow=15)
    # the session reel: white spool, dark rim, dark hub — held well clear of
    # the key, because two discs at the same screen-x read as one dumbbell
    cyl(sc, 110, 224, 25, kd, 16, o=13.4)
    face(sc, circ(110, 224, 10, 22), kd + 16.06, C["screen_dark"], o=13.5, op=.9)
    face(sc, circ(110, 224, 4, 18), kd + 16.08, C["bg"], o=13.55)
    for a in range(3):
        th = math.radians(20 + a * 120)
        face(sc, circ(110 + 17 * math.cos(th), 224 + 17 * math.sin(th), 4.4, 16),
             kd + 16.07, C["screen_dark"], o=13.52, op=.8)

    cap_fit(sc, "HARDER", "GATES", o=20)
    return sc


# ── 10. /solutions/compliance — LEDGER ───────────────────────────────────
def compliance_ledger():
    """Six ruled rows, all ticked, one stamp — and a tray at the sheet's
       foot, because the evidence has to leave the building."""
    sc = Scene("compliance")
    trace(sc, [(-150, 220), (-40, 220), (-40, 158), (230, 158)], o=0,
          nodes=[(-150, 220), (230, 158)])

    hd = pad(sc, 0, 0, 196, 156, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    sheet(sc, 32, 30, 138, 7, hd, 128, o=7)
    LW, LH = 158, 142
    rows = ""
    for r_ in range(6):
        y0 = 16 + r_ * 16
        rows += ('<rect x="10" y="%.1f" width="%.1f" height="13" rx="3" fill="%s" '
                 'stroke="%s" stroke-width="0.9"/>' % (y0, LW - 20, C["bg"], C["trace"]))
        rows += check_glyph(15, y0 + 6.0, 1.15, C["ink"])
        rows += bar(30, y0 + 4.4, (LW - 56) * (1 - .09 * (r_ % 3)), 4.4, C["edge_soft"], 2.2)
    stamp = ('<circle cx="%.1f" cy="%.1f" r="21" fill="none" stroke="%s" stroke-width="3.2" '
             'opacity=".85"/>' % (LW - 34, LH - 32, C["acc"]) +
             '<circle cx="%.1f" cy="%.1f" r="14" fill="none" stroke="%s" stroke-width="1.6" '
             'opacity=".7"/>' % (LW - 34, LH - 32, C["acc"]) +
             '<path d="M%.1f %.1f l6 7 l12 -15" stroke="%s" stroke-width="3.4" fill="none" '
             'stroke-linecap="round" stroke-linejoin="round"/>'
             % (LW - 42, LH - 33, C["acc"]))
    slab(sc, 16, 44, LW, 10, hd, LH, rows + stamp, o=9, inset=6)

    body(sc, rrect(28, 104, 116, 42, 4), hd, 11, o=10)
    TW2, TH2 = 116, 34
    panel(sc, 28, 146, hd + 11 + TH2, TW2, TH2, panel_svg(TW2, TH2, (
        '<g transform="translate(22,4)">%s</g>' % dl_arrow(0, 0, 1.0) +
        bar(48, 12, 40, 4.0, C["edge_soft"], 2) +
        tick(TW2 - 17, TH2 - 15, 8.8)), 6), o=10.4)

    cap_fit(sc, "THE CONTROL", "IS EVIDENCE", o=20)
    return sc


# ── 11. /solutions/mergers-acquisitions — SPLIT ──────────────────────────
def ma_split():
    """Two companies, still two companies: one bridge carries the work
       across on day one while the networks underneath stay apart."""
    sc = Scene("m-and-a")
    trace(sc, [(-200, 250), (-90, 250), (-90, 186), (260, 186)], o=0,
          nodes=[(-200, 250), (260, 186)])

    ad = pad(sc, -66, 46, 136, 116, 0, o=6, c=12, h1=9, hb=3.0, h2=6)
    body(sc, rrect(-38, 76, 80, 56, 5), ad, 40, o=6.6)
    face(sc, rrect(-30, 84, 64, 40, 3), ad + 40.05, "none", o=6.7,
         stroke=C["edge_soft"], sw=.9, op=.6)

    bd = pad(sc, 136, -86, 136, 116, 0, o=8, c=12, h1=9, hb=3.0, h2=6)
    body(sc, rrect(170, -58, 50, 50, 4), bd, 82, o=8.6)
    face(sc, rrect(176, -52, 38, 38, 2.4), bd + 82.05, "none", o=8.7,
         stroke=C["edge_soft"], sw=.9, op=.6)

    trace(sc, vline(56.0, -110, 210), o=3, z=0.0)

    route(sc, [(64, 66, ad + 3), (104, 24, 44), (144, -18, bd + 3)], o=12,
          cube_at=(104, 24, 40), glow=.8)
    body(sc, rrect(80, 42, 11, 11, 1.6), 34, 11, o=12.3, sw=.9)
    body(sc, rrect(122, 2, 11, 11, 1.6), 34, 11, o=12.3, sw=.9)

    # the two estates, placed by where they LAND: both centres on the same
    # screen row, one either side of the company line, so the pair reads as
    # "still two networks" rather than as spilled paper
    for i, spx in enumerate((-150.0, 300.0)):
        gx, gy = at_screen(spx, 150.0, 0.0)
        ghost_stack(sc, gx - 38, gy - 30, 0, o=1 + i * .2, w=76, d=60, tiers=2)
    mx, my = at_screen(56.0, 152.0, 26.0)
    xmark(sc, (mx, my, 26), o=2.0, r=9.0)

    cap_fit(sc, "DAY ONE", "NO MERGER", o=20, green=True)
    return sc


# ── 12. /solutions/legacy-apps — GATE ────────────────────────────────────
def legacy_gate():
    """The green-screen terminal is untouched; what changed is the governed
       frame now standing in front of it."""
    sc = Scene("legacy")
    trace(sc, [(-150, 230), (-40, 230), (-40, 166), (230, 166)], o=0,
          nodes=[(-150, 230), (230, 166)])

    hd = pad(sc, 0, 0, 176, 132, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    body(sc, rrect(28, 26, 116, 66, 6), hd, 18, o=8)
    body(sc, rrect(32, 30, 108, 58, 5), hd + 18, 78, o=8.4)
    SW, SH = 100, 66
    GS = cardpx(15.0)
    scr = ('<rect x="0" y="0" width="%d" height="%d" rx="6" fill="%s"/>' % (SW, SH, C["screen_dark"]) +
           mono(11, GS * 1.15, "LOGON", GS, C["ok"], 700, ".10em") +
           mono(11, GS * 2.45, "READY", GS, C["ok"], 700, ".10em") +
           '<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" fill="%s" opacity=".8"/>'
           % (11 + mono_width("READY", GS, ".10em") + 3, GS * 2.45 - GS * .78,
              GS * .55, GS * .9, C["ok"]))
    panel(sc, 36, 88, hd + 18 + 74, SW, SH, scr, o=9)

    body(sc, rrect(4, 172, 13, 13, 2), 0, 158, o=12)
    body(sc, rrect(158, 172, 13, 13, 2), 0, 158, o=12)
    body(sc, rrect(4, 172, 167, 13, 2), 158, 15, o=12.3)
    body(sc, rrect(4, 172, 167, 13, 2), 0, 11, o=12.2)
    led_strip(sc, 4, 185, 167, 3.2, 7.6, n=7, lit=(2, 4), o=12.4)

    cap_fit(sc, "IN FRONT", "NOT INSIDE", o=20)
    return sc


# ── 13. /solutions/database-access — PEDESTAL ────────────────────────────
def database_pedestal():
    """Three databases, three named sessions on the front of them, and the
       shared credential lying crossed out on the ground."""
    sc = Scene("database")
    trace(sc, [(-190, 230), (-80, 230), (-80, 166), (210, 166)], o=0,
          nodes=[(-190, 230), (210, 166)])

    hd = pad(sc, -22, -14, 212, 148, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    cw, ch, cfs = chip_dims("MEERA")
    dbs = [(10, 100, "ARJUN", True), (80, 60, "MEERA", False), (150, 20, "RAVI", False)]
    for i, (cx, cy, name, hot) in enumerate(dbs):
        o = 8 + (cx + cy) / 120.0
        # three short discs, not one tall drum: the stacked-disc silhouette
        # is what makes a cylinder read as a DATABASE, and a charcoal band
        # round a 26-gon at this size just reads as a dark tyre.
        for k in range(3):
            cyl(sc, cx, cy, 26, hd + k * 15, 15, o=o + k * .1, n=30)
        panel(sc, cx - cw / 2.0, cy + 26, hd + 42, cw, ch,
              chip_svg(cw, ch, name, hot, cfs), o=o + .4)

    # the shared credential, denied: a card STANDING on a ghost base, not
    # lying flat — a flat ghost plate at this scale is a pale ramp with no
    # silhouette at all
    prism(sc, rrect(-140, 172, 112, 42, 3), 0, 9, C["ghost_f"], C["ghost_f"], "#F2EFEA",
          o=3, stroke=C["ghost_s"], sw=1.0, op=.9)
    prism(sc, rrect(-136, 208, 104, 6, 2), 9, 42, C["ghost_f"], C["ghost_f"], "#F2EFEA",
          o=3.1, stroke=C["ghost_s"], sw=1.0, op=.9)
    panel(sc, -136, 214, 9 + 42, 104, 42, (
        '<rect x="1" y="1" width="102" height="40" rx="5" fill="%s" stroke="%s" '
        'stroke-width="1.1"/>' % (C["ghost_f"], C["ghost_s"]) +
        '<g transform="translate(7,8)">%s</g>' % phosphor("Key", 26, 26, C["ghost_s"]) +
        bar(40, 13, 56, 5.0, C["ghost_s"], 2.5) + bar(40, 24, 38, 5.0, C["ghost_s"], 2.5) +
        '<path d="M7 37 L97 6" stroke="%s" stroke-width="2.4" stroke-linecap="round"/>'
        % C["edge_soft"]), o=3.2)
    xmark(sc, (-74, 164, 52), o=3.6, r=8.4)

    cap_fit(sc, "NAMED", "SESSIONS", o=20, green=True)
    return sc


# ── 14. /solutions/vdi-alternative — PEDESTAL ────────────────────────────
def vdi_pedestal():
    """The desktop inside a desktop inside a desktop is folding up; the
       applications it used to contain are standing on their own."""
    sc = Scene("vdi")
    trace(sc, [(-160, 240), (-50, 240), (-50, 178), (240, 178)], o=0,
          nodes=[(-160, 240), (240, 178)])

    hd = pad(sc, 0, 0, 208, 146, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    WW, WH = 176, 120
    inner = (win_bar(WW, 15) +
             '<rect x="26" y="30" width="124" height="80" rx="5" fill="%s" stroke="%s" '
             'stroke-width="1.3"/>' % (C["bg"], C["edge"]) +
             bar(26, 30, 124, 10, C["edge_soft"], 4, .55) +
             '<rect x="46" y="48" width="84" height="54" rx="4" fill="%s" stroke="%s" '
             'stroke-width="1.2"/>' % (C["screen"], C["edge_soft"]) +
             bar(46, 48, 84, 8, C["edge_soft"], 3, .45) +
             '<path d="M66 88 L110 66 M110 66 l-14 0 M110 66 l0 13" stroke="%s" '
             'stroke-width="3.0" fill="none" stroke-linecap="round" '
             'stroke-linejoin="round"/>' % C["acc"])
    slab(sc, 14, 40, WW, 10, hd, WH, inner, o=9, inset=6)

    for i, (tx, ty, hot) in enumerate(((16, 112, False), (78, 102, False), (140, 92, True))):
        body(sc, rrect(tx, ty, 38, 14, 3), hd, 46, o=11 + i * .2)
        panel(sc, tx, ty + 14, hd + 46, 38, 46, tile_face(38, 46, hot), o=11 + i * .2 + .1)

    cap_fit(sc, "ACCESS", "NOT A FARM", o=20, green=True)
    return sc


# ═════════════════════════════════════════════════════════════ page table
PAGES = [
    dict(slug="/solutions/vpn-alternative", eyebrow="Solutions",
         h1="VPN Alternative", comp="SPLIT", fn=vpn_split, trim="",
         alt="A ghosted, crossed-out network estate on one side of a dashed line "
             "and a single lit application console on the other, joined by one orange route."),
    dict(slug="/solutions/secure-remote-access", eyebrow="Solutions",
         h1="Secure Remote Access", comp="HUB", fn=remote_hub, trim="",
         alt="Three small location plinths — home, office and hotel — with routes "
             "converging on one lit doorway standing on a central plinth."),
    dict(slug="/solutions/third-party-access", eyebrow="Solutions",
         h1="Third-Party Access", comp="RING", fn=pass_ring, trim="",
         alt="A vendor pass card standing on a plinth inside an orange countdown ring, "
             "with a dashed line running out to a faded node."),
    dict(slug="/solutions/byod", eyebrow="Solutions",
         h1="BYOD", comp="SPLIT", fn=byod_split, trim="",
         alt="One phone standing on a plinth with a dashed policy line down the middle: "
             "the personal half grey, the work half lit orange."),
    dict(slug="/solutions/secure-cloud-access", eyebrow="Solutions",
         h1="Cloud Access", comp="STACK", fn=cloud_stack, trim="",
         alt="Three cloud slabs carrying AWS, Azure and Google Cloud marks hovering in a "
             "staircase over one wide plinth with a lit edge."),
    dict(slug="/solutions/devops-security", eyebrow="Solutions",
         h1="DevOps Security", comp="FLOW", fn=devops_flow, trim="",
         alt="Six small build cubes in a row inside an orange envelope on a long plinth, "
             "with a dark terminal console standing at the end."),
    dict(slug="/solutions/secure-voip", eyebrow="Solutions",
         h1="Secure VoIP", comp="PEDESTAL", fn=voip_pedestal, trim="",
         alt="A telephone handset on a plinth above two flat meter panels reading delay "
             "and jitter, with the call route running straight past on the ground."),
    dict(slug="/solutions/hybrid-work", eyebrow="Solutions",
         h1="Hybrid Work", comp="STACK", fn=hybrid_stack, trim="",
         alt="A four-tier stack on a plinth with three flat location chips — home, desk "
             "and office — docking onto it, the office chip lit."),
    dict(slug="/solutions/privileged-access", eyebrow="Solutions",
         h1="Privileged Access", comp="GATE", fn=privileged_gate, trim="",
         alt="An admin console raised on a stepped plinth behind a tall gate wall, with a "
             "hardware key lying in a lit slot and a session reel on the front pad."),
    dict(slug="/solutions/compliance", eyebrow="Solutions",
         h1="Compliance", comp="LEDGER", fn=compliance_ledger, trim="",
         alt="An upright ledger sheet with six ticked rows and an orange stamp, standing "
             "on a plinth above an export tray."),
    dict(slug="/solutions/mergers-acquisitions", eyebrow="Solutions",
         h1="M&A Access", comp="SPLIT", fn=ma_split, trim="",
         alt="Two company plinths either side of a dashed line, joined by one orange "
             "bridge carrying tiles across while the ghosted networks below stay apart."),
    dict(slug="/solutions/legacy-apps", eyebrow="Solutions",
         h1="Legacy Apps", comp="GATE", fn=legacy_gate, trim="",
         alt="A green-screen terminal on a plinth standing behind a governed rectangular "
             "frame whose base rail carries lit indicators."),
    dict(slug="/solutions/database-access", eyebrow="Solutions",
         h1="Database Access", comp="PEDESTAL", fn=database_pedestal, trim="",
         alt="Three database cylinders on one plinth, each with a named session tag and "
             "one lit, above a crossed-out shared credential lying on the ground."),
    dict(slug="/solutions/vdi-alternative", eyebrow="Solutions",
         h1="VDI Alternative", comp="PEDESTAL", fn=vdi_pedestal, trim="",
         alt="A desktop window nested inside two more windows folding shut, with three "
             "application tiles standing free beside it, one lit."),
]
