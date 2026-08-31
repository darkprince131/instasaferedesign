#!/usr/bin/env python3
"""
gen_trust_engine.py — "The Trust Engine" patent-machine SVG
InstaSafe redesign illustration set. Same visual language as
exploded-laptop-mono: bone line on near-black, iso matrix(0.866 0.42),
1px monoline, orange output accent, IBM Plex Mono data layer.

Patent-drawing conventions applied (researched):
 - broken-out section: freehand irregular break line, section ticks on
   the material side, no cutting-plane line
 - surface shading: discontinuous parallel strokes, light top-left
 - line weight: heavy silhouette, thin detail; hatching never impedes
   reference numerals or leaders
 - reference numerals (21 / 12 / 4) on thin dashed leaders with open
   circle terminators

Theming: every colour is var(--te-*, darkFallback).
Light values (drafting paper):
  --te-line:#4A4640  --te-dim:rgba(74,70,64,.4)  --te-grid:rgba(74,70,64,.06)
  --te-face:#EDE7DA  --te-deep:#E2DBCB  --te-accent:#D9430A
  --te-paper:#FBF6E9 --te-bg:#F4EFE4
"""
import math, random

random.seed(11)

W, H = 1680, 960
CO = math.cos(math.radians(30))          # 0.8660
SI = 0.42                                # matched to laptop asset
OX, OY = 733.0, 555.0

LINE   = "var(--te-line,#B9AE9C)"
DIM    = "var(--te-dim,rgba(185,174,156,0.38))"
FAINT  = "var(--te-faint,rgba(185,174,156,0.16))"
GRID   = "var(--te-grid,rgba(185,174,156,0.04))"
FACE   = "var(--te-face,#15161A)"
DEEP   = "var(--te-deep,#0B0C0F)"
ACC    = "var(--te-accent,#FF5C1A)"
PAPER  = "var(--te-paper,#E7DCC6)"
GLASS  = "var(--te-glass,rgba(185,174,156,0.05))"
GHOST  = "var(--te-ghost,rgba(14,15,17,0.72))"
ENGR   = "var(--te-engrave,#9A9284)"
HILITE = "var(--te-hi,rgba(235,227,210,0.85))"
SHAD   = "var(--te-shadow,rgba(0,0,0,0.55))"
M0, M1, M2 = "var(--te-m0,#191B1F)", "var(--te-m1,#262930)", "var(--te-m2,#3C4049)"
BG     = "var(--te-bg,#0E0F11)"
FONT   = "IBM Plex Mono, ui-monospace, monospace"

def P(u, v, h, ox=OX, oy=OY):
    return (ox + (u - v) * CO, oy + (u + v) * SI - h)

def fmt(p):  return f"{p[0]:.1f} {p[1]:.1f}"

def poly(pts, fill="none", stroke=LINE, w=1.0, op=1.0, close=True, dash=None, cap="round"):
    d = "M " + " L ".join(fmt(p) for p in pts) + (" Z" if close else "")
    dd = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{w}" '
            f'stroke-opacity="{op}" stroke-linecap="{cap}" stroke-linejoin="round"{dd}/>')

def line(a, b, stroke=LINE, w=1.0, op=1.0, dash=None):
    dd = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<path d="M {fmt(a)} L {fmt(b)}" stroke="{stroke}" stroke-width="{w}" '
            f'stroke-opacity="{op}" stroke-linecap="round" fill="none"{dd}/>')

def circ(c, r, fill="none", stroke=LINE, w=1.0, op=1.0):
    return (f'<circle cx="{c[0]:.1f}" cy="{c[1]:.1f}" r="{r}" fill="{fill}" '
            f'stroke="{stroke}" stroke-width="{w}" stroke-opacity="{op}"/>')

def txt(x, y, s, size=14, fill=LINE, op=1.0, ls=2, anchor="start", weight="normal"):
    return (f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{fill}" '
            f'fill-opacity="{op}" letter-spacing="{ls}" text-anchor="{anchor}" '
            f'font-weight="{weight}">{s}</text>')

# plane transform matrices -------------------------------------------------
def m_front(cx, cy):   # x -> U(right-down), y -> screen down   (U,H face)
    return f"matrix({CO:.4f} {SI:.4f} 0 1 {cx:.1f} {cy:.1f})"
