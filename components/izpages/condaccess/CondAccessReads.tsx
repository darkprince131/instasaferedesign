"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Prohibit, ShieldCheck, UserFocus } from "@phosphor-icons/react";

const CondAccessAgent = dynamic(
  () => import("./CondAccessAgent").then((m) => m.CondAccessAgent),
  { ssr: false }
);

/* ============================================================
   CondAccessReads — THE AGENT READING A REQUEST.

   One ceramic agent on a sticky canvas, and a request assembling in
   front of it as the reader scrolls. The agent scans while data is
   moving and settles while it is being read.

   ------------------------------------------------------------
   NO CARDS. THE TEXT SITS ON THE FIELD.

   Every paragraph used to be a rounded box, which turned the stage
   into a stack of chips. The reference does the opposite: type
   straight on the paper, hairline rules, and a grid strip of cells
   where only the active one is drawn in full. The only framed thing
   on screen is the active cell in that strip.

   ------------------------------------------------------------
   ACTIVE LEFT, NEXT GHOSTED RIGHT.

   The paragraph after this one sits past the right guide at about a
   tenth of the ink, and on the next beat it moves into the active
   slot while a new ghost appears behind it. So the reader can always
   see what is coming, and the movement is a promotion rather than a
   swap.

   ------------------------------------------------------------
   REAL APPLICATION MARKS. The entitlement and request beats use the
   logos already in public/logos/integrations rather than generic
   glyphs. Each sits on a white tile so it reads on both themes
   without needing a light and dark copy of every file.
   ============================================================ */

type Theme = "dark" | "paper";

type Pill = {
  label: string;
  photo?: string;
  logo?: string;
  tone?: "anon" | "ok" | "deny";
  /** level meter: this one is moving data */
  live?: boolean;
  /** a bar filling downward: this one is being checked */
  progress?: boolean;
};

type Beat = {
  id: string;
  /** the cell label in the strip */
  label: string;
  body: string;
  /** the smaller line under it: the machine's own detail */
  note: string;
  pills?: Pill[];
  /** rendered as a row of grid cells rather than pills */
  apps?: { name: string; logo: string }[];
  scan?: boolean;
  /** camera, 0 wide to 1 close */
  shot: number;
};

const L = "/logos/integrations";

const BEATS: readonly Beat[] = [
  {
    id: "arrive",
    label: "Request",
    body: "A request arrives at the login page. Nothing about it is known yet.",
    note: "TLS 1.3 · 203.0.113.54 · no session cookie presented",
    pills: [{ label: "Unidentified session", tone: "anon", live: true }],
    scan: true,
    shot: 0,
  },
  {
    id: "identity",
    label: "Identity",
    body: "The directory answers.",
    note: "Resolved against the on-premise directory. Group membership and attributes arrive with the answer.",
    pills: [
      { label: "Arjun M", photo: "/people/arjun-m-256.webp" },
      { label: "Active Directory", logo: `${L}/active-directory.svg` },
    ],
    shot: 0.1,
  },
  {
    id: "factor",
    label: "Second factor",
    body: "A second factor is asked for, and checked against the record the directory already holds.",
    note: "Time-based code, thirty-second window, checked against the registered authenticator.",
    pills: [{ label: "Authenticator app", logo: `${L}/microsoft-entra-id.svg`, progress: true }],
    scan: true,
    shot: 0.22,
  },
  {
    id: "verified",
    label: "Verified",
    body: "Both factors hold.",
    note: "Nothing about the machine has been asked yet.",
    pills: [{ label: "Verified", tone: "ok" }],
    shot: 0.58,
  },
  {
    id: "gateway",
    label: "Gateway",
    body: "The session is handed to the gateway that fronts the tenant.",
    note: "gw-mumbai-01 · 12 ms · the tenant sits behind it",
    pills: [{ label: "gw-mumbai-01", logo: `${L}/microsoft-azure-wordmark.svg` }],
    shot: 0.5,
  },
  {
    id: "entitlement",
    label: "Entitlements",
    body: "The gateway loads what this person's groups are allowed to reach.",
    note: "Entitlements attach to groups, never to people, which is how one rule holds a thousand sign-ins.",
    pills: [{ label: "Partners and contractors" }, { label: "Mail · Chat · Files" }],
    shot: 0.46,
  },
  {
    id: "apps",
    label: "Applications",
    body: "Everything that entitlement opens.",
    note: "Four applications, one entitlement, one sign-on.",
    apps: [
      { name: "Microsoft 365", logo: `${L}/microsoft-365.svg` },
      { name: "Teams", logo: `${L}/microsoft-teams.svg` },
      { name: "Jira", logo: `${L}/jira.svg` },
      { name: "Salesforce", logo: `${L}/salesforce.svg` },
    ],
    shot: 0.44,
  },
  {
    id: "request",
    label: "Requesting",
    body: "One of them is asked for.",
    note: "outlook.office.com · redirected to login.yourcompany.com",
    pills: [{ label: "Microsoft 365", logo: `${L}/microsoft-365.svg`, live: true }],
    scan: true,
    shot: 0.74,
  },
  {
    id: "result",
    label: "The answer",
    body: "The machine it came from carries no management agent, which is a hard condition, so nothing below it is evaluated. The event is written with the condition that decided it.",
    note: "condition: management-agent-present · result: refused · written to the event log and the SIEM feed",
    pills: [
      { label: "Refused", tone: "deny" },
      { label: "DESKTOP-4KQ2N1 · unenrolled", tone: "deny" },
    ],
    shot: 1,
  },
];


