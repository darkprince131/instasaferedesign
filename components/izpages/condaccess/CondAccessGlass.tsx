"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ACESFilmicToneMapping,
  AmbientLight,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  Plane,
  Raycaster,
  SRGBColorSpace,
  Scene,
  Shape,
  ShapeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/* ============================================================
   CondAccessGlass — A WHOLE TENANT IN GLASS, AND THEN IN PIECES.

   A section of its own, roughly a third of the way down
   /conditional-access. A company's working day is printed onto thick
   glass shards: the applications it runs, the people signed in to
   them, an inbox, an open message, the week. The slab leans toward the
   cursor and the shard under the pointer lifts and tips. Scroll into
   it, or click it, and the whole thing comes apart.

   ------------------------------------------------------------
   IT USED TO BE THE HERO AND IT WAS WRONG THERE. A hero has to carry
   a headline, a lead paragraph and two buttons, and all of that sat on
   top of the glass hiding the thing it was introducing. Moved down the
   page it gets the full width and the full height to itself, nothing
   is printed over it, and the break can take the whole band.

   ------------------------------------------------------------
   IT IS A SCENE, NOT A SECOND SIGNATURE INTERACTIVE. The placement
   rule says one operable interactive per page and the gate at #gate is
   still it. Nothing here is behind a click: the break fires on scroll
   by itself, clicking only brings it forward, and the argument it
   dramatises is written in prose at #gap either way.

   ------------------------------------------------------------
   BOTH THEMES, FOR REAL. The first version pinned the band dark in
   both, which left a black slab sitting in the middle of a paper page
   looking like a different website. Paper gets pale frosted glass with
   dark ink printed on it, a warm glow instead of the lavender, and a
   wash rather than a bloom when it breaks. Every colour in here comes
   in a pair and is chosen by `theme`.

   ------------------------------------------------------------
   THE CANVAS IS TRANSPARENT, so the alert is CSS underneath it rather
   than a second render target. Cheaper, themeable from --deny, and it
   lets the wash spread past the slab into the whole band.
   ============================================================ */

type Phase = "idle" | "breaking" | "broken" | "restoring";
type Theme = "dark" | "paper";

/* EVERY COLOUR IN HERE COMES IN A PAIR. Paper is not the dark band
   lightened: the glass is pale and frosted rather than smoked, the ink
   printed on it is dark, iridescence comes most of the way down
   (an oil-slick sheen on white glass reads as a bug), the environment
   is pushed up because pale glass lives on its reflections, and the
   pointer glow is warm instead of lavender.

   The alert cannot be an additive glow on paper, because adding light
   to a light surface cannot make it look wrong. Both themes tint the
   glass itself toward their own red instead. */
type Pal = {
  glass: number;
  glassAlarm: number;
  ink: (a: number) => string;
  hot: string;
  dot: string;
  glow: string;
  irid: number;
  rough: number;
  clearcoat: number;
  envScene: number;
  envMat: number;
  key: number;
  keyI: number;
  amb: number;
  ambI: number;
  exposure: number;
  glowAmt: number;
};

const PAL: Record<Theme, Pal> = {
  dark: {
    glass: 0x17171b,
    glassAlarm: 0x2b1016,
    ink: (a) => `rgba(236,236,242,${a})`,
    hot: "rgba(255,92,114,0.95)",
    dot: "#ff6a2c",
    glow: "#8a6cff",
    irid: 0.55,
    rough: 0.36,
    clearcoat: 0.7,
    envScene: 0.42,
    envMat: 1,
    key: 0xdfe7ff,
    keyI: 1.5,
    amb: 0x3a3f52,
    ambI: 0.4,
    exposure: 1,
    glowAmt: 0.16,
  },
  paper: {
    /* BRIGHTER THAN THE FIELD BEHIND IT. The first paper pass made the
       glass #e6e4de against a #f2f1ec field, so the shards were darker
       than the ground they floated on, the gaps between them
       disappeared and the whole slab read as one flat panel. Pale
       objects on a deeper ground is what gives paper its cuts; the
       field is darkened to match in condaccess-glass.css. */
    glass: 0xf8f7f3,
    glassAlarm: 0xf6d2d4,
    ink: (a) => `rgba(24,22,18,${a})`,
    hot: "rgba(166,32,52,0.95)",
    dot: "#f2480a",
    glow: "#ffc9a3",
    irid: 0.2,
    rough: 0.22,
    clearcoat: 0.95,
    envScene: 1.15,
    envMat: 1.45,
    key: 0xffffff,
    keyI: 1.9,
    amb: 0xffffff,
    ambI: 0.55,
    exposure: 1.08,
    glowAmt: 0.1,
  },
};

/* ── the cut, in panel-normalised coordinates (x right, y down) ──
   Mirrors the proportions of the reference but with the hero cell
   widened to 42-46%, because ours has to hold a headline, a lead
   paragraph and two buttons rather than one word. */
const CUT = {
  tAB: 0.5,
  tBC: 0.7,
  tCE: 0.88,
  bAD: 0.54,
  bDE: 0.8,
  J0: [0.52, 0.7],
  J1: [0.66, 0.52],
  J2: [0.82, 0.4],
} as const;

/* WHERE EACH PIECE OF THE APP IS PAINTED, as fractions of the panel.
   These have to agree with CUT or the inbox ends up printed on the
   shard the headline sits on, which is exactly what the first build
   did. Fractions rather than a fixed 1730-pixel grid, so the two can
   never drift apart again. */
const ZONE = {
  calm: 0.54, // cell A: the applications and the people signed in
  apps: [0.045, 0.47],
  inbox: [0.545, 0.685],
  message: [0.715, 0.865],
  week: [0.575, 0.78],
  shared: [0.9, 0.985],
} as const;

