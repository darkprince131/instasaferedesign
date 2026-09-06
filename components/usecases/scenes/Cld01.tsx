"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { IZ_USER_BY_ID, IzAvatar } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";
import { useAutoAdvance } from "../useAutoAdvance";

/* ============================================================
   CLD-01 · "SaaS under one login"

   The page's complaint is that cloud migration left the company with a
   dozen independent front doors, each with its own password box. The
   scene refuses to argue that with a diagram of clouds; it puts one
   button on the panel and lets the reader watch the doors open.

   THE GESTURE IS A CASCADE, and the sixty milliseconds between tiles
   are the entire point. All six lighting at once would read as a state
   change — a screenshot swapped for another screenshot. Lighting in
   sequence reads as ONE credential travelling: she signed in once, and
   the consequence arrives at Salesforce, then SAP, then Oracle, in the
   order the policy resolves them. Sign out and the cascade runs
   BACKWARDS, last door first, which is the half of the claim nobody
   demonstrates: revocation is the same event in reverse, not a
   separate project per vendor.

   IT PRESSES ITSELF ONCE. A reader who never moves the cursor has to
   see the cascade happen, so the panel signs in on its own a beat after
   it comes into view — once, not on a loop. A button that toggled
   itself every few seconds would be a screensaver, and worse, would
   take the gesture out of the reader's hands, which is where a button
   belongs. After that first press the control is entirely theirs.

   ONE ORANGE, AND IT IS THE BUTTON. The tiles never take the accent;
   they take an allow pip, because what they gained is a verdict, not
   attention. The single warm thing on the panel is the control the
   reader is being invited to press.

   SHE LOOKS UP-LEFT and her laptop's lid faces away, so the panel takes
   the left column and nothing is painted on the machine — the same
   honest arrangement SRA-02 makes with this photograph.
   ============================================================ */

const USER = "arjun";

/* Her real SaaS record, in the order it is written there — six is what
   the grid holds at three across without the names truncating. */
const COUNT = 6;

/* 60 ms between doors: fast enough to read as one event, slow enough
   that the eye can follow the order. */
const STEP_MS = 60;

/* the beat before the panel presses its own button */
const SELF_MS = 900;

export function Cld01() {
  const user = IZ_USER_BY_ID[USER];
  const apps = user.webApps.slice(0, COUNT);
  const reduce = useReducedMotion();

  /* count(1..6) and `live` only; the ring this hook usually drives does
     not exist here, so it is used for what it also owns — the
     IntersectionObserver, the hover pause and the reduced-motion gate,
     which the self-press has to obey exactly as an advance would. */
  const { ref, pause, resume, live } = useAutoAdvance(1, 0);

  const [on, setOn] = useState(false);
  const [lit, setLit] = useState(0);
  const pressed = useRef(false);

  /* reduced motion arrives at the end state: signed in, all six open */
  useEffect(() => {
    if (reduce) {
      pressed.current = true;
      setOn(true);
    }
  }, [reduce]);

  useEffect(() => {
    if (!live || pressed.current) return;
    const t = window.setTimeout(() => {
      pressed.current = true;
      setOn(true);
    }, SELF_MS);
    return () => window.clearTimeout(t);
  }, [live]);

  /* the cascade itself: one timer per door, forwards on sign-in and
     backwards on sign-out */
  useEffect(() => {
    if (reduce) {
      setLit(on ? COUNT : 0);
      return;
    }
    const ids: number[] = [];
    for (let i = 1; i <= COUNT; i++) {
      ids.push(window.setTimeout(() => setLit(on ? i : COUNT - i), i * STEP_MS));
    }
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [on, reduce]);

  /* the six tiles, rendered twice: big in the console and mini on the
     laptop he is holding open, so the cascade happens on his screen too */
  const tiles = (
    <ul className="uc-cascade" aria-label="Cloud applications">
      {apps.map((a, i) => {
        const open = i < lit;
        return (
          <li key={a.logo} className="uc-cascade-tile" data-on={open || undefined}>
            <span className="uc-cascade-mark" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/logos/integrations/${a.logo}.svg`} alt="" decoding="async" />
            </span>
            <span className="uc-cascade-name">{a.name}</span>
            <span className="uc-cascade-v" data-v={open ? "allow" : "mute"}>
              {open ? "allow" : "locked"}
            </span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div
      className="uc-scene uc-scene--mirror"
      ref={ref}
      onPointerEnter={pause}
      onPointerLeave={resume}
    >
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage
            cutout="cut-17"
            slots={{}}
            screenMinWidth={420}
            screen={() => (
              <UcDeviceScreen>
                <div className="uc-console uc-console--mini uc-cascade-mini">{tiles}</div>
              </UcDeviceScreen>
            )}
          />
          <p className="uc-caption">{user.handle} · one login · every cloud front door</p>
        </div>

        <div className="uc-scene-window">
          <div className="uc-console uc-console--big">
            <div className="uc-console-bar">
              <span className="uc-dots" aria-hidden="true">
                <i style={{ background: "#FF5F57" }} />
                <i style={{ background: "#FEBC2E" }} />
                <i style={{ background: "#28C840" }} />
              </span>
              <span className="uc-console-title">InstaSafe · one login</span>
              <span className="uc-console-who">
                <IzAvatar user={user} size={20} />
              </span>
            </div>
            <div className="uc-console-body">
              <dl className="uc-console-rows">
                <div>
                  <dt>identity</dt>
                  <dd>{user.handle}</dd>
                  {/* the verdict cell is only green when there IS a
                      verdict; a signed-out session reading in --allow
                      would be the panel lying about its own state */}
                  <dd data-ok={on || undefined} data-off={!on || undefined}>
                    {on ? "verified once" : "signed out"}
                  </dd>
                </div>
                <div>
                  <dt>policy</dt>
                  <dd>finance access</dd>
                  <dd data-ok={on || undefined} data-off={!on || undefined}>
                    {on ? "matched" : "idle"}
                  </dd>
                </div>
              </dl>

              {tiles}

              <div className="uc-cascade-foot">
                <button
                  type="button"
                  className="uc-a-btn"
                  aria-pressed={on}
                  onClick={() => {
                    pressed.current = true;
                    setOn((v) => !v);
                  }}
                  onFocus={pause}
                  onBlur={resume}
                >
                  {on ? "Sign out" : "Sign in"}
                </button>
                <span className="uc-cascade-read">
                  {on ? "one identity · six doors" : "six doors · six passwords"}
                </span>
              </div>
            </div>
          </div>
          <p className="uc-caption">same policy, same log — wherever the app is hosted</p>
        </div>
      </div>
    </div>
  );
}
