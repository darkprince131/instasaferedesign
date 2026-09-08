import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

/* Tests for the ZeroCalligram scramble and for the generated slot
   table it runs on.

   WHY THESE EXIST. requestAnimationFrame does not tick in a background
   tab, so the animation cannot be watched in a browser pane that is not
   on screen — the timing has to be checked somewhere that does not need
   a compositor. `slotText` is pure for exactly that reason.

   The component is TSX, so rather than import it these tests read the
   three constants and re-implement nothing: the function under test is
   evaluated straight out of the source file. If the source is edited in
   a way that changes the signature, this fails loudly rather than
   quietly testing a stale copy.

   Run: npm test */

const SRC = readFileSync(new URL("./ZeroCalligram.tsx", import.meta.url), "utf8");

function constant(name) {
  const m = SRC.match(new RegExp(`^const ${name} = (\\d+);`, "m"));
  assert.ok(m, `${name} not found in ZeroCalligram.tsx`);
  return Number(m[1]);
}

const POOL = SRC.match(/^const POOL = "([^"]+)";/m)[1];
const SCRAMBLE = constant("SCRAMBLE");
const RESOLVE = constant("RESOLVE");
const SPREAD = constant("SPREAD");
const RUN = SPREAD + SCRAMBLE + RESOLVE;

/* Lift the function out of the TSX and strip its type annotations. */
const body = SRC.slice(SRC.indexOf("export function slotText("));
const fn = body.slice(0, body.indexOf("\n}\n") + 3)
  .replace("export function", "function")
  .replace(/from: string,\s*to: string,\s*lt: number,\s*churn: number,\s*salt: number/, "from, to, lt, churn, salt");
const slotText = new Function(`"use strict";const POOL=${JSON.stringify(POOL)};const SCRAMBLE=${SCRAMBLE};const RESOLVE=${RESOLVE};${fn};return slotText;`)();

const FROM = "IDENTITY";
const TO = "BENGALURU";

test("before the front arrives the slot still reads the old word", () => {
  assert.equal(slotText(FROM, TO, -1, 0, 0), FROM);
  assert.equal(slotText(FROM, TO, -SPREAD, 4, 9), FROM);
});

test("the run always finishes on the target word", () => {
  assert.equal(slotText(FROM, TO, SCRAMBLE + RESOLVE, 0, 0), TO);
  assert.equal(slotText(FROM, TO, RUN * 10, 7, 3), TO);
});

test("the whole word is noise for the length of the scramble", () => {
  for (const lt of [1, SCRAMBLE / 2, SCRAMBLE - 1]) {
    const s = slotText(FROM, TO, lt, 2, 5);
    assert.equal(s.length, TO.length, "width is held by character count");
    for (const ch of s) assert.ok(POOL.includes(ch), `${ch} is not a pool glyph`);
  }
});

test("resolution walks left to right and never goes backwards", () => {
  let prev = 0;
  for (let lt = SCRAMBLE; lt <= SCRAMBLE + RESOLVE; lt += 20) {
    const s = slotText(FROM, TO, lt, 1, 0);
    let settled = 0;
    while (settled < TO.length && s[settled] === TO[settled]) settled += 1;
    assert.ok(settled >= prev, `settled went ${prev} -> ${settled} at ${lt}ms`);
    prev = settled;
  }
  assert.equal(prev, TO.length, "the word is whole by the end of RESOLVE");
});

test("every frame is the target's width, so the ring cannot reflow", () => {
  for (let lt = 1; lt < SCRAMBLE + RESOLVE; lt += 13) {
    assert.equal(slotText(FROM, TO, lt, lt % 7, 11).length, TO.length);
  }
});

test("the churn actually churns", () => {
  const a = slotText(FROM, TO, 100, 0, 0);
  const b = slotText(FROM, TO, 100, 1, 0);
  assert.notEqual(a, b, "advancing the frame counter must change the glyphs");
});

