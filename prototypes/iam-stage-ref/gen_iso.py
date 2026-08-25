"""Isometric scene generator — matches the EPS reference family.

Projection: true isometric, 30 deg.
    sx = (x - y) * cos30 ;  sy = (x + y) * sin30 - z
Units are centimetres. Person faces +x. Viewer sits in the (+x,+y) octant, so
the visible vertical faces of any box are +x (screen right) and +y (screen left).

Figure method: joints are 3D points. They are projected, THEN the same
spline-offset limb() runs in screen space. One skeleton drives every pose.
"""
import math

C30=math.cos(math.radians(30)); S30=0.5
S=2.55            # px per cm
OX,OY=470,392     # screen origin for world (0,0,0)

def iso(p):
    x,y,z=p
    return (OX+(x-y)*C30*S, OY+((x+y)*S30-z)*S)

# ---------- tones ----------
def T(name): return f"var(--il-{name})"

def poly(pts,fill,extra=""):
    d="M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in pts)+"Z"
    return f'<path d="{d}" fill="{fill}"{extra}/>'

def box(x0,x1,y0,y1,z0,z1,top,left,right,extra=""):
    """left = +y face (screen left), right = +x face (screen right)."""
    p=lambda x,y,z: iso((x,y,z))
    out=[]
    out.append(poly([p(x0,y0,z1),p(x1,y0,z1),p(x1,y1,z1),p(x0,y1,z1)],top,extra))     # top
    out.append(poly([p(x0,y1,z1),p(x1,y1,z1),p(x1,y1,z0),p(x0,y1,z0)],left,extra))    # +y
    out.append(poly([p(x1,y0,z1),p(x1,y1,z1),p(x1,y1,z0),p(x1,y0,z0)],right,extra))   # +x
    return "".join(out)

def plate(x0,x1,y0,y1,z,h,top,side_l,side_r):
    return box(x0,x1,y0,y1,z-h,z,top,side_l,side_r)

# ---------- spline limb (screen space) ----------
def catmull(pts,n=40):
    P=[pts[0]]+list(pts)+[pts[-1]]; out=[]
    for i in range(1,len(P)-2):
        p0,p1,p2,p3=P[i-1],P[i],P[i+1],P[i+2]
        for k in range(n):
            t=k/n; t2=t*t; t3=t2*t
            out.append((0.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
                        0.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)))
    out.append(pts[-1]); return out

def limb(joints3d,w0,w1,fill,bulge=0.0,shade=None,extra="",wfn=None,shade_dir='down'):
    """joints3d: list of 3D points. Projected, then offset into one closed path."""
    c=catmull([iso(j) for j in joints3d]); N=len(c); L=[];R=[]
    for i,(x,y) in enumerate(c):
        t=i/(N-1)
        a=c[max(i-1,0)]; b=c[min(i+1,N-1)]
        dx,dy=b[0]-a[0],b[1]-a[1]; d=math.hypot(dx,dy) or 1; nx,ny=-dy/d,dx/d
        w=(wfn(t) if wfn else w0+(w1-w0)*(t*t*(3-2*t))+bulge*math.sin(math.pi*t))*S
        L.append((x+nx*w/2,y+ny*w/2)); R.append((x-nx*w/2,y-ny*w/2))
    f=lambda p:f"{p[0]:.1f} {p[1]:.1f}"
    cap=lambda Q,r:f" A{r*S/2:.1f} {r*S/2:.1f} 0 0 1 {f(Q)}"
    d=("M"+" L".join(f(p) for p in L)+cap(R[-1],w1)+" L"+" L".join(f(p) for p in R[::-1])+cap(L[0],w0)+"Z")
    out=f'<path d="{d}" fill="{fill}"{extra}/>'
    if shade:   # underside band (screen-lower half)
        band=[]
        for i,(x,y) in enumerate(c):
            t=i/(N-1)
            a=c[max(i-1,0)]; b=c[min(i+1,N-1)]
            dx,dy=b[0]-a[0],b[1]-a[1]; dd=math.hypot(dx,dy) or 1; nx,ny=-dy/dd,dx/dd
            if shade_dir=='down':
                if ny<0: nx,ny=-nx,-ny
            else:
                if nx>0: nx,ny=-nx,-ny
            w=(wfn(t) if wfn else w0+(w1-w0)*(t*t*(3-2*t))+bulge*math.sin(math.pi*t))*S
            band.append(((x+nx*w*0.10,y+ny*w*0.10),(x+nx*w/2,y+ny*w/2)))
        inner=[p[0] for p in band]; outer=[p[1] for p in band]
        db="M"+" L".join(f(p) for p in inner+outer[::-1])+"Z"
        out+=f'<path d="{db}" fill="{shade}"{extra}/>'
    return out

