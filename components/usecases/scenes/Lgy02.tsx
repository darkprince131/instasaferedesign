"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { IZ_USER_BY_ID, IzAvatar } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";

/* ============================================================
   LGY-02 · "Green screen in a new frame"

   The page's claim is the least visual one on the site: the legacy
   application does not change. Nothing is ported, nothing is wrapped,
   no SAML is bolted onto software whose vendor is gone. So the scene
   has to show two things at once that are usually drawn as one — the
   1970s terminal, EXACTLY as it has always looked, and the 2026
   enforcement sitting around it without touching it.

   HENCE A FRAME, NOT A SKIN. The green screen is inside the InstaSafe
   window rather than restyled by it: title bar, then phosphor, then a
   strip of the things the platform added in front (recorded, clipboard
   off, watermark) and the line it wrote. The reader can see exactly
   where the old software ends and the new control begins, which is the
   architecture of the answer.

   THE PHOSPHOR IS A THEME INVERSION AND NOT A HEX. `.iz-inverted` is
   the system's own always-dark band, so the terminal paints from --bg
   and --allow inside it and measures 10.3:1 on a paper page and on a
   dark one alike. The obvious spelling — --allow on --tx — fails both
   (2.9:1 on paper, 1.7:1 on dark), because --tx is near-black in one
   theme and near-white in the other.

   THE GESTURE IS TYPING, AND IT IS THE ONLY ONE IN THE KIT WHERE THE
   READER'S PRESS PRODUCES CHARACTERS. A terminal that simply had a
   command in it would be a screenshot; watching `ORD1 CUST=48211` go in
   at 45 ms a character, on the big screen and on her laptop together,
   is what makes the two screens read as one machine. Then the fields
   fill, the status flips to ACCEPTED, and the strip logs it — the
   transaction was ordinary and the record of it was not.

   REDUCED MOTION PRINTS THE WHOLE LINE. Not a shorter animation: the
   command appears complete, the fields fill, the log is written. Every
   word on screen is present, which is the only thing the end state
   owes anybody.
   ============================================================ */

const USER = "neha";

const TITLE = "InstaSafe · published session";

/* the transaction: an order-entry code and a customer number, the two
   things a green screen has ever asked anybody for */
const CMD = "ORD1 CUST=48211";

/* 45 ms a character — a person typing, not a machine pasting */
const RATE = 45;

/* how long the finished line sits before the terminal answers it */
const ENTER_MS = 320;

/* the line the strip writes. The time is invented; the handle and the
   controls are not. */
const LOG = "10:12:04 · run · sophia.s → ord-entry · recorded · clipboard off";

/* THE SCREEN IS 33 COLUMNS WIDE ON PURPOSE. Her laptop lid renders at
   about 160px in this composition, and a 40-column terminal at a
   readable size would run off the bezel — so the form is written to the
   width the photograph gives it, and the big copy is the same text. */
/** the terminal's fixed rows; the value fields fill on ACCEPT */
const rows = (done: boolean) => [
  "VENO-ERP  ORDER ENTRY        3270",
  "---------------------------------",
  "",
  ` CUSTOMER . . :  ${done ? "48211" : "_____"}`,
  ` ORDER TYPE . :  ${done ? "ORD1" : "____"}`,
  ` STATUS . . . :  ${done ? "ACCEPTED" : "READY"}`,
  "",
];

/** the function-key legend every green screen has ever carried */
const FOOT = " PF3=EXIT      PF12=CANCEL";

/** the green screen itself — big inside the frame, mini on her laptop */
function Green({ typed, done, size }: { typed: string; done: boolean; size: "big" | "mini" }) {
  return (
    <div className={`iz-inverted uc-green${size === "mini" ? " uc-green--mini" : ""}`}>
      <pre>
        {rows(done).join("\n")}
        <span className="uc-green-prompt">
          {`===> ${typed}`}
          {done ? " ⏎" : null}
          <span className="uc-green-cur" aria-hidden="true" />
        </span>
        <span className="uc-green-foot">{FOOT}</span>
      </pre>
    </div>
  );
}

export function Lgy02() {
  const user = IZ_USER_BY_ID[USER];
  const reduce = useReducedMotion();

  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const run = () => {
    if (running) return;
    setDone(false);
    setCount(reduce ? CMD.length : 0);
    setRunning(true);
  };

  /* the typing. An interval rather than a keyframed animation because
     what is animating is TEXT — there is no CSS property here to
     tween, and a character count is the honest state to hold. */
  useEffect(() => {
    if (!running) return;
    if (reduce) {
      setCount(CMD.length);
      return;
    }
    const id = window.setInterval(() => {
      setCount((c) => (c >= CMD.length ? c : c + 1));
    }, RATE);
    return () => window.clearInterval(id);
  }, [running, reduce]);

  /* the ⏎: the line is finished, the host answers, the strip writes */
  useEffect(() => {
    if (!running || count < CMD.length) return;
    const id = window.setTimeout(
      () => {
        setRunning(false);
        setDone(true);
      },
      reduce ? 0 : ENTER_MS,
    );
    return () => window.clearTimeout(id);
  }, [running, count, reduce]);

  const typed = CMD.slice(0, count);

  return (
    <div className="uc-scene uc-scene--green" data-accent="control">
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage
            cutout="cut-16"
            slots={{}}
            screenMinWidth={420}
            screen={() => (
              <UcDeviceScreen>
                <Green typed={typed} done={done} size="mini" />
              </UcDeviceScreen>
            )}
          />
          <p className="uc-caption">{user.handle} · managed laptop · the app is unchanged</p>
        </div>

        <div className="uc-scene-window">
          <div className="uc-console uc-console--big">
            <div className="uc-console-bar">
              <span className="uc-dots" aria-hidden="true">
                <i style={{ background: "#FF5F57" }} />
                <i style={{ background: "#FEBC2E" }} />
                <i style={{ background: "#28C840" }} />
              </span>
              <span className="uc-console-title">{TITLE}</span>
              <span className="uc-console-who">
                <IzAvatar user={user} size={20} />
              </span>
            </div>
            <div className="uc-console-body uc-green-frame">
              <Green typed={typed} done={done} size="big" />
              <div className="uc-green-strip">
                <span>recorded · <b>on</b></span>
                <span>clipboard · <b>off</b></span>
                <span>watermark · <b>on</b></span>
                <span>app changes · <b>none</b></span>
              </div>
              <div className="uc-green-log">
                {done ? LOG : "nothing run yet · the session is already governed"}
              </div>
            </div>
          </div>

          <div className="uc-green-cta">
            <button
              type="button"
              className="uc-attempt"
              onClick={run}
              disabled={running}
              title={running ? "typing" : undefined}
            >
              {done ? "Run it again" : "Run transaction"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