def m_side(cx, cy):    # x -> V(left-down), y -> screen down    (V,H face)
    return f"matrix({-CO:.4f} {SI:.4f} 0 1 {cx:.1f} {cy:.1f})"
def m_flat(cx, cy):    # x -> U, y -> V                          (U,V top)
    return f"matrix({CO:.4f} {SI:.4f} {-CO:.4f} {SI:.4f} {cx:.1f} {cy:.1f})"
def m_wheel(cx, cy):   # gear plane: x -> V, y -> up             (V,H)
    return f"matrix({-CO:.4f} {SI:.4f} 0 -1 {cx:.1f} {cy:.1f})"

S = []  # svg body

# --------------------------------------------------------------- sheet ---
S.append(f'<rect width="{W}" height="{H}" fill="{BG}"/>')
g = "M " + " M ".join([f"{x} 0 V {H}" for x in range(0, W + 1, 80)] +
                      [f"0 {y} H {W}" for y in range(0, H + 1, 80)])
S.append(f'<path d="{g}" stroke="{GRID}" stroke-width="1" fill="none"/>')

# ------------------------------------------------------------- hoppers ---
GEARS = [   # (u, h, r, teeth, big) — gear screen centre = P(u, 65, h)
    ( 95, 330, 48, 14, True),
    (178, 272, 42, 13, True),
    (112, 205, 44, 13, True),
    ( 75, 140, 34, 11, True),
    ( 60,  70, 22,  9, False),
    (162, 352, 16,  8, False),
    ( 30, 255, 15,  8, False),
    (300, 250, 58, 16, True),
    (430, 300, 40, 12, True),
    (380, 120, 44, 13, True),
    (330, 380, 20,  9, False),
]
LABELS = ["IDENTITY", "DEVICE", "PLACE", "TIME", "RISK"]
ANCHOR_X = [416, 456, 478, 498, 518]
HOPPERS = []
for i in range(5):
    gu, gh = GEARS[i][0], GEARS[i][1]
    gc = P(gu, 65, gh)
    t = (gc[0] - ANCHOR_X[i]) / CO
    HOPPERS.append((ANCHOR_X[i], gc[1] - SI * t, LABELS[i], gc))
HOP_L, HOP_WT, HOP_WB, HOP_HT, HOP_HB = 100, 86, 48, 42, -18

def LP(ax, ay, du, dv, dh):
    return (ax + (du - dv) * CO, ay + (du + dv) * SI - dh)

