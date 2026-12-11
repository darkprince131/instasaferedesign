/**
 * lib/exposure-check/sheet.ts
 *
 * THE RESULT SHEET. Run the engine against a list of domains, write down
 * what came back, and make it readable enough that a human can audit
 * every line by hand.
 *
 *   node lib/exposure-check/sheet.ts                 # the default list
 *   node lib/exposure-check/sheet.ts acme.com b.com  # an explicit list
 *
 * WHY THIS EXISTS. The unit tests prove the matching LOGIC against
 * synthetic fixtures. They prove nothing about the SIGNATURES, and a
 * signature tuned against invented data is a liability in a tool that
 * makes claims about real infrastructure. The only way to know whether
 * this thing works is to point it at real estates and read every row.
 *
 * WHAT IT SENDS is exactly what the live route sends: the same runCheck,
 * the same one unauthenticated GET per host at the root path, the same
 * identified user agent. It is not a scanner and this harness does not
 * make it one.
 *
 * Writes two files next to each other in docs/research/:
 *   exposure-check-run-<date>.md    the sheet, for reading
 *   exposure-check-run-<date>.csv   the same rows, for a spreadsheet
 */

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { normaliseDomain, runCheck, type CheckResult } from "./engine.ts";

/* ------------------------------------------------------------------ */
/* the target list                                                     */
/* ------------------------------------------------------------------ */

/**
 * Four kinds of target, because a sheet of one kind proves nothing.
 *
 *   control   we know what the answer should be; a wrong answer here is
 *             a bug, not a finding
 *   testbed   sites published by their owners for security testing
 *   estate    real organisations that publish remote access under
 *             conventional names, which is the case the tool is for
 */
export const TARGETS: { domain: string; kind: string; expect: string }[] = [
  { domain: "instasafe.com", kind: "control", expect: "clean — our own estate, nothing employee-facing is public" },
  { domain: "example.com", kind: "control", expect: "clean — a page with nothing behind it" },
  { domain: "microsoft.com", kind: "control", expect: "clean or SaaS-excluded — must NOT report Microsoft's own mail as exposed" },

  { domain: "vulnweb.com", kind: "testbed", expect: "Acunetix's published test estate — http only, unconventional names" },
  { domain: "testfire.net", kind: "testbed", expect: "IBM AltoroMutual demo bank" },
  { domain: "pentest-ground.com", kind: "testbed", expect: "Pentest-Tools' published practice lab" },
  { domain: "webappsecurity.com", kind: "testbed", expect: "Micro Focus zero.webappsecurity.com" },

  { domain: "httpforever.com", kind: "testbed", expect: "published http-only host — must come back reachable over http, not unconfirmed" },

  { domain: "stanford.edu", kind: "estate", expect: "vpn.stanford.edu is publicly documented" },
  { domain: "berkeley.edu", kind: "estate", expect: "large estate, published remote access" },
  { domain: "iitb.ac.in", kind: "estate", expect: "Indian institutional estate" },
  { domain: "iitm.ac.in", kind: "estate", expect: "Indian institutional estate" },
  { domain: "du.ac.in", kind: "estate", expect: "Indian institutional estate" },
  { domain: "ucla.edu", kind: "estate", expect: "large estate, published remote access" },
  { domain: "umich.edu", kind: "estate", expect: "large estate, published remote access" },
  { domain: "utexas.edu", kind: "estate", expect: "large estate, published remote access" },
  { domain: "nyu.edu", kind: "estate", expect: "large estate, published remote access" },
  { domain: "iisc.ac.in", kind: "estate", expect: "Indian institutional estate" },
  { domain: "iitk.ac.in", kind: "estate", expect: "Indian institutional estate" },
  { domain: "jnu.ac.in", kind: "estate", expect: "Indian institutional estate" },
  { domain: "annauniv.edu", kind: "estate", expect: "Indian institutional estate" },
];

/* ------------------------------------------------------------------ */

interface Row {
  domain: string;
  kind: string;
  expect: string;
  ok: boolean;
  error?: string;
  result?: CheckResult;
}

async function main() {
  const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const targets =
    args.length > 0
      ? args.map((d) => ({ domain: d, kind: "ad-hoc", expect: "" }))
      : TARGETS;

  const rows: Row[] = [];

  for (const t of targets) {
    const n = normaliseDomain(t.domain);
    if (!n.ok) {
      rows.push({ ...t, ok: false, error: n.reason });
      console.log(`  SKIP  ${t.domain} — ${n.reason}`);
      continue;
    }
    const started = Date.now();
    try {
      const result = await runCheck(n.value);
      result.elapsedMs = Date.now() - started;
      rows.push({ ...t, ok: true, result });
      const h = result.headline;
      console.log(
        `  ${result.verdict.toUpperCase().padEnd(11)} ${n.value.padEnd(24)} ` +
          `removes ${h.removes}  depends ${h.depends}  notOurs ${h.notOurs}  ` +
          `unid ${h.unidentified}  excluded ${result.excluded.length}  ` +
          `${result.stats.hostsReachable}/${result.stats.hostsProbed} reachable  ` +
          `${result.elapsedMs}ms`,
      );
    } catch (e) {
      const error = e instanceof Error ? e.message : String(e);
      rows.push({ ...t, ok: false, error });
      console.log(`  ERROR ${n.value} — ${error}`);
    }
  }

  const stamp = new Date().toISOString().slice(0, 10);
  const dir = join(process.cwd(), "docs", "research");
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, `exposure-check-run-${stamp}.md`), markdown(rows, stamp), "utf8");
  await writeFile(join(dir, `exposure-check-run-${stamp}.csv`), csv(rows), "utf8");
  console.log(`\nwrote docs/research/exposure-check-run-${stamp}.md and .csv\n`);
}

