/* ============================================================
   globe-data.ts — the coordinates behind the /about-us globe.

   Shared by the drawn still (AboutGlobeStill) and the WebGL build
   (AboutGlobe), so the placeholder and the canvas cannot drift apart
   on which cities are lit or which cells are land.

   TIERS
     "hq"      — Bengaluru. Largest, orange, haloed, always labelled.
     "office"  — Bhubaneswar, Mumbai, Delhi. Orange, smaller, no halo.
     "partner" — the distribution network's regions. Ink, dimmer;
                 these are where a rollout is DELIVERED through
                 partners, which is exactly what the copy claims and
                 no more.
   ============================================================ */

export type GlobeCity = {
  name: string;
  lat: number;
  lon: number;
  tier: "hq" | "office" | "partner";
};

export const CITIES: GlobeCity[] = [
  { name: "Bengaluru", lat: 12.97, lon: 77.59, tier: "hq" },
  { name: "Mumbai", lat: 19.08, lon: 72.88, tier: "office" },
  { name: "Delhi", lat: 28.61, lon: 77.21, tier: "office" },
  { name: "Bhubaneswar", lat: 20.3, lon: 85.82, tier: "office" },
  { name: "London", lat: 51.51, lon: -0.13, tier: "partner" },
  { name: "New York", lat: 40.71, lon: -74.01, tier: "partner" },
  { name: "São Paulo", lat: -23.55, lon: -46.63, tier: "partner" },
  { name: "Lagos", lat: 6.52, lon: 3.38, tier: "partner" },
  { name: "Dubai", lat: 25.2, lon: 55.27, tier: "partner" },
  { name: "Manila", lat: 14.6, lon: 120.98, tier: "partner" },
  { name: "Sydney", lat: -33.87, lon: 151.21, tier: "partner" },
];

export const TIER_LABEL: Record<GlobeCity["tier"], string> = {
  hq: "HQ",
  office: "Office",
  partner: "Partner region",
};

/** Every arc starts at the HQ — the claim is "delivered from Bengaluru
    through partners", not "we have a mesh". Three only: more reads as
    decoration and costs a draw call each. */
export const ARCS: [from: string, to: string][] = [
  ["Bengaluru", "London"],
  ["Bengaluru", "Manila"],
  ["Bengaluru", "São Paulo"],
];

/** lat/lon (degrees) → a point on a unit sphere, y up. */
export function latLonToVec3(lat: number, lon: number, r = 1): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return [-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)];
}

/* ============================================================
   THE LAND FIELD

   Every dot is a point where Natural Earth says there is land, tested
   with d3-geo's own point-in-polygon at build time by
   prototypes/bake-world-dots.mjs. Re-run that script to change the
   lattice; do not edit the packed block by hand.

   THERE IS NO PROJECTION TO GUESS HERE, and that is the point. This
   field used to be traced from an artwork — public/maps/world-dots.svg
   — which meant turning a pixel back into a latitude through a linear
   fit with two hand-picked constants. The fit was tuned twice and was
   still wrong, because it was never derived from anything: the city
   markers come from real coordinates, the continents came from an
   approximation of a drawing, and cities sat off their coastlines.

   Dots and markers now go through the SAME `latLonToVec3`, so they
   agree by construction rather than by measurement.

   THE LATTICE. Rows are evenly spaced in latitude; a row's column
   count is scaled by cos(lat) so the spacing stays even ON THE SPHERE
   instead of knotting at the poles. Antarctica is left out, as it was
   in the artwork this replaces — the globe is a map of where the
   company operates, and a permanent white cap is only decoration.

   PACKING. `row * COLS_EQ + col` as a base-36 triplet, col being the
   column index rescaled onto the equator's grid so one fixed-width
   value addresses every row. These four constants are duplicated in
   the bake script, which asserts the pairing still holds.
   ============================================================ */

const LAT_TOP = 83;
const LAT_BOTTOM = -56;
const ROWS = 84;
const COLS_EQ = 166;

