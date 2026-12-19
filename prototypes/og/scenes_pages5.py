#!/usr/bin/env python3
"""
scenes_pages5.py — Lane G of the OG scene kit: the post-quantum page.

    /harvest-now-decrypt-later-protection   FLOW   today's recording,
                                                   opened later

WHY IT IS A FLOW AND NOT A PEDESTAL. Every other card in this kit puts
the page's subject on a plinth and dresses it with evidence. This page
has no object as its subject. Its subject is a GAP IN TIME: traffic is
captured now and read years later, by a machine that does not exist on
the day of the capture. A pedestal would show one moment; the whole
argument is that there are two, and that the second one is somebody
else's choosing.

So the card is read left to right as a timeline. The archive on the
near plinth is the capture, made today with equipment that exists. The
atom on the far plinth is raised and set back, because it is later and
not here yet. One orange route crosses between them, and that route is
the threat — nothing is broken at either end, the span is the problem.

The side caption carries the phrase the page is named for, split across
its two halves so the card says HARVEST NOW on the near side and
DECRYPT LATER on the far one.

Vocabulary is the kit's. Nothing here defines a primitive.
"""

from gen_scene_kit import *          # noqa: F401,F403  (the kit IS the vocabulary)
from gen_og_kit import *             # noqa: F401,F403
import gen_og_kit as K


# The two-module problem, documented in scenes_company.py and again in
# scenes_pages2/3/4: gen_og_kit is both the script and the library, so a
# lane sees a second copy carrying its own id counter. Start past
# anything the other six lanes will reach.
K._LOGO_N[0] = max(K._LOGO_N[0], 1320)


# ═════════════════════════ /harvest-now-decrypt-later-protection
def harvest_flow():
    """A recording made today, and the machine that opens it later.

    The near plinth carries the capture: an archive block with three
    filled rows, because the traffic is already written down and
    nothing about it is hypothetical. The rows are solid ink, not
    outlines — this is not a risk of data being taken, it is data
    that has been taken.

    The far plinth is RAISED and set back so the atom reads as later
    rather than elsewhere. It is the one orange thing in the drawing
    apart from the route, because the arrival date is the only unknown
    on the card and the colour is where the eye should end up.
    """
    sc = Scene("harvest")
    trace(sc, [(-156, 230), (-46, 230), (-46, 158), (242, 158)], o=0,
          nodes=[(-156, 230), (242, 158)])

    # Geometry is the conditional-access card's, which is already proven
    # to seat three apron chips inside the plinth and to clear the side
    # caption. Deviating from it is how the first cut put OPENED off the
    # right edge of its own plinth.
    hd = pad(sc, -44, 8, 212, 140, 0, o=6, c=13, h1=10, hb=3.4, h2=7)

    # ── the capture, on the near plinth ──────────────────────────────
    # A GLYPH IS GIVEN ITS OWN BAND, NOT THE WHOLE CARD. phosphor()
    # centres the icon inside the box it is handed, so handing it the
    # card's full height centres it over every label underneath — which
    # is exactly what buried CAPTURED in the first render.
    CW, CH = 112, 122
    inner = phosphor("Archive", CW, 54, C["ink"])
    inner += mono(13, 74, "CAPTURED", 10, C["ink"], 700, ".12em")
    # three rows of traffic, already written down: solid, not outlined
    for i in range(3):
        inner += bar(13, 88 + i * 9.5, CW - 26 - i * 16, 4.2, C["ink"], 2.1)
    slab(sc, -30, 36, CW, 9, hd, CH, inner, o=12, inset=5)

    # ── the machine, raised and set back ─────────────────────────────
    # z0 is lifted off the ground plane: later, not beside.
    d2 = pad(sc, 204, -64, 112, 96, 28, o=12, c=9, h1=6, hb=2.4, h2=4)

    AW, AH = 104, 114
    atom = phosphor("Atom", AW, 62, C["acc"])
    atom += mono(13, 86, "ONE DAY", 10, C["acc"], 700, ".12em")
    slab(sc, 216, -40, AW, 9, d2, AH, atom, o=12.6, inset=5)

    # ── the span between them IS the threat ──────────────────────────
    route(sc, [(66, 58, hd + 14), (150, 20, hd + 52), (214, -30, d2 + 42)],
          o=13, glow=.6, dot_start=True, dot_end=True)

    # ── the two ends of the span, on the apron ──────────────────────
    # TWO CHIPS, NOT THREE. TODAY / STORED / OPENED measures 188 units of
    # chip against 180 of usable apron, so the third ran off the plinth's
    # right edge. Two is also the truer reading: the card is about the two
    # moments, and STORED was only the gap between them restated.
    tags = ("TODAY", "OPENED")
    cw0, _, _ = chip_dims(tags[0])
    for k, tag in enumerate(tags):
        cw, ch, cfs = chip_dims(tag)
        panel(sc, -28 + k * (cw0 + 40), 148, hd + ch, cw, ch,
              chip_svg(cw, ch, tag, (k == 1), cfs), o=11.4 + k * .1)

    cap_side(sc, "HARVEST NOW", "DECRYPT LATER", o=20)
    return sc


PAGES = [
    dict(slug="/harvest-now-decrypt-later-protection",
         eyebrow="Platform", h1="Harvest Now, Decrypt Later",
         comp="FLOW", fn=harvest_flow, trim="",
         alt="An archive block marked CAPTURED stands on a plinth with three "
             "solid rows of recorded traffic beneath it, one orange route "
             "running up and across to an atom on a second plinth raised "
             "behind it, and chips reading TODAY, STORED and OPENED along "
             "the near plinth's front edge."),
]