/* PORTRAIT IS ITS OWN CUT, not the landscape one turned on its side.
   Transposing the points moves the cuts but not the printed app, so
   the inbox ends up behind the headline. A tall panel wants sloped
   horizontal bands: the copy takes the top two cells and each band
   below carries one part of the app. */
const PCUT = {
  m: 0.58, // where the top band splits, on the top edge
  l: [0.44, 0.66, 0.85],
  r: [0.5, 0.7, 0.88],
  j: [0.54, 0.47],
} as const;

/* These bands were squeezed into the bottom third while the hero copy
   sat over the top of the band. Nothing is printed over the glass any
   more, so the whole panel is the picture again: applications and
   people up top, then the inbox, the message and the week. */
const PZONE = {
  calm: 0.46,
  inbox: [0.49, 0.64],
  message: [0.69, 0.82],
  week: [0.86, 0.98],
} as const;

type Pt = [number, number];

/** The five cells, as lists of panel-normalised points. */
function cells(t: number, push: { x: number; y: number; on: number }): Pt[][] {
  /* every point drifts on its own slow sine, so the cuts breathe */
  const d = (i: number, amp: number, period: number) =>
    Math.sin(t / period + i * 1.7) * amp;

  const tAB: Pt = [CUT.tAB + d(0, 0.022, 4.1), 0];
  const tBC: Pt = [CUT.tBC + d(1, 0.02, 5.3), 0];
  const tCE: Pt = [CUT.tCE + d(2, 0.016, 3.7), 0];
  const bAD: Pt = [CUT.bAD + d(3, 0.022, 4.7), 1];
  const bDE: Pt = [CUT.bDE + d(4, 0.02, 6.1), 1];
  const J0: Pt = [CUT.J0[0] + d(5, 0.026, 3.3), CUT.J0[1] + d(6, 0.038, 4.9)];
  const J1: Pt = [CUT.J1[0] + d(7, 0.026, 5.9), CUT.J1[1] + d(8, 0.038, 4.3)];
  const J2: Pt = [CUT.J2[0] + d(9, 0.024, 4.4), CUT.J2[1] + d(10, 0.034, 6.6)];

  const all: Pt[] = [tAB, tBC, tCE, bAD, bDE, J0, J1, J2];
  /* the cell under the cursor grows: points near the pointer are
     nudged away from it, so the cut opens around what is hovered */
  if (push.on > 0.001) {
    for (const p of all) {
      const dx = p[0] - push.x;
      const dy = p[1] - push.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.6 && dist > 0.0001) {
        const k = (1 - dist / 0.6) * 0.05 * push.on;
        p[0] += (dx / dist) * k;
        p[1] += (dy / dist) * k;
      }
    }
  }

  const TL: Pt = [0, 0];
  const TR: Pt = [1, 0];
  const BL: Pt = [0, 1];
  const BR: Pt = [1, 1];

  return [
    [TL, tAB, J0, bAD, BL], // A — the hero cell, under the copy
    [tAB, tBC, J1, J0], // B — inbox rows
    [tBC, tCE, J2, J1], // C — the open message
    [J0, J1, J2, bDE, bAD], // D — calendar strip
    [tCE, TR, BR, bDE, J2], // E — shared drives rail
  ];
}

/** The portrait cut: two calm cells on top, three sloped bands below. */
function cellsPortrait(t: number): Pt[][] {
  const d = (i: number, amp: number, period: number) =>
    Math.sin(t / period + i * 1.7) * amp;

  const m: Pt = [PCUT.m + d(0, 0.02, 4.1), 0];
  const j: Pt = [PCUT.j[0] + d(1, 0.02, 5.2), PCUT.j[1] + d(2, 0.024, 4.4)];
  const L = PCUT.l.map((v, i) => [0, v + d(3 + i, 0.018, 4.6 + i)] as Pt);
  const R = PCUT.r.map((v, i) => [1, v + d(6 + i, 0.018, 5.4 + i)] as Pt);

  return [
    [[0, 0], m, j, L[0]], // A1 — calm, under the copy
    [m, [1, 0], R[0], j], // A2 — calm
    [L[0], j, R[0], R[1], L[1]], // B — inbox
    [L[1], R[1], R[2], L[2]], // C — the message
    [L[2], R[2], [1, 1], [0, 1]], // D — the week
  ];
}

/** A rounded polygon as a three Shape, in panel pixels. */
function roundedShape(pts: Pt[], w: number, h: number, inset: number, r: number): Shape {
  const P = pts.map(([x, y]) => new Vector2(x * w - w / 2, h / 2 - y * h));

  /* inset the outline by half the gap so neighbours sit apart */
  if (inset > 0) {
    const c = new Vector2();
    for (const p of P) c.add(p);
    c.divideScalar(P.length);
    for (const p of P) {
      const v = p.clone().sub(c);
      const len = v.length() || 1;
      p.sub(v.multiplyScalar(inset / len));
    }
  }

  const s = new Shape();
  const n = P.length;
  for (let i = 0; i < n; i++) {
    const prev = P[(i - 1 + n) % n];
    const cur = P[i];
    const next = P[(i + 1) % n];

    const v1 = prev.clone().sub(cur);
    const v2 = next.clone().sub(cur);
    const l1 = v1.length() || 1;
    const l2 = v2.length() || 1;
    const rr = Math.min(r, l1 / 2.2, l2 / 2.2);

    const a = cur.clone().add(v1.multiplyScalar(rr / l1));
    const b = cur.clone().add(v2.multiplyScalar(rr / l2));

    if (i === 0) s.moveTo(a.x, a.y);
    else s.lineTo(a.x, a.y);
    s.quadraticCurveTo(cur.x, cur.y, b.x, b.y);
  }
  s.closePath();
  return s;
}