test("neighbouring slots do not flicker in step", () => {
  assert.notEqual(slotText(FROM, TO, 100, 3, 0), slotText(FROM, TO, 100, 3, 1));
});

/* ---------------------------------------------------------------- data */

const DATA = readFileSync(new URL("./zero-calligram-data.ts", import.meta.url), "utf8");
const SLOTS = [...DATA.matchAll(
  /\{ x: ([\d.]+), y: ([\d.]+), w: ([\d.]+), f: ([\d.]+), a: "([^"]+)", b: "([^"]+)" \}/g
)].map((m) => ({
  x: +m[1], y: +m[2], w: +m[3], f: +m[4], a: m[5], b: m[6],
}));

test("the generated table is present and the size the design assumes", () => {
  assert.ok(SLOTS.length >= 30, `only ${SLOTS.length} slots`);
});

test("no word is short enough to be smeared by its own box", () => {
  const ADV = 0.6; // Geist Mono
  for (const s of SLOTS) {
    for (const key of ["a", "b"]) {
      assert.ok(s[key].length >= 7, `"${s[key]}" is under the seven-character floor`);
      const stretch = s.w / (s[key].length * ADV * s.f);
      assert.ok(stretch < 1.6, `"${s[key]}" stretches ${stretch.toFixed(2)}x`);
    }
  }
});

test("no slot is a dead spot: the two states differ", () => {
  const dead = SLOTS.filter((s) => s.a === s.b).map((s) => s.a);
  assert.deepEqual(dead, [], `slots that never change: ${dead.join(", ")}`);
});

/* ---------------------------------------------------------- pedestal */

const PIXELS = [...DATA.matchAll(/\{ x: ([\d.]+), y: ([\d.]+) \}/g)]
  .map((m) => ({ x: +m[1], y: +m[2] }));
const VB_W = +DATA.match(/CALLIGRAM_VB = \{ w: ([\d.]+), h: ([\d.]+) \}/)[1];
const VB_H = +DATA.match(/CALLIGRAM_VB = \{ w: ([\d.]+), h: ([\d.]+) \}/)[2];
const CELL = +DATA.match(/CALLIGRAM_CELL = ([\d.]+)/)[1];

test("TRUST is drawn, and stands on the frame's bottom edge", () => {
  assert.ok(PIXELS.length > 60, `only ${PIXELS.length} pedestal pixels`);
  const bottom = Math.max(...PIXELS.map((p) => p.y)) + CELL;
  assert.ok(VB_H - bottom < 2.5, `pedestal stops ${(VB_H - bottom).toFixed(1)} short of the edge`);
});

test("the pedestal is wider than the zero it carries", () => {
  const left = Math.min(...PIXELS.map((p) => p.x));
  const right = Math.max(...PIXELS.map((p) => p.x)) + CELL;
  const ringLeft = Math.min(...SLOTS.map((s) => s.x - s.w / 2));
  const ringRight = Math.max(...SLOTS.map((s) => s.x + s.w / 2));
  assert.ok(right - left > ringRight - ringLeft, "a base narrower than its load is a stem");
});

test("the pedestal is centred under the zero", () => {
  /* Margins rather than midpoint: CALLIGRAM_CELL is the DRAWN square,
     which is one hairline narrower than the grid pitch it sits on, so a
     midpoint computed from it lands half a gap left of true centre. The
     two margins are the honest measure, and they may differ by at most
     that one gap. */
  const leftMargin = Math.min(...PIXELS.map((p) => p.x));
  const rightMargin = VB_W - (Math.max(...PIXELS.map((p) => p.x)) + CELL);
  assert.ok(
    Math.abs(leftMargin - rightMargin) < 4,
    `pedestal margins differ by ${(leftMargin - rightMargin).toFixed(1)}`
  );
});

test("the zero does not collide with the pedestal", () => {
  const ringBottom = Math.max(...SLOTS.map((s) => s.y));
  const pedTop = Math.min(...PIXELS.map((p) => p.y));
  assert.ok(ringBottom < pedTop, "the lowest word overlaps TRUST");
});
