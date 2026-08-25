"use client";

/* ============================================================
   IamContextStage — the scene visual for the IAM signature
   section ("One person. Four contexts. Four answers.").

   The point of the section is that ONE person keeps getting a
   different answer. The gate cells beside it are the evidence; this
   is the thing a reader recognises themselves in. So the person is
   drawn once and stays constant — only the world around him swaps:

     normal   Alen at the office desk, managed-laptop LED lit
     country  the same desk, reached by air — the flight is the way
              in, and the answer hardens once he is sitting at it
     device   the same desk, but the laptop is a personal machine —
              cream lid, stickers, the desk lamp burning late
     leaver   the set is intact, the chair is intact, and where he
              sat there is a dashed outline and a lock badge

   States are INTERCHANGEABLE, not a sequence. The set never folds
   away: all four contexts are the SAME composition, and what changes
   inside it is the person and the machine. So the transition is a
   swap, not a teardown —

     exit   (380ms) whoever is at the desk leaves; the answer and the
                    context labels go with him
     swap   (200ms) the empty desk, which is where the laptop is
                    exchanged when the next context uses a different
                    machine
     flight (1350ms) entering the new country only. The airliner
                    crosses the whole frame along the dashed route,
                    carrying his profile with it, so the person you
                    are about to see at the desk is visibly the person
                    who just flew. The set stays exactly where it is
                    and recedes rather than folding, because the
                    composition is the argument.
     enter  (460ms) he arrives from behind the chair — or, for the
                    leaver, the dashed outline arrives instead and the
                    lock badge lands last.

   Leaving the new country is an ordinary exit: the flight is how you
   GET somewhere, not how you leave it.

   The drawing itself is generated: see IamStageArt.tsx. Everything
   here is composition, state and choreography. Colour lives in
   iam.css under `.iam-stage`.
   ============================================================ */

import { useEffect, useRef, useState } from "react";
import {
  StageAirliner,
  StageAvatarArt,
  StageClouds,
  StageDeskScene,
  StageLockBadge,
  StageRoute,
} from "./IamStageArt";

export type StageState = "normal" | "country" | "device" | "leaver";
type Phase = "idle" | "exit" | "swap" | "flight" | "enter";

/* the drawing's own vocabulary, kept separate from the page's
   scenario ids so the art stays reusable outside this page */
const REF_STATE: Record<StageState, "office" | "travel" | "device" | "offboard"> = {
  normal: "office",
  country: "travel",
  device: "device",
  leaver: "offboard",
};

type StateConf = { line1: string; line2: string; verdict: string; alt: string };

const CONF: Record<StageState, StateConf> = {
  normal: {
    line1: "BLR · CORPORATE",
    line2: "08:42 · ENROLLED · COMPLIANT",
    verdict: "v-allow",
    alt: "Alen at his office desk in Bangalore on his enrolled laptop. The verdict card reads allow, no step-up needed.",
  },
  country: {
    line1: "FRA · PUBLIC WI-FI",
    line2: "05:10 IST · SAME DEVICE",
    verdict: "v-step",
    alt: "The same person at the same desk, arrived from abroad on public wi-fi. The verdict card reads step-up.",
  },
  device: {
    line1: "BLR · HOME BROADBAND",
    line2: "21:35 · SAME PERSON · NOT ENROLLED",
    verdict: "v-deny-dev",
    alt: "The same desk late at night, but the laptop has been swapped for a personal machine covered in stickers. The verdict card reads deny, device not enrolled.",
  },
  leaver: {
    line1: "BLR · CORPORATE",
    line2: "09:02 · DIRECTORY DISABLED",
    verdict: "v-deny-id",
    alt: "The desk is unchanged and the chair is unchanged, but where Alen sat there is only a dashed outline and a lock badge. The verdict card reads deny, identity disabled.",
  },
};

const T_EXIT = 320;
const T_SWAP = 160;
/* the airliner has to read as a journey, not a cut. It crosses the
   whole frame at a constant horizontal speed, so the beat is long
   enough for the eye to follow it the whole way. */
const T_FLIGHT = 1350;
const T_ENTER = 420;

