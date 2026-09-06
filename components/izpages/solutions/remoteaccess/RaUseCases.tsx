"use client";

import { useEffect, useRef, useState } from "react";
import { SceneCollaboration, SceneCompliance, SceneMonitoring } from "./RaSceneArt";

/* ============================================================
   RaUseCases — the three use cases on /solutions/secure-remote-access,
   each one drawn rather than described.

   The three are the ones the content master carries for this page —
   collaboration and ERP access, compliance reaching outward,
   monitoring across every path — and each gets an isometric scene
   built from the same desk set, so the reader is watching ONE
   employee at ONE laptop change situation three times rather than
   meeting three unrelated illustrations.

   THE TOGGLE IS THE ARGUMENT, not decoration. Every scene is a
   before and an after, and the label on each button names which
   half you are looking at:
     · scattered apps  → direct access
     · office desk     → kitchen table
     · clean workspace → every interaction recorded
   A row flips to the "after" on its own once it has been in view
   for a beat, so a reader who never touches anything still sees
   the point being made; the buttons exist to put it back.

   PLACEMENT. This sits well below the fold, per the
   interaction-placement rule, and nothing here gates the content:
   with JavaScript off or motion reduced, every scene renders as a
   finished still.
   ============================================================ */

type Case = {
  id: string;
  kicker: string;
  h: string;
  p: string;
  off: string;
  on: string;
  Scene: () => React.JSX.Element;
};

const CASES: Case[] = [
  {
    id: "collaboration",
    kicker: "Collaboration & ERP access",
    h: "One portal, many tools",
    p: "The daily toolkit through a single portal: direct device-to-app connections with no backhaul, and the directory policy that governs the office extended to every user wherever they sit.",
    off: "Scattered apps",
    on: "Direct access",
    Scene: SceneCollaboration,
  },
  {
    id: "compliance",
    kicker: "Extend compliance outward",
    h: "The office follows the person",
    p: "Directory policy, MFA and device posture reach the kitchen-table laptop exactly as they reach the office desktop. The desk changes; the verification does not.",
    off: "Office desk",
    on: "Kitchen table",
    Scene: SceneCompliance,
  },
  {
    id: "monitoring",
    kicker: "Monitor everything",
    h: "The activity leaves a trail",
    p: "One dashboard for policy and activity across every access path: 202 event types, and no channel that logs somewhere else or not at all.",
    /* "Every interaction recorded" is the honest label and it broke the
       pill in two at the 300px copy column. Shortened, not re-scoped —
       the sentence above it still says what is being recorded. */
    off: "Just working",
    on: "All recorded",
    Scene: SceneMonitoring,
  },
];

function UseCaseRow({ c }: { c: Case }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  /* Once a reader has used the toggle the row stops advancing on its
     own — an observer that keeps re-firing would fight the button. */
  const touched = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || e.intersectionRatio < 0.6 || touched.current) continue;
          window.setTimeout(() => {
            if (!touched.current) setOn(true);
          }, 700);
          io.disconnect();
        }
      },
      { threshold: [0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pick = (v: boolean) => {
    touched.current = true;
    setOn(v);
  };

  return (
    <div className="izra-row" ref={ref} data-on={on ? "1" : "0"}>
      <div className="izra-copy">
        <span className="izra-kicker">{c.kicker}</span>
        <h3>{c.h}</h3>
        <p>{c.p}</p>
        <div className="izra-toggle" role="group" aria-label={`${c.h}: before and after`}>
          <button type="button" aria-pressed={!on} onClick={() => pick(false)}>
            {c.off}
          </button>
          <button type="button" aria-pressed={on} onClick={() => pick(true)}>
            {c.on}
          </button>
        </div>
      </div>
      <div className="izra-frame" aria-hidden="true">
        <c.Scene />
      </div>
    </div>
  );
}

export function RaUseCases() {
  return (
    <section className="izra iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="izra-head">
          <span className="izra-kicker">Use cases</span>
          <h2 className="izra-h2">
            Same person, same laptop, <em>three situations.</em>
          </h2>
        </div>
        {CASES.map((c) => (
          <UseCaseRow c={c} key={c.id} />
        ))}
      </div>
    </section>
  );
}
