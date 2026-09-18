"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSimTelemetry } from "@/lib/analytics";
import {
  ArrowClockwise,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Code,
  CursorClick,
  Database,
  DotsThreeVertical,
  LockSimple,
  PaperPlaneTilt,
  SpeakerHigh,
  Star,
  WifiHigh,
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
   plus a browser where only InstaSafe URLs resolve.

   THREE THINGS DECIDE HOW THIS LOOKS.

   1. THE SHELL IS DRAWN, NOT PHOTOGRAPHED. It went through a
      photographic composite (`/hero/laptop-open.png` with the desktop
      pinned into measured screen bounds) and came back: a vector
      desktop pasted onto a photograph reads as a pasted screenshot,
      not as a machine. The v3 shell is back — rounded bezel, camera
      dot, hinge, base, trackpad lip — ported to `.iz` tokens so the
      aluminium is light on paper and graphite in dark, and opened
      with a CSS `rotateX` on an in-view class instead of
      framer-motion.

   2. INSIDE THE SCREEN IS A DEPICTED WINDOWS MACHINE, so it is
      literal and theme-constant, exactly like the endpoint sim and
      the homepage mini-desktop: the same plum wallpaper with orange
      and violet blooms, real app artwork (Chrome is Chrome, the
      agent is our own mark), Windows-11 light windows with drawn
      window controls, and a taskbar. A screen is a lit object; a
      paper-coloured desktop inside a laptop is a diagram of a
      computer, not a computer.

   3. THE DECISION LOG beside the laptop is `.iz` surface and fully
      theme-aware. Every open, refusal and URL is written to it with
      a timestamp, because the claim on this page is that decisions
      keep happening — showing them accumulate is cheaper than
      saying so.
   ============================================================ */

type AppId = "instasafe" | "codebase" | "database" | "chrome";

const ART = {
  brand: "/brand/instasafe-mark-color.svg",
  chrome: "/apps/chrome-64.webp",
  explorer: "/apps/file-explorer-48.webp",
} as const;

/* `short` is the desktop label, `name` the window title: "Production
   DB" is the honest name but it truncates under an icon, and a
   truncated icon label is the one thing on this desktop a reader has
   to be able to read.

   `kind` decides the icon treatment, and it is the same rule the
   homepage mini-desktop settled on: real artwork sits straight on the
   wallpaper with NO tile (that is what a Windows desktop icon is), the
   brand mark gets a solid white app tile so it reads as itself, and
   only the two things we hold no artwork for keep a drawn glyph in a
   translucent Windows-style chip. */
type App = {
  id: AppId;
  name: string;
  short: string;
  sub: string;
  kind: "brand" | "app" | "tile";
  art?: string;
  Icon?: Icon;
  tone: "accent" | "no" | "ok" | "dim";
};

const APPS: App[] = [
  { id: "instasafe", name: "InstaSafe Agent", short: "InstaSafe", sub: "Zero Trust agent", kind: "brand", art: ART.brand, tone: "accent" },
  { id: "codebase", name: "Codebase", short: "Codebase", sub: "Source · Git", kind: "tile", Icon: Code, tone: "no" },
  { id: "database", name: "Production DB", short: "Prod DB", sub: "PostgreSQL", kind: "tile", Icon: Database, tone: "dim" },
  { id: "chrome", name: "Google Chrome", short: "Chrome", sub: "Web browser", kind: "app", art: ART.chrome, tone: "ok" },
];

/* shut -> lock -> signing -> desktop. The screen is dark through
   "shut", which is the whole time the lid is moving. */
type Phase = "shut" | "lock" | "signing" | "desktop";

type LogTone = "ok" | "no" | "dim";
type LogLine = { t: string; label: string; result: string; tone: LogTone };

/* The clock starts four minutes after the laptop was reported missing
   and advances 6–20s per action, so the rail reads as a session that
   kept being decided rather than a list of clicks. */
const CLOCK_START = 10 * 3600 + 2 * 60 + 14;
const fmt = (s: number) =>
  [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":");

/* ---------------- artwork ---------------- */

function Art({ src, cls }: { src: string; cls?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`ao-art${cls ? ` ${cls}` : ""}`} src={src} alt="" draggable={false} />
  );
}

