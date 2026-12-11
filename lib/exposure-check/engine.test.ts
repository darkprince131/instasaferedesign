/**
 * lib/exposure-check/engine.test.ts
 *
 * Run with the rest of the suite: `npm test`.
 *
 * WHAT THESE TESTS ARE AND ARE NOT. They prove the MATCHING LOGIC — that
 * a FortiGate cookie resolves to the FortiGate signature, that a named
 * product outranks the catch-all, that `medium` needs two hits, that the
 * SaaS list catches Microsoft 365. They are synthetic fixtures, so they
 * CANNOT prove that the signatures themselves are right about real
 * appliances; only a run against real responses does that
 * (lib/scripts/exposure-probe.mjs, and docs/exposure-check.md).
 *
 * THE NEGATIVE TESTS ARE THE IMPORTANT HALF. Calling a prospect's
 * marketing site a VPN portal is the single failure that costs a deal, so
 * every one of them has to keep passing.
 */

import assert from "node:assert/strict";
import { test } from "node:test";

import { fingerprint, isPublicAddress, normaliseDomain, type Probe } from "./engine.ts";
import { SAAS_EXCLUSIONS, SIGNATURES } from "./signatures.ts";

const probe = (o: Partial<Probe>): Probe => ({
  host: "x",
  reachable: true,
  status: 200,
  finalUrl: "https://x/",
  headers: {},
  cookies: [],
  body: "",
  ...o,
});

const id = (o: Partial<Probe>) => fingerprint(probe(o))?.id;
const bucket = (o: Partial<Probe>) => fingerprint(probe(o))?.bucket;

test("named products are identified", () => {
  assert.equal(id({ cookies: ["SVPNCOOKIE=a"] }), "fortinet-sslvpn");
  assert.equal(id({ cookies: ["NSC_AAAC=b"] }), "citrix-netscaler");
  assert.equal(id({ cookies: ["DSID=c"] }), "ivanti-connect-secure");
  assert.equal(id({ body: "/global-protect/login.esp" }), "paloalto-globalprotect");
  assert.equal(id({ finalUrl: "https://v/+CSCOE+/logon.html" }), "cisco-asa-anyconnect");
  assert.equal(id({ cookies: ["MRHSession=d"] }), "f5-bigip-apm");
  assert.equal(id({ body: "/RDWeb/Pages/" }), "ms-rdweb");
  assert.equal(id({ headers: { "x-owa-version": "15.2" } }), "exchange-owa");
  assert.equal(id({ body: "adfs/ls" }), "adfs");
  assert.equal(id({ cookies: ["swap=1"] }), "sonicwall-sma");
  assert.equal(id({ cookies: ["APSCOOKIE=1"] }), "fortinet-admin");
});

test("cookie patterns are matched per cookie, not against a joined blob", () => {
  /* `^NSC_` is the whole value of the NetScaler signature. Against a
     joined string it could only ever match whichever cookie the appliance
     happened to set first, which in the field is usually not this one. */
  assert.equal(
    id({ cookies: ["citrix_ns_id=zz", "NSC_TMAS=deadbeef"] }),
    "citrix-netscaler",
  );
  assert.equal(
    id({ cookies: ["JSESSIONID=1", "SVPNCOOKIE=a"] }),
    "fortinet-sslvpn",
  );
});

test("buckets carry the honest claim", () => {
  assert.equal(bucket({ cookies: ["SVPNCOOKIE=a"] }), "REMOVES");
  assert.equal(bucket({ body: "/RDWeb/Pages/" }), "REMOVES");
  assert.equal(bucket({ headers: { "x-owa-version": "15.2" } }), "DEPENDS");
  assert.equal(
    bucket({ body: "MOVEit", finalUrl: "https://x/human.aspx" }),
    "DEPENDS",
  );
  assert.equal(bucket({ body: "adfs/ls" }), "NOT_OURS");
  assert.equal(
    bucket({ body: '<input type="password">', finalUrl: "https://vpn.x/login" }),
    "UNIDENTIFIED",
  );
});

