import type { CheckResult } from "./engine.ts";

/* ============================================================
   WHAT IS KEPT FROM A CHECK — the four fields, and nothing else.

   SEPARATE FROM record.ts ON PURPOSE. record.ts carries `server-only`,
   which by design throws when it is loaded outside a server bundle —
   including from `node --test`. The promise on the page is about WHICH
   FIELDS survive, so the field selection is the part that has to be
   testable, and it has no side effects and no secrets to guard.
   lib/exposure-check/record.test.ts is the test; it fails if a fifth
   field appears here.

   THE PAGE SAYS, IN WRITING (components/izpages/exposure/
   exposure-copy.ts, DATA_PROMISE):

     "We record the domain checked and a summary of the result; we never
      store response contents."

   No host list, no evidence, no final URLs, no headers, no bodies, no IP
   address, no user agent. If anyone widens this, the page copy changes
   in the same commit.
   ============================================================ */

export interface LeadRecord {
  domain: string;
  verdict: CheckResult["verdict"];
  headline: CheckResult["headline"];
  checkedAt: string;
}

export function leadRecord(r: CheckResult): LeadRecord {
  return {
    domain: r.domain,
    verdict: r.verdict,
    headline: {
      removes: r.headline.removes,
      depends: r.headline.depends,
      notOurs: r.headline.notOurs,
      unidentified: r.headline.unidentified,
    },
    checkedAt: r.checkedAt,
  };
}
