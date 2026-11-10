"use client";

import { LEGAL_DOCS, type LegalBlock } from "./legal-data";
import "./legal.css";

/* ============================================================
   LegalProse — the body of a legal page, as a measured column with a
   contents rail. Rendered through SolutionPage as a `node` section, so
   the page keeps the site's hero, nav, footer and close for free; the
   only thing bespoke here is the reading column.

   The content is the old site's, verbatim (legal-data.ts). Structure
   was recovered from the rendered page: real headings where the old
   page had them, and short label-like lines promoted to subheads so a
   4,000-word agreement is not one unbroken column. Nothing is
   paraphrased — legal copy changes go through legal, not through a
   redesign.
   ============================================================ */

function Block({ b }: { b: LegalBlock }) {
  if ("h" in b) return <h3 className="izlegal-h3">{b.h}</h3>;
  if ("ul" in b)
    return (
      <ul className="izlegal-ul">
        {b.ul.map((li, i) => (
          <li key={i}>{li}</li>
        ))}
      </ul>
    );
  return <p>{b.p}</p>;
}

function anchor(h: string, i: number) {
  return (
    "s-" +
    (h || "section-" + i)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 48)
  );
}

export function LegalProse({ doc }: { doc: keyof typeof LEGAL_DOCS }) {
  const d = LEGAL_DOCS[doc];
  const named = d.sections.filter((s) => s.h);
  return (
    <div className="izlegal">
      {named.length > 1 && (
        <nav className="izlegal-toc" aria-label="Contents">
          <p className="izlegal-toc-lab">contents</p>
          <ol>
            {d.sections.map((s, i) =>
              s.h ? (
                <li key={i}>
                  <a href={`#${anchor(s.h, i)}`}>{s.h}</a>
                </li>
              ) : null
            )}
          </ol>
        </nav>
      )}
      <article className="izlegal-body">
        {d.sections.map((s, i) => (
          <section key={i} id={s.h ? anchor(s.h, i) : undefined} className="izlegal-sec">
            {s.h && <h2 className="izlegal-h2">{s.h}</h2>}
            {s.blocks.map((b, k) => (
              <Block key={k} b={b} />
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
