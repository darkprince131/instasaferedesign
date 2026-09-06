"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IzAvatar, type IzUser } from "@/components/home2/izUsers";

/* ============================================================
   UcLogStrip — the trail, as the product writes it.

   SRA-03's argument is not a verdict on one app, it is that everything
   anyone reaches leaves the same kind of line. A console with labelled
   rows would answer the wrong question ("was this allowed?"); a strip
   of identical mono lines answers the right one ("is any of it
   missing?"). So this is UcConsole's sibling, not its replacement: the
   same bar, the same three dots, the same em-sized interior so the
   mini copy mapped onto a monitor is this component at a smaller
   font-size rather than a second layout that could drift.

   A TRAIL THAT DOES NOT GROW IS A TABLE. Four fixed lines make the
   claim ("we log everything") and then sit there disproving it, because
   a log the reader watches for ten seconds without a new line in it is
   a log of a system nobody is using. So the strip streams: one new line
   at the top every `every` ms, five kept, the sixth dropping off the
   bottom. That is the whole of SRA-03's signature move, and it is why
   this component and not the orbit carries the scene's motion.

   THE STREAM IS A HOOK FIRST, A PROP SECOND. SRA-03 renders the strip
   twice — big beside the operator, mini on his left monitor — and two
   independently-ticking copies of "the same trail" would show the
   reader two different trails a second apart, which is worse than no
   motion at all. So `useLogStream` is exported and the scene owns the
   list, passing identical `lines` to both. `stream` stays on the props
   for a caller with only one copy on screen.

   THE NEWEST LINE IS MARKED. When the strip is streaming that is the
   top line; when a filter changes and all of them are new it is the
   last one written. `data-new` at full text weight is what makes the
   strip read as still being written, without spending a second colour.

   ONE NUMBER. The head row carries `202 event types · one trail` and
   nothing else counts anything — the timestamps are the only other
   digits and they are plainly clock time.
   ============================================================ */

export type LogStream = {
  /** line bodies WITHOUT a timestamp — the hook writes the clock */
  pool: string[];
  /** ms between lines */
  every: number;
};

type Props = {
  lines: string[];
  /** the one standing fact above the trail */
  head: string;
  size: "big" | "mini";
  /** the analyst reading the trail — bar corner */
  who?: IzUser;
  /** the person every line belongs to — face beside each line */
  avatar?: IzUser;
  /** run the strip's own stream; ignored when the caller passes `lines` it owns */
  stream?: LogStream;
  /** the stream may run: in view, not hovered, not reduced-motion */
  live?: boolean;
  /** newest line is at the top — set when `lines` come from a stream */
  streaming?: boolean;
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

/** how many lines the strip holds before the oldest falls off */
const KEEP = 5;

/* Gaps between events, in seconds. A FIXED CYCLE, NOT RANDOM: this
   renders on the server too, and Math.random in a state initialiser
   gives the client a different first paint than the HTML it hydrates.
   The numbers are uneven enough that nobody reads a metronome. */
const STEP = [37, 52, 29, 44, 61, 33];

/** seconds-of-day → 09:41:22 */
export function hhmmss(total: number) {
  const s = ((Math.floor(total) % 86400) + 86400) % 86400;
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(s / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`;
}

/** the clock the ambient loops advance by, one tick at a time */
export function nextStamp(seconds: number, n: number) {
  return seconds + STEP[n % STEP.length];
}

type StreamState = { lines: string[]; n: number; t: number };

/**
 * The trail, writing itself. `base` is seconds-of-day for the newest
 * seed line; the five seeds walk BACKWARDS from it so the strip is
 * full on arrival — an empty panel that fills over nine seconds is a
 * loading state, not an audit view.
 */
export function useLogStream(stream: LogStream | undefined, live: boolean, base: number): string[] {
  const pool = stream?.pool;
  const every = stream?.every ?? 0;
  const key = pool ? pool.join("|") : "";

  const seed = useMemo<StreamState>(() => {
    if (!key) return { lines: [], n: 0, t: base };
    const items = key.split("|");
    const out: string[] = [];
    let t = base;
    for (let i = 0; i < KEEP; i++) {
      out.push(`${hhmmss(t)} · ${items[i % items.length]}`);
      t -= STEP[i % STEP.length];
    }
    return { lines: out, n: KEEP, t: base };
  }, [key, base]);

  const [state, setState] = useState<StreamState>(seed);
  useEffect(() => setState(seed), [seed]);

  useEffect(() => {
    if (!key || !live || every <= 0) return;
    const items = key.split("|");
    const id = window.setInterval(() => {
      setState((s) => {
        const t = nextStamp(s.t, s.n);
        return {
          lines: [`${hhmmss(t)} · ${items[s.n % items.length]}`, ...s.lines].slice(0, KEEP),
          n: s.n + 1,
          t,
        };
      });
    }, every);
    return () => window.clearInterval(id);
  }, [key, live, every]);

  return state.lines;
}

export function UcLogStrip({ lines, head, size, who, avatar, stream, live = false, streaming }: Props) {
  const reduce = useReducedMotion();
  const dur = reduce ? 0 : 0.28;
  const own = useLogStream(stream, live, 9 * 3600 + 41 * 60 + 22);
  const shown = stream ? own : lines;
  const flows = streaming ?? Boolean(stream);

  return (
    <div className={`uc-log uc-log--${size}`}>
      <div className="uc-console-bar">
        <span className="uc-dots" aria-hidden="true">
          <i style={{ background: "#FF5F57" }} /><i style={{ background: "#FEBC2E" }} /><i style={{ background: "#28C840" }} />
        </span>
        <span className="uc-console-title">InstaSafe · audit</span>
        {who ? <span className="uc-console-who"><IzAvatar user={who} size={size === "mini" ? 12 : 20} /></span> : null}
      </div>
      <div className="uc-log-body">
        <div className="uc-log-head">{head}</div>
        {flows ? (
          /* per-line presence: one arrives, one leaves, the rest slide
             down under `layout` — the block crossfade below would
             redraw all five for the sake of one new line */
          <div className="uc-log-lines" aria-live="off">
            {/* popLayout: the line falling off the bottom leaves the
                grid the instant it starts to go, so the strip never
                shows six rows while the sixth fades */}
            <AnimatePresence initial={false} mode="popLayout">
              {shown.map((line, i) => (
                <motion.p
                  key={line}
                  layout={reduce ? false : "position"}
                  className="uc-log-line"
                  data-new={i === 0 || undefined}
                  initial={reduce ? false : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: dur * 0.6 } }}
                  transition={{ duration: dur, ease: EASE }}
                >
                  {avatar ? <IzAvatar user={avatar} size={size === "mini" ? 10 : 16} /> : null}
                  <span>{line}</span>
                </motion.p>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={shown.join("|")}
              className="uc-log-lines"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: dur * 0.4 } }}
              transition={{ duration: dur, ease: EASE }}
            >
              {shown.map((line, i) => (
                <motion.p
                  key={line}
                  className="uc-log-line"
                  data-new={i === shown.length - 1 || undefined}
                  initial={{ opacity: 0, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: dur, ease: EASE, delay: reduce ? 0 : i * 0.06 }}
                >
                  {avatar ? <IzAvatar user={avatar} size={size === "mini" ? 10 : 16} /> : null}
                  <span>{line}</span>
                </motion.p>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
