/**
 * lib/exposure-check/probe-dump.ts
 *
 * One host in, the raw response out: status, final URL, headers, cookies
 * and a body excerpt, plus whatever the fingerprinter made of it.
 *
 *   node lib/exposure-check/probe-dump.ts vpn.stanford.edu remote.example.com
 *
 * THIS IS THE TUNING TOOL. A signature written against a fixture proves
 * the matcher works; only a real response tells you whether the pattern
 * is the right pattern. Run this against anything the sheet reported as
 * reachable-but-unidentified, and against anything it identified that
 * you want to check by hand.
 *
 * It sends exactly what the engine sends. It is not a scanner.
 */

import { fingerprint, probe } from "./engine.ts";

const BODY_CHARS = 1200;

async function main() {
  const hosts = process.argv.slice(2);
  if (hosts.length === 0) {
    console.error("usage: node lib/exposure-check/probe-dump.ts <host> [host...]");
    process.exit(1);
  }

  for (const host of hosts) {
    console.log("\n" + "=".repeat(74));
    console.log(host);
    console.log("=".repeat(74));

    const p = await probe(host);
    if (!p.reachable) {
      console.log("  UNREACHABLE over https");
      continue;
    }

    console.log(`  status     ${p.status}`);
    console.log(`  final url  ${p.finalUrl}`);
    console.log("  headers");
    for (const [k, v] of Object.entries(p.headers ?? {})) {
      console.log(`    ${k}: ${String(v).slice(0, 110)}`);
    }
    if (p.cookies?.length) {
      console.log("  set-cookie");
      for (const c of p.cookies) console.log(`    ${c.slice(0, 110)}`);
    } else {
      console.log("  set-cookie  (none)");
    }

    const body = (p.body ?? "").replace(/\s+/g, " ").trim();
    console.log(`  body       ${body.length} chars`);
    console.log("    " + body.slice(0, BODY_CHARS));

    const sig = fingerprint(p);
    console.log("  fingerprint");
    if (!sig) {
      console.log("    NO MATCH");
    } else {
      console.log(`    ${sig.id} — ${[sig.vendor, sig.product].filter(Boolean).join(" ")}`);
      console.log(`    bucket ${sig.bucket} · confidence ${sig.confidence}`);
      for (const e of sig.evidence) console.log(`    evidence: ${e}`);
    }
  }
}

main();