/* which contexts are worked on a personal machine — the laptop only
   animates its swap when the machine actually changes */
const PERSONAL: Record<StageState, boolean> = { normal: false, country: false, device: true, leaver: false };

/* WHAT ACTUALLY MOVES. Only the thing that changed is allowed to
   animate, or the drawing lies about what happened:
     fly       he travelled — he leaves the chair, rides the aircraft
               and comes back to it
     vanish    the identity is switched off — he fades in place while
               the dashed outline underneath is already up, so what
               you see is him dissolving into it, not a departure
     return    the outline goes and he is simply back in the chair
     none      same person, same chair. Swapping the laptop under him
               is not a reason to animate the man.  */
type Move = "none" | "fly" | "vanish" | "return";

/* The prototype was a 1000x560 letterbox because it had a full-width
   frame to sit in. In the two-column layout the stage panel is about
   600x480, so the box is squarer and the drawing is scaled up to fill
   it — otherwise the panel is two thirds empty air. */
const VB_WIDE = "0 0 1000 700";
/* narrow gets a taller box again, so the verdict card can be re-laid
   below the drawing at a size a phone can actually read (see iam.css) */
const VB_NARROW = "0 0 1000 890";

/* The desk set, placed and scaled into the wide box. MEASURED, not
   guessed: at the prototype's placement the drawing ran from -18.9
   to 713.7 across a box that starts at 0, so its left corner and the
   top of the cabinet were being cut off by the frame. This lands it
   at x 48..748, y 52..568 — a real margin on the left, clear of the
   verdict card at the top right and of the labels along the bottom. */
const SET_TF = "translate(136.7,112.85) scale(1.28)";
/* The lock badge was drawn at the prototype's ROOT, beside the set
   rather than inside it, so nesting it under SET_TF lands it on the
   chair back. This puts it back into set-local coordinates — and
   then drops it far enough to clear the top of the viewBox, which
   was cutting the disc in half. Measured: at -33.9 the badge spanned
   y -29..30 of a box that starts at 0. */
const BADGE_TF = "translate(-84,-1)";
const AIR_TF = "translate(-55,46) scale(1.1)";

/* ============================================================
   Verdict cards and context labels.

   These are retyped rather than converted: the prototype rendered at
   ~1050px, where 12px mono was legible. In the two-column layout the
   stage renders at ~610px, so every type size moves into CSS where
   the breakpoints can reach it.
   ============================================================ */

type Verdict = { id: string; tone: "ok" | "warn" | "deny"; word: string; note: string };

const VERDICTS: Verdict[] = [
  { id: "v-allow", tone: "ok", word: "ALLOW", note: "NO STEP-UP NEEDED" },
  { id: "v-step", tone: "warn", word: "STEP-UP", note: "HARDWARE KEY REQUIRED" },
  { id: "v-deny-dev", tone: "deny", word: "DENY", note: "DEVICE NOT ENROLLED" },
  { id: "v-deny-id", tone: "deny", word: "DENY", note: "IDENTITY DISABLED" },
];

const TONE: Record<Verdict["tone"], { ink: string; halo: string }> = {
  ok: { ink: "var(--is-ok)", halo: "var(--is-ok-bg)" },
  warn: { ink: "var(--is-warn)", halo: "var(--is-warn-bg)" },
  deny: { ink: "var(--is-deny)", halo: "var(--is-deny-bg)" },
};

/** The in-scene answer. It lives here and nowhere else — the gate
 *  cells beside the stage state the evidence, not the verdict. */
export function StageVerdictCard({ id, tone, word, note }: Verdict) {
  const t = TONE[tone];
  return (
    <g id={id} className="iam-sv-card">
      <rect
        x="616"
        y="24"
        width="356"
        height="112"
        rx="18"
        fill="var(--is-chip)"
        stroke="var(--is-chip-line)"
        strokeWidth="1.5"
      />
      <circle cx="658" cy="80" r="21" fill={t.halo} />
      <circle cx="658" cy="80" r="10.5" fill={t.ink} />
      <text className="iam-sv-word" x="694" y="74" fill={t.ink}>
        {word}
      </text>
      <text className="iam-sv-note" x="694" y="106">
        {note}
      </text>
    </g>
  );
}

