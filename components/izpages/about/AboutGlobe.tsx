"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import { ARCS, CITIES, LAND, LAND_COUNT, TIER_LABEL, latLonToVec3, type GlobeCity } from "./globe-data";
import { AboutGlobeStill } from "./AboutGlobeStill";

/* ============================================================
   AboutGlobe — the signature of /about-us.

   The aceternity "github globe" idea, rebuilt on what this repo
   already carries: three, @react-three/fiber and drei. NO new
   dependency — three-globe would have added ~180KB and a second
   copy of the earth topology.

   WHAT IT IS
     · a solid sphere painted in the page's own background token,
       so everything on the far side is occluded and the thing reads
       as a planet rather than a wire ball;
     · ~3,000 dots that ARE THE LAND — one per lattice point where
       Natural Earth says there is land, tested at build time (see
       the LAND FIELD note in globe-data.ts). Dots and markers go
       through the same `latLonToVec3`, so a city cannot drift off
       its coastline. Africa, the Americas, Eurasia and Australia
       are meant to be nameable at a glance;
     · a 30° graticule, one hairline, barely there;
     · eleven named sites in three tiers that match the legend
       printed under the globe: HQ (largest + pulsing halo), the
       three other offices (orange, smaller), and the
       partner-delivered regions (ink, dimmer);
     · three arcs out of the HQ. The WHOLE arc is drawn, always,
       from the Bengaluru marker to the destination marker; a
       brighter head travels along it. Nothing fades out mid-flight.

   WHY IT IS NOT A PILE OF <mesh> JSX
     The scene is built once into a single THREE.Group and handed to
     r3f as a `<primitive>`. That keeps the reconciler out of a
     2,789-point buffer, sidesteps the `<line>` intrinsic that
     collides with SVG's in React 19's JSX namespace, and gives one
     obvious place to dispose everything on unmount.

     The ONE exception is the hover targets: eleven invisible
     hit-spheres declared in JSX, because r3f's pointer events only
     reach objects it created itself. They are transparent with
     opacity 0, so they cost a raycast and nothing else.

   COST CONTROL
     · the module is only ever reached through next/dynamic with
       ssr:false, and the parent does not mount it until the section
       is near the viewport — so nothing here touches LCP;
     · phones get AboutGlobeStill instead (the parent decides);
     · prefers-reduced-motion renders ONE frame (`frameloop="demand"`)
       with no auto-rotation and the arcs drawn whole — still
       draggable, because drei invalidates on control change.
   ============================================================ */

type Palette = { fill: string; dot: string; grat: string; mark: string; accent: string };

type Hover = { name: string; tier: GlobeCity["tier"]; x: number; y: number };

const ARC_SEG = 160;
/** length of the bright travelling head, in segments */
const ARC_HEAD = 30;

/* Longitude that faces the camera at rest. latLonToVec3 puts lon −90
   in front by construction, so the group is turned by −(lon + 90) to
   bring India round. Without it the page opens on the Pacific and the
   four orange dots the section is about are behind the planet. */
const FRONT_LON = 74;
const GROUP_ROT = THREE.MathUtils.degToRad(-(FRONT_LON + 90));

/** Marker radius per tier — this is what the legend's three dots map onto. */
const TIER_SIZE: Record<GlobeCity["tier"], number> = { hq: 0.026, office: 0.018, partner: 0.0155 };

/* Four shells, all within 0.5% of each other. The gaps are deliberate
   and small: the fill sphere sits at exactly 1, so a point on the far
   side is hidden the instant it crosses the horizon. At the old 0.988
   there was 9° of slack and the back of the map bled round the limb as
   a dense ring. */
const R_FILL = 1;
const R_GRAT = 1.0012;
const R_DOT = 1.0018;
/** the fill-coloured clearing punched under each marker */
const R_SOCKET = 1.0035;
/** Every marker sits on this shell; the arcs end on it too, so an arc
    lands ON its destination rather than under it. */
const MARK_R = 1.005;