# ================= SKELETON (cm, person faces +x, seated) =================
HIP   =(16,  0, 46)
CHEST =(24,  0, 84)
NECK  =(26,  0, 94)
HEAD  =(28,  0,108)
SH_N  =(23, 15, 86);  SH_F_=(23,-15, 86)     # N = near (screen left/front), F = far
ELB_N =(41, 17, 62);  ELB_F_=(40,-16, 62)
WRI_N =(62, 12, 77);  WRI_F_=(61,-13, 77)
KNE_N =(47, 13, 49);  KNE_F_=(46,-11, 49)
ANK_N =(51, 13,  7);  ANK_F_=(50,-11,  7)

ARM_N=[SH_N,(31,17,74),ELB_N,(52,15,68),WRI_N]
ARM_F=[SH_F_,(30,-16,74),ELB_F_,(51,-14,68),WRI_F_]
LEG_N=[HIP,(30,13,49),KNE_N,(51,13,30),ANK_N]
LEG_F=[HIP,(29,-11,49),KNE_F_,(50,-11,30),ANK_F_]

CL,CL2,CL3=T("cloth"),T("cloth-2"),T("cloth-3")
TR,TR2=T("trouser"),T("trouser-2")
SK,SK2=T("skin"),T("skin-2")
HR=T("hair"); SHOE=T("shoe")

def shoe(ank):
    x,y,z=ank
    return box(x-4,x+10,y-4.6,y+4.6,0,6.2,SHOE,T("shoe"),T("shoe"))+ \
           poly([iso((x-4,y-4.6,6.2)),iso((x+10,y-4.6,6.2)),iso((x+10,y+4.6,6.2)),iso((x-4,y+4.6,6.2))],T("shoe"))

