"""Generator for components/izanswer/zero-calligram-data.ts.

The hero of /what-is-zero-trust is the wordmark built as an object:

    a ZERO whose only substance is the vocabulary of the model,
    resting on a pedestal that spells TRUST in big pixels and
    stands on the hero's bottom edge.

This script solves both and emits one table; ZeroCalligram.tsx only
draws it. Run from the repo root:

    python prototypes/calligram/gen_zero.py

THE ZERO is a calligram: a superellipse ring whose only substance is the
vocabulary of the model. A superellipse rather than an ellipse because a
bold zero has noticeably flat sides and an ellipse reads as an O. The
glyph is sliced into rows, and each row is solved for the x-spans inside
the ring: one span across the top and bottom bars, two down the walls. A
span wide enough for more than one word is divided so no word has to
stretch across a whole cap.

  * WALL vs COUNTER (A_OUT - A_IN against 2*A_IN). Thin walls give a
    pretty ring that does not read as a digit. Weight is what makes it
    scan, and it also buys the room for the words.

  * ROW_H against the font size. Font size per slot is derived, not
    chosen: each word is stretched to its slot width with textLength, so
    the size is whatever puts the word's NATURAL width near that target.

  * THE SEVEN-CHARACTER FLOOR. A five-letter word in a 120-wide box gets
    stretched to twice its natural width and turns into a smear. Both
    lists are held to seven characters, and short acronyms are paired
    with a middot (MFA·SSO) to make the floor.

  * ADV is the mean advance of the ring's typeface in ems. The ring is
    set in Geist Mono, which is monospaced at 0.60em, so this is exact
    rather than an average — that is most of why the mono cut sits more
    evenly in the shape than the proportional one did.

THE PEDESTAL is TRUST in a 3x5 pixel font, standing on a two-row slab,
every cell a separate square with a hairline gap so it reads as pixels
rather than as a solid letterform. Three columns per letter rather than
five is what makes it bold: the pedestal's width is fixed by the zero it
carries, so fewer columns means a bigger CELL, and the strokes get
heavier without the word getting wider. It is wider than the zero on
purpose: a base narrower than what it carries reads as a stem, not a
plinth.

NO VANITY NUMBERS in the InstaSafe list: capability facts and award
names only, no customer counts, no device counts, no pricing. The award
names are the ones the About page already publishes.
"""

import io
import os

# ----------------------------------------------------------------- zero
A_OUT, B_OUT = 180.0, 300.0     # outer half-axes
A_IN, B_IN = 83.0, 219.0        # counter half-axes
N_OUT, N_IN = 2.9, 2.7          # superellipse exponents
ROW_H = 23.0                    # baseline-to-baseline
PAD = 4.0                       # dead space at the very top and bottom
GAP = 6.0                       # gutter between words sharing one row span
MIN_W = 52.0                    # a span narrower than this holds nothing
ADV = 0.60                      # Geist Mono advance, in ems
FS_CAP = ROW_H * 0.83           # cap height must not collide with the row above

# ------------------------------------------------------------- pedestal
CELL = 21.0                     # one pixel of the pedestal
CELL_GAP = 2.2                  # hairline between pixels, so they read as pixels
BASE_ROWS = 2                   # the slab TRUST stands on
LETTER_GAP = 1                  # blank rows between the letters and the slab
# The contact line. With the ring's last row of words sitting directly on
# TRUST's letter tops the two masses of type blur into one another and
# neither reads. A shallow gap keeps "rests on" while leaving an edge.
PED_GAP = 15.0

MARGIN_X = 12.0

OUT = "components/izanswer/zero-calligram-data.ts"

# 3x5, the smallest grid an alphabet survives on. Deliberately a plain
# engineering cut: nothing to fake at this resolution, and the flat
# terminals match the squares the letters are made of.
PIXEL_FONT = {
    "T": ["111", "010", "010", "010", "010"],
    "R": ["110", "101", "110", "101", "101"],
    "U": ["101", "101", "101", "101", "111"],
    "S": ["111", "100", "111", "001", "111"],
}
GLYPH_W = 3
WORD = "TRUST"

# ---------------------------------------------------------------- words
GLOSSARY = [
    "LEAST PRIVILEGE", "AUTHENTICATION", "REVOKE ON EXIT", "TUNNEL PER APP",
    "PERIMETERLESS", "ALWAYS VERIFY", "RADIUS·TACACS", "TRUST NOTHING",
    "ZERO STANDING", "SESSION TOKEN", "POLICY ENGINE", "MICROSEGMENT",
    "PASSWORDLESS", "REVOKE·GRANT", "DEVICE TRUST", "JUST IN TIME",
    "CONDITIONAL", "ENTITLEMENT", "CERTIFICATE", "ATTESTATION",
    "NEVER TRUST", "SCOPE·CLAIM", "CREDENTIAL", "CONTINUOUS",
    "ALLOW·DENY", "FIDO2·TOTP", "AUTHORISE", "PERIMETER",
    "AGENTLESS", "DIRECTORY", "ASSERTION", "PRIVILEGE",
    "BIOMETRIC", "BLACKENED", "PROVISION", "LDAP·OIDC",
    "SAML·SCIM", "AUDIT LOG", "GEOFENCE", "WORKLOAD",
    "VALIDATE", "IMPLICIT", "EXPLICIT", "IDENTITY",
    "DROP-ALL", "POSTURE", "SESSION", "GATEWAY",
    "SEGMENT", "ENCRYPT", "LATERAL", "ENFORCE",
    "ISOLATE", "CONTAIN", "CONTEXT", "STEP-UP",
    "MFA·SSO", "PAM·PIM",
]

