import { Glyph } from "@/components/izoutcomes/artifacts/DrawnGlyphs";

/* ============================================================
   "A patched door is still a door" — the figure for
   /research/exposure-check.

   ▸ IT HAS TO READ WITH THE WORDS COVERED ◂ that is the bar, and the
   first cut failed it. It was three rows of grey boxes and arrows in
   a 401px column: stick figures at 10px, the page's lattice showing
   straight through it, the loop arrow hanging outside the frame, and
   the only colour an orange line. A reader could not get the argument
   from it, which is the whole job of a figure.

   ▸ WHAT MAKES IT READ ◂ three panels, left to right, identical in
   every respect but one. Same people, same arrow, same wall, same
   position. The ONLY thing that changes between panel one and panel
   two is the colour of the lock — and the arrow still lands. That is
   the argument, drawn: you changed the lock, you did not change who
   can reach the door. Panel three changes the wall instead, and the
   arrow stops.

   The three words along the bottom are the whole case:
   OLD LOCK · NEW LOCK · NO DOOR.

   ▸ COLOUR CARRIES MEANING, NOT DECORATION ◂ the two reachable panels
   take the same deny tint on the same strip, so the eye sees one
   repeated state and then a break. The accent is spent on exactly two
   things: the new lock (what you did) and the approved user inside
   (what you get). Nothing else is orange.

   ▸ NOTHING SAYS VULNERABLE ◂ the old lock is muted, not red. A red
   lock would read as "this host is exploitable", and this page is
   never allowed to say that about anybody's estate. The red is on
   REACHABILITY, which is the only claim the tool makes.

   ▸ BUILT FROM MATERIALS, LIKE ITS SIBLINGS ◂ AnswerMfa is a browser
   window and a phone; AnswerPosture is a checklist with status pills.
   Neither is boxes and arrows, and both declare the few real surfaces
   they need. This one is a wall with a door in it. Its surfaces are
   in answers.css under `.iz-ans--door`.

   ▸ TYPE ◂ drawn against 960 and rendered full width (~820px), so the
   scale is ~0.85 and an 18px label lands near 15px. It is deliberately
   NOT in the answer strip's proof column: 401px there forced the
   drawing under answers.css's narrow-container floor, which is written
   for phones and made the captions larger than the heading.
   ============================================================ */

const VB_W = 960;
const VB_H = 372;

const PANEL_W = 300;
const GAP = 20;
const PANEL_H = 300;
const TOP = 44; // room for the caption above the panels

/* ONE PANEL, DRAWN IN ITS OWN COORDINATES (0,0)-(300,300) and placed
   with a translate. That is what lets the same definition sit three
   across on a desktop and three down on a phone without a second
   drawing to keep in step: only the translates and the viewBox differ.

   It has to stack. Side by side at 375px the whole figure scales to
   0.32, which puts every label at 7px and runs the verdict strips into
   each other — well under the site's 12px floor. */
const TITLE_H = 34;
const MID = 116; // the one horizontal line everything sits on

/* The wall is a THIN, TALL slab with a REAL GAP cut in it, and the door
   is wider than the slab so it reads as something fitted into the
   opening. The first cut had a 30-wide wall and a 38-wide door of
   almost the same height: the door covered the wall and the pair read
   as one white capsule with a padlock on it, not as a door in a wall.
   The gap is what makes it legible — panel three simply does not cut
   one, and that is the whole difference. */
const WALL_X = 210;
const WALL_W = 14;
const WALL_TOP = 40;
const WALL_BOT = 192;

const DOOR_W = 38;
const DOOR_H = 88;
const DOOR_X = WALL_X + WALL_W / 2 - DOOR_W / 2;

const FOOT_Y = 226;
const STRIP_Y = 256;
const STRIP_H = 44;

type State = {
  title: string;
  /** the word under the wall — these three carry the whole argument */
  foot: string;
  verdict: string;
  /** does the arrow land, or stop? */
  reaches: boolean;
  /** "mute" = the lock it shipped with, "accent" = the one you just fitted */
  lock: "mute" | "accent" | "none";
};

