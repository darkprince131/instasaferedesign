/**
 * lib/exposure-check/engine.ts — the Exposure Check engine.
 *
 * DOES:   DNS-over-HTTPS discovery, certificate-transparency enrichment,
 *         ONE unauthenticated GET per live host over HTTPS — and, only
 *         where nothing answered there, ONE more over plain HTTP —
 *         product fingerprinting, bucket classification.
 *
 * NEVER:  port scans, path enumeration, payloads, auth attempts,
 *         vulnerability assertions.
 *
 * THE OPERATING ENVELOPE, and why it is drawn here rather than in a policy
 * document: identified user-agent with a contact address, unauthenticated,
 * one request per host, ROOT PATH ONLY, rate limited at the route, and a
 * method published in full on the page. That is the defensible shape of a
 * tool that makes claims about other people's infrastructure. Anything
 * that adds path enumeration, port scanning, request payloads or
 * authentication attempts leaves it. Do not extend this file in that
 * direction without counsel.
 *
 * No Next imports here on purpose: everything is testable from plain node
 * (see engine.test.ts), and the route handler is a thin wrapper.
 */

import { lookup as dnsLookup } from "node:dns";
import { Resolver } from "node:dns/promises";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import type { LookupFunction } from "node:net";

import {
  BUCKETS,
  CLASSES,
  SAAS_EXCLUSIONS,
  SIGNATURES,
  WORDLIST,
  type Bucket,
  type Signature,
} from "./signatures.ts";

export const CONFIG = {
  MAX_HOSTS_PROBED: 40,
  PROBE_TIMEOUT_MS: 4000,
  CT_TIMEOUT_MS: 2500,
  DNS_TIMEOUT_MS: 2500,
  MAX_CNAME_HOPS: 5,
  /* How many names to probe on a domain with a wildcard DNS record. See
     the wildcard note in runCheck: every name "resolves" there, so the
     list is meaningless and the only thing probing more of it achieves is
     forty requests at one address inside a second. */
  WILDCARD_PROBE_BUDGET: 10,
  BODY_SLICE_BYTES: 49152,
  MAX_REDIRECTS: 5,
  RATE_LIMIT_PER_HOUR: 12,
  UA:
    "InstaSafe-Exposure-Check/1.0 (+https://instasafe.com/research/exposure-check/; " +
    "one unauthenticated GET; abuse@instasafe.com)",
};

/* ================================================================== */
/* types                                                               */
/* ================================================================== */

export interface Probe {
  host: string;
  reachable: boolean;
  /**
   * Which of the two default web ports answered.
   *
   * "http" IS ITSELF PART OF THE FINDING. A login page that answers on
   * plain HTTP is not a lesser exposure than one on HTTPS — the
   * credentials it asks for cross the network in clear text. The result
   * says so rather than quietly normalising it away.
   */
  scheme?: "https" | "http";
  status?: number;
  finalUrl?: string;
  headers?: Record<string, string>;
  /** Each Set-Cookie value, unjoined, so `^`-anchored patterns work. */
  cookies?: string[];
  body?: string;
}

export interface Finding {
  host: string;
  vendor: string | null;
  product: string;
  cls: string;
  clsLabel: string;
  bucket: Bucket;
  bucketLabel: string;
  bucketClaim: string;
  confidence: string;
  context?: string;
  evidence: string[];
  server: string | null;
  finalUrl: string;
  /**
   * Whether the credential prompt answered over TLS or in clear text.
   * Shown on the card, because a login page on plain HTTP sends what it
   * collects across the network unencrypted, and that is worth one line.
   */
  scheme: "https" | "http";
}

export interface CheckResult {
  domain: string;
  verdict: "exposed" | "clean" | "unconfirmed";
  headline: {
    removes: number;
    depends: number;
    notOurs: number;
    unidentified: number;
  };
  trace: string[];
  findings: Finding[];
  excluded: { host: string; reason: string }[];
  stats: Record<string, number>;
  checkedAt: string;
  elapsedMs: number;
}

