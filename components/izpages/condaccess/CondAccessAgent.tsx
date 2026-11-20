"use client";

import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PCFSoftShadowMap,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  SRGBColorSpace,
  Scene,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* ============================================================
   CondAccessAgent — THE THING THAT READS THE REQUEST.

   A small ceramic robot that stands on a pedestal and turns to look at
   whatever the page is currently showing it: who is asking, which
   group they are in, which application they are reaching for, what
   they are entitled to, and what machine it came from.

   ------------------------------------------------------------
   THE HEAD IS A COIN, NOT A BOX AND NOT A BALL.

   A flat disc with real thickness, facing the reader, carrying the
   InstaSafe mark on its face. The mark is already a circle, which is
   why it is the mark here and not the lockup: the lockup is horizontal
   and carries the wordmark, and squeezing it onto a disc would crop
   or squash it. Nothing else on the figure carries a mark; a second
   one on the plinth only competed with the face, which is the thing
   being looked at.

   The mark's purple centre becomes the face. In the source SVG it is
   one ellipse, `cx 457.77 cy 461.66 r ~155` in a 917.98-wide viewBox,
   so it sits dead centre at 16.8% of the width. That number is what
   sizes the eye screen below: anything else and the eyes sit off the
   purple.

   ------------------------------------------------------------
   THE MARK IS THE REAL ASSET, rasterised at runtime. The SVG is drawn
   into a canvas rather than redrawn as code, so the rings stay exactly
   the rings design shipped and nothing has to be maintained twice.

   ------------------------------------------------------------
   TWO THEMES. The ceramic stays ceramic in both, because a white robot
   is the product and not a colour choice. What changes is the field it
   stands in and how hard the lights push, so it reads as a lit object
   on paper and as a lit object in the dark rather than as a cut-out.
   ============================================================ */

type Theme = "dark" | "paper";

/** Where the purple sits inside the mark, as a fraction of its width.
    Straight out of the SVG: r 154.52 in a 917.98 viewBox. */
const PURPLE_R = 154.52 / 917.98;

const PAL = {
  dark: {
    shell: 0xeceae5,
    shellLight: 0xf7f5f1,
    joint: 0x1b1b1f,
    deep: 0x0f0f12,
    pedestal: 0x242427,
    env: 0.85,
    hemiSky: 0xfff6ee,
    hemiGround: 0x30302f,
    hemiI: 0.5,
    keyI: 2.1,
    rimI: 1.6,
    fillI: 2.4,
    exposure: 1.0,
  },
  paper: {
    shell: 0xf2f0eb,
    shellLight: 0xfbfaf7,
    joint: 0x24242a,
    deep: 0x141418,
    pedestal: 0x2a2928,
    env: 0.95,
    hemiSky: 0xfff6ee,
    hemiGround: 0xd9d2c8,
    hemiI: 0.75,
    keyI: 1.7,
    rimI: 1.2,
    fillI: 2.2,
    exposure: 1.06,
  },
} as const;

const ACCENT = 0xf06823;
const PURPLE = 0x652c8f;
const DEG = Math.PI / 180;

/** What the agent is looking at, in stage fractions (0..1). */
export type LookTarget = { x: number; y: number } | null;

/* An SVG rasterised into a canvas at a size we choose.

   TextureLoader would be the obvious call and it is the wrong one
   here: it loads the file into an image element, and an SVG that
   carries only a viewBox with no width or height gets the 300x150
   default intrinsic size, which squashes the mark into an oval.
   Drawing it ourselves fixes the aspect and the resolution in one
   place. */
function svgTexture(url: string, w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  const img = new Image();
  img.onload = () => {
    const g = c.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, w, h);
    g.drawImage(img, 0, 0, w, h);
    tex.needsUpdate = true;
  };
  img.src = url;
  return tex;
}

