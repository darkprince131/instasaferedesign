"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IzAvatar, type IzUser } from "@/components/home2/izUsers";

/* ============================================================
   UcSession — the console for somebody who does not work here.

   UcConsole answers "did this employee's app open"; UcReach answers
   "what could she have reached". Neither is the third-party question.
   A vendor session is not decided once and then trusted — it is FENCED,
   and the fence is the product: how many systems, which dates, which
   hours, whether the clipboard works, whether it is being recorded.
   So the rows here are the terms of an engagement rather than four
   identity checks, and the verdict sits at the bottom as their result.

   THE ROWS ARE THE ARGUMENT, so they are free-form. Every third-party
   scenario fences on something different — the auditor on watermark and
   download, the dev partner on clipboard, the OEM on a clock — and a
   fixed row set would have forced three of the four scenes to lie by
   omission. The caller passes what its own scenario actually constrains.

   THE COUNTDOWN IS THE ONE THING THAT MOVES BY ITSELF. Every other
   panel in the kit changes because the reader (or the auto-advance)
   selected something; a maintenance window closes whether anybody is
   watching or not, which is the entire claim of TPA-04. It ticks in
   tabular numerals so the digits do not jitter, it flips the verdict to
   `expired` when it lands on zero, and it wraps — a demo that ends in a
   dead panel teaches nothing. Under prefers-reduced-motion it never
   starts: the value is simply the window's full length, which is a true
   statement about the grant rather than a frozen animation.

   MINI IS THE LIST, NOT THE ROWS. Mapped onto a photographed laptop the
   panel is ~6px of type, where five terms-of-engagement rows are a grey
   smear. What survives at that size — and what the reader most needs
   from the small copy — is UcReach's answer: the whole catalogue, the
   in-scope ones named, the rest rendered ABSENT (an empty dashed row,
   never struck through) because for a vendor there is no door there to
   rattle. Sized in em, so mini is this component at a smaller
   font-size and not a second layout that can drift.
   ============================================================ */

export type SessionRow = {
  k: string;
  v: string;
  icon?: string;
  /**
   * TPA-02's controls have to be seen REFUSING. The auditor presses
   * Download, and the row that says `download · blocked` is the thing
   * that just spoke — so the scene flashes it for 400 ms rather than
   * leaving the reader to work out which of four rows the deny line
   * came from. It is a pointer, not a state: nothing about the row
   * changed, and it is still blocked when the flash ends.
   */
  flash?: boolean;
};

export type SessionVerdict = {
  label: string;
  /** allow = --allow, deny = --deny (expired lives here), mute = absent */
  tone: "allow" | "deny" | "mute";
  icon?: string;
};

/** one entry per tile the scene offers, in tile order */
export type SessionItem = {
  id: string;
  name: string;
  icon?: string;
  entitled: boolean;
  /**
   * THE MAPPED LIST MIRRORS WHATEVER THE BIG PANEL IS SAYING.
   * Entitlement is usually the whole story, but TPA-01 adds a clock:
   * at 03:00 his two in-scope systems are in scope AND blocked, and a
   * lid still reading `allow` would be contradicting the console
   * beside it. So a caller may override the verdict per item.
   */
  state?: "allow" | "deny" | "mute";
  stateLabel?: string;
};

