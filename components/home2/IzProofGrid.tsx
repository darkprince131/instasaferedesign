"use client";

import { useEffect, useRef, useState, type ComponentType, type RefObject } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Certificate, Devices, FileText, ShieldCheck, SquaresFour } from "@phosphor-icons/react";
import { IzJson } from "./IzPanel";
import { RatingBar } from "./RatingBar";

/* ============================================================
   00as · IzProofGrid — "why us" fact wall.

   The pattern is density without a grid of matching cards: every
   cell is a different SHAPE and a different KIND of proof (a live
   evaluation, arrow-led claims, real certification artwork, a
   policy payload, one giant number, a rating bar). That variety IS
   the argument — "look how much is true at once."

   ▸ WHAT MOVES, AND WHY ◂ Nine flat text cells read as a table of
   assertions. Each cell now DEMONSTRATES its claim instead of
   stating it:
     · signals   — the four checks light in sequence and a decision
                   prints. The claim "all four, every request" is
                   the animation, not a sentence about it.
     · claims    — pointer tilt + a cursor spotlight that lights the
                   hairline where the cursor is. Depth on hover is
                   what separates a card from a paragraph in a box.
     · compliance— the REAL certification marks, two rows drifting
                   opposite ways. Logos are evidence; the mono
                   badges above them are the citation.
     · policy    — types itself, then the allow verdict lands.
     · 202       — counts up from zero on a fine grid field.
   All five degrade to their finished state under reduced motion,
   and every animated region reserves its own height, so nothing in
   the wall reflows while it plays.

   ▸ TO EDIT ◂
   This ships InstaSafe's own real numbers (content master, not
   invented) as the default content — CLAIMS, SIGNALS, BADGES, MARKS.
   Swap `eyebrow`/`headline`/`signals`/`claims` via props per page
   (industries reuse this same wall with different framing — see
   IndustryPage, which replaces one or two claim cells per vertical).
   ============================================================ */

/* Exported so a page can hand back ONE replacement cell rather than a
   whole new wall — see the `claims` prop and IndustryPage. */
export type Claim = {
  arrow: "right" | "down";
  lead: string;
  body: string;
  span?: "md" | "lg";
};

const SIGNALS = ["Identity signals", "Device signals", "Network signals", "Application signals"];

export const CLAIMS: Claim[] = [
  {
    arrow: "right",
    lead: "You can verify identity, device, network, and app on every request.",
    body: "One decision engine evaluates all four before a single packet reaches anything — not four separate tools.",
    span: "lg",
  },
  {
    arrow: "down",
    lead: "Built on 25 device-check types.",
    body: "144 named rules across 1,500+ OS and device combinations.",
    span: "md",
  },
  {
    arrow: "down",
    lead: "One console, not five.",
    body: "ZTNA, ZTAA, IAM, MFA, and SSO — retire the point products.",
    span: "md",
  },
  {
    arrow: "down",
    lead: "We are enterprise-grade compliant.",
    body: "Architecture aligned to NIST SP 800-207 and CSA SDP; supports the controls required by PCI DSS, HIPAA, GDPR, SOX, and ISO 27001.",
    span: "lg",
  },
  {
    /* Deliberately NOT "202 event types" — the burst cell in this same
       grid is a giant 202, and stating it twice inside one wall reads as
       a copy-paste rather than as emphasis. This cell carries what the
       202 turns into. */
    arrow: "right",
    lead: "Every decision leaves a record you can consume.",
    body: "11 report types and 7 SIEM export formats carry it into the SOC you already run.",
    span: "md",
  },
];

/* One drawn mark per claim, picked from the claim's SUBJECT rather
   than decorating every cell with the same shield. Cycles if a page
   ever passes more than five claims. Duotone, because a filled glyph
   at this size competes with the orange arrow. */
type IconLike = ComponentType<{ size?: number; weight?: "duotone" }>;
const CLAIM_ICONS: IconLike[] = [ShieldCheck, Devices, SquaresFour, Certificate, FileText];

const POLICY_SNIPPET = `{
  "user": "finance-team",
  "app": "erp-prod",
  "mfa": "required",
  "device": "compliant"
}`;
const POLICY_VERDICT = `"decision": "allow"`;

