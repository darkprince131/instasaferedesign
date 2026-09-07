"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";
import { Copy, DownloadSimple, Printer } from "@phosphor-icons/react";
import { IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcSession, type SessionItem } from "../UcSession";
import { useAutoAdvance } from "../useAutoAdvance";
import { useChipEntrance } from "../useChipEntrance";

/* ============================================================
   TPA-02 · "Evidence of the control is the control"

   The only scene in the kit where nothing is denied and that is the
   point. All six tiles are in scope — an auditor who cannot open the
   ledger is not auditing anything. What is fenced is what she can DO
   once it is open: watermark on, download blocked, clipboard blocked,
   print blocked, and every one of those refusals written down.

   SO THE READER GETS TO TRY. Three buttons under the console — Download,
   Copy, Print — and pressing one does exactly what the product does:
   nothing, loudly. The button refuses to move (a 3 px shake, the
   universal spelling of "that control is dead"), the row it belongs to
   flashes for 400 ms so the reader sees WHICH term said no, and a deny
   line with her name on it is prepended to a log that keeps the last
   three. A control nobody can produce evidence of is a claim; this is
   the evidence being produced, on demand, by the person reading the
   page. The refusals stack rather than replace, because one line
   overwritten by the next reads as a single event repeating instead of
   as a record being kept.

   SHE LOOKS DOWN-LEFT, so the console takes the left column and the
   ring leans right — SRA-02's mirrored composition, reused rather than
   re-invented. cut-12 has no device in frame and its sidecar is empty:
   there is no mapping here and nothing is painted onto anything, which
   is the honest reading of a photograph with no screen in it.
   ============================================================ */

const USER = "ext-auditor";

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

/* Two finance systems and four pieces of the record itself — all six
   are in her registry entry, and all six open. */
const READS: SessionItem[] = [
  { id: "general-ledger", name: "general-ledger", icon: IC("ledger"), entitled: true },
  { id: "reports-db", name: "reports-db", icon: IC("database"), entitled: true },
  { id: "access-review", name: "access-review", icon: IC("review"), entitled: true },
  { id: "policy-register", name: "policy-register", icon: IC("clipboard"), entitled: true },
  { id: "session-replay", name: "session-replay", icon: IC("replay"), entitled: true },
  { id: "audit-export", name: "audit-export", icon: IC("export"), entitled: true },
];

/* SRA-02's ring: console left, chips right and up over her shoulder */
const ORBIT = [
  { x: 30, y: 4 }, { x: 56, y: 3 }, { x: 80, y: 12 },
  { x: 86, y: 40 }, { x: 38, y: 52 }, { x: 64, y: 34 },
];

const TITLE = "InstaSafe · read-only session";

/* each attempt names the row that refuses it — Copy is the clipboard
   term, not a "copy" term, because the row is what the product owns */
type Attempt = { id: string; label: string; row: string; Icon: typeof Copy };

const ATTEMPTS: Attempt[] = [
  { id: "download", label: "Download", row: "download", Icon: DownloadSimple },
  { id: "copy", label: "Copy", row: "clipboard", Icon: Copy },
  { id: "print", label: "Print", row: "print", Icon: Printer },
];

/* the shake: refused, not broken. ±3 px is enough to read as a door
   that did not open and small enough that nobody thinks it is an error
   animation for the whole panel. */
const SHAKE = { x: [0, -3, 3, -2, 2, 0] };

function AttemptButton({ attempt, onPress }: { attempt: Attempt; onPress: () => void }) {
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const { Icon } = attempt;
  return (
    <motion.button
      type="button"
      className="uc-attempt"
      animate={controls}
      onClick={() => {
        if (!reduce) void controls.start({ ...SHAKE, transition: { duration: 0.24 } });
        onPress();
      }}
    >
      <Icon size={16} weight="regular" aria-hidden="true" />
      {attempt.label}
    </motion.button>
  );
}

export function Tpa02() {
  const user = IZ_USER_BY_ID[USER];
  const { ref, index, setIndex, pause, resume } = useAutoAdvance(READS.length, 2600);
  const item = READS[index];
  const chip = useChipEntrance();

  const [log, setLog] = useState<string[]>([]);
  const [flash, setFlash] = useState<string | null>(null);
  const flashTimer = useRef<number | null>(null);
  useEffect(() => () => {
    if (flashTimer.current) window.clearTimeout(flashTimer.current);
  }, []);

  const attempt = (a: Attempt) => {
    setLog((l) => [`deny · ${a.id} · ${user.handle} → ${item.name}`, ...l].slice(0, 3));
    setFlash(a.row);
    if (flashTimer.current) window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(null), 400);
  };

  const rows = [
    { k: "watermark", v: "on" },
    { k: "download", v: "blocked" },
    { k: "clipboard", v: "blocked" },
    { k: "print", v: "blocked" },
  ].map((r) => ({ ...r, flash: r.k === flash }));

  /* before she has tried anything the log still has to say what this
     session is; the first press replaces it with her own refusals */
  const lines = log.length ? log : [`deny · download · ${user.handle} → ${item.name}`];

  return (
    <div
      className="uc-scene uc-scene--orbit uc-scene--mirror"
      ref={ref}
      onPointerEnter={pause}
      onPointerLeave={resume}
    >
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <ul className="uc-orbit" role="tablist" aria-label="Records in scope">
            {READS.map((r, i) => (
              <motion.li key={r.id} style={{ "--ox": `${ORBIT[i].x}%`, "--oy": `${ORBIT[i].y}%` } as React.CSSProperties} {...chip(i)}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className="uc-orb"
                  aria-label={r.name}
                  title={r.name}
                  data-on={i === index}
                  onClick={() => setIndex(i)}
                  onFocus={pause}
                  onBlur={resume}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="uc-orb-pic" src={r.icon} alt="" decoding="async" />
                  <span>{r.name}</span>
                </button>
              </motion.li>
            ))}
          </ul>
          <UcStage cutout="cut-12" slots={{}} />
          <p className="uc-caption">{user.handle} · firm laptop · read-only</p>
        </div>
        <div className="uc-scene-window">
          <UcSession
            title={TITLE}
            rows={rows}
            verdict={{ label: "read-only", tone: "allow", icon: IC("locked") }}
            log={lines}
            size="big"
            who={user}
            all={READS}
            selectedId={item.id}
          />
          <div className="uc-attempts" role="group" aria-label={`Try to take ${item.name} out of the session`}>
            {ATTEMPTS.map((a) => (
              <AttemptButton key={a.id} attempt={a} onPress={() => attempt(a)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
