"use client";

import { useId, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";

import { OBJECTIONS } from "./partners-data";

/* ============================================================
   PartnerObjections — the page's one signature interactive.

   Sits at roughly 45% scroll, which is the rule: a heavy interaction
   never opens a page and there is never a second one competing with it
   (feedback rule on interaction placement).

   WHAT IT IS FOR. Every other section on this page describes the
   program. This one hands the partner the actual sentences they will
   need in a room we are not in — the customer's objection in the
   customer's words, the answer in one breath, and the URL to send
   afterwards. It is the part of the page a partner bookmarks, which is
   why it is the part that got the interaction budget.

   ------------------------------------------------------------
   WHY IT IS A TABLIST AND NOT A CAROUSEL. The five objections are
   peers, not steps: a partner arrives wanting one of them and should
   reach it in a single action. Roving tabindex, arrow keys, Home and
   End are the ARIA tabs pattern, and they are here because a channel
   manager reading this on a laptop keyboard is a real person.

   MOBILE IS NOT A DEGRADED VERSION. Under 720px the same markup lays
   out as a stack: every response is visible at once, no panel, nothing
   behind a tap. The brief called for "collapses to a static accordion,
   no context lost" — a stack loses even less than an accordion, since
   nothing needs opening. That is a CSS decision (see partners.css), not
   a second component, so the two can never drift apart.

   NO JS, NO LOSS. The first objection's panel is rendered on the
   server, so a crawler and a visitor with a broken bundle both get a
   real answer and five real links rather than an empty shell.
   ============================================================ */

export function PartnerObjections() {
  const [active, setActive] = useState(OBJECTIONS[0].id);
  const base = useId();

  const activeIndex = OBJECTIONS.findIndex((o) => o.id === active);

  /* Arrow keys move BOTH focus and selection, which is the correct
     behaviour for a tablist whose panels are cheap to render — the
     alternative (select on Enter only) makes a keyboard user press two
     keys to read what a mouse user gets in one. */
  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const last = OBJECTIONS.length - 1;
    let next: number | null = null;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = activeIndex === last ? 0 : activeIndex + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = activeIndex === 0 ? last : activeIndex - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;

    if (next === null) return;
    e.preventDefault();
    const target = OBJECTIONS[next];
    setActive(target.id);
    document.getElementById(`${base}-tab-${target.id}`)?.focus();
  }

  return (
    <section className="ptr-obj iz-railed" aria-labelledby="ptr-obj-title">
      <div className="iz-wrap">
        <p className="ptr-eyebrow">The room you will be in</p>
        <h2 id="ptr-obj-title" className="ptr-h2">
          The five objections you will hear. And what answers them.
        </h2>
        <p className="ptr-lede">
          Pick the one you are expecting. You get the response, and the page to send afterwards.
        </p>

        <div className="ptr-objgrid">
          <div
            className="ptr-objchips"
            role="tablist"
            aria-label="Customer objections"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
          >
            {OBJECTIONS.map((o) => {
              const selected = o.id === active;
              return (
                <button
                  key={o.id}
                  type="button"
                  role="tab"
                  id={`${base}-tab-${o.id}`}
                  className={`ptr-objchip${selected ? " is-on" : ""}`}
                  aria-selected={selected}
                  aria-controls={`${base}-panel-${o.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(o.id)}
                >
                  <span className="ptr-objquote" aria-hidden="true">
                    &ldquo;
                  </span>
                  {o.chip}
                </button>
              );
            })}
          </div>

          {OBJECTIONS.map((o) => {
            const selected = o.id === active;
            return (
              <div
                key={o.id}
                role="tabpanel"
                id={`${base}-panel-${o.id}`}
                aria-labelledby={`${base}-tab-${o.id}`}
                className={`ptr-objpanel${selected ? " is-on" : ""}`}
                /* No aria-hidden here, deliberately. `display: none` on
                   the unselected panels already takes them out of the
                   accessibility tree on wide screens, and on mobile the
                   stylesheet shows all five — an aria-hidden mirroring
                   the desktop class would hide visible text from a
                   screen reader on exactly the layout where every
                   answer is supposed to be readable. */
              >
                <p className="ptr-objsaid">
                  <span aria-hidden="true">&ldquo;</span>
                  {o.chip}
                  <span aria-hidden="true">&rdquo;</span>
                </p>
                <p className="ptr-objsay">{o.response}</p>
                <a className="ptr-objlink" href={o.href}>
                  {o.linkLabel}
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
