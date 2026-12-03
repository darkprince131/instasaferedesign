/**
 * lib/scripts/exposure-probe.mjs — the signature tuning rig.
 *
 *   node lib/scripts/exposure-probe.mjs instasafe.com [more.example …]
 *
 * WHY THIS EXISTS. lib/exposure-check/engine.test.ts proves the MATCHING
 * LOGIC against synthetic fixtures. It cannot prove that the signatures
 * are right about real appliances, because the fixtures were written by
 * the same person as the signatures. Signatures tuned against invented
 * data are a liability in a tool that makes claims about real
 * infrastructure, so before anyone sees a result this has to be run
 * against real responses and the output read by hand.
 *
 * WHAT IT DUMPS, per host: status, final URL, every response header,
 * every Set-Cookie, and the first 2KB of body — plus what the
 * fingerprinter made of it, so a wrong identification is visible beside
 * the evidence that produced it. The full bodies go to disk.
 *
 * WHAT TO CHECK, for every line, in this order:
 *   1. Is the product identification right?
 *   2. Is the BUCKET right — read it as if the prospect's own network
 *      team is reading it? REMOVES is a claim; DEPENDS and NOT_OURS cost
 *      us something and have to be honest.
 *   3. Did any third-party SaaS slip through to a finding?
 *   4. Did a plain marketing site produce a finding? That is the single
 *      failure that costs a deal.
 * Then fix lib/exposure-check/signatures.ts and re-run `npm test`.
 *
 * DOMAINS ARE ARGUMENTS, NEVER A FILE THIS SCRIPT KNOWS ABOUT. There is
 * deliberately no built-in list and no --all. Every run names its
 * targets out loud, because the targets are other people's
 * infrastructure: your own domains, customers who have given permission,
 * and portals you can legitimately reach. Nothing else.
 *
 * It sends exactly what the live tool sends — one unauthenticated GET per
 * host, root path only, identified user agent. It is the engine, not a
 * second implementation, so a result here is a result there.
 */

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const { runCheck, probe, CONFIG } = await import(
  new URL("../exposure-check/engine.ts", import.meta.url).href
);

const domains = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const outDir = join(process.cwd(), ".data", "probe");

if (domains.length === 0) {
  console.error(
    "\nusage: node lib/scripts/exposure-probe.mjs <domain> [domain …]\n\n" +
      "  Name the domains. Your own, customers who have given permission,\n" +
      "  and public portals you can legitimately reach — nothing else.\n",
  );
  process.exit(1);
}

await mkdir(outDir, { recursive: true });

console.log(`\nua: ${CONFIG.UA}`);
console.log(`one GET per host · root path only · ${domains.length} domain(s)\n`);

for (const domain of domains) {
  console.log(`\n${"=".repeat(70)}\n${domain}\n${"=".repeat(70)}`);

  const started = Date.now();
  const result = await runCheck(domain);
  result.elapsedMs = Date.now() - started;

  for (const line of result.trace) console.log(`  > ${line}`);
  console.log(
    `\n  verdict: ${result.verdict}  ` +
      `removes ${result.headline.removes} · depends ${result.headline.depends} · ` +
      `not-ours ${result.headline.notOurs} · unidentified ${result.headline.unidentified}` +
      `  (${result.elapsedMs}ms)`,
  );

  if (result.findings.length > 0) {
    console.log("\n  FINDINGS — check the product AND the bucket:");
    for (const f of result.findings) {
      console.log(
        `    [${f.bucket}] ${f.host}\n` +
          `        ${f.vendor ?? "(unnamed)"} ${f.product}  (${f.confidence})\n` +
          `        evidence: ${f.evidence.join(" | ")}\n` +
          `        final:    ${f.finalUrl}`,
      );
    }
  } else {
    console.log("\n  FINDINGS — none.");
  }

  if (result.excluded.length > 0) {
    console.log("\n  EXCLUDED as third-party SaaS:");
    for (const e of result.excluded) console.log(`    ${e.host} — ${e.reason}`);
  }

  /* The raw responses, so a disagreement can be settled by reading what
     the host actually sent rather than by re-running and hoping. Every
     probed host, findings or not: the hosts that produced NOTHING are
     where the missing signatures are. */
  const hosts = [
    ...new Set([
      ...result.findings.map((f) => f.host),
      ...result.excluded.map((e) => e.host),
      domain,
      `www.${domain}`,
    ]),
  ];

  const raw = [];
  for (const host of hosts) {
    const p = await probe(host);
    raw.push({
      host,
      reachable: p.reachable,
      status: p.status ?? null,
      finalUrl: p.finalUrl ?? null,
      headers: p.headers ?? {},
      cookies: p.cookies ?? [],
      bodyExcerpt: (p.body ?? "").slice(0, 2048),
      bodyBytes: (p.body ?? "").length,
    });
  }

  const file = join(outDir, `${domain}.json`);
  await writeFile(file, JSON.stringify({ result, raw }, null, 2), "utf8");
  console.log(`\n  raw responses written: ${file}`);
}

console.log(
  "\nRead every FINDING line above by hand. A wrong bucket is worse than a\n" +
    "missing signature, and a finding on a marketing site is worse than both.\n",
);