/** The order findings are rendered in, and the order the headline reads. */
export const BUCKET_ORDER: Bucket[] = [
  "REMOVES",
  "DEPENDS",
  "NOT_OURS",
  "UNIDENTIFIED",
];

/* ================================================================== */
/* pipeline                                                            */
/* ================================================================== */

export async function runCheck(domain: string): Promise<CheckResult> {
  const trace: string[] = [];

  /* --- 1. discovery: the conventional names --------------------------
     One DNS-over-HTTPS query per name, in parallel, capturing the full
     CNAME chain because the chain is what the SaaS exclusion reads. */
  const [dnsHits, wildcard] = await Promise.all([
    resolveMany(WORDLIST.map((w) => `${w}.${domain}`)),
    wildcardAddresses(domain),
  ]);

  /* A WILDCARD CHANGES WHAT DISCOVERY MEANS. With `*.domain` pointing at
     one address, every name in the wordlist "resolves" and the count is
     meaningless — so say that, rather than printing a number a sceptical
     reader can disprove with one `dig`. The names are still probed,
     because a reverse proxy on that address may well serve a real
     vpn vhost, but the budget is cut right down: forty requests to a
     single address inside a second is indistinguishable from an attack
     at the other end, and would get this box blocked. */
  const onOwnRecord = (r: Resolution) =>
    r.chain.length > 0 || r.addresses.some((a) => !wildcard.includes(a));

  if (wildcard.length > 0) {
    const own = dnsHits.filter(onOwnRecord).length;
    trace.push(
      "dns: wildcard record answers every name — hostnames alone prove nothing here",
    );
    trace.push(
      `dns: ${own} hostname${own === 1 ? "" : "s"} with a record of its own`,
    );
  } else {
    trace.push(
      `dns: ${dnsHits.length} remote-access hostname${dnsHits.length === 1 ? "" : "s"} resolved`,
    );
  }

  /* --- 2. enrichment: certificate transparency -----------------------
     Best effort, and deliberately NOT the primary path. crt.sh is slow
     and frequently unavailable, and a user-facing check must never hang
     waiting for it. A failure here is a trace line, not an error. */
  const resolved = new Map<string, Resolution>();
  for (const h of dnsHits) resolved.set(h.name, h);

  const extra = new Set<string>([domain, `www.${domain}`]);
  try {
    const ct = await certificateTransparency(domain);
    let fresh = 0;
    for (const name of ct) {
      if (resolved.has(name) || extra.has(name)) continue;
      extra.add(name);
      fresh += 1;
    }
    trace.push(
      `ct logs: ${ct.length} relevant name${ct.length === 1 ? "" : "s"}, ${fresh} new`,
    );
  } catch {
    trace.push("ct logs: unavailable, continuing on dns");
  }

  /* The apex, www and every CT-only name get their chains resolved too.
     THIS IS NOT COSMETIC. The SaaS exclusion reads the CNAME chain, so a
     name discovered only through CT with no chain of its own would skip
     the single most important correctness control in the tool and could
     be reported as the customer's own infrastructure. */
  for (const h of await resolveMany([...extra])) {
    if (!resolved.has(h.name)) resolved.set(h.name, h);
  }

  /* --- 3. SaaS exclusion, BEFORE any probe --------------------------- */
  const excluded: { host: string; reason: string }[] = [];
  const keep: string[] = [];
  for (const [host, record] of resolved) {
    const saas = record.chain.find((target) =>
      SAAS_EXCLUSIONS.some((re) => re.test(target)),
    );
    if (saas) {
      excluded.push({
        host,
        reason: `resolves to ${saas} — third-party SaaS, not your infrastructure`,
      });
      continue;
    }
    keep.push(host);
  }
  if (excluded.length) {
    trace.push(
      `excluded ${excluded.length} host${excluded.length === 1 ? "" : "s"} pointing at third-party saas`,
    );
  }
  /* Counted here so the SECOND exclusion line below can report only what
     the probe added. Without this the trace said "excluded 1 host" while
     the list underneath it showed two, because a redirect had revealed
     another one after the line was written — a small number that
     disagrees with the list beside it is exactly the kind of thing the
     sceptical reader this page is written for notices first. */
  const excludedBeforeProbe = excluded.length;

  /* --- 4. probe: exactly one ordinary GET per host -------------------
     Clipped to MAX_HOSTS_PROBED, so the clip has to be ordered: a domain
     with eighty CT names must not spend its budget on marketing
     subdomains and drop vpn.<domain>. */
  const ordered = keep.sort(byInterest(domain));
  const budget =
    wildcard.length > 0
      ? Math.min(CONFIG.WILDCARD_PROBE_BUDGET, CONFIG.MAX_HOSTS_PROBED)
      : CONFIG.MAX_HOSTS_PROBED;

  /* On a wildcard domain the names with their OWN record are the real
     ones, so they are kept whatever the budget; the shared-address names
     fill what is left, most interesting first. */
  const hosts =
    wildcard.length > 0
      ? [
          ...new Set([
            ...ordered.filter((h) => {
              const r = resolved.get(h);
              return r ? onOwnRecord(r) : false;
            }),
            ...ordered,
          ]),
        ].slice(0, budget)
      : ordered.slice(0, budget);
  trace.push(`probing ${hosts.length} host${hosts.length === 1 ? "" : "s"} — one GET each`);

  const probes = await Promise.all(hosts.map((h) => probe(h)));
  const live = probes.filter((p) => p.reachable);
  const clear = live.filter((p) => p.scheme === "http").length;
  trace.push(
    clear === 0
      ? `${live.length} reachable over https`
      : `${live.length} reachable — ${clear} of them answering on plain http`,
  );

  /* --- 5. fingerprint, plus the post-probe SaaS check ---------------- */
  const findings: Finding[] = [];
  for (const p of live) {
    /* A redirect can reveal SaaS the DNS chain did not: an A record
       pointing at a load balancer that 302s to login.microsoftonline.com
       is Microsoft's sign-in page, not theirs. */
    const finalHost = hostOf(p.finalUrl);
    if (finalHost && finalHost !== p.host && SAAS_EXCLUSIONS.some((re) => re.test(finalHost))) {
      excluded.push({
        host: p.host,
        reason: `redirects to ${finalHost} — third-party SaaS, not your infrastructure`,
      });
      continue;
    }

    const sig = fingerprint(p);
    if (!sig) continue;

    findings.push({
      host: p.host,
      vendor: sig.vendor,
      product: sig.product,
      cls: sig.cls,
      clsLabel: CLASSES[sig.cls].label,
      bucket: sig.bucket,
      bucketLabel: BUCKETS[sig.bucket].label,
      bucketClaim: BUCKETS[sig.bucket].claim,
      confidence: sig.confidence,
      context: sig.context,
      evidence: sig.evidence,
      server: p.headers?.["server"] ?? null,
      finalUrl: p.finalUrl ?? `https://${p.host}/`,
      scheme: p.scheme ?? "https",
    });
  }

  if (excluded.length > excludedBeforeProbe) {
    const extra = excluded.length - excludedBeforeProbe;
    trace.push(
      `excluded ${extra} more host${extra === 1 ? "" : "s"} that redirected to third-party saas`,
    );
  }

  findings.sort(
    (a, b) =>
      BUCKET_ORDER.indexOf(a.bucket) - BUCKET_ORDER.indexOf(b.bucket) ||
      CLASSES[b.cls as keyof typeof CLASSES].weight -
        CLASSES[a.cls as keyof typeof CLASSES].weight ||
      a.host.localeCompare(b.host),
  );

  const headline = {
    removes: findings.filter((f) => f.bucket === "REMOVES").length,
    depends: findings.filter((f) => f.bucket === "DEPENDS").length,
    notOurs: findings.filter((f) => f.bucket === "NOT_OURS").length,
    unidentified: findings.filter((f) => f.bucket === "UNIDENTIFIED").length,
  };

  /* UNIDENTIFIED NEVER DRIVES THE VERDICT. A password box on a hostname
     containing the word "portal" is not a finding we are willing to call
     an exposure, and counting it is what made the first build shout
     "exposed" at everything. */
  const counted = headline.removes + headline.depends + headline.notOurs;
  trace.push(
    `${counted} remote-access surface${counted === 1 ? "" : "s"} identified`,
  );

  const verdict: CheckResult["verdict"] =
    counted > 0 ? "exposed" : live.length === 0 ? "unconfirmed" : "clean";

  return {
    domain,
    verdict,
    headline,
    trace,
    findings,
    excluded,
    stats: {
      namesConsidered: resolved.size,
      hostsExcluded: excluded.length,
      hostsProbed: hosts.length,
      wildcardDns: wildcard.length > 0 ? 1 : 0,
      hostsReachable: live.length,
      surfacesFound: counted,
    },
    checkedAt: new Date().toISOString(),
    elapsedMs: 0,
  };
}