const BADGES = ["NIST SP 800-207", "ISO 27001", "CSA SDP"];

/* ---- certification artwork ----
   Heights are the ones already hand-tuned for the footer's badge wall
   (izfootergrid.css) and carried over rather than re-guessed: this set
   mixes round seals (aicpa/iso, ~1:1), a portrait plaque (dsci, 0.62:1)
   and flat wordmarks (nist 3.8:1, gartner 4.4:1), so ONE shared height
   would leave the seals tiny and the wordmarks enormous. Each mark
   carries its own height, `width: auto` and `object-fit: contain` in a
   fixed-height box, so nothing is ever squashed.
   Rows deliberately alternate seal / wordmark so neither row clumps. */
type Mark = { file: string; alt: string; h: number };

const MARKS_A: Mark[] = [
  { file: "aicpa-soc.webp", alt: "AICPA SOC for Service Organizations", h: 54 },
  { file: "nist.svg", alt: "NIST", h: 17 },
  { file: "gdpr.webp", alt: "GDPR ready", h: 34 },
  { file: "deloitte-fast50.png", alt: "Deloitte Technology Fast 50 India", h: 46 },
];
const MARKS_B: Mark[] = [
  { file: "iso-27001.webp", alt: "ISO 27001 certified", h: 54 },
  { file: "gartner.svg", alt: "Gartner Peer Insights", h: 20 },
  { file: "hipaa.webp", alt: "HIPAA", h: 30 },
  { file: "dsci.png", alt: "DSCI Excellence Awards", h: 47 },
];

/* ============================================================
   Pointer tilt + cursor spotlight, delegated.

   ONE listener on the grid, never per-cell React handlers:
   `pointerenter`/`pointerleave` do not bubble, React synthesises
   them, and a dropped pair strands a cell permanently "hovered" —
   the exact bug useHoverIndex exists to avoid. So: `pointermove`
   and `pointerout` (which do bubble) with the standard
   relatedTarget guard, writing CSS custom properties straight to
   the node inside one rAF. No React state, so a moving cursor
   never re-renders the wall.

   Off entirely unless the device has a fine hovering pointer, so
   touch gets the flat card. Tilt (but not the spotlight) is off
   under reduced motion — a light that follows the cursor is not
   vestibular motion, a rotating plane is.
   ============================================================ */
const TILT_DEG = 5;

function usePointerCells(ref: RefObject<HTMLElement | null>, selector: string) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? false;
    if (!fine) return;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let frame = 0;
    let pending: { el: HTMLElement; x: number; y: number; w: number; h: number } | null = null;

    const flush = () => {
      frame = 0;
      const p = pending;
      pending = null;
      if (!p) return;
      p.el.style.setProperty("--mx", `${p.x}px`);
      p.el.style.setProperty("--my", `${p.y}px`);
      p.el.style.setProperty("--spot", "1");
      if (!still) {
        p.el.style.setProperty("--ry", `${(p.x / p.w - 0.5) * 2 * TILT_DEG}deg`);
        p.el.style.setProperty("--rx", `${(0.5 - p.y / p.h) * 2 * TILT_DEG}deg`);
      }
    };

    const reset = (el: HTMLElement) => {
      delete el.dataset.hot;
      el.style.setProperty("--spot", "0");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(selector);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      el.dataset.hot = "1";
      pending = { el, x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height };
      if (!frame) frame = requestAnimationFrame(flush);
    };

    const onOut = (e: PointerEvent) => {
      const from = (e.target as HTMLElement | null)?.closest<HTMLElement>(selector);
      if (!from) return;
      /* moving between a cell's own children is not leaving that cell */
      const to = (e.relatedTarget as HTMLElement | null)?.closest<HTMLElement>(selector);
      if (to === from) return;
      reset(from);
    };

    const resetAll = () => root.querySelectorAll<HTMLElement>(selector).forEach(reset);

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerout", onOut);
    root.addEventListener("pointercancel", resetAll);
    window.addEventListener("blur", resetAll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerout", onOut);
      root.removeEventListener("pointercancel", resetAll);
      window.removeEventListener("blur", resetAll);
    };
  }, [ref, selector]);
}

