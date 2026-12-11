"use client";

import { useEffect, useId, useRef } from "react";
import {
  box,
  CAP,
  CONTACTS,
  CONTROLLER,
  CRYSTAL,
  LED,
  NAND,
  PASSIVES,
  PCB,
  PORT,
  SHELL,
  SHIELD,
  SLICE,
  TONGUE,
  USB_PARTS,
  USB_VB,
} from "./usb-geometry";
import "./explodedusb.css";

/* ============================================================
   <ExplodedUsb /> — the InstaSafe Boot Client drive, taken apart and
   turning, over a circuit field that lights from the plug outward.

   ▸ REAL 3D, NOT AN ISOMETRIC DRAWING ◂ and that is the whole design
   decision. The exploded laptop on /zero-trust-features/device-posture-check
   is a generated iso projection scrubbed by scroll: it is a picture
   of ONE camera angle, so it can open and collapse but it can never
   turn. This one has to turn, so every part is a flat plane drawn in
   plan view (usb-geometry.ts) and the camera is CSS:

     rotateX(--ux-tilt) rotateZ(spin)

   on one preserve-3d parent. rotateZ comes AFTER the tilt, so it
   spins about the assembly's own vertical — the explosion axis —
   which is why every part keeps its height on screen however far
   round it has gone. That is what lets the callouts sit at fixed
   heights with straight leaders into a rotating object.

   ▸ WHY EACH PART IS DRAWN SEVERAL TIMES ◂ a plane has no thickness,
   and at 40° off-axis a zero-thickness housing reads as a sheet of
   paper and lets the board show through it. Each part is therefore
   `t` slices 1.6px apart on its own local Z: the top slice carries
   the linework and the detail, the ones under it are filled
   silhouettes only. They give the part a solid edge from any angle
   and let an upper part occlude a lower one, which is what makes the
   stack read as one object coming apart rather than as a pile of
   decals.

   ▸ DECORATIVE ◂ `aria-hidden`, `pointer-events: none`. Nothing here
   is a control, and the heading beside it already says what it is.
   The spin is an ornament, not an interaction: see
   feedback_interaction_placement, which keeps anything a reader has
   to operate out of a hero.

   ▸ THE LOOP ONLY RUNS ON SCREEN ◂ an IntersectionObserver toggles
   `data-run`, which drives `animation-play-state`. The page is long;
   a 3D transform and six dash animations are not worth a frame when
   the figure is two screens up.
   ============================================================ */

/* The annotated variant is the one further down the page. The hero
   gets the object alone: a hero that has to be read is a hero nobody
   reads. */
export function ExplodedUsb({ labels = false }: { labels?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.dataset.run = "1";
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es[0]?.isIntersecting) el.dataset.run = "1";
        else delete el.dataset.run;
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="uxp" ref={root} data-labels={labels ? "1" : undefined} aria-hidden="true">
      <div className="uxp-stage">
        <div className="uxp-rig">
          <Field uid={uid} />
          <Part id="port" >{(top) => <Port top={top} />}</Part>
          <Part id="shell-bottom">{(top) => <ShellBottom top={top} />}</Part>
          <Part id="plug">{(top) => <Plug top={top} />}</Part>
          <Part id="pcb">{(top) => <Board top={top} uid={uid} />}</Part>
          <Part id="chips">{(top) => <Chips top={top} />}</Part>
          <Part id="shell-top">{(top) => <ShellTop top={top} uid={uid} />}</Part>
          <Part id="cap">{(top) => <Cap top={top} />}</Part>
        </div>
      </div>
      {labels && <Callouts />}
    </div>
  );
}

/* ---------- the slice stack ---------- */

