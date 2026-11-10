"use client";

/* ============================================================
   IzGhStop — WHERE DOES THIS ATTACK DIE?

   One strip, five hops, one cap. It goes at the top of every card in
   the threat ledger, and the only thing that changes between the
   eight cards is where the cap sits.

   WHY IT EXISTS. The eight scenarios are the same six questions
   answered eight times, in the same card, at the same length. Nothing
   distinguishes T3 from T6 until you have read both. But every one of
   them is secretly answering ONE geometric question — at which hop
   does this stop? — and that answer varies: T5 is stopped at the
   directory, T3 and T4 at the device, four of them at the network
   path, and T8 is not stopped at all, only scoped. A reader can see
   four different cap positions down the page before reading a word,
   which is what makes "see T3" usable as a cross-reference.

   WHAT THE INK MEANS, and it means the same thing on all eight:

     deny, solid      how far the attack gets
     accent, capped   the control that ends it
     line, dashed     hops it never reaches
     deny, dashed     residual — what still gets through, and how far

   ▸ NOT A SEQUENCE OF STEPS ◂ the five hops are a fixed topology, not
   a numbered procedure, so they carry no index — see
   docs/no-index-numbers-rule.md. The nodes are the same five on every
   card precisely so the cap position is comparable.

   ▸ THE STRIP IS DECORATIVE, THE SENTENCE IS NOT ◂ the geometry is
   `aria-hidden` and a screen reader gets one written line instead. A
   row of five dots read out eight times is noise; "stopped at the
   network path, residual reach: the code" is the finding.
   ============================================================ */

/** The five hops between a secret and a repository, in order.

    They are deliberately NOT the InstaSafe product's components. A
    threat model that names the vendor's boxes answers "what did we
    buy"; this one has to answer "what stops it", so the hops are the
    things an attacker actually has to get past. */
const HOPS = [
  { k: "identity", long: "the directory" },
  { k: "device", long: "the device" },
  { k: "path", long: "the network path" },
  { k: "platform", long: "GitHub itself" },
  { k: "code", long: "the code" },
] as const;

export type GhStopProps = {
  /** 1-5: the hop whose control ends this attack. Omit when nothing
      in the path stops it and the answer is honestly "scoped, not
      stopped" — T8. A diagram that invented a cap there would be the
      one lie in the ledger. */
  stopAt?: 1 | 2 | 3 | 4 | 5;
  /** 1-5: how far the residual still reaches, drawn as a ghost leg
      past the cap. Omit when the residual is not a reach at all. */
  residualTo?: 1 | 2 | 3 | 4 | 5;
};

export function IzGhStop({ stopAt, residualTo }: GhStopProps) {
  const stop = stopAt ?? HOPS.length + 1; // unreachable index = nothing caps it
  const sentence = stopAt
    ? `Stopped at ${HOPS[stopAt - 1].long}.` +
      (residualTo ? ` Residual reach: ${HOPS[residualTo - 1].long}.` : "")
    : `Not stopped in the path; scoped instead. Residual reach: ${
        HOPS[(residualTo ?? HOPS.length) - 1].long
      }.`;

  return (
    <div className="izgh-stop">
      {/* The finding, for assistive tech and for anybody with images
          and CSS off. Visually hidden, never display:none. */}
      <p className="izgh-stop-sr">{sentence}</p>

      <ol className="izgh-stop-rail" aria-hidden="true">
        {HOPS.map((hop, i) => {
          const n = i + 1;
          /* `reach` is where the attack still travels: everything
             before the cap. `ghost` is the residual leg beyond it.
             A hop can be neither, which is the dashed default. */
          const state =
            n < stop ? "reach" : n === stop ? "cap" : residualTo && n <= residualTo ? "ghost" : "out";
          return (
            <li key={hop.k} className="izgh-stop-hop" data-state={state}>
              <span className="izgh-stop-dot" />
              <span className="izgh-stop-k">{hop.k}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