/** radius of one land dot, in world units. The land grid is 2.786° of
    longitude wide, i.e. ~0.0486 units at the equator, so this is a dot
    just over 40% of the pitch: wide enough that a coastline reads as a
    line, narrow enough that the limb does not fuse into a black rim. */
const DOT_R = 0.0105;

function buildGlobe(c: Palette, reduced: boolean) {
  const group = new THREE.Group();
  group.rotation.y = GROUP_ROT;
  const disposables: { dispose(): void }[] = [];
  const track = <T extends { dispose(): void }>(x: T) => {
    disposables.push(x);
    return x;
  };

  /* ---------- the body ---------- */
  const fillGeo = track(new THREE.SphereGeometry(R_FILL, 96, 64));
  const fillMat = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(c.fill) }));
  group.add(new THREE.Mesh(fillGeo, fillMat));

  /* ---------- graticule ----------
     Drawn BEFORE the land so the land dots sit on top of it. */
  const seg: number[] = [];
  const push = (a: [number, number, number], b: [number, number, number]) => seg.push(...a, ...b);
  for (let lat = -60; lat <= 60; lat += 30) {
    for (let i = 0; i < 120; i++) {
      push(latLonToVec3(lat, -180 + i * 3, R_GRAT), latLonToVec3(lat, -180 + (i + 1) * 3, R_GRAT));
    }
  }
  for (let lon = -180; lon < 180; lon += 30) {
    for (let i = 0; i < 60; i++) {
      push(latLonToVec3(-90 + i * 3, lon, R_GRAT), latLonToVec3(-90 + (i + 1) * 3, lon, R_GRAT));
    }
  }
  const gratGeo = track(new THREE.BufferGeometry());
  gratGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(seg), 3));
  const gratMat = track(new THREE.LineBasicMaterial({ color: new THREE.Color(c.grat), transparent: true, opacity: 0.75 }));
  group.add(new THREE.LineSegments(gratGeo, gratMat));

  /* ---------- the land ----------
     One disc per land cell of the baked field, laid flat on the
     surface as an InstancedMesh.

     THREE.Points was the obvious choice and the wrong one: a point
     sprite is a screen-facing quad carrying ONE depth value, so near
     the limb — where the sphere falls away fast across a few pixels —
     half of every dot fails the depth test and the map turns into a
     field of bitten crescents. A tangent disc has real geometry: it is
     depth-tested per fragment, it foreshortens into an ellipse toward
     the limb the way a mark painted on a ball actually would, and the
     whole far hemisphere is removed for free by back-face culling. */
  const dotGeo = track(new THREE.CircleGeometry(DOT_R, 10));
  const dotMat = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(c.dot) }));
  const land = track(new THREE.InstancedMesh(dotGeo, dotMat, LAND_COUNT));
  {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const v = new THREE.Vector3();
    const n = new THREE.Vector3();
    const one = new THREE.Vector3(1, 1, 1);
    /* CircleGeometry lies in XY facing +Z, so each instance is turned
       from +Z onto its own outward normal. */
    const face = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < LAND_COUNT; i++) {
      v.set(...latLonToVec3(LAND[i * 2], LAND[i * 2 + 1], R_DOT));
      n.copy(v).normalize();
      q.setFromUnitVectors(face, n);
      land.setMatrixAt(i, m.compose(v, q, one));
    }
    land.instanceMatrix.needsUpdate = true;
  }
  group.add(land);

  /* ---------- the named sites ---------- */
  const markGeo = track(new THREE.SphereGeometry(1, 14, 12));
  const socketGeo = track(new THREE.CircleGeometry(1, 20));
  const socketMat = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(c.fill) }));
  let halo: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial } | null = null;
  CITIES.forEach((city) => {
    const hq = city.tier === "hq";
    const office = city.tier === "office";
    const p = latLonToVec3(city.lat, city.lon, MARK_R);

    /* A clearing in the land field, tangent to the surface. Without it
       a partner marker is one ink dot among two thousand ink dots. */
    const socketAt = latLonToVec3(city.lat, city.lon, R_SOCKET);
    const socket = new THREE.Mesh(socketGeo, socketMat);
    socket.position.set(...socketAt);
    socket.lookAt(socketAt[0] * 2, socketAt[1] * 2, socketAt[2] * 2);
    socket.scale.setScalar(TIER_SIZE[city.tier] * 2.4);
    group.add(socket);

    const mat = track(
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(hq || office ? c.accent : c.mark),
        transparent: true,
        opacity: hq ? 1 : office ? 0.96 : 0.82,
      })
    );
    const m = new THREE.Mesh(markGeo, mat);
    m.position.set(...p);
    m.scale.setScalar(TIER_SIZE[city.tier]);
    group.add(m);

    /* Only the HQ pulses. Four pulsing dots read as four equals; one
       reads as the place the other three answer to — which is the
       distinction the legend is trying to draw. */
    if (hq) {
      const hmat = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(c.accent), transparent: true, opacity: 0.3 }));
      const h = new THREE.Mesh(markGeo, hmat);
      h.position.set(...p);
      h.scale.setScalar(reduced ? 0.05 : 0.03);
      if (reduced) hmat.opacity = 0.16;
      group.add(h);
      halo = { mesh: h, mat: hmat };
    }
  });

  /* ---------- arcs ----------
     The full curve is a permanent line at low opacity, so every arc
     is visibly attached to BOTH markers at every instant. The moving
     part is a short bright window over the same buffer plus a comet
     head; when the window wraps, the arc is still there. */
  const arcs: { geo: THREE.BufferGeometry; head: THREE.Mesh; pts: THREE.Vector3[]; phase: number }[] = [];
  const headGeoShared = track(new THREE.SphereGeometry(1, 10, 8));
  ARCS.forEach(([fromName, toName], i) => {
    const a = CITIES.find((c2) => c2.name === fromName);
    const b = CITIES.find((c2) => c2.name === toName);
    if (!a || !b) return;
    const s = new THREE.Vector3(...latLonToVec3(a.lat, a.lon, 1)).normalize();
    const e = new THREE.Vector3(...latLonToVec3(b.lat, b.lon, 1)).normalize();
    /* A great circle, slerped, with a sine hump for altitude.

       This used to be a quadratic Bézier through a lifted midpoint,
       and that is why the long arcs looked broken: for Bengaluru →
       São Paulo the two ends are 125° apart, the Bézier's own midpoint
       pulls the curve toward the chord, and the middle of the flight
       ended up at radius 0.98 — INSIDE the planet, correctly hidden by
       it. A slerp can never do that: every sample is on the sphere
       before the altitude is added, so the arc is above the surface for
       its whole length and lands exactly on both markers. */
    const omega = Math.acos(THREE.MathUtils.clamp(s.dot(e), -1, 1));
    const sinO = Math.sin(omega);
    /* the further the hop, the higher it flies — a Bengaluru–Mumbai
       hop that arched like a Bengaluru–São Paulo one would look
       ridiculous */
    const lift = 0.06 + 0.16 * (omega / Math.PI);
    const pts: THREE.Vector3[] = [];
    for (let k = 0; k <= ARC_SEG; k++) {
      const t = k / ARC_SEG;
      const v =
        sinO < 1e-6
          ? s.clone()
          : s
              .clone()
              .multiplyScalar(Math.sin((1 - t) * omega) / sinO)
              .addScaledVector(e, Math.sin(t * omega) / sinO);
      pts.push(v.normalize().multiplyScalar(MARK_R + lift * Math.sin(Math.PI * t)));
    }

    const baseGeo = track(new THREE.BufferGeometry().setFromPoints(pts));
    const baseMat = track(
      new THREE.LineBasicMaterial({ color: new THREE.Color(c.accent), transparent: true, opacity: reduced ? 0.7 : 0.5 })
    );
    group.add(new THREE.Line(baseGeo, baseMat));

    if (reduced) return;

    const traceGeo = track(new THREE.BufferGeometry().setFromPoints(pts));
    const traceMat = track(new THREE.LineBasicMaterial({ color: new THREE.Color(c.accent), transparent: true, opacity: 1 }));
    traceGeo.setDrawRange(0, ARC_HEAD);
    group.add(new THREE.Line(traceGeo, traceMat));

    const headMat = track(new THREE.MeshBasicMaterial({ color: new THREE.Color(c.accent) }));
    const head = new THREE.Mesh(headGeoShared, headMat);
    head.scale.setScalar(0.011);
    head.position.copy(pts[0]);
    group.add(head);

    arcs.push({ geo: traceGeo, head, pts, phase: i / ARCS.length });
  });

  return { group, halo: halo as { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial } | null, arcs, disposables };
}

