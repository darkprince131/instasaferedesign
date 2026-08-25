"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowClockwise,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Code,
  CursorClick,
  Database,
  GlobeSimple,
  LockSimple,
  MagnifyingGlass,
  PaperPlaneTilt,
  ShieldCheck,
  X,
  type Icon,
} from "@phosphor-icons/react";

/* ============================================================
   AlwaysOnDemo — the signature interactive (fold 2, per the
   interaction-placement rule).

   Rebuilt from components/v3/always-on/StolenLaptopDemo.tsx. The
   STATE MACHINE is carried over unchanged, because it is the good
   part: four desktop apps, double-click to open, windows that stack
   and close, one informational window (the agent) and two refusals,
   plus a browser where only InstaSafe URLs resolve. What did not
   carry over is every line of its skin — framer-motion, Tailwind
   utilities, the drawn plastic bezel and the blue `--accent-blue`
   palette are all gone.

   TWO DELIBERATE DEPARTURES FROM THE ORIGINAL:

   1. THE SHELL IS THE PHOTOGRAPH, not a drawn rectangle. Same asset
      and same measured screen bounds as the posture hero
      (`/hero/laptop-open.png`, panel at 11.08% / 12.28%, 77.83% ×
      48.72%). A page arguing about a real stolen laptop should not
      open with a cartoon of one.

   2. THE SCREEN DOES NOT FOLLOW THE PAGE THEME. Everything inside
      `.ao-screen` paints from screen-local `--s-*` tokens that are
      always dark, exactly like `.pos-term` on the posture page. It
      is a picture of a machine, not a panel of the site — a white
      desktop inside a photographed dark laptop reads as a bug. The
      accent still comes from `--accent-d`, so the data-system
      switcher still reaches it. Everything AROUND the laptop is
      fully theme-aware.

   3. THE DECISION LOG is new. Every open, refusal and URL is written
      to a rail beside the laptop with a timestamp, because the claim
      on this page is that decisions keep happening — showing them
      accumulate is cheaper than saying so.
   ============================================================ */

type AppId = "instasafe" | "codebase" | "database" | "chrome";

/* `short` is the desktop label, `name` the window title: "Production
   DB" is the honest name but it truncates in a 13cqw icon, and a
   truncated icon label is the one thing on this desktop a reader has
   to be able to read. */
const APPS: { id: AppId; name: string; short: string; sub: string; Icon: Icon; tone: "accent" | "no" | "ok" | "dim" }[] = [
  { id: "instasafe", name: "InstaSafe", short: "InstaSafe", sub: "Zero Trust agent", Icon: ShieldCheck, tone: "accent" },
  { id: "codebase", name: "Codebase", short: "Codebase", sub: "Source · Git", Icon: Code, tone: "no" },
  { id: "database", name: "Production DB", short: "Prod DB", sub: "PostgreSQL", Icon: Database, tone: "dim" },
  { id: "chrome", name: "Browser", short: "Browser", sub: "Web", Icon: GlobeSimple, tone: "ok" },
];

type LogTone = "ok" | "no" | "dim";
type LogLine = { t: string; label: string; result: string; tone: LogTone };

/* The clock starts four minutes after the laptop was reported missing
   and advances 6–20s per action, so the rail reads as a session that
   kept being decided rather than a list of clicks. */
const CLOCK_START = 10 * 3600 + 2 * 60 + 14;
const fmt = (s: number) =>
  [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":");

/* ---------------- desktop icon ---------------- */

function DesktopIcon({
  app,
  selected,
  hint,
  onSelect,
  onOpen,
}: {
  app: (typeof APPS)[number];
  selected: boolean;
  hint: boolean;
  onSelect: () => void;
  onOpen: () => void;
}) {
  const last = useRef(0);
  return (
    <button
      type="button"
      className={`ao-icon${selected ? " is-sel" : ""}${hint ? " is-hint" : ""}`}
      data-tone={app.tone}
      aria-label={`${app.name} — ${app.sub}. Press Enter to open.`}
      onClick={() => {
        const n = Date.now();
        if (n - last.current < 420) onOpen();
        else onSelect();
        last.current = n;
      }}
      onDoubleClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      <span className="ao-icon-t">
        <app.Icon weight="regular" aria-hidden="true" />
      </span>
      <span className="ao-icon-n">{app.short}</span>
    </button>
  );
}

/* ---------------- window bodies ---------------- */

