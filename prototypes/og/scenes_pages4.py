#!/usr/bin/env python3
"""
scenes_pages4.py — Lane F of the OG scene kit: the routes that shipped
with their own app/ folder and no card in it.

    /conditional-access   PEDESTAL  the device answering a condition
    /academy              PEDESTAL  a certificate and the seal on it
    /domain-joining       FLOW      one machine joined to one domain
    /login                PEDESTAL  the sign-in a company actually has
    /partners             HUB       one product, several ways to sell it
    /vpn-alternative      SPLIT     (re-uses the solutions lane's drawing)

WHY THESE SIX. Next's file convention means a route with no
opengraph-image of its own inherits app/opengraph-image.png — the
homepage doorway card. Every one of these six is indexable and all of
them are pages somebody SENDS: a partner link, a support-adjacent login
link, a course page. Until this lane existed each of them previewed as
an advert for the homepage.

/vpn-alternative is deliberately NOT a new drawing. It is the same
subject as /solutions/vpn-alternative, which already has one, and two
drawings of one argument would only differ by accident. The PAGES entry
below points at that lane's function; the generator writes the raster
into app/vpn-alternative/ by the file convention, and the solutions
route keeps its public/og/pages copy.

Vocabulary is the kit's. Nothing here defines a primitive.
"""
import math

from gen_scene_kit import *          # noqa: F401,F403  (the kit IS the vocabulary)
from gen_og_kit import *             # noqa: F401,F403
import gen_og_kit as K

from scenes_solutions import vpn_split


# The two-module problem, documented in scenes_company.py and again in
# scenes_pages2.py and scenes_pages3.py: gen_og_kit is both the script
# and the library, so a lane sees a second copy carrying its own id
# counter. Start past anything the other five lanes will reach.
K._LOGO_N[0] = max(K._LOGO_N[0], 1120)