def head_group():
    hx,hy=iso(HEAD); k=S
    g=[]
    # skull: 3/4 turned toward +x (screen right-down)
    g.append(f'<ellipse cx="{hx+2*k:.1f}" cy="{hy:.1f}" rx="{9.5*k:.1f}" ry="{11*k:.1f}" fill="{SK}" transform="rotate(8 {hx+2*k:.1f} {hy:.1f})"/>')
    # jaw / cheek shade on the far side
    g.append(f'<path d="M{hx-6*k:.1f} {hy-1*k:.1f}a{9.5*k:.1f} {11*k:.1f} 0 0 0 {13*k:.1f} {9*k:.1f}c-{5*k:.1f} {1.5*k:.1f} -{11*k:.1f}-{2*k:.1f} -{13*k:.1f}-{9*k:.1f}z" fill="{SK2}"/>')
    # ear
    g.append(f'<ellipse cx="{hx-6.5*k:.1f}" cy="{hy+1*k:.1f}" rx="{2*k:.1f}" ry="{2.8*k:.1f}" fill="{SK2}"/>')
    # hair cap wrapping the skull
    g.append(f'<path d="M{hx-7.4*k:.1f} {hy-1*k:.1f}c-{1.6*k:.1f}-{8*k:.1f} {3.4*k:.1f}-{13.5*k:.1f} {10.4*k:.1f}-{13*k:.1f}c{6.2*k:.1f} {0.4*k:.1f} {9.6*k:.1f} {4.6*k:.1f} {9.8*k:.1f} {9.6*k:.1f}c-{2.6*k:.1f}-{3.2*k:.1f} -{7*k:.1f}-{4.2*k:.1f} -{11*k:.1f}-{2.2*k:.1f}c-{3.8*k:.1f} {2*k:.1f} -{6.2*k:.1f} {5.2*k:.1f} -{7.2*k:.1f} {8.6*k:.1f}c-{0.8*k:.1f}-{1*k:.1f} -{1.4*k:.1f}-{2*k:.1f} -{2*k:.1f}-{3*k:.1f}z" fill="{HR}"/>')
    g.append(f'<path d="M{hx-4*k:.1f} {hy-12.5*k:.1f}c{3*k:.1f}-{2.5*k:.1f} {8*k:.1f}-{3*k:.1f} {11*k:.1f}-{1*k:.1f}c-{3*k:.1f} 0 -{6*k:.1f} {1.5*k:.1f} -{8*k:.1f} {4*k:.1f}z" fill="{CL3}" opacity=".10"/>')
    # features (3/4, facing +x)
    g.append(f'<path d="M{hx+4*k:.1f} {hy-4.6*k:.1f}q{2*k:.1f}-{1*k:.1f} {4*k:.1f} 0" fill="none" stroke="{HR}" stroke-width="{0.9*k:.1f}" stroke-linecap="round"/>')
    g.append(f'<circle cx="{hx+7*k:.1f}" cy="{hy-1.6*k:.1f}" r="{0.95*k:.1f}" fill="{HR}"/>')
    g.append(f'<path d="M{hx+9.5*k:.1f} {hy-2.6*k:.1f}q{1.5*k:.1f} {2*k:.1f} {0.6*k:.1f} {4*k:.1f}" fill="none" stroke="{SK2}" stroke-width="{0.8*k:.1f}" stroke-linecap="round"/>')
    g.append(f'<path d="M{hx+5.5*k:.1f} {hy+4.4*k:.1f}q{2*k:.1f} {1.2*k:.1f} {4*k:.1f} 0" fill="none" stroke="{SK2}" stroke-width="{0.85*k:.1f}" stroke-linecap="round"/>')
    g.append(f'<circle cx="{hx+3.4*k:.1f}" cy="{hy+2.2*k:.1f}" r="{1.6*k:.1f}" fill="var(--il-blush)"/>')
    # glasses
    g.append(f'<g fill="none" stroke="var(--il-ink)" stroke-width="{0.7*k:.1f}" opacity=".8">'
             f'<circle cx="{hx+6.6*k:.1f}" cy="{hy-1.6*k:.1f}" r="{2.9*k:.1f}"/>'
             f'<path d="M{hx+9.5*k:.1f} {hy-1.6*k:.1f}h{1.3*k:.1f}"/>'
             f'<path d="M{hx+3.7*k:.1f} {hy-2.1*k:.1f}l-{4.6*k:.1f}-{0.8*k:.1f}"/></g>')
    return "".join(g)

def hull(pts3d,r=6):
    """Rounded convex-ish hull through projected 3D points, in order."""
    pts=[iso(p) for p in pts3d]
    n=len(pts); d=[]
    for i,(x,y) in enumerate(pts):
        px,py=pts[(i-1)%n]; nx_,ny_=pts[(i+1)%n]
        v1=(px-x,py-y); v2=(nx_-x,ny_-y)
        l1=math.hypot(*v1) or 1; l2=math.hypot(*v2) or 1
        rr=min(r*S,l1/2,l2/2)
        A=(x+v1[0]/l1*rr,y+v1[1]/l1*rr); B=(x+v2[0]/l2*rr,y+v2[1]/l2*rr)
        d.append((A,(x,y),B))
    out=f"M{d[0][2][0]:.1f} {d[0][2][1]:.1f}"
    for i in range(1,n+1):
        A,Cp,B=d[i%n]
        out+=f" L{A[0]:.1f} {A[1]:.1f} Q{Cp[0]:.1f} {Cp[1]:.1f} {B[0]:.1f} {B[1]:.1f}"
    return out+"Z"

def torso_paths():
    """Ribcage->pelvis mass: shoulders wider than hips, leaning forward."""
    hipL=(14, 15,44); hipR=(14,-15,44); hipFL=(30, 14,48); hipFR=(30,-14,48)
    shL =(20, 19,90); shR =(20,-19,90); shFL=(32, 17,86); shFR=(32,-17,86)
    body=hull([hipR,hipFR,shFR,shR,shL,shFL,hipFL,hipL],r=7)
    near=hull([hipFL,shFL,shL,hipL],r=6)      # +y face -> screen left, in shade
    return body,near