const AGENT_ROWS = [
  "Connected to the InstaSafe gateway",
  "Device posture re-checked · just now",
  "Continuous verification active",
  "Policy enforced on every request",
];

function AgentBody() {
  return (
    <div className="ao-body">
      <div className="ao-note">
        <ShieldCheck weight="fill" aria-hidden="true" />
        <span>Agent already running — this machine is being watched.</span>
      </div>
      <ul className="ao-rows">
        {AGENT_ROWS.map((r) => (
          <li key={r}>
            <CheckCircle weight="fill" aria-hidden="true" />
            {r}
          </li>
        ))}
      </ul>
      <p className="ao-fine">
        The agent re-checks identity, device and policy on every request. Nothing here needs doing — it is the one
        window on this desktop that opens.
      </p>
    </div>
  );
}

function RequestChip({ small }: { small?: boolean }) {
  const [sent, setSent] = useState(false);
  return sent ? (
    <span className={`ao-sent${small ? " sm" : ""}`}>
      <CheckCircle weight="fill" aria-hidden="true" /> Request sent to your administrator
    </span>
  ) : (
    <button type="button" className={`ao-ask${small ? " sm" : ""}`} onClick={() => setSent(true)}>
      <PaperPlaneTilt weight="fill" aria-hidden="true" /> Request access
    </button>
  );
}

function DeniedBody({ name, scope }: { name: string; scope: string }) {
  return (
    <div className="ao-body ao-body--deny">
      <span className="ao-deny-mark">
        <LockSimple weight="fill" aria-hidden="true" />
      </span>
      <b className="ao-deny-h">Access denied</b>
      <p className="ao-deny-p">
        <em>{name}</em> is outside this user&apos;s access scope, so {scope} is never brokered — the laptop being
        unlocked and signed in changes nothing about that.
      </p>
      <RequestChip />
    </div>
  );
}

const SUGGESTIONS = ["instasafe.com", "blog.instasafe.com", "internal-wiki.acme.co"];