/* @generated:land-dots — do not edit by hand */
const LAND_PACKED =
  "01e01u05w06a06g06n0ag0ar0ax0b20b80bp0bu0cr0ew0fa0ff0fk0fo0ft0gc0ja0jv0jz0k40k80kc0kg0m40o80ob0oq0ou0oy0p20q30qj0qm0qq0sf" +
  "0sm0sp0sw0sz0ta0td0tg0tk0tn0uo0uv0v20v50v90vc0vg0vj0vm0x50x80xi0xl0xy0y10y40y70ya0zi0zl0zo0zr0zu0zy10110410710a10d10g115" +
  "11711a11d11j11r11u12012912c12k12n12q12t12w13i14014214514814b14e14h14k14n14p14s14v14y15115415715f15i15q15t15v15y161163166" +
  "16916b16h16m16u16x17517817a17d18118418618918e18h18k18m18p18s18u18x19019319519819b19d19g19j19l19o19r19t19w19z1a11a41a61ab" +
  "1ae1ag1aj1al1ao1aq1at1av1ay1b01b31b51b81ba1bi1br1bu1bw1cl1co1cq1ct1d01d31d51d71da1dc1df1dh1dk1dm1dp1dr1du1dw1dz1e11e41e6" +
  "1e91eb1ee1eg1ej1el1eo1ex1ez1f21f41f61f91fb1fd1fg1fi1fk1fn1fp1fr1fu1fw1fy1g31g51gf1gh1gt1h71h91he1hg1hj1hl1hn1hq1hs1hu1hx" +
  "1hz1i11i41i61i81ib1id1if1ii1ik1im1ip1ir1it1iw1iy1j01j31j51j71ja1jl1jn1jp1jr1jt1jw1jy1k01k21k41k71k91kb1kd1kf1l11l31lr1lu" +
  "1ly1m01m21m41m71m91mb1md1mf1mi1mk1mm1mo1mq1mt1mv1mx1mz1n11n31n61n81na1nc1ne1nh1nj1nl1nn1np1nr1nu1nw1o61o81oa1od1of1oh1oj" +
  "1ol1on1op1or1ot1ov1ox1oz1p11pa1pc1po1qd1qf1qj1ql1qo1qq1qs1qu1qw1qy1r01r21r41r61r81ra1rc1rf1rh1rj1rl1rn1rp1rr1rt1rv1rx1rz" +
  "1s11s31s51s81se1sg1su1sw1t41t61t81ta1tc1te1tg1ti1tk1tm1tv1tx1u11uz1v11v31v71v91vb1vd1vf1vh1vj1vl1vn1vp1vr1vt1vv1vx1vz1w1" +
  "1w21w41w61w81wa1wc1we1wg1wi1wk1wm1wo1wq1wu1wy1xh1xt1xv1xw1xy1y01y21y41y61y81ya1yj1yl1yn1zf1zn1zp1zs1zu1zw1zy200202204206" +
  "20720920b20d20f20h20j20l20n20o20q20s20u20w20y21021221321521721921j22f22h22j22l22n22o22q22s22u22w22y23523723823a24124a24e" +
  "24g24h24j24l24n24p24q24s24u24w24y24z25125325525725925a25c25e25g25i25j25l25n25p25r25s25u26326527227427627727927b27d27e27g" +
  "27i27k27l27n27p27q27s27u27w27x28m28z29129329529629829a29b29d29f29h29i29k29m29o29p29r29t29v29w29y2a02a12a32a52a72a82aa2ac" +
  "2ae2af2aq2bp2br2bs2bu2bw2bx2bz2c12c22c42c62c72c92cc2ce2cf2ch2cj2ck2d82d92db2de2dg2di2dj2dl2dn2do2dq2ds2dt2dv2dx2dy2e02e2" +
  "2e32e52e72e82ea2ec2ed2ef2eh2ei2ek2el2en2ep2eq2es2eu2ev2ex2ez2f02f22f42fc2gc2gd2gf2gg2gi2gk2gl2gn2go2gq2gs2gt2gv2gw2gy2gz" +
  "2h12h32h42h62hv2hx2hz2i02i22i32i52i72i82ia2ib2id2if2ig2ii2ij2il2in2io2iq2ir2it2iv2iw2iy2iz2j12j32j42j62j72j92ja2jc2je2jf" +
  "2jh2ji2jk2jm2jn2jp2kx2ky2l02l12l32l42l62l72l92la2lc2le2lf2lh2li2lk2ll2ln2lq2lt2mj2ml2mm2mo2mp2mr2ms2mu2mv2mx2my2n02n12n3" +
  "2n52n62n82n92nb2nc2ne2nf2nh2ni2nk2nl2nn2np2nq2ns2nt2nv2nw2ny2nz2o12o22o42o52o72o82oa2oc2od2pl2pm2po2pp2pr2ps2pu2pv2px2py" +
  "2q02q12q32q42q62q72qa2qf2qg2r42r62r72r92ra2rc2rd2rf2rg2ri2rj2rl2rm2ro2rp2rr2rs2ru2rv2rx2ry2s02s12s32s42s62s72s92sa2sc2sd" +
  "2sf2sg2si2sj2sl2sm2so2sp2sr2ss2su2sv2sx2u62u72u92ua2uc2ud2uf2ug2ui2uj2uk2um2un2up2uq2us2ut2uv2uw2uz2vs2vt2vv2vw2vx2vz2w0" +
  "2w22w32w52w62w92wa2wc2wd2wg2wi2wj2wl2wm2wn2wp2wq2ws2wt2wv2ww2wy2wz2x02x22x32x52x62x82x92xb2xc2xd2xf2xg2xi2yt2yu2yw2yx2yy" +
  "2z02z12z32z42z52z72z82za2zb2zc2ze2zf2zh2zj30d30e30g30h30j30k30l30n30o30q30s30v30x30y31131231431531731831931b31c31e31f31g" +
  "31i31j31l31m31n31p31q31s31t31u31w31x31z32032132333e33f33h33i33j33l33m33n33p33q33r33t33u33w33x33y34034134234v34w34y34z350" +
  "35435735935a35b35i35j35l35n35p35q35s35t35u35w35x35y36036136236436536736836936b36c36d36f36g36h36j36k36m36n36s381382383385" +
  "38638738938a38b38d38e38f38g38i38j38k38m38n39i39j39k39m39s39v39w39y39z3a03a23a43a63a73ab3ac3ae3af3ag3ai3aj3ak3am3an3ao3aq" +
  "3ar3as3at3av3aw3ax3az3b03b13b33b43b53b73b83cm3cn3cp3cq3cr3cs3cu3cv3cw3cy3cz3d03d23d33d43d53d73d83e33e43e63eb3ef3eh3ek3el" +
  "3en3eo3ep3eq3es3et3ew3ex3ey3f03f13f23f33f53f63f73f93fa3fb3fd3fe3ff3fg3fi3fj3fk3fm3fn3fo3fp3ft3g03h93ha3hb3hc3he3hf3hg3hh" +
  "3hj3hk3hl3hn3ho3hp3hq3hs3ht3hu3iq3ir3is3j03j63j83j93ja3jb3jd3je3jf3jj3jk3jm3jn3jo3jp3jr3js3jt3ju3jw3jx3jy3jz3k13k23k33k5" +
  "3k63k73k83ka3kb3kg3lv3lw3ly3lz3m03m13m33m43m53m63m83m93ma3mb3md3me3mf3nd3ng3nh3nj3nw3ny3nz3o03o13o33o43o53o63o73o93oa3ob" +
  "3oc3oe3of3og3oh3oj3ok3ol3om3oo3op3oq3or3ot3ou3ov3ow3oy3p23p63p73qi3qj3qk3qm3qn3qo3qp3qq3qs3qt3qu3qv3qw3qy3qz3r03r13ry3rz" +
  "3s03s23s33s43s53sj3sk3sl3sm3sn3sp3sq3sr3ss3st3sv3sw3sx3sy3t03t13t23t33t43t63t73t83t93ta3tc3td3te3tf3tg3ti3tj3tk3tq3tr3v6" +
  "3v73v83v93va3vc3vd3ve3vf3vg3vi3vj3vk3vl3wj3wl3wm3wn3wo3wp3wr3ws3wt3x43x53x63x73x83xa3xb3xc3xd3xe3xf3xh3xi3xj3xk3xl3xn3xo" +
  "3xp3xq3xr3xt3xu3xv3xw3xx3xy3y03y13y23y33y43y63y73yb3zu3zv3zw3zx3zy3zz40140240340440540641541741841941a41b41d41e41f41g41i" +
  "41k41l41m41n41p41r41s41t41u41v41w41y41z42042142242342542642742842942a42c42d42e42f42g42h42j42k42l42m42n42o42q42r42s42t44g" +
  "44h44i44j44l44m44n44p44t45r45s45t45u45w45x45y45z46046146246446546646746846946a46c46d46e46f46g46i46k46l46m46n46o46p46q46s" +
  "46t46u46v46w46x46y47047147247347447547747847947a47b47c47d47f49049349449549649749f4ac4ad4ae4af4ag4ai4aj4ak4al4am4an4ao4ap" +
  "4ar4as4at4au4av4aw4ax4az4b04b14b24b34b54b64b84b94ba4bb4bc4bd4be4bf4bh4bi4bj4bk4bl4bm4bn4bo4bq4br4bs4bt4bu4bv4bw4by4bz4c0" +
  "4dn4dp4dr4ds4dt4du4e24ex4ey4ez4f04f14f24f44f54f64f74f84f94fa4fb4fc4fe4ff4fg4fh4fi4fk4fl4fm4fo4fp4fq4fu4fv4fx4fy4fz4g04g1" +
  "4g24g34g44g54g74g84g94ga4gb4gc4gd4ge4gf4gh4gi4gj4gk4gl4gm4ia4ic4id4ie4if4jj4jk4jl4jm4jn4jo4jq4jr4js4jt4ju4jv4jw4jx4jy4jz" +
  "4k14k24k34k44k54k74k84k94ka4kc4kd4kf4kk4kl4kn4ko4kp4kq4kr4ks4kt4ku4kv4kw4ky4kz4l04l14l24l34l44l54l64l74mz4n04n14n84na4o4" +
  "4o54o64o74o84o94oa4oc4od4oe4of4og4oh4oi4oj4ok4ol4om4on4op4oq4or4ou4ov4ow4ox4oy4oz4p04p24p84p94pa4pb4pc4pe4pf4pg4pi4pj4pk" +
  "4pl4pm4pn4po4pp4pr4ps4rl4rm4rn4rs4rt4rx4sq4sr4ss4st4su4sv4sw4sy4sz4t04t14t24t34t44t54t64t74t84t94ta4tb4td4te4tg4th4ti4tj" +
  "4tk4tl4tm4tn4tu4tv4tw4tx4ty4tz4u04u44u54u74u84u94ua4uc4w74w84w94wa4wd4we4wm4wn4xc4xd4xe4xf4xg4xh4xi4xk4xl4xm4xn4xo4xp4xq" +
  "4xr4xs4xt4xu4xv4xw4xx4xy4xz4y34y44y54y64y74y84y94yh4yi4yj4yl4ym4yr4ys4yt4yu4yv4yx50v50w50x50y50z51051y51z520521522523524" +
  "52552652752852952a52b52c52d52e52g52h52i52j52k52l52m52p52q52r52s52t52u53453553653753d53e53f53g53h53p55i55k55m56k56l56m56n" +
  "56o56p56q56r56s56t56u56v56w56x56y56z57057157257357457657757857957c57d57e57f57p57q57r57z58158258358458558b5a75a85a95aa5b5" +
  "5b65b75b85b95ba5bb5bc5be5bf5bg5bh5bi5bj5bk5bl5bm5bn5bo5bp5bq5br5bs5bt5bu5bv5bx5by5bz5cc5cd5ce5cn5co5cp5cq5cr5ev5ew5fs5ft" +
  "5fu5fv5fw5fx5fy5fz5g05g15g25g35g45g55g65g75g85g95ga5gb5gc5gd5ge5gf5gg5gh5gi5gy5gz5h05h95ha5hb5hc5hd5ji5jn5jo5jp5ke5kf5kg" +
  "5kh5ki5kj5kk5km5kn5ko5kp5kq5kr5ks5kt5ku5kv5kw5kx5ky5kz5l05l15l25l35l45l55l75l85lk5ll5lx5ly5m65m75o55o75o95oa5ob5oc5od5oe" +
  "5of5p15p25p35p45p55p65p75p85p95pa5pb5pc5pd5pe5pf5pg5ph5pi5pj5pk5pl5pm5pn5po5pp5pq5pr5ps5pt5pu5q65q75qh5qk5qs5st5su5sv5sw" +
  "5sx5sy5sz5t05t15tn5to5tp5tq5tr5ts5tu5tv5tw5tx5ty5tz5u05u15u25u35u45u55u65u75u85u95ua5ub5uc5ud5ue5uf5ug5v35ve5vf5xg5xh5xi" +
  "5xj5xk5xl5xm5xn5xo5xp5ya5yb5yc5yd5ye5yg5yi5yj5yk5yl5ym5yn5yo5yp5yq5yr5ys5yt5yu5yv5yw5yx5yy5yz5z05z15zq5zx601622623624625" +
  "62662762862962a62b62c62d63463663763863963a63b63c63d63e63f63g63h63i63j63k63l63m63n64a64c64i64j66n66o66p66q66r66s66t66u66v" +
  "66w66x66y66z67s67t67u67v67w67x67y67z68068168268368468568668768868x68y6936946956b96ba6bb6bc6bd6be6bf6bg6bh6bi6bj6bk6bl6ce" +
  "6cf6cg6ch6ci6cj6ck6cl6cm6cn6co6cp6cq6cr6cs6ct6dj6dk6do6dp6dq6dr6dt6dw6fu6fv6fw6fx6fy6fz6g06g16g26g36g46g56g66g76g86g96h0" +
  "6h16h26h36h46h56h66h76h86h96ha6hb6hc6hd6he6i66ia6ib6ic6id6ik6kg6kh6ki6kj6kk6kl6km6kn6ko6kp6kq6kr6ks6kt6ku6kv6kw6kx6lm6ln" +
  "6lo6lp6lq6lr6ls6lt6lu6lv6lw6lx6ly6lz6ms6mt6mw6mx6my6n06n16n86n96p26p36p46p56p66p76p86p96pa6pb6pc6pd6pe6pf6pg6ph6pi6pj6pk" +
  "6pl6q96qa6qb6qc6qd6qe6qf6qg6qh6qi6qj6qk6ql6rf6ru6rv6rw6rx6to6tp6tq6tr6ts6tt6tu6tv6tw6tx6ty6tz6u06u16u26u36u46u56u66u76u8" +
  "6uw6ux6uy6uz6v06v16v26v36v46v56v66v76w26wh6wi6wj6wk6wm6ya6yb6yc6yd6ye6yf6yg6yh6yi6yj6yk6yl6ym6yn6yo6yp6yq6yr6ys6yt6yu6zi" +
  "6zj6zk6zl6zm6zn6zo6zp6zq6zr6zs6zt70p70q70r71371471571672y72z73073173273373473573673773873973a73b73c73d73e73f73g743744745" +
  "74674774874974a74b74c74d74e74f75j75r75t75u77k77l77m77n77o77p77q77r77s77t77u77v77w77x77y77z78078178q78r78s78t78u78v78w78x" +
  "78y78z7907917ad7am7c67c77c87c97ca7cb7cc7cd7ce7cf7cg7ch7ci7cj7cl7cm7cn7db7dc7dd7de7df7dg7dh7di7dj7dk7dl7dm7dn7ds7et7eu7ew" +
  "7ez7gs7gt7gv7gw7gx7gy7gz7h07h17h27h37h47h57h67h77h87h97hx7hy7hz7i07i17i27i37i47i57i67i77i87i97id7jd7jf7jg7jh7jk7lf7lg7lh" +
  "7li7lj7lk7ll7lm7ln7lo7lp7lq7lr7ls7lt7lu7mj7mk7ml7mm7mn7mo7mp7mq7ms7mt7mu7mv7mz7n07nz7o07o17o27o37o67o77q27q37q57q67q77q8" +
  "7q97qa7qb7qc7qd7qe7qf7qg7r57r67r77r87ra7rb7rc7rd7re7rf7rg7rk7rl7sk7sl7sm7sn7so7sp7sq7sr7ss7st7su7t97up7uq7ur7us7ut7uu7uv" +
  "7uw7ux7uy7uz7v07v17v27vs7vt7vu7vv7vw7vx7vy7vz7w07w17w67w77x67x77x87x97xa7xb7xc7xd7xe7xf7xg7zb7zc7ze7zf7zg7zh7zi7zj7zk7zl" +
  "7zm7zn80e80f80g80h80i80j80k80l80n80s80t81p81q81r81s81t81u81w81x81y81z82082182282383x83y83z840841842844845846847848849850" +
  "85185285385485585785885985d85e86a86b86c86d86e86f86g86h86i86j86k86m86n86o86p86q88j88k88l88m88n88o88p88q88r88s89m89n89o89p" +
  "89r89s89t89u89v89z8a08aw8ax8az8b08b18b28b38b48b58b68b78b88ba8bb8bc8bd8d58d68d78d98da8db8dc8dd8de8e88e98ea8ec8ed8ee8ef8fi" +
  "8fj8fk8fl8fm8fn8fp8fq8fr8fs8ft8fu8fv8fw8fy8fz8hr8hs8ht8hu8hv8hw8hy8hz8i08iu8iv8ix8iy8iz8j08j18k58k68k78k88k98ka8kb8kd8ke" +
  "8kf8kg8kh8ki8kj8kk8km8mc8me8mf8mg8mh8mi8mj8mk8mm8ni8nj8nk8nl8nm8nn8oq8or8ot8ou8ov8ow8ox8oy8oz8p18p28p38p48p58p68p78qy8qz" +
  "8r18r28r38r48r58r68r88s38s48s68s78s88td8te8tf8tg8th8tj8tk8tl8tm8tn8to8tq8tr8ts8tt8vl8vm8vn8vp8vq8vr8vs8wq8ws8wt8wu8y08y1" +
  "8y28y88y98ya8yb8yd8ye8yf90790890990b90c90d90e91c92l92m92t92v92w92x92y92z94s94t94u94v94x94y97h97j97k97l99e99g99h99i99j9c4" +
  "9c69c79e09e19e39e49h59il9im9io9le9n79n89na9nb9q19qc9rt9ru9rw9uy9wf9wh9zia11a12a14a5na5pa7haa9aabaevaexajiajj";
/* @end:land-dots */

/** [lat, lon, lat, lon, …] for every land cell, in degrees. */
export const LAND: Float32Array = (() => {
  const n = LAND_PACKED.length / 3;
  const out = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const v = parseInt(LAND_PACKED.slice(i * 3, i * 3 + 3), 36);
    const row = Math.floor(v / COLS_EQ);
    const lat = LAT_TOP - (row * (LAT_TOP - LAT_BOTTOM)) / (ROWS - 1);
    /* the row's own column count, then the stored equator-grid column
       rescaled back onto it — the inverse of what the bake wrote */
    const cols = Math.max(8, Math.round(COLS_EQ * Math.cos((lat * Math.PI) / 180)));
    const c = Math.round(((v % COLS_EQ) * cols) / COLS_EQ);
    out[i * 2] = lat;
    out[i * 2 + 1] = -180 + (c * 360) / cols;
  }
  return out;
})();

export const LAND_COUNT = LAND.length / 2;
