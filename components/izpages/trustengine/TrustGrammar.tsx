"use client";

import { CaretRight } from "@phosphor-icons/react";

import { RULES } from "./te.data";

/* ============================================================
   TrustGrammar — what "21 policy combinations" means when you write
   one down.

   The number on its own is a claim. The three rules underneath it are
   the Content Master's own worked examples (Vol1 line 1291), and they
   are here rather than paraphrased because their whole value is that
   the second rule is the first rule with ONE condition changed, and
   the third is a condition that overrides the other four. Paraphrase
   loses that and the section becomes a definition again.

   Drawn as sentences in policy grammar rather than as cards: the
   conditions read left to right as chips, an arrow, then what the
   engine does about them. A reader should be able to see that these
   are composed and not chosen from a menu without being told so.
   ============================================================ */

export function TrustGrammar() {
  return (
    <div className="te-gram">
      <ol className="te-gram-list">
        {RULES.map((r) => (
          <li className="te-gram-rule" key={r.result}>
            <div className="te-gram-line">
              <span className="te-gram-conds">
                {r.conditions.map((c) => (
                  <span className="te-gram-chip" key={c}>
                    {c}
                  </span>
                ))}
              </span>
              <span className="te-gram-arrow" aria-hidden="true">
                <CaretRight size={14} weight="bold" />
              </span>
              <b className="te-gram-res">{r.result}</b>
            </div>
            <p className="te-gram-note">{r.note}</p>
          </li>
        ))}
      </ol>

      <p className="te-gram-foot">
        <span className="te-mono te-dim">
          twenty-one combinations<i aria-hidden="true">_</i>
        </span>
        Enough grammar to say what you mean, few enough dimensions that somebody can still audit what you said.
      </p>
    </div>
  );
}