/**
 * Probe order for the clip at MAX_HOSTS_PROBED. Remote-access words first,
 * in WORDLIST order (which runs roughly most to least interesting), then
 * everything else, with the apex and www last — they are almost always the
 * marketing site.
 */
function byInterest(domain: string) {
  const rank = new Map<string, number>();
  WORDLIST.forEach((w, i) => rank.set(`${w}.${domain}`, i));
  return (a: string, b: string) => {
    const ra = rank.get(a) ?? (a === domain || a === `www.${domain}` ? 9999 : 500);
    const rb = rank.get(b) ?? (b === domain || b === `www.${domain}` ? 9999 : 500);
    return ra - rb || a.localeCompare(b);
  };
}

/* ================================================================== */
/* dns — the full CNAME chain, because the chain is what reveals SaaS   */
/* ================================================================== */

/**
 * THE SYSTEM RESOLVER, NOT DNS-OVER-HTTPS.
 *
 * An earlier cut of this engine queried cloudflare-dns.com over HTTPS,
 * which is the right call on an edge runtime with no sockets. On Node it
 * is strictly worse, and measurably so: several Indian ISPs reset TLS
 * connections to the known DoH hostnames, and cloudflare-dns.com,
 * dns.google and 1.1.1.1 all answered ECONNRESET from the network this
 * was built on. A check whose discovery step depends on one third-party
 * HTTPS endpoint being reachable returns "unconfirmed" for every domain
 * on the day that endpoint is blocked — and reports it as the visitor's
 * result rather than as our outage.
 *
 * c-ares talks to whatever resolver the box is configured with, costs no
 * outbound HTTPS requests, and has no rate limit of its own. One
 * dependency fewer in the one step everything else is built on.
 */