/* ------------------------------------------------------------------ */

function csv(rows: Row[]): string {
  const q = (s: unknown) => `"${String(s ?? "").replace(/"/g, '""')}"`;
  const out = [
    [
      "domain", "kind", "verdict", "removes", "depends", "not_ours", "unidentified",
      "excluded", "names_considered", "hosts_probed", "hosts_reachable", "elapsed_ms",
      "products", "error",
    ].join(","),
  ];
  for (const r of rows) {
    const s = r.result;
    out.push(
      [
        q(r.domain), q(r.kind), q(s?.verdict ?? "—"),
        q(s?.headline.removes ?? ""), q(s?.headline.depends ?? ""),
        q(s?.headline.notOurs ?? ""), q(s?.headline.unidentified ?? ""),
        q(s?.excluded.length ?? ""), q(s?.stats.namesConsidered ?? ""),
        q(s?.stats.hostsProbed ?? ""), q(s?.stats.hostsReachable ?? ""),
        q(s?.elapsedMs ?? ""),
        q((s?.findings ?? []).map((f) => `${f.host} = ${f.vendor ?? ""} ${f.product}`).join(" | ")),
        q(r.error ?? ""),
      ].join(","),
    );
  }
  return out.join("\n") + "\n";
}

function markdown(rows: Row[], stamp: string): string {
  const L: string[] = [];
  L.push(`# Exposure Check — run sheet, ${stamp}`);
  L.push("");
  L.push(
    "Produced by `node lib/exposure-check/sheet.ts`. Every row is the live engine: " +
      "one unauthenticated GET per live host, root path only, identified user agent. " +
      "Read the per-domain sections, not just the summary — the summary cannot tell you " +
      "whether an identification was *right*.",
  );
  L.push("");

  L.push("## Summary");
  L.push("");
  L.push("| Domain | Kind | Verdict | Removes | Depends | Not ours | Unid. | Excluded | Reachable | Time |");
  L.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |");
  for (const r of rows) {
    const s = r.result;
    if (!s) {
      L.push(`| \`${r.domain}\` | ${r.kind} | **error** | | | | | | | ${r.error ?? ""} |`);
      continue;
    }
    L.push(
      `| \`${r.domain}\` | ${r.kind} | **${s.verdict}** | ${s.headline.removes} | ` +
        `${s.headline.depends} | ${s.headline.notOurs} | ${s.headline.unidentified} | ` +
        `${s.excluded.length} | ${s.stats.hostsReachable}/${s.stats.hostsProbed} | ` +
        `${(s.elapsedMs / 1000).toFixed(1)}s |`,
    );
  }
  L.push("");

  for (const r of rows) {
    L.push(`## \`${r.domain}\``);
    L.push("");
    if (r.expect) L.push(`**Expected:** ${r.expect}`);
    L.push("");
    if (!r.result) {
      L.push(`Engine error: \`${r.error}\``);
      L.push("");
      continue;
    }
    const s = r.result;
    L.push(`**Verdict:** \`${s.verdict}\` · names considered ${s.stats.namesConsidered} · probed ${s.stats.hostsProbed} · reachable ${s.stats.hostsReachable}`);
    L.push("");
    L.push("```");
    for (const t of s.trace) L.push(`> ${t}`);
    L.push("```");
    L.push("");

    if (s.findings.length) {
      L.push("| Host | Bucket | Product | Evidence | Resolves to |");
      L.push("| --- | --- | --- | --- | --- |");
      for (const f of s.findings) {
        L.push(
          `| \`${f.host}\` | ${f.bucket} | ${[f.vendor, f.product].filter(Boolean).join(" ")} | ` +
            `\`${(f.evidence[0] ?? "").replace(/\|/g, "\\|")}\` | \`${f.finalUrl}\` |`,
        );
      }
      L.push("");
    } else {
      L.push("_No findings._");
      L.push("");
    }

    if (s.excluded.length) {
      L.push("**Excluded as third-party SaaS**");
      L.push("");
      for (const e of s.excluded) L.push(`- \`${e.host}\` — ${e.reason}`);
      L.push("");
    }
  }
  return L.join("\n") + "\n";
}

main();
