"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { registerQuad, screenQuad, type Sidecar, type Registration } from "./registration";
import { CUTOUTS } from "./cutouts";

/* ============================================================
   UcStage — the frame a use-case scene is composed in.

   A scene is one photographed person plus DOM panels around them. The
   stage owns three things:

   1. THE GAZE RULE. Every cutout has a direction the person is looking
      (registry in cutouts.ts). The stage places the `near` slot in that
      direction, so the primary panel is always where the reader's eye
      is already being sent. Callers name slots by role — `near`, `far`,
      `over` — not by compass point, so the same scene works with a
      person who looks the other way.

   2. THE CROP. A full-body cutout rendered at 780px gives a 40px face.
      Each cutout carries a crop in the registry and the stage applies
      it with object-fit, so the framing is data rather than a
      per-scene fix, and the sidecar's source coordinates still resolve.

   3. REGISTRATION. The device screen is a perspective quad in the
      photograph. The stage measures the rendered image and hands
      children a matrix3d through the `screen` render prop. It is a
      measured value, so it needs a ResizeObserver — there is no CSS
      that expresses "map this box onto those four points".

      A PHOTOGRAPH CAN HOLD MORE THAN ONE SCREEN. cut-09 is a desk with
      two monitors, and the argument of that scene is that the two show
      different halves of the same trail — so registration is an ARRAY,
      one entry per sidecar quad, in registry order. `screen` is kept as
      the one-screen spelling of `screens[0]` so the scenes that only
      ever have one device do not have to say `[fn]`.

   MOBILE DROPS REGISTRATION. Below the breakpoint the screen surface is
   under 90px, which cannot hold anything readable; the stage stops
   rendering the screen slot and the panels become the whole scene. That
   is the static composed state, not a degraded one — all copy stays.
   ============================================================ */

export type StageSlot = "near" | "far" | "over";

type Props = {
  cutout: string;
  /** panels, keyed by role. `near` lands in the gaze direction. */
  slots: Partial<Record<StageSlot, ReactNode>>;
  /** rendered over the single device screen; sugar for `screens[0]` */
  screen?: (reg: Registration) => ReactNode;
  /** rendered over each photographed screen; index = sidecar.screens[i] */
  screens?: ((reg: Registration) => ReactNode)[];
  /** below this width the screen slot is dropped (see above) */
  screenMinWidth?: number;
  className?: string;
};

export function UcStage({ cutout, slots, screen, screens, screenMinWidth = 640, className }: Props) {
  const def = CUTOUTS[cutout];
  if (!def) throw new Error(`UcStage: no cutout registered for "${cutout}"`);

  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [regs, setRegs] = useState<(Registration | null)[]>([]);
  const [wide, setWide] = useState(true);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;

    const measure = () => {
      const box = wrap.getBoundingClientRect();
      setWide(box.width >= screenMinWidth);
      const side = def.sidecar as Sidecar;
      /* The photograph is object-fit: cover, and WHICH axis it fills and
         how much it trims depend on the box it was given - not on the
         registry, because a stylesheet can override the crop (the phone
         rule forces a square). So read the truth: the box size and the
         computed object-position, and redo cover's own arithmetic. The
         sidecar is in full-frame pixels; the trimmed strips come off. */
      const boxW = img.clientWidth, boxH = img.clientHeight;
      const scale = Math.max(boxW / side.w, boxH / side.h);
      const pos = getComputedStyle(img).objectPosition.split(" ");
      const px = parseFloat(pos[0] ?? "50") / 100, py = parseFloat(pos[1] ?? "50") / 100;
      const trimX = (side.w * scale - boxW) * px;
      const trimY = (side.h * scale - boxH) * py;
      setRegs(
        (side.screens ?? []).map((_, i) => {
          const quad = screenQuad(side, i);
          if (!quad) return null;
          const r = registerQuad(quad, scale);
          return { ...r, left: r.left - trimX, top: r.top - trimY };
        }),
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    ro.observe(img);
    return () => ro.disconnect();
  }, [def, screenMinWidth]);

  /* `screen` is `screens[0]`; a scene may spell it either way, never both */
  const painters = screens ?? (screen ? [screen] : []);

  return (
    <div
      ref={wrapRef}
      className={`uc-stage ${className ?? ""}`}
      data-gaze={def.gaze}
      data-cutout={cutout}
    >
      <div className="uc-stage-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          className="uc-stage-img"
          src={def.src}
          alt=""
          style={{ objectPosition: def.crop, aspectRatio: `${def.aspect}` }}
          decoding="async"
        />
        {wide
          ? painters.map((paint, i) => {
              const reg = regs[i];
              if (!paint || !reg) return null;
              return (
                <div
                  key={i}
                  className="uc-stage-screen"
                  style={{
                    left: `${reg.left}px`,
                    top: `${reg.top}px`,
                    width: `${reg.width}px`,
                    height: `${reg.height}px`,
                    transform: reg.matrix,
                  }}
                >
                  {paint(reg)}
                </div>
              );
            })
          : null}
      </div>

      {slots.over ? <div className="uc-slot uc-slot--over">{slots.over}</div> : null}
      {slots.near ? <div className="uc-slot uc-slot--near">{slots.near}</div> : null}
      {slots.far ? <div className="uc-slot uc-slot--far">{slots.far}</div> : null}
    </div>
  );
}
