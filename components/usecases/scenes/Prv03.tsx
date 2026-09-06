"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IZ_USER_BY_ID, IzAvatar } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";
import { useAutoAdvance } from "../useAutoAdvance";

/* ============================================================
   PRV-03 · "Recorded sessions"

   The page's honest scope is that InstaSafe is not a vault — it does
   not rotate a credential, it produces the EVIDENCE. So the scene
   refuses to draw a safe with a key in it and draws the deliverable
   instead: a replay. Twelve things somebody typed as an administrator,
   in order, each with a time and a face.

   THE GESTURE IS A TICK TIMELINE, AND THE POINT IS THAT IT IS DISCRETE.
   A continuous scrubber would promise video — frames between the
   frames, a camera pointed at a screen. What a session recording
   actually is is a list of things that were done, so the rail is twelve
   marks and the playhead lands ON one of them, never between two. It
   plays by itself and the reader can stop it and step through, which is
   exactly the motion an auditor makes.

   THE PLAYHEAD IS A SHARED ELEMENT (one layoutId travelling the rail)
   and it is the scene's one orange. Everything else — the marks, the
   command well, the verdict — is on the neutral ramp, because a
   recording is not a permission decision and colouring `recorded`
   green would be answering a question nobody asked.

   THREE PEOPLE, NOT ONE. The claim on this page is FULL ATTRIBUTION:
   named human → named session → replayable actions. A tape with one
   face on it demonstrates a log; a tape that hands the reader Alen,
   then Neha, then Sophia demonstrates attribution, which is the thing
   a shared root account destroys.

   HIS TWO MONITORS SPLIT THE JOB the way SRA-03's do: the left carries
   the command being replayed (the same panel as the big one, mini), the
   right carries the whole tape as an index with the current line lit,
   so the reader can see how much of it there is while watching one.
   ============================================================ */

type Tick = {
  /** clock time, invented; everything else on the line is not */
  at: string;
  /** registry id — the face has to match the name */
  user: string;
  host: string;
  /** what was typed. Ordinary administration, not a heist. */
  cmd: string;
  channel: string;
};

/* One evening on the admin plane, in order. The hosts are the personas'
   own records (prod-bastion, build-farm, metrics-db, siem-console,
   log-archive, reports-db, erp-frontend) and the commands are the
   unremarkable ones that make a replay worth having. */
const TICKS: Tick[] = [
  { at: "21:04:12", user: "alen", host: "prod-bastion", cmd: "sudo systemctl status instasafe-gw", channel: "SSH · 22" },
  { at: "21:06:38", user: "alen", host: "prod-bastion", cmd: "tail -n 200 /var/log/auth.log", channel: "SSH · 22" },
  { at: "21:09:55", user: "neha", host: "siem-console", cmd: "search index=auth action=failed", channel: "TCP · 8089" },
  { at: "21:12:20", user: "alen", host: "build-farm", cmd: "net stop BuildAgent", channel: "RDP · 3389" },
  { at: "21:15:44", user: "sophia", host: "reports-db", cmd: "select count(*) from ledger_lines", channel: "TCP · 1521" },
  { at: "21:18:02", user: "alen", host: "prod-bastion", cmd: "sudo systemctl restart erp-frontend", channel: "SSH · 22" },
  { at: "21:21:36", user: "neha", host: "log-archive", cmd: "export --range 24h --format csv", channel: "SMB · 445" },
  { at: "21:24:19", user: "alen", host: "metrics-db", cmd: "pg_dump --schema-only metrics", channel: "TCP · 5432" },
  { at: "21:27:41", user: "sophia", host: "erp-frontend", cmd: "reindex order_lines", channel: "TCP · 8443" },
  { at: "21:31:07", user: "alen", host: "prod-bastion", cmd: "usermod -aG deploy ci-runner", channel: "SSH · 22" },
  { at: "21:34:52", user: "neha", host: "siem-console", cmd: "correlate --rule privileged-escalation", channel: "TCP · 8089" },
  { at: "21:38:26", user: "alen", host: "prod-bastion", cmd: "exit", channel: "SSH · 22" },
];

const TITLE = "InstaSafe · session replay";
const RECORD = "/illustrations/contexts/record.svg";

/* one tick a second and a half: fast enough that the tape is plainly
   running, slow enough to read the command before the next one lands */
const STEP_MS = 1500;

const EASE = [0.2, 0.7, 0.2, 1] as const;

function Dots() {
  return (
    <span className="uc-dots" aria-hidden="true">
      <i style={{ background: "#FF5F57" }} />
      <i style={{ background: "#FEBC2E" }} />
      <i style={{ background: "#28C840" }} />
    </span>
  );
}

