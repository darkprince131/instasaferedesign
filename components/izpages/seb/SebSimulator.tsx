"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useSimTelemetry } from "@/lib/analytics";
import "./seb.css";

/* ============================================================
   SebSimulator — the secure enterprise browser, as a window you can
   actually type into.

   A real scenario, not a diagram: the window opens on the search
   engine's home page. Type, and the omnibox drops down — the query
   itself on top, then history and suggestions. Submit a search and the
   next screen is a results page whose FIRST card is the query read
   back, so the person can see their words crossed the governed session
   unchanged. Submit a domain instead and the window navigates — to a
   screenshot of instasafe.com when it is ours (a capture, not a
   rebuild: see InstaSafeSite), and to the policy interstitial when it
   is not (URL filtering is the first control, and a blocked page is
   what it looks like). Everything the governed browser refuses — copy,
   download, print, screenshot — is a control under the window and a
   real key (Ctrl/⌘+C inside the page) and answers with the same
   refusal.

   IT SITS DIRECTLY UNDER THE HERO (2026-09-06). The page's hero is
   centred (`hero.align: "center"`) and this is the first section below
   it, with one line of instruction instead of a second headline.

   THEME. The search engine's home and results pages follow the site
   theme (paper → its light look, dark → its dark look) through tokens
   scoped in seb.css; those screens are drawn, not captured. The
   instasafe.com screen is the exception — two real captures, one per
   theme, swapped in CSS.

   NO NETWORK. Nothing here fetches anything. The results are three
   pages of this site; the suggestions are a static list filtered by
   prefix. That is what keeps it honest and instant.

   Fold-2 interactive, static fallback: the window renders its first
   screen without JavaScript, and reduced motion drops the transitions.
   ============================================================ */

type Screen = "home" | "results" | "site" | "blocked";
type Control = "copy" | "download" | "print" | "screenshot";

/* The drop-down is Chrome's, not a search API: recent-history rows with
   a clock, plain suggestions with a magnifier, and whatever the person
   has actually typed pinned at the top as the search itself. `kind`
   picks the glyph; that is the whole difference. */
type Suggestion = { text: string; kind: "history" | "search" };

const SUGGEST: Suggestion[] = [
  { text: "instasafe zero trust", kind: "history" },
  { text: "instasafe ztna", kind: "history" },
  { text: "instasafe secure enterprise browser", kind: "search" },
  { text: "instasafe.com", kind: "history" },
  { text: "zero trust network access", kind: "search" },
  { text: "vpn alternative for enterprise", kind: "search" },
  { text: "secure browser for byod", kind: "search" },
  { text: "clientless remote access", kind: "history" },
  { text: "how to give contractors access without a vpn", kind: "search" },
  { text: "dlp on an unmanaged laptop", kind: "search" },
];

const RESULTS = [
  {
    href: "instasafe.com",
    crumb: "instasafe.com",
    title: "InstaSafe | Secure access without slowing work",
    snip: "Zero Trust Network Access that checks who is asking, what device they are on and what the rules allow. Every request, every time.",
  },
  {
    href: "instasafe.com/secure-enterprise-browser/",
    crumb: "instasafe.com › secure-enterprise-browser",
    title: "Secure Enterprise Browser | The browser that doesn't leak",
    snip: "A hardened Chromium browser with the controls at the tab: clipboard, download, print, watermark and URL filtering, with MFA built in.",
  },
  {
    href: "instasafe.com/zero-trust-network-access/",
    crumb: "instasafe.com › zero-trust-network-access",
    title: "Zero Trust Network Access (ZTNA) | InstaSafe",
    snip: "Users reach the one application they asked for, never the network behind it. Nothing listens on the public internet.",
  },
];

const CONTROL_LABEL: Record<Control, string> = {
  copy: "Clipboard",
  download: "Download",
  print: "Print",
  screenshot: "Screenshot",
};

/* THE FOUR CONTROLS ARE SWITCHES, ON BY DEFAULT — that is the policy a
   finance session would actually carry. Switching one off is the whole
   demonstration: the same gesture that was refused a second ago now
   goes through, so the reader learns the control is a decision and not
   a broken browser. With `download` off the file really lands in their
   downloads folder; with `copy` off the selection really reaches their
   clipboard. Nothing here pretends. */
const CONTROL_NOTE: Record<Control, string> = {
  copy: "The selection stays in the tab. Nothing reaches the clipboard.",
  download: "The file is refused at the tab, before it touches the disk.",
  print: "No print dialog, no PDF, no paper copy of the record.",
  screenshot: "The capture returns a blank frame, and the attempt is logged.",
};