hopper_svg, shaft_in_svg, label_svg = [], [], []
SLOPE = SI / CO
for i, (ax, ay, lab, gcen) in enumerate(HOPPERS):
    wt, wb = HOP_WT / 2, HOP_WB / 2
    L = HOP_L
    # corners: T top rect, B bottom rect (taper both in u and v)
    Trf, Trb = LP(ax,ay,0,wt,HOP_HT),  LP(ax,ay,0,-wt,HOP_HT)
    Tlf, Tlb = LP(ax,ay,-L,wt,HOP_HT), LP(ax,ay,-L,-wt,HOP_HT)
    Brf, Brb = LP(ax,ay,-10,wb,HOP_HB),  LP(ax,ay,-10,-wb,HOP_HB)
    Blf, Blb = LP(ax,ay,-L+16,wb,HOP_HB),LP(ax,ay,-L+16,-wb,HOP_HB)
    gg = [f'<g id="te-hopper-{i+1}">']
    # hidden back edges
    gg.append(line(Tlb, Blb, DIM, 0.7, 0.5))
    # right end face
    gg.append(poly([Trb, Trf, Brf, Brb], fill=GLASS, w=1.1))
    # front face
    gg.append(poly([Tlf, Trf, Brf, Blf], fill=GLASS, w=1.1))
    # rim: inner opening
    ins = 9
    Irf, Irb = LP(ax,ay,-ins,wt-ins,HOP_HT), LP(ax,ay,-ins,-wt+ins,HOP_HT)
    Ilf, Ilb = LP(ax,ay,-L+ins,wt-ins,HOP_HT),LP(ax,ay,-L+ins,-wt+ins,HOP_HT)
    gg.append(poly([Trb, Trf, Tlf, Tlb], fill=GLASS, w=1.4))        # outer rim
    gg.append(poly([Irb, Irf, Ilf, Ilb], fill=GHOST, w=0.9, op=0.9))# opening
    # interior hatch (vertical shading in the mouth)
    hh = []
    for k in range(1, 8):
        t = k / 8
        a = (Ilb[0]+(Irb[0]-Ilb[0])*t, Ilb[1]+(Irb[1]-Ilb[1])*t)
        hh.append(f"M {a[0]:.1f} {a[1]:.1f} l 0 {10+6*math.sin(k):.1f}")
    gg.append(f'<path d="{" ".join(hh)}" stroke="{DIM}" stroke-width="0.7" '
              f'stroke-opacity="0.55" fill="none"/>')
    # rim-to-mouth corner ties
    for a, b in [(Trf,Irf),(Tlf,Ilf),(Trb,Irb)]:
        gg.append(line(a, b, LINE, 0.7, 0.6))
    # front-face heavier silhouette
    gg.append(poly([Tlf, Trf, Brf, Blf], w=1.6, close=True))
    # rivets on front face
    for t in (0.22, 0.5, 0.78):
        rp = (Tlf[0]+(Trf[0]-Tlf[0])*t, Tlf[1]+(Trf[1]-Tlf[1])*t + 12)
        gg.append(circ(rp, 2.4, stroke=LINE, w=0.8, op=0.7))
    # leader anchor hole
    hole = LP(ax, ay, -L + 24, wt - 12, 30)
    gg.append(circ(hole, 3.6, stroke=LINE, w=1.0, op=0.9))
    # coupling + shaft stub
    gg.append(f'<g transform="{m_wheel(*LP(ax,ay,6,0,14))}">'
              + f'<circle r="11" fill="{GLASS}" stroke="{LINE}" stroke-width="1.1"/></g>')
    gg.append(f'<g transform="{m_wheel(*LP(ax,ay,15,0,14))}">'
              + f'<circle r="7.5" fill="{GLASS}" stroke="{LINE}" stroke-width="1.0"/></g>')
    gg.append('</g>')
    hopper_svg.append("\n".join(gg))
    # shaft: coupling -> gear centre, split at the housing edge so the
    # outer run can interleave beneath later hoppers
    s0 = LP(ax, ay, 15, 0, 14)
    sm1 = (649.0, s0[1] + (649.0 - s0[0]) * SLOPE)
    sm2 = (649.0, s0[1] + (649.0 - s0[0]) * SLOPE)
    s1 = gcen
    pp = (-SI, CO)  # perpendicular
    outer = []
    for off in (-3.0, 3.0):
        outer.append(line((s0[0]+pp[0]*off, s0[1]+pp[1]*off),
                          (sm1[0]+pp[0]*off, sm1[1]+pp[1]*off), LINE, 1.0, 0.9))
        shaft_in_svg.append(line((sm2[0]+pp[0]*off, sm2[1]+pp[1]*off),
                                 (s1[0]+pp[0]*off, s1[1]+pp[1]*off), LINE, 1.0, 0.9))
    outer.append(line(s0, sm1, DIM, 0.6, 0.5, dash="3 6"))
    shaft_in_svg.append(line(sm2, s1, DIM, 0.6, 0.5, dash="3 6"))
    hopper_svg.append("\n".join(outer))
    # label box + dashed leader
    bw = len(lab) * 12.2 + 26
    bx1 = ax - 130; bx0 = bx1 - bw; by = ay - 62
    label_svg.append(f'<rect x="{bx0}" y="{by-22}" width="{bw}" height="33" '
                     f'fill="{BG}" stroke="{LINE}" stroke-width="1.1"/>')
    label_svg.append(txt(bx0 + 13, by + 1, lab, 17, LINE, 0.95, 2.5))
    label_svg.append(line((bx1, by - 5), (hole[0]-5, hole[1]-1), LINE, 1.0, 0.75, dash="5 6"))

# ------------------------------------------------------------- housing ---
A, B, C = 520, 130, 440            # extents along U, V, H
F0 = P(0, B, C)                    # front face top-left on screen
TOPO = P(0, 0, C)                  # top face origin
SIDEO = P(A, 0, C)                 # right end face origin