INSTASAFE = [
    "BEST RELATIONSHIP", "USERS RECOMMEND", "MOMENTUM LEADER", "FIVE CONTINENTS",
    "202 EVENT TYPES", "8 AUTH PROFILES", "144 NAMED RULES", "11 REPORT TYPES",
    "HIGH PERFORMER", "7 SIEM FORMATS", "EASIEST TO USE", "DEPLOY IN DAYS",
    "21 RULE COMBOS", "SESSION RECORD", "DIRECTORY SYNC", "DEVICE BINDING",
    "ON-PREM OPTION", "6 MFA METHODS", "FAST 500 APAC", "PRIVACY FIRST",
    "SINGLE PACKET", "MADE IN INDIA", "FAST 50 INDIA", "CONTROL PLANE",
    "ZERO EXPOSURE", "RESELLER·MSSP", "BEST SUPPORT", "NIST 800-207",
    "STEP-UP AUTH", "TRUST ENGINE", "ZTNA GATEWAY", "IDP BUILT IN",
    "8 DB DRIVERS", "AUDIT TRAILS", "7 APP TYPES", "SPLIT PLANE",
    "ONE CONSOLE", "GEO-BINDING", "SIEM EXPORT", "AUDIT READY",
    "RBI ALIGNED", "ON-PREMISE", "AIR-GAPPED", "GEM LISTED",
    "DATA PLANE", "CLIENTLESS", "RISK-BASED", "SINCE 2012",
    "ONE POLICY", "ZTNA + IAM", "ONE TUNNEL", "BENGALURU",
    "INSTASAFE", "25 CHECKS", "ONE AGENT", "ALWAYS-ON",
    "DROP-ALL", "CSA SDP",
]


def x_outer(y):
    t = abs(y) / B_OUT
    return 0.0 if t >= 1 else A_OUT * (1 - t ** N_OUT) ** (1 / N_OUT)


def x_inner(y):
    t = abs(y) / B_IN
    return 0.0 if t >= 1 else A_IN * (1 - t ** N_IN) ** (1 / N_IN)


def pedestal_cells():
    """TRUST plus its slab, as unit cells on a grid. Returns (cells, cols,
    rows) with cell coordinates in grid units, origin top-left."""
    cols = len(WORD) * GLYPH_W + (len(WORD) - 1)
    cells = []
    for i, ch in enumerate(WORD):
        ox = i * (GLYPH_W + 1)
        for r, row in enumerate(PIXEL_FONT[ch]):
            for c, bit in enumerate(row):
                if bit == "1":
                    cells.append((ox + c, r))
    base_top = len(PIXEL_FONT[WORD[0]]) + LETTER_GAP
    for r in range(BASE_ROWS):
        for c in range(cols):
            cells.append((c, base_top + r))
    return cells, cols, base_top + BASE_ROWS


