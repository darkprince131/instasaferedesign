/**
 * lib/exposure-check/record.test.ts
 *
 * THE PAGE AND THE STORE HAVE TO AGREE.
 *
 * The method section says, in writing: "We record the domain checked and
 * a summary of the result; we never store response contents." Nobody
 * reading record.ts in six months will remember that a sentence on a
 * marketing page depends on it, so this test is where they find out. A
 * fifth field in the record fails it, and the fix is to change the page
 * copy in the same commit — not to delete the assertion.
 *
 * A ZTNA vendor caught overstating its own data handling loses
 * considerably more than this page will ever earn.
 */

import assert from "node:assert/strict";
import { test } from "node:test";

import { headlineFor } from "../../components/izpages/exposure/exposure-copy.ts";
import type { CheckResult } from "./engine.ts";
import { leadRecord } from "./lead-record.ts";

const result = {
  domain: "acme.com",
  verdict: "exposed",
  headline: { removes: 4, depends: 1, notOurs: 1, unidentified: 2 },
  trace: ["dns: 5 remote-access hostnames resolved"],
  findings: [
    {
      host: "vpn.acme.com",
      vendor: "Fortinet",
      product: "FortiGate SSL-VPN portal",
      cls: "VPN",
      clsLabel: "Remote access / VPN gateway",
      bucket: "REMOVES",
      bucketLabel: "Can come off the internet",
      bucketClaim: "…",
      confidence: "high",
      evidence: ["set-cookie matches SVPNCOOKIE"],
      server: "nginx",
      finalUrl: "https://vpn.acme.com/remote/login",
    },
  ],
  excluded: [{ host: "mail.acme.com", reason: "resolves to outlook.com" }],
  stats: { hostsProbed: 14 },
  checkedAt: "2026-11-17T06:39:00.000Z",
  elapsedMs: 4200,
} as unknown as CheckResult;

test("the stored record is domain, verdict, headline and timestamp — nothing else", () => {
  const kept = leadRecord(result);
  assert.deepEqual(Object.keys(kept).sort(), [
    "checkedAt",
    "domain",
    "headline",
    "verdict",
  ]);
  assert.deepEqual(Object.keys(kept.headline).sort(), [
    "depends",
    "notOurs",
    "removes",
    "unidentified",
  ]);
});

test("no response content survives the record", () => {
  /* The serialised form is what reaches disk, so it is the serialised
     form that gets searched: a nested field added later would slip past
     a key check on the top level. */
  const wire = JSON.stringify(leadRecord(result));
  for (const leak of [
    "vpn.acme.com",
    "SVPNCOOKIE",
    "nginx",
    "FortiGate",
    "remote/login",
    "mail.acme.com",
    "outlook.com",
    "dns:",
  ]) {
    assert.ok(!wire.includes(leak), `the record leaked ${leak}`);
  }
});

/* ---------- the headline never leads on a raw total ---------- */

test("the headline leads with the REMOVES count", () => {
  const h = headlineFor({ removes: 4, depends: 1, notOurs: 1, unidentified: 2 });
  assert.equal(h.head, "4 of these can come off the internet.");
  assert.ok(h.sub.includes("1 more depends on who signs in there."));
  assert.ok(h.sub.includes("1 is meant to be public."));
  /* Eight findings in total, and the number eight appears nowhere: a
     total implies we act on all of it. */
  assert.ok(!`${h.head} ${h.sub}`.includes("8"));
});

test("one surface is singular", () => {
  const h = headlineFor({ removes: 1, depends: 0, notOurs: 0, unidentified: 0 });
  assert.equal(h.head, "1 of these can come off the internet.");
});

test("zero REMOVES says so rather than inflating", () => {
  const h = headlineFor({ removes: 0, depends: 2, notOurs: 1, unidentified: 0 });
  assert.equal(h.head, "Nothing here only your own people use.");
  assert.ok(h.sub.includes("2 more depend on who signs in there."));
  assert.ok(h.sub.includes("1 is meant to be public."));
});

test("unidentified prompts are named as uncounted", () => {
  const h = headlineFor({ removes: 2, depends: 0, notOurs: 0, unidentified: 3 });
  assert.ok(h.sub.includes("Not counted"));
});

/* ---------- the page copy still says what the store does ---------- */

test("the page's data promise matches what is kept", async () => {
  const { DATA_PROMISE, ENVELOPE } = await import(
    "../../components/izpages/exposure/exposure-copy.ts"
  );
  assert.match(DATA_PROMISE, /never store response contents/i);
  assert.match(DATA_PROMISE, /domain checked/i);
  /* And the envelope the engine is held to. Widen the engine past one
     unauthenticated GET at the root path and this sentence becomes
     false. */
  assert.match(ENVELOPE, /no ports are scanned/i);
  assert.match(ENVELOPE, /no paths are enumerated/i);
  assert.match(ENVELOPE, /no credentials are tried/i);
});