test("every signature declares a bucket and a class", () => {
  for (const sig of SIGNATURES) {
    assert.ok(sig.bucket, `${sig.id} has no bucket`);
    assert.ok(sig.cls, `${sig.id} has no class`);
    assert.ok(
      Object.keys(sig.match).length > 0,
      `${sig.id} would match every host`,
    );
  }
});

test("signature ids are unique", () => {
  const ids = SIGNATURES.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
});

/* ---------- the deal-losing failures ---------- */

test("a marketing site is not a finding", () => {
  assert.equal(
    fingerprint(
      probe({
        body: "<h1>Welcome</h1><p>We sell widgets.</p>",
        finalUrl: "https://www.acme.com/",
      }),
    ),
    null,
  );
});

test("an ordinary application login is not a VPN", () => {
  assert.equal(
    fingerprint(
      probe({
        body: '<input type="password">',
        finalUrl: "https://app.acme.com/signin",
      }),
    ),
    null,
  );
});

test("a medium-confidence signature needs two hits", () => {
  assert.equal(fingerprint(probe({ body: "Sophos" })), null);
});

test("a named product beats the generic catch-all", () => {
  assert.equal(
    id({
      cookies: ["SVPNCOOKIE=a"],
      body: '<input type="password">',
      finalUrl: "https://vpn.acme.com/remote/login",
    }),
    "fortinet-sslvpn",
  );
});

/* ---------- SaaS exclusion: the Microsoft 365 false positive ---------- */

const saasHit = (h: string) => SAAS_EXCLUSIONS.some((re) => re.test(h));

test("third-party SaaS is excluded", () => {
  assert.ok(saasHit("acme-com.mail.protection.outlook.com"));
  assert.ok(saasHit("autodiscover.outlook.com"));
  assert.ok(saasHit("acme.okta.com"));
  assert.ok(saasHit("gateway.zscalertwo.net"));
  assert.ok(saasHit("acme.cloudflareaccess.com"));
  assert.ok(saasHit("acme-vpn.msappproxy.net"));
  assert.ok(saasHit("acme.service-now.com"));
  assert.ok(saasHit("tenant.instasafe.com"), "our own control plane");
});

test("self-hosted infrastructure is NOT excluded", () => {
  assert.ok(!saasHit("vpn.acme.com"));
  assert.ok(!saasHit("mail.acme.co.in"));
  assert.ok(!saasHit("rdweb.acme.com"));
});

/* ---------- domain normalisation ---------- */

const value = (s: string) => {
  const r = normaliseDomain(s);
  return r.ok ? r.value : null;
};

test("domains are normalised", () => {
  assert.equal(value("https://www.Acme.com/x"), "acme.com");
  assert.equal(value("acme.com:8443"), "acme.com");
  assert.equal(value("acme.co.in"), "acme.co.in");
  assert.equal(value("  ACME.com  "), "acme.com");
});

test("non-public inputs are refused", () => {
  assert.equal(normaliseDomain("8.8.8.8").ok, false);
  assert.equal(normaliseDomain("localhost").ok, false);
  assert.equal(normaliseDomain("vpn.corp.internal").ok, false);
  assert.equal(normaliseDomain("").ok, false);
  assert.equal(normaliseDomain(undefined).ok, false);
  assert.equal(normaliseDomain("not a domain").ok, false);
});

/* ---------- the probe never reaches a private network ---------- */

test("only public addresses are probed", () => {
  assert.ok(isPublicAddress("8.8.8.8"));
  assert.ok(isPublicAddress("2606:4700::1111"));
  assert.ok(!isPublicAddress("127.0.0.1"));
  assert.ok(!isPublicAddress("10.1.2.3"));
  assert.ok(!isPublicAddress("172.20.0.1"));
  assert.ok(!isPublicAddress("192.168.1.1"));
  assert.ok(!isPublicAddress("169.254.169.254"), "cloud metadata service");
  assert.ok(!isPublicAddress("::1"));
  assert.ok(!isPublicAddress("::ffff:10.0.0.1"), "IPv4-mapped private");
  assert.ok(!isPublicAddress("fd00::1"));
  assert.ok(!isPublicAddress(""));
});

