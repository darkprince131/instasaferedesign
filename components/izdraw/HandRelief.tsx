"use client";

import { useEffect, useRef } from "react";

import {
  Box3,
  Color,
  GLSL3,
  Group,
  Matrix4,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/* HandRelief — THE HAND IS THE CURSOR on /craft-a-zero-trust-strategy.

   A pointing hand in three dimensions, carried by the pointer, with its
   FINGERTIP ON THE HOTSPOT: the tip is where the ink comes out, where
   the mist is wiped, and where the zero gets drawn. Move the mouse and
   the hand goes with it; draw the loop and the finger draws it.

   ▸ THE TIP IS THE ANCHOR, NOT THE MODEL'S ORIGIN ◂ the fingertip
   vertex is found once on load, and every frame positions the GROUP so
   that vertex lands on the pointer. The hand hangs below and behind its
   own tip the way a hand-shaped cursor does, and it keeps doing so
   while it leans, because the tip offset is re-rotated by the group's
   own rotation before it is subtracted.

   ▸ IT LIVES ON ONE PLANE ◂ z = 0, dead in front of the camera, so
   screen pixels convert to scene units exactly and the tip cannot drift
   off the pointer through perspective. Everything else — how big the
   hand is, where the mist line sits — is derived from that plane's
   visible size, so it holds at any viewport.

   ▸ AT REST IT IS SUNK ◂ with no pointer on the pad the hand parks low
   and the shader dissolves it into the fog, because the section starts
   as weather you cannot see through. Bringing the pointer in lifts it
   clear. That is the argument the mist wipe makes, told by the object
   rather than by the canvas.

   ▸ IT IS DRAWN AS TERRAIN, NOT AS A LIT HAND ◂ contour lines by
   elevation, a fresnel rim, no lights and no environment map. One draw
   call, about the cost of a gradient. */

/** The export stands on Y already — its long axis measures 29.9 units
    against 13.7 and 12.5 — but it stands on its FINGERS, with the cut
    wrist at the top. Half a turn puts the finger in the air, plus a
    lean towards the reader. Baked into the geometry, never set on the
    mesh: the shader bands by object Y. */
const PRE_TILT_X = Math.PI + 0.14;
const PRE_TURN_Y = 0.55;

/** How tall the hand stands on screen, in CSS pixels: big enough to be
    an object in the room, small enough to be a cursor. */
const HAND_PX = 210;
const HAND_PX_TALL = 150;

/** Where the hand waits before a pointer arrives, as a fraction of the
    pad. Low and off to one side, sunk to the knuckles in the mist.

    A PHONE PARKS IT HIGHER AND CENTRED, because there is no such thing
    as hovering there: the rest pose is the only pose most readers will
    ever see, so it has to be on screen and in the drawing room rather
    than asleep under the fold. */
const REST_X = 0.3;
const REST_Y = 0.95;
const REST_X_TALL = 0.72;
const REST_Y_TALL = 0.6;

/** How fast the hand catches up with the pointer, per frame at 60fps.
    Low enough to trail like a held object, high enough that the ink —
    which is drawn at the true pointer position — never gets far ahead. */
const CHASE = 0.55;

/** …and how slowly it drifts home once the pointer leaves. */
const HOMING = 0.05;

/** Lean into the travel: radians of roll per scene unit of speed. */
const LEAN = 2.1;
const LEAN_MAX = 0.3;

/** Contour lines per unit of height. The hand is one unit tall. */
const CONTOURS = 26;

/** The mist line and its fade band, as fractions of the visible height,
    measured up from the bottom edge. */
const MIST_AT = 0.1;
const MIST_BAND = 0.12;

/** How much of the mist line drops once the drawn zero lands. */
const LIFT_DROP = 0.9;

const CAM_Z = 4.6;
const FOV = 30;

const VERT = /* glsl */ `
  varying vec3 vN;
  varying vec3 vV;
  varying float vH;
  varying float vWy;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec4 mv = viewMatrix * wp;
    vH = position.y;
    vWy = wp.y;
    vN = normalize(normalMatrix * normal);
    vV = -normalize(mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  /* GLSL3 has no gl_FragColor: the shader declares its own target. */
  layout(location = 0) out vec4 fragColor;
  uniform vec3 uLow;
  uniform vec3 uHigh;
  uniform vec3 uLine;
  uniform vec3 uRim;
  uniform vec3 uFog;
  uniform float uMist;
  uniform float uBand;
  uniform float uFreq;
  varying vec3 vN;
  varying vec3 vV;
  varying float vH;
  varying float vWy;
  void main() {
    /* Colour by elevation, ON A CURVE, so the stone colour holds up the
       fist and the accent is spent on the last stretch of the finger —
       the one part of this that is meant to catch an eye. */
    float h = clamp(vH, 0.0, 1.0);
    vec3 col = mix(uLow, uHigh, pow(h, 2.4));

    /* one soft key, so the form has a near side and a far side */
    vec3 n = normalize(vN);
    float lam = 0.6 + 0.4 * clamp(dot(n, normalize(vec3(0.35, 0.8, 0.5))), -1.0, 1.0);
    col *= lam;

    /* contours: distance to the nearest whole band, widened by the
       screen-space derivative so the line stays one pixel wide */
    float e = vH * uFreq;
    float d = abs(fract(e - 0.5) - 0.5);
    float w = max(fwidth(e), 0.0001);
    float line = 1.0 - smoothstep(0.0, w * 1.3, d);
    col = mix(col, uLine, line * 0.62);

    /* the silhouette catches light off the haze */
    float fres = pow(1.0 - clamp(dot(n, normalize(vV)), 0.0, 1.0), 2.2);
    col += uRim * fres * 0.5;

    /* and anything low enough dissolves into the weather */
    float sub = smoothstep(uMist, uMist + uBand, vWy);
    col = mix(uFog, col, sub);
    fragColor = vec4(col, sub);
  }
`;

/** Reads one of the pad's colour knobs. They are written as plain hex
    in zerodraw.css, per theme, because a custom property holding a
    `color-mix()` comes back through `getComputedStyle` unresolved and
    three has nothing to parse. */
function knob(cs: CSSStyleDeclaration, name: string, fallback: string) {
  const v = cs.getPropertyValue(name).trim();
  return new Color(v || fallback);
}

const KNOBS: Array<[string, string, string]> = [
  ["uLow", "--zdr-relief-low", "#b6ae9d"],
  ["uHigh", "--zdr-relief-high", "#f2480a"],
  ["uLine", "--zdr-relief-line", "#665e52"],
  ["uRim", "--zdr-relief-rim", "#ffffff"],
  ["uFog", "--zdr-relief-fog", "#efeee9"],
];

export function HandRelief() {
  const hostRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = hostRef.current;
    const pad = canvas?.parentElement;
    if (!canvas || !pad) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      /* No WebGL: the pad keeps its own ring cursor and the section is
         exactly what it was before this layer existed. */
      return;
    }
    renderer.setClearAlpha(0);

    const scene = new Scene();
    const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);
    camera.position.set(0, 0, CAM_Z);
    camera.lookAt(0, 0, 0);

    const cs = getComputedStyle(pad);
    const material = new ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      /* GLSL3, ONLY FOR `fwidth`. On ESSL1 the derivative functions need
         GL_OES_standard_derivatives, and where the extension is not
         enabled the call does not fail — it quietly returns zero, which
         collapsed every contour line and left a bare gradient that
         looked like a rendering of a thumb. */
      glslVersion: GLSL3,
      transparent: true,
      uniforms: {
        uMist: { value: -1 },
        uBand: { value: 0.4 },
        uFreq: { value: CONTOURS },
        ...Object.fromEntries(
          KNOBS.map(([u, name, fb]) => [u, { value: knob(cs, name, fb) }])
        ),
      },
    });

    const group = new Group();
    scene.add(group);

    /* THE THEME CAN CHANGE WHILE THE SECTION IS ON SCREEN. The toggle
       flips `data-theme` on an ancestor and nothing in a WebGL scene
       cascades, so the knobs are re-read when it does. */
    const repaint = () => {
      const now = getComputedStyle(pad);
      for (const [u, name, fb] of KNOBS) {
        (material.uniforms[u].value as Color).copy(knob(now, name, fb));
      }
    };
    const themed = pad.closest(".iz") ?? document.documentElement;
    const mo = new MutationObserver(repaint);
    mo.observe(themed, { attributes: true, attributeFilter: ["data-theme"] });

    /* THE PLANE. Everything sits on z = 0, so one number converts pixels
       to scene units and the fingertip can sit exactly on the pointer
       rather than near it. */
    let visH = 1;
    let visW = 1;
    let box = { w: 1, h: 1 };

    /** Pad pixels → scene units on that plane. */
    const toScene = (px: number, py: number) => ({
      x: (px / box.w - 0.5) * visW,
      y: (0.5 - py / box.h) * visH,
    });

    const rest = { x: 0, y: 0 };
    const aim = { x: 0, y: 0 };
    const at = { x: 0, y: 0 };
    let live = false;
    let placed = false;
    let ready = false;

    /** The fingertip in model space, found on load. */
    const tip = new Vector3();
    const anchor = new Vector3();

    /** Puts the fingertip on `at`, whatever else the hand is doing. */
    const place = (roll: number) => {
      group.rotation.z = roll;
      anchor.copy(tip).multiplyScalar(group.scale.x).applyEuler(group.rotation);
      group.position.set(at.x - anchor.x, at.y - anchor.y, 0);
      placed = true;
      renderer.render(scene, camera);
    };

    const size = () => {
      const r = pad.getBoundingClientRect();
      if (!r.width || !r.height) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(r.width, r.height, false);
      box = { w: r.width, h: r.height };
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();

      visH = 2 * Math.tan(((FOV / 2) * Math.PI) / 180) * CAM_Z;
      visW = visH * camera.aspect;

      /* One unit of model is one unit of scene, so the group's scale IS
         the hand's height in scene units — derived from a pixel height,
         so it reads the same on a phone as on a desktop. */
      const tall = camera.aspect < 0.9;
      const px = tall ? HAND_PX_TALL : HAND_PX;
      group.scale.setScalar((px / r.height) * visH);

      const home = toScene(
        r.width * (tall ? REST_X_TALL : REST_X),
        r.height * (tall ? REST_Y_TALL : REST_Y)
      );
      rest.x = home.x;
      rest.y = home.y;
      if (!live) {
        aim.x = rest.x;
        aim.y = rest.y;
        if (!placed) {
          at.x = rest.x;
          at.y = rest.y;
        }
      }

      material.uniforms.uMist.value = -visH / 2 + visH * MIST_AT;
      material.uniforms.uBand.value = visH * MIST_BAND;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(pad);

    /* THE POINTER IS THE ONLY INPUT. Read here rather than handed down
       from ZeroDraw, so the hand is never a frame behind the ink. */
    const onMove = (e: PointerEvent) => {
      const r = pad.getBoundingClientRect();
      const p = toScene(e.clientX - r.left, e.clientY - r.top);
      aim.x = p.x;
      aim.y = p.y;
      live = true;
    };
    const onLeave = () => {
      live = false;
      aim.x = rest.x;
      aim.y = rest.y;
    };
    pad.addEventListener("pointermove", onMove, { passive: true });
    pad.addEventListener("pointerenter", onMove, { passive: true });
    pad.addEventListener("pointerleave", onLeave, { passive: true });

    let raf = 0;
    let mounted = true;

    const draco = new DRACOLoader().setDecoderPath("/draco/");
    const loader = new GLTFLoader().setDRACOLoader(draco);
    loader.load("/models/pointer-hand.glb", (gltf) => {
      if (!mounted) return;

      /* EVERYTHING IS BAKED INTO THE GEOMETRY — the turn, the node
         transforms the exporter left behind, and the normalisation.

         The shader bands by OBJECT-SPACE Y, so object space has to MEAN
         something: here it is the hand itself, base at 0 and fingertip
         at 1. Normalising on the node instead left `position.y` in the
         exporter's units, ±16 of them — the elevation ramp clamped to
         its top colour and the contour bands landed far under a pixel
         apart, so they averaged out to nothing. */
      const tilt = new Matrix4()
        .makeRotationY(PRE_TURN_Y)
        .multiply(new Matrix4().makeRotationX(PRE_TILT_X));

      gltf.scene.updateMatrixWorld(true);
      const meshes: Mesh[] = [];
      gltf.scene.traverse((o) => {
        const m = o as Mesh;
        if (m.isMesh) meshes.push(m);
      });

      const bounds = new Box3();
      for (const m of meshes) {
        m.geometry.applyMatrix4(
          new Matrix4().multiplyMatrices(tilt, m.matrixWorld)
        );
        m.position.set(0, 0, 0);
        m.rotation.set(0, 0, 0);
        m.scale.set(1, 1, 1);
        m.geometry.computeBoundingBox();
        if (m.geometry.boundingBox) bounds.union(m.geometry.boundingBox);
      }

      const span = bounds.getSize(new Vector3());
      const mid = bounds.getCenter(new Vector3());
      const k = 1 / Math.max(0.0001, span.y);
      const fit = new Matrix4()
        .makeScale(k, k, k)
        .multiply(new Matrix4().makeTranslation(-mid.x, -bounds.min.y, -mid.z));

      for (const m of meshes) {
        m.geometry.applyMatrix4(fit);
        m.geometry.computeVertexNormals();
        m.material = material;
      }

      /* THE TIP IS FOUND, NOT ASSUMED. The top of the bounding box is a
         point in the air above the fingernail; the anchor has to be a
         real vertex or the ink starts off the finger, and the whole
         illusion goes with it. */
      let best = -Infinity;
      for (const m of meshes) {
        const pos = m.geometry.getAttribute("position");
        for (let i = 0; i < pos.count; i += 1) {
          const y = pos.getY(i);
          if (y > best) {
            best = y;
            tip.set(pos.getX(i), y, pos.getZ(i));
          }
        }
      }

      group.add(gltf.scene);
      ready = true;
      /* The pad's own ring cursor stands down once the hand is real. */
      pad.dataset.hand = "1";
      draco.dispose();
      if (reduced) place(0);
    });

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!ready) return;

      const chase = live ? CHASE : HOMING;
      const dx = (aim.x - at.x) * chase;
      const dy = (aim.y - at.y) * chase;
      at.x += dx;
      at.y += dy;

      /* The hand leans into its own travel — the only motion it has of
         its own, and the thing that stops a chased object reading as a
         sticker being dragged. */
      const roll = Math.max(-LEAN_MAX, Math.min(LEAN_MAX, -dx * LEAN));
      place(group.rotation.z + (roll - group.rotation.z) * 0.2);

      /* The mist line is the pad's own: when the drawn zero lands and
         ZeroDraw lifts the weather, the fog this hand sinks into goes
         down with it. */
      const lift = Number(pad.dataset.lift || 0);
      material.uniforms.uMist.value =
        -visH / 2 + visH * MIST_AT * (1 - lift * LIFT_DROP);
    };
    if (!reduced) raf = requestAnimationFrame(frame);

    /* Off screen it stops dead. A hero that keeps a WebGL loop alive
       while the reader is four sections down is a flat battery. */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return;
        if (entry.isIntersecting && !raf) raf = requestAnimationFrame(frame);
        if (!entry.isIntersecting && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 }
    );
    io.observe(pad);

    return () => {
      mounted = false;
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      pad.removeEventListener("pointermove", onMove);
      pad.removeEventListener("pointerenter", onMove);
      pad.removeEventListener("pointerleave", onLeave);
      delete pad.dataset.hand;
      material.dispose();
      group.traverse((o) => {
        const m = o as Mesh;
        if (m.isMesh) m.geometry.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return <canvas className="zdr-relief" ref={hostRef} aria-hidden="true" />;
}

export default HandRelief;
