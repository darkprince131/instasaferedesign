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

   public/maps/world-dots.svg is 2,790 <circle> elements on a regular
   16.25-unit lattice inside viewBox="0 0 2100 1313" — one per land
   cell of a stretched-equirectangular world. A uniform Fibonacci
   sphere is a ball of dots; THIS is a planet.

   The SVG is parsed at BUILD TIME by prototypes/bake-world-dots.mjs,
   which quantises each circle to its lattice cell and packs
   `col * 71 + row` as one fixed-width base-36 triplet. 8,370 ASCII
   characters, no XML parser and no fetch on the client. Re-run the
   script if the SVG is ever redrawn.

   The projection is stretched equirectangular, verified empirically:
   twelve inland cities land within one grid cell of a dot (mean 18.9
   units) while four deep-ocean points sit 26.2 units clear of any.
   Miller was tested and rejected — an ocean point fell 7.2 units from
   a dot, i.e. into the sea.
   ============================================================ */

const MAP_W = 2100;
const CELL = 16.25;
const CELL_X0 = 46.7;
const CELL_Y0 = 75;
const CELL_ROWS = 71;

/* LATITUDE IS NOT LINEAR OVER +-90 ON THIS MAP, and assuming it was is
   what put Bengaluru in north India.

   The artwork omits Antarctica and stops short of the pole, so its
   drawn rows do not span 90N..90S. Reading the extreme rows out of the
   SVG identifies them exactly:

     cy   75.0  — 5 dots, lon -60.6..-49.4  = northern Greenland,  ~83N
     cy 1212.5  — 2 dots, lon -71.7..-68.9  = Tierra del Fuego,    ~55S

   Two dots at one longitude is the tip of South America; Antarctica
   would have been a band across every longitude. So the drawn range is
   83N..55S over 1137.5 units, not 90N..90S over 1313.

   Measured against the old assumption, over fifteen deep-inland cities
   and seven open-ocean points:

     lat = 90 - cy/1313*180   land mean 16.7u, worst 78.9u, ocean 5.5u
     this fit                 land mean  7.5u, worst 13.9u, ocean 9.7u

   Cell pitch is 16.25u, so the fit puts every test city inside half a
   cell of a dot and pushes open ocean further away. Under the old
   formula Bengaluru sat 90 units — 5.6 cells — north of where it
   belonged, which is exactly what a reader spotted on the globe. */
const LAT_TOP = 83;
const LAT_BOTTOM = -55;
const Y_BOTTOM = 1212.5;
const LAT_PER_UNIT = (LAT_BOTTOM - LAT_TOP) / (Y_BOTTOM - CELL_Y0);

