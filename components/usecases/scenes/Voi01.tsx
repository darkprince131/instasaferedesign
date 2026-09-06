"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { MicrophoneSlash, PauseCircle } from "@phosphor-icons/react";
import { IzAvatar, IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { useAutoAdvance } from "../useAutoAdvance";

/* ============================================================
   VOI-01 · "Call quality survives security"

   Every other scene in the kit argues about a VERDICT — did the door
   open, who saw it, when does it close. Voice is the one workload where
   the verdict was never in doubt and the argument is entirely about the
   PATH: a tunnel that hairpins call traffic through a concentrator is
   allowed and still unusable, because the delay it adds is audible. So
   this scene shows a measurement rather than a decision. Two traces of
   the same call, one backhauled and one direct, drawn side by side on
   one shared scale and redrawn every 400 ms. Nothing else in the kit
   moves continuously without being asked; that is the point — jitter is
   a thing that happens while you are listening.

   THE TRACES ARE A SEEDED WALK, NOT A RECORDING. The same seed produces
   the same 240 samples on the server and in the browser, so the panel
   hydrates without a flicker and two readers see the same picture. They
   are a demonstration of shape — noisy against flat — and the readouts
   carry no average, no ratio and no claim; the only assertion the scene
   makes is architectural, and it is written in the rows: the call goes
   device → PBX with nothing of ours in the middle.

   NOTHING IS PAINTED ON THE TABLET. Her sidecar declares a screen, but
   the photograph shows the tablet's BACK — she is holding it towards
   the desk and we are behind it. Registering a call card onto a device
   whose glass is facing away would be the one thing this kit has
   refused since the first rebuild: UI drawn where a screen is not. So
   the softphone stands beside her at full size and the tablet stays a
   tablet. cut-02 already set that precedent for a lid facing away.

   HOLD IS NOT DECORATION. Pressing it stops both traces and both
   readouts say `held`, because a held call has no media to measure.
   Mute changes the mic row and leaves the traces running, because a
   muted call still has a path. Two controls, two honest consequences.
   ============================================================ */

const USER = "neha";
const PEER = "alen";

/* the two ends of one call, on ONE scale — a comparison drawn against
   two different y-domains is a lie told with a picture */
const SAMPLES = 240;
const WINDOW = 40;
const DOMAIN = 48;
const SPARK_W = 120;
const SPARK_H = 34;

/* the trace advances four times without the reader blinking; slower and
   it reads as a chart, faster and it reads as static */
const TICK_MS = 400;

/* 04:17 into the call when the reader arrives */
const CALL_BASE = 4 * 60 + 17;

/* deterministic noise: a hash of (seed, index), so the walk is a pure
   function of its seed and the server and the browser agree */
function noise(seed: number, i: number) {
  let t = (seed + i * 0x9e3779b9) >>> 0;
  t = Math.imul(t ^ (t >>> 15), 1 | t);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/* a mean-reverting walk: it wanders but does not drift off the top of
   the box, which is what a jitter trace does */
function series(seed: number, mean: number, amp: number, floor: number, ceil: number) {
  const out: number[] = [];
  let v = mean;
  for (let i = 0; i < SAMPLES; i++) {
    v += (noise(seed, i) - 0.5) * amp + (mean - v) * 0.18;
    out.push(Math.min(ceil, Math.max(floor, v)));
  }
  return out;
}

const TRACES = {
  vpn: series(20260903, 26, 26, 7, 46),
  direct: series(77, 6, 3, 3, 11),
};

function windowAt(arr: number[], step: number) {
  return Array.from({ length: WINDOW }, (_, i) => arr[(step + i) % SAMPLES]);
}

function polyline(vals: number[]) {
  const n = vals.length - 1;
  return vals
    .map((v, i) => {
      const x = (i / n) * SPARK_W;
      const y = 1 + (1 - Math.min(1, v / DOMAIN)) * (SPARK_H - 2);
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

function mmss(total: number) {
  const s = Math.max(0, Math.floor(total));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
}

type SparkProps = { label: string; tone: "vpn" | "direct"; vals: number[]; held: boolean };

function Spark({ label, tone, vals, held }: SparkProps) {
  const now = vals[vals.length - 1];
  return (
    <div className="uc-spark" data-tone={tone}>
      <p className="uc-spark-head">
        <span className="uc-spark-label">{label}</span>
        <b className="uc-spark-read">{held ? "held" : `${Math.round(now)} ms`}</b>
      </p>
      <svg
        className="uc-spark-svg"
        viewBox={`0 0 ${SPARK_W} ${SPARK_H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <polyline points={polyline(vals)} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

export function Voi01() {
  const user = IZ_USER_BY_ID[USER];
  const peer = IZ_USER_BY_ID[PEER];
  const reduce = useReducedMotion();

  /* the scene has no selection to advance — what it needs from the hook
     is `live`, the one place in the kit that knows whether a loop is
     allowed to run right now (in view, not hovered, not reduced) */
  const { ref, pause, resume, live } = useAutoAdvance(1, TICK_MS);

  const [held, setHeld] = useState(false);
  const [muted, setMuted] = useState(false);
  const [step, setStep] = useState(0);
  const [seconds, setSeconds] = useState(CALL_BASE);

  const running = live && !held;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % SAMPLES), TICK_MS);
    return () => window.clearInterval(id);
  }, [running]);

  /* the call clock runs through a hold, because a held call is still a
     call; only the media stops */
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [live]);

  const vpn = windowAt(TRACES.vpn, step);
  const direct = windowAt(TRACES.direct, step);

  return (
    <div className="uc-scene" ref={ref} onPointerEnter={pause} onPointerLeave={resume}>
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage cutout="cut-10" slots={{}} />
          <p className="uc-caption">{user.handle} · managed tablet · no backhaul</p>
        </div>

        <div className="uc-scene-window">
          <div className="uc-console uc-call">
            <div className="uc-console-bar">
              <span className="uc-dots" aria-hidden="true">
                <i style={{ background: "#FF5F57" }} />
                <i style={{ background: "#FEBC2E" }} />
                <i style={{ background: "#28C840" }} />
              </span>
              <span className="uc-console-title">InstaSafe · softphone</span>
              <span className="uc-console-who">
                <IzAvatar user={user} size={20} />
              </span>
            </div>

            <div className="uc-console-body">
              <div className="uc-call-head">
                <IzAvatar user={peer} size={34} />
                <span className="uc-call-peer">
                  <b>{peer.name}</b>
                  <span>{peer.handle}</span>
                </span>
                <span className="uc-call-timer">{mmss(reduce ? CALL_BASE : seconds)}</span>
              </div>

              <dl className="uc-console-rows">
                <div>
                  <dt>route</dt>
                  <dd>device → pbx, direct</dd>
                </div>
                <div>
                  <dt>registration</dt>
                  <dd>mfa + device check</dd>
                </div>
                <div>
                  <dt>path</dt>
                  <dd>no vendor machine</dd>
                </div>
                <div>
                  <dt>mic</dt>
                  <dd>{muted ? "muted" : "live"}</dd>
                </div>
              </dl>

              <p className="uc-call-state" data-s={held ? "held" : "connected"}>
                {held ? "on hold" : "connected"}
              </p>
            </div>
          </div>

          <div className="uc-spark-pair">
            <Spark label="VPN backhaul" tone="vpn" vals={vpn} held={held} />
            <Spark label="InstaSafe direct" tone="direct" vals={direct} held={held} />
          </div>

          <div className="uc-attempts" role="group" aria-label="Softphone controls">
            <button
              type="button"
              className="uc-attempt uc-toggle"
              aria-pressed={held}
              onClick={() => setHeld((h) => !h)}
            >
              <PauseCircle size={16} weight="regular" aria-hidden="true" />
              Hold
            </button>
            <button
              type="button"
              className="uc-attempt uc-toggle"
              aria-pressed={muted}
              onClick={() => setMuted((m) => !m)}
            >
              <MicrophoneSlash size={16} weight="regular" aria-hidden="true" />
              Mute
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
