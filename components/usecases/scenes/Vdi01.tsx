"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IZ_USER_BY_ID, IzAvatar } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { useAutoAdvance } from "../useAutoAdvance";

/* ============================================================
   VDI-01 · "You wanted access, not a farm"

   The page's honest position is that a large share of virtual-desktop
   deployments exist to solve an access problem, and that the farm is
   the expensive part of an answer to a cheaper question. Arguing that
   in prose takes a paragraph. Showing it takes one frame inside
   another frame.

   THE GESTURE IS A NESTED WINDOW COLLAPSING, and no other scene in the
   kit removes anything. The panel opens as the thing everybody
   recognises: a desktop-within-a-desktop, a VDI session chrome wrapped
   around the window the user actually came for. Press Remove the farm
   and the outer frame goes — its bar, its padding, its ground — and the
   inner window grows into the space it was occupying. Nothing is added.
   The tiles the user wanted were already there, at the same size, doing
   the same job; what left was the wrapper. That is the argument, and it
   is made by subtraction, which is why the button can be pressed back:
   Put it back restores the farm, and the reader can see exactly what it
   was contributing.

   FRAMER'S `layout` DOES THE COLLAPSE rather than a height transition,
   because the inner window has to travel and grow at once and a
   keyframed height would fight its own content reflowing. The outer
   bar leaves under AnimatePresence so it fades before the box closes
   instead of being clipped mid-collapse.

   IT REMOVES THE FARM ITSELF, ONCE, a beat after coming into view — the
   reader who never touches the page still sees the frame go — and then
   the control is theirs. Under reduced motion the scene simply starts
   without the farm; the button reads Put it back, so the before is one
   press away rather than an animation somebody has to sit through.

   HE IS A CONTRACTOR at somebody else's desk, which is the population
   this page names first: third parties who needed to reach internal
   apps without data landing on their laptop. He looks at camera and the
   lid faces away, so the panel takes the right column and nothing is
   painted on the machine.
   ============================================================ */

const USER = "arjun";

const COUNT = 6;

/* the beat before the panel removes its own farm */
const SELF_MS = 1100;

export function Vdi01() {
  const user = IZ_USER_BY_ID[USER];
  const apps = user.webApps.slice(0, COUNT);
  const reduce = useReducedMotion();
  const { ref, pause, resume, live } = useAutoAdvance(1, 0);

  const [farm, setFarm] = useState(true);
  const pressed = useRef(false);

  useEffect(() => {
    if (reduce) {
      pressed.current = true;
      setFarm(false);
    }
  }, [reduce]);

  useEffect(() => {
    if (!live || pressed.current) return;
    const t = window.setTimeout(() => {
      pressed.current = true;
      setFarm(false);
    }, SELF_MS);
    return () => window.clearTimeout(t);
  }, [live]);

  const dur = reduce ? 0 : 0.36;
  const ease = [0.2, 0.7, 0.2, 1] as const;

  return (
    <div className="uc-scene" ref={ref} onPointerEnter={pause} onPointerLeave={resume}>
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage cutout="cut-07" slots={{}} />
          <p className="uc-caption">{user.handle} · contractor · own laptop</p>
        </div>

        <div className="uc-scene-window">
          <motion.div layout className="uc-nest" data-farm={farm || undefined} transition={{ duration: dur, ease }}>
            <AnimatePresence initial={false}>
              {farm ? (
                <motion.div
                  key="pool"
                  layout
                  className="uc-nest-bar"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: dur * 0.4 } }}
                  transition={{ duration: dur, ease }}
                >
                  <span className="uc-nest-title">VDI pool · session</span>
                  <span className="uc-nest-meta">gold image · broker · licence</span>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <motion.div layout className="uc-nest-inner" transition={{ duration: dur, ease }}>
              <div className="uc-console-bar">
                <span className="uc-dots" aria-hidden="true">
                  <i style={{ background: "#FF5F57" }} />
                  <i style={{ background: "#FEBC2E" }} />
                  <i style={{ background: "#28C840" }} />
                </span>
                <span className="uc-console-title">InstaSafe · portal</span>
                <span className="uc-console-who">
                  <IzAvatar user={user} size={20} />
                </span>
              </div>
              <div className="uc-console-body">
                <ul className="uc-nest-tiles" aria-label="Published applications">
                  {apps.map((a) => (
                    <li key={a.logo} className="uc-nest-tile">
                      <span className="uc-nest-mark" aria-hidden="true">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/logos/integrations/${a.logo}.svg`} alt="" decoding="async" />
                      </span>
                      <span className="uc-nest-name">{a.name}</span>
                    </li>
                  ))}
                </ul>
                <p className="uc-nest-log">recorded · watermarked · nothing written to the laptop</p>
              </div>
            </motion.div>
          </motion.div>

          <div className="uc-nest-foot">
            {/* the scene's one orange: the only control, and the thing
                the whole panel is an argument about pressing */}
            <button
              type="button"
              className="uc-a-btn"
              aria-pressed={!farm}
              onClick={() => {
                pressed.current = true;
                setFarm((v) => !v);
              }}
              onFocus={pause}
              onBlur={resume}
            >
              {farm ? "Remove the farm" : "Put it back"}
            </button>
            <span className="uc-nest-read">
              {farm ? "two desktops · one of them is yours" : "apps, not a desktop"}
            </span>
          </div>
          <p className="uc-caption">where the desktop IS the product, the farm stays — and gets gated</p>
        </div>
      </div>
    </div>
  );
}