const resolver = new Resolver({ timeout: CONFIG.DNS_TIMEOUT_MS, tries: 2 });

/* NAMED RESOLVERS, NOT THE BOX'S OWN.
   c-ares reads the system resolver list, and the system resolver list is
   not something this tool can rely on: the build machine reports
   127.0.0.1 (a local proxy that is not running), and ECONNREFUSED there
   made every check return "unconfirmed" while `dns.lookup` worked fine —
   a failure that reads to the visitor as a clean-ish result rather than
   as our problem. Naming the resolvers makes the answer the same from any
   machine, which also makes a tuning run reproducible.
   Plain UDP 53, so none of the DoH-blocking described above applies. The
   system servers stay on the end as a fallback for a network that only
   allows its own resolver. */
try {
  const system = resolver.getServers().filter((s) => !/^127\.|^::1$/.test(s));
  resolver.setServers(["1.1.1.1", "8.8.8.8", "9.9.9.9", ...system]);
} catch {
  /* Keep whatever the platform gave us. */
}

interface Resolution {
  name: string;
  chain: string[];
  addresses: string[];
}

async function resolveMany(names: string[]): Promise<Resolution[]> {
  const out = await Promise.all(names.map((name) => resolveOne(name)));
  return out.filter(Boolean) as Resolution[];
}