const STATES: State[] = [
  {
    title: "BEFORE THE PATCH",
    foot: "OLD LOCK",
    verdict: "OPEN TO ANYONE",
    reaches: true,
    lock: "mute",
  },
  {
    title: "AFTER THE PATCH",
    foot: "NEW LOCK",
    verdict: "OPEN TO ANYONE",
    reaches: true,
    lock: "accent",
  },
  {
    title: "BEHIND A BROKER",
    foot: "NO DOOR",
    verdict: "NO PUBLIC ADDRESS",
    reaches: false,
    lock: "none",
  },
];

/* the crowd on the public side — three discs, never moved */
const CALLERS = [
  { dx: 44, glyph: "person" as const },
  { dx: 82, glyph: "people" as const },
  { dx: 120, glyph: "crowd" as const },
];

function Panel({ s, x, y }: { s: State; x: number; y: number }) {
  const lockX = WALL_X + WALL_W / 2;

  return (
    <g transform={`translate(${x} ${y})`}>
      {/* the panel's own surface — this is also what stops the page's
          lattice reading through the drawing */}
      <rect
        x={0}
        y={0}
        width={PANEL_W}
        height={PANEL_H}
        rx={3}
        className="ad-panel"
      />

      {/* title strip */}
      <rect
        x={0}
        y={0}
        width={PANEL_W}
        height={TITLE_H}
        className="ad-title"
      />
      <text x={16} y={23} className="a-text an-sm ad-title-t">
        {s.title}
      </text>

      {/* ---- the public side: three callers, identical in all three ---- */}
      {CALLERS.map((c) => (
        <g key={c.dx}>
          <circle cx={c.dx} cy={MID} r={18} className="ad-who" />
          <g className="ad-who-ink">
            <Glyph name={c.glyph} cx={c.dx} cy={MID} size={20} tone="dim" />
          </g>
        </g>
      ))}

      {/* ---- the reach ---- */}
      {s.reaches ? (
        <>
          <line
            x1={146}
            y1={MID}
            x2={DOOR_X - 12}
            y2={MID}
            className="ad-reach"
          />
          <path
            d={`M ${DOOR_X - 5} ${MID} l -12 -6.5 v 13 z`}
            className="ad-reach-head"
          />
        </>
      ) : (
        <>
          <line
            x1={146}
            y1={MID}
            x2={WALL_X - 36}
            y2={MID}
            className="ad-reach-dead"
          />
          <g className="ad-no">
            <line x1={WALL_X - 28} y1={MID - 11} x2={WALL_X - 6} y2={MID + 11} />
            <line x1={WALL_X - 28} y1={MID + 11} x2={WALL_X - 6} y2={MID - 11} />
          </g>
        </>
      )}

      {/* ---- the wall ----
           Two segments with an opening between them where there is a
           door; one unbroken slab where there is not. */}
      {s.lock === "none" ? (
        <rect
          x={WALL_X}
          y={WALL_TOP}
          width={WALL_W}
          height={WALL_BOT - WALL_TOP}
          className="ad-wall"
        />
      ) : (
        <>
          <rect
            x={WALL_X}
            y={WALL_TOP}
            width={WALL_W}
            height={MID - DOOR_H / 2 - WALL_TOP}
            className="ad-wall"
          />
          <rect
            x={WALL_X}
            y={MID + DOOR_H / 2}
            width={WALL_W}
            height={WALL_BOT - (MID + DOOR_H / 2)}
            className="ad-wall"
          />
        </>
      )}

      {/* ---- the door, and the one thing that changes ---- */}
      {s.lock !== "none" && (
        <>
          <rect
            x={DOOR_X}
            y={MID - DOOR_H / 2}
            width={DOOR_W}
            height={DOOR_H}
            rx={2}
            className={s.lock === "accent" ? "ad-door ad-door--new" : "ad-door"}
          />
          <g className={s.lock === "accent" ? "ad-lock-new" : "ad-lock-old"}>
            <Glyph
              name="lock"
              cx={lockX}
              cy={MID - 6}
              size={24}
              tone={s.lock === "accent" ? "accent" : "mute"}
            />
          </g>
          {/* a handle, because a rectangle with a padlock on it is a
              safe; a rectangle with a handle on it is a door */}
          <circle
            cx={DOOR_X + DOOR_W - 9}
            cy={MID + 20}
            r={3}
            className={s.lock === "accent" ? "ad-knob ad-knob--new" : "ad-knob"}
          />
        </>
      )}

      {/* ---- panel three only: the approved user, already inside ---- */}
      {!s.reaches && (
        <>
          <circle cx={262} cy={MID} r={18} className="ad-in" />
          <g className="ad-in-ink">
            <Glyph name="person" cx={262} cy={MID} size={20} tone="accent" />
          </g>
        </>
      )}

      {/* the word that carries the argument */}
      <text
        x={WALL_X + WALL_W / 2}
        y={FOOT_Y}
        textAnchor="middle"
        className="a-text an-sm ad-foot"
      >
        {s.foot}
      </text>

      {/* ---- the verdict strip. Two identical, then a break. ---- */}
      <rect
        x={0}
        y={STRIP_Y}
        width={PANEL_W}
        height={STRIP_H}
        className={s.reaches ? "ad-strip ad-strip--no" : "ad-strip ad-strip--ok"}
      />
      <text
        x={16}
        y={STRIP_Y + 27}
        className={
          s.reaches
            ? "a-text an-sm ad-strip-t ad-strip-t--no"
            : "a-text an-sm ad-strip-t ad-strip-t--ok"
        }
      >
        {s.verdict}
      </text>
    </g>
  );
}

