"use client";

import { useState } from "react";

import { izFontVars } from "@/lib/iz-fonts";
import { ExposureResultPreview } from "@/components/izpages/exposure/ExposureCheck";
import { SCENARIOS } from "@/components/izpages/exposure/exposure-fixtures";

/* DEV ONLY. The four result scenarios side by side, so the bucketed
   result can be argued about without needing somebody else's exposed
   infrastructure to produce one.

   It renders the SAME components the live page renders — the terminal
   frame, the verdict, the bucket groups, the finding cards and the
   excluded list all come out of ExposureCheck.tsx. If this looks right
   and the live page does not, the difference is the data, not the UI. */
export function ExposureDemo() {
  const [id, setId] = useState<string>(SCENARIOS[0].id);
  const current = SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];

  return (
    <div
      className={`iz xc iz-bd-macro ${izFontVars}`}
      data-theme="dark"
      data-system="orange"
    >
      <main className="xc-main" style={{ marginLeft: 0 }}>
        <section className="xc-sec">
          <div className="iz-ey">Dev · result scenarios</div>
          <h1 className="xc-h2">Exposure Check — the bucketed result.</h1>
          <p>
            Fixtures, not live checks: an exposed result needs somebody
            else&rsquo;s exposed infrastructure, and the only honest way to get
            one is to check a domain you have permission to check. Every domain
            below is under <code>.example</code>, which cannot be registered.
          </p>

          <div className="xc-btns" role="tablist" aria-label="Result scenario">
            {SCENARIOS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === id}
                className={`iz-btn ${s.id === id ? "iz-btn-pri" : "iz-btn-ghost"}`}
                onClick={() => setId(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="xc-callout">
            <p>
              <strong>{current.label}.</strong> {current.why}
            </p>
          </div>

          <ExposureResultPreview result={current.result} />
        </section>
      </main>
    </div>
  );
}