function easeInOut(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function clamp01(x: number) {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

/* ── the one clock: scroll ─────────────────────────────────────

   NOTHING IN THIS SECTION PLAYS. There is no keyframe, no transition
   and no interval anywhere in the stage. Every beat's paragraph, the
   ghost beside it, the grid strip and the camera are positioned from a
   single number derived from the stage's own rect, so scrolling back up
   runs the whole thing backwards exactly as it came.

   It used to be a trigger: a beat change remounted the paragraph and a
   1.15s `cag3-promote` carried it up the screen. That reads as a
   slideshow the scroll happens to advance. Stop halfway and it finishes
   without you; scroll back and it replays rather than reverses.

   THE DWELL IS THE WHOLE TRICK. A paragraph pinned linearly to scroll
   never stops moving, and moving type cannot be read. So the raw
   position `f` is reshaped into `fs`, which sits still on whole numbers
   for the first HOLD of each beat's screen and then travels the
   remaining share. Same reversibility, but there is a stretch of scroll
   where the words hold still. */

/** share of one beat's screen the paragraph spends at rest */
const HOLD = 0.58;

/** travel between two beats, as a share of the sticky height: the
    block comes up most of the viewport, which is what the agent's head
    follows */
const STEP = 0.62;

/** the ghost column moves further for the same scroll, which is the
    parallax: the thing further away travels more */
const GHOST_RATE = 1.34;

/** a block this many beats from rest is off screen, so it is parked */
const CULL = 1.45;

function Pills({ pills }: { pills: Pill[] }) {
  return (
    <div className="cag3-pills">
      {pills.map((p) => (
        <span key={p.label} className="cag3-pill" data-tone={p.tone}>
          {p.photo ? (
            <img className="cag3-face" src={p.photo} alt="" width={24} height={24} />
          ) : p.logo ? (
            <span className="cag3-tile" aria-hidden="true">
              <img src={p.logo} alt="" />
            </span>
          ) : p.tone === "ok" ? (
            <ShieldCheck size={13} weight="fill" aria-hidden="true" />
          ) : p.tone === "deny" ? (
            <Prohibit size={13} weight="fill" aria-hidden="true" />
          ) : p.tone === "anon" ? (
            <UserFocus size={13} weight="fill" aria-hidden="true" />
          ) : null}
          {p.label}
          {p.live ? (
            <span className="cag3-eq" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          ) : null}
          {p.progress ? (
            <span className="cag3-prog" aria-hidden="true">
              <i />
            </span>
          ) : null}
        </span>
      ))}
    </div>
  );
}

export function CondAccessReads({ theme }: { theme: Theme }) {
  /* the only piece of state left. It drives which strip cell is lit and
     the agent's mood, both of which are discrete by nature; everything
     continuous is written straight to the DOM in the frame loop. */
  const [beat, setBeat] = useState(0);
  const [glReady, setGlReady] = useState(false);
  const onGlReady = useCallback(() => setGlReady(true), []);

  const stage = useRef<HTMLDivElement | null>(null);
  const sticky = useRef<HTMLDivElement | null>(null);
  const reads = useRef<Array<HTMLDivElement | null>>([]);
  const notes = useRef<Array<HTMLParagraphElement | null>>([]);
  const ghosts = useRef<Array<HTMLParagraphElement | null>>([]);
  /* the last string written to each note, so the loop is not setting
     textContent to the value it already holds sixty times a second */
  const wrote = useRef<string[]>([]);
  const progress = useRef(0);
  const look = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const N = BEATS.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ── no motion: the last beat, finished, parked ──────────── */
    if (reduced) {
      progress.current = 0.5;
      setBeat(N - 1);
      for (let k = 0; k < N; k++) {
        const el = reads.current[k];
        if (el) {
          el.style.transform = "none";
          el.style.opacity = k === N - 1 ? "1" : "0";
          el.style.visibility = k === N - 1 ? "visible" : "hidden";
          el.dataset.ready = "yes";
        }
        const nt = notes.current[k];
        if (nt) nt.textContent = BEATS[k].note;
        const gh = ghosts.current[k];
        if (gh) gh.style.opacity = "0";
      }
      const sk = sticky.current;
      if (sk) sk.style.setProperty("--fs", String(N - 1));
      return;
    }

    let raf = 0;
    let lastBeat = -1;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const el = stage.current;
      const sk = sticky.current;
      if (!el || !sk) return;

      const r = el.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      if (range <= 0) return;

      /* measured off the live rect every frame, so nothing can go
         stale as the sections above this one settle */
      const p = clamp01(-r.top / range);
      const f = p * (N - 1);
      const whole = Math.floor(f);
      const frac = f - whole;

      /* the reshaped position: holds on a whole number, then travels */
      const u = easeInOut(clamp01((frac - HOLD) / (1 - HOLD)));
      const fs = whole + u;

      sk.style.setProperty("--fs", fs.toFixed(4));
      sk.style.setProperty("--u", u.toFixed(4));

      /* the camera dwells with the type and moves on the handoff, so
         the zoom punctuates a change of subject instead of drifting */
      const si = Math.min(N - 2, Math.floor(fs));
      const st = clamp01(fs - si);
      progress.current = BEATS[si].shot + (BEATS[si + 1].shot - BEATS[si].shot) * st;

      const b = Math.min(N - 1, Math.round(fs));
      if (b !== lastBeat) {
        lastBeat = b;
        setBeat(b);
      }

      /* ── the detail line is typed BY SCROLL ─────────────────
         An interval would be the one thing left in the stage running on
         its own clock, and scrolling back would leave it finished. The
         length is a share of the rest stretch, so it completes well
         before the paragraph starts to leave and un-types if the reader
         goes back up. */
      const tf = clamp01((frac - 0.03) / 0.3);

      /* a shorter climb on a phone, where 62svh is most of the screen
         and the copy sits at the foot rather than a quarter down */
      const H = sk.clientHeight || window.innerHeight;
      const step = H * (window.innerWidth <= 720 ? 0.4 : STEP);

      for (let k = 0; k < N; k++) {
        const d = k - fs;
        const ad = Math.abs(d);

        const rd = reads.current[k];
        if (rd) {
          if (ad > CULL) {
            if (rd.dataset.off !== "1") {
              rd.dataset.off = "1";
              rd.style.opacity = "0";
              rd.style.visibility = "hidden";
            }
          } else {
            if (rd.dataset.off === "1") {
              rd.dataset.off = "0";
              rd.style.visibility = "visible";
            }
            /* ASYMMETRIC. A paragraph on its way up has to be gone by
               the time it reaches the grid strip at the top of the
               stage — a symmetric falloff left it sitting over those
               cells at 43% ink — so it loses its ink about twice as
               fast as the one arriving gains it. The arriving block
               stays faint until it is well clear of the foot. */
            const o = d <= 0 ? clamp01(1 + d * 1.9) : clamp01(1 - d * 1.25);
            rd.style.opacity = o.toFixed(3);
            rd.style.transform = "translate3d(0," + (d * step).toFixed(1) + "px,0)";
          }

          /* the pills and the logo grid belong to a reading that has
             finished printing. Carried on opacity, not on mounting, so
             the block's height never changes under the reader. */
          const ready = k < whole || (k === whole && tf >= 1) ? "yes" : "no";
          if (rd.dataset.ready !== ready) rd.dataset.ready = ready;
        }

        const nt = notes.current[k];
        if (nt && ad <= CULL) {
          const full = BEATS[k].note;
          const want =
            k < whole ? full : k > whole ? "" : full.slice(0, Math.round(tf * full.length));
          if (wrote.current[k] !== want) {
            wrote.current[k] = want;
            nt.textContent = want;
          }
          const caret = k === whole && tf < 1 ? "yes" : "";
          if ((nt.dataset.typing ?? "") !== caret) {
            if (caret) nt.dataset.typing = "yes";
            else delete nt.dataset.typing;
          }
        }

        /* the ghost column runs one beat ahead of the type: the beat
           sitting at rest on the right is the one about to arrive on
           the left, and it leaves as its real copy lands */
        const gh = ghosts.current[k];
        if (gh) {
          const dg = d - 1;
          const adg = Math.abs(dg);
          if (adg > CULL) {
            if (gh.dataset.off !== "1") {
              gh.dataset.off = "1";
              gh.style.opacity = "0";
              gh.style.visibility = "hidden";
            }
          } else {
            if (gh.dataset.off === "1") {
              gh.dataset.off = "0";
              gh.style.visibility = "visible";
            }
            gh.style.opacity = (adg >= 1 ? 0 : (1 - adg) * 0.14).toFixed(3);
            gh.style.transform =
              "translate3d(0," + (dg * step * GHOST_RATE).toFixed(1) + "px,0)";
          }
        }
      }

      /* THE HEAD WATCHES WHICHEVER PARAGRAPH IS NEAREST REST. The block
         travels most of the viewport, so the point is measured off the
         live element rather than handed over as a prop. */
      const rd = reads.current[Math.min(N - 1, Math.max(0, Math.round(fs)))];
      if (rd) {
        const box = sk.getBoundingClientRect();
        if (box.width > 1 && box.height > 1) {
          const tr = rd.getBoundingClientRect();
          look.current = {
            x: (tr.left + tr.width * 0.4 - box.left) / box.width,
            y: (tr.top + 26 - box.top) / box.height,
          };
        }
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const active = BEATS[beat];

  return (
    <div className="cag3-scroll" ref={stage} id="reads">
      <div className="cag3-sticky" ref={sticky} data-gl={glReady ? "on" : undefined}>
        <div className="cag3-field" aria-hidden="true" />

        <CondAccessAgent
          key={theme}
          theme={theme}
          lookRef={look}
          mood={active.id === "result" ? "deny" : active.scan ? "scan" : "read"}
          progressRef={progress}
          onReady={onGlReady}
        />

        {/* the grid strip: hairline cells, only the active one drawn.
            The run is positioned from --fs, so it slides with the
            scroll rather than easing to a new place afterwards */}
        <div className="cag3-strip" aria-hidden="true">
          <div className="cag3-strip-run">
            {BEATS.map((b, i) => (
              <div
                key={b.id}
                className="cag3-cell"
                data-state={i === beat ? "on" : i < beat ? "past" : "ahead"}
              >
                <span className="cag3-cell-tick" />
                <span className="cag3-cell-label">{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* EVERY beat is in the DOM at once, stacked in one place and
            pushed apart by the frame loop. A conveyor, not a slot that
            gets refilled: there is no remount to replay, which is what
            lets it scrub backwards. */}
        <div className="cag3-col">
          {BEATS.map((b, i) => (
            <div
              className="cag3-read"
              key={b.id}
              data-ready="no"
              ref={(n) => {
                reads.current[i] = n;
              }}
            >
              <p className="cag3-body">{b.body}</p>
              <p
                className="cag3-note"
                ref={(n) => {
                  notes.current[i] = n;
                }}
              />
              {b.pills ? <Pills pills={b.pills} /> : null}
              {b.apps ? (
                <div className="cag3-apps">
                  {b.apps.map((a) => (
                    <span key={a.name} className="cag3-app">
                      <span className="cag3-tile" aria-hidden="true">
                        <img src={a.logo} alt="" />
                      </span>
                      {a.name}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {/* the same beats again, one step ahead, past the right guide
            and at a tenth of the ink */}
        <div className="cag3-col cag3-col-ghost" aria-hidden="true">
          {BEATS.map((b, i) => (
            <p
              className="cag3-ghost"
              key={b.id}
              ref={(n) => {
                ghosts.current[i] = n;
              }}
            >
              {b.body}
            </p>
          ))}
        </div>

        {/* a mono line with a rule on its left, as the reference closes
            its quote */}
        <a className="cag3-try" href="#gate">
          See the policy that decided it
        </a>
      </div>

      <div className="cag3-rail" aria-hidden="true">
        {BEATS.map((b) => (
          <div key={b.id} />
        ))}
      </div>
    </div>
  );
}