const ACROSS = STATES.map((_, i) => ({ x: 10 + i * (PANEL_W + GAP), y: TOP }));
const DOWN = STATES.map((_, i) => ({ x: 10, y: TOP + i * (PANEL_H + GAP) }));

const WIDE_W = 2 * 10 + 3 * PANEL_W + 2 * GAP;
const WIDE_H = TOP + PANEL_H + 28;
const TALL_W = 2 * 10 + PANEL_W;
const TALL_H = TOP + 3 * PANEL_H + 2 * GAP + 28;

const LABEL =
  "One gateway drawn three times. Before the patch, three people on the public internet reach a door in the wall and the lock is the old one. After the patch the lock is new and the same three people reach the same door in the same way: both panels are marked reachable by anyone. Behind a broker there is no door in the wall at all, the people are stopped, one approved user is already inside, and the panel is marked no public address.";

export function AnswerPatchedDoor() {
  return (
    <>
      {/* three across */}
      <svg
        viewBox={`0 0 ${WIDE_W} ${WIDE_H}`}
        className="iz-art iz-ans iz-ans--door ad-wide"
        role="img"
        aria-label={LABEL}
      >
        <Caption />
        {STATES.map((s, i) => (
          <Panel key={s.title} s={s} x={ACROSS[i].x} y={ACROSS[i].y} />
        ))}
      </svg>

      {/* the same three, stacked */}
      <svg
        viewBox={`0 0 ${TALL_W} ${TALL_H}`}
        className="iz-art iz-ans iz-ans--door ad-tall"
        role="img"
        aria-hidden="true"
      >
        <Caption small />
        {STATES.map((s, i) => (
          <Panel key={s.title} s={s} x={DOWN[i].x} y={DOWN[i].y} />
        ))}
      </svg>
    </>
  );
}

function Caption({ small }: { small?: boolean }) {
  return (
    <g>
      <g className="ad-cap-ink">
        <Glyph name="shield-check" cx={22} cy={18} size={22} tone="accent" />
      </g>
      <text x={42} y={25} className={small ? "a-text an-sm ad-cap" : "a-text ad-cap"}>
        One gateway, three states
      </text>
    </g>
  );
}
