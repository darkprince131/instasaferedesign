"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IZ_USER_BY_ID, IzAvatar } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcDeviceScreen } from "../UcDeviceScreen";
import { UcPip } from "../UcPip";
import { hhmmss, nextStamp } from "../UcLogStrip";
import { useAutoAdvance } from "../useAutoAdvance";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   DEV-01 · "SSH and RDP without the subnet"

   A developer's objection to a VPN is not about identity, it is about
   what a shell is FOR: they need one box for four minutes, and the
   network handed them a subnet for the afternoon. So this scene is a
   wall — six servers, and the resting state of every one of them is
   SEALED. Nothing is listening, there is no jump box, and the reader
   watches five of six stay that way while one opens.

   THE GESTURE IS THE LIFECYCLE, AND IT IS THE ONLY ONE IN THE KIT WITH
   A CLOSE. Request → an approver takes a moment → the row opens and the
   right monitor picks up the session line → Close session, and it seals
   again with a line in the log. Every other scene in the kit shows a
   door being opened; this one shows the door shutting behind the
   person, because "no standing open port" is a claim about what happens
   after the work, not before it.

   ONE SESSION AT A TIME, ENFORCED. Opening a second server closes the
   first and writes its close line. That is not a UI convenience — a
   wall with three rows open would be describing exactly the standing
   access this page exists to argue against, and a reader who noticed
   would be right.

   THE CHIPS ARE SELECTION, THE WALL IS STATE. The ring advances on its
   own so a reader who never moves the cursor still meets six named
   servers; the sessions it walks past do not change, because a timer
   opening shells would be a worse lie than a still panel. He is at two
   monitors: the left carries the wall (the same component, mini) and
   the right carries the one line that exists only while a session does
   — most of the time it says there is nothing to say, which is the
   product working.
   ============================================================ */

const USER = "alen";
const APPROVER = "neha";

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

type Server = {
  id: string;
  name: string;
  /** protocol and port, exactly as the persona's own records write them */
  kind: string;
  icon: string;
  /** what the request button offers for this protocol */
  ask: string;
  /** how the session line on the right monitor opens */
  cmd: string;
};

/* The first three are Alen's own netApps in izUsers; the other three
   are the page's own DevOps vocabulary (staging, CI, source mirror).
   Nothing here invents a capability. */
const SERVERS: Server[] = [
  { id: "prod-bastion", name: "prod-bastion", kind: "SSH · 22", icon: IC("bastion"), ask: "SSH", cmd: "ssh" },
  { id: "build-farm", name: "build-farm", kind: "RDP · 3389", icon: IC("build"), ask: "RDP", cmd: "rdp" },
  { id: "metrics-db", name: "metrics-db", kind: "TCP · 5432", icon: IC("database"), ask: "session", cmd: "tcp" },
  { id: "staging-api", name: "staging-api", kind: "TCP · 8443", icon: IC("staging"), ask: "session", cmd: "tcp" },
  { id: "ci-runner", name: "ci-runner", kind: "SSH · 22", icon: IC("terminal"), ask: "SSH", cmd: "ssh" },
  { id: "git-mirror", name: "git-mirror", kind: "SSH · 22", icon: IC("services"), ask: "SSH", cmd: "ssh" },
];

/* SRA-03's band, because this is SRA-03's photograph: the monitors
   start around 28% down the crop and the mapped panels are the payoff,
   so every chip is held above that line and nothing sits past x 79
   where the console overlaps the figure box. */
const ORBIT = [
  { x: 9, y: 3 }, { x: 33, y: 3 }, { x: 57, y: 3 },
  { x: 79, y: 3 }, { x: 45, y: 15 }, { x: 69, y: 15 },
];

const TITLE = "InstaSafe · server wall";

/* how long the approver takes. The same second and a half TPA-04
   spends, because it is the same claim: somebody says yes, and a panel
   that answered instantly would be saying approval is free. */
const PENDING_MS = 1600;

/* 21:04:12 — the hour Alen's own records put him at a shell */
const BASE = 21 * 3600 + 4 * 60 + 12;

type Phase = "sealed" | "pending" | "open";

const EASE = [0.2, 0.7, 0.2, 1] as const;

const WORD: Record<Phase, string> = { sealed: "sealed", pending: "requested", open: "open" };

/** the three dots, written once rather than in four places */
function Dots() {
  return (
    <span className="uc-dots" aria-hidden="true">
      <i style={{ background: "#FF5F57" }} />
      <i style={{ background: "#FEBC2E" }} />
      <i style={{ background: "#28C840" }} />
    </span>
  );
}