/** Rounded rectangle path. ctx.roundRect is well supported now, but a
    canvas painter throwing on an older engine would take the whole
    section down, and this is six lines. */
function roundRect(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

/* ── the printed app ─────────────────────────────────────────
   One canvas of the whole panel, drawn in code. Greys, one orange
   dot, no logos and no real brands. */
function paintApp(
  c: HTMLCanvasElement,
  w: number,
  h: number,
  dpr: number,
  alarm: number,
  portrait: boolean,
  pal: Pal
) {
  c.width = Math.max(1, Math.round(w * dpr));
  c.height = Math.max(1, Math.round(h * dpr));
  const g = c.getContext("2d");
  if (!g || w < 1 || h < 1) return;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);

  /* type scales with the panel, positions are fractions of it */
  const S = w / 1730;
  const px = (n: number) => n * S;
  const X = (f: number) => f * w;
  const Y = (f: number) => f * h;
  const ink = pal.ink;
  const hot = alarm > 0.35 ? pal.hot : null;

  g.textBaseline = "alphabetic";
  const label = (t: string, x: number, y: number) => {
    g.fillStyle = ink(0.32);
    g.font = `${px(12)}px ui-monospace, "Geist Mono", monospace`;
    g.fillText(t, x, y);
  };

  /* ── cell A: WHAT THE TENANT IS. The applications the company runs
     and the people currently signed in to them. This shard used to be
     painted empty because the hero copy sat on it; now that the glass
     has a section to itself it carries the part of the picture that
     makes the break mean something, which is that all of this is one
     credential away. ─────────────────────────────────────────────── */
  const ax = portrait ? X(0.07) : X(ZONE.apps[0]);
  const aw = portrait ? X(0.86) : X(ZONE.apps[1]) - ax;

  const APPS = [
    "Outlook",
    "Teams",
    "SharePoint",
    "OneDrive",
    "Power BI",
    "Admin centre",
  ];
  const PEOPLE: [string, string, string][] = [
    ["PS", "Priya S", "Finance"],
    ["AJ", "Alen Joseph", "Infrastructure"],
    ["NV", "Neha V", "Regional sales"],
    ["AM", "Arjun M", "Partner engineer"],
    ["SS", "Sophia S", "New starter"],
  ];

  const cols = portrait ? 3 : 2;
  const rowsN = portrait ? 2 : 3;
  const tileW = (aw - px(10) * (cols - 1)) / cols;
  const tileH = portrait ? Y(0.07) : Y(0.082);
  let ay = portrait ? Y(0.1) : Y(0.12);

  label("APPLICATIONS", ax, ay - px(20));
  for (let i = 0; i < cols * rowsN && i < APPS.length; i++) {
    const tx = ax + (i % cols) * (tileW + px(10));
    const ty = ay + Math.floor(i / cols) * (tileH + px(10));
    g.strokeStyle = ink(0.1);
    g.lineWidth = 1;
    roundRect(g, tx, ty, tileW, tileH, px(6));
    g.stroke();
    /* a small mark, then the name, the way a launcher tile reads */
    g.fillStyle = i === 0 && hot ? hot : ink(0.17);
    roundRect(g, tx + px(12), ty + tileH / 2 - px(8), px(16), px(16), px(4));
    g.fill();
    g.fillStyle = ink(0.68);
    g.font = `${px(12.5)}px "Geist", system-ui, sans-serif`;
    g.fillText(APPS[i], tx + px(38), ty + tileH / 2 + px(4.5));
  }

  ay += rowsN * (tileH + px(10)) + px(34);
  label(hot ? "SIGNED IN  ·  1 UNMANAGED" : "SIGNED IN", ax, ay - px(16));
  const peopleN = portrait ? 3 : PEOPLE.length;
  for (let i = 0; i < peopleN; i++) {
    const [ini, name, role] = PEOPLE[i];
    const ry = ay + i * px(44);
    const bad = hot && i === 3; /* the partner engineer is the way in */

    g.fillStyle = bad ? hot : ink(0.12);
    g.beginPath();
    g.arc(ax + px(13), ry + px(8), px(13), 0, Math.PI * 2);
    g.fill();
    g.fillStyle = bad ? ink(0.02) : ink(0.6);
    g.font = `600 ${px(10)}px "Geist", system-ui, sans-serif`;
    const iw2 = g.measureText(ini).width;
    g.fillText(ini, ax + px(13) - iw2 / 2, ry + px(12));

    g.fillStyle = bad && hot ? hot : ink(0.72);
    g.font = `500 ${px(12.5)}px "Geist", system-ui, sans-serif`;
    g.fillText(name, ax + px(34), ry + px(6));
    g.fillStyle = ink(0.34);
    g.font = `${px(10.5)}px ui-monospace, "Geist Mono", monospace`;
    g.fillText(role, ax + px(34), ry + px(21));

    g.fillStyle = bad && hot ? hot : ink(0.2);
    g.beginPath();
    g.arc(ax + aw - px(6), ry + px(8), px(3), 0, Math.PI * 2);
    g.fill();
  }

  /* ── cell B: inbox rows ─────────────────────────────────────── */
  const ix = portrait ? X(0.07) : X(ZONE.inbox[0]);
  const iw = portrait ? X(0.86) : X(ZONE.inbox[1]) - ix;
  let y = portrait ? Y(PZONE.inbox[0]) + px(26) : Y(0.1);
  label("INBOX", ix, y - px(22));
  y += px(34);

  const rows = [
    ["Finance", "Q3 close, signed workpapers", "09:41", true],
    ["Payroll", "October run, approval needed", "09:12", false],
    ["Legal", "Master services agreement v4", "08:58", false],
    ["Service Desk", "Your enrolment expires", "08:30", false],
    ["Board", "Papers for Thursday", "Yesterday", false],
  ] as const;

  for (const [who, subj, when, unread] of rows) {
    g.fillStyle = unread && hot ? hot : ink(unread ? 0.9 : 0.6);
    g.font = `600 ${px(14)}px "Geist", system-ui, sans-serif`;
    g.fillText(who, ix, y);

    g.fillStyle = ink(0.28);
    g.font = `${px(11)}px ui-monospace, "Geist Mono", monospace`;
    const ww = g.measureText(when).width;
    g.fillText(when, ix + iw - ww, y);

    g.fillStyle = ink(unread ? 0.64 : 0.38);
    g.font = `${px(12.5)}px "Geist", system-ui, sans-serif`;
    g.fillText(subj, ix, y + px(20));

    if (unread) {
      g.fillStyle = hot ?? "#ff6a2c";
      g.beginPath();
      g.arc(ix - px(14), y - px(5), px(3.4), 0, Math.PI * 2);
      g.fill();
    }

    g.strokeStyle = ink(0.07);
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(ix, y + px(38));
    g.lineTo(ix + iw, y + px(38));
    g.stroke();
    y += px(68);
    /* the portrait band only has room for three */
    if (portrait && y > Y(PZONE.inbox[1])) break;
  }

  /* ── cell C: the open message. A narrow upper-right wedge, so
     this is a header and a few lines, not a reading pane. ─────── */
  const mx = portrait ? X(0.07) : X(ZONE.message[0]);
  const mw = portrait ? X(0.86) : X(ZONE.message[1]) - mx;
  let my = portrait ? Y(PZONE.message[0]) + px(26) : Y(0.1);
  label("MESSAGE", mx, my - px(22));
  my += px(14);

  g.fillStyle = ink(0.88);
  g.font = `600 ${px(18)}px "Geist", system-ui, sans-serif`;
  g.fillText("Q3 close", mx, my);
  my += px(26);

  g.fillStyle = ink(0.3);
  g.font = `${px(11)}px ui-monospace, "Geist Mono", monospace`;
  g.fillText("finance@  ·  4 attachments", mx, my);
  my += px(28);

  g.fillStyle = ink(0.4);
  for (const lw of portrait ? [1, 0.92, 0.6] : [1, 0.92, 0.97, 0.66, 0.88]) {
    g.fillRect(mx, my, mw * lw, px(5.5));
    my += px(17);
  }

  my += px(12);
  g.strokeStyle = hot ?? ink(0.16);
  g.lineWidth = 1;
  g.strokeRect(mx, my, mw * 0.82, px(34));
  g.fillStyle = hot ?? ink(0.54);
  g.font = `${px(11.5)}px "Geist", system-ui, sans-serif`;
  g.fillText("workpapers-final.xlsx", mx + px(12), my + px(22));

  /* ── cell D: the week, across the lower middle ──────────────── */
  const cx = portrait ? X(0.07) : X(ZONE.week[0]);
  const cwAll = portrait ? X(0.86) : X(ZONE.week[1]) - cx;
  const cy = portrait ? Y(PZONE.week[0]) : Y(0.78);
  const colW = cwAll / 5;
  label("THIS WEEK", cx, cy - px(20));
  for (let d = 0; d < 5; d++) {
    const colX = cx + d * colW;
    g.strokeStyle = ink(0.08);
    g.lineWidth = 1;
    g.strokeRect(colX, cy, colW - px(14), Y(portrait ? 0.1 : 0.17));
    g.fillStyle = ink(0.28);
    g.font = `${px(10)}px ui-monospace, "Geist Mono", monospace`;
    g.fillText(["MON", "TUE", "WED", "THU", "FRI"][d], colX + px(8), cy + px(18));
    for (const b of [[1], [0, 2], [1], [0, 1, 2], [2]][d]) {
      g.fillStyle = d === 3 && b === 1 && hot ? hot : ink(0.14);
      const bh = Y(portrait ? 0.022 : 0.042);
      g.fillRect(colX + px(8), cy + px(26) + b * (bh + px(5)), colW - px(30), bh);
    }
  }

  /* ── cell E: the shared-drive rail. Landscape only: the portrait
     cut has four bands and no right-hand column to put it in. ────── */
  if (portrait) return;
  const ex = X(ZONE.shared[0]);
  const ew = X(ZONE.shared[1]) - ex;
  let ey = Y(0.1);
  label("SHARED", ex, ey);
  ey += px(32);
  for (const name of ["Finance", "Board", "Legal", "People", "Treasury", "Archive 2019"]) {
    g.fillStyle = ink(0.48);
    g.font = `${px(12)}px "Geist", system-ui, sans-serif`;
    g.fillText(name, ex, ey);
    g.strokeStyle = ink(0.07);
    g.beginPath();
    g.moveTo(ex, ey + px(13));
    g.lineTo(ex + ew, ey + px(13));
    g.stroke();
    ey += px(40);
  }
}