/* ============================================================
   Cell 1 — the live evaluation.

   One integer clock drives everything, so the chips and the typed
   verdict can never drift apart. 72 frames × 55ms ≈ 4.0s a lap.
   ============================================================ */
const SIG_FRAMES = 72;
const SIG_TICK = 55;
const SIG_LIT = [4, 11, 18, 25];
const SIG_TYPE_AT = 32;
const SIG_VERDICT = "decision · allow";

function SignalsCell({ signals }: { signals: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [frame, setFrame] = useState(0);
  const paused = useRef(false);

  /* Hover pause, on the bubbling pair with the relatedTarget guard —
     same reasoning as usePointerCells above. A missed "leave" here
     would strand the loop paused rather than looping forever, but the
     guard is free and the failure is still a dead cell. */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const over = () => {
      paused.current = true;
    };
    const out = (e: PointerEvent) => {
      const to = e.relatedTarget as Node | null;
      if (to && el.contains(to)) return;
      paused.current = false;
    };
    el.addEventListener("pointerover", over);
    el.addEventListener("pointerout", out);
    el.addEventListener("pointercancel", out);
    return () => {
      el.removeEventListener("pointerover", over);
      el.removeEventListener("pointerout", out);
      el.removeEventListener("pointercancel", out);
    };
  }, []);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => {
      if (paused.current) return;
      setFrame((f) => (f + 1) % SIG_FRAMES);
    }, SIG_TICK);
    return () => window.clearInterval(id);
  }, [reduce, inView]);

  const litAt = (i: number) => SIG_LIT[i] ?? 4 + i * 7;
  const typed = reduce ? SIG_VERDICT.length : Math.min(SIG_VERDICT.length, Math.max(0, frame - SIG_TYPE_AT));

  return (
    <div ref={ref} className="izpg-cell izpg-signals">
      <span className="izpg-head">Every request</span>
      <ul className="izpg-siglist">
        {signals.map((s, i) => (
          <li
            key={s}
            className={`izpg-tag tone-${(i % 4) + 1}`}
            data-lit={reduce || frame >= litAt(i) ? "1" : undefined}
          >
            <span className="izpg-tick" aria-hidden="true">
              <svg viewBox="0 0 12 12" fill="none">
                <path d="M2 6.2 4.7 9 10 3.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {s}
          </li>
        ))}
      </ul>
      {/* the animated line is decorative; the same words sit in the
          static line under it for assistive tech */}
      <p className="izpg-verdict" aria-hidden="true">
        {SIG_VERDICT.slice(0, typed)}
        <i className="izpg-caret" data-on={typed < SIG_VERDICT.length ? "1" : undefined} />
      </p>
      <span className="izpg-sr">All four signals evaluated — decision: allow.</span>
    </div>
  );
}

/* ============================================================
   Cell 8 — policy.json, typed.

   The live stack is absolutely positioned over an invisible ghost
   carrying the FINISHED payload plus its verdict line, so the cell
   is full height from first paint and the typing shifts nothing
   above or below it.
   ============================================================ */
function PolicyCell() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduce) {
      setN(POLICY_SNIPPET.length);
      return;
    }
    if (!inView) return;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setN(i);
      if (i >= POLICY_SNIPPET.length) window.clearInterval(id);
    }, 14);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const done = n >= POLICY_SNIPPET.length;

  return (
    <div ref={ref} className="izpg-cell izpg-snippet">
      <span className="izpg-head">policy.json</span>
      <div className="izpg-code">
        <pre className="izp-json izpg-ghost" aria-hidden="true">
          <code>
            {POLICY_SNIPPET}
            {"\n"}
            {POLICY_VERDICT}
          </code>
        </pre>
        <div className="izpg-code-live" data-typing={done ? undefined : "1"}>
          <IzJson src={POLICY_SNIPPET.slice(0, n)} />
          <pre className="izp-json izpg-allow" data-on={done ? "1" : undefined}>
            <code>{POLICY_VERDICT}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Cell 9 — 202, counted.
   ============================================================ */
const BURST_TO = 202;

function BurstCell() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduce) {
      setN(BURST_TO);
      return;
    }
    if (!inView) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 600);
      setN(Math.round(BURST_TO * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce]);

  return (
    <div ref={ref} className="izpg-cell izpg-burst">
      <span className="izpg-field iz-gridfield" aria-hidden="true" />
      <span className="izpg-burst-ring" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="izpg-dot" style={{ ["--i" as string]: i }} />
        ))}
      </span>
      <b aria-hidden="true">{n}</b>
      <span className="izpg-sr">202 event types logged</span>
      <span className="izpg-burst-cap" aria-hidden="true">
        event types logged
      </span>
    </div>
  );
}