async function resolveOne(name: string): Promise<Resolution | null> {
  /* The chain, hop by hop. A single resolveCname only ever gives the next
     label, and the SaaS target is often two hops out:
       mail.acme.com -> acme.mail.protection.outlook.com
       vpn.acme.com  -> acme.vpn.something.net -> *.zscalertwo.net */
  const chain: string[] = [];
  let cursor = name;
  for (let hop = 0; hop < CONFIG.MAX_CNAME_HOPS; hop++) {
    const next = await resolver.resolveCname(cursor).catch(() => null);
    const target = next?.[0]?.toLowerCase().replace(/\.$/, "");
    if (!target || chain.includes(target)) break;
    chain.push(target);
    cursor = target;
  }

  /* resolve4 follows the chain itself, so one query settles whether this
     name answers at all. A name with a chain but no address still counts
     as discovered: it is almost always a SaaS CNAME, and the exclusion
     list wants to see it so the page can say so. */
  const addresses =
    (await resolver.resolve4(name).catch(() => null)) ??
    (await resolver.resolve6(name).catch(() => null));

  if ((!addresses || addresses.length === 0) && chain.length === 0) return null;
  return { name, chain, addresses: addresses ?? [] };
}

/**
 * Does this domain answer every possible name?
 *
 * A wildcard A record makes `vpn.`, `rdweb.` and `owa.` all "resolve",
 * which turns the discovery step into noise and makes the trace line
 * "dns: 58 remote-access hostnames resolved" a claim the reader can
 * disprove in one `dig`. instasafe.com itself has one, which is how this
 * was found. Two random labels, so a single unlucky collision with a real
 * host does not decide it.
 */
async function wildcardAddresses(domain: string): Promise<string[]> {
  const probes = [
    `zz${Math.random().toString(36).slice(2, 10)}.${domain}`,
    `qq${Math.random().toString(36).slice(2, 10)}.${domain}`,
  ];
  const seen = await Promise.all(
    probes.map((n) => resolver.resolve4(n).catch(() => null)),
  );
  if (seen.some((a) => !a || a.length === 0)) return [];
  return [...new Set(seen.flat() as string[])];
}

/* ================================================================== */
/* certificate transparency                                            */
/* ================================================================== */

async function certificateTransparency(domain: string): Promise<string[]> {
  const r = await withTimeout(
    fetch(`https://crt.sh/?q=${encodeURIComponent("%." + domain)}&output=json`, {
      headers: { accept: "application/json", "user-agent": CONFIG.UA },
    }),
    CONFIG.CT_TIMEOUT_MS,
  );
  if (!r.ok) throw new Error("ct unavailable");
  const rows = (await r.json()) as { name_value?: string }[];

  const found = new Set<string>();
  const wordRe = new RegExp(`^(${WORDLIST.join("|")})([.-]|$)`, "i");
  for (const row of rows) {
    for (let n of String(row.name_value ?? "").split("\n")) {
      n = n.trim().toLowerCase();
      if (!n || n.startsWith("*") || !n.endsWith(`.${domain}`)) continue;
      const label = n.slice(0, n.length - domain.length - 1);
      if (label && wordRe.test(label)) found.add(n);
    }
  }
  return [...found];
}

/* ================================================================== */
/* probe — exactly one ordinary GET, on node:https                     */
/* ================================================================== */

/**
 * WHY node:https AND NOT fetch.
 *
 * Two reasons, both learned from what real appliances actually serve.
 *
 * 1. CERTIFICATES. A large share of SSL-VPN portals, RD gateways and
 *    management interfaces present a self-signed or expired certificate.
 *    `fetch` rejects those outright, so the engine would report the one
 *    class of host it exists to find as unreachable. We are sending an
 *    unauthenticated GET and reading a public login page; there is no
 *    secret to protect in transit, so certificate validity is a FINDING
 *    about the host, not a reason to look away. It is set per request —
 *    never through NODE_TLS_REJECT_UNAUTHORIZED, which would disable
 *    verification for the whole process, including the Zoho and Ghost
 *    calls that genuinely need it.
 *
 * 2. BYTES. We want the first 48KB and then to hang up. Appliance portals
 *    occasionally serve enormous inline bundles, and reading the whole
 *    body to slice it afterwards is a request we do not need to make.
 *
 * Redirects are followed by hand (MAX_REDIRECTS) because the final URL is
 * evidence: `/remote/login` and `+CSCOE+` identify a product on their own.
 */
