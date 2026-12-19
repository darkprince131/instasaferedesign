"use client";

/* ============================================================
   PqcDiagrams — the three explainers on /harvest-now-decrypt-later-protection.

   ---- FLAT, AND IN MARKUP ----

   These were isometric and they are not any more. Three passes of
   drawing them in projection kept hitting the same two walls:

     TYPE. Lettering on an isometric face is sheared, and its real
     size is `font-size x (rendered width / viewBox width)`, so every
     label had to be re-measured against a box each time a word
     changed. It read oversized at one width and illegible at
     another, and it could never be selected, searched or read aloud.

     DENSITY. A projected box holds one or two words on its top face.
     The moment a node needs a title AND a line of detail — which is
     what an explainer is — the projection is in the way.

   So: every node is an HTML element with real text at real token
   sizes, laid out on a grid. No viewBox, no shear, no ratio, and no
   number in this file that has to be re-measured. On a phone the
   rows become a column and the connectors turn with them.

   The vocabulary is the one the architecture deck already uses: a
   labelled BAND, rounded NODES inside it, dashed LINKS between them,
   and a numbered badge on the link saying which step it is.

   ---- MOTION ----

   One thing moves: the dashes on a live link travel, so the run
   carrying traffic is visibly carrying it. `useLiveWhenSeen` arms it
   only while the figure is on screen and never under reduced motion,
   with the animation declared inside the live state. See that hook's
   header for why that is not optional.

   ---- WHAT THEY MAY AND MAY NOT SAY ----

   The page's product claims are gated; see the header of
   pqc-data.ts. These describe where a post-quantum key agreement
   lands in a split-plane shape, which is a property of the shape.
   They do not say what our gateway accepts today, and they never
   name the underlying tunnel protocol.
   ============================================================ */

import type { ComponentType } from "react";
import {
  Certificate,
  Cloud,
  Cpu,
  HardDrives,
  Key,
  Laptop,
  Lock,
  ShieldCheck,
  Stack,
  UsersThree,
  WaveSine,
} from "@phosphor-icons/react";

import { useLiveWhenSeen } from "./useLiveWhenSeen";

type Glyph = ComponentType<{ size?: number }>;

/* ---------------- the vocabulary ---------------- */

/** a box on the diagram: an icon, what it is, and what it does */
function Node({
  icon: Icon,
  title,
  sub,
  tone,
}: {
  icon: Glyph;
  title: string;
  sub?: string;
  tone?: "accent";
}) {
  return (
    <div className={`d2-node${tone ? ` d2-node--${tone}` : ""}`}>
      <span className="d2-node-ic" aria-hidden="true">
        <Icon size={20} />
      </span>
      <span className="d2-node-t">{title}</span>
      {sub ? <span className="d2-node-s">{sub}</span> : null}
    </div>
  );
}

/** what joins two nodes, and which step of the sequence it is.

    NUMBERS ARE ALLOWED HERE. docs/no-index-numbers-rule.md bans a
    sequence number in front of a label that is not part of a
    sequence, and says in terms that "where the content IS a sequence
    the number is doing real work and stays". A handshake is a
    sequence. */
function Link({
  n,
  label,
  live,
  quiet,
}: {
  n?: number;
  label?: string;
  live?: boolean;
  quiet?: boolean;
}) {
  return (
    <div className={`d2-link${live ? " d2-link--live" : ""}${quiet ? " d2-link--quiet" : ""}`}>
      {label ? <span className="d2-link-l">{label}</span> : null}
      <span className="d2-link-line" aria-hidden="true">
        {n ? <span className="d2-step">{n}</span> : null}
      </span>
    </div>
  );
}

/** a named region of the diagram, with what it is for */
function Band({
  k,
  note,
  tone,
  children,
}: {
  k: string;
  note: string;
  tone?: "accent" | "quiet";
  children: React.ReactNode;
}) {
  return (
    <section className={`d2-band${tone ? ` d2-band--${tone}` : ""}`}>
      <header className="d2-band-h">
        <span className="d2-band-k">{k}</span>
        <span className="d2-band-n">{note}</span>
      </header>
      <div className="d2-flow">{children}</div>
    </section>
  );
}

/* ---------------- the indicator strip ---------------- */

export type Chip = { k: string; v: string; tone?: "accent" | "quiet" };

/** the facts, in markup — real text, selectable, reflowing */
export function PqcChips({ items }: { items: Chip[] }) {
  return (
    <ul className="izpq-chips">
      {items.map((c) => (
        <li key={c.k} className={`izpq-chip${c.tone ? ` izpq-chip--${c.tone}` : ""}`}>
          <span className="izpq-chip-k">{c.k}</span>
          <span className="izpq-chip-v">{c.v}</span>
        </li>
      ))}
    </ul>
  );
}

export const SPLIT_CHIPS: Chip[] = [
  { k: "signatures", v: "RSA, ECDSA → ML-DSA", tone: "accent" },
  { k: "key exchange", v: "ECDH X25519 → ML-KEM", tone: "accent" },
  { k: "bulk cipher", v: "AES-256-GCM, unchanged", tone: "quiet" },
  { k: "what moves", v: "the control plane only", tone: "quiet" },
];

