"use client";

import { useEffect, useMemo, useState } from "react";
import { GLOSSARY, GLOSSARY_CATS, type GlossaryCat } from "./glossary-data";
import "./glossary.css";

/* ============================================================
   GlossaryList — the hundred terms, filterable, grouped, anchored.

   A search box narrows by term or definition; category chips narrow
   by group; each entry is an <article id={slug}> so the old
   /glossary/<slug> URLs (now redirects to /glossary/#slug) land on the
   definition itself, and the page scrolls to it on arrival. Every
   entry ends on the platform page the term leads to.

   Rendered through SolutionPage as a `node` section on /glossary.
   ============================================================ */

export function GlossaryList() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<GlossaryCat | null>(null);

  /* land on the hash the redirect carried */
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ block: "start" });
      el.classList.add("is-target");
    }
  }, []);

  const rows = useMemo(() => {
    const t = q.trim().toLowerCase();
    return GLOSSARY.filter((g) => (!cat || g.cat === cat) && (!t || g.term.toLowerCase().includes(t) || g.def.toLowerCase().includes(t)));
  }, [q, cat]);

  const groups = useMemo(() => {
    const m = new Map<GlossaryCat, typeof rows>();
    for (const c of GLOSSARY_CATS) {
      const list = rows.filter((r) => r.cat === c);
      if (list.length) m.set(c, list);
    }
    return m;
  }, [rows]);

  return (
    <div className="izgl">
      <div className="izgl-tools">
        <label className="izgl-search">
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the glossary"
            aria-label="Search the glossary"
            autoComplete="off"
          />
          <span className="izgl-count" aria-live="polite">
            {rows.length} of {GLOSSARY.length}
          </span>
        </label>
        <div className="izgl-cats" role="group" aria-label="Filter by category">
          <button type="button" className={`izgl-chip${cat === null ? " is-on" : ""}`} onClick={() => setCat(null)}>
            All
          </button>
          {GLOSSARY_CATS.map((c) => (
            <button key={c} type="button" className={`izgl-chip${cat === c ? " is-on" : ""}`} onClick={() => setCat(cat === c ? null : c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {groups.size === 0 && (
        <p className="izgl-empty">
          Nothing matches <b>{q}</b>. Try a shorter word, or clear the filter.
        </p>
      )}

      {[...groups.entries()].map(([c, list]) => (
        <section key={c} className="izgl-group">
          <h2 className="izgl-h2">
            {c} <span className="izgl-n">{list.length}</span>
          </h2>
          <div className="izgl-grid">
            {list.map((g) => (
              <article key={g.slug} id={g.slug} className="izgl-term">
                <h3 className="izgl-term-h">{g.term}</h3>
                <p>{g.def}</p>
                <a className="izgl-to" href={g.to}>
                  {g.toLabel} →
                </a>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