def person_back():
    """Everything drawn BEHIND the desk."""
    g=[]
    g.append(limb(LEG_F,18,10.5,TR2,bulge=1.2)); g.append(shoe(ANK_F_))
    g.append(limb(LEG_N,19,11,TR,bulge=1.4,shade=TR2)); g.append(shoe(ANK_N))
    def tw(t):
        return 30+16*math.sin(math.pi*min(t/0.72,1))**0.9 - 14*max(0,(t-0.72)/0.28)**1.2
    g.append(limb([HIP,(19,0,60),(23,0,76),CHEST,NECK],30,18,CL,wfn=tw,shade=CL2,shade_dir='left'))
    nx,ny=iso(NECK)
    g.append(f'<path d="M{nx-4.4*S:.1f} {ny+2.2*S:.1f}l{4.4*S:.1f} {4.2*S:.1f}l{4.6*S:.1f}-{3.6*S:.1f}l-{1*S:.1f}-{2.4*S:.1f}h-{7.4*S:.1f}z" fill="{CL3}"/>')
    g.append(limb([SH_F_,(30,-16,74),ELB_F_],13,9,CL2,bulge=.6))
    g.append(limb([SH_N,(31,17,74),ELB_N],14,9.5,CL,bulge=.8,shade=CL2))
    g.append(limb([(26,0,90),NECK],9,8.4,SK2))
    g.append(head_group())
    return "".join(g)

def person_front():
    """Forearms, hands and shoes — drawn IN FRONT of the desk."""
    g=[]
    g.append(limb([ELB_F_,(50,-14,70),(58,-13,77)],9,7.5,CL2))
    g.append(limb([ELB_N,(52,15,68),WRI_N],9.5,8,CL,shade=CL2))
    g.append(limb([(58,12,77),(62,12,77)],8.4,8.4,CL3))
    wx,wy=iso(WRI_N)
    g.append(f'<ellipse cx="{wx+2.2*S:.1f}" cy="{wy+0.6*S:.1f}" rx="{4.4*S:.1f}" ry="{3.2*S:.1f}" fill="{SK}" transform="rotate(-14 {wx+2.2*S:.1f} {wy+0.6*S:.1f})"/>')
    g.append(f'<path d="M{wx+0.4*S:.1f} {wy+2.2*S:.1f}q{3.6*S:.1f} {1.4*S:.1f} {6.2*S:.1f}-{0.6*S:.1f}q-{2.4*S:.1f} {2.6*S:.1f} -{6.2*S:.1f} {0.6*S:.1f}z" fill="{SK2}"/>')
    return "".join(g)

def person(prefix=""):
    g=[]
    # far leg + shoe
    g.append(limb(LEG_F,17,10,TR2,bulge=1.2))
    g.append(shoe(ANK_F_))
    # far arm
    g.append(limb(ARM_F,13,7.5,CL2,bulge=.6))
    # torso: rounded iso mass from hip to shoulders
    g.append(limb([HIP,(20,0,64),CHEST,NECK],26,17,CL,bulge=1.0,shade=CL2))
    # collar
    nx,ny=iso(NECK)
    g.append(f'<path d="M{nx-4.4*S:.1f} {ny+2.2*S:.1f}l{4.4*S:.1f} {4.2*S:.1f}l{4.6*S:.1f}-{3.6*S:.1f}l-{1*S:.1f}-{2.4*S:.1f}h-{7.4*S:.1f}z" fill="{CL3}"/>')
    # near leg + shoe
    g.append(limb(LEG_N,18,10.5,TR,bulge=1.4,shade=TR2))
    g.append(shoe(ANK_N))
    # near arm
    g.append(limb(ARM_N,14,8,CL,bulge=.8,shade=CL2))
    # cuff + hand
    wx,wy=iso(WRI_N)
    g.append(limb([(58,12,77),(62,12,77)],8.4,8.4,CL3))
    g.append(f'<ellipse cx="{wx+2.2*S:.1f}" cy="{wy+0.6*S:.1f}" rx="{4.4*S:.1f}" ry="{3.2*S:.1f}" fill="{SK}" transform="rotate(-14 {wx+2.2*S:.1f} {wy+0.6*S:.1f})"/>')
    g.append(f'<path d="M{wx+0.4*S:.1f} {wy+2.2*S:.1f}q{3.6*S:.1f} {1.4*S:.1f} {6.2*S:.1f}-{0.6*S:.1f}q-{2.4*S:.1f} {2.6*S:.1f} -{6.2*S:.1f} {0.6*S:.1f}z" fill="{SK2}"/>')
    # far hand
    fx,fy=iso(WRI_F_)
    g.append(f'<ellipse cx="{fx+2*S:.1f}" cy="{fy+0.6*S:.1f}" rx="{4*S:.1f}" ry="{3*S:.1f}" fill="{SK2}" transform="rotate(-14 {fx+2*S:.1f} {fy+0.6*S:.1f})"/>')
    # neck
    g.append(limb([(26,0,90),NECK],9,8.4,SK2))
    g.append(head_group())
    return "".join(g)