/** the wall itself: big beside him, mini on his left monitor */
function Wall({ phases, selected }: { phases: Record<string, Phase>; selected: string }) {
  const reduce = useReducedMotion();
  return (
    <ul className="uc-wall">
      {SERVERS.map((s) => {
        const p = phases[s.id] ?? "sealed";
        return (
          <li key={s.id} className="uc-wall-row" data-s={p} data-on={s.id === selected || undefined}>
            <span className="uc-wall-mark" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.icon} alt="" decoding="async" />
            </span>
            <span className="uc-wall-name">{s.name}</span>
            <span className="uc-wall-kind">{s.kind}</span>
            <span className="uc-wall-v" data-v={p}>
              {/* only the word that changed redraws; the row it sits in
                  holds still, which is what makes one opening read as
                  one opening rather than as the wall reshuffling */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={p}
                  style={{ display: "inline-block" }}
                  initial={reduce ? false : { opacity: 0, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.11 } }}
                  transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
                >
                  {WORD[p]}
                </motion.span>
              </AnimatePresence>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function Dev01() {
  const user = IZ_USER_BY_ID[USER];
  const approver = IZ_USER_BY_ID[APPROVER];
  const { ref, index, setIndex, pause, resume } = useAutoAdvance(SERVERS.length, 2600);
  const chip = useChipEntrance();
  const reduce = useReducedMotion();
  const server = SERVERS[index];

  const [phases, setPhases] = useState<Record<string, Phase>>({});
  const [log, setLog] = useState<string[]>([]);

  /* the session clock lives in a ref because it advances on an EVENT,
     not on a tick: the log's times move forward as the reader opens and
     closes things, and re-rendering between presses to hold a number
     nobody is reading would be noise */
  const clock = useRef({ t: BASE, n: 0 });
  const stamp = () => {
    clock.current = { t: nextStamp(clock.current.t, clock.current.n), n: clock.current.n + 1 };
    return hhmmss(clock.current.t);
  };

  const timer = useRef<number | null>(null);
  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const phase: Phase = phases[server.id] ?? "sealed";
  const openServer = SERVERS.find((s) => phases[s.id] === "open");

  const request = () => {
    if (phase !== "sealed") return;
    const target = server;
    /* whatever is up right now comes down when this one lands; captured
       here so the timeout is not reading a stale render's map */
    const previous = openServer;
    setPhases((p) => ({ ...p, [target.id]: "pending" }));
    timer.current = window.setTimeout(() => {
      setPhases((p) => {
        const next: Record<string, Phase> = { ...p, [target.id]: "open" };
        for (const k of Object.keys(next)) if (k !== target.id && next[k] === "open") next[k] = "sealed";
        return next;
      });
      setLog((l) => {
        const lines = [...l];
        if (previous && previous.id !== target.id) {
          lines.unshift(`${stamp()} · close · ${user.handle} → ${previous.name} · recorded`);
        }
        lines.unshift(`${stamp()} · open · ${user.handle} → ${target.name} · recording`);
        return lines.slice(0, 3);
      });
    }, PENDING_MS);
  };

  const close = () => {
    const target = server;
    setPhases((p) => ({ ...p, [target.id]: "sealed" }));
    setLog((l) => [`${stamp()} · close · ${user.handle} → ${target.name} · recorded`, ...l].slice(0, 3));
  };

  const sessionLine = openServer
    ? `${openServer.cmd} ${user.handle}@${openServer.name} · recording`
    : "no open session · nothing listening";

  return (
    <div
      className="uc-scene uc-scene--orbit uc-scene--wall"
      data-accent="control"
      ref={ref}
      onPointerEnter={pause}
      onPointerLeave={resume}
    >
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <ul className="uc-orbit" role="tablist" aria-label="Servers">
            {SERVERS.map((s, i) => (
              <motion.li key={s.id} style={{ left: `${ORBIT[i].x}%`, top: `${ORBIT[i].y}%` }} {...chip(i)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className="uc-orb"
                  aria-label={`${s.name}, ${s.kind}`}
                  title={s.name}
                  data-on={i === index}
                  onClick={() => setIndex(i)}
                  onFocus={pause}
                  onBlur={resume}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="uc-orb-pic" src={s.icon} alt="" decoding="async" />
                  <span>{s.name}</span>
                </button>
              </motion.li>
            ))}
          </ul>

          <UcStage
            cutout="cut-09"
            slots={{}}
            screenMinWidth={420}
            screens={[
              () => (
                <UcDeviceScreen>
                  <div className="uc-console uc-console--mini">
                    <div className="uc-console-bar">
                      <Dots />
                      {/* the mini bar is ~40px of glass; shortened
                          rather than clipped mid-word */}
                      <span className="uc-console-title">InstaSafe · wall</span>
                    </div>
                    <div className="uc-console-body">
                      <Wall phases={phases} selected={server.id} />
                    </div>
                  </div>
                </UcDeviceScreen>
              ),
              () => (
                <UcDeviceScreen>
                  <div className="uc-console uc-console--mini">
                    <div className="uc-console-body">
                      <div className="uc-wall-session">
                        <div className="uc-wall-session-head">session</div>
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.p
                            key={sessionLine}
                            className="uc-wall-session-line"
                            data-idle={openServer ? undefined : ""}
                            initial={reduce ? false : { opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.11 } }}
                            transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
                          >
                            {sessionLine}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </UcDeviceScreen>
              ),
            ]}
          />
          <p className="uc-caption">{user.handle} · {user.group} · one session at a time</p>
        </div>

        <div className="uc-scene-window">
          <div className="uc-console uc-console--big">
            <div className="uc-console-bar">
              <Dots />
              <span className="uc-console-title">{TITLE}</span>
              <span className="uc-console-who">
                <IzAvatar user={user} size={20} />
              </span>
            </div>
            <div className="uc-console-body">
              <Wall phases={phases} selected={server.id} />
              <div className="uc-console-logs">
                {log.length ? (
                  log.map((l) => (
                    <div key={l} className="uc-console-log">{l}</div>
                  ))
                ) : (
                  <div className="uc-console-log">no sessions open · nothing standing</div>
                )}
              </div>
            </div>
          </div>

          <div className="uc-wall-cta">
            {phase === "open" ? (
              <button type="button" className="uc-attempt" onClick={close}>
                Close session
              </button>
            ) : (
              <button
                type="button"
                className="uc-attempt"
                onClick={request}
                disabled={phase === "pending"}
                title={phase === "pending" ? `waiting on ${approver.handle}` : undefined}
              >
                Request {server.ask} · {server.name}
              </button>
            )}
            {phase === "pending" ? <UcPip state="pending" label={`pending · ${approver.handle}`} /> : null}
            {phase === "open" ? <UcPip state="approved" label={`approved · ${approver.handle}`} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
