/* ============================================================
   condaccess-calligram — a word built out of other words.

   The scanner eats a laptop and prints the verdict in its place: OK,
   2FA, 403, 404. The verdict is a CALLIGRAM — its only substance is
   the vocabulary of the thing that was just read.

   ------------------------------------------------------------
   BORROWED FROM /what-is-zero-trust, REBUILT.

   The zero on that page is the same idea and the same rendering
   technique: slice the glyph into rows, solve each row for the spans
   inside the shape, and draw one word per span with SVG `textLength`
   so it fills its box exactly. That is what makes a pile of words read
   as a letterform instead of as ragged type.

   What could not be borrowed is the solver. That one is a superellipse
   ring solved in Python and shipped as a table, which is right for a
   single hand-tuned hero glyph and no use at all for four short words
   that have to be built at runtime and at whatever size the belt is.
   So the shape here comes from RASTERISING the word on a canvas in the
   page's own heavy mono and reading the runs back out. Any string
   works, the real typeface decides the letterform, and there is no
   hand-authored bitmap font to maintain.

   ------------------------------------------------------------
   THE SEVEN-CHARACTER FLOOR is kept, for the same reason: a four-letter
   word stretched across a 120-unit span turns into a smear. Short
   tokens are padded with a middot by the caller.
   ============================================================ */

export type Slot = {
  /** centre of the word box */
  x: number;
  y: number;
  /** the width the word is stretched to */
  w: number;
  /** font size, so the stretch stays gentle */
  f: number;
  t: string;
  /** a single character filling a thin stem, not a phrase */
  tick?: boolean;
};

export type Calligram = { w: number; h: number; slots: Slot[] };

/** Geist Mono is monospaced at 0.6em, so this is exact, not an average. */
const ADV = 0.6;

/** A span narrower than this holds nothing legible as a phrase. */
const MIN_SPAN = 46;

/** ...but a span this wide still holds one loose digit, and a stem
    that holds a digit is a stem that gets drawn. */
const MIN_TICK = 15;

/** What goes in those thin stems: single characters, so the numerals
    come out complete. */
const TICKS = "0123456789010011".split("");

/** Loose data scattered through the letterform. Once the raster is
    sized per glyph almost no stem is thin enough to need a TICK, so
    the digits have to be seeded deliberately: every so often a slot
    takes a run of bits instead of a phrase, which is what keeps it
    reading as a machine's output rather than a word cloud. */
const BITS = ["0110", "1001", "0x7F", "01", "11010", "0xE4", "1101", "00", "0b10", "4096", "0xA1", "001"];

/** One slot in this many carries bits rather than a phrase. */
const BIT_EVERY = 5;

/** Target width for one word; wider spans are divided. */
const TARGET = 132;

/** Gutter between two words sharing a row. */
const GAP = 7;

export function buildCalligram(
  word: string,
  pool: readonly string[],
  opts: { perGlyph?: number; rows?: number } = {}
): Calligram | null {
  if (typeof document === "undefined") return null;

  /* WIDTH PER GLYPH, NOT PER WORD.

     Pinned at a fixed total width, a three-character word gets glyphs
     two thirds the width of a two-character one, its strokes fall
     under MIN_SPAN, and every run in them is dropped: OK came out
     whole while 403 and 404 came out in pieces. Sizing by glyph count
     keeps the stroke weight constant in viewBox units whatever the
     word, and the SVG scales to its box afterwards. */
  const perGlyph = opts.perGlyph ?? 262;
  const W = Math.max(260, perGlyph * Math.max(1, word.length));
  const rows = opts.rows ?? 17;

  /* ── rasterise the verdict ──────────────────────────────────
     Heavy and tight: a light weight leaves walls too thin to hold a
     word, and loose tracking opens gaps the solver reads as counters. */
  const probe = document.createElement("canvas");
  const pg = probe.getContext("2d");
  if (!pg) return null;

  const FONT = (px: number) => `900 ${px}px "Geist Mono", ui-monospace, monospace`;
  pg.font = FONT(100);
  const natural = pg.measureText(word).width;
  if (natural <= 0) return null;
  const size = (W / natural) * 100;

  pg.font = FONT(size);
  const m = pg.measureText(word);
  const ascent = m.actualBoundingBoxAscent || size * 0.72;
  const descent = m.actualBoundingBoxDescent || size * 0.02;
  const H = Math.ceil(ascent + descent);

  const c = document.createElement("canvas");
  c.width = Math.ceil(W);
  c.height = Math.max(1, H);
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) return null;
  g.font = FONT(size);
  g.textBaseline = "alphabetic";
  g.fillStyle = "#fff";
  g.fillText(word, 0, ascent);

  let data: Uint8ClampedArray;
  try {
    data = g.getImageData(0, 0, c.width, c.height).data;
  } catch {
    return null;
  }

  /* ── read the runs back out, row by row ─────────────────────
     One sample line per row, taken at the row's centre. Thin diagonals
     can fall between two sample lines, which is why the row count is a
     knob: too few and a letter loses its waist. */
  const rowH = c.height / rows;
  const slots: Slot[] = [];
  let pi = 0;

  for (let r = 0; r < rows; r++) {
    const sy = Math.min(c.height - 1, Math.floor((r + 0.5) * rowH));
    const base = sy * c.width * 4;

    const runs: Array<[number, number]> = [];
    let start = -1;
    for (let x = 0; x < c.width; x++) {
      const on = data[base + x * 4 + 3] > 128;
      if (on && start < 0) start = x;
      if (!on && start >= 0) {
        runs.push([start, x]);
        start = -1;
      }
    }
    if (start >= 0) runs.push([start, c.width]);

    for (const [x0, x1] of runs) {
      const runW = x1 - x0;

      /* a stem too thin for a phrase still gets a digit, which is what
         keeps the numerals joined up */
      if (runW < MIN_SPAN) {
        if (runW < MIN_TICK) continue;
        const t = TICKS[(pi * 7 + r * 3) % TICKS.length];
        pi += 1;
        slots.push({
          x: x0 + runW / 2,
          y: (r + 0.5) * rowH,
          w: Math.min(runW, rowH * 0.62),
          f: Math.min(rowH * 0.8, runW * 1.1),
          t,
          tick: true,
        });
        continue;
      }

      /* divide a wide span so no word has to stretch across a whole
         bar of the letter */
      const n = Math.max(1, Math.round(runW / TARGET));
      const each = (runW - GAP * (n - 1)) / n;
      if (each < MIN_SPAN) continue;

      for (let k = 0; k < n; k++) {
        const bit = pi % BIT_EVERY === BIT_EVERY - 1;
        const t = bit ? BITS[pi % BITS.length] : pool[pi % pool.length];
        pi += 1;
        /* the size that puts the word's NATURAL width near the slot,
           so textLength nudges it rather than smearing it */
        const f = Math.min(rowH * 0.86, each / (t.length * ADV));
        slots.push({
          x: x0 + k * (each + GAP) + each / 2,
          y: (r + 0.5) * rowH,
          w: each,
          f,
          t,
          tick: bit,
        });
      }
    }
  }

  if (!slots.length) return null;
  return { w: c.width, h: c.height, slots };
}