export async function probe(host: string): Promise<Probe> {
  /* HTTPS FIRST, ALWAYS, and plain HTTP only where nothing answered on
     443 at all. Not "where 443 answered badly" — a 403 from a WAF, a 500
     or an empty 200 are all answers, and retrying them on 80 would be
     two requests for one host with nothing gained. */
  const secure = await walk(host, "https");
  if (secure.reachable) return secure;
  return walk(host, "http");
}

async function walk(host: string, scheme: "https" | "http"): Promise<Probe> {
  let url = `${scheme}://${host}/`;

  for (let hop = 0; hop <= CONFIG.MAX_REDIRECTS; hop++) {
    const res = await getOnce(url);
    if (!res) return { host, reachable: false };

    const location = res.headers["location"];
    if (
      location &&
      res.status >= 300 &&
      res.status < 400 &&
      hop < CONFIG.MAX_REDIRECTS
    ) {
      try {
        url = new URL(location, url).toString();
        continue;
      } catch {
        /* An unparseable Location is the end of the line, not an error:
           keep what this response already told us. */
      }
    }

    return {
      host,
      reachable: true,
      /* The scheme the walk ENDED on, not the one it started on: a
         portal on 443 that redirects down to 80, and an http host that
         redirects up to https, are both things that happen, and the
         result should say where the credential prompt actually is. */
      scheme: url.startsWith("http://") ? "http" : "https",
      status: res.status,
      finalUrl: url,
      headers: res.headers,
      cookies: res.cookies,
      body: res.body,
    };
  }
  return { host, reachable: false };
}

interface RawResponse {
  status: number;
  headers: Record<string, string>;
  cookies: string[];
  body: string;
}