# cutaway hole — irregular freehand blob in FRONT-FACE coords (x=u, y=C-h)
hole_ctr, hrx, hry = (182, 178), 142, 148
hole_pts = []
for k in range(16):
    a = 2 * math.pi * k / 16
    rr = 1.0 + random.uniform(-0.14, 0.14)
    hole_pts.append((hole_ctr[0] + hrx * rr * math.cos(a),
                     hole_ctr[1] + hry * rr * math.sin(a)))
def face_pt(fx, fy):               # face coords -> screen
    return (F0[0] + CO * fx, F0[1] + SI * fx + fy)
hole_scr = [face_pt(*p) for p in hole_pts]
hole_d = "M " + " L ".join(fmt(p) for p in hole_scr) + " Z"

S.append(f'''<defs>
<linearGradient id="te-lg-flange" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="{M2}"/><stop offset="0.5" stop-color="{M1}"/><stop offset="1" stop-color="{M0}"/>
</linearGradient>
<radialGradient id="te-rg-plate" cx="0.42" cy="0.38" r="0.75">
<stop offset="0" stop-color="{M2}"/><stop offset="0.55" stop-color="{M1}"/><stop offset="1" stop-color="{M0}"/>
</radialGradient>
<path id="te-arc-top" d="M -86 0 A 86 86 0 0 1 86 0" fill="none"/>
</defs>''')

# back wall (visible through the glass housing) + phantom hidden edges
S.append(poly([P(0,0,0),P(A,0,0),P(A,0,C),P(0,0,C)], fill=GLASS, w=0.9, op=0.55))
S.append(line(P(0,0,0), P(0,B,0), DIM, 0.8, 0.5, dash="4 7"))
S.append(line(P(0,0,0), P(0,0,C), DIM, 0.8, 0.5, dash="4 7"))
S.append(line(P(0,0,0), P(A,0,0), DIM, 0.8, 0.5, dash="4 7"))

# base slab (L-shaped, notched under the press) -------------------------
S.append(poly([P(-34,0,0),P(742,0,0),P(742,96,0),P(560,96,0),P(560,146,0),P(-34,146,0)],
              fill=FACE, w=1.0, op=0.85))                             # slab top
S.append(poly([P(-34,146,-28),P(560,146,-28),P(560,146,0),P(-34,146,0)],
              fill=FACE, w=1.6))                                      # front L
S.append(poly([P(560,96,-28),P(560,146,-28),P(560,146,0),P(560,96,0)],
              fill=FACE, w=1.3))                                      # notch step
S.append(poly([P(560,96,-28),P(742,96,-28),P(742,96,0),P(560,96,0)],
              fill=FACE, w=1.6))                                      # front R
S.append(poly([P(742,0,-28),P(742,96,-28),P(742,96,0),P(742,0,0)],
              fill=FACE, w=1.3))                                      # right end

# hoppers + shafts (shafts get occluded by the housing face later)
S += hopper_svg

S.append('<g id="te-shafts">' + "\n".join(shaft_in_svg) + '</g>')

# interior shaft continuations + gear train, clipped to the hole
def gear_2d(r, n):
    r0, r1 = r, r + 9
    pts = []
    for k in range(n):
        a = 2 * math.pi * k / n
        w0, w1 = math.pi / n * 0.62, math.pi / n * 0.20
        for ang, rr in ((a - w0, r0), (a - w1, r1), (a + w1, r1), (a + w0, r0)):
            pts.append((rr * math.cos(ang), rr * math.sin(ang)))
    return "M " + " L ".join(f"{p[0]:.1f} {p[1]:.1f}" for p in pts) + " Z"