function SiteSnapshot() {
  return (
    <div className="ao-site">
      <div className="ao-site-bar">
        <span className="ao-site-mark">
          <ShieldCheck weight="fill" aria-hidden="true" /> InstaSafe
        </span>
        <span className="ao-site-cta">Book a demo</span>
      </div>
      <div className="ao-site-hero">
        <b>Zero Trust access, in one console.</b>
        <p>Replace the VPN, verify every request, and keep what is beyond a user&apos;s rights out of reach.</p>
      </div>
      <div className="ao-site-tiles">
        {["ZTNA", "MFA + SSO", "Always-on"].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function BrowserBody({ onDecide }: { onDecide: (label: string, result: string, tone: LogTone) => void }) {
  const [url, setUrl] = useState("");
  const [view, setView] = useState<"new" | "granted" | "denied">("new");
  const [shown, setShown] = useState("");

  const go = (raw?: string) => {
    const q = (raw ?? url).trim();
    if (!q) return;
    setUrl(q);
    setShown(q);
    const granted = q.toLowerCase().includes("instasafe");
    setView(granted ? "granted" : "denied");
    onDecide(q, granted ? "Resolved" : "Never resolved", granted ? "ok" : "no");
  };

  return (
    <div className="ao-browser">
      <div className="ao-bbar">
        <ArrowLeft weight="bold" aria-hidden="true" />
        <ArrowRight weight="bold" aria-hidden="true" />
        <ArrowClockwise weight="bold" aria-hidden="true" />
        <form
          className={`ao-addr${view === "granted" ? " is-ok" : ""}`}
          onSubmit={(e) => {
            e.preventDefault();
            go();
          }}
        >
          <LockSimple weight="fill" aria-hidden="true" />
          <label htmlFor="ao-url" className="ao-sr">
            Address bar — type a URL and press Enter
          </label>
          <input
            id="ao-url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Type a URL"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" aria-label="Go">
            <MagnifyingGlass weight="bold" aria-hidden="true" />
          </button>
        </form>
      </div>

      {view !== "new" && (
        <div className={`ao-strip ${view}`} key={view + shown}>
          {view === "granted" ? <CheckCircle weight="fill" /> : <LockSimple weight="fill" />}
          {view === "granted" ? "Granted · verified on this request" : "Denied · not in this user's policy"}
        </div>
      )}

      <div className="ao-view">
        {view === "new" && (
          <div className="ao-view-empty">
            <GlobeSimple weight="regular" aria-hidden="true" />
            <p>Only what the policy allows resolves. Try one.</p>
            <span className="ao-sugs">
              {SUGGESTIONS.map((s) => (
                <button key={s} type="button" onClick={() => go(s)}>
                  {s}
                </button>
              ))}
            </span>
          </div>
        )}
        {view === "granted" && <SiteSnapshot />}
        {view === "denied" && (
          <div className="ao-view-deny">
            <span className="ao-deny-mark sm">
              <LockSimple weight="fill" aria-hidden="true" />
            </span>
            <b>Access denied</b>
            <code>{shown}</code>
            <p>
              is not in this user&apos;s policy, so it never resolves — there is no page to load and no error page to
              read around.
            </p>
            <RequestChip small />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- the window frame ---------------- */

type Win = { id: AppId; z: number; dx: number; dy: number };

function WindowFrame({
  win,
  index,
  onClose,
  onFocus,
  onDrag,
  children,
}: {
  win: Win;
  index: number;
  onClose: () => void;
  onFocus: () => void;
  onDrag: (dx: number, dy: number) => void;
  children: React.ReactNode;
}) {
  const app = APPS.find((a) => a.id === win.id)!;
  const start = useRef<{ x: number; y: number; dx: number; dy: number } | null>(null);

  /* Pointer drag rather than a motion library: the whole point of this
     rebuild was to leave framer-motion behind, and a title-bar handle
     is twenty lines of pointer events. */
  const down = (e: React.PointerEvent) => {
    onFocus();
    start.current = { x: e.clientX, y: e.clientY, dx: win.dx, dy: win.dy };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s) return;
    onDrag(s.dx + (e.clientX - s.x), s.dy + (e.clientY - s.y));
  };
  const up = () => {
    start.current = null;
  };

  return (
    <div
      className={`ao-win${win.id === "chrome" ? " ao-win--wide" : ""}`}
      role="dialog"
      aria-label={app.name}
      /* windows open clear of the icon column and below the menu bar,
         then stagger — a window landing on top of the icons hides the
         one control the reader has been told to use */
      style={{
        zIndex: win.z,
        left: `${19 + index * 4}%`,
        top: `${10 + index * 3.5}%`,
        /* the cap is derived from the top, not fixed: a fixed 84% plus a
           staggered top is how the third window's footer ended up below
           the screen edge */
        maxHeight: `${92 - (10 + index * 3.5)}%`,
        transform: `translate(${win.dx}px, ${win.dy}px)`,
      }}
      onPointerDown={onFocus}
    >
      <div className="ao-win-bar" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <app.Icon weight="fill" aria-hidden="true" data-tone={app.tone} />
        <span className="ao-win-t">{app.name}</span>
        <button
          type="button"
          className="ao-win-x"
          aria-label={`Close ${app.name}`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onClose}
        >
          <X weight="bold" aria-hidden="true" />
        </button>
      </div>
      <div className="ao-win-b">{children}</div>
    </div>
  );
}

/* ===================== the demo ===================== */

export function AlwaysOnDemo() {
  const [selected, setSelected] = useState<AppId | null>(null);
  const [wins, setWins] = useState<Win[]>([]);
  const [log, setLog] = useState<LogLine[]>([]);
  const [touched, setTouched] = useState(false);
  const [live, setLive] = useState("");
  const zTop = useRef(20);
  const clock = useRef(CLOCK_START);
  const logRef = useRef<HTMLDivElement>(null);

  const write = useCallback((label: string, result: string, tone: LogTone) => {
    clock.current += 6 + Math.floor(Math.random() * 15);
    setLog((l) => [...l, { t: fmt(clock.current), label, result, tone }].slice(-9));
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log]);

  const open = (id: AppId) => {
    setTouched(true);
    setSelected(id);
    setWins((w) => {
      const z = ++zTop.current;
      if (w.some((x) => x.id === id)) return w.map((x) => (x.id === id ? { ...x, z } : x));
      return [...w, { id, z, dx: 0, dy: 0 }];
    });
    const said: Record<AppId, [string, string, LogTone]> = {
      instasafe: ["InstaSafe agent", "Already running", "dim"],
      codebase: ["Codebase", "Denied · out of scope", "no"],
      database: ["Production DB", "Denied · out of scope", "no"],
      chrome: ["Browser", "Opened · policy applies", "dim"],
    };
    const [label, result, tone] = said[id];
    write(label, result, tone);
    setLive(`${label} — ${result}`);
  };

  const focus = (id: AppId) => setWins((w) => w.map((x) => (x.id === id ? { ...x, z: ++zTop.current } : x)));
  const close = (id: AppId) => setWins((w) => w.filter((x) => x.id !== id));
  const drag = (id: AppId, dx: number, dy: number) =>
    setWins((w) => w.map((x) => (x.id === id ? { ...x, dx, dy } : x)));

  return (
    <div className="ao-demo">
      <p className="ao-sr" aria-live="polite">
        {live}
      </p>

      <div className="ao-lap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="ao-lap-img"
          src="/hero/laptop-open.png"
          alt=""
          width={1254}
          height={1254}
          loading="lazy"
          decoding="async"
        />
        <div className="ao-screen" onClick={(e) => e.target === e.currentTarget && setSelected(null)}>
          <div className="ao-menubar">
            <ShieldCheck weight="fill" aria-hidden="true" />
            <b>Protected by InstaSafe</b>
            <span>device WORKSTATION-07</span>
            <em>reported stolen 10:02</em>
          </div>

          <div className="ao-icons">
            {APPS.map((a) => (
              <DesktopIcon
                key={a.id}
                app={a}
                selected={selected === a.id}
                hint={!touched && a.id === "codebase"}
                onSelect={() => setSelected(a.id)}
                onOpen={() => open(a.id)}
              />
            ))}
          </div>

          {/* The agent's own desktop widget. It is not interactive — it
              exists because an empty wallpaper is the one thing this
              scene cannot afford: the claim is that decisions are being
              taken constantly, so the desktop has to look like a machine
              where that is happening. */}
          <aside className="ao-widget">
            <span className="ao-widget-h">
              <ShieldCheck weight="fill" aria-hidden="true" />
              InstaSafe agent
              <i />
            </span>
            <span className="ao-widget-row">
              <b>Requests</b>
              <em>1,284</em>
            </span>
            <span className="ao-widget-row">
              <b>Granted</b>
              <em className="ok">1,282</em>
            </span>
            <span className="ao-widget-row">
              <b>Refused</b>
              <em className="no">2</em>
            </span>
            <span className="ao-widget-f">Last check 10:02:14</span>
          </aside>

          {!touched && (
            <>
              <span className="ao-callout">
                <CursorClick weight="fill" aria-hidden="true" />
                {/* the instruction has to match the input device — "double
                    click" on a phone is an instruction nobody can follow */}
                <b className="ao-fine-only">Double-click an app</b>
                <b className="ao-touch-only">Tap an app twice</b>
              </span>
              <span className="ao-hint">See what a stolen laptop still cannot reach</span>
            </>
          )}

          {wins.map((w, i) => (
            <WindowFrame
              key={w.id}
              win={w}
              index={i}
              onClose={() => close(w.id)}
              onFocus={() => focus(w.id)}
              onDrag={(dx, dy) => drag(w.id, dx, dy)}
            >
              {w.id === "instasafe" && <AgentBody />}
              {w.id === "codebase" && <DeniedBody name="Codebase" scope="the source repository" />}
              {w.id === "database" && <DeniedBody name="Production DB" scope="the database" />}
              {w.id === "chrome" && <BrowserBody onDecide={write} />}
            </WindowFrame>
          ))}
        </div>
      </div>

      <aside className="ao-rail">
        <div className="ao-rail-h">
          <span className="ao-mono ao-dim">Decision log</span>
          <span className="ao-rail-live">
            <i />
            live
          </span>
        </div>
        <div className="ao-rail-b" ref={logRef}>
          {log.length === 0 ? (
            <p className="ao-rail-empty">
              Nothing has been asked for yet. Open an app on the desktop and the verdict lands here with the time it
              was taken.
            </p>
          ) : (
            log.map((l, i) => (
              <div className={`ao-rail-row ${l.tone}`} key={`${l.t}-${i}`}>
                <span className="ao-rail-t">{l.t}</span>
                <span className="ao-rail-l">{l.label}</span>
                <span className="ao-rail-r">{l.result}</span>
              </div>
            ))
          )}
        </div>
        <p className="ao-rail-f">
          The machine is unlocked and signed in. Every line above was still decided from scratch, on this request.
        </p>
      </aside>
    </div>
  );
}