function getOnce(url: string): Promise<RawResponse | null> {
  return new Promise((resolve) => {
    let target: URL;
    try {
      target = new URL(url);
    } catch {
      resolve(null);
      return;
    }
    /* THE TWO DEFAULT WEB PORTS, AND NOTHING ELSE. 443 first, then 80
       only where 443 said nothing at all. That is not a port scan: it is
       the pair of ports a browser itself tries when you type a bare
       hostname, and it is still one request to the root path per port.
       Every other port stays out of reach, and so does every other
       scheme — a Location header pointing at ftp:// or file:// ends the
       walk here rather than being followed.

       WHY HTTP HAD TO BE ADDED. Without it the tool is blind to exactly
       the host it exists to find. An RD Web page or a router console
       published on port 80 answered nobody, and the domain came back
       "unconfirmed" — which a visitor reads as "nothing found". A
       credential prompt in clear text is a worse exposure than the same
       prompt over TLS, not a smaller one. */
    const https = target.protocol === "https:";
    if (!https && target.protocol !== "http:") {
      resolve(null);
      return;
    }

    let settled = false;
    const done = (value: RawResponse | null) => {
      if (settled) return;
      settled = true;
      resolve(value);
    };

    const send = https ? httpsRequest : httpRequest;
    /* TLS options only mean anything on the https path, and node:http
       throws nothing for them but ignores them, so keep them off it. */
    const tls = https
      ? { servername: target.hostname, rejectUnauthorized: false } // see the note above
      : {};
    const req = send(
      {
        hostname: target.hostname,
        port: target.port ? Number(target.port) : https ? 443 : 80,
        path: `${target.pathname}${target.search}`,
        method: "GET",
        ...tls,
        headers: {
          "user-agent": CONFIG.UA,
          accept: "text/html,application/xhtml+xml",
          "accept-encoding": "identity", // we read bytes, not a codec
          connection: "close",
        },
        /* The engine runs in-process on the app box, so a check against a
           domain that resolves inward would reach the private network.
           Node's lookup hook is the one place to refuse that for every
           hop at once. */
        lookup: publicOnlyLookup,
        timeout: CONFIG.PROBE_TIMEOUT_MS,
      },
      (res) => {
        const headers: Record<string, string> = {};
        for (const [k, v] of Object.entries(res.headers)) {
          if (k.toLowerCase() === "set-cookie") continue;
          headers[k.toLowerCase()] = Array.isArray(v) ? v.join(", ") : String(v ?? "");
        }
        const cookies = Array.isArray(res.headers["set-cookie"])
          ? res.headers["set-cookie"]
          : res.headers["set-cookie"]
            ? [String(res.headers["set-cookie"])]
            : [];

        const type = (headers["content-type"] ?? "").toLowerCase();
        const wantsBody = !type || type.includes("html") || type.includes("text");

        const chunks: Buffer[] = [];
        let read = 0;
        res.on("data", (c: Buffer) => {
          if (!wantsBody) return;
          read += c.length;
          chunks.push(c);
          if (read >= CONFIG.BODY_SLICE_BYTES) res.destroy();
        });
        const finish = () =>
          done({
            status: res.statusCode ?? 0,
            headers,
            cookies,
            body: Buffer.concat(chunks)
              .subarray(0, CONFIG.BODY_SLICE_BYTES)
              .toString("utf8"),
          });
        res.on("end", finish);
        res.on("close", finish);
        res.on("error", finish);
      },
    );

    req.on("timeout", () => {
      if (process.env.EXPOSURE_DEBUG) console.error("[probe] timeout " + url);
      req.destroy();
      done(null);
    });
    /* A dead host is the ordinary case here, not an exception, so the
       error is swallowed. EXPOSURE_DEBUG=1 surfaces it, which is the
       only way to tell "nothing is listening" apart from "our own
       request was wrong" while tuning. */
    req.on("error", (e: NodeJS.ErrnoException) => {
      if (process.env.EXPOSURE_DEBUG) console.error("[probe] " + (e.code ?? e.message) + " " + url);
      done(null);
    });
    req.end();
  });
}

/**
 * Refuse to connect to anything that is not a public address.
 *
 * The page promises a check of what is reachable FROM THE PUBLIC INTERNET.
 * Without this, a domain whose A record points at 10.x or 169.254.169.254
 * would have the app box probe its own network or its cloud metadata
 * service and report the result as the visitor's exposure. That is both a
 * wrong answer and a server-side request forgery.
 */
const publicOnlyLookup: LookupFunction = (hostname, options, callback) => {
  /* THE OPTIONS MUST BE PASSED THROUGH. Node's connect path sets
     `all: true` itself for happy-eyeballs, and then expects an ARRAY
     back. An earlier cut of this hook ignored `options` and always
     answered with a single string, so every connect failed instantly
     with ERR_INVALID_IP_ADDRESS and the engine reported every host on
     earth as unreachable — a bug that reads as a clean result. */
  type LookupArgs = Parameters<typeof dnsLookup>;
  (dnsLookup as (...a: unknown[]) => void)(
    hostname,
    options as LookupArgs[1],
    (
      err: NodeJS.ErrnoException | null,
      addresses: string | { address: string; family: number }[],
      family?: number,
    ) => {
      if (err) {
        callback(err, "");
        return;
      }
      if (Array.isArray(addresses)) {
        const safe = addresses.filter((a) => isPublicAddress(a.address));
        if (safe.length === 0) {
          callback(new Error("non-public address"), "");
          return;
        }
        callback(null, safe);
        return;
      }
      if (!isPublicAddress(addresses)) {
        callback(new Error("non-public address"), "");
        return;
      }
      callback(null, addresses, family);
    },
  );
};