def build():
    cells, cols, grid_rows = pedestal_cells()
    ped_w = cols * CELL
    ped_h = grid_rows * CELL

    vb_w = max(ped_w, 2 * A_OUT) + 2 * MARGIN_X
    vb_h = 2 * B_OUT + PED_GAP + ped_h
    cx = vb_w / 2

    zero_cy = B_OUT
    ped_x = cx - ped_w / 2
    ped_y = 2 * B_OUT + PED_GAP

    rows = int((2 * B_OUT - 2 * PAD) // ROW_H)
    y0 = -B_OUT + PAD + (2 * B_OUT - 2 * PAD - rows * ROW_H) / 2 + ROW_H / 2

    slots = []
    for i in range(rows):
        y = y0 + i * ROW_H
        outer, inner = x_outer(y), x_inner(y)
        if outer < MIN_W / 2:
            continue
        spans = [(-outer, -inner), (inner, outer)] if inner > 0 else [(-outer, outer)]
        for x1, x2 in spans:
            width = x2 - x1
            if width < MIN_W:
                continue
            parts = 3 if width > 300 else 2 if width > 190 else 1
            pw = (width - GAP * (parts - 1)) / parts
            for p in range(parts):
                slots.append({"x": x1 + p * (pw + GAP) + pw / 2 + cx,
                              "y": y + zero_cy, "w": pw})

    n = len(slots)
    for name, words in (("glossary", GLOSSARY), ("instasafe", INSTASAFE)):
        if len(words) < n:
            raise SystemExit(f"{name}: {len(words)} words for {n} slots")
        short = [w for w in words if len(w) < 7]
        if short:
            raise SystemExit(f"{name}: under the seven-character floor: {short}")

    order = sorted(range(n), key=lambda i: -slots[i]["w"])
    a = sorted(GLOSSARY, key=lambda s: -len(s))[:n]
    b = sorted(INSTASAFE, key=lambda s: -len(s))[:n]
    for rank, idx in enumerate(order):
        slots[idx]["a"] = a[rank]
        slots[idx]["b"] = b[rank]

    out = []
    for s in slots:
        mean = (len(s["a"]) + len(s["b"])) / 2
        f = max(10.0, min(FS_CAP, s["w"] / (mean * ADV)))
        out.append({"x": round(s["x"], 1), "y": round(s["y"], 1),
                    "w": round(s["w"], 1), "f": round(f, 1),
                    "a": s["a"], "b": s["b"]})
    out.sort(key=lambda s: (s["y"], s["x"]))

    px = [{"x": round(ped_x + c * CELL, 1), "y": round(ped_y + r * CELL, 1)}
          for c, r in sorted(cells, key=lambda t: (t[1], t[0]))]

    return {
        "slots": out, "px": px,
        "vb_w": vb_w, "vb_h": vb_h, "cx": cx,
        "ped_y": ped_y, "ped_w": ped_w, "ped_h": ped_h,
        "cell": CELL - CELL_GAP,
    }


def main():
    d = build()
    out, px = d["slots"], d["px"]
    stretch = [o["w"] / (len(o[k]) * ADV * o["f"]) for o in out for k in "ab"]
    print(f"{len(out)} slots · {len(px)} pixels · viewBox {d['vb_w']:.0f}x{d['vb_h']:.0f} "
          f"(ratio {d['vb_w'] / d['vb_h']:.3f}) · font "
          f"{min(o['f'] for o in out):.1f}-{max(o['f'] for o in out):.1f} · "
          f"stretch {min(stretch):.2f}-{max(stretch):.2f}")
    if max(stretch) > 1.6:
        print("  WARNING: a word is stretched past 1.6x and will look smeared")

    rows = ",\n  ".join(
        '{ x: %s, y: %s, w: %s, f: %s, a: "%s", b: "%s" }'
        % (o["x"], o["y"], o["w"], o["f"], o["a"], o["b"]) for o in out)
    pixels = ",\n  ".join("{ x: %s, y: %s }" % (p["x"], p["y"]) for p in px)

    ts = f'''/* zero-calligram-data.ts — GENERATED. Do not hand-edit.

   Source: prototypes/calligram/gen_zero.py — run it from the repo root
   after changing a word or a proportion. Every knob, and the reasoning
   behind each one, is documented there.

   THE WORDMARK AS AN OBJECT. A ZERO whose only substance is the
   vocabulary of the model, resting on a pedestal that spells TRUST in
   big pixels and stands on the hero's bottom edge.

   The zero is the scan lines of a superellipse ring: outer half-axes
   {A_OUT:.0f} x {B_OUT:.0f}, counter {A_IN:.0f} x {B_IN:.0f} (walls of
   {A_OUT - A_IN:.0f} against a {2 * A_IN:.0f}-wide hole), exponents
   {N_OUT} and {N_IN}, {ROW_H:.0f}px rows. Solving it here rather than in
   the browser means the shape cannot drift between renders.

   Each word is drawn with `textLength` set to its slot width, which is
   what makes the ring read as a letterform rather than as ragged type.
   `f` is the font size that puts the word's natural width near that
   target; it comes from the MEAN length of the two words in the slot,
   because one box has to hold both states without resizing
   mid-scramble. The ring is set in Geist Mono at {ADV} em advance.

   The pedestal is {len(px)} cells of {CELL:.0f} units on a
   {len(WORD) * GLYPH_W + len(WORD) - 1}-column grid, drawn {CELL - CELL_GAP:.1f}
   units square so a hairline of ground shows between them. It is
   {d["ped_w"]:.0f} wide against the zero's {2 * A_OUT:.0f}: a base
   narrower than what it carries reads as a stem rather than a plinth.
   ============================================================ */

export type CalligramSlot = {{
  /** centre of the word box, viewBox units */
  x: number;
  y: number;
  /** the box width the word is stretched to */
  w: number;
  /** font size chosen so the stretch stays gentle */
  f: number;
  /** resting word: the Zero Trust model's vocabulary */
  a: string;
  /** hovered word: who enforces it */
  b: string;
}};

/** Top-left of one pedestal pixel. */
export type CalligramPixel = {{ x: number; y: number }};

export const CALLIGRAM_VB = {{ w: {d["vb_w"]:.0f}, h: {d["vb_h"]:.0f} }} as const;

/** Side of one drawn pedestal pixel (the grid pitch less its hairline). */
export const CALLIGRAM_CELL = {d["cell"]:.1f};

export const CALLIGRAM_PIXELS: CalligramPixel[] = [
  {pixels},
];

export const CALLIGRAM_SLOTS: CalligramSlot[] = [
  {rows},
];
'''
    path = os.path.join(os.path.dirname(__file__), "..", "..", OUT)
    with io.open(os.path.normpath(path), "w", encoding="utf8", newline="") as fh:
        fh.write(ts)
    print("wrote", OUT)


if __name__ == "__main__":
    main()