type Props = {
  title: string;
  rows: SessionRow[];
  verdict: SessionVerdict;
  /**
   * One line, or a stack of them newest-first. TPA-02 accumulates
   * refusals — one deny line replaced by the next would read as a
   * single event happening over and over rather than as a record being
   * kept, which is the opposite of that scene's claim. Three is what
   * the panel holds without pushing the verdict off the bottom.
   */
  log?: string | string[];
  size: "big" | "mini";
  who?: IzUser;
  /** seconds; ticks down once a second and wraps at zero */
  countdown?: number;
  /**
   * seconds granted on top of the window — TPA-04's approved
   * extension. Applied as a DELTA to the running clock the moment it
   * changes, because the reader has to see the number jump; a new
   * window length would silently restart the count instead.
   */
  grantSeconds?: number;
  /** the full catalogue — names the selection in big, is the whole panel in mini */
  all?: SessionItem[];
  selectedId?: string;
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

const OK = "/illustrations/contexts/ok.svg";
const HIDDEN = "/illustrations/contexts/hidden.svg";
const WARN = "/illustrations/contexts/warn.svg";

const TONE_ICON: Record<SessionVerdict["tone"], string> = {
  allow: OK,
  deny: WARN,
  mute: HIDDEN,
};

/* 899 → "00:14:59". Hours are kept even at zero because the row above
   says the window is two hours long, and h:mm:ss is how a window that
   long is written. */
function clock(total: number) {
  const s = Math.max(0, Math.floor(total));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}

export function UcSession({ title, rows, verdict, log, size, who, countdown, grantSeconds = 0, all, selectedId }: Props) {
  const reduce = useReducedMotion();
  const dur = reduce ? 0 : 0.28;
  const mini = size === "mini";

  /* the window's own clock. `countdown` is the full length, so a wrap
     is a restart rather than a hidden second timer. */
  const [left, setLeft] = useState(countdown ?? 0);
  useEffect(() => setLeft(countdown ?? 0), [countdown]);
  const full = (countdown ?? 0) + grantSeconds;
  useEffect(() => {
    if (countdown == null || reduce) return;
    const t = window.setInterval(() => {
      setLeft((v) => (v <= 0 ? full : v - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [countdown, reduce, full]);

  /* an approved extension is a delta on the clock that is already
     running, so the digits roll forward under the reader's eye */
  const grantRef = useRef(grantSeconds);
  useEffect(() => {
    if (grantSeconds === grantRef.current) return;
    const delta = grantSeconds - grantRef.current;
    grantRef.current = grantSeconds;
    setLeft((v) => v + delta);
  }, [grantSeconds]);

  /* a closed window overrides whatever the selected tile would have
     said: the grant is what expired, not the tile */
  const expired = countdown != null && !reduce && left <= 0;
  const shown: SessionVerdict = expired
    ? { label: "expired", tone: "deny", icon: WARN }
    : verdict;

  const selected = all && selectedId ? all.find((a) => a.id === selectedId) : undefined;
  const logLines = (Array.isArray(log) ? log : log ? [log] : []).slice(0, 3);

  /* the crossfade fires when the DECISION changes — a different verdict,
     or different terms — which is exactly when there is something new to
     read. Selecting a second in-scope system redraws the panel too,
     because the head names it. */
  const key = `${selectedId ?? ""}|${shown.label}|${rows.map((r) => r.v).join("|")}`;

  return (
    <div className={`uc-console uc-console--${size} uc-session uc-session--${size}`}>
      <div className="uc-console-bar">
        <span className="uc-dots" aria-hidden="true">
          <i style={{ background: "#FF5F57" }} />
          <i style={{ background: "#FEBC2E" }} />
          <i style={{ background: "#28C840" }} />
        </span>
        <span className="uc-console-title">{title}</span>
        {who ? (
          <span className="uc-console-who">
            <IzAvatar user={who} size={mini ? 12 : 20} />
          </span>
        ) : null}
      </div>

      {mini && all ? (
        /* the catalogue, on the glass */
        <div className="uc-console-body">
          <ul className="uc-session-list">
            {all.map((item) => (
              <li
                key={item.id}
                className={`uc-session-item${item.entitled ? "" : " uc-session-item--absent"}`}
                data-on={item.id === selectedId || undefined}
                aria-label={item.entitled ? item.name : `${item.name} not visible`}
              >
                {item.entitled ? (
                  <>
                    <span className="uc-session-item-mark" aria-hidden="true">
                      {item.icon ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img src={item.icon} alt="" decoding="async" />
                      ) : null}
                    </span>
                    <span className="uc-session-item-name">{item.name}</span>
                    <span className="uc-session-item-v" data-v={item.state ?? "allow"}>
                      {item.stateLabel ?? "allow"}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="uc-session-item-mark" aria-hidden="true" />
                    <span className="uc-session-item-name" aria-hidden="true" />
                    <span className="uc-session-item-v" data-v="mute">not visible</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={key}
            className="uc-console-body"
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: dur * 0.4 } }}
            transition={{ duration: dur, ease: EASE }}
          >
            {selected ? (
              <div className="uc-console-app">
                <b>
                  {selected.icon ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img className="uc-console-pic" src={selected.icon} alt="" decoding="async" />
                  ) : null}
                  {selected.name}
                </b>
                <span>{selected.entitled ? "in scope" : "out of scope"}</span>
              </div>
            ) : null}

            {countdown != null ? (
              <p className="uc-session-clock">
                <span>expires in</span>
                {/* PER-POSITION PRESENCE, so only the digits that
                    actually changed flip. Free for the seconds, and
                    the whole point when an approval adds an hour and
                    the leading digits roll over in front of the
                    reader. The readable value is written once for
                    assistive tech below — a screen reader must not be
                    handed eight loose characters. */}
                <b>
                  {/* the readable value, once, for assistive tech;
                      the boxes below it are decoration */}
                  <span className="uc-sr">{clock(reduce ? full : left)}</span>
                  {clock(reduce ? full : left).split("").map((ch, i) => (
                    <span key={i} className="uc-tick" aria-hidden="true">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={ch}
                          initial={reduce ? false : { y: "-80%", opacity: 0 }}
                          animate={{ y: "0%", opacity: 1 }}
                          exit={{ y: "80%", opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 0.18, ease: EASE }}
                        >
                          {ch}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  ))}
                </b>
              </p>
            ) : null}

            <dl className="uc-console-rows">
              {rows.map((r) => (
                <div key={r.k} data-flash={r.flash || undefined}>
                  <dt>{r.k}</dt>
                  <dd>
                    {r.icon ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img className="uc-console-pic" src={r.icon} alt="" decoding="async" />
                    ) : null}
                    {r.v}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="uc-session-verdict" data-v={shown.tone}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="uc-verdict-pic" src={shown.icon ?? TONE_ICON[shown.tone]} alt="" decoding="async" />
              {shown.label}
            </p>

            {logLines.length ? (
              <div className="uc-console-logs">
                {logLines.map((l, i) => (
                  <div key={i} className="uc-console-log">{l}</div>
                ))}
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
