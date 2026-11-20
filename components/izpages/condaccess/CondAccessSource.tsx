"use client";

import { useState } from "react";
import { Check, Prohibit, X } from "@phosphor-icons/react";

import { TRACE_MANAGED, TRACE_SIDELOADED, type TraceRow } from "./condaccess-data";

/* ============================================================
   CondAccessSource — the page's one operable interactive.

   SAME APP, SAME USER, TWO ANSWERS. The reader flips the install
   source and watches the trace change underneath. That is the whole
   argument of the page reduced to the one fact people get wrong:
   having the app is not the condition. Having been GIVEN the app by
   the management platform is.

   ------------------------------------------------------------
   IT STOPS WHERE THE POLICY STOPS. The sideloaded trace does not run
   four red crosses down the page. The secret key is absent, the
   decision is made there, and the two rows below it are marked NOT
   EVALUATED rather than failed — because that is what actually
   happens, and because a column of identical crosses teaches nobody
   which condition mattered.

   No scoring, no partial credit, no fifth outcome. Conditional access
   is binary and the interactive has to read that way or it is arguing
   for a different product.
   ============================================================ */

const TABS = [
  { id: "mdm", label: "Installed by MDM", rows: TRACE_MANAGED },
  { id: "side", label: "Sideloaded by the user", rows: TRACE_SIDELOADED },
] as const;

function Row({ r, decided }: { r: TraceRow; decided: boolean }) {
  return (
    <li className="cas-row" data-state={r.state}>
      <span className="cas-step">{r.step}</span>
      <span className="cas-k">{r.k}</span>
      <span className="cas-v">{r.v}</span>
      <span className="cas-mark" aria-hidden="true">
        {r.state === "ok" ? (
          <Check size={12} weight="bold" />
        ) : r.state === "bad" ? (
          <X size={12} weight="bold" />
        ) : null}
      </span>
      {decided ? <span className="cas-decided">decided here</span> : null}
    </li>
  );
}

export function CondAccessSource() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("mdm");
  const active = TABS.find((t) => t.id === tab) ?? TABS[0];
  const allowed = tab === "mdm";

  return (
    <div className="cas">
      <div className="cas-tabs" role="tablist" aria-label="App install source">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`cas-tab-${t.id}`}
            aria-selected={t.id === tab}
            aria-controls="cas-trace"
            className="cas-tab"
            data-on={t.id === tab ? "yes" : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        className="cas-panel"
        id="cas-trace"
        role="tabpanel"
        aria-labelledby={`cas-tab-${tab}`}
        data-verdict={allowed ? "allow" : "deny"}
      >
        <ul className="cas-trace">
          {active.rows.map((r) => (
            <Row key={r.step} r={r} decided={!allowed && r.state === "note"} />
          ))}
        </ul>

        <p className="cas-verdict">
          {allowed ? (
            <>
              <Check size={14} weight="bold" aria-hidden="true" />
              <b>Allow</b>
              <span>Microsoft 365 session opens</span>
            </>
          ) : (
            <>
              <Prohibit size={14} weight="fill" aria-hidden="true" />
              <b>Deny</b>
              <span>the app is present, the management is not</span>
            </>
          )}
        </p>
      </div>

      <p className="cas-caption">
        The user did everything right except the part that mattered. Installing the app is not the
        same as being given it.
      </p>
    </div>
  );
}
