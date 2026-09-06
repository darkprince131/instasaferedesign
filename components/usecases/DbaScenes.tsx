"use client";

import { Dba01 } from "./scenes/Dba01";

/* ============================================================
   DbaScenes — the use cases on /solutions/database-access.

   Same shell as VpnScenes and TpaScenes: copy above, scene below, one
   column at the full wrap width.

   NO ENGINE IS NAMED IN THE SCENE, AND THAT IS THE GUARDRAIL WORKING.
   The content master requires beta and alpha status to appear wherever
   database access is claimed; a scene that dropped "PostgreSQL" into a
   row would be making an engine claim without its label, and the
   engine table on the page is where that belongs. The scene argues
   about attribution instead, which is true of every engine on the list.

   Copy is lifted from the content master's § /solutions/database-access;
   the head is the page's own H1.
   ============================================================ */

const CASES = [
  {
    id: "shared-connection-strings",
    kicker: "Shared connection strings",
    h: "The shared key retires",
    p: "Connection strings in wikis and code, shared service accounts with no human behind them, and database-native logs that name accounts rather than people. A DBA or analyst authenticates as themselves and every session is attributed and logged like any other.",
    Scene: Dba01,
  },
];

export function DbaScenes() {
  return (
    <section className="uc-section iz-railed" id="use-cases">
      <div className="iz-wrap">
        <div className="uc-section-head">
          <span className="uc-kicker">Use cases</span>
          <h2 className="uc-h2">
            The connection-string spreadsheet <em>retires.</em>
          </h2>
        </div>
        {CASES.map((c) => (
          <div className="uc-case" key={c.id} id={c.id}>
            <div className="uc-case-copy">
              <span className="uc-kicker">{c.kicker}</span>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
            </div>
            <c.Scene />
          </div>
        ))}
      </div>
    </section>
  );
}