function Part({ id, children }: { id: string; children: (top: boolean) => React.ReactNode }) {
  const part = USB_PARTS.find((p) => p.id === id)!;
  const slices = Array.from({ length: part.t }, (_, i) => i);
  return (
    <div className="uxp-part" data-part={id} style={{ "--z": part.z } as React.CSSProperties}>
      {slices.map((i) => {
        const top = i === part.t - 1;
        return (
          <div
            className="uxp-slice"
            key={i}
            data-top={top ? "1" : undefined}
            style={{ "--s": (i - (part.t - 1)) * SLICE } as React.CSSProperties}
          >
            <svg className="uxp-svg" viewBox={USB_VB} xmlns="http://www.w3.org/2000/svg">
              {children(top)}
            </svg>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- the parts ----------
   Every one takes `top`: the slice carrying the linework. The slices
   beneath it draw the silhouette alone, because detail repeated eight
   times 1.6px apart is mud, and at this size it is mud that costs
   eight times the paint. */

function ShellTop({ top, uid }: { top: boolean; uid: string }) {
  return (
    <>
      <rect {...box(SHELL)} rx={SHELL.r} className="uxp-body" />
      {top && (
        <>
          {/* the seam the two shells meet on, and the lanyard slot */}
          <rect x={SHELL.x + 12} y={SHELL.y + 12} width={SHELL.w - 24} height={SHELL.h - 24} rx={14} className="uxp-ln uxp-ln--dim" />
          <rect x={SHELL.x + SHELL.w - 44} y={SHELL.y + SHELL.h / 2 - 16} width={18} height={32} rx={9} className="uxp-ln" />
          <Etch uid={uid} />
        </>
      )}
    </>
  );
}

function ShellBottom({ top }: { top: boolean }) {
  return (
    <>
      <rect {...box(SHELL)} rx={SHELL.r} className="uxp-body" />
      {top && (
        <>
          <rect x={SHELL.x + 12} y={SHELL.y + 12} width={SHELL.w - 24} height={SHELL.h - 24} rx={14} className="uxp-ln uxp-ln--dim" />
          {/* the four moulded bosses the board screws down onto */}
          {[
            [SHELL.x + 34, SHELL.y + 32],
            [SHELL.x + SHELL.w - 34, SHELL.y + 32],
            [SHELL.x + 34, SHELL.y + SHELL.h - 32],
            [SHELL.x + SHELL.w - 34, SHELL.y + SHELL.h - 32],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={7} className="uxp-ln" />
          ))}
        </>
      )}
    </>
  );
}

/* The housing is laser-etched, which is a thing a drive handed to a
   contractor should be: the mark identifies whose fleet it belongs to
   before anyone boots it. Drawn as a MASK off the brand mark rather
   than an <img>, so the etch takes `--ux-ac` and inverts with the
   theme like every other line in the figure. */
function Etch({ uid }: { uid: string }) {
  const m = `uxp-etch-${uid}`;
  const w = 86;
  const x = SHELL.x + 40;
  const y = SHELL.y + SHELL.h / 2 - w / 2;
  return (
    <g className="uxp-etch">
      <mask id={m} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={w}>
        <image href="/brand/instasafe-mark-white.svg" x={x} y={y} width={w} height={w} />
      </mask>
      <rect x={x} y={y + 2.5} width={w} height={w} mask={`url(#${m})`} className="uxp-etch-sh" />
      <rect x={x} y={y} width={w} height={w} mask={`url(#${m})`} className="uxp-etch-fg" />
    </g>
  );
}

function Board({ top, uid }: { top: boolean; uid: string }) {
  const g = `uxp-tr-${uid}`;
  return (
    <>
      <rect {...box(PCB)} rx={PCB.r} className="uxp-pcb" />
      {top && (
        <g className="uxp-traces" id={g}>
          {/* four traces off the contacts, fanning into the controller —
              the drive's actual topology, not decoration */}
          {CONTACTS.map((c, i) => (
            <path
              key={i}
              d={`M${c.x + c.w} ${c.y + c.h / 2} H${CONTROLLER.x - 22 - i * 5} L${CONTROLLER.x - 6} ${CONTROLLER.y + 14 + i * 14}`}
              className="uxp-tr"
            />
          ))}
          {/* controller to NAND, the wide bus */}
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={`b${i}`}
              d={`M${CONTROLLER.x + CONTROLLER.w} ${CONTROLLER.y + 10 + i * 11} H${NAND.x}`}
              className="uxp-tr uxp-tr--bus"
            />
          ))}
          <path d={`M${NAND.x + NAND.w} ${NAND.y + 20} H${PCB.x + PCB.w - 10}`} className="uxp-tr" />
          <path d={`M${CRYSTAL.x} ${CRYSTAL.y + 10} H${CONTROLLER.x + 30} V${CONTROLLER.y + CONTROLLER.h}`} className="uxp-tr" />
        </g>
      )}
    </>
  );
}

function Chips({ top }: { top: boolean }) {
  return (
    <>
      <rect {...box(CONTROLLER)} rx={3} className="uxp-chip" />
      <rect {...box(NAND)} rx={3} className="uxp-chip uxp-chip--hot" />
      <rect {...box(CRYSTAL)} rx={9} className="uxp-chip" />
      {PASSIVES.map((p, i) => (
        <rect key={i} {...box(p)} rx={2} className="uxp-chip" />
      ))}
      <circle cx={LED.cx} cy={LED.cy} r={LED.r} className="uxp-led" />
      {top && (
        <>
          {/* package pins, the pin-1 dimple, and the part legends */}
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i}>
              <line x1={CONTROLLER.x} y1={CONTROLLER.y + 6 + i * 8} x2={CONTROLLER.x - 7} y2={CONTROLLER.y + 6 + i * 8} className="uxp-pin" />
              <line x1={CONTROLLER.x + CONTROLLER.w} y1={CONTROLLER.y + 6 + i * 8} x2={CONTROLLER.x + CONTROLLER.w + 7} y2={CONTROLLER.y + 6 + i * 8} className="uxp-pin" />
            </g>
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <g key={`n${i}`}>
              <line x1={NAND.x} y1={NAND.y + 6 + i * 7.5} x2={NAND.x - 7} y2={NAND.y + 6 + i * 7.5} className="uxp-pin" />
              <line x1={NAND.x + NAND.w} y1={NAND.y + 6 + i * 7.5} x2={NAND.x + NAND.w + 7} y2={NAND.y + 6 + i * 7.5} className="uxp-pin" />
            </g>
          ))}
          <circle cx={CONTROLLER.x + 10} cy={CONTROLLER.y + 10} r={3.5} className="uxp-ln" />
          <circle cx={NAND.x + 10} cy={NAND.y + 10} r={3.5} className="uxp-ln" />
          <text x={NAND.x + NAND.w / 2} y={NAND.y + NAND.h / 2 + 5} className="uxp-t">NAND</text>
          <text x={CONTROLLER.x + CONTROLLER.w / 2} y={CONTROLLER.y + CONTROLLER.h / 2 + 5} className="uxp-t uxp-t--sm">CTRL</text>
        </>
      )}
    </>
  );
}