if __name__=="__main__":
    print(person())

def xform(o3,u3,v3,w,h):
    o=iso(o3); u=iso(u3); v=iso(v3)
    ux,uy=(u[0]-o[0])/w,(u[1]-o[1])/w
    vx,vy=(v[0]-o[0])/h,(v[1]-o[1])/h
    return f'matrix({ux:.4f} {uy:.4f} {vx:.4f} {vy:.4f} {o[0]:.2f} {o[1]:.2f})'

# ================= SCENE =================
GR,GR2,GR3=T("ground"),T("ground-2"),T("surface-2")
SU,SU2,SU3=T("surface"),T("surface-2"),T("surface-3")
SCR=T("screen"); OR=T("screen-glow")

def floor():
    return plate(-34,124,-74,74,0,4,GR,GR2,GR3)

def chair():
    g=[]
    g.append(box(8,30,-13,13,0,3,SU3,SU2,SU2))                      # base
    g.append(box(16,22,-3,3,3,42,SU2,SU2,SU2))                      # post
    g.append(box(2,34,-19,19,42,47,SU3,SU2,SU2))                    # seat
    g.append(box(-2,3,-19,19,47,88,SU3,SU2,SU2))                    # back
    return "".join(g)

def desk():
    g=[box(46,104,-44,44,71,75,SU,SU2,SU2)]
    for (x0,x1,y0,y1) in [(48,53,-42,-37),(48,53,37,42),(97,102,-42,-37),(97,102,37,42)]:
        g.append(box(x0,x1,y0,y1,0,71,SU2,SU2,SU2))
    g.append(box(98,102,-40,40,44,70,SU2,SU2,SU2))
    return "".join(g)

def laptop(managed=True):
    """Seen from behind the lid — the shield badge is on the lid, as on a managed device."""
    g=[]
    g.append(box(52,74,-15,15,75,77,SU3 if managed else SU,SU2,SU2))
    tf=xform((54,-13,77.1),(72,-13,77.1),(54,13,77.1),100,100)
    g.append(f'<g transform="{tf}"><rect x="6" y="14" width="88" height="62" rx="4" fill="{SU2}" opacity=".8"/></g>')
    lid=[(74,-15,77),(79,-15,101),(79,15,101),(74,15,77)]
    g.append(poly([iso(p) for p in lid],SU if managed else SU3))
    g.append(poly([iso((74,-15,77)),iso((79,-15,101)),iso((78.4,-12,99.6)),iso((74.6,-12.4,78.6))],SU2))
    tf=xform((74.6,12.6,78.4),(78.4,12.6,97.6),(74.6,-12.6,78.4),100,100)
    if managed:
        g.append(f'<g transform="{tf}"><rect x="30" y="42" width="40" height="9" rx="4.5" fill="{OR}"/>'
                 f'<rect x="30" y="58" width="24" height="6" rx="3" fill="{T("ink-soft")}" opacity=".55"/></g>')
    else:
        g.append(f'<g transform="{tf}"><circle cx="38" cy="46" r="9" fill="{T("leaf")}"/>'
                 f'<rect x="52" y="38" width="18" height="14" rx="2" fill="{T("pot")}"/>'
                 f'<rect x="34" y="64" width="30" height="6" rx="3" fill="{T("ink-soft")}" opacity=".7"/></g>')
    return "".join(g)

def mug():
    g=[box(88,96,22,30,75,83,T("mug"),T("mug-2"),T("mug-2"))]
    g.append(poly([iso((89,23,83)),iso((95,23,83)),iso((95,29,83)),iso((89,29,83))],T("mug-2")))
    hx,hy=iso((92,21,79))
    g.append(f'<path d="M{hx:.0f} {hy-7:.0f}q11-2 11 7t-11 7" fill="none" stroke="{T("mug-2")}" stroke-width="4"/>')
    return "".join(g)