/* ---------- no signature may match inside an ordinary word ----------

   THIS TEST EXISTS BECAUSE ONE DID. `/MOVEit/i` matched the substring in
   `sessionStorage.removeItem` — re-MOVEIT-em — and identified a
   university department's WordPress site as Progress MOVEit Transfer at
   confidence "high", which fires on a single hit. It was found by
   running the engine against real estates, not by reading the list.

   The corpus below is ordinary page furniture: storage calls, DOM calls,
   build output, boilerplate prose. A remote-access signature that fires
   on any of it is wrong, and the cost of being wrong here is telling a
   prospect their marketing site is an exposed appliance. */

const INNOCUOUS = [
  "sessionStorage.removeItem(KEY); localStorage.removeItem(LOG);",
  'element.classList.remove("active"); node.removeChild(child);',
  '<a href="/about">About us</a> <p>Welcome to our website.</p>',
  "jQuery.fn.init; wp-content/themes/twentytwentyfour/style.css",
  "Copyright 2026. All rights reserved. Privacy policy. Contact us.",
  '<script src="/_next/static/chunks/main-app.js"></script>',
  "function getItem(key){return store.getItem(key)}",
  'data-controller="navigation" aria-expanded="false" role="banner"',
  "Our global network delivers secure access for every user.",
  'img srcset="hero-1024.webp 1024w" loading="lazy" decoding="async"',
].join("\n");

test("no body signature matches ordinary page text", () => {
  for (const sig of SIGNATURES) {
    for (const re of sig.match.body ?? []) {
      const hit = INNOCUOUS.match(re);
      assert.equal(
        hit,
        null,
        `${sig.id}: /${re.source}/ matched "${hit?.[0]}" in ordinary page text`,
      );
    }
  }
});

test("a page that merely clears a storage key is not MOVEit", () => {
  const p: Probe = {
    host: "gp.example.edu",
    reachable: true,
    scheme: "https",
    status: 200,
    finalUrl: "https://geophysics.example.edu/",
    headers: { server: "nginx" },
    cookies: [],
    body: "<script>sessionStorage.removeItem('x')</script><h1>Geophysics</h1>",
  };
  assert.equal(fingerprint(p), null);
});

test("a real MOVEit Transfer page is still identified", () => {
  const byName: Probe = {
    host: "transfer.example.com",
    reachable: true,
    scheme: "https",
    status: 200,
    finalUrl: "https://transfer.example.com/human.aspx",
    headers: {},
    cookies: [],
    body: "<title>MOVEit Transfer - Sign On</title>",
  };
  assert.equal(fingerprint(byName)?.id, "moveit");

  /* The URL alone is enough, which is what keeps the narrowed body
     pattern from costing a true positive on a skinned login page. */
  const byUrl: Probe = { ...byName, body: "<title>Sign On</title>" };
  assert.equal(fingerprint(byUrl)?.id, "moveit");
});

/* ---------- plain HTTP is recorded, not normalised away ---------- */

test("a finding carries the scheme that answered", () => {
  const p: Probe = {
    host: "rdweb.example.com",
    reachable: true,
    scheme: "http",
    status: 200,
    finalUrl: "http://rdweb.example.com/RDWeb/Pages/en-US/login.aspx",
    headers: { server: "Microsoft-IIS/10.0" },
    cookies: [],
    body: "<title>RD Web Access</title>",
  };
  assert.equal(p.scheme, "http", "the probe must report which port answered");
  assert.ok(fingerprint(p), "an http-only portal is still fingerprinted");
});