export const LEGS_CHIPS: Chip[] = [
  { k: "first leg", v: "hybrid, and it moves first", tone: "accent" },
  { k: "second leg", v: "whatever it already accepts", tone: "quiet" },
  { k: "both legs", v: "inside the same recording", tone: "quiet" },
  { k: "the boundary", v: "we run one, you run the other", tone: "quiet" },
];

export const INV_CHIPS: Chip[] = [
  { k: "surfaces", v: "six, in most estates", tone: "accent" },
  { k: "order", v: "none — they are concurrent", tone: "quiet" },
  { k: "first move", v: "finish the list", tone: "quiet" },
  { k: "the hard part", v: "the list, not the algorithms", tone: "quiet" },
];

/* ============================================================
   1 · SPLIT PLANE

   Two bands stacked, because the whole claim is that one of them is
   replaced and the other is not. The handshake runs left to right
   across the top, the session key drops into the band below, and
   that band is drawn exactly as it was before.
   ============================================================ */

export function PqcSplitPlane() {
  const ref = useLiveWhenSeen<HTMLDivElement>();
  return (
    <div className="d2" ref={ref}>
      <Band k="Control plane" note="the half that gets replaced" tone="accent">
        <Node icon={Laptop} title="the client" sub="offers both groups" />
        <Link n={1} label="hybrid group offered" />
        <Node icon={Key} title="ML-KEM-768" sub="agrees the secret" tone="accent" />
        <Link n={2} label="shared secret" />
        <Node icon={Certificate} title="ML-DSA" sub="signs who is who" tone="accent" />
      </Band>

      <div className="d2-drop">
        <span className="d2-step d2-step--drop">3</span>
        <span className="d2-drop-l">the session key drops into the data plane</span>
      </div>

      <Band k="Data plane" note="the half that does not change at all" tone="quiet">
        <Node icon={Laptop} title="your device" sub="the one they already use" />
        <Link n={4} label="AES-256-GCM, unchanged" live />
        <Node icon={Lock} title="the session" sub="same cipher as yesterday" />
        <Link label="same bytes, same speed" live quiet />
        <Node icon={HardDrives} title="the app" sub="untouched by any of this" />
      </Band>
    </div>
  );
}

/* ============================================================
   2 · THE TWO LEGS

   One row, one seam. The near half is ours and the far half is
   yours, and the point of the drawing is that the recording covers
   both of them whoever runs which.
   ============================================================ */

export function PqcTwoLegs() {
  const ref = useLiveWhenSeen<HTMLDivElement>();
  return (
    <div className="d2 d2--split" ref={ref}>
      <section className="d2-side">
        <header className="d2-band-h">
          <span className="d2-band-k">We run this</span>
          <span className="d2-band-n">moves first, to a hybrid exchange</span>
        </header>
        <div className="d2-flow">
          <Node icon={UsersThree} title="your people" sub="on any network" />
          <Link n={1} label="hybrid key exchange" live />
          <Node icon={ShieldCheck} title="the gateway" sub="where the session is agreed" tone="accent" />
        </div>
      </section>

      <section className="d2-side d2-side--yours">
        <header className="d2-band-h">
          <span className="d2-band-k">You run this</span>
          <span className="d2-band-n">keeps whatever it already accepts</span>
        </header>
        <div className="d2-flow">
          <Link n={2} label="unchanged" live quiet />
          <Node icon={HardDrives} title="your systems" sub="on your own schedule" />
        </div>
      </section>

      <p className="d2-foot">
        Both legs sit inside the same recording. Moving the first one shortens the window on everything crossing it,
        which is why it is worth doing before the second is ready.
      </p>
    </div>
  );
}

/* ============================================================
   3 · THE INVENTORY

   Six cards feeding one bar. A grid rather than a ring, because the
   claim is that these are concurrent: there is no order to them, and
   any drawing with a path through it would invent one.

   Each card carries the thing people forget is underneath it, which
   is what makes this an explainer rather than a list.
   ============================================================ */

const SURFACES: { icon: Glyph; title: string; under: string }[] = [
  { icon: Cloud, title: "Gateways and TLS", under: "every place a session is negotiated with the outside world" },
  { icon: Laptop, title: "Client builds", under: "what is installed, not what shipped — build drift is the real list" },
  { icon: Certificate, title: "Your own CA", under: "internal PKI, usually older than the perimeter and less watched" },
  { icon: Stack, title: "Signing keys", under: "code and firmware signing, verified in the field years from now" },
  { icon: Cpu, title: "SaaS and vendors", under: "their schedule, not yours — the part you can only ask about" },
  { icon: WaveSine, title: "Middleboxes", under: "load balancers and inspection, where handshake size bites first" },
];

export function PqcInventory() {
  return (
    <div className="d2 d2--inv">
      <ul className="d2-grid">
        {SURFACES.map((s) => (
          <li key={s.title} className="d2-card">
            <span className="d2-card-ic" aria-hidden="true">
              <s.icon size={20} />
            </span>
            <span className="d2-card-t">{s.title}</span>
            <span className="d2-card-u">{s.under}</span>
          </li>
        ))}
      </ul>
      <div className="d2-sum">
        <span className="d2-sum-k">One inventory</span>
        <span className="d2-sum-v">
          All six feed the same list and none of them waits for another. The algorithms are the easy part; finishing
          this is the step programmes stall on.
        </span>
      </div>
    </div>
  );
}
