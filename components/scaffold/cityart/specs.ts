/* ============================================================
   specs.ts — one skyline per industry route.

   HOW TO READ A LOT
     row  0 back / 1 middle / 2 front — the three ground depths
     at   the lot centre, in screen px from the middle of the frame
          (the frame is 1500 wide, so ±700 is the usable range)
     w,d  footprint along +x and +y in world units
     h    height in world units — CLAMPED by the generator so nothing
          can climb into the copy, whatever is written here
     n    count: columns, teeth, silos, pylons, benches, panels

   COMPOSITION RULES BAKED INTO EVERY SPEC
   1. The tallest hand-placed mass sits in the left or right third.
      The middle carries low blocks so the H1 above it breathes.
   2. Front row is ground furniture only — walls, gates, roads,
      boards, trees, kiosks. Nothing in row 2 is tall enough to
      collide with the proof rail.
   3. Each spec has at least one thing you can NAME at a glance. That
      is the whole point of drawing eleven cities instead of one.

   `fill` grows the generic back-row skyline around these lots:
     city   dense office skyline behind (the four financial pages)
     sparse a thin far horizon (industrial and campus pages)
     none   nothing behind at all
   ============================================================ */

import type { CitySpec } from "./city";

export type ArtKey =
  | "banking"
  | "nbfc"
  | "fintech"
  | "insurance"
  | "it-ites"
  | "bpo"
  | "healthcare-pharma"
  | "manufacturing"
  | "government-psu"
  | "education"
  | "energy-utilities";

