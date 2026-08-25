"use client";

import { SealCheck } from "@phosphor-icons/react";

/* ============================================================
   PartnerScenes — the static furniture for /partners.

   Both pieces are STATIC. The page's one signature interaction is the
   objection handler at fold 2 (interaction-placement rule), and a hero
   that moves would compete with it.

   ------------------------------------------------------------
   RegistrationSlip is the hero's artifact, and it is the program in one
   object: a deal, with a partner's name on it, marked protected. That
   is the single promise a channel lead is scanning this page for, and
   showing it beats another paragraph claiming it.

   The account name is redacted rather than invented. A fake customer
   name on a partner page is a claim about a deal that does not exist,
   and this site does not publish counts or customers (the
   no-vanity-numbers rule). Bars say "someone's account, not yours to
   see" without asserting anything.

   One orange element, per the illustration catalogue rule: the
   protected seal. Everything else is line work.

   ------------------------------------------------------------
   DpdpRail is the compliance clock as a measured line rather than three
   dates in prose. The dates are the gazette's own (G.S.R. 846(E)) — the
   one set of hard numbers on this page that survived review — and the
   last tick carries the accent because 13 May 2027 is the date the
   partner's customer is actually budgeting against.
   ============================================================ */

const SLIP_ROWS: { k: string; v: string; redacted?: boolean }[] = [
  { k: "Account", v: "", redacted: true },
  { k: "Registered by", v: "your company" },
  { k: "Track", v: "Reseller" },
  { k: "Pre-sales", v: "SE joins the call" },
];

export function RegistrationSlip() {
  return (
    <figure className="ptr-slip" aria-labelledby="ptr-slip-cap">
      <div className="ptr-slipdoc" role="img" aria-label="A deal registration record, protected on the partner's name">
        <div className="ptr-slipbar">
          <span>Deal registration</span>
          <span className="ptr-slipid">IS-2026-0417</span>
        </div>

        <dl className="ptr-sliprows">
          {SLIP_ROWS.map((r) => (
            <div className="ptr-sliprow" key={r.k}>
              <dt>{r.k}</dt>
              <dd>
                {r.redacted ? (
                  <span className="ptr-slipredact" aria-label="redacted">
                    <i /><i /><i />
                  </span>
                ) : (
                  r.v
                )}
              </dd>
            </div>
          ))}
        </dl>

        <p className="ptr-slipseal">
          <SealCheck weight="fill" aria-hidden="true" />
          Protected on your name
        </p>

        <div className="ptr-slipfoot">
          <span>You own the relationship</span>
          <span>We join the customer call</span>
        </div>
      </div>
      <figcaption id="ptr-slip-cap" className="ptr-slipcap">
        Register the opportunity and it is yours to close.
      </figcaption>
    </figure>
  );
}

/* The three gazette dates, as one line. Notified → enforceable →
   compliance due; only the last one is a deadline anybody budgets
   against, so only the last one is accented. */
const DPDP_MARKS = [
  { date: "13 Nov 2025", label: "DPDP Rules notified", state: "done" },
  { date: "13 Nov 2026", label: "Board can penalise", state: "next" },
  { date: "13 May 2027", label: "Full compliance due", state: "due" },
];

export function DpdpRail() {
  return (
    <div className="ptr-rail" role="img" aria-label="DPDP timeline: rules notified 13 November 2025, enforcement powers 13 November 2026, full compliance due 13 May 2027">
      <div className="ptr-railline" aria-hidden="true" />
      <ol className="ptr-railmarks">
        {DPDP_MARKS.map((m) => (
          <li key={m.date} className={`ptr-railmark is-${m.state}`}>
            <span className="ptr-raildot" aria-hidden="true" />
            <span className="ptr-raildate">{m.date}</span>
            <span className="ptr-raillabel">{m.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