/** the command being replayed — big beside him, mini on his left monitor */
function Replay({ tick, size }: { tick: Tick; size: "big" | "mini" }) {
  const reduce = useReducedMotion();
  const actor = IZ_USER_BY_ID[tick.user];
  return (
    <div className={`uc-console uc-console--${size}`}>
      <div className="uc-console-bar">
        <Dots />
        {/* the mini bar is ~40px of glass; the long title would be
            clipped mid-word rather than shortened, so it is shortened */}
        <span className="uc-console-title">{size === "big" ? TITLE : "InstaSafe · replay"}</span>
        {size === "big" ? (
          <span className="uc-console-who">
            <IzAvatar user={IZ_USER_BY_ID["alen"]} size={20} />
          </span>
        ) : null}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tick.at}
          className="uc-console-body"
          initial={reduce ? false : { opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.11 } }}
          transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
        >
          <div className="uc-ticks-actor">
            <IzAvatar user={actor} size={size === "mini" ? 12 : 24} />
            <b>{actor.handle}</b>
            <span>{tick.at}</span>
          </div>
          <p className="uc-ticks-cmd">{tick.cmd}</p>
          {/* THREE ROWS, NOT FIVE. The panel is rendered mini on a
              photographed monitor about 120px tall; the terms that
              survive there are where it happened, what let them in, and
              whose name is on it. */}
          <dl className="uc-console-rows uc-ticks-rows">
            <div><dt>host</dt><dd>{tick.host} · {tick.channel}</dd></div>
            <div><dt>gate</dt><dd>hardware token · step-up</dd></div>
            <div><dt>attribution</dt><dd>{actor.name} · {actor.group}</dd></div>
          </dl>
          <p className="uc-ticks-v">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="uc-verdict-pic" src={RECORD} alt="" decoding="async" />
            recorded
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function Prv03() {
  const user = IZ_USER_BY_ID["alen"];
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  /* the hook owns the three conditions a loop has to obey — in view,
     not hovered, not reduced-motion — and `enabled` adds the fourth
     this scene invents: the reader may simply have stopped the tape.
     Under prefers-reduced-motion it never starts, which is what "no
     autoplay" means here; the rail still steps on a click. */
  const { ref, index, setIndex, pause, resume } = useAutoAdvance(TICKS.length, STEP_MS, playing);
  const tick = TICKS[index];

  return (
    <div
      className="uc-scene uc-scene--ticks"
      data-accent="control"
      ref={ref}
      onPointerEnter={pause}
      onPointerLeave={resume}
    >
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage
            cutout="cut-09"
            slots={{}}
            screenMinWidth={420}
            screens={[
              () => (
                <UcDeviceScreen>
                  <Replay tick={tick} size="mini" />
                </UcDeviceScreen>
              ),
              () => (
                <UcDeviceScreen>
                  <div className="uc-paths uc-paths--mini">
                    <div className="uc-paths-head">privileged commands</div>
                    <ul>
                      {TICKS.map((t, i) => (
                        <li key={t.at} data-on={i === index || undefined}>
                          {t.at} · {IZ_USER_BY_ID[t.user].handle} · {t.host}
                        </li>
                      ))}
                    </ul>
                  </div>
                </UcDeviceScreen>
              ),
            ]}
          />
          <p className="uc-caption">{user.handle} · {user.group} · replay, not a vault</p>
        </div>

        <div className="uc-scene-window">
          <Replay tick={tick} size="big" />

          <div className="uc-ticks">
            <div className="uc-ticks-bar">
              <button
                type="button"
                className="uc-attempt"
                aria-pressed={playing}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? "Pause" : "Play"}
              </button>
              <p className="uc-ticks-read">
                {tick.at} · {IZ_USER_BY_ID[tick.user].handle}
              </p>
            </div>
            <ol className="uc-ticks-rail" aria-label="Recorded commands">
              {TICKS.map((t, i) => (
                <li key={t.at} className="uc-ticks-slot">
                  <button
                    type="button"
                    className="uc-ticks-tick"
                    aria-current={i === index ? "true" : undefined}
                    aria-label={`${t.at}, ${IZ_USER_BY_ID[t.user].handle} on ${t.host}: ${t.cmd}`}
                    title={`${t.at} · ${t.cmd}`}
                    onClick={() => {
                      setPlaying(false);
                      setIndex(i);
                    }}
                    onFocus={pause}
                    onBlur={resume}
                  />
                  {i === index ? (
                    /* one element, twelve positions: the playhead
                       travels rather than a different bar lighting up,
                       so the eye is carried along the tape */
                    <motion.span
                      layoutId="uc-ticks-head"
                      className="uc-ticks-head"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }}
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