/* The new-tab shortcut row. Real marks, not coloured squares: a person
   recognises this strip before they read a word of the page, and that
   recognition is what makes the window read as their browser rather
   than as an illustration of one. Files in public/seb/apps — five are
   the vendor's SVGs; Sheets came as a raster wrapped in an SVG, so it
   is trimmed to a 128px PNG. Each is drawn as an image element rather
   than inlined, which scopes their gradient ids to their own document
   — six inline SVGs sharing ids like "a" and "b" would cross-paint. */
const SHORTCUTS: { label: string; src: string }[] = [
  { label: "Mail", src: "/seb/apps/gmail.svg" },
  { label: "Drive", src: "/seb/apps/drive.svg" },
  { label: "Calendar", src: "/seb/apps/calendar.svg" },
  { label: "Sheets", src: "/seb/apps/sheets.png" },
  { label: "Meet", src: "/seb/apps/meet.svg" },
  { label: "Docs", src: "/seb/apps/docs.svg" },
];

/* A real file, so "download" is a real download. Fictional pricing —
   the kind of thing a governed session exists to keep inside it. */
const FILE = { name: "acme-pricing-q4.csv", href: "/seb/acme-pricing-q4.csv", size: "738 B" };

const isDomain = (q: string) => /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(q.trim());
const isOurs = (q: string) => /(^|\/\/|\.)instasafe\.com(\/|$)/i.test(q.trim());
const host = (q: string) =>
  q
    .trim()
    .replace(/^https?:\/\//i, "")
    .split("/")[0]
    .toLowerCase();

export function SebSimulator() {
  const [screen, setScreen] = useState<Screen>("home");
  const [q, setQ] = useState("");
  const [typed, setTyped] = useState("");
  const [url, setUrl] = useState("");
  const [focus, setFocus] = useState(false);
  const [note, setNote] = useState<{ label: string; body: string; allowed: boolean } | null>(null);
  const [policy, setPolicy] = useState<Record<Control, boolean>>({
    copy: true,
    download: true,
    print: true,
    screenshot: true,
  });
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const [shelf, setShelf] = useState<{ name: string; blocked: boolean; at: number } | null>(null);
  const [key, setKey] = useState(0);
  const toastTimer = useRef<number | null>(null);
  const winRef = useRef<HTMLDivElement>(null);

  /* MEASUREMENT. `start` comes free from the ref on the root below.
     `complete` is called the first time the browser REFUSES something —
     that refusal is the whole point of this simulator, and a visitor who
     has seen it has understood the product. See lib/analytics.ts. */
  const sim = useSimTelemetry<HTMLDivElement>("secure_enterprise_browser");

  /* What is typed is always the first row, the way the omnibox pins the
     query above its guesses — and it is the row that carries the
     "- Google Search" tail. The rest are prefix-then-substring matches,
     so typing "insta" surfaces the instasafe rows before the ones that
     merely contain the word. */
  const suggestions = useMemo<Suggestion[]>(() => {
    const t = typed.trim().toLowerCase();
    if (!t) return [];
    const rest = SUGGEST.filter((s) => s.text.includes(t) && s.text !== t).sort(
      (a, b) => Number(b.text.startsWith(t)) - Number(a.text.startsWith(t)),
    );
    return [{ text: typed.trim(), kind: "search" as const }, ...rest].slice(0, 7);
  }, [typed]);

  const say = (label: string, body: string, allowed: boolean) => {
    if (!allowed) sim.complete("policy_block");
    setNote({ label, body, allowed });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setNote(null), 3200);
  };
  useEffect(() => () => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
  }, []);

  /* One path for every gesture — the control buttons, the context menu,
     the keyboard, the drag. It reads the switch, does the real thing or
     refuses it, and says which. */
  const attempt = (c: Control, gesture?: string) => {
    setMenu(null);
    const governed = policy[c];
    const what = gesture ?? CONTROL_LABEL[c];

    if (c === "download") {
      setShelf({ name: FILE.name, blocked: governed, at: Date.now() });
      if (!governed) {
        const a = document.createElement("a");
        a.href = FILE.href;
        a.download = FILE.name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        say(what, `${FILE.name} is in your downloads folder. The switch is off, so the tab let it go.`, true);
        return;
      }
    }

    if (c === "copy" && !governed) {
      const sel = typeof window !== "undefined" ? (window.getSelection()?.toString() ?? "") : "";
      if (sel) void navigator.clipboard?.writeText(sel).catch(() => {});
      say(
        what,
        sel
          ? `${sel.length} characters are on your clipboard. Paste them anywhere.`
          : "The clipboard is open. Select some text in the window and copy it.",
        true,
      );
      return;
    }

    if (governed) say(what, CONTROL_NOTE[c], false);
    else say(what, "The switch is off, so the browser behaves like any other. Switch it back on and try again.", true);
  };

  /* Close the context menu on anything that is not the menu itself. */
  useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(null);
    const esc = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setMenu(null);
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", esc);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", esc);
      window.removeEventListener("scroll", close);
    };
  }, [menu]);

  const go = (input: string) => {
    const v = input.trim();
    if (!v) return;
    setKey((k) => k + 1);
    if (isDomain(v)) {
      setUrl(host(v) + (v.includes("/") && !/\/$/.test(v) ? "/" + v.split("/").slice(1).join("/") : "/"));
      setScreen(isOurs(v) ? "site" : "blocked");
    } else {
      setQ(v);
      setUrl("google.com/search?q=" + encodeURIComponent(v));
      setScreen("results");
    }
    setFocus(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    go(typed);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const mod = e.ctrlKey || e.metaKey;
    if (!mod) return;
    const k = e.key.toLowerCase();
    if (k === "c") {
      /* When the switch is off the native copy is allowed to run, which
         is what puts the text on the real clipboard; `attempt` only
         narrates it. When it is on, the event is stopped here. */
      if (policy.copy) e.preventDefault();
      attempt("copy", "Ctrl/⌘ + C");
    }
    if (k === "p") {
      /* Never opens the real print dialog: this is a page inside a page,
         and printing the marketing site is not the demonstration. */
      e.preventDefault();
      attempt("print", "Ctrl/⌘ + P");
    }
    if (k === "s") {
      e.preventDefault();
      attempt("download", "Ctrl/⌘ + S");
    }
  };
  const home = () => {
    setScreen("home");
    setTyped("");
    setUrl("");
    setKey((k) => k + 1);
  };

  const address = screen === "home" ? "" : url;
  const offCount = (Object.keys(policy) as Control[]).filter((c) => !policy[c]).length;

  return (
    <div className="seb" ref={sim.ref}>
      {/* NO SECOND HEADLINE. The console opens directly under the hero,
          and a full section heading between the two put the window below
          the fold and made the page argue with itself. The heading stays
          for the document outline; what the reader sees is one line of
          instruction. */}
      <div className="seb-head">
        <h2 className="seb-sr">Try the secure enterprise browser</h2>
        <p className="seb-lead">
          <span className="seb-ey">Try it</span>
          Search, or type a domain. Then copy, download, print or capture: the window answers the way the governed
          browser does, and every refusal is a policy, not a bug.
        </p>
      </div>

      <div
        ref={winRef}
        className="seb-win"
        data-screen={screen}
        onKeyDown={onKey}
        onCopy={(e) => {
          if (policy.copy) {
            e.preventDefault();
            attempt("copy");
          }
        }}
        onDragStart={(e) => {
          /* Dragging a selection out of the window is an exfiltration
             path like any other, so it answers to the same switch. */
          if (policy.copy) {
            e.preventDefault();
            attempt("copy", "Drag out");
          }
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          const r = winRef.current?.getBoundingClientRect();
          setMenu({ x: e.clientX - (r?.left ?? 0), y: e.clientY - (r?.top ?? 0) });
        }}
        tabIndex={-1}
        aria-label="Secure enterprise browser simulator"
      >
        {/* ---------- chrome ---------- */}
        <div className="seb-tabs">
          <span className="seb-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="seb-tab is-on">
            <ShieldGlyph />
            {screen === "home" ? "New tab" : screen === "results" ? `${q} - Search` : screen === "site" ? "InstaSafe" : "Blocked"}
          </span>
          <span className="seb-tab-plus" aria-hidden="true">
            +
          </span>
          <span className="seb-profile">
            <ShieldGlyph />
            InstaSafe Secure Browser
          </span>
        </div>
        <form className="seb-bar" onSubmit={onSubmit}>
          <button type="button" className="seb-nav" onClick={home} aria-label="Home">
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M2 8l6-5 6 5M4 7v6h8V7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="seb-lock" aria-hidden="true">
            <svg viewBox="0 0 12 12" width="11" height="11">
              <rect x="2" y="5" width="8" height="6" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M4 5V3.5a2 2 0 0 1 4 0V5" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
          <input
            className="seb-url"
            value={focus || screen === "home" ? typed : address}
            onChange={(e) => setTyped(e.target.value)}
            onFocus={() => {
              setFocus(true);
              if (screen !== "home") setTyped(address);
            }}
            onBlur={() => setTimeout(() => setFocus(false), 120)}
            placeholder="Search or type a URL"
            spellCheck={false}
            autoComplete="off"
            aria-label="Address bar"
          />
          {/* The toolbar chip tracks the switches, the way a real one
              tracks the profile's policy: green while the session is
              fully governed, amber the moment an exception is on. */}
          <span className="seb-policy" title="Policy applied to this session" data-off={offCount ? "" : undefined}>
            <i /> policy · {offCount === 0 ? "finance" : `${offCount} exception${offCount > 1 ? "s" : ""}`}
          </span>
        </form>

        {/* ---------- page ---------- */}
        <div className="seb-page" key={key}>
          {screen === "home" && (
            <GoogleHome typed={typed} setTyped={setTyped} suggestions={suggestions} onPick={go} focus={focus} setFocus={setFocus} />
          )}
          {screen === "results" && <GoogleResults q={q} onOpen={(h) => go(h)} />}
          {screen === "site" && <InstaSafeSite />}
          {screen === "blocked" && <Blocked url={url} onBack={home} />}

          {screen !== "home" && screen !== "blocked" && (
            <div className="seb-wm" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i}>sophia.s@acme.com · sess-0042 · 14:02 IST</span>
              ))}
            </div>
          )}
        </div>

        {/* ---------- the right-click menu ----------
            Chromium's own menu, with the governed items marked. It is
            the moment the policy stops being an abstraction: the item
            is there, the shortcut is printed beside it, and the shield
            says who decided. */}
        {menu && (
          <div
            className="seb-menu"
            style={{ left: `${menu.x}px`, top: `${menu.y}px` }}
            role="menu"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button type="button" role="menuitem" onClick={() => { setMenu(null); home(); }}>
              <span>Back</span>
              <i>Alt+←</i>
            </button>
            <button type="button" role="menuitem" onClick={() => { setMenu(null); setKey((k) => k + 1); }}>
              <span>Reload</span>
              <i>Ctrl+R</i>
            </button>
            <hr />
            {([
              ["Copy", "copy", "Ctrl+C"],
              ["Save page as…", "download", "Ctrl+S"],
              ["Print…", "print", "Ctrl+P"],
              ["Capture screenshot", "screenshot", ""],
            ] as [string, Control, string][]).map(([label, c, hint]) => (
              <button
                key={label}
                type="button"
                role="menuitem"
                data-governed={policy[c] ? "" : undefined}
                onClick={() => attempt(c, label.replace("…", ""))}
              >
                <span>{label}</span>
                {policy[c] ? <ShieldGlyph /> : null}
                <i>{hint}</i>
              </button>
            ))}
            <hr />
            <button
              type="button"
              role="menuitem"
              data-governed=""
              onClick={() =>
                say("Inspect", "Developer tools are compiled out of the hardened build. There is no console to open.", false)
              }
            >
              <span>Inspect</span>
              <ShieldGlyph />
              <i>Ctrl+Shift+I</i>
            </button>
          </div>
        )}

        {/* ---------- the download shelf ----------
            Chrome's bubble, saying which of the two things happened. */}
        {shelf && (
          <div className="seb-shelf" key={shelf.at} data-blocked={shelf.blocked ? "" : undefined}>
            <span className="seb-shelf-ico" aria-hidden="true">
              {shelf.blocked ? <ShieldGlyph /> : <DownIco />}
            </span>
            <span className="seb-shelf-t">
              <b>{shelf.name}</b>
              <i>{shelf.blocked ? "Blocked by policy · logged" : `${FILE.size} · done`}</i>
            </span>
            <button type="button" onClick={() => setShelf(null)} aria-label="Dismiss">
              ×
            </button>
          </div>
        )}

        {note && (
          <div className="seb-toast" role="status" data-allowed={note.allowed ? "" : undefined}>
            <ShieldGlyph />
            <span>
              <b>
                {note.label} {note.allowed ? "allowed." : "blocked by policy."}
              </b>{" "}
              {note.body}
            </span>
          </div>
        )}
      </div>

      {/* ---------- the policy, as four switches ----------
          Each one is both the statement and the control: it says the
          policy is on, and switching it off proves the browser was
          never broken. The label runs the gesture, the switch changes
          the answer. */}
      <div className="seb-try" role="group" aria-label="Session policy">
        <span className="seb-try-lab">Policy</span>
        {(Object.keys(CONTROL_LABEL) as Control[]).map((c) => (
          <span key={c} className="seb-sw" data-on={policy[c] ? "" : undefined}>
            <button type="button" className="seb-sw-do" onClick={() => attempt(c)}>
              <span className="seb-try-ico" aria-hidden="true">
                {c === "copy" && <ClipIco />}
                {c === "download" && <DownIco />}
                {c === "print" && <PrintIco />}
                {c === "screenshot" && <ShotIco />}
              </span>
              {CONTROL_LABEL[c]}
            </button>
            <button
              type="button"
              className="seb-sw-tg"
              role="switch"
              aria-checked={policy[c]}
              aria-label={`${CONTROL_LABEL[c]} policy`}
              onClick={() => setPolicy((p) => ({ ...p, [c]: !p[c] }))}
            >
              <i aria-hidden="true" />
              <em>{policy[c] ? "on" : "off"}</em>
            </button>
          </span>
        ))}
      </div>
      <p className="seb-try-note">
        Select text in the window and press Ctrl/⌘ + C, or right-click anywhere for the menu. Switch a policy off and
        the same gesture goes through: the download really downloads, the copy really reaches your clipboard.
      </p>
    </div>
  );
}