/* ============================================================
   Cell 7 — the certification wall.

   Two rows drifting in opposite directions. Each row is its own
   list repeated three times and translated exactly -33.333%, so at
   the loop point copy 2 sits where copy 1 started and the seam is
   invisible at any container width. Only copy 1 carries alt text;
   the clones are aria-hidden.
   ============================================================ */
function MarqRow({ marks, dir }: { marks: Mark[]; dir: "l" | "r" }) {
  return (
    <div className="izpg-marq" data-dir={dir}>
      <div className="izpg-marq-track">
        {[0, 1, 2].map((copy) => (
          <ul key={copy} className="izpg-marq-set" aria-hidden={copy > 0 || undefined}>
            {marks.map((m) => (
              <li key={m.file} className="izpg-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/logos/compliance/${m.file}`}
                  alt={copy === 0 ? m.alt : ""}
                  loading="lazy"
                  decoding="async"
                  style={{ ["--lh" as string]: `${m.h}px` }}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function ComplianceCell() {
  return (
    <div className="izpg-cell izpg-certs">
      <div className="izpg-certs-head">
        <span className="izpg-head">Audited, certified, recognised</span>
        <ul className="izpg-badges">
          {BADGES.map((b) => (
            <li key={b} className="izpg-badge">
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div className="izpg-marqs">
        <MarqRow marks={MARKS_A} dir="l" />
        <MarqRow marks={MARKS_B} dir="r" />
      </div>
    </div>
  );
}

/* ============================================================
   The wall
   ============================================================ */
const ENTER_EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export function IzProofGrid({
  eyebrow = "Why InstaSafe",
  headline = ["Regulated sectors rely on us for", "Zero Trust that doesn't get in the way."],
  signals = SIGNALS,
  claims = CLAIMS,
}: {
  eyebrow?: string;
  headline?: [string, string];
  signals?: string[];
  claims?: Claim[];
}) {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  usePointerCells(gridRef, ".izpg-claim");

  return (
    <section className="izpg">
      <div className="iz-wrap">
        <span className="iz-ey izpg-ey">{eyebrow}</span>
        <h2 className="izpg-h">
          {headline[0]}
          <br />
          <em>{headline[1]}</em>
        </h2>

        {/* The wall eases up out of the page ONCE as it enters view —
            the "tilted bento" read, done as an entrance rather than a
            permanent skew, which would leave every line of body copy
            rendering off-axis for as long as the page is open. */}
        <div className="izpg-stage">
          <motion.div
            ref={gridRef}
            className="izpg-grid"
            data-cells={claims.length}
            initial={reduce ? false : { rotateX: 6, y: 24, opacity: 0 }}
            whileInView={reduce ? undefined : { rotateX: 0, y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: ENTER_EASE }}
          >
            <SignalsCell signals={signals} />

            {claims.map((c, i) => {
              const Ic = CLAIM_ICONS[i % CLAIM_ICONS.length];
              return (
                <div key={c.lead} className={`izpg-cell izpg-claim izpg-c${i} span-${c.span ?? "md"}`}>
                  <span className="izpg-mark" aria-hidden="true">
                    <Ic size={22} weight="duotone" />
                  </span>
                  <span className="izpg-arrow" aria-hidden="true">
                    {c.arrow === "right" ? "→" : "↓"}
                  </span>
                  <p>
                    <b>{c.lead}</b> {c.body}
                  </p>
                </div>
              );
            })}

            <ComplianceCell />
            <PolicyCell />
            <BurstCell />
          </motion.div>
        </div>

        <div className="izpg-proof">
          <RatingBar />
        </div>
      </div>
    </section>
  );
}