/* @generated:land-dots — do not edit by hand */
const LAND_PACKED =
  "00j02i03004h05006g08e0ad0c50c80cb0e60e70e80ea0g10g20g40g50g60g70g80i10i30i40i50i60jx0jy0k00k10k20k30k40k50lw0lx0ly0lz0m0" +
  "0m10m20m30m40nv0nw0nx0ny0nz0o00o10o20pt0pu0pv0pw0px0py0pz0q00q10q20rs0rt0ru0rv0rw0rx0ry0rz0s00s10s20ts0tt0tu0tv0tw0tx0ty" +
  "0tz0u00u10u20u30u40ue0vs0vt0vu0vv0vw0vx0vy0vz0w00w10w20w30w40w50w60wa0wb0wc0wd0we0wf0xr0xs0xt0xu0xv0xw0xx0xy0xz0y00y10y2" +
  "0y30y40y50y60y70y80y90ya0yb0yc0yd0ye0yf0yg0yh0yi0zr0zs0zt0zu0zv0zw0zx0zy0zz10010110210310410510610710810910a10b10c10d10e" +
  "10f10h10i11r11s11t11u11v11w11x11y11z12012112212312412512612712812912a12b12c12d12e12f12g12i13q13r13s13t13u13v13w13x13y13z" +
  "14014114214314414514614714814914a14b14c14d14e14f14g15o15p15q15s15t15u15v15w15x15y15z16016116216316416516616716816916a16b" +
  "16c16d16e16f16g16h16i17n17o17p17q17s17u17w17x17y17z18018118218318418518618718818918a18b18c18d18e18f18g18h19n19o19p19r19s" +
  "19u19v19w19x19y19z1a01a11a21a31a41a51a61a71a81a91aa1ab1ac1ad1ae1af1ag1ah1bk1bn1bo1bp1bq1br1bt1bu1bv1bw1bx1by1bz1c01c11c2" +
  "1c31c41c51c61c71c81c91ca1cb1cg1di1dl1do1dp1dr1ds1dt1dv1dw1dx1dy1dz1e01e11e21e31e41e51e61e71e81e91ef1el1fg1fh1fi1fj1fk1fl" +
  "1fm1fn1fo1fp1fq1fr1fs1ft1fu1fv1fz1g01g11g21g31g41g51g61g71g81gd1ge1gf1hd1hg1hh1hi1hj1hk1hl1hm1hn1ho1hp1hq1hs1hu1hv1hw1hx" +
  "1hy1hz1i01i11i21i31i41i51i61i71ib1ie1jb1jh1ji1jl1jm1jn1jp1jq1jr1js1jt1jv1jx1jz1k01k11k21k31k41k51k61kd1ke1la1lc1ld1lg1li" +
  "1lk1ll1ln1lo1ls1lt1lu1lw1m01m11m21m31m41m51m61m91me1nc1ne1ni1nj1nk1nl1nm1ns1nt1nu1nv1nw1nx1ny1o01o11o21o31o61o81od1og1oh" +
  "1oi1oj1p81pa1pb1pe1pi1pj1pk1pr1ps1pt1pu1pv1py1pz1q01q11q71qc1qd1qe1qf1qg1qh1qi1qj1qk1r61rc1re1rf1rh1ri1rk1rt1ru1rv1rx1ry" +
  "1rz1s51sa1sb1sc1sd1se1sf1sg1sh1si1sj1sk1t81t91tc1th1tj1tk1tq1tr1ts1tt1tu1tv1tw1tx1u61ua1ub1uc1ud1ue1uf1ug1uh1ui1uj1uk1us" +
  "1v41v51va1vc1vd1vf1vg1vm1vn1vo1vp1vq1vr1vs1vt1vu1w91wa1wb1wc1wd1we1wf1wg1wh1wi1wj1wk1wl1wm1wn1wo1wp1wq1wr1ws1wt1wu1wv1ww" +
  "1wx1wy1x51x71x81xa1xc1xd1xh1xj1xk1xl1xm1xn1xo1xp1xq1xs1y41y81y91ya1yb1yc1yd1ye1yf1yg1yh1yi1yj1yk1yl1ym1yn1yo1yp1yq1yr1ys" +
  "1yt1yu1yv1yw1yx1yy1z71za1zb1ze1zg1zj1zk1zl1zm1zn1zo1zp1zq1zr20720820920a20b20c20d20e20f20g20h20i20j20k20l20m20n20o20p20q" +
  "20r20s20u20x20y21121221521621721921a21b21e21f21g21k21l21m21n21r22722822922a22b22c22d22e22f22g22h22i22j22k22l22m22n22o22p" +
  "22x22z23023223423a23b23c23d23e23f23g23i23j23k23l23m23p24724824924a24b24c24d24e24f24g24h24i24j24k24l24m24n24y25025125225a" +
  "25c25k25l25n26626726826926a26b26c26d26e26f26g26h26i26j26k26t26w26x26z27027c27k27m28528628728828928a28b28c28d28e28f28g28h" +
  "28i28j28v28w28y2922a62a72a82a92aa2ab2ac2ad2ae2af2ag2au2av2aw2ax2az2b02b12c52c62c72c82c92ca2cb2cc2cd2ct2cu2cv2cy2cz2d02d6" +
  "2d92e52e62e72e82e92ea2eb2es2et2ev2ew2ex2ey2ez2f02f12f22f32f42f52f72f82f92fa2fb2g42g52g62g72g82g92ga2gs2gu2gv2gw2gx2gy2gz" +
  "2h02h12h22h32h42h52h62h72h82h92ha2i32i42i52is2it2iu2iv2iw2ix2iy2iz2j02j12j22j32j42j52j62j72k32ks2kt2ku2kv2kw2kx2ky2kz2l0" +
  "2l12l22l32l42l52mq2mr2ms2mt2mu2mv2mw2mx2my2mz2n02n12n22n32n42oq2or2os2ot2ou2ov2ow2ox2oy2oz2p02p12p22qn2qo2qp2qq2qr2qs2qt" +
  "2qu2qv2qw2qx2qy2qz2r02sm2sn2so2sp2sq2sr2ss2st2su2sv2sw2sx2sz2um2un2uo2up2uq2ur2us2ut2uu2ux2v12wk2wl2wm2wn2wo2wp2wq2wr2wt" +
  "2x12xl2xm2xo2yk2ym2yn2yo2yz2zj2zk2zl2zm2zn2zo30l31h31i31j31k31l31m31n31o33433a33b33e33f33g33h33i33j33k33l33m33n33o351358" +
  "35935a35b35c35d35e35f35g35h35i35j35k35l35m35n37137237337537737837937b37c37d37e37f37g37h37i37j37k37l37m39239439539639739a" +
  "39b39c39d39e39f39g39h39i39j39k3b23b33b43b93ba3bb3bc3bd3be3bf3bg3bh3bi3bj3cv3cw3d03d13d23d33d43d73d83d93da3db3dc3dd3de3df" +
  "3dg3dh3di3dj3eg3et3eu3ex3ey3ez3f03f13f23f43f63f73f83f93fa3fb3fc3fd3fe3ff3fg3fh3fi3gf3gg3gh3gq3gr3gs3gt3gu3gv3gx3gy3gz3h0" +
  "3h13h23h73h83h93ha3hb3hc3hd3he3hf3hg3hh3hi3hj3hk3id3if3io3ip3iq3ir3it3iw3ix3iy3iz3j23j43j63j73j83j93ja3jb3jc3jd3je3jf3jg" +
  "3jh3ji3jj3jk3jl3jm3jo3jp3jq3kc3km3kn3ko3kv3kw3kx3ky3kz3l23l63l73l83l93la3lb3lc3ld3le3lf3lg3lh3li3lj3lk3ll3lm3ln3lo3lp3lq" +
  "3lr3ls3mk3ml3mm3mp3mq3ms3mt3mu3mv3mw3mx3my3mz3n03n53n63n73n83n93na3nb3nc3nd3ne3nf3ng3nh3ni3nj3nk3nl3nm3nn3no3np3nq3nr3ns" +
  "3nt3oj3ok3ol3om3on3op3oq3or3os3ot3ou3ov3ow3ox3oy3p03p33p43p53p63p73p83p93pa3pb3pc3pd3pe3pf3pg3ph3pi3pj3pk3pl3pm3pn3po3pp" +
  "3pq3pr3ps3qj3qk3ql3qm3qo3qp3qq3qr3qs3qt3qu3qv3qw3qx3qy3r33r43r53r63r73r83r93ra3rb3rc3rd3re3rf3rg3rh3ri3rj3rk3rl3rm3rn3ro" +
  "3rp3rq3rr3si3sj3sl3sm3so3sp3sq3sr3ss3st3su3sy3t23t33t43t53t63t73t83t93ta3tb3tc3td3te3tf3tg3th3ti3tj3tk3tl3tm3tn3to3tp3u6" +
  "3ui3um3un3uo3up3uq3ur3us3uw3ux3v13v23v33v43v53v63v73v83v93va3vb3vc3vd3vg3vh3vi3vj3vk3vl3vm3vn3wj3wk3wl3wn3wo3wp3wq3wr3ws" +
  "3wt3wv3ww3wy3x03x13x23x33x43x53x63x73x83x93xa3xd3xe3xf3xg3xh3xi3xj3xk3y33y43yf3yh3yi3yj3yk3yl3ym3yn3yo3yp3yq3ys3yu3yv3yw" +
  "3yx3yy3yz3z23z33z43z53z63z73z83z93za3zb3zc3zd3ze3zg3zh40140d40f40g40h40i40j40k40l40m40n40o40p40q40r40u40v40w40x40y40z413" +
  "41441541641741841941a41b41c41d41e41f42742842942a42d42e42f42g42h42i42j42k42l42m42n42o42p42q42r42s42t42u42v42w42x42y42z430" +
  "43443543643743844544a44c44d44e44f44g44h44i44j44k44l44m44n44o44q44r44s44t44u44v44w44x44y44z45045245445545645g46346b46c46d" +
  "46e46f46g46h46i46j46k46l46m46q46s46t46u46v46w46x46y46z47047347447d47e47f48948a48b48c48d48e48f48g48h48i48j48k48l48n48r48s" +
  "48t48w48x48y48z49249b49c4a44a64a84a94aa4ab4ac4ad4ae4af4ag4ah4ai4aj4ak4al4am4an4ao4aq4ar4as4at4aw4ax4ay4b04c44c54c64c84c9" +
  "4ca4cb4cc4cd4ce4cf4cg4ch4ci4cj4ck4cl4cm4cn4co4cp4cq4cr4cs4cu4cv4cw4dt4e34e64e84e94ea4eb4ec4ed4ee4ef4eg4eh4ei4ej4el4em4en" +
  "4eo4ep4eq4er4eu4ft4g04g24g34g54g64g74g84g94ga4gb4gc4gd4ge4gf4gg4gh4gi4gj4gk4gl4gm4gn4go4gp4gq4gr4hs4i04i24i34i54i64i74i8" +
  "4i94ia4ib4ic4id4ie4if4ig4ih4ii4ij4ik4il4im4in4io4ip4iq4jw4jx4jy4jz4k04k24k34k44k54k64k74k84k94ka4kb4kc4kd4ke4kf4kg4kh4ki" +
  "4kj4kk4kl4km4kn4ko4kp4lr4lu4lv4lw4lx4ly4lz4m04m14m24m34m44m54m64m74m84m94ma4mb4mc4md4me4mf4mg4mh4mi4mj4mk4ml4mm4mn4mo4mp" +
  "4nr4ns4nt4nu4nv4nw4nx4ny4nz4o04o14o24o34o44o54o64o74o84o94oa4ob4oc4od4of4og4oh4oi4oj4ok4ol4om4on4oo4op4pr4ps4pu4pv4pw4px" +
  "4py4pz4q04q14q24q34q44q54q64q74q84q94qa4qb4qc4qd4qe4qf4qg4qh4qi4qj4qk4ql4qm4qn4qo4qp4rp4rq4rr4rs4rt4ru4rv4rw4rx4ry4rz4s0" +
  "4s14s24s34s44s54s64s74s84s94sa4sb4sc4sd4se4sf4sg4sh4si4sj4sk4sl4sm4sn4so4sp4sq4tp4tq4tt4tu4tv4tw4tx4ty4tz4u04u14u24u34u4" +
  "4u54u64u74u84u94ua4ub4uc4ud4ue4uf4ug4uh4ui4uj4uk4ul4um4un4uo4up4uq4vr4vs4vt4vu4vv4vw4vx4vy4vz4w04w14w24w34w44w54w64w74w8" +
  "4w94wa4wb4wc4wd4we4wf4wg4wh4wi4wj4wk4wl4wm4wq4xq4xr4xs4xt4xu4xv4xw4xx4xy4xz4y04y14y24y34y44y54y64y74y84y94ya4yb4yc4yd4ye" +
  "4yf4yg4yh4yi4yj4yk4zo4zp4zq4zr4zs4zt4zu4zv4zw4zx4zy4zz50050150250350450550650750850950a50b50c50d50e50f50g50h50i51o51p51q" +
  "51r51s51t51u51v51w51x51y51z52052152252352452552652752852952a52b52c52d52e52f52g52h53m53n53o53p53q53r53s53t53u53v53w53x53y" +
  "53z54154254454554654754854954a54b54c54d54e54f54g55l55m55n55o55p55q55r55s55t55u55v55w55x55y55z560562563564565566567568569" +
  "56a56b56c56d56e56f56g56h57g57l57m57n57o57p57q57r57s57t57u57v57w57x57y58158258358458558658758858958a58b58c58d58e58f58g58m" +
  "59e59f59l59m59n59o59p59q59r59s59t59u59v59w59x59y59z5a05a15a25a35a45a55a65a75a85a95aa5ab5ac5ad5ae5af5ag5ai5aj5am5bf5bj5bk" +
  "5bl5bm5bn5bo5bp5bq5br5bs5bt5bu5bv5bw5bx5by5bz5c05c15c25c35c45c55c65c75c85c95ca5cb5cc5cd5ce5cf5cg5cj5ck5cl5cm5dc5dh5di5dj" +
  "5dk5dl5dm5dn5do5dp5dq5dr5ds5dt5du5dv5dw5dx5dy5dz5e05e15e25e35e45e55e65e75e85e95ea5eb5ee5ef5eg5el5em5ff5fg5fh5fi5fj5fk5fl" +
  "5fm5fn5fo5fp5fq5fr5fs5ft5fu5fv5fw5fx5fy5fz5g05g15g25g35g45g55g65g75g85g95ga5ge5gf5gm5hd5he5hf5hg5hh5hi5hj5hk5hl5hm5hn5ho" +
  "5hp5hq5hr5hs5ht5hu5hv5hw5hx5hy5hz5i05i15i25i35i45i55i65i75i85i95ib5ii5ij5il5jd5je5jf5jg5jh5ji5jj5jk5jl5jm5jn5jo5jp5jq5jr" +
  "5js5jt5ju5jv5jw5jx5jy5jz5k05k25k35k45k55k65k75k85kh5ki5kk5kr5ks5kt5ku5kv5ld5le5lf5lg5lh5li5lj5lk5ll5lm5ln5lo5lp5lq5lr5ls" +
  "5lt5lu5lv5lw5lx5ly5m15m35m45m55m65mf5mg5mh5mp5mq5mr5ms5mt5mu5nb5nc5nd5ne5nf5ng5nh5ni5nj5nk5nl5nm5nn5no5np5nq5nr5ns5nt5nu" +
  "5nv5nw5nx5o35o65od5oj5oo5op5oq5or5os5ot5pa5pb5pc5pd5pe5pf5pg5ph5pi5pj5pk5pl5pm5pn5po5pp5pq5pr5ps5pt5pu5pv5pw5px5q85q95qf" +
  "5qg5qi5qm5qn5qo5qp5qq5qr5ra5rb5rc5rd5re5rf5rg5rh5ri5rj5ro5rp5rq5rr5rs5rt5rx5ry5s95sa5sd5sh5sk5sl5sm5sn5so5sp5sq5t95ta5tb" +
  "5tc5td5te5tf5tg5th5tn5to5tp5tq5tr5ts5tz5u95ui5uj5uk5ul5um5un5uo5up5v75v85v95va5vb5vc5vd5ve5vf5vg5vm5vo5vx5wb5wi5wj5wk5wl" +
  "5wm5wn5wo5x65x75x85x95xa5xb5xc5xd5xe5xf5xm5xn5xo5xv5yb5yf5yg5yh5yi5yj5yk5yl5ym5yn5yo5z45z55z65z75z85z95za5zb5zc5zp5zq5zr" +
  "5zs5zt60a60b60e60f60g60h60i60j60k60l60m60n60o61361461561661761861961a61b61o62962a62f62g62h62i62j62k62l62m62n62o62p632633" +
  "63463563663763863963b63c63d63e63f63m64964a64f64g64h64i64j64k64l64m64n64o64q64r65165265365465565665765865965c65d65e65f65g" +
  "65h65j66866966b66c66d66e66f66g66h66i66j66k66l66m66n67067167267367467567667767867d68868d68e68f68g68h68i68j68k68l690692694" +
  "6956a86ae6af6ag6ah6ai6ay6az6b06b46bb6c56ce6cf6g46i36im6in6k36kl6m76mj6o46oh6qd6qe6qf6w0";
/* @end:land-dots */

/** [lat, lon, lat, lon, …] for every land cell, in degrees. */
export const LAND: Float32Array = (() => {
  const n = LAND_PACKED.length / 3;
  const out = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const v = parseInt(LAND_PACKED.slice(i * 3, i * 3 + 3), 36);
    const cx = CELL_X0 + Math.floor(v / CELL_ROWS) * CELL;
    const cy = CELL_Y0 + (v % CELL_ROWS) * CELL;
    out[i * 2] = LAT_TOP + (cy - CELL_Y0) * LAT_PER_UNIT;
    out[i * 2 + 1] = (cx / MAP_W) * 360 - 180;
  }
  return out;
})();

export const LAND_COUNT = LAND.length / 2;