/* ── the eye screen canvas ───────────────────────────────────── */
function paintEyes(
  c: HTMLCanvasElement,
  blink: number,
  mood: "read" | "scan" | "allow" | "deny",
  t: number
) {
  const S = 512;
  c.width = S;
  c.height = S;
  const g = c.getContext("2d");
  if (!g) return;

  g.fillStyle = "#2a1140";
  g.fillRect(0, 0, S, S);

  const eye = mood === "deny" ? "#ff8aa0" : mood === "allow" ? "#9dffce" : "#ffffff";

  /* SCANNING IS A SWEEP, NOT A STARE. The agent reading a request has
     to look like it is doing work: a bar travels down the face, the
     eyes narrow to slits as it passes, and tick marks count along the
     edge. Without it the robot just faces things. */
  if (mood === "scan") {
    const sweep = (t * 0.9) % 1;
    const y = S * (0.12 + sweep * 0.76);

    const grad = g.createLinearGradient(0, y - 60, 0, y + 60);
    grad.addColorStop(0, "rgba(255,255,255,0)");
    grad.addColorStop(0.5, "rgba(255,255,255,0.28)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, y - 60, S, 120);

    g.strokeStyle = "rgba(255,255,255,0.85)";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(S * 0.1, y);
    g.lineTo(S * 0.9, y);
    g.stroke();

    /* tick marks down the left edge, counting the sweep */
    g.fillStyle = "rgba(255,255,255,0.35)";
    for (let i = 0; i < 9; i++) {
      const ty = S * (0.14 + i * 0.09);
      const on = ty < y;
      g.globalAlpha = on ? 0.9 : 0.25;
      g.fillRect(S * 0.075, ty, on ? 16 : 9, 3);
    }
    g.globalAlpha = 1;
  }

  g.fillStyle = eye;
  g.shadowColor = eye;
  g.shadowBlur = 26;

  /* the eyes narrow while scanning, which is what sells it as reading
     rather than staring */
  const squint = mood === "scan" ? 0.42 : 1;
  const ry = 56 * squint * Math.max(0.08, 1 - blink);
  for (const cx of [S * 0.37, S * 0.63]) {
    g.beginPath();
    g.ellipse(cx, S * 0.47, 40, ry, 0, 0, Math.PI * 2);
    g.fill();
  }

  g.shadowBlur = 14;
  g.globalAlpha = 0.55;
  g.lineWidth = 10;
  g.lineCap = "round";
  g.strokeStyle = eye;
  g.beginPath();
  if (mood === "deny") {
    g.moveTo(S * 0.42, S * 0.68);
    g.lineTo(S * 0.58, S * 0.68);
  } else if (mood === "scan") {
    g.moveTo(S * 0.44, S * 0.64);
    g.lineTo(S * 0.56, S * 0.64);
  } else {
    g.arc(S * 0.5, S * 0.6, 48, 0.25 * Math.PI, 0.75 * Math.PI);
  }
  g.stroke();
  g.globalAlpha = 1;
  g.shadowBlur = 0;
}

export function CondAccessAgent({
  theme,
  lookRef,
  mood,
  progressRef,
  onReady,
}: {
  /** parent remounts on change, so this is read once at mount */
  theme: Theme;
  /** THE POINT THE HEAD IS WATCHING, as stage fractions, in a REF.
      It moves every frame while the copy rises up the screen, so it
      cannot be a prop: React would re-render the whole stage sixty
      times a second to tell three.js a number it reads itself. */
  lookRef: React.MutableRefObject<LookTarget>;
  mood: "read" | "scan" | "allow" | "deny";
  /** 0..1 down the scroll stage, written by ScrollTrigger every frame.
      A REF, NOT STATE: this changes sixty times a second and React has
      no business re-rendering for it. The render loop reads it
      directly, which is the whole imperative/declarative split. */
  progressRef: React.MutableRefObject<number>;
  onReady: () => void;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const targetRef = lookRef;
  const moodRef = useRef(mood);
  moodRef.current = mood;
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  const progRef = progressRef;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pal = PAL[theme];

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = pal.exposure;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;
    renderer.domElement.className = "cag3-canvas";
    el.appendChild(renderer.domElement);
    onReadyRef.current();

    const scene = new Scene();
    const camera = new PerspectiveCamera(30, 1, 0.1, 100);

    const pmrem = new PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = pal.env;

    scene.add(new HemisphereLight(pal.hemiSky, pal.hemiGround, pal.hemiI));

    const key = new DirectionalLight(0xfff3e6, pal.keyI);
    key.position.set(-3, 5, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 6;
    key.shadow.bias = -0.0005;
    key.shadow.camera.left = -5;
    key.shadow.camera.right = 5;
    key.shadow.camera.top = 5;
    key.shadow.camera.bottom = -5;
    scene.add(key);

    const rim = new DirectionalLight(0xfff0e6, pal.rimI);
    rim.position.set(4, 2, -4);
    scene.add(rim);

    const fill = new PointLight(0xff9a6a, pal.fillI, 7);
    fill.position.set(-3.2, 1.2, 0.6);
    scene.add(fill);

    /* ── materials ───────────────────────────────────────────── */
    const shell = new MeshPhysicalMaterial({
      color: pal.shell,
      roughness: 0.38,
      clearcoat: 0.45,
      clearcoatRoughness: 0.3,
    });
    const shellLight = new MeshPhysicalMaterial({
      color: pal.shellLight,
      roughness: 0.34,
      clearcoat: 0.45,
      clearcoatRoughness: 0.3,
    });
    const joint = new MeshStandardMaterial({ color: pal.joint, roughness: 0.55, metalness: 0.3 });
    const deep = new MeshStandardMaterial({ color: pal.deep, roughness: 0.5, metalness: 0.2 });
    const pedestalMat = new MeshStandardMaterial({ color: pal.pedestal, roughness: 0.9 });

    const root = new Group();
    scene.add(root);

    const body = new Group();
    root.add(body);

    /* ── pedestal ────────────────────────────────────────────── */
    const pedestal = new Mesh(new RoundedBoxGeometry(2.1, 1.5, 2.1, 3, 0.07), pedestalMat);
    /* the soles sit at y -2.13, so the top face has to be there too or
       the figure stands shin-deep in its own plinth */
    pedestal.position.y = -2.88;
    pedestal.receiveShadow = true;
    pedestal.castShadow = true;
    root.add(pedestal);

    /* NO MARK ON THE PLINTH. It was a second logo competing with the
       one on the agent's own face, and the face is the better place
       for it: it is the thing being looked at. */

    /* ── legs ────────────────────────────────────────────────── */
    for (const sx of [-1, 1]) {
      const hip = new Mesh(new SphereGeometry(0.2, 24, 16), joint);
      hip.position.set(sx * 0.34, -1.2, 0);
      hip.castShadow = true;
      body.add(hip);

      const leg = new Mesh(new RoundedBoxGeometry(0.36, 0.72, 0.44, 3, 0.1), shell);
      leg.position.set(sx * 0.34, -1.58, 0);
      leg.castShadow = true;
      body.add(leg);

      const ankle = new Mesh(new SphereGeometry(0.13, 20, 14), joint);
      ankle.position.set(sx * 0.34, -1.94, 0);
      body.add(ankle);

      const foot = new Mesh(new RoundedBoxGeometry(0.46, 0.18, 0.64, 3, 0.07), shellLight);
      foot.position.set(sx * 0.34, -2.04, 0.08);
      foot.castShadow = true;
      body.add(foot);
    }

    /* ── torso ───────────────────────────────────────────────── */
    const torso = new Mesh(new RoundedBoxGeometry(1.32, 1.18, 0.98, 4, 0.26), shell);
    torso.position.y = -0.52;
    torso.castShadow = true;
    body.add(torso);

    const chestTop = new Mesh(new RoundedBoxGeometry(1.1, 0.16, 0.84, 3, 0.07), shellLight);
    chestTop.position.y = 0.02;
    body.add(chestTop);

    /* three small lamps on the chest, in the brand ramp */
    const lamps: Mesh[] = [];
    [0xff8a3d, ACCENT, PURPLE].forEach((col, i) => {
      const lamp = new Mesh(
        new CircleGeometry(0.045, 18),
        new MeshBasicMaterial({ color: col, toneMapped: false })
      );
      lamp.position.set(-0.22 + i * 0.22, -0.3, 0.492);
      body.add(lamp);
      lamps.push(lamp);
    });

    /* two vent slots, so the torso is not a blank box */
    for (const sy of [0, 1]) {
      const slot = new Mesh(new RoundedBoxGeometry(0.52, 0.06, 0.04, 2, 0.02), deep);
      slot.position.set(0, -0.72 - sy * 0.14, 0.48);
      body.add(slot);
    }

    const pelvis = new Mesh(new RoundedBoxGeometry(0.86, 0.22, 0.7, 3, 0.08), joint);
    pelvis.position.y = -1.14;
    body.add(pelvis);

    /* ── arms ────────────────────────────────────────────────── */
    const forearms: Group[] = [];
    const shoulders: Group[] = [];
    for (const sx of [-1, 1]) {
      const shoulder = new Group();
      shoulder.position.set(sx * 0.74, -0.3, 0);
      shoulder.rotation.z = sx * -0.16;
      body.add(shoulder);
      shoulders.push(shoulder);

      const ball = new Mesh(new SphereGeometry(0.22, 24, 16), joint);
      shoulder.add(ball);

      const upper = new Mesh(new RoundedBoxGeometry(0.3, 0.6, 0.32, 3, 0.1), shell);
      upper.position.y = -0.4;
      upper.castShadow = true;
      shoulder.add(upper);

      const elbow = new Mesh(new SphereGeometry(0.16, 20, 14), joint);
      elbow.position.y = -0.74;
      shoulder.add(elbow);

      const forearm = new Group();
      forearm.position.y = -0.74;
      forearm.rotation.x = -0.35;
      shoulder.add(forearm);
      forearms.push(forearm);

      const lower = new Mesh(new RoundedBoxGeometry(0.26, 0.52, 0.28, 3, 0.09), shell);
      lower.position.y = -0.3;
      lower.castShadow = true;
      forearm.add(lower);

      const hand = new Mesh(new RoundedBoxGeometry(0.26, 0.26, 0.22, 3, 0.08), shellLight);
      hand.position.y = -0.66;
      forearm.add(hand);
    }

    /* ── neck ────────────────────────────────────────────────── */
    const neck = new Mesh(new CylinderGeometry(0.17, 0.2, 0.3, 24), joint);
    neck.position.y = 0.17;
    body.add(neck);

    /* ── THE HEAD: a coin ────────────────────────────────────── */
    const head = new Group();
    head.position.y = 0.3;
    body.add(head);

    /* The first pass had R .98 against a 1.32-wide torso and the head
       read as a dinner plate on a doll. The mark needs room to be
       legible and the body still has to own the silhouette. */
    const R = 0.76;
    const THICK = 0.38;
    /* Cylinder draws side, top cap and bottom cap as three groups, so
       the rim takes the accent and the two flat faces take ceramic. */
    const coinGeo = new CylinderGeometry(R, R, THICK, 72, 1, false);
    /* the rim is ceramic, not accent. An orange edge put a second
       ring around a mark that is already made of rings. */
    const coin = new Mesh(coinGeo, [shell, shellLight, shellLight]);
    coin.rotation.x = Math.PI / 2; /* lay the disc so its faces point at the reader */
    coin.position.y = 0.5;
    coin.castShadow = true;
    head.add(coin);

    /* the mark, on the front face, square so the rings stay round */
    const faceTex = svgTexture("/brand/instasafe-mark-color.svg", 1024, 1024);
    const face = new Mesh(
      new CircleGeometry(R * 0.995, 72),
      new MeshBasicMaterial({ map: faceTex, transparent: true, toneMapped: false })
    );
    face.position.set(0, 0.5, THICK / 2 + 0.002);
    head.add(face);

    /* the eye screen, sized and placed on the mark's own purple */
    const eyeCanvas = document.createElement("canvas");
    paintEyes(eyeCanvas, 0, "read", 0);
    const eyeTex = new CanvasTexture(eyeCanvas);
    eyeTex.colorSpace = SRGBColorSpace;
    const screenR = R * 2 * PURPLE_R;
    const screen = new Mesh(
      new CircleGeometry(screenR, 48),
      new MeshPhysicalMaterial({
        color: PURPLE,
        roughness: 0.18,
        clearcoat: 1,
        emissiveMap: eyeTex,
        emissive: new Color(0xffffff),
        emissiveIntensity: 1.5,
      })
    );
    screen.position.set(0, 0.5, THICK / 2 + 0.006);
    head.add(screen);

    /* a dark band around the coin's back, so the disc has a back */
    const backRing = new Mesh(new TorusGeometry(R * 0.76, 0.045, 12, 48), deep);
    backRing.position.set(0, 0.5, -THICK / 2 - 0.02);
    head.add(backRing);

    /* ears, which is what makes it a robot and not a medallion */
    for (const sx of [-1, 1]) {
      const ear = new Mesh(new CylinderGeometry(0.14, 0.14, 0.14, 24), joint);
      ear.rotation.z = Math.PI / 2;
      ear.position.set(sx * (R + 0.05), 0.5, 0);
      head.add(ear);
    }


    /* THREE CAMERA STATES, BLENDED BY SCROLL. The reference glides
       from the whole figure on its plinth to a close-up of the head
       without ever cutting, which is what makes it read as one
       continuous object the page scrolls past rather than three
       separate illustrations. Same idea here.

       z is the distance, lookY is what the camera is aimed at, and
       tilt is the head's resting roll, which relaxes as it comes
       closer. */
    /* AIMING HIGHER PUTS THE FIGURE LOWER IN FRAME. The sticky bar
       overlays the top of the stage and was slicing the top of the
       head off at almost every shot. The camera now looks above the
       agent, so it sits down in the band with the foot of the plinth
       running out of the bottom, which is how the reference frames
       it anyway. */
    const SHOTS = [
      { z: 10.4, camY: 0.3, lookY: -0.3, tilt: 0.14, anchor: 0.62 },
      { z: 6.4, camY: 0.72, lookY: 0.46, tilt: 0.08, anchor: 0.6 },
      { z: 4.3, camY: 0.82, lookY: 1.0, tilt: 0.02, anchor: 0.58 },
    ];
    const easeInOut = (x: number) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

    /** blended shot at progress p (0..1) */
    function shotAt(p: number) {
      const n = SHOTS.length - 1;
      const f = Math.max(0, Math.min(1, p)) * n;
      const i = Math.min(n - 1, Math.floor(f));
      const t = easeInOut(f - i);
      const a = SHOTS[i];
      const b = SHOTS[i + 1];
      const mix = (k: keyof typeof a) => a[k] + (b[k] - a[k]) * t;
      return {
        z: mix("z"),
        camY: mix("camY"),
        lookY: mix("lookY"),
        tilt: mix("tilt"),
        anchor: mix("anchor"),
      };
    }

    /* ── layout ──────────────────────────────────────────────── */
    let W = 0;
    let H = 0;
    let narrow = false;
    let headTilt = 0.14;
    /* where the robot sits on the stage, in fractions. The shot owns
       it, and the head-target maths is measured against the same
       number, so the agent looks at the right place at any zoom. */
    let anchorX = 0.62;

    function layout() {
      const r = el!.getBoundingClientRect();
      if (r.width < 200 || r.height < 200) return;
      W = r.width;
      H = r.height;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      narrow = W < 900;
      applyShot();
    }

    /* THE CAMERA IS SET EVERY FRAME, NOT ON RESIZE, because scroll
       moves it. Layout only owns the size; this owns where it stands. */
    function applyShot() {
      const s = shotAt(progRef.current);
      const z = narrow ? s.z * 1.25 : s.z;
      const halfW = z * Math.tan((30 * DEG) / 2) * camera.aspect;
      /* truck the camera rather than moving the figure, or the robot
         ends up standing on the edge of its own plinth */
      anchorX = narrow ? 0.5 : s.anchor;
      const off = narrow ? 0 : (s.anchor - 0.5) * 2 * halfW;
      camera.position.set(-off + ptr.x * 0.25, s.camY - ptr.y * 0.1, z);
      camera.lookAt(-off, s.lookY, 0);
      headTilt = s.tilt;
    }

    /* ── pointer ─────────────────────────────────────────────── */
    const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el!.getBoundingClientRect();
      ptr.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ptr.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    /* ── loop ────────────────────────────────────────────────── */
    let raf = 0;
    let t = 0;
    let last = performance.now();
    let onScreen = true;
    let blink = 0;
    let nextBlink = 2 + Math.random() * 3;
    let lastMood = moodRef.current;

    const yaw = { v: 0, t: 0 };
    const pitch = { v: 0, t: 0 };

    const ro = new ResizeObserver(() => layout());
    ro.observe(el);
    const io = new IntersectionObserver((es) => {
      onScreen = es[0]?.isIntersecting ?? true;
    });
    io.observe(el);
    layout();

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!onScreen) return;
      t += dt;

      /* where to look. Stage fractions are converted to an angle by
         their offset from the robot's own anchor, which is why the
         anchor is a number the layout owns rather than a guess. */
      const tgt = targetRef.current;
      if (tgt) {
        /* A COIN HAS TO BE KEPT NEARLY FACE-ON. A boxy head can turn
           half a radian and still read as a head; a flat disc at the
           same angle is an edge, and the face disappears. So the head
           barely turns and the BODY does the looking, which is also
           what a person does. */
        yaw.t = Math.max(-0.34, Math.min(0.34, (tgt.x - anchorX) * 1.9));
        pitch.t = Math.max(-0.3, Math.min(0.4, (tgt.y - 0.46) * 0.85));
      } else {
        yaw.t = 0;
        pitch.t = 0.04;
      }

      ptr.x += (ptr.tx - ptr.x) * (1 - Math.exp(-dt * 4));
      ptr.y += (ptr.ty - ptr.y) * (1 - Math.exp(-dt * 4));
      applyShot();

      const k = 1 - Math.exp(-dt * 3.4);
      yaw.v += (yaw.t - yaw.v) * k;
      pitch.v += (pitch.t - pitch.v) * k;

      head.rotation.y = yaw.v + ptr.x * 0.12;
      head.rotation.x = pitch.v + ptr.y * 0.12 + Math.sin(t * 0.9) * 0.02;
      head.rotation.z = headTilt + Math.sin(t * 0.7) * 0.025 + yaw.v * 0.12;

      /* the body follows the head a little, the way a person turns */
      body.rotation.y = yaw.v * 1.25 + ptr.x * 0.08;
      body.position.y = Math.sin(t * 1.4) * 0.02;

      shoulders.forEach((s, i) => {
        s.rotation.x = Math.sin(t * 1.4 + i) * 0.05;
      });
      forearms.forEach((f, i) => {
        f.rotation.x = -0.35 + Math.sin(t * 1.4 + i) * 0.06;
      });

      /* blink, and repaint the eyes only when something moved */
      let dirty = false;
      nextBlink -= dt;
      if (nextBlink <= 0) {
        blink = 1;
        nextBlink = 2.5 + Math.random() * 3;
      }
      if (blink > 0) {
        blink = Math.max(0, blink - dt / 0.18);
        dirty = true;
      }
      if (moodRef.current !== lastMood) {
        lastMood = moodRef.current;
        dirty = true;
      }
      /* the sweep is animated, so while scanning the face is repainted
         every frame rather than only on a blink or a mood change */
      if (lastMood === "scan") dirty = true;
      if (dirty) {
        paintEyes(eyeCanvas, blink > 0.5 ? (1 - blink) * 2 : blink * 2, lastMood, t);
        eyeTex.needsUpdate = true;
      }

      lamps.forEach((l, i) => {
        const m = l.material as MeshBasicMaterial;
        m.opacity = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 - i * 1.1));
        m.transparent = true;
      });

      renderer.render(scene, camera);
    };

    if (reduced) {
      layout();
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        const m = o as Mesh;
        if (m.geometry) m.geometry.dispose();
      });
      [shell, shellLight, joint, deep, pedestalMat].forEach((m) => m.dispose());
      eyeTex.dispose();
      faceTex.dispose();
      envRT.texture.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [theme]);

  return <div className="cag3-stage" ref={host} aria-hidden="true" />;
}
