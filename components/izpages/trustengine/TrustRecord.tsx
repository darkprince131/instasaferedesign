"use client";

import { ConsoleRow } from "@/components/home2/ConsoleRow";
import { IzPanel } from "@/components/home2/IzPanel";

/* ============================================================
   TrustRecord — the 202 event types, as one expanded entry.

   A count of event types is the least persuasive way to say this. The
   persuasive version is one record opened up, because the argument is
   not "we log a lot", it is "the log carries the REASONING" — the
   inputs that produced the verdict, not just the verdict. So the panel
   is a single audit entry with its readings still attached, which is
   exactly what an auditor asking "why was this allowed" is asking to
   see.

   Deliberately the mirror of the tracer: the tracer runs a decision
   forwards, this reads one back. Same grammar, opposite direction,
   and the row is reversed so the page does not put two consoles on
   the same side of the column in a row.
   ============================================================ */

const ENTRY: { k: string; v: string; kind?: "verdict" | "reading" }[] = [
  { k: "event", v: "policy decision · 1 of 202 types" },
  { k: "subject", v: "sophia@acme.co · finance" },
  { k: "target", v: "erp-core" },
  { k: "identity", v: "directory match · MFA satisfied", kind: "reading" },
  { k: "device", v: "bound · posture 25 of 25", kind: "reading" },
  { k: "location", v: "SG · 41 min after an IN login", kind: "reading" },
  { k: "time", v: "03:20 IST · outside window", kind: "reading" },
  { k: "behaviour", v: "off baseline", kind: "reading" },
  { k: "score", v: "84 of 100 · threshold 40" },
  { k: "response", v: "session termination · alert raised", kind: "verdict" },
];

export function TrustRecord() {
  return (
    <ConsoleRow
      reverse
      eyebrow="The record"
      title={
        <>
          Every verdict, <em>with its reasons</em>.
        </>
      }
      body={[
        "Every input read, every decision made and every action taken becomes structured, exportable evidence. Logins, failures, posture results, policy decisions, session starts and ends, and in-session actions are all one of 202 event types.",
        "The part that matters at audit time is not the count. It is that the entry keeps the readings that produced the verdict, so the answer to a question about last March is a log line rather than a meeting.",
      ]}
      facts={[
        ["202", "event types"],
        ["11", "built-in report types"],
        ["7", "SIEM export formats"],
      ]}
      ctaLabel="See how ZTAA sessions are recorded"
      ctaHref="/zero-trust-application-access"
    >
      <div className="te-rec">
        <span className="te-rec-kick te-mono te-dim">
          audit entry<i aria-hidden="true">_</i>
        </span>
        <IzPanel title="event.detail" type="record" footerLeft="one entry, opened" footerRight="exportable to your SIEM">
          <dl className="te-rec-body">
            {ENTRY.map((e) => (
              <div className={`te-rec-row${e.kind ? ` is-${e.kind}` : ""}`} key={e.k}>
                <dt>{e.k}</dt>
                <dd>{e.v}</dd>
              </div>
            ))}
          </dl>
        </IzPanel>
      </div>
    </ConsoleRow>
  );
}