/* ============================================================
   The stage
   ============================================================ */

export function IamContextStage({ state }: { state: StageState }) {
  const [shown, setShown] = useState<StageState>(state);
  const [phase, setPhase] = useState<Phase>("idle");
  const [swapping, setSwapping] = useState(false);
  const [move, setMove] = useState<Move>("none");
  const [narrow, setNarrow] = useState(false);
  const [simple, setSimple] = useState(false);

  const prev = useRef<StageState>(state);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  /* viewport + motion preference, read after mount so the static
     export and the first client render agree */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 720px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => {
      setNarrow(mq.matches);
      setSimple(mq.matches || rm.matches);
    };
    read();
    mq.addEventListener("change", read);
    rm.addEventListener("change", read);
    return () => {
      mq.removeEventListener("change", read);
      rm.removeEventListener("change", read);
    };
  }, []);

  useEffect(() => {
    const clear = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    if (state === prev.current) return;
    const from = prev.current;
    prev.current = state;
    clear();

    if (simple) {
      setShown(state);
      setPhase("idle");
      setSwapping(false);
      setMove("none");
      return;
    }

    /* the flight is how you arrive somewhere, so it plays on the way
       INTO the new country and not on the way out of it */
    const flies = state === "country";
    const mid = flies ? T_FLIGHT : T_SWAP;

    setSwapping(PERSONAL[from] !== PERSONAL[state]);
    setMove(flies ? "fly" : state === "leaver" ? "vanish" : from === "leaver" ? "return" : "none");
    setPhase("exit");

    timers.current.push(
      setTimeout(() => {
        setShown(state);
        setPhase(flies ? "flight" : "swap");
      }, T_EXIT),
    );
    timers.current.push(setTimeout(() => setPhase("enter"), T_EXIT + mid));
    timers.current.push(
      setTimeout(() => {
        setPhase("idle");
        setSwapping(false);
        setMove("none");
      }, T_EXIT + mid + T_ENTER),
    );

    return clear;
  }, [state, simple]);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  const c = CONF[shown];

  return (
    <div
      className="iam-stage"
      data-state={REF_STATE[shown]}
      data-phase={phase}
      data-move={move}
      data-swap={swapping ? "1" : undefined}
    >
      <svg viewBox={narrow ? VB_NARROW : VB_WIDE} preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        {/* the set, then the badge that lands over it. Both ride the
            same placement transform so the badge keeps its position
            above the chair when the set is scaled. */}
        <g id="iam-set" transform={SET_TF}>
          <StageDeskScene />
          <g transform={BADGE_TF}>
            <StageLockBadge />
          </g>
        </g>

        {/* in transit. The route and the clouds hold still; the
            aircraft and his profile are one object — the flyer — so
            the portrait travels WITH the flight rather than watching
            it go past. */}
        <g transform={AIR_TF}>
          <StageRoute />
          <StageClouds />
          <g className="iam-flyer">
            <StageAirliner />
            {/* placed and sized onto the fuselage: the avatar is
                drawn centred on (420,196) at full size, so this puts
                it at (560,236) at 0.72 — riding the plane's back. */}
            <g transform="translate(257.6,94.9) scale(0.72)">
              <StageAvatarArt />
            </g>
          </g>
        </g>

        {/* the answer */}
        <g id="iam-verdicts">
          <g className="iam-sv-shift">
            {VERDICTS.map((v) => (
              <StageVerdictCard key={v.id} {...v} />
            ))}
          </g>
        </g>

        {/* the context the answer was given in */}
        <g id="iam-labels">
          <text className="iam-sv-lab" x="56" y="636">
            {c.line1}
          </text>
          <text className="iam-sv-lab" x="56" y="670">
            {c.line2}
          </text>
          {/* the context is on the left and changes; the identity is
              on the right and does not. That is the whole section,
              said by the layout — and it fills a corner the drawing
              was leaving empty. */}
          <text className="iam-sv-lab" x="944" y="670" textAnchor="end">
            alen.j@instasafe.com
          </text>
        </g>
      </svg>

      <p className="iam-stage-sr">{c.alt}</p>
    </div>
  );
}