gsvg = ['<g id="te-gears">']
for gi, (u, h, r, n, big) in enumerate(GEARS):
    c = P(u, 65, h)
    d = gear_2d(r, n)
    body = []
    if gi >= 5:   # pinions / idlers without hopper shafts: short axle stub
        a0 = (c[0] - CO * 60, c[1] - SI * 60)
        a1 = (c[0] + CO * 60, c[1] + SI * 60)
        body.append(line(a0, a1, DIM, 1.0, 0.55))
    if big:       # thickness: dim back copy offset along -U
        bx, by = c[0] - CO * 10, c[1] - SI * 10
        body.append(f'<g transform="{m_wheel(bx, by)}">'
                    f'<path d="{d}" fill="{GHOST}" stroke="{DIM}" stroke-width="0.9"/></g>')
    body.append(f'<g transform="{m_wheel(*c)}">')
    body.append(f'<path d="{d}" fill="{GHOST}" stroke="{LINE}" stroke-width="1.2" stroke-linejoin="round"/>')
    body.append(f'<circle r="{r-7}" fill="none" stroke="{DIM}" stroke-width="0.6"/>')
    if big:
        for sk in range(4):
            a = math.pi / 4 + sk * math.pi / 2
            body.append(f'<path d="M {11*math.cos(a):.1f} {11*math.sin(a):.1f} '
                        f'L {(r-10)*math.cos(a):.1f} {(r-10)*math.sin(a):.1f}" '
                        f'stroke="{DIM}" stroke-width="0.8" fill="none"/>')
    body.append(f'<circle r="10" fill="{GHOST}" stroke="{LINE}" stroke-width="1.0"/>')
    body.append(f'<circle r="3.6" fill="none" stroke="{LINE}" stroke-width="0.9"/>')
    body.append('</g>')
    gsvg.append("".join(body))
gsvg.append('</g>')
S.append("\n".join(gsvg))

# housing right end face -----------------------------------------------
side = [f'<g transform="{m_side(*SIDEO)}" id="te-endface">']
side.append(f'<path d="M 0 0 L {B} 0 L {B} {C} L 0 {C} Z" fill="{GLASS}" '
            f'stroke="{LINE}" stroke-width="1.8" stroke-linejoin="round"/>')
side.append(f'<circle cx="65" cy="250" r="27" fill="{FACE}" stroke="{LINE}" stroke-width="1.2"/>')
side.append(f'<circle cx="65" cy="250" r="13" fill="{GHOST}" stroke="{LINE}" stroke-width="0.9"/>')
side.append('</g>')
S.append("\n".join(side))

# housing top face ------------------------------------------------------
top = [f'<g transform="{m_flat(*TOPO)}" id="te-topface">']
top.append(f'<path d="M 0 0 L {A} 0 L {A} {B} L 0 {B} Z" fill="{GLASS}" '
           f'stroke="{LINE}" stroke-width="1.6" stroke-linejoin="round"/>')
top.append(f'<rect x="86" y="18" width="342" height="96" rx="8" fill="{GLASS}" '
           f'stroke="{LINE}" stroke-width="1.1"/>')
for gx, ang in ((150, 208), (256, 244), (362, 292)):
    gl = [f'<g transform="translate({gx} 66)">']
    gl.append(f'<circle r="31" fill="{FACE}" stroke="{LINE}" stroke-width="1.2"/>')
    gl.append(f'<circle r="25" fill="none" stroke="{DIM}" stroke-width="0.6"/>')
    tk = " ".join(f"M {25*math.cos(math.radians(a)):.1f} {25*math.sin(math.radians(a)):.1f} "
                  f"L {20*math.cos(math.radians(a)):.1f} {20*math.sin(math.radians(a)):.1f}"
                  for a in range(120, 421, 30))
    gl.append(f'<path d="{tk}" stroke="{DIM}" stroke-width="0.8" fill="none"/>')
    gl.append(f'<path d="M 0 0 L {19*math.cos(math.radians(ang)):.1f} '
              f'{19*math.sin(math.radians(ang)):.1f}" stroke="{LINE}" stroke-width="1.3"/>')
    gl.append(f'<circle r="2.6" fill="{FACE}" stroke="{LINE}" stroke-width="0.9"/>')
    gl.append('</g>')
    top.append("".join(gl))
for bx, by in ((66, 24), (450, 24), (66, 108), (450, 108), (498, 66)):
    top.append(f'<circle cx="{bx}" cy="{by}" r="4.5" fill="none" stroke="{LINE}" stroke-width="0.9"/>')
    top.append(f'<path d="M {bx-3} {by} L {bx+3} {by}" stroke="{LINE}" stroke-width="0.8" stroke-opacity="0.7"/>')
top.append('</g>')
S.append("\n".join(top))

