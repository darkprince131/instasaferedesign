"""Tonal remap: keep each source colour's lightness ladder, move hue/sat into our palette.
Outputs per-colour CSS variables (light + dark) so every shading step of the reference survives."""
import colorsys,re,json
FAM={  # family -> (hue deg, saturation, dark-L: a + b*L, light-L: a + b*L)
 'plate':  (226,.16,(.05,.30),(.72,.24)),
 'desk':   ( 26,.42,(.10,.62),(.38,.55)),
 'chair':  (238,.34,(.10,.62),(.28,.55)),
 'laptop': (230,.07,(.12,.60),(.30,.55)),
 'lamp':   ( 40,.48,(.12,.65),(.40,.50)),
 'plant':  (150,.42,(.16,.70),(.22,.65)),
 'pot':    ( 18,.48,(.14,.62),(.30,.55)),
 'paper':  ( 40,.08,(.55,.40),(.85,.15)),
 'skin':   ( 22,.58,(.28,.62),(.42,.55)),
 'cloth':  (256,.26,(.10,.60),(.20,.55)),
 'trouser':(232,.22,(.10,.55),(.12,.45)),
 'hair':   ( 24,.35,(.04,.35),(.06,.35)),
 'shoe':   (230,.10,(.03,.30),(.05,.30)),
 'device': (230,.08,(.12,.60),(.30,.55)),
 'indigo': (238,.40,(.12,.62),(.32,.55)),
 'brass':  ( 40,.55,(.14,.62),(.42,.50)),
 'cream':  ( 40,.12,(.50,.42),(.80,.18)),
}
def remap(rgb,fam):
    r,g,b=[v/255 for v in rgb]; h,l,s=colorsys.rgb_to_hls(r,g,b)
    H,S,(da,db),(la,lb)=FAM[fam]
    def hexs(L): 
        rr,gg,bb=colorsys.hls_to_rgb(H/360,max(0,min(1,L)),S*(0.6+0.4*s)); return '#%02X%02X%02X'%(round(rr*255),round(gg*255),round(bb*255))
    return hexs(da+db*l),hexs(la+lb*l)
def var_name(fam,rgb): return f'--c-{fam}-{rgb[0]:02x}{rgb[1]:02x}{rgb[2]:02x}'
def build_css(entries):
    """entries: {var:(dark,light)} -> css string"""
    d="".join(f'{k}:{v[0]};' for k,v in entries.items()); l="".join(f'{k}:{v[1]};' for k,v in entries.items())
    return f':root{{{d}}}\n[data-theme="light"]{{{l}}}\n'