/* The plug. The gold is the only colour in the figure that is not the
   accent or the linework, and it is here because it is the thing the
   reader is being asked to look at: the contacts are where the whole
   workspace crosses into a machine nobody trusts. */
function Plug({ top }: { top: boolean }) {
  return (
    <>
      <rect {...box(SHIELD)} rx={SHIELD.r} className="uxp-shield" />
      <rect {...box(TONGUE)} rx={2} className="uxp-tongue" />
      {CONTACTS.map((c, i) => (
        <rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} rx={2} className="uxp-gold" style={{ "--d": `${i * 0.35}s` } as React.CSSProperties} />
      ))}
      {top && (
        <>
          {/* the two dimples that hold a USB-A plug in its socket */}
          <rect x={SHIELD.x + 20} y={SHIELD.y + 6} width={26} height={7} rx={3.5} className="uxp-ln" />
          <rect x={SHIELD.x + 20} y={SHIELD.y + SHIELD.h - 13} width={26} height={7} rx={3.5} className="uxp-ln" />
          {CONTACTS.map((c, i) => (
            <text key={i} x={c.x - 7} y={c.y + c.h - 1.5} className="uxp-t uxp-t--xs" textAnchor="end">
              {c.pin}
            </text>
          ))}
        </>
      )}
    </>
  );
}