# housing front face — glass panel
front = [f'<g id="te-frontface">']
outer = [face_pt(0,0), face_pt(A,0), face_pt(A,C), face_pt(0,C)]
outer_d = "M " + " L ".join(fmt(p) for p in outer) + " Z"
front.append(f'<path d="{outer_d}" fill="{GLASS}" stroke="{LINE}" stroke-width="1.9" stroke-linejoin="round"/>')
ins = 13
inner = [face_pt(ins,ins), face_pt(A-ins,ins), face_pt(A-ins,C-ins), face_pt(ins,C-ins)]
front.append(poly(inner, w=0.7, op=0.45))
riv = []
for fy in range(58, 420, 62):
    riv.append((A-24, fy))
    riv.append((24, fy))
for (fx, fy) in riv:
    p = face_pt(fx, fy)
    front.append(circ(p, 3.2, stroke=LINE, w=0.9, op=0.85))
npx, npy = face_pt(346, 396)
front.append(f'<g transform="{m_front(npx, npy)}">'
             f'<rect x="0" y="0" width="132" height="26" fill="{FACE}" stroke="{LINE}" stroke-width="0.9"/>'
             f'<text x="66" y="17" font-size="11" fill="{LINE}" fill-opacity="0.85" '
             f'letter-spacing="2" text-anchor="middle">TYPE ZT-5</text></g>')
front.append('</g>')
S.append("\n".join(front))

# evaluation chamber — solid machined core (izmechanism finishing)
CH = face_pt(310, 172)
S.append(f'<g transform="{m_front(CH[0]+8, CH[1]-4)}">'
         f'<circle r="157" fill="none" stroke="{DIM}" stroke-width="1.0"/></g>')
ch = [f'<g transform="{m_front(*CH)}" id="te-chamber">']
ch.append(f'<circle r="150" fill="url(#te-lg-flange)" stroke="{LINE}" stroke-width="1.9"/>')
ch.append(f'<circle r="147" fill="none" stroke="{HILITE}" stroke-width="0.7" stroke-opacity="0.5"/>')
for rr in range(122, 145, 4):                       # brushed flange guilloche
    ch.append(f'<circle r="{rr}" fill="none" stroke="{ENGR}" stroke-width="0.4" stroke-opacity="0.4"/>')
for k in range(12):                                 # bolt circle
    a = 2*math.pi*k/12 + math.pi/12
    bx, by = 136*math.cos(a), 136*math.sin(a)
    ch.append(f'<circle cx="{bx:.1f}" cy="{by:.1f}" r="5.4" fill="{M0}" stroke="{ENGR}" stroke-width="0.9"/>')
    ch.append(f'<path d="M {bx-3.2:.1f} {by:.1f} L {bx+3.2:.1f} {by:.1f}" '
              f'stroke="{ENGR}" stroke-width="0.8" '
              f'transform="rotate({math.degrees(a)+45:.0f} {bx:.1f} {by:.1f})"/>')
ch.append(f'<circle r="118" fill="none" stroke="{HILITE}" stroke-width="1.3"/>')   # polished bevel
ch.append(f'<circle r="114" fill="none" stroke="{SHAD}" stroke-width="1.6"/>')     # recess occlusion
ch.append(f'<circle r="104" fill="url(#te-rg-plate)" stroke="{LINE}" stroke-width="1.1"/>')
ch.append(f'<circle r="101" fill="none" stroke="{SHAD}" stroke-width="1.2"/>')
ch.append(f'<text font-size="15.5" fill="{ENGR}" letter-spacing="3.2" font-weight="500">'
          f'<textPath href="#te-arc-top" startOffset="50%" text-anchor="middle">'
          f'EVALUATION CHAMBER</textPath></text>')
for aa in (200, 340):                               # arc-end separators
    px, py = 86*math.cos(math.radians(aa)), 86*math.sin(math.radians(aa))
    ch.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="2.2" fill="{ENGR}"/>')
for rr in range(52, 71, 4):                         # calm ring
    ch.append(f'<circle r="{rr}" fill="none" stroke="{ENGR}" stroke-width="0.35" stroke-opacity="0.5"/>')