/** The app's title bar, printed on the nav slab. */
function paintBar(c: HTMLCanvasElement, w: number, h: number, dpr: number, alarm: number, pal: Pal) {
  c.width = Math.max(1, Math.round(w * dpr));
  c.height = Math.max(1, Math.round(h * dpr));
  const g = c.getContext("2d");
  if (!g || w < 1 || h < 1) return;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);

  const S = w / 1730;
  const px = (n: number) => n * S;
  const ink = pal.ink;
  const mid = h / 2;

  for (let i = 0; i < 3; i++) {
    g.fillStyle = ink(0.16);
    g.beginPath();
    g.arc(px(34) + i * px(22), mid, px(5.5), 0, Math.PI * 2);
    g.fill();
  }

  g.fillStyle = ink(0.72);
  g.font = `500 ${px(14)}px "Geist", system-ui, sans-serif`;
  g.fillText("Mail", px(124), mid + px(5));

  g.fillStyle = ink(0.3);
  g.font = `${px(12)}px ui-monospace, "Geist Mono", monospace`;
  g.fillText("outlook.office.com  ·  yourcompany.com", px(186), mid + px(5));

  const label = alarm > 0.5 ? "UNMANAGED DEVICE" : "SIGNED IN";
  g.fillStyle = alarm > 0.5 ? pal.hot : ink(0.34);
  g.font = `${px(11.5)}px ui-monospace, "Geist Mono", monospace`;
  const tw = g.measureText(label).width;
  g.fillText(label, w - px(40) - tw, mid + px(4));
}