function Cap({ top }: { top: boolean }) {
  return (
    <>
      <rect {...box(CAP)} rx={CAP.r} className="uxp-body" />
      {top && (
        <rect x={CAP.x + 10} y={CAP.y + 10} width={CAP.w - 20} height={CAP.h - 20} rx={16} className="uxp-ln uxp-ln--dim" />
      )}
    </>
  );
}

function Port({ top }: { top: boolean }) {
  return (
    <>
      <rect {...box(PORT)} rx={PORT.r} className="uxp-port" />
      {top && (
        <>
          <rect x={PORT.x + 12} y={PORT.y + 16} width={PORT.w - 24} height={PORT.h - 32} rx={2} className="uxp-slot" />
          <rect x={PORT.x + 20} y={PORT.y + 26} width={PORT.w - 40} height={22} rx={2} className="uxp-ln uxp-ln--dim" />
          {/* the chassis flange and its two screws */}
          <circle cx={PORT.x + PORT.w - 6} cy={PORT.y + 8} r={4} className="uxp-ln" />
          <circle cx={PORT.x + PORT.w - 6} cy={PORT.y + PORT.h - 8} r={4} className="uxp-ln" />
        </>
      )}
    </>
  );
}

/* ---------- the circuit field ----------
   The ground plane: the machine the drive is about to take over, lit
   from its own socket outward.

   ROUTED, NOT RAYED. The first pass fanned straight diagonals out of
   the socket and read as a lens flare, because that is what a radial
   fan of lines is. A board is routed in right angles with the odd 45°
   mitre and traces that run PARALLEL for a stretch before they split,
   so the manifest below is written that way and the field reads as
   copper.

   SAME COORDINATE SPACE AS THE DRIVE. One viewBox, overflow visible,
   so the socket the traces leave from is the same socket the plug
   goes into. A second viewBox would put it in two places the moment
   the aspect ratio moved.

   The light runs on stroke-dashoffset: one property, no filter on a
   moving element, and the cold trace underneath stays put. */
