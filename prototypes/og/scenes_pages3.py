#!/usr/bin/env python3
"""
scenes_pages3.py — Lane E of the OG scene kit: the routes that shipped
after lane D (2026-12).

    /support    PEDESTAL   one ticket, standing, with the three routes
                           that open it chipped on the apron

Why /support needed a card of its own: it is a page people SEND to each
other. An admin forwards it to the colleague who is about to raise a
ticket, and until this lane existed that link previewed with the site-wide
doorway card, which says "InstaSafe" and nothing about support.

Vocabulary is the kit's, nothing here rewrites a primitive. The one
borrowed helper is `phosphor`, for the headset on the second plinth.
"""
import sys

from gen_scene_kit import *          # noqa: F401,F403  (the kit IS the vocabulary)
from gen_og_kit import *             # noqa: F401,F403
import gen_og_kit as K


# The two-module problem, documented in scenes_company.py and again in
# scenes_pages2.py: gen_og_kit is both the script and the library, so a
# lane sees a second copy carrying its own id counter. Start past
# anything the other four lanes will reach.
K._LOGO_N[0] = max(K._LOGO_N[0], 980)


# ════════════════════════════════════════════════════════════ 1. /support
def support_ticket():
    """ONE ticket standing on the plinth, not a queue of them.

    The page's whole argument is that a request with a number and an owner
    beats a conversation, so the drawing has to be a single record: a
    header, a perforated tear line, the body, and one orange line that is
    the owner it has been assigned to. Two blank sheets lean behind it to
    say there is a stack, without turning the subject into a pile.

    The headset on the second plinth is the helpline — the route that
    exists for the minutes when a queue is not fast enough — and it is set
    BACK and SMALLER on purpose: a card led by a telephone reads as a call
    centre, which is not what this page is.

    The three chips on the apron are the three ways the ticket opens. They
    are the page's own first screen, in four letters each.
    """
    sc = Scene("support")
    trace(sc, [(-168, 236), (-54, 236), (-54, 166), (250, 166)], o=0,
          nodes=[(-168, 236), (250, 166)])

    hd = pad(sc, -16, -4, 200, 150, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    # the stack behind: two blank sheets, leaning, no content of their own
    sheet(sc, 46, 22, 112, 6, hd, 112, o=7)
    sheet(sc, 32, 30, 116, 6, hd, 104, o=7.4)

    # ── the ticket itself ────────────────────────────────────────────
    W, T, H = 124, 10, 134
    PERF_Y = 46.0
    inner = (
        # the reference: a short solid bar, with the status beside it
        bar(11, 10, 40, 7.4, C["ink"], 3.2) +
        bar(58, 11, 22, 5.6, C["edge_soft"], 2.8) +
        # the tear line. Perforation is a row of holes, not a dash array:
        # a dashed stroke at this scale renders as a grey smear once the
        # card is downscaled to a timeline thumbnail.
        "".join('<circle cx="%.1f" cy="%.1f" r="1.5" fill="%s"/>'
                % (13 + i * 9.8, PERF_Y, C["trace"]) for i in range(11)) +
        # the body of the request
        lines_block(11, PERF_Y + 12, W - 22, 3, 8.2, 3.0) +
        lines_block(11, PERF_Y + 44, 62, 1, 8.2, 3.0) +
        # the owner. The one orange mark on the scene: a ticket with an
        # owner is the difference the page is arguing for.
        '<rect x="11" y="%.1f" width="3.4" height="13" rx="1.7" fill="%s"/>'
        % (PERF_Y + 62, C["acc"]) +
        bar(21, PERF_Y + 65.4, 52, 6.2, C["ink"], 3.1) +
        bar(21, PERF_Y + 76, 34, 4.2, C["edge_soft"], 2.1) +
        tick(W - 26, PERF_Y + 70, 8.4)
    )
    slab(sc, 6, 24, W, T, hd, H, inner, o=9, inset=5)

    # ── the helpline, set back on its own small plinth ───────────────
    d2 = pad(sc, 214, -62, 96, 84, 0, o=12, c=9, h1=6, hb=2.4, h2=4)
    body(sc, rrect(228, -48, 60, 50, 6), d2, 8, o=12.4, sw=1.0)
    GW = 30
    panel(sc, 230, -46, d2 + 8 + 52, 56, 52,
          panel_svg(56, 52,
                    '<g transform="translate(%.1f,%.1f)">%s</g>'
                    % ((56 - GW) / 2.0, (52 - GW) / 2.0,
                       phosphor("Headset", GW, GW, C["acc"])), 6),
          o=12.8)

    # ── the three routes, chipped on the apron ───────────────────────
    cw0, ch0, cfs0 = chip_dims("PORTAL")
    for k, tag in enumerate(("PORTAL", "EMAIL", "PHONE")):
        cw, ch, cfs = chip_dims(tag)
        panel(sc, 2 + k * (cw0 + 6), 150, hd + ch, cw, ch,
              chip_svg(cw, ch, tag, (k == 0), cfs), o=11.4 + k * .1)

    cap_side(sc, "ONE TICKET", "ONE OWNER", o=20)
    return sc


# ═════════════════════════════════════════════════════════════ page table
PAGES = [
    dict(slug="/support", eyebrow="Company", h1="Support", comp="PEDESTAL",
         fn=support_ticket, trim="",
         alt="A single support ticket stands on a plinth with a perforated "
             "tear line and one orange bar marking its owner, two blank "
             "sheets leaning behind it, and a headset on a smaller plinth "
             "set back to one side."),
]
