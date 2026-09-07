"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { IZ_USER_BY_ID, IzAvatar } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcPip } from "../UcPip";
import { useAutoAdvance } from "../useAutoAdvance";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   BYD-01 · "Identity first"

   The BYOD page's whole position is that you govern the SESSION, not
   the phone — which only works if the identity check is strong, so the
   scene puts the six factors in the reader's hand and then shows what
   happens on a device nobody here owns.

   THE GESTURE IS A THREE-STEP PROGRESS, and it exists because every
   other panel in the kit answers instantly. A verdict that is simply
   THERE the moment you pick a factor says the check was free; MFA is
   not free, it is a prompt, a challenge and only then a verdict, and
   the three dots filling in order are that sentence with no words in
   it. It runs on selection rather than on a loop, so nothing on this
   card moves unless the reader (or the ring's own advance) asked a new
   question of it.

   THE ROWS ARE THE ARGUMENT UNDERNEATH: the device is personal and
   unmanaged, the data stays in the session, and the method is whichever
   one is lit. Nothing about the phone is claimed, because nothing about
   the phone is known — that is the product's position, not a gap.

   THE HANDSET IS MAPPED, WHICH THE KIT DOES NOT DO LIGHTLY. cut-13's
   handset was refused at 73px of source; this quad is a phone held to
   camera and, on the bust crop, it renders around 43px wide. Forty-three
   pixels cannot hold a row of type — so what goes on the glass is the
   only thing that survives at that size and the only thing that has to:
   the method's mark and the same three dots, filling in step with the
   card. The phone is not decoration for the panel; it is the panel's
   second copy, which is what makes the sequence read as one event
   happening in two places rather than as an animation beside a photo.

   HE LOOKS DOWN-LEFT at the handset, so the card takes the left column
   and the six factors run down his right side, behind the shoulder — a
   column rather than a ring, because this bust leaves an edge and not
   a circle, and because six factors ARE a list.
   ============================================================ */

const USER = "arjun";

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

/* The six the platform actually offers. Names are the factor, not a
   product name, because the argument is that any of them satisfies the
   same check. */
const METHODS = [
  { id: "push", name: "Push approval", icon: IC("push") },
  { id: "totp", name: "Authenticator code", icon: IC("totp") },
  { id: "key", name: "Security key", icon: IC("key") },
  { id: "sms", name: "SMS code", icon: IC("sms") },
  { id: "biometric", name: "Biometric", icon: IC("biometric") },
  { id: "certificate", name: "Device certificate", icon: IC("certificate") },
];

const STEPS = ["prompt", "challenge", "verified"];

/* Down his right side and behind the shoulder. The card overlaps the
   figure's left edge by 72px at desktop, so nothing sits left of ~16%;
   the slight arc follows the line of his arm rather than ruling a
   straight column against it. */
const ORBIT = [
  { x: 88, y: 7 }, { x: 93, y: 23 }, { x: 94, y: 39 },
  { x: 92, y: 55 }, { x: 88, y: 71 }, { x: 82, y: 86 },
];

/* prompt at 320, challenge at 900, verdict at 1500 — a beat and a half
   in total, which is a real approval's rhythm compressed rather than a
   progress bar pretending to be busy. */
const AT = [320, 900, 1500];

export function Byd01() {
  const user = IZ_USER_BY_ID[USER];
  const reduce = useReducedMotion();
  const { ref, index, setIndex, pause, resume } = useAutoAdvance(METHODS.length, 3600);
  const method = METHODS[index];
  const chip = useChipEntrance();

  /* how many of the three have landed. It starts at zero rather than at
     three so the first paint is never a `verified` that then un-verifies
     itself a frame later; reduced motion is the one case that holds all
     three, because the end state is a completed sign-in and that is a
     true statement about the factor rather than a frozen animation. */
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce) {
      setStep(3);
      return;
    }
    setStep(0);
    const ids = AT.map((ms, i) => window.setTimeout(() => setStep(i + 1), ms));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [index, reduce]);

  const done = step >= 3;

  return (
    <div
      className="uc-scene uc-scene--orbit uc-scene--mirror"
      ref={ref}
      onPointerEnter={pause}
      onPointerLeave={resume}
    >
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <ul className="uc-orbit" role="tablist" aria-label="Verification methods">
            {METHODS.map((m, i) => (
              <motion.li key={m.id} style={{ "--ox": `${ORBIT[i].x}%`, "--oy": `${ORBIT[i].y}%` } as React.CSSProperties} {...chip(i)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className="uc-orb"
                  aria-label={m.name}
                  title={m.name}
                  data-on={i === index}
                  onClick={() => setIndex(i)}
                  onFocus={pause}
                  onBlur={resume}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="uc-orb-pic" src={m.icon} alt="" decoding="async" />
                  <span>{m.name}</span>
                </button>
              </motion.li>
            ))}
          </ul>
          <UcStage
            cutout="cut-03"
            slots={{}}
            /* NO UcDeviceScreen HERE. That wrapper is a dark ground with
               a body sized to its content, which is right for a laptop
               lid holding a console; this quad is 43px of phone glass and
               the mini has to fill it exactly, so the painter returns the
               panel itself and the stage's own box is the bezel. */
            /* no mapping: the handset in cut-03 shows its BACK to the camera, so
               the sidecar quad was the phone's shell, not a screen. The auth card
               beside him is the whole story. */
          />
          <p className="uc-caption">{user.handle} · contractor · personal phone</p>
        </div>

        <div className="uc-scene-window">
          <div className="uc-console uc-console--big">
            <div className="uc-console-bar">
              <span className="uc-dots" aria-hidden="true">
                <i style={{ background: "#FF5F57" }} />
                <i style={{ background: "#FEBC2E" }} />
                <i style={{ background: "#28C840" }} />
              </span>
              <span className="uc-console-title">InstaSafe · sign-in</span>
              <span className="uc-console-who">
                <IzAvatar user={user} size={20} />
              </span>
            </div>
            <div className="uc-console-body">
              <div className="uc-console-app">
                <b>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="uc-console-pic" src={method.icon} alt="" decoding="async" />
                  {method.name}
                </b>
                <span>no enrolment</span>
              </div>

              {/* THE THREE DOTS. An ordered list, because they are a
                  sequence and a screen reader should be told which one
                  the session has reached rather than shown three
                  decorative circles. */}
              <ol className="uc-stepper" aria-label="Verification progress">
                {STEPS.map((s, i) => (
                  <li key={s} className="uc-stepper-step" data-on={step > i || undefined}>
                    <span className="uc-stepper-dot" aria-hidden="true" />
                    <span className="uc-stepper-label">{s}</span>
                    <span className="uc-sr">{step > i ? "done" : "waiting"}</span>
                  </li>
                ))}
              </ol>

              <dl className="uc-console-rows">
                <div>
                  <dt>device</dt>
                  <dd>personal · unmanaged</dd>
                </div>
                <div>
                  <dt>data</dt>
                  <dd>stays in the session</dd>
                </div>
                <div>
                  <dt>method</dt>
                  <dd>{method.name.toLowerCase()}</dd>
                </div>
              </dl>

              <div className="uc-stepper-verdict">
                <UcPip
                  state={done ? "approved" : "pending"}
                  label={done ? "verified" : `${STEPS[Math.min(step, 2)]} · waiting`}
                />
              </div>
            </div>
          </div>
          <p className="uc-caption">nothing installed · nothing kept on the device</p>
        </div>
      </div>
    </div>
  );
}