function Field({ uid }: { uid: string }) {
  const part = USB_PARTS.find((p) => p.id === "field")!;
  const g = `uxp-fg-${uid}`;
  const hx = PORT.x + PORT.w / 2;
  const hy = PORT.y + PORT.h / 2;

  /* Right-angle routes out of the socket. Each is [first leg, turn,
     run] in the drive's own units; the mitre is drawn as a chamfer so
     no corner is square, the way a router lays them. */
  const M = (x: number, y: number) => `${x} ${y}`;
  const route = (pts: [number, number][]) => {
    let d = `M${M(...pts[0])}`;
    for (let i = 1; i < pts.length; i++) {
      const [px, py] = pts[i - 1];
      const [x, y] = pts[i];
      const next = pts[i + 1];
      if (!next) { d += ` L${M(x, y)}`; continue; }
      /* chamfer the corner by 9 units on both legs */
      const c = 9;
      const sx = Math.sign(x - px), sy = Math.sign(y - py);
      const [nx, ny] = next;
      const tx = Math.sign(nx - x), ty = Math.sign(ny - y);
      d += ` L${M(x - sx * c, y - sy * c)} L${M(x + tx * c, y + ty * c)}`;
    }
    return d;
  };

  const ROUTES: [number, number][][] = [
    [[hx, hy], [300, hy], [300, -170]],
    [[hx, hy], [330, hy - 18], [330, 410]],
    [[hx, hy], [218, hy + 46], [218, 410]],
    [[hx, hy], [246, hy - 52], [246, -170]],
    [[hx, hy], [430, hy + 30], [700, hy + 30]],
    [[hx, hy], [470, hy - 42], [700, hy - 42]],
    [[hx, hy - 34], [-150, hy - 34], [-150, -170]],
    [[hx, hy + 34], [-120, hy + 34], [-120, 410]],
    [[hx - 40, hy], [-270, hy]],
    [[hx, hy - 50], [160, hy - 128], [160, -170]],
    [[hx, hy + 50], [150, hy + 124], [150, 410]],
    [[hx, hy], [560, hy + 150], [560, 410]],
    [[hx, hy], [600, hy - 150], [600, -170]],
    [[hx, hy], [390, hy + 96], [700, hy + 96]],
    [[hx, hy], [398, hy - 104], [700, hy - 104]],
    [[hx, hy], [-60, hy + 160], [-270, hy + 160]],
    [[hx, hy], [-40, hy - 150], [-270, hy - 150]],
  ];

  /* pads dropped on the runs, like the via field on a real board */
  const PADS: [number, number][] = [
    [300, -40], [330, 300], [218, 330], [246, 10], [560, 330], [600, -60],
    [-150, -40], [-120, 300], [160, -60], [150, 320], [660, hy + 30],
    [660, hy - 42], [-230, hy], [660, hy + 96], [660, hy - 104],
  ];

  return (
    <div className="uxp-part uxp-part--field" style={{ "--z": part.z } as React.CSSProperties}>
      <div className="uxp-slice" data-top="1">
        <svg className="uxp-svg uxp-svg--field" viewBox={USB_VB} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id={g}>
              <stop offset="0%" stopColor="var(--ux-ac)" stopOpacity="0.46" />
              <stop offset="38%" stopColor="var(--ux-ac)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="var(--ux-ac)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx={hx} cy={hy} rx={620} ry={420} fill={`url(#${g})`} />
          <g className="uxp-field-grid">
            {Array.from({ length: 15 }, (_, i) => (
              <line key={`v${i}`} x1={-280 + i * 72} y1={-180} x2={-280 + i * 72} y2={420} />
            ))}
            {Array.from({ length: 9 }, (_, i) => (
              <line key={`h${i}`} x1={-280} y1={-180 + i * 75} x2={728} y2={-180 + i * 75} />
            ))}
          </g>
          {ROUTES.map((pts, i) => {
            const d = route(pts);
            return (
              <g key={i}>
                <path d={d} className="uxp-run" />
                <path
                  d={d}
                  className="uxp-run uxp-run--hot"
                  style={{ "--d": `${(i % 7) * 0.78}s` } as React.CSSProperties}
                />
              </g>
            );
          })}
          {PADS.map(([x, y], i) => (
            <g key={`p${i}`}>
              <circle cx={x} cy={y} r={7} className="uxp-pad" />
              <circle cx={x} cy={y} r={2.4} className="uxp-pad uxp-pad--fill" />
            </g>
          ))}
          {/* the socket's own footprint, the brightest thing on the board */}
          <rect
            x={PORT.x - 14}
            y={PORT.y - 14}
            width={PORT.w + 28}
            height={PORT.h + 28}
            rx={10}
            className="uxp-seat"
          />
          <rect
            x={PORT.x - 30}
            y={PORT.y - 30}
            width={PORT.w + 60}
            height={PORT.h + 60}
            rx={16}
            className="uxp-seat uxp-seat--out"
          />
        </svg>
      </div>
    </div>
  );
}

/* ---------- the callouts ----------
   OUTSIDE the rig, and that is the point of spinning about the
   vertical: a part's height on screen does not change as it turns, so
   a label parked at that height with a straight leader stays correct
   at every angle. Inside the rig it would be mirror-written for half
   the rotation. */
function Callouts() {
  return (
    <div className="uxp-calls">
      {USB_PARTS.filter((p) => p.label).map((p) => (
        <div key={p.id} className="uxp-call" data-side={p.side} style={{ "--at": `${p.at}%` } as React.CSSProperties}>
          <span className="uxp-call-k">{p.label}</span>
          {p.note && <span className="uxp-call-n">{p.note}</span>}
        </div>
      ))}
    </div>
  );
}