export const CITY_SPECS: Record<ArtKey, CitySpec> = {
  /* A colonnaded bank hall left of centre, a glass tower far right,
     and a row of vault kiosks along the near kerb. */
  banking: {
    fill: "city",
    lots: [
      { t: "tower", row: 0, at: 352, h: 196, w: 56, d: 50 },
      { t: "slab", row: 0, at: 476, h: 132, w: 66, d: 58 },
      { t: "porticoHQ", row: 1, at: -310, h: 88 },
      { t: "slab", row: 1, at: 118, h: 74, w: 88, d: 66 },
      { t: "slab", row: 1, at: 288, h: 58, w: 76, d: 60 },
      { t: "low", row: 1, at: 452, h: 40 },
      { t: "vaults", row: 2, at: 356, n: 4 },
      { t: "road", row: 2, at: -150, w: 600, d: 34 },
      { t: "trees", row: 2, at: -560, n: 4, w: 200, r: 15 },
    ],
  },

  /* Branch offices with name boards, a market street of shopfronts,
     and one mid tower holding the left third. */
  nbfc: {
    fill: "city",
    lots: [
      { t: "tower", row: 0, at: -388, h: 148, w: 52, d: 48 },
      { t: "slab", row: 0, at: -252, h: 104, w: 70, d: 60 },
      { t: "slab", row: 1, at: -286, h: 84, w: 86, d: 66 },
      { t: "slab", row: 1, at: -104, h: 66, w: 74, d: 60 },
      { t: "signblock", row: 1, at: 138 },
      { t: "signblock", row: 1, at: 336, w: 70, d: 54, h: 30 },
      { t: "shops", row: 2, at: -318, n: 5 },
      { t: "road", row: 2, at: 268, w: 500, d: 32 },
      { t: "trees", row: 2, at: 574, n: 3, w: 150, r: 15 },
    ],
  },

  /* Antenna-topped glass towers, a louvred data hall, a dish, and the
     two cranes that say the district is still going up. */
  fintech: {
    fill: "city",
    cranes: 2,
    lots: [
      { t: "tower", row: 0, at: 306, h: 172, w: 52, d: 48 },
      { t: "tower", row: 0, at: 414, h: 140, w: 44, d: 42 },
      { t: "tower", row: 0, at: -168, h: 116, w: 50, d: 46 },
      { t: "datacentre", row: 1, at: -348 },
      { t: "dish", row: 1, at: 52 },
      { t: "slab", row: 1, at: 268, h: 72, w: 78, d: 62 },
      { t: "low", row: 2, at: 452, h: 24 },
      { t: "road", row: 2, at: -140, w: 620, d: 34 },
    ],
  },

  /* A domed head office right of centre, a three-block campus round a
     court on the left, agency boards on the kerb, a cross-topped
     clinic to finish the sector read. */
  insurance: {
    fill: "city",
    lots: [
      { t: "domeHall", row: 1, at: 312 },
      { t: "slab", row: 0, at: -404, h: 124, w: 78, d: 64 },
      { t: "slab", row: 0, at: -268, h: 92, w: 72, d: 60 },
      { t: "slab", row: 0, at: -132, h: 112, w: 72, d: 60 },
      { t: "clinic", row: 1, at: -424 },
      { t: "low", row: 1, at: -236, h: 38, w: 92, d: 70 },
      { t: "board", row: 2, at: -210 },
      { t: "board", row: 2, at: -40 },
      { t: "road", row: 2, at: 372, w: 460, d: 32 },
      { t: "trees", row: 2, at: -540, n: 3, w: 150, r: 15 },
    ],
  },

  /* Tech park: three stepped glass slabs, a glazed atrium drum, a
     see-through floorplate, an open parking deck and two cranes. */
  "it-ites": {
    fill: "city",
    cranes: 2,
    lots: [
      { t: "slab", row: 0, at: -398, h: 152, w: 96, d: 58 },
      { t: "slab", row: 0, at: -248, h: 126, w: 96, d: 58 },
      { t: "slab", row: 0, at: -98, h: 100, w: 96, d: 58 },
      { t: "atrium", row: 1, at: 168 },
      { t: "floorplate", row: 1, at: 420, w: 168, d: 88, h: 78 },
      { t: "tanks", row: 1, at: 292, n: 1, r: 9, h: 30 },
      { t: "parking", row: 2, at: -338 },
      { t: "road", row: 2, at: 210, w: 500, d: 32 },
      { t: "trees", row: 2, at: 564, n: 3, w: 150, r: 15 },
    ],
  },

  /* The floors ARE the picture: one wide transparent floorplate of
     desk rows, a dish mast beside it, a shift-bus canopy at the gate,
     and a tower behind holding the right third. */
  bpo: {
    fill: "city",
    lots: [
      { t: "tower", row: 0, at: 342, h: 166, w: 54, d: 48 },
      { t: "slab", row: 0, at: 468, h: 116, w: 66, d: 58 },
      { t: "floorplate", row: 1, at: -282, w: 208, d: 98, h: 102 },
      { t: "mast", row: 1, at: 206 },
      { t: "gate", row: 2, at: 78 },
      { t: "canopy", row: 2, at: 306 },
      { t: "road", row: 2, at: -318, w: 500, d: 32 },
      { t: "trees", row: 2, at: 550, n: 3, w: 150, r: 15 },
    ],
  },

  /* Hospital block with see-through ward floors, a helipad ring on the
     roof and an ambulance canopy at its foot; compound wall, boom gate
     and name board across the front; pharma plant behind — sheds,
     silos and a stack. */
  "healthcare-pharma": {
    fill: "sparse",
    lots: [
      { t: "hospital", row: 1, at: -286, h: 124 },
      { t: "shed", row: 0, at: 168, w: 112, d: 82, h: 40, n: 3 },
      { t: "tanks", row: 0, at: 344, n: 3, r: 15, h: 58 },
      { t: "chimneys", row: 0, at: 500, n: 2, r: 10, h: 205 },
      { t: "slab", row: 0, at: -486, h: 152, w: 70, d: 60 },
      { t: "slab", row: 0, at: -110, h: 84, w: 74, d: 60 },
      { t: "wall", row: 2, at: -566, d: 190, h: 14 },
      { t: "gate", row: 2, at: -330 },
      { t: "board", row: 2, at: -138, w: 52, h: 26 },
      { t: "low", row: 1, at: 296, h: 34, w: 84, d: 66 },
      { t: "low", row: 1, at: 58, h: 40, w: 96, d: 74 },
      { t: "road", row: 2, at: 300, w: 480, d: 32 },
    ],
  },

  /* Sawtooth sheds, a two-stack boiler house right of centre, a silo
     group, a gantry over the yard, boom gate and transformer bay. */
  manufacturing: {
    fill: "sparse",
    lots: [
      { t: "shed", row: 0, at: -430, w: 132, d: 92, h: 38, n: 4 },
      { t: "shed", row: 0, at: -232, w: 132, d: 92, h: 38, n: 4 },
      { t: "chimneys", row: 0, at: 286, n: 2, r: 11, h: 205 },
      { t: "shed", row: 1, at: -404, w: 120, d: 84, h: 34, n: 3 },
      { t: "gantry", row: 1, at: -108 },
      { t: "low", row: 1, at: 146, h: 36, w: 92, d: 72 },
      { t: "tanks", row: 1, at: 396, n: 3, r: 17, h: 56 },
      { t: "transformer", row: 2, at: 520, h: 74 },
      { t: "gate", row: 2, at: -238 },
      { t: "wall", row: 2, at: -470, d: 170, h: 14 },
      { t: "road", row: 2, at: 96, w: 460, d: 34 },
    ],
  },

  /* Domed secretariat with its colonnade, left of centre; flag mast
     and boom gate on the approach; PSU office blocks in two rows to
     the right, with the one tall block furthest out. */
  "government-psu": {
    fill: "sparse",
    lots: [
      { t: "domeHall", row: 1, at: -304, w: 150, d: 92, r: 38, h: 56 },
      { t: "slab", row: 0, at: 248, h: 104, w: 86, d: 66 },
      { t: "slab", row: 0, at: 384, h: 86, w: 74, d: 62 },
      { t: "tower", row: 0, at: 520, h: 156, w: 52, d: 48 },
      { t: "low", row: 1, at: 250, h: 44, w: 92, d: 70 },
      { t: "low", row: 1, at: 424, h: 38, w: 84, d: 66 },
      { t: "flag", row: 2, at: -86 },
      { t: "gate", row: 2, at: 62 },
      { t: "wall", row: 2, at: -546, d: 210, h: 15 },
      { t: "trees", row: 2, at: 190, n: 3, w: 150, r: 15 },
    ],
  },

  /* Clock tower and library on the left, hostel rows on the right,
     floodlight pylons standing over an empty ground, gate at the
     approach. */
  education: {
    fill: "sparse",
    lots: [
      { t: "clockTower", row: 1, at: -344, h: 235 },
      { t: "library", row: 1, at: -152, h: 56 },
      { t: "hostels", row: 0, at: 306, n: 3, w: 48, d: 52, h: 48 },
      { t: "hostels", row: 0, at: 574, n: 2, w: 48, d: 52, h: 42 },
      { t: "floodlights", row: 1, at: 318, n: 2, h: 92, w: 320 },
      { t: "slab", row: 0, at: -472, h: 148, w: 76, d: 62 },
      { t: "slab", row: 0, at: -196, h: 92, w: 70, d: 58 },
      { t: "oval", row: 2, at: 318, r: 66 },
      { t: "gate", row: 2, at: -344 },
      { t: "trees", row: 2, at: -566, n: 4, w: 180, r: 15 },
      { t: "road", row: 2, at: -10, w: 380, d: 30 },
    ],
  },

  /* Four lattice pylons marching across the middle, cooling towers and
     a stack on the left, three turbines on the right, a switchyard and
     a solar bench in front. Nothing here is an office. */
  "energy-utilities": {
    fill: "sparse",
    lots: [
      { t: "cooling", row: 0, at: -372, n: 2, r: 33, h: 132 },
      { t: "chimneys", row: 0, at: -158, n: 1, r: 10, h: 205 },
      { t: "turbines", row: 0, at: 434, n: 3, w: 300, h: 158 },
      { t: "pylons", row: 1, at: -70, n: 4, w: 580, h: 150 },
      { t: "substation", row: 2, at: 140, w: 120, d: 74 },
      { t: "solar", row: 1, at: -430, w: 186, d: 78, n: 3, r: 5 },
      { t: "shed", row: 0, at: -560, w: 108, d: 78, h: 36, n: 3 },
      { t: "road", row: 2, at: 486, w: 420, d: 30 },
    ],
  },
};