# ---- logo slot: PLACEHOLDER — replace with the InstaSafe mark path from the
# repo logo SVG (render engrave over 1px hilite offset copy = recessed).
mark = ("M 0 -30 L 25 -18 L 25 4 Q 25 22 0 31 Q -25 22 -25 4 L -25 -18 Z "
        "M 0 -12 A 8 8 0 1 1 -0.1 -12 Z M -3 -6 L 3 -6 L 2 8 L -2 8 Z")
ch.append(f'<g id="te-logo">'
          f'<path d="{mark}" transform="translate(0 1.4)" fill="none" '
          f'stroke="{HILITE}" stroke-width="0.9" stroke-opacity="0.55" fill-rule="evenodd"/>'
          f'<path d="{mark}" fill="none" stroke="{ENGR}" stroke-width="1.5" '
          f'stroke-linejoin="round" fill-rule="evenodd"/></g>')
sp0 = (126*math.cos(math.radians(200)), 126*math.sin(math.radians(200)))
sp1 = (126*math.cos(math.radians(320)), 126*math.sin(math.radians(320)))
ch.append(f'<path d="M {sp0[0]:.1f} {sp0[1]:.1f} A 126 126 0 0 1 {sp1[0]:.1f} {sp1[1]:.1f}" '
          f'fill="none" stroke="{HILITE}" stroke-width="10" stroke-opacity="0.22" stroke-linecap="round"/>')
ch.append('</g>')
S.append("\n".join(ch))

# output rail + stamp press (accent) ------------------------------------
RS = P(520, 65, 190)                 # rail start at end-face boss
SA = P(690, 65, 190)                 # stamp anchor (rail meets head)
pp = (-SI, CO)
for off in (-4.0, 4.0):
    S.append(line((RS[0]+pp[0]*off, RS[1]+pp[1]*off),
                  (SA[0]+pp[0]*off, SA[1]+pp[1]*off), LINE, 1.1))
S.append(line(RS, SA, DIM, 0.6, 0.5, dash="3 6"))

def SL(du, dv, dh):                  # local iso around stamp anchor
    return (SA[0] + (du - dv) * CO, SA[1] + (du + dv) * SI - dh)

def acc_box(u0,u1,v0,v1,h0,h1,w=1.4):
    out = []
    out.append(poly([SL(u0,v0,h1),SL(u1,v0,h1),SL(u1,v1,h1),SL(u0,v1,h1)],
                    fill=FACE, stroke=ACC, w=w))                      # top
    out.append(poly([SL(u0,v1,h1),SL(u1,v1,h1),SL(u1,v1,h0),SL(u0,v1,h0)],
                    fill=FACE, stroke=ACC, w=w))                      # front
    out.append(poly([SL(u1,v0,h1),SL(u1,v1,h1),SL(u1,v1,h0),SL(u1,v0,h0)],
                    fill=FACE, stroke=ACC, w=w))                      # right
    return out

stamp = ['<g id="te-stamp">']
stamp += acc_box(-56, 82, -60, 68, -74, -38, 1.5)      # platen / anvil
stamp += acc_box(-46,-28, -18, 34, -38, 92, 1.2)       # left post
stamp += acc_box( 56, 74, -18, 34, -38, 92, 1.2)       # right post
stamp += acc_box(-22, 50, -44, 60,  -6, 62, 1.5)       # head block
stamp += acc_box(-52, 80, -22, 38,  92, 118, 1.3)      # crossbar
# ALLOW plate on the head, front face
pf = SL(-14, 60, 50)
stamp.append(f'<g transform="{m_front(*pf)}">'
             f'<rect x="0" y="0" width="62" height="40" fill="{FACE}" stroke="{ACC}" stroke-width="1.5"/>'
             f'<rect x="4" y="4" width="54" height="32" fill="none" stroke="{ACC}" stroke-width="0.7"/>'
             f'<text x="31" y="25" font-size="11.5" fill="{ACC}" letter-spacing="1.2" '
             f'text-anchor="middle" font-weight="bold">ALLOW</text></g>')