# ═══════════════════════════════════════════════ 1. /conditional-access
def conditional_pedestal():
    """The device is asked something BEFORE the door opens.

    The subject is the laptop, as it is on the binding and posture
    cards, but the evidence beside it is different and that difference
    is the page: not a credential (binding) and not a health report
    (posture), but a CONDITION — a short list with an outcome at the
    bottom of it. The three chips on the apron are the three ways a
    device can be established, which is the page's actual spine.
    """
    sc = Scene("conditional")
    trace(sc, [(-160, 232), (-48, 232), (-48, 160), (244, 160)], o=0,
          nodes=[(-160, 232), (244, 160)])

    hd = pad(sc, -44, 8, 212, 140, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    laptop(sc, -30, 32, hd, o=11, w=98, d=44,
           screen_svg=screen_caption(*screen_canvas(98), lines=["THIS", "DEVICE"]))

    # ── the condition, standing on its own plinth to the right ───────
    d2 = pad(sc, 204, -64, 112, 96, 0, o=12, c=9, h1=6, hb=2.4, h2=4)

    CS = cardpx(15.0)
    CW, CH = 104, 126
    ROW = 26.0
    inner = (mono(11, CS * 1.30, "IF", CS, C["ink"], 700, ".10em") +
             bar(11, CS * 1.85, CW - 22, 1.4, C["trace"], .7))
    for i in range(3):
        y = CS * 2.5 + i * ROW
        # the third row is the one still being decided: an orange rule
        # rather than a tick, so the card shows a decision in progress
        # instead of a finished certificate
        if i < 2:
            inner += bar(11, y + 2.4, 52, 5.6, C["ink"], 2.8)
            inner += check_glyph(CW - 24, y + 8.4, 1.1)
        else:
            inner += bar(11, y + 2.4, 52, 5.6, C["edge_soft"], 2.8)
            inner += ('<rect x="%.1f" y="%.1f" width="3.4" height="13" rx="1.7" '
                      'fill="%s"/>' % (CW - 22, y, C["acc"]))
    slab(sc, 216, -40, CW, 9, d2, CH, inner, o=12.4, inset=5)

    # the question travels from the device to the condition, not back
    route(sc, [(66, 54, hd + 12), (150, 20, hd + 46), (214, -30, d2 + 40)],
          o=13, glow=.55, dot_start=True, dot_end=True)

    # ── the three ways a device gets established, on the apron ───────
    cw0, ch0, _ = chip_dims("BIND")
    for k, tag in enumerate(("BIND", "MDM", "AGENT")):
        cw, ch, cfs = chip_dims(tag)
        panel(sc, -28 + k * (cw0 + 34), 148, hd + ch, cw, ch,
              chip_svg(cw, ch, tag, (k == 0), cfs), o=11.4 + k * .1)

    cap_side(sc, "BEFORE", "IT OPENS", o=20)
    return sc


# ═══════════════════════════════════════════════════════════ 2. /academy
def academy_pedestal():
    """A certificate, and the seal that makes it worth having.

    The page is a learning path that ENDS in a credential, so the card
    is the end of it rather than a classroom: one certificate standing
    on the plinth, two blank sheets behind to say there is a programme,
    and the ribbon badge set back on its own plinth.
    """
    sc = Scene("academy")
    trace(sc, [(-156, 230), (-46, 230), (-46, 158), (242, 158)], o=0,
          nodes=[(-156, 230), (242, 158)])

    hd = pad(sc, -24, 0, 200, 146, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    sheet(sc, 40, 20, 112, 6, hd, 110, o=7)
    sheet(sc, 26, 28, 116, 6, hd, 102, o=7.4)

    CS = cardpx(15.0)
    W, T, H = 126, 10, 132
    inner = (
        # the award line, centred, the way a certificate is set
        mono(W / 2, CS * 1.5, "CERTIFIED", CS, C["ink"], 700, ".12em", "middle") +
        bar(W / 2 - 34, CS * 2.1, 68, 1.4, C["trace"], .7) +
        lines_block(16, CS * 3.0, W - 32, 2, 8.4, 3.0) +
        # the holder's name: the one line on a certificate that is a
        # person rather than boilerplate, so it is the solid bar
        bar(16, H - 56, 62, 6.4, C["ink"], 3.2) +
        bar(16, H - 44, 40, 4.2, C["edge_soft"], 2.1) +
        tick(W - 26, H - 42, 8.6)
    )
    slab(sc, 4, 22, W, T, hd, H, inner, o=9, inset=5)

    # ── the seal, back and to the right ──────────────────────────────
    # THE SEAL HAS TO READ AS A SEAL. At r=19 on a plate hovering eight
    # units clear of the deck it read as a magnifier on a stick. It is
    # bigger now and its panel height (2r + 26) is exactly the z it
    # stands at, so the badge rests on the plinth.
    d2 = pad(sc, 206, -72, 112, 98, 0, o=12, c=9, h1=6, hb=2.4, h2=4)
    rosette(sc, 214, -56, d2 + 78, o=12.4, r=26)

    cw0, ch0, _ = chip_dims("LEARN")
    for k, tag in enumerate(("LEARN", "CERTIFY")):
        cw, ch, cfs = chip_dims(tag)
        panel(sc, -8 + k * (cw0 + 26), 146, hd + ch, cw, ch,
              chip_svg(cw, ch, tag, (k == 1), cfs), o=11.4 + k * .1)

    cap_side(sc, "LEARN IT", "PROVE IT", o=20)
    return sc


# ═════════════════════════════════════════════════════ 3. /domain-joining
def domain_flow():
    """One machine, joined to one directory — and the one that is not.

    Domain membership is a RELATIONSHIP, so this is a flow rather than a
    pedestal: the device on the left, the directory on the right, one
    orange route carrying a single cube between them. The ghosted
    machine above the line is the unjoined one, and it has no route.
    """
    sc = Scene("domainjoin")
    trace(sc, [(-166, 236), (-56, 236), (-56, 164), (250, 164)], o=0,
          nodes=[(-166, 236), (250, 164)])

    ghost_laptop(sc, 150, -158, 100, o=1.2, w=56, d=34)
    xmark(sc, (182, -134, 138), o=1.6, r=7.2)

    hd = pad(sc, -72, 18, 188, 128, 0, o=6, c=13, h1=10, hb=3.4, h2=7)
    laptop(sc, -58, 40, hd, o=11, w=92, d=44,
           screen_svg=screen_caption(*screen_canvas(92), lines=["MEMBER", "MACHINE"]))

    # ── the directory, a tower rather than a page ────────────────────
    d2 = pad(sc, 168, -52, 128, 112, 0, o=12, c=9, h1=6, hb=2.4, h2=4)
    body(sc, rrect(188, -30, 88, 66, 5), d2, 76, o=12.4, sw=1.0)

    CS = cardpx(15.0)
    # the plate is sized around the word, not the word around the plate:
    # at 70 wide "DOMAIN" ran 6..64 and the audit called it, correctly
    PW, PH = 84, 70
    pinner = (mono(PW / 2, CS * 1.4, "DOMAIN", CS, C["ink"], 700, ".10em", "middle") +
              bar(PW / 2 - 24, CS * 1.95, 48, 1.4, C["trace"], .7) +
              lines_block(12, CS * 2.7, PW - 24, 3, 8.0, 3.0) +
              tick(PW - 18, PH - 14, 7.6))
    panel(sc, 190, -28, d2 + 72, PW, PH, panel_svg(PW, PH, pinner, 6), o=12.8)

    route(sc, [(36, 62, hd + 14), (120, 30, hd + 34), (184, 2, d2 + 30)],
          o=13, cube_at=(124, 28, hd + 40), glow=.6)

    cap_side(sc, "ONE DOMAIN", "ONE MACHINE", o=20)
    return sc


# ═══════════════════════════════════════════════════════════ 4. /login
def login_pedestal():
    """The question this page answers is "which sign-in is mine?".

    So the subject is a FIELD with a company's own domain in it, and
    the result underneath: one lit row, two ghosted. Not a login form —
    nobody signs in here — which is why there is no password line and
    no button, only a lookup and its answer.
    """
    sc = Scene("findlogin")
    trace(sc, [(-158, 232), (-48, 232), (-48, 160), (238, 160)], o=0,
          nodes=[(-158, 232), (238, 160)])

    hd = pad(sc, -34, 4, 206, 142, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    CS = cardpx(15.0)
    W, T, H = 142, 10, 138
    GW = 22
    FY = CS * 2.1            # the field's own top edge
    inner = (
        mono(12, CS * 1.30, "YOUR COMPANY", CS, C["ink"], 700, ".10em") +
        bar(11, CS * 1.72, W - 22, 1.4, C["trace"], .7) +
        # the lookup. A field with something already typed in it, because
        # the page's question is answered by a domain, not by a password:
        # there is no second field and no button on purpose.
        '<rect x="11" y="%.1f" width="%.1f" height="30" rx="6" fill="%s" '
        'stroke="%s" stroke-width="1.4"/>' % (FY, W - 22, C["bg"], C["edge"]) +
        '<g transform="translate(%.1f,%.1f)">%s</g>'
        % (W - 40, FY + 4.4, phosphor("MagnifyingGlass", GW, GW, C["acc"])) +
        bar(21, FY + 12.4, 66, 6.4, C["ink"], 3.2) +
        # the answer: one tenant lit, the two under it not this reader's
        '<rect x="11" y="%.1f" width="3.6" height="17" rx="1.8" fill="%s"/>'
        % (FY + 46, C["acc"]) +
        bar(22, FY + 50, 82, 6.8, C["ink"], 3.4) +
        bar(22, FY + 61, 48, 4.4, C["edge_soft"], 2.2) +
        bar(11, FY + 78, 72, 5.0, C["edge_soft"], 2.5) +
        bar(11, FY + 90, 58, 5.0, C["edge_soft"], 2.5) +
        tick(W - 26, H - 28, 8.8)
    )
    slab(sc, 2, 26, W, T, hd, H, inner, o=9, inset=5)

    cw0, ch0, _ = chip_dims("ZTNA")
    for k, tag in enumerate(("ZTNA", "I365")):
        cw, ch, cfs = chip_dims(tag)
        panel(sc, 8 + k * (cw0 + 30), 146, hd + ch, cw, ch,
              chip_svg(cw, ch, tag, (k == 0), cfs), o=11.4 + k * .1)

    cap_side(sc, "FIND YOUR", "SIGN-IN", o=20)
    return sc


# ═══════════════════════════════════════════════════════════ 5. /partners
def partners_hub():
    """One product in the middle, several ways to carry it to market.

    A hub, because that is what a channel is: the routes run INTO the
    centre, not out of it. The two satellite plinths are a partner's
    own business; the chips on the apron name the tracks without the
    card having to count them.
    """
    sc = Scene("partners")
    trace(sc, [(-170, 238), (-58, 238), (-58, 166), (252, 166)], o=0,
          nodes=[(-170, 238), (252, 166)])

    hd = pad(sc, -36, 10, 192, 134, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    MW, MH, MK = 108, 104, 68
    panel(sc, -16, 28, hd + MH + 8, MW, MH,
          panel_svg(MW, MH,
                    '<g transform="translate(%.1f,20)">%s</g>' % ((MW - MK) / 2.0,
                                                                  iz_mark(MK, MK)) +
                    bar(MW / 2 - 29, MH - 22, 58, 5.0, C["edge_soft"], 2.5), 7),
          o=11)

    # ── two partners, either side and set back ───────────────────────
    l2 = pad(sc, -210, -34, 86, 76, 0, o=4, c=8, h1=5.5, hb=2.2, h2=3.8)
    r2 = pad(sc, 190, -70, 86, 76, 0, o=12, c=8, h1=5.5, hb=2.2, h2=3.8)
    for x, y, z, oo in ((-196, -18, l2, 4.4), (204, -54, r2, 12.4)):
        body(sc, rrect(x, y, 58, 44, 4), z, 46, o=oo, sw=1.0)

    # BOTH ROUTES STOP SHORT OF THE PANEL. The right-hand one used to
    # end at (82, 40), the mark panel's own right edge, and the audit
    # called it: the last segment ran OVER the panel at a higher paint
    # order, so the orange crossed the logo. A hub route only has to
    # arrive at the plinth; it does not have to touch the subject.
    route(sc, [(-150, 6, l2 + 46), (-96, 26, hd + 48), (-34, 30, hd + 34)],
          o=13, glow=.5)
    route(sc, [(206, -28, r2 + 46), (150, -2, hd + 48), (100, 24, hd + 34)],
          o=13.1, glow=.5)

    cw0, ch0, _ = chip_dims("RESELL")
    for k, tag in enumerate(("RESELL", "MSSP", "REFER")):
        cw, ch, cfs = chip_dims(tag)
        panel(sc, -22 + k * (cw0 + 10), 144, hd + ch, cw, ch,
              chip_svg(cw, ch, tag, (k == 0), cfs), o=11.4 + k * .1)

    cap_side(sc, "SELL IT", "YOUR WAY", o=20)
    return sc


# ═════════════════════════════════════════════════════════════ page table
PAGES = [
    dict(slug="/conditional-access", eyebrow="Platform", h1="Conditional Access",
         comp="PEDESTAL", fn=conditional_pedestal, trim="",
         alt="A laptop stands on a plinth beside an upright condition card whose "
             "first two rows are ticked and whose third is marked with an orange "
             "bar, one orange route running from the device to the card, and three "
             "chips reading BIND, MDM and AGENT along the plinth's front edge."),
    dict(slug="/academy", eyebrow="Company", h1="Academy",
         comp="PEDESTAL", fn=academy_pedestal, trim="",
         alt="A certificate stands on a plinth with two blank sheets leaning "
             "behind it and a ribbon badge on a smaller plinth set back to one "
             "side, with chips reading LEARN and CERTIFY on the front edge."),
    dict(slug="/domain-joining", eyebrow="Platform", h1="Domain Joining",
         comp="FLOW", fn=domain_flow, trim="",
         alt="A laptop on a plinth joined by one orange route to a directory tower "
             "on a second plinth, with a ghosted, crossed-out laptop floating "
             "above the line and no route of its own."),
    dict(slug="/login", eyebrow="Company", h1="Find Your Login",
         comp="PEDESTAL", fn=login_pedestal, trim="",
         alt="An upright card on a plinth showing a search field with a "
             "magnifying glass, one result row marked with an orange bar and two "
             "ghosted rows beneath it."),
    dict(slug="/partners", eyebrow="Company", h1="Partner Program",
         comp="HUB", fn=partners_hub, trim="",
         alt="The InstaSafe mark on a raised panel in the centre with two smaller "
             "partner plinths either side, one orange route running inward from "
             "each, and chips reading RESELL, MSSP and REFER along the front edge."),
    # Same subject as /solutions/vpn-alternative, same drawing — see the
    # module docstring. The generator writes this one into the route's own
    # folder by Next's file convention.
    dict(slug="/vpn-alternative", eyebrow="Solutions", h1="VPN Alternative",
         comp="SPLIT", fn=vpn_split, trim="",
         alt="A ghosted, crossed-out network estate on one side of a dashed line "
             "and a single lit application console on the other, joined by one "
             "orange route."),
]