/* ============================================================
   Hover targets — the only JSX objects in the scene.

   Eleven spheres 4x the size of the largest marker, fully
   transparent. They give the pointer something generous to find
   (the real markers are 1–3px on screen) and they are what r3f's
   raycaster can attach handlers to.
   ============================================================ */
function HoverTargets({ onHover }: { onHover: (h: Hover | null) => void }) {
  const camera = useThree((s) => s.camera);

  const pick = useCallback(
    (city: GlobeCity, ignoreHeld: boolean) => (e: ThreeEvent<PointerEvent>) => {
      /* Moving with a button down is a drag, not a hover. */
      if (ignoreHeld && e.buttons) return;
      e.stopPropagation();
      const world = new THREE.Vector3();
      e.object.getWorldPosition(world);
      /* The hit-spheres are invisible, so the raycaster happily finds
         the ones on the FAR side of the planet. A point is only
         hoverable if its own surface normal faces the camera. */
      const normal = world.clone().normalize();
      const toCam = camera.position.clone().sub(world).normalize();
      if (normal.dot(toCam) <= 0.02) return;
      const ndc = world.clone().project(camera);
      onHover({ name: city.name, tier: city.tier, x: ndc.x * 0.5 + 0.5, y: -ndc.y * 0.5 + 0.5 });
    },
    [camera, onHover]
  );

  return (
    <group rotation-y={GROUP_ROT}>
      {CITIES.map((city) => (
        <mesh
          key={city.name}
          position={latLonToVec3(city.lat, city.lon, MARK_R)}
          onPointerOver={pick(city, true)}
          onPointerMove={pick(city, true)}
          /* touch: a tap opens the label. OrbitControls only clears it
             once the planet actually turns, so a tap that does not
             drag keeps it. */
          onPointerDown={pick(city, false)}
          onPointerOut={() => onHover(null)}
        >
          <sphereGeometry args={[0.055, 8, 6]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function GlobeScene({ palette, reduced }: { palette: Palette; reduced: boolean }) {
  const built = useMemo(() => buildGlobe(palette, reduced), [palette, reduced]);

  useEffect(() => {
    const { disposables } = built;
    return () => disposables.forEach((d) => d.dispose());
  }, [built]);

  useFrame(({ clock }) => {
    if (reduced) return;
    const t = clock.elapsedTime;
    if (built.halo) {
      const p = (t * 0.5) % 1;
      built.halo.mesh.scale.setScalar(0.026 + p * 0.055);
      built.halo.mat.opacity = 0.38 * (1 - p);
    }
    for (const a of built.arcs) {
      const p = (t * 0.15 + a.phase) % 1;
      const start = Math.floor(p * (ARC_SEG - ARC_HEAD));
      a.geo.setDrawRange(start, ARC_HEAD);
      a.head.position.copy(a.pts[Math.min(ARC_SEG, start + ARC_HEAD - 1)]);
    }
  });

  return <primitive object={built.group} />;
}

const FALLBACK: Record<"paper" | "dark", Palette> = {
  paper: { fill: "#f2f1ec", dot: "#4d4a3c", grat: "#d3cfc3", mark: "#2f2c26", accent: "#f2480a" },
  dark: { fill: "#0e0f12", dot: "#979db0", grat: "#2e323a", mark: "#d3d6de", accent: "#ff6a2c" },
};

export default function AboutGlobe({ theme }: { theme: "paper" | "dark" }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [palette, setPalette] = useState<Palette | null>(null);
  const [reduced, setReduced] = useState(false);
  const [live, setLive] = useState(false);
  const [small, setSmall] = useState(false);
  const [hover, setHover] = useState<Hover | null>(null);
  const dragging = useRef(false);

  /* The canvas cannot read a CSS custom property, so the tokens are
     resolved off the live DOM once per theme and handed in as hexes.
     about.css declares all five as flat hex for exactly this reason —
     an rgba() token would not parse into a THREE.Color. */
  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const cs = getComputedStyle(el);
    const read = (name: string, fb: string) => {
      const v = cs.getPropertyValue(name).trim();
      return /^#|^rgb/.test(v) ? v : fb;
    };
    const fb = FALLBACK[theme];
    setPalette({
      fill: read("--ab-globe-fill", fb.fill),
      dot: read("--ab-globe-dot", fb.dot),
      grat: read("--ab-globe-grat", fb.grat),
      mark: read("--ab-globe-mark", fb.mark),
      accent: read("--orange", fb.accent),
    });
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 720px)");
    const on = () => setSmall(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  /* Anchor the plate so it can never leave the square. Near the left
     edge it hangs off the marker's right, near the right edge off its
     left, and in the middle it is centred — so no clamp is needed and
     the tail always points at the dot. */
  const anchor = hover ? (hover.x < 0.24 ? "start" : hover.x > 0.76 ? "end" : "mid") : "mid";
  const below = hover ? hover.y < 0.14 : false;

  return (
    <div
      className="ab-globe-canvas"
      ref={hostRef}
      data-live={live ? "1" : undefined}
      data-hover={hover ? "1" : undefined}
      onPointerLeave={() => setHover(null)}
    >
      {/* The drawn globe stays under the canvas: it is what shows for
          the frame before WebGL is up, all that shows if the context
          is refused — and it is the accessible name for the whole
          thing, since a <canvas> of dots describes itself to nobody. */}
      <div className="ab-globe-under">
        <AboutGlobeStill label={false} />
      </div>

      {palette ? (
        <Canvas
          /* 1.5 rather than 1.75 on a small screen: phones report the
             highest ratios and this is the one knob that changes how
             many pixels the sphere costs per frame. */
          dpr={[1, small ? 1.5 : 1.75]}
          /* asin(1/3.85) ≈ 15.1° against a 19° half-fov: the sphere
             fills ~79% of the frame. Closer than this and the globe is
             clipped square by the viewport (that is what it looked like
             at 2.35) — and the São Paulo arc, which flies over the
             horizon and is drawn OUTSIDE the silhouette on its way
             there, ran off the left edge at 3.5. */
          camera={{ position: [0, 0.45, 3.85], fov: 38 }}
          frameloop={reduced ? "demand" : "always"}
          gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
          onCreated={({ gl }) => {
            gl.setClearAlpha(0);
            setLive(true);
          }}
        >
          <GlobeScene palette={palette} reduced={reduced} />
          <HoverTargets onHover={setHover} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableDamping
            dampingFactor={0.08}
            rotateSpeed={0.42}
            /* Auto-rotation stops while a label is open, otherwise the
               planet slides out from under the tooltip's tail. */
            autoRotate={!reduced && !hover}
            autoRotateSpeed={0.42}
            minPolarAngle={Math.PI * 0.2}
            maxPolarAngle={Math.PI * 0.8}
            /* The label clears when the planet TURNS, not when a finger
               lands: `start` fires on a tap too, and on touch that would
               race the tap open and shut. `change` under a held pointer
               is unambiguously a rotate. */
            onStart={() => {
              dragging.current = true;
            }}
            onEnd={() => {
              dragging.current = false;
            }}
            onChange={() => {
              if (dragging.current) setHover(null);
            }}
          />
        </Canvas>
      ) : null}

      {hover ? (
        <span
          className="ab-globe-tip"
          data-anchor={anchor}
          data-below={below ? "1" : undefined}
          style={{ left: `${(hover.x * 100).toFixed(2)}%`, top: `${(hover.y * 100).toFixed(2)}%` }}
          aria-hidden="true"
        >
          {hover.name}
          <i>{TIER_LABEL[hover.tier]}</i>
        </span>
      ) : null}
    </div>
  );
}