export function isPublicAddress(address: string): boolean {
  if (!address) return false;
  if (address.includes(":")) {
    const a = address.toLowerCase();
    if (a === "::1" || a === "::") return false;
    if (a.startsWith("fe80") || a.startsWith("fc") || a.startsWith("fd")) return false;
    /* IPv4-mapped (::ffff:10.0.0.1) carries the v4 rules with it. */
    const mapped = a.match(/::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/);
    if (mapped) return isPublicAddress(mapped[1]!);
    return true;
  }
  const o = address.split(".").map(Number);
  if (o.length !== 4 || o.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return false;
  }
  const [a, b] = o as [number, number, number, number];
  if (a === 0 || a === 10 || a === 127) return false;
  if (a === 169 && b === 254) return false; // link-local, and cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return false;
  if (a === 192 && b === 168) return false;
  if (a === 100 && b >= 64 && b <= 127) return false; // carrier-grade NAT
  if (a === 192 && b === 0) return false;
  if (a === 198 && (b === 18 || b === 19)) return false;
  if (a >= 224) return false; // multicast and reserved
  return true;
}

/* ================================================================== */
/* fingerprinting                                                      */
/* ================================================================== */

export function fingerprint(
  p: Probe,
): (Signature & { evidence: string[] }) | null {
  const cookies = p.cookies ?? [];
  const body = p.body ?? "";
  const finalUrl = p.finalUrl ?? "";
  const headers = p.headers ?? {};

  let best: (Signature & { evidence: string[]; score: number }) | null = null;

  for (const sig of SIGNATURES) {
    const evidence: string[] = [];
    const m = sig.match;

    /* Cookies are tested one at a time, NOT against a joined blob. A
       pattern like /^NSC_/ is the whole value of that signature, and
       against a joined string it can only ever match the first cookie the
       appliance happened to set. */
    for (const re of m.cookies ?? []) {
      const hit = cookies.find((c) => re.test(c));
      if (hit) {
        evidence.push(`set-cookie matches ${re.source}`);
        break;
      }
    }
    for (const [name, re] of m.headers ?? []) {
      const v = headers[name.toLowerCase()];
      if (v && re.test(v)) {
        evidence.push(`${name}: ${trunc(v, 60)}`);
        break;
      }
    }
    for (const re of m.body ?? []) {
      if (re.test(body)) {
        evidence.push(`body matches ${re.source}`);
        break;
      }
    }
    for (const re of m.finalUrl ?? []) {
      if (re.test(finalUrl)) {
        evidence.push(`resolves to ${trunc(finalUrl, 70)}`);
        break;
      }
    }

    /* `high` fires on one evidence hit, `medium` needs two, `low` needs
       two and lands in UNIDENTIFIED where it is never counted. */
    const need = sig.confidence === "high" ? 1 : 2;
    if (evidence.length < need) continue;

    /* A named product always beats the generic catch-all. */
    const score =
      evidence.length *
      (sig.confidence === "high" ? 100 : sig.confidence === "medium" ? 10 : 1) *
      (sig.vendor ? 2 : 1);
    if (!best || score > best.score) best = { ...sig, evidence, score };
  }
  return best;
}

/* ================================================================== */
/* helpers                                                             */
/* ================================================================== */

export function normaliseDomain(
  input: unknown,
): { ok: true; value: string } | { ok: false; reason: string } {
  if (typeof input !== "string") return { ok: false, reason: "Enter a domain." };
  const d = input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0]!
    .split(":")[0]!
    .split("?")[0]!;
  if (!d) return { ok: false, reason: "Enter a domain." };
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(d)) {
    return { ok: false, reason: "Enter a domain name, not an IP address." };
  }
  if (/^(localhost|.*\.(local|internal|test|localhost))$/.test(d)) {
    return { ok: false, reason: "That is not a public domain." };
  }
  if (
    !/^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(d)
  ) {
    return { ok: false, reason: "That does not look like a domain." };
  }
  return { ok: true, value: d };
}

function hostOf(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  return Promise.race([
    p,
    new Promise<T>((_, reject) => {
      timer = setTimeout(() => reject(new Error("timeout")), ms);
    }),
  ]).finally(() => clearTimeout(timer));
}

const trunc = (s: string, n: number) => (s.length > n ? s.slice(0, n) + "…" : s);