/* ── per-piece runtime state ─────────────────────────────────── */
type Piece = {
  id: number;
  isBar: boolean;
  mesh: Mesh;
  print: Mesh;
  mat: MeshPhysicalMaterial;
  printMat: MeshBasicMaterial;
  /** hover springs */
  lift: number;
  liftV: number;
  tipX: number;
  tipY: number;
  hot: number;
  /** where this piece sits when nothing has happened to it */
  baseX: number;
  baseY: number;
  /** shatter */
  dir: Vector3;
  spin: Vector3;
  delay: number;
};

const DEG = Math.PI / 180;

export function CondAccessGlass({
  theme,
  phase,
  onPhase,
  onReady,
}: {
  /** The parent remounts on change (key={theme}), so this is read once
      at mount and the whole scene is rebuilt rather than re-tinted. */
  theme: Theme;
  phase: Phase;
  onPhase: (p: Phase) => void;
  /** fires once the context exists, so the static slab can stand down */
  onReady: () => void;
}) {
  const host = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef<Phase>(phase);
  phaseRef.current = phase;
  const onPhaseRef = useRef(onPhase);
  onPhaseRef.current = onPhase;
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  /* set only on the reduced-motion path, where there is no frame loop
     to notice that the phase changed */
  const staticDraw = useRef<(() => void) | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pal = PAL[theme];
    const baseGlass = new Color(pal.glass);
    const alarmGlass = new Color(pal.glassAlarm);

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      /* no context: the static slab under this stays up and the band
         still reads. Nothing on the page was behind the glass. */
      return;
    }
    onReadyRef.current();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = pal.exposure;
    el.appendChild(renderer.domElement);
    renderer.domElement.className = "cgh-canvas";

    const scene = new Scene();
    const camera = new PerspectiveCamera(30, 1, 1, 8000);

    const pmrem = new PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = pal.envScene;

    const key = new DirectionalLight(pal.key, pal.keyI);
    key.position.set(-1, 1.4, 1.2);
    scene.add(key, new AmbientLight(pal.amb, pal.ambI));

    const root = new Group();
    scene.add(root);

    /* shared glow uniforms, injected into every glass program */
    const uGlowPos = { value: new Vector3(0, 0, 0) };
    const uGlowAmt = { value: 0 };
    const uGlowCol = { value: new Color(pal.glow) };
    const uGlowR = { value: 300 };

    const makeGlass = () => {
      const m = new MeshPhysicalMaterial({
        color: pal.glass,
        roughness: pal.rough,
        metalness: 0,
        clearcoat: pal.clearcoat,
        clearcoatRoughness: 0.12,
        specularIntensity: 0.7,
        iridescence: pal.irid,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [250, 650],
        envMapIntensity: pal.envMat,
        transparent: true,
      });
      m.onBeforeCompile = (shader) => {
        shader.uniforms.uGlowPos = uGlowPos;
        shader.uniforms.uGlowAmt = uGlowAmt;
        shader.uniforms.uGlowCol = uGlowCol;
        shader.uniforms.uGlowR = uGlowR;
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec3 vGPos;")
          .replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\nvGPos = (modelMatrix * vec4(transformed, 1.0)).xyz;"
          );
        shader.fragmentShader = shader.fragmentShader
          .replace(
            "#include <common>",
            "#include <common>\nvarying vec3 vGPos;\nuniform vec3 uGlowPos;\nuniform float uGlowAmt;\nuniform vec3 uGlowCol;\nuniform float uGlowR;"
          )
          .replace(
            "#include <tonemapping_fragment>",
            "float dG = distance(vGPos, uGlowPos);\nfloat fG = exp(-1.6 * pow(dG / max(uGlowR, 1.0), 2.0));\ngl_FragColor.rgb += uGlowCol * uGlowAmt * fG;\n#include <tonemapping_fragment>"
          );
      };
      return m;
    };

    /* the two printed canvases */
    const appCanvas = document.createElement("canvas");
    const barCanvas = document.createElement("canvas");
    const appTex = new CanvasTexture(appCanvas);
    const barTex = new CanvasTexture(barCanvas);
    appTex.colorSpace = SRGBColorSpace;
    barTex.colorSpace = SRGBColorSpace;

    const pieces: Piece[] = [];
    for (let i = 0; i < 6; i++) {
      const mat = makeGlass();
      const mesh = new Mesh(undefined, mat);
      const printMat = new MeshBasicMaterial({
        map: i === 5 ? barTex : appTex,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        toneMapped: false,
      });
      const print = new Mesh(undefined, printMat);
      mesh.add(print);
      root.add(mesh);
      pieces.push({
        id: i,
        isBar: i === 5,
        mesh,
        print,
        mat,
        printMat,
        lift: 0,
        liftV: 0,
        tipX: 0,
        tipY: 0,
        hot: 0,
        baseX: 0,
        baseY: 0,
        dir: new Vector3(),
        spin: new Vector3(),
        delay: 0,
      });
    }

    /* ── geometry, rebuilt as the cuts breathe ───────────────── */
    let W = 0;
    let H = 0;
    let S = 1;
    let panelW = 0;
    let panelH = 0;
    let panelTop = 0;
    let barW = 0;
    let barH = 0;
    let barTop = 0;
    let portrait = false;

    const pointer = { x: 0, y: 0, inside: false, nx: 0.5, ny: 0.5 };
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const push = { x: 0.5, y: 0.5, on: 0 };

    function layout() {
      const r = el!.getBoundingClientRect();
      /* A ResizeObserver fires once before the band has been laid out.
         Taking that measurement gave a block 31px WIDE OF NEGATIVE,
         a negative scale, and a thrown arc() with a negative radius
         before a single frame had rendered. Nothing is measured until
         the element is genuinely on the page. */
      if (r.width < 320 || r.height < 240) return;
      W = r.width;
      H = r.height;
      /* 720 EXACTLY, because that is where condaccess-glass.css
         switches the copy to full width and turns on the scrim. When
         this said 820 the band between the two got the portrait cut
         with no scrim and the headline sat on a bright shard. */
      portrait = W < 720;

      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.position.z = H / 2 / Math.tan((30 * DEG) / 2);
      camera.updateProjectionMatrix();

      const mx = portrait ? 16 : W * 0.055;
      const my = portrait ? 16 : H * 0.085;
      const blockW = W - mx * 2;
      const blockH = H - my * 2;
      S = blockW / 1730;
      uGlowR.value = 300 * S;

      barH = blockH * 0.108;
      barW = blockW;
      barTop = blockH / 2 - barH / 2;

      panelW = blockW;
      panelH = blockH - barH - 14;
      panelTop = blockH / 2 - barH - 14 - panelH / 2;

      paintApp(appCanvas, panelW, panelH, Math.min(devicePixelRatio, 2) * 1.2, alarm, portrait, pal);
      paintBar(barCanvas, barW, barH, Math.min(devicePixelRatio, 2) * 1.2, alarm, pal);
      appTex.needsUpdate = true;
      barTex.needsUpdate = true;
      build(clock, true);
    }

    function uvFor(geo: ShapeGeometry, w: number, h: number) {
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        uv.setXY(i, (x + w / 2) / w, (y + h / 2) / h);
      }
      uv.needsUpdate = true;
    }

    /* EVERY PIECE IS RECENTRED ON ITS OWN CENTROID. Built straight from
       the shape, a cell's vertices carry their position inside the
       panel, so the mesh origin sits at the panel centre and a hover
       tip swings the shard around the middle of the slab instead of
       around itself. The geometry is translated to its own centre and
       the offset moves to mesh.position, which is also what makes the
       shatter directions mean anything. */
    function shapePiece(
      p: Piece,
      shape: Shape,
      texW: number,
      texH: number,
      topY: number,
      depth: number,
      force: boolean,
      index: number
    ) {
      const geo = new ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: 2.6 * S,
        bevelSize: 2.6 * S,
        bevelSegments: 3,
        curveSegments: 6,
      });
      geo.computeBoundingBox();
      const bb = geo.boundingBox!;
      const cx = (bb.max.x + bb.min.x) / 2;
      const cy = (bb.max.y + bb.min.y) / 2;
      geo.translate(-cx, -cy, 0);
      p.mesh.geometry?.dispose();
      p.mesh.geometry = geo;
      p.baseX = cx;
      p.baseY = topY + cy;

      const pg = new ShapeGeometry(shape, 6);
      uvFor(pg, texW, texH); /* UVs from the untranslated coords */
      pg.translate(-cx, -cy, 0);
      p.print.geometry?.dispose();
      p.print.geometry = pg;
      p.print.position.set(0, 0, depth + 2.6 * S + 0.6);

      if (force) {
        p.dir.set(cx, cy - texH * 0.1, 0).normalize();
        p.spin.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
        p.delay = index * 0.028;
      }
    }

    function build(t: number, force = false) {
      const list = portrait ? cellsPortrait(t) : cells(t, push);
      const gap = 14 * S;
      const r = 20 * S;
      const depth = 13 * S;

      for (let i = 0; i < 5; i++) {
        const shape = roundedShape(list[i], panelW, panelH, gap / 2, r);
        shapePiece(pieces[i], shape, panelW, panelH, panelTop, depth, force, i + 1);
      }

      /* the title bar goes first in the shatter, so it has no delay */
      const barShape = roundedShape(
        [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ],
        barW,
        barH,
        gap / 2,
        Math.min(r, barH / 3)
      );
      shapePiece(pieces[5], barShape, barW, barH, barTop, depth, force, 0);
      /* straight up and the bar just comes back down into frame, which
         put a sliver across the reveal copy. It leaves to one side. */
      if (force) pieces[5].dir.set(0.38, 0.92, 0).normalize();
    }

    /* ── pointer ─────────────────────────────────────────────── */
    const ray = new Raycaster();
    const ndc = new Vector2();
    const zPlane = new Plane(new Vector3(0, 0, 1), 0);
    const hitPt = new Vector3();
    let hovered = -1;

    const onMove = (e: PointerEvent) => {
      const r = el!.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.inside =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= r.width && pointer.y <= r.height;
      pointer.nx = pointer.x / r.width;
      pointer.ny = pointer.y / r.height;
      tilt.tx = (pointer.nx - 0.5) * 2 * 7 * DEG - 1.2 * DEG;
      tilt.ty = -((pointer.ny - 0.5) * 2) * 5.5 * DEG + 0.8 * DEG;
    };
    const onLeave = () => {
      pointer.inside = false;
      tilt.tx = -1.2 * DEG;
      tilt.ty = 0.8 * DEG;
    };
    /* CLICKING THE GLASS BREAKS IT. It is not a gate: the scroll
       trigger in the section fires this by itself anyway, and clicking
       only brings it forward. */
    const onDown = () => {
      if (phaseRef.current === "idle") onPhaseRef.current("breaking");
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    /* ── loop ────────────────────────────────────────────────── */
    let raf = 0;
    let clock = 0;
    let last = performance.now();
    let rebuildAcc = 0;
    let alarm = 0;
    let shatter = 0;
    let running = true;

    const ro = new ResizeObserver(() => layout());
    ro.observe(el);

    /* pause when the band is off screen: this is a hero, and a hero
       that keeps a GPU busy after the reader has scrolled past it is
       just a battery bug with good lighting */
    let onScreen = true;
    const io = new IntersectionObserver((es) => {
      onScreen = es[0]?.isIntersecting ?? true;
    });
    io.observe(el);

    layout();

    /* ── where a shard sits, for a given shatter ────────────────
       FACTORED OUT OF THE LOOP so the animated path and the single
       static frame cannot disagree. They used to be the same code
       written once, inside `tick`, which meant the reduced-motion path
       had no way to reach it at all: see the `reduced` branch below. */
    const placePieces = (s: number, ph: Phase) => {
      for (const p of pieces) {
        /* staggered and eased. Going out is ease-in cubic: the slab
           holds for a beat and then goes. Coming back is ease-out-back
           inverted, so each piece slightly overshoots its slot and
           settles, which is what makes the reassembly read as pieces
           landing rather than a video played backwards. */
        const local = Math.max(0, Math.min(1, (s - p.delay) / (1 - p.delay || 1)));
        const fly = ph === "restoring" ? 1 - easeOutBack(1 - local) : local * local * local;
        const dist = (420 + p.id * 76) * S;

        /* THE Z PUSH IS SMALL ON PURPOSE. The obvious reading of "fly
           toward the camera" throws each shard 500-odd units up a
           1400-unit camera distance, which scales it by nearly two and
           leaves the biggest piece filling the frame instead of
           leaving it. The travel that clears the band is sideways and
           down; z is a parallax hint, not the journey. */
        p.mesh.position.x = p.baseX + p.dir.x * dist * 2.4 * fly;
        p.mesh.position.y = p.baseY + p.dir.y * dist * 1.3 * fly - 2200 * S * fly * fly;
        p.mesh.position.z = p.lift + dist * 0.42 * fly;

        /* Travel alone cannot guarantee that no shard is left sitting
           over the reveal at some viewport nobody tested, so the glass
           fades over the last third of the flight as well. */
        const gone = Math.max(0, Math.min(1, (fly - 0.68) / 0.32));
        p.mat.opacity = 1 - gone;
        p.mesh.visible = gone < 0.999;
        p.mesh.rotation.set(
          p.tipX + p.spin.x * 3.2 * fly,
          p.tipY + p.spin.y * 3.2 * fly,
          p.spin.z * 3.2 * fly
        );
        p.printMat.opacity = 1 - Math.min(1, fly * 1.2);
      }
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      /* THE OBSERVER IS THE FAST PATH; THE RECT IS THE SAFETY NET.
         `onScreen` exists so a hero that has been scrolled past stops
         burning a GPU, and that is worth keeping. But it is a single
         boolean fed by a single IntersectionObserver, and if one
         delivery is missed the stage is stranded for the life of the
         page: the loop keeps being called and keeps returning here,
         the slab never breaks, and the reveal copy still arrives
         because the DOM phase is driven from somewhere else entirely.
         Measured exactly that way — 184 ticks, correct phase, no work.

         So when the observer says the band is away, confirm it against
         the live rect before believing it. That costs one rect read
         per frame, and only while the stage is already doing nothing. */
      if (!onScreen) {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) onScreen = true;
      }
      if (!onScreen || !running) return;
      clock += dt;

      const ph = phaseRef.current;

      /* alarm drives the red in the printed canvas and the glow */
      const alarmT = ph === "breaking" || ph === "broken" ? 1 : 0;
      const prevBucket = Math.round(alarm * 12);
      alarm += (alarmT - alarm) * (1 - Math.exp(-dt * 7));
      if (Math.round(alarm * 12) !== prevBucket) {
        paintApp(appCanvas, panelW, panelH, Math.min(devicePixelRatio, 2) * 1.2, alarm, portrait, pal);
        paintBar(barCanvas, barW, barH, Math.min(devicePixelRatio, 2) * 1.2, alarm, pal);
        appTex.needsUpdate = true;
        barTex.needsUpdate = true;
      }
      /* an additive glow cannot make a pale surface look wrong, so the
         alert tints the glass rather than lighting it */
      for (const p of pieces) p.mat.color.lerpColors(baseGlass, alarmGlass, alarm);

      /* shatter progress */
      if (ph === "breaking") {
        shatter = Math.min(1, shatter + dt / 0.72);
        if (shatter >= 1) onPhaseRef.current("broken");
      } else if (ph === "restoring") {
        shatter = Math.max(0, shatter - dt / 0.72);
        if (shatter <= 0) onPhaseRef.current("idle");
      } else if (ph === "broken") {
        shatter = 1;
      } else {
        shatter = Math.max(0, shatter - dt / 0.5);
      }

      /* the cuts breathe, and the pointer opens the cell under it */
      const wantPush = pointer.inside && shatter < 0.02 ? 1 : 0;
      push.on += (wantPush - push.on) * (1 - Math.exp(-dt * 5));
      push.x = pointer.nx;
      push.y = pointer.ny;

      rebuildAcc += dt;
      if (!reduced && !portrait && shatter < 0.02 && rebuildAcc > 1 / 24) {
        rebuildAcc = 0;
        build(clock);
      }

      /* global tilt, 0.3s exponential */
      const k = 1 - Math.exp(-dt / 0.3);
      tilt.x += (tilt.tx - tilt.x) * k;
      tilt.y += (tilt.ty - tilt.y) * k;
      root.rotation.y = tilt.x;
      root.rotation.x = tilt.y;

      /* cursor glow position on the z=0 plane */
      if (pointer.inside) {
        ndc.set(pointer.nx * 2 - 1, -(pointer.ny * 2 - 1));
        ray.setFromCamera(ndc, camera);
        if (ray.ray.intersectPlane(zPlane, hitPt)) uGlowPos.value.copy(hitPt);
      }
      const wantGlow = pointer.inside && shatter < 0.4 ? pal.glowAmt : 0;
      uGlowAmt.value += (wantGlow - uGlowAmt.value) * (1 - Math.exp(-dt * 6));

      /* hover pick */
      hovered = -1;
      if (pointer.inside && shatter < 0.02 && !reduced) {
        ndc.set(pointer.nx * 2 - 1, -(pointer.ny * 2 - 1));
        ray.setFromCamera(ndc, camera);
        const hits = ray.intersectObjects(
          pieces.map((p) => p.mesh),
          false
        );
        if (hits.length) hovered = pieces.findIndex((p) => p.mesh === hits[0].object);
      }

      for (const p of pieces) {
        const on = p.id === hovered;
        p.hot += ((on ? 1 : 0) - p.hot) * (1 - Math.exp(-dt * 8));

        /* lift spring, k 170 c 19 */
        const target = on ? (p.isBar ? 32 : 50) * S : 0;
        const a = 170 * (target - p.lift) - 19 * p.liftV;
        p.liftV += a * dt;
        p.lift += p.liftV * dt;

        /* tip away from the pointer edge */
        const tipAmt = on ? 0.24 : 0;
        p.tipX += (-(pointer.ny - 0.5) * 2 * tipAmt - p.tipX) * (1 - Math.exp(-dt * 8));
        p.tipY += ((pointer.nx - 0.5) * 2 * tipAmt - p.tipY) * (1 - Math.exp(-dt * 8));

        /* No copy is printed over the glass any more, so every shard
           gets the full material and the hover lift reads on all of
           them. Paper's base iridescence is already low. */
        p.mat.iridescence = pal.irid * (1 + 0.8 * p.hot);
        p.mat.envMapIntensity = pal.envMat * (1 + 0.9 * p.hot);

      }

      placePieces(shatter, ph);
      renderer.render(scene, camera);
    };

    if (reduced) {
      /* ── NO LOOP, BUT STILL TWO STATES ──────────────────────
         Reduced motion means no animation. It does not mean no
         outcome, and this is where that distinction had been missed:
         the band's phase still advances to "broken" and the reveal
         copy still appears, so if the shards are never moved the
         tagline and both buttons print on top of an intact slab,
         straight through the application list. Measured in a headless
         capture, which asks for reduced motion by default.

         So: one frame per phase, drawn at that phase's END state. The
         slab is whole at idle and gone at broken, with nothing in
         between and nothing in flight. */
      const drawStatic = () => {
        const ph = phaseRef.current;
        const s = ph === "breaking" || ph === "broken" ? 1 : 0;
        alarm = s;
        paintApp(appCanvas, panelW, panelH, Math.min(devicePixelRatio, 2) * 1.2, alarm, portrait, pal);
        paintBar(barCanvas, barW, barH, Math.min(devicePixelRatio, 2) * 1.2, alarm, pal);
        appTex.needsUpdate = true;
        barTex.needsUpdate = true;
        for (const p of pieces) p.mat.color.lerpColors(baseGlass, alarmGlass, alarm);
        placePieces(s, ph);
        renderer.render(scene, camera);
      };
      layout();
      drawStatic();
      /* handed up so a phase change can redraw: there is no loop to
         notice one */
      staticDraw.current = drawStatic;
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      running = false;
      staticDraw.current = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      for (const p of pieces) {
        p.mesh.geometry?.dispose();
        p.print.geometry?.dispose();
        p.mat.dispose();
        p.printMat.dispose();
      }
      appTex.dispose();
      barTex.dispose();
      envRT.texture.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  /* ON THE REDUCED-MOTION PATH THERE IS NO LOOP WATCHING THE PHASE, so
     the one frame has to be redrawn when it changes. Does nothing on
     the animated path, where `tick` reads phaseRef every frame. */
  useEffect(() => {
    staticDraw.current?.();
  }, [phase]);

  return <div className="cgh-stage" ref={host} aria-hidden="true" />;
}

function easeOutBack(x: number) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/** Phase is owned by the hero section so the DOM layers can follow it. */
export function useGlassPhase() {
  const [phase, setPhase] = useState<Phase>("idle");
  const set = useCallback((p: Phase) => setPhase(p), []);
  return [phase, set] as const;
}

export type { Phase };