/** the app's own face, at whatever size the caller's box gives it */
function AppFace({ app }: { app: App }) {
  if (app.art) return <Art src={app.art} />;
  const I = app.Icon;
  return I ? <I weight="regular" aria-hidden="true" /> : null;
}

/* ---------------- desktop icon ---------------- */

function DesktopIcon({
  app,
  selected,
  hint,
  onSelect,
  onOpen,
}: {
  app: App;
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
      data-kind={app.kind}
      data-tone={app.tone}
      aria-label={`${app.name}: ${app.sub}. Press Enter to open.`}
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
        <AppFace app={app} />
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
        <Art src={ART.brand} />
        <span>Agent already running. This machine is being watched.</span>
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
        The agent keeps the tunnel up; the Trust Engine checks identity, device and policy on every request. Nothing here needs doing: it is the one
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
        <em>{name}</em> is outside this user&apos;s access scope, so {scope} is never brokered. The laptop being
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
          <Art src={ART.brand} /> InstaSafe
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

/* The browser is Chrome, and it is drawn as Chrome — the flared tab
   with the real favicon, the pill omnibox, the three drawn Windows
   controls. Only the resolving rule is ours: an instasafe host loads,
   everything else never resolves. */
function BrowserBody({
  onDecide,
  onTitle,
}: {
  onDecide: (label: string, result: string, tone: LogTone) => void;
  onTitle: (t: string) => void;
}) {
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
    /* the tab is labelled with the PAGE, the way a real one is — a tab
       reading "Google Chrome" is the tell that gives a mock away */
    onTitle(granted ? "InstaSafe | Zero Trust access" : `${q} is blocked`);
    onDecide(q, granted ? "Resolved" : "Never resolved", granted ? "ok" : "no");
  };

  return (
    <div className="ao-browser">
      <div className="ao-bbar">
        <ArrowLeft weight="regular" aria-hidden="true" />
        <ArrowRight weight="regular" aria-hidden="true" />
        <ArrowClockwise weight="regular" aria-hidden="true" />
        <form
          className={`ao-addr${view === "granted" ? " is-ok" : ""}`}
          onSubmit={(e) => {
            e.preventDefault();
            go();
          }}
        >
          <LockSimple weight="fill" aria-hidden="true" />
          <label htmlFor="ao-url" className="ao-sr">
            Address bar: type a URL and press Enter
          </label>
          <input
            id="ao-url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Search Google or type a URL"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" aria-label="Go">
            <Star weight="regular" aria-hidden="true" />
          </button>
        </form>
        <DotsThreeVertical weight="bold" aria-hidden="true" />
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
            <Art src={ART.chrome} cls="ao-art--lg" />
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
              is not in this user&apos;s policy, so it never resolves. There is no page to load and no error page to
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
  title,
  onClose,
  onFocus,
  onDrag,
  children,
}: {
  win: Win;
  index: number;
  title?: string;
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

  const chrome = win.id === "chrome";

  return (
    <div
      className={`ao-win${chrome ? " ao-win--chrome" : ""}`}
      role="dialog"
      aria-label={app.name}
      /* windows open clear of the icon column and below the notification
         bar, then stagger — a window landing on top of the icons hides
         the one control the reader has been told to use */
      /* The stagger is handed to CSS as a step count rather than as
         finished coordinates, so the small-screen container query can
         move the whole stack below the two-up icon grid without having
         to fight an inline `left`/`top`. */
      style={
        {
          zIndex: win.z,
          "--i": index,
          transform: `translate(${win.dx}px, ${win.dy}px)`,
        } as React.CSSProperties
      }
      onPointerDown={onFocus}
    >
      <div className="ao-win-bar" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {/* one tab element for every window: transparent furniture in a
            normal Windows title bar, the flared white Chrome tab on the
            grey strip when the window is the browser */}
        <span className="ao-win-tab">
          <span className="ao-win-ic">
            <AppFace app={app} />
          </span>
          <span className="ao-win-t">{title ?? app.name}</span>
        </span>
        {/* minimise / maximise drawn as Windows glyphs, not three
            coloured Mac dots — the whole point is that this is a PC */}
        <span className="ao-win-wc" aria-hidden="true">
          <i className="min" />
          <i className="max" />
        </span>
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

/* ---------------- the Windows start glyph ---------------- */

function StartGlyph() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" className="ao-start-g">
      <rect x="0" y="0" width="5.2" height="5.2" rx="0.6" />
      <rect x="6.8" y="0" width="5.2" height="5.2" rx="0.6" />
      <rect x="0" y="6.8" width="5.2" height="5.2" rx="0.6" />
      <rect x="6.8" y="6.8" width="5.2" height="5.2" rx="0.6" />
    </svg>
  );
}

/* ===================== the demo ===================== */

export function AlwaysOnDemo() {
  const [selected, setSelected] = useState<AppId | null>(null);
  const [wins, setWins] = useState<Win[]>([]);
  const [log, setLog] = useState<LogLine[]>([]);
  const [touched, setTouched] = useState(false);
  const [live, setLive] = useState("");
  const [lidUp, setLidUp] = useState(false);
  const [phase, setPhase] = useState<Phase>("shut");
  const [tabTitle, setTabTitle] = useState("New Tab");
  const zTop = useRef(20);
  const clock = useRef(CLOCK_START);
  const logRef = useRef<HTMLDivElement>(null);
  const lapRef = useRef<HTMLDivElement>(null);

  /* MEASUREMENT. `complete` fires on the first line written to the access
     log — a resolved or refused app, which is the demo's whole argument
     made visible. Opening the lid is not enough; the lid opens itself.
     See lib/analytics.ts. */
  const { ref: simRef, complete: simComplete } = useSimTelemetry<HTMLDivElement>("always_on_laptop");

  /* THE MACHINE STARTS SHUT AND DARK, AND TAKES ITS TIME.

     The lid used to spring up in 950ms straight onto a live desktop,
     which skipped the only part of this page's argument that a picture
     can carry: the tunnel is already up BEFORE anyone signs in. So the
     sequence is now shut -> lock -> signing -> desktop, the lid takes
     1500ms on a hinge curve, and the screen is genuinely off until it
     is open.

     The lock screen is not a gate. It clears itself in about three and
     a half seconds, and a click anywhere on it skips straight to the
     desktop for a reader who wants the demo now.

     Reduced motion goes straight to the desktop; the sheet starts the
     lid open to match. */
  useEffect(() => {
    const el = lapRef.current;
    if (!el) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setLidUp(true);
      setPhase("desktop");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLidUp(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* the three beats after the lid starts moving */
  useEffect(() => {
    if (!lidUp) return;
    const t = [
      window.setTimeout(() => setPhase((p) => (p === "shut" ? "lock" : p)), 1500),
      window.setTimeout(() => setPhase((p) => (p === "lock" ? "signing" : p)), 2500),
      window.setTimeout(() => setPhase((p) => (p === "signing" ? "desktop" : p)), 3400),
    ];
    return () => t.forEach(window.clearTimeout);
  }, [lidUp]);

  const write = useCallback(
    (label: string, result: string, tone: LogTone) => {
      simComplete(tone === "ok" ? "access_resolved" : "access_refused");
      clock.current += 6 + Math.floor(Math.random() * 15);
      setLog((l) => [...l, { t: fmt(clock.current), label, result, tone }].slice(-9));
    },
    [simComplete],
  );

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
      chrome: ["Chrome", "Opened · policy applies", "dim"],
    };
    const [label, result, tone] = said[id];
    write(label, result, tone);
    setLive(`${label}: ${result}`);
  };

  const focus = (id: AppId) => setWins((w) => w.map((x) => (x.id === id ? { ...x, z: ++zTop.current } : x)));
  const close = (id: AppId) => setWins((w) => w.filter((x) => x.id !== id));
  const drag = (id: AppId, dx: number, dy: number) =>
    setWins((w) => w.map((x) => (x.id === id ? { ...x, dx, dy } : x)));

  return (
    <div className="ao-demo" ref={simRef}>
      <p className="ao-sr" aria-live="polite">
        {live}
      </p>

      {/* ---------------- the laptop ----------------
          Ported from the v3 shell: bezel with a camera dot, the screen
          inset, a hinge bar, a wider base and a trackpad lip, the whole
          assembly hinged from its bottom edge. Painted from `.iz`
          tokens, so it is brushed light metal on paper and graphite in
          dark. */}
      <div className="ao-lap" ref={lapRef}>
        <div className={`ao-lid${lidUp ? " is-up" : ""}`}>
          <div className="ao-bezel">
            <span className="ao-cam" aria-hidden="true" />
            <div className="ao-screen" onClick={(e) => e.target === e.currentTarget && setSelected(null)}>
              {/* ---------------- the lock screen ----------------
                  Opaque from the start, so what the lid reveals while it
                  is still moving is a screen that is OFF. Its contents
                  arrive when the lid is up, and the one line that matters
                  is the middle one: the tunnel came up at boot, off the
                  device certificate, with nobody signed in yet. */}
              <div
                className={`ao-lock is-${phase}`}
                onClick={() => setPhase("desktop")}
                aria-hidden="true"
              >
                <p className="ao-lock-clock">
                  09:02
                  <span>Monday, 27 August</span>
                </p>
                <div className="ao-lock-who">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/people/alen-joseph-256.webp" alt="" width={54} height={54} />
                  <b>Alen Joseph</b>
                  <em>alen.joseph@veno.co.in</em>
                </div>
                <p className="ao-lock-state">
                  {phase === "shut" || phase === "lock" ? (
                    <>
                      <i className="ao-lock-dot" />
                      Tunnel up · established at boot, before sign-in
                    </>
                  ) : (
                    <>
                      <i className="ao-lock-spin" />
                      Signing in…
                    </>
                  )}
                </p>
              </div>
              {/* wallpaper — the same plum field with an orange bloom
                  low-left that the mini-desktop and the endpoint sim
                  use, so all three read as one machine */}
              <div className="ao-wall" aria-hidden="true">
                <span className="ao-bloom b1" />
                <span className="ao-bloom b2" />
                <span className="ao-bloom b3" />
                <span className="ao-arc" />
              </div>

              {/* the managed-device banner. It used to be a full-width
                  console strip across the top; it is now the notification
                  an MDM'd Windows machine actually shows. */}
              <div className="ao-notif">
                <span className="ao-notif-ic">
                  <Art src={ART.brand} />
                </span>
                <span className="ao-notif-tx">
                  <b>Protected by InstaSafe</b>
                  <em>WORKSTATION-07 · reported stolen 10:02</em>
                </span>
                <i className="ao-notif-dot" aria-hidden="true" />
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
                  <Art src={ART.brand} />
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
                  title={w.id === "chrome" ? tabTitle : undefined}
                  onClose={() => close(w.id)}
                  onFocus={() => focus(w.id)}
                  onDrag={(dx, dy) => drag(w.id, dx, dy)}
                >
                  {w.id === "instasafe" && <AgentBody />}
                  {w.id === "codebase" && <DeniedBody name="Codebase" scope="the source repository" />}
                  {w.id === "database" && <DeniedBody name="Production DB" scope="the database" />}
                  {w.id === "chrome" && <BrowserBody onDecide={write} onTitle={setTabTitle} />}
                </WindowFrame>
              ))}

              {/* the taskbar. Inert furniture — but a Windows desktop
                  without one is the giveaway that this is a diagram. */}
              <div className="ao-task" aria-hidden="true">
                <span className="ao-task-mid">
                  <i className="ao-task-b ao-task-b--start">
                    <StartGlyph />
                  </i>
                  {/* the underline goes under the AGENT, not under Chrome:
                      it is the one thing on this machine that is running
                      whether or not anybody opened it */}
                  <i className="ao-task-b ao-task-b--brand is-run">
                    <Art src={ART.brand} />
                  </i>
                  <i className="ao-task-b">
                    <Art src={ART.explorer} />
                  </i>
                  <i className="ao-task-b">
                    <Art src={ART.chrome} />
                  </i>
                </span>
                <span className="ao-task-tray">
                  <WifiHigh weight="regular" />
                  <SpeakerHigh weight="regular" />
                </span>
                <span className="ao-task-clock">
                  <b>10:06</b>
                  <span>14-08-2026</span>
                </span>
              </div>
            </div>
          </div>

          {/* hinge, base and trackpad lip — the v3 silhouette */}
          <div className="ao-hinge" aria-hidden="true" />
          <div className="ao-base" aria-hidden="true" />
          <div className="ao-lip" aria-hidden="true" />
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