def lamp():
    g=[box(88,96,-40,-32,75,77,SU3,SU2,SU2)]
    g.append(box(91,93,-37,-35,77,100,SU2,SU2,SU2))
    p=lambda x,y,z: iso((x,y,z))
    g.append(poly([p(85,-43,102),p(99,-43,102),p(99,-29,102),p(85,-29,102)],SU3))
    g.append(poly([p(85,-29,102),p(99,-29,102),p(97,-31,108),p(87,-31,108)],SU2))
    return "".join(g)

def lamp_glow():
    p=lambda x,y,z: iso((x,y,z))
    return poly([p(85,-43,102),p(99,-43,102),p(112,-24,75),p(72,-48,75)],T("warn"),' opacity=".16"')

def plant():
    g=[box(24,44,-72,-52,4,10,T("pot"),T("pot-2"),T("pot-2"))]
    g.append(box(26,42,-70,-54,10,34,T("pot"),T("pot-2"),T("pot-2")))
    cx,cy=iso((34,-62,34))
    for dx,dy,rx,ry,f in [(-26,-30,17,30,T("leaf-2")),(4,-44,15,32,T("leaf")),(28,-26,18,28,T("leaf-2")),(-6,-58,13,26,T("leaf"))]:
        g.append(f'<ellipse cx="{cx+dx}" cy="{cy+dy}" rx="{rx}" ry="{ry}" fill="{f}" transform="rotate({dx*0.9} {cx+dx} {cy+dy})"/>')
    return "".join(g)

def lamp():
    g=[box(96,104,-40,-32,75,78,SU3,SU2,SU2)]
    g.append(box(99,101,-37,-35,78,104,SU2,SU2,SU2))
    p=lambda x,y,z: iso((x,y,z))
    g.append(poly([p(92,-42,108),p(106,-42,108),p(106,-30,108),p(92,-30,108)],SU3))
    g.append(poly([p(92,-42,108),p(99,-36,100),p(106,-42,108)],SU2))
    return "".join(g)

def ghost():
    e=' stroke="var(--il-ink-soft)" stroke-width="2" stroke-dasharray="6 6" stroke-linejoin="round"'
    def tw(t): return 30+16*math.sin(math.pi*min(t/0.72,1))**0.9-14*max(0,(t-0.72)/0.28)**1.2
    g=[limb(LEG_N,19,11,"none",bulge=1.4,extra=e),
       limb([HIP,(19,0,60),(23,0,76),CHEST,NECK],30,18,"none",wfn=tw,extra=e),
       limb([SH_N,(31,17,74),ELB_N,(52,15,68),WRI_N],14,8,"none",bulge=.8,extra=e)]
    hx,hy=iso(HEAD)
    g.append(f'<ellipse cx="{hx+2*S:.1f}" cy="{hy:.1f}" rx="{9.5*S:.1f}" ry="{11*S:.1f}" fill="none"{e}/>')
    return "".join(g)

def plane(cx=0,cy=0,sc=1.0):
    """Iso paper dart: two wings + keel, three tones."""
    o=iso((0,0,0))
    def pt(p):
        q=iso(p); return ((q[0]-o[0])*sc+cx,(q[1]-o[1])*sc+cy)
    nose=(34,0,3); tl=(-10,15,0); tr=(-10,-15,0); keel=(0,0,-7); spine=(-6,0,5)
    g=[poly([pt(nose),pt(tl),pt(spine)],SU3),
       poly([pt(nose),pt(tr),pt(spine)],SU),
       poly([pt(nose),pt(tl),pt(keel)],SU2),
       poly([pt(nose),pt(tr),pt(keel)],SU2),
       poly([pt(nose),pt((16,-6,1)),pt((16,6,1))],OR)]
    return "".join(g)

def bulb_on():
    cx,cy=iso((92,-36,100))
    return f'<ellipse cx="{cx:.0f}" cy="{cy+4:.0f}" rx="13" ry="7" fill="{T("warn")}" opacity=".55"/>'

