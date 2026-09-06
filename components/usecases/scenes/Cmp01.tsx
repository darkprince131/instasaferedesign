"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IzAvatar, IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcPip } from "../UcPip";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   CMP-01 · "The control is the evidence"

   The scene that has already happened. Every other panel in the kit is
   a decision being made in front of the reader; this one is a list of
   six things that were true before anybody opened the page, and the
   only gesture available is to put them in a bag. That is the whole
   compliance argument and it is why the list arrives ticked rather than
   ticking: evidence a product assembles when an auditor asks is not
   evidence, it is a report. The caption says so in four words.

   SO THE EXPORT IS DELIBERATELY BORING AND DELIBERATELY FAST. Six
   tenths of a second of a progress line, and then a file. It is long
   enough to read as work being done and short enough that nobody
   mistakes it for the evidence being COLLECTED — a thirty-second
   spinner would have argued the opposite of the sentence underneath it.
   Press it again and it runs again, because an export is a thing you do
   on a Tuesday and then again on a Friday, not a one-way door.

   THE HEAD ROW CARRIES THE ONE NUMBER THIS SITE PUBLISHES about
   logging, and no others: 202 event types. Not eleven reports, not
   seven SIEM formats — those are true and they are somebody else's
   sentence to check. A panel that lists four numbers invites the reader
   to audit the panel instead of the argument.

   SHE LOOKS DOWN-LEFT, so the console takes the left column and she
   sits to its right — TPA-02's mirrored composition, the same auditor,
   deliberately: a reader who meets M. Sundaram on the third-party page
   and again here should recognise her, because the audit is one job
   seen from two sides. cut-12 has no device in frame and its sidecar is
   empty; nothing is painted on anything.
   ============================================================ */

const USER = "ext-auditor";

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

/* the six things an access-control audit asks for, each of them a
   by-product of the platform running rather than a document somebody
   writes afterwards */
const EVIDENCE = [
  { id: "access-reviews", name: "access reviews", icon: IC("review") },
  { id: "session-recordings", name: "session recordings", icon: IC("replay") },
  { id: "policy-history", name: "policy history", icon: IC("clipboard") },
  { id: "device-posture", name: "device posture", icon: IC("device") },
  { id: "sign-ins", name: "sign-ins", icon: IC("portal") },
  { id: "third-party-sessions", name: "third-party sessions", icon: IC("people") },
];

const FILE = "evidence-2026-09.zip";

/* long enough to read as work, short enough that nobody reads it as
   the evidence being gathered — see the block comment */
const RUN_MS = 600;

const EASE = [0.2, 0.7, 0.2, 1] as const;

export function Cmp01() {
  const user = IZ_USER_BY_ID[USER];
  const reduce = useReducedMotion();
  const chip = useChipEntrance();

  const [phase, setPhase] = useState<"idle" | "running" | "ready">("idle");
  const timer = useRef<number | null>(null);
  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const run = () => {
    if (phase === "running") return;
    /* reduced motion gets the outcome with no bar: the file is the
       information, the sweep is the manners */
    if (reduce) {
      setPhase("ready");
      return;
    }
    setPhase("running");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPhase("ready"), RUN_MS);
  };

  return (
    <div className="uc-scene uc-scene--mirror">
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage cutout="cut-12" slots={{}} />
          <p className="uc-caption">{user.handle} · statutory audit · nothing assembled on demand</p>
        </div>

        <div className="uc-scene-window">
          <div className="uc-console uc-evidence">
            <div className="uc-console-bar">
              <span className="uc-dots" aria-hidden="true">
                <i style={{ background: "#FF5F57" }} />
                <i style={{ background: "#FEBC2E" }} />
                <i style={{ background: "#28C840" }} />
              </span>
              <span className="uc-console-title">InstaSafe · evidence</span>
              <span className="uc-console-who">
                <IzAvatar user={user} size={20} />
              </span>
            </div>

            <div className="uc-console-body">
              <p className="uc-evidence-head">202 event types · already written</p>

              <ul className="uc-evidence-list">
                {EVIDENCE.map((e, i) => (
                  <motion.li key={e.id} className="uc-evidence-item" {...chip(i)}>
                    <span className="uc-evidence-mark" aria-hidden="true">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={e.icon} alt="" decoding="async" />
                    </span>
                    <span className="uc-evidence-name">{e.name}</span>
                    <span className="uc-evidence-state">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="uc-verdict-pic" src={IC("ok")} alt="" decoding="async" />
                      on file
                    </span>
                  </motion.li>
                ))}
              </ul>

              {/* the track is always there so pressing the button does
                  not push the panel taller and shove the caption down */}
              <div className="uc-evidence-track" aria-hidden="true">
                <AnimatePresence initial={false}>
                  {phase === "running" ? (
                    <motion.i
                      className="uc-evidence-fill"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ opacity: 0, transition: { duration: 0.14 } }}
                      transition={{ duration: RUN_MS / 1000, ease: EASE }}
                    />
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="uc-evidence-out" aria-live="polite">
                <AnimatePresence initial={false}>
                  {phase === "ready" ? (
                    <motion.span
                      key="file"
                      className="uc-evidence-file"
                      initial={reduce ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: reduce ? 0 : 0.26, ease: EASE }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="uc-console-pic" src={IC("export")} alt="" decoding="async" />
                      {FILE}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
                {phase === "ready" ? <UcPip state="approved" label="ready" /> : null}
              </div>
            </div>
          </div>

          <div className="uc-attempts">
            <button
              type="button"
              className="uc-attempt uc-attempt--go"
              onClick={run}
              disabled={phase === "running"}
            >
              Export evidence
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