/* ---------- screens ---------- */

function GoogleHome({
  typed,
  setTyped,
  suggestions,
  onPick,
  focus,
  setFocus,
}: {
  typed: string;
  setTyped: (v: string) => void;
  suggestions: Suggestion[];
  onPick: (v: string) => void;
  focus: boolean;
  setFocus: (b: boolean) => void;
}) {
  return (
    <div className="seb-g">
      <div className="seb-g-top">
        <span>Gmail</span>
        <span>Images</span>
        <span className="seb-g-apps" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <span className="seb-g-avatar" aria-hidden="true">
          S
        </span>
      </div>
      <div className="seb-g-logo" aria-hidden="true">
        <span className="b">G</span>
        <span className="r">o</span>
        <span className="y">o</span>
        <span className="b">g</span>
        <span className="g">l</span>
        <span className="r">e</span>
      </div>
      <form
        className={`seb-g-box${focus && suggestions.length ? " has-sug" : ""}`}
        onSubmit={(e) => {
          e.preventDefault();
          onPick(typed);
        }}
      >
        <span className="seb-g-glass" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M15 15l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <input
          className="seb-g-input"
          value={typed}
          onChange={(e) => {
            setTyped(e.target.value);
            /* typing opens the list even where the focus event never
               fired (a document that does not own focus) */
            setFocus(true);
          }}
          onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 120)}
          placeholder="Search Google or type a URL"
          aria-label="Search"
          autoComplete="off"
          spellCheck={false}
        />
        <span className="seb-g-mic" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
            <path d="M6 11a6 6 0 0 0 12 0M12 17v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        {focus && suggestions.length > 0 && (
          <ul className="seb-g-sug" role="listbox">
            {suggestions.map((s, i) => (
              <li key={s.text + i}>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => onPick(s.text)}>
                  <span className="seb-g-sug-ico" aria-hidden="true">
                    {s.kind === "history" ? <ClockIco /> : <GlassIco />}
                  </span>
                  <span className="seb-g-sug-t">{s.text}</span>
                  {i === 0 && <span className="seb-g-sug-k"> - Google Search</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
      </form>
      <div className="seb-g-btns" aria-hidden="true">
        <span>Google Search</span>
        <span>I&apos;m Feeling Lucky</span>
      </div>
      <div className="seb-g-shortcuts" aria-hidden="true">
        {SHORTCUTS.map((s) => (
          <span key={s.label} className="seb-g-sc">
            <i>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt="" width={26} height={26} draggable={false} loading="lazy" decoding="async" />
            </i>
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function GoogleResults({ q, onOpen }: { q: string; onOpen: (href: string) => void }) {
  return (
    <div className="seb-r">
      <div className="seb-r-head">
        <span className="seb-r-logo" aria-hidden="true">
          <span className="b">G</span>
          <span className="r">o</span>
          <span className="y">o</span>
          <span className="b">g</span>
          <span className="g">l</span>
          <span className="r">e</span>
        </span>
        <span className="seb-r-box">
          <span>{q}</span>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M15 15l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
      </div>
      <div className="seb-r-tabs" aria-hidden="true">
        <span className="is-on">All</span>
        <span>Images</span>
        <span>Videos</span>
        <span>News</span>
        <span>More</span>
      </div>
      <div className="seb-r-list">
        <p className="seb-r-count">About 3 results · governed session</p>
        {/* THE ECHO. Whatever was typed comes back as the first card, so
            the person can see their own words survive the trip through a
            governed session unchanged — the search is not filtered, the
            page is not rewritten. What changes is what may leave the tab,
            which is the next thing they will try. */}
        <div className="seb-r-item seb-r-item--echo">
          <span className="seb-r-crumb">
            <i aria-hidden="true">i</i>
            google.com › search
          </span>
          <p className="seb-r-echo-q">{q}</p>
          <p className="seb-r-snip">
            Is this what you searched for? Your words went out exactly as typed and came back unfiltered. The session
            governs what can leave the tab, not what you are allowed to look for.
          </p>
        </div>
        {RESULTS.map((r) => (
          <div key={r.href} className="seb-r-item">
            <span className="seb-r-crumb">
              <i aria-hidden="true">i</i>
              {r.crumb}
            </span>
            <button type="button" className="seb-r-title" onClick={() => onOpen(r.href)}>
              {r.title}
            </button>
            <p className="seb-r-snip">{r.snip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function InstaSafeSite() {
  /* A SCREENSHOT, NOT A REBUILD. This used to be a hand-made replica of
     the homepage, which meant two homepages to keep in step and one of
     them always wrong. It is now the real page, captured at 1280×860 in
     both themes (public/seb/instasafe-home-*.webp) and swapped by the
     site theme, so the window shows what the visitor would actually
     land on. Re-shoot both files when the homepage hero changes.

     `alt` is empty and the frame is aria-hidden: to a screen reader
     this is decoration inside a simulator, and the page it depicts is
     one link away. */
  return (
    <div className="seb-shot" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="seb-shot-paper" src="/seb/instasafe-home-paper.webp" alt="" width={1280} height={860} draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="seb-shot-dark" src="/seb/instasafe-home-dark.webp" alt="" width={1280} height={860} draggable={false} />
    </div>
  );
}

function Blocked({ url, onBack }: { url: string; onBack: () => void }) {
  return (
    <div className="seb-b">
      <div className="seb-b-card">
        <ShieldGlyph />
        <h3>This site is outside policy.</h3>
        <p>
          <code>{url}</code> is not on the allow-list for this session. URL filtering runs in the browser, before a
          request leaves the device. Your administrator has been logged, not you.
        </p>
        <dl>
          <dt>Policy</dt>
          <dd>finance · allow-list</dd>
          <dt>Category</dt>
          <dd>uncategorised</dd>
          <dt>Session</dt>
          <dd>sess-0042</dd>
        </dl>
        <button type="button" onClick={onBack}>
          Back to start
        </button>
      </div>
    </div>
  );
}

/* ---------- glyphs ---------- */

const ShieldGlyph = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="seb-shield">
    <path d="M8 1.5l5 2v4.2c0 3-2.2 5.3-5 6.8-2.8-1.5-5-3.8-5-6.8V3.5l5-2z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M5.8 8l1.6 1.6L10.4 6.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ClockIco = () => (
  <svg viewBox="0 0 24 24" width="16" height="16">
    <path d="M12 5a7 7 0 1 1-6.6 9.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M5.2 11.6L4 8.6l3.1.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 8.4V12l2.4 1.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const GlassIco = () => (
  <svg viewBox="0 0 24 24" width="16" height="16">
    <circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M15 15l5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const ClipIco = () => (
  <svg viewBox="0 0 16 16" width="15" height="15">
    <rect x="3.5" y="3" width="9" height="11" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    <path d="M6 3V2h4v1" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);
const DownIco = () => (
  <svg viewBox="0 0 16 16" width="15" height="15">
    <path d="M8 2v8m0 0l-3-3m3 3l3-3M3 13h10" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const PrintIco = () => (
  <svg viewBox="0 0 16 16" width="15" height="15">
    <path d="M4 6V2h8v4M3 6h10v5H3zM5 11v3h6v-3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
  </svg>
);
const ShotIco = () => (
  <svg viewBox="0 0 16 16" width="15" height="15">
    <path d="M2 5h3l1-2h4l1 2h3v8H2z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    <circle cx="8" cy="9" r="2.3" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export default SebSimulator;