# ================= AIRLINER (detailed, true iso, depth-sorted) =================
def airliner(cx=0,cy=0,sc=1.0,heading=0.0):
    """Twin-engine airliner from projected 3D faces, painter-sorted. Nose points +x before heading."""
    import math as _m
    o=iso((0,0,0))
    def rot(p):
        x,y,z=p; c,s_=_m.cos(heading),_m.sin(heading); return (x*c-y*s_,x*s_+y*c,z)
    def pt(p):
        q=iso(rot(p)); return ((q[0]-o[0])*sc+cx,(q[1]-o[1])*sc+cy)
    faces=[]
    def F(pts,f,extra=""):
        rp=[rot(p) for p in pts]; d=sum(x+y+z for x,y,z in rp)/len(rp)
        faces.append((d,poly([pt(p) for p in pts],f,extra)))
    def C(p,r,f):
        rp=rot(p); q=pt(p); faces.append((rp[0]+rp[1]+rp[2]+0.01,f'<circle cx="{q[0]:.1f}" cy="{q[1]:.1f}" r="{r*sc:.1f}" fill="{f}"/>'))
    # fuselage: lofted 8-gon tube
    L=[(-62,4),(-46,7),(-20,9),(10,9),(34,9),(50,7),(60,4),(66,1.5)]
    ring=lambda x,r:[(x,r*_m.cos(a),r*_m.sin(a)) for a in [_m.pi*k/4 for k in range(8)]]
    rings=[ring(x,r) for x,r in L]
    for i in range(len(rings)-1):
        A,B=rings[i],rings[i+1]
        for k in range(8):
            ang=(k+0.5)*_m.pi/4; ny,nz=_m.cos(ang),_m.sin(ang)
            tone=T("surface-3") if nz>0.5 else (T("surface") if ny>0.3 else T("surface-2"))
            if nz<-0.5: tone=T("surface-2")
            F([A[k],B[k],B[(k+1)%8],A[(k+1)%8]],tone)
    F([(-60,0,3),(-62,0,3),(-62,0,4)],T("surface-2"))                     # tail cap
    # tail fin + stabilisers
    F([(-56,0,6),(-42,0,8),(-62,0,30),(-68,0,30)],T("warn"))
    F([(-54,0,7),(-40,0,7),(-52,22,9),(-62,22,9)],T("surface"))
    F([(-54,0,7),(-40,0,7),(-52,-22,9),(-62,-22,9)],T("surface-3"))
    # wings
    F([(14,0,-2),(32,0,-2),(-6,58,2),(-22,58,2)],T("surface"))
    F([(14,0,-2),(32,0,-2),(-6,-58,2),(-22,-58,2)],T("surface-3"))
    F([(-22,58,2),(-6,58,2),(-8,58,-1),(-22,58,-1)],T("warn"))
    F([(-22,-58,2),(-6,-58,2),(-8,-58,-1),(-22,-58,-1)],T("warn"))
    # engines
    for sy_ in (26,-26):
        F([(24,sy_-5,-4),(0,sy_-5,-4),(0,sy_-5,-12),(24,sy_-5,-12)],T("surface-2"))
        F([(24,sy_+5,-4),(0,sy_+5,-4),(0,sy_+5,-12),(24,sy_+5,-12)],T("surface-3"))
        F([(0,sy_-5,-4),(24,sy_-5,-4),(24,sy_+5,-4),(0,sy_+5,-4)],T("surface-3"))
        F([(0,sy_-5,-12),(24,sy_-5,-12),(24,sy_+5,-12),(0,sy_+5,-12)],T("surface-2"))
        F([(24,sy_-5,-4),(24,sy_+5,-4),(24,sy_+5,-12),(24,sy_-5,-12)],T("surface"))
        C((24.3,sy_,-8),4.0,T("warn"))
    # windows + cockpit on the near (-y) side, belly stripe
    for x in range(-40,44,7): C((x,-9.3,3),1.5,T("screen"))
    F([(54,-8.2,3),(62,-5,3),(62,-5,6.5),(54,-8.2,6.5)],T("screen"))
    F([(-46,-7.2,-4.2),(50,-7.2,-4.2),(50,-6,-6.4),(-46,-6,-6.4)],T("warn"),' opacity=".9"')
    faces.sort(key=lambda t:t[0])
    shadow=pt((0,0,-48))
    return f'<ellipse cx="{shadow[0]:.1f}" cy="{shadow[1]:.1f}" rx="{70*sc:.1f}" ry="{13*sc:.1f}" fill="{T("surface-2")}" opacity=".45"/>'+"".join(f for _,f in faces)