# lever on the crossbar: pivot + arm + ball
pv = SL(14, 8, 118)
stamp.append(circ(pv, 6.5, fill=FACE, stroke=ACC, w=1.5))
ball = (pv[0] + 10, pv[1] - 60)
stamp.append(line((pv[0], pv[1]-5), ball, ACC, 2.4))
stamp.append(circ(ball, 9.5, fill=FACE, stroke=ACC, w=1.8))
# tray sliding out at platen-top level
tray = [SL(86,-44,-38), SL(256,-44,-38), SL(256,64,-38), SL(86,64,-38)]
stamp.append(poly(tray, fill=FACE, stroke=ACC, w=1.5))
stamp.append(line(SL(86,-44,-30), SL(256,-44,-30), ACC, 1.0, 0.8))    # rails
stamp.append(line(SL(86, 64,-30), SL(256, 64,-30), ACC, 1.0, 0.8))
stamp.append(line(SL(256,-44,-30), SL(256,-44,-38), ACC, 1.0, 0.8))
stamp.append(line(SL(256, 64,-30), SL(256, 64,-38), ACC, 1.0, 0.8))
# ticket on the tray, stamped ALLOW
tc = SL(172, 10, -38)
stamp.append(f'<g transform="{m_flat(*tc)}">'
             f'<rect x="-60" y="-36" width="120" height="72" rx="7" fill="{PAPER}" '
             f'stroke="var(--te-ink,#3A362E)" stroke-width="1.0"/>'
             f'<path d="M -44 -36 L -44 36" stroke="var(--te-ink,#3A362E)" '
             f'stroke-width="0.8" stroke-dasharray="3 5" stroke-opacity="0.6"/>'
             f'<g transform="rotate(-8)">'
             f'<rect x="-38" y="-19" width="86" height="38" rx="5" fill="none" '
             f'stroke="{ACC}" stroke-width="2.2"/>'
             f'<rect x="-34" y="-15" width="78" height="30" rx="4" fill="none" '
             f'stroke="{ACC}" stroke-width="0.8"/>'
             f'<text x="5" y="6" font-size="16" fill="{ACC}" letter-spacing="2" '
             f'text-anchor="middle" font-weight="bold">ALLOW</text></g></g>')
stamp.append('</g>')
S.append("\n".join(stamp))

# reference numerals 21 / 12 / 4 ----------------------------------------
def ref(num, nx, ny, tx, ty, elbow=None):
    o = []
    pts = [(nx-14, ny-6)] + ([elbow] if elbow else []) + [(tx, ty)]
    d = "M " + " L ".join(fmt(p) for p in pts)
    o.append(f'<path d="{d}" stroke="{LINE}" stroke-width="1.0" stroke-opacity="0.8" '
             f'fill="none" stroke-dasharray="6 6" stroke-linecap="round"/>')
    o.append(circ((tx, ty), 4.2, stroke=LINE, w=1.1, op=0.9))
    o.append(txt(nx, ny, num, 26, LINE, 0.95, 1))
    return "\n".join(o)

# sheet furniture --------------------------------------------------------
for (cx, cy, sx, sy) in ((30,30,1,1),(1650,30,-1,1),(30,930,1,-1),(1650,930,-1,-1)):
    S.append(f'<path d="M {cx} {cy+18*sy} L {cx} {cy} L {cx+18*sx} {cy}" '
             f'stroke="{DIM}" stroke-width="1.1" fill="none"/>')
# labels last so leaders sit above everything
S += label_svg

tokens = ("<!-- theme tokens (dark values inline as fallbacks). Light overrides, prefix each with dash-dash:\n"
 "  te-line:#4A4640; te-dim:rgba(74,70,64,.4); te-faint:rgba(74,70,64,.16);\n"
 "  te-grid:rgba(74,70,64,.06); te-face:#EDE7DA; te-deep:#E2DBCB;\n"
 "  te-accent:#D9430A; te-paper:#FBF6E9; te-bg:#F4EFE4; te-ink:#3A362E;\n"
 "  te-glass:rgba(74,70,64,.05); te-ghost:rgba(244,239,228,.72); te-engrave:#7F8288;\n"
 "  te-hi:#FFFFFF; te-shadow:rgba(0,0,0,.22); te-m0:#C7CACF; te-m1:#D8DADD; te-m2:#EDEFF1 -->")
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
       f'font-family="{FONT}">\n' + tokens + "\n" + "\n".join(S) + "\n</svg>")
open("/home/claude/trust-engine.svg", "w").write(svg)
print("written", len(svg), "bytes")
