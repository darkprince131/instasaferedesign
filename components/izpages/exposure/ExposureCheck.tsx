"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { COPY, DEMO, headlineFor, type Headline } from "./exposure-copy";
import { trackCta, trackRun, useDemoHref } from "./exposure-track";

/* ============================================================
   THE CHECKER AND THE RESULT.

   BUILT FOR A PRE-SALES REP READING IT ALOUD ON A CALL. That is the
   stricter of the two audiences: a public visitor is served by the same
   result plus the explainer sections around it, but a rep has to be able
   to say every line out loud to the person who runs the network, and be
   right. Three things follow from that.

   1. EVIDENCE IS ALWAYS VISIBLE. "set-cookie matches SVPNCOOKIE" is what
      makes a sceptical engineer believe the line above it. Hiding it
      behind a disclosure turns a finding into an assertion.

   2. FINDINGS ARE GROUPED BY WHAT WE CAN CLAIM, not by severity. Only
      REMOVES gets the orange treatment; DEPENDS is neutral and NOT_OURS
      is muted, because we are not selling against either. The
      "meant to be public" group is the most persuasive thing on the page
      precisely because it costs us something. Do not let anyone optimise
      it away.

   3. NOTHING SAYS VULNERABLE. Not in a label, not in a chip, not in a
      tooltip. The finding is reachability. The `context` line under a
      card is editorial framing about a product CLASS and is written so
      that it stays true of a fully patched host.

   The wire types are declared here rather than imported from the engine
   so that nothing in lib/exposure-check — which reaches for node:https
   and node:dns — can be pulled toward the client bundle by a future
   refactor of a shared types file.
   ============================================================ */

const API = "/api/exposure-check/";

type Bucket = "REMOVES" | "DEPENDS" | "NOT_OURS" | "UNIDENTIFIED";

interface Finding {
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
  scheme: "https" | "http";
}

interface CheckResult {
  domain: string;
  verdict: "exposed" | "clean" | "unconfirmed";
  headline: Headline;
  trace: string[];
  findings: Finding[];
  excluded: { host: string; reason: string }[];
  stats: Record<string, number>;
  checkedAt: string;
  elapsedMs: number;
}

/* Render order, and the order the headline reads. UNIDENTIFIED is last
   because it is not a finding we are willing to count. */
const ORDER: Bucket[] = ["REMOVES", "DEPENDS", "NOT_OURS", "UNIDENTIFIED"];

const TONE: Record<Bucket, string> = {
  REMOVES: "primary",
  DEPENDS: "neutral",
  NOT_OURS: "muted",
  UNIDENTIFIED: "muted",
};

type State =
  | { phase: "idle" }
  | { phase: "running"; lines: string[] }
  | { phase: "done"; result: CheckResult; lines: string[] }
  | { phase: "error"; message: string; lines: string[] };

export function ExposureCheck({
  onResult,
}: {
  /** Told the verdict the moment there is one, so the page around the
      checker can label its own CTA clicks with the result the visitor
      was looking at. The one number that proves or kills the
      dual-outcome design is CTA clicks on the CLEAN path. */
  onResult?: (verdict: CheckResult["verdict"]) => void;
} = {}) {
  const [domain, setDomain] = useState("");
  const [state, setState] = useState<State>({ phase: "idle" });
  const running = state.phase === "running";
  const inputRef = useRef<HTMLInputElement>(null);
  const liveRef = useRef<HTMLDivElement>(null);

  /* Held in a ref rather than named as a dependency of `run`, so a
     caller that passes an inline function does not re-create the run
     callback and, with it, the ?domain= auto-run effect below. */
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  const run = useCallback(
    async (raw: string) => {
      const typed = raw.trim();
      if (!typed) {
        inputRef.current?.focus();
        return;
      }

      const shown = typed.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
      setState({ phase: "running", lines: [`resolving ${shown} …`] });

      let res: Response;
      let data: unknown;
      try {
        res = await fetch(API, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ domain: typed }),
        });
        data = await res.json();
      } catch {
        setState({
          phase: "error",
          message:
            "We could not reach the checker. If you are offline or behind a proxy that blocks it, that is the likeliest reason.",
          lines: ["request failed"],
        });
        return;
      }

      if (!res.ok) {
        const message =
          (data as { message?: string } | null)?.message ?? COPY.error.sub;
        setState({ phase: "error", message, lines: ["request rejected"] });
        return;
      }

      const result = data as CheckResult;
      setState({ phase: "done", result, lines: result.trace });
      onResultRef.current?.(result.verdict);

      /* Campaign attribution. The verdict and the bucket counts, never
         the domain: that belongs to the visitor, and the weekly report
         does not need it. See exposure-track.ts. */
      trackRun({
        verdict: result.verdict,
        removes: result.headline.removes,
        depends: result.headline.depends,
        notOurs: result.headline.notOurs,
        unidentified: result.headline.unidentified,
      });

      /* A shareable URL, so a rep can paste the result into a thread and
         so a prospect can come back to it. The ?domain= form carries
         noindex (see app/research/exposure-check/page.tsx) — without that
         every checked domain becomes a thin duplicate of this page. */
      try {
        const u = new URL(window.location.href);
        u.searchParams.set("domain", result.domain);
        window.history.replaceState(null, "", `${u.pathname}${u.search}#check`);
      } catch {
        /* A history that will not rewrite is not a reason to lose a result. */
      }
    },
    [],
  );

  /* A ?domain= link runs itself: the whole point of the shareable URL is
     that the recipient sees the result, not an empty box. It runs ONCE —
     the ref guard matters because the effect's own replaceState would
     otherwise re-trigger it. */
  const autoRan = useRef(false);
  useEffect(() => {
    if (autoRan.current) return;
    autoRan.current = true;
    const q = new URLSearchParams(window.location.search).get("domain");
    if (!q) return;
    setDomain(q);
    void run(q);
  }, [run]);

  return (
    <div className="xc-check">
      <div className="xc-lbl">Your organisation&rsquo;s domain</div>
      <form
        className="xc-field"
        onSubmit={(e) => {
          e.preventDefault();
          void run(domain);
        }}
      >
        <span className="xc-pre" aria-hidden="true">
          $
        </span>
        <input
          ref={inputRef}
          type="text"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="yourcompany.com"
          autoComplete="off"
          spellCheck={false}
          aria-label="Domain to check"
          disabled={running}
        />
        <button type="submit" disabled={running}>
          {running ? "Checking" : "Check"}
        </button>
      </form>

      <a className="xc-inline" href="#talk">
        Need your whole estate mapped, not one domain? →
      </a>

      {state.phase !== "idle" && (
        <Terminal
          lines={state.lines}
          bodyRef={liveRef}
          busy={running}
          lastLineTone={
            state.phase === "done"
              ? state.result.verdict === "exposed"
                ? "warn"
                : "ok"
              : null
          }
        >
          {state.phase === "error" && (
            <Verdict state="error" head={COPY.error.head} sub={state.message} />
          )}
          {state.phase === "done" && <Result result={state.result} />}
        </Terminal>
      )}
    </div>
  );
}

/**
 * The terminal frame and the trace.
 *
 * Shared with ExposureResultPreview below rather than duplicated there,
 * so the internal review surface at /dev/exposure cannot drift away from
 * what a visitor actually sees — which is the only thing that makes a
 * review surface worth having.
 */
function Terminal({
  lines,
  busy,
  lastLineTone,
  bodyRef,
  children,
}: {
  lines: string[];
  busy?: boolean;
  lastLineTone?: "ok" | "warn" | null;
  bodyRef?: React.Ref<HTMLDivElement>;
  children?: React.ReactNode;
}) {
  return (
    <div className="xc-term">
      <div className="xc-term-bar">
        <span className="xc-dot" />
        <span className="xc-dot" />
        <span className="xc-dot" />
        <span className="xc-term-name">exposure-check</span>
      </div>

      <div
        className="xc-term-body"
        ref={bodyRef}
        aria-live="polite"
        aria-busy={busy}
      >
        {lines.map((l, i) => (
          <span
            key={`${i}-${l}`}
            className={`xc-ln${
              lastLineTone && i === lines.length - 1 ? ` ${lastLineTone}` : ""
            }`}
          >
            {l}
          </span>
        ))}
        {busy && <span className="xc-ln xc-pulse">working …</span>}
      </div>

      {children}
    </div>
  );
}

/**
 * A result rendered from a supplied object, with no network call.
 *
 * FOR THE INTERNAL REVIEW SURFACE ONLY (app/dev/exposure). It exists
 * because the three scenarios a rep has to be able to read aloud —
 * exposed with all four buckets, clean, unconfirmed — cannot be produced
 * on demand from a real domain: an exposed result needs somebody else's
 * exposed infrastructure, and the only honest way to get one is to check
 * a domain you have permission to check.
 *
 * It takes a result and renders it. It cannot fetch, and nothing on the
 * live page passes anything to it, so there is no path by which a crafted
 * result reaches a visitor.
 */
export function ExposureResultPreview({ result }: { result: CheckResult }) {
  return (
    <div className="xc-check">
      <Terminal
        lines={result.trace}
        lastLineTone={result.verdict === "exposed" ? "warn" : "ok"}
      >
        <Result result={result} />
      </Terminal>
    </div>
  );
}

export type { CheckResult as ExposureCheckResult };

function Verdict({
  state,
  head,
  sub,
  children,
}: {
  state: string;
  head: string;
  sub: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`xc-verdict xc-v-${state}`}>
      <div className="xc-verdict-h">{head}</div>
      <p className="xc-verdict-p">{sub}</p>
      {children}
    </div>
  );
}

function Result({ result }: { result: CheckResult }) {
  const { verdict, headline, findings, excluded, stats, checkedAt } = result;
  const demo = useDemoHref(DEMO);

  /* UNIDENTIFIED lines exist in `findings` but are not counted anywhere,
     so a result that found nothing but a password box is `clean` and says
     so. That is what stops this tool shouting "exposed" at everything. */
  const counted = headline.removes + headline.depends + headline.notOurs;
  const { head, sub } =
    verdict === "exposed"
      ? headlineFor(headline)
      : verdict === "clean"
        ? { head: COPY.clean.head, sub: COPY.clean.sub }
        : { head: COPY.unconfirmed.head, sub: COPY.unconfirmed.sub };

  return (
    <Verdict state={verdict} head={head} sub={sub}>
      {ORDER.map((bucket) => {
        const group = findings.filter((f) => f.bucket === bucket);
        if (group.length === 0) return null;
        return (
          <section className="xc-group" key={bucket} data-tone={TONE[bucket]}>
            <header className="xc-group-head">
              <h3 className="xc-group-label">{group[0]!.bucketLabel}</h3>
              <span className="xc-group-count">
                {group.length} {group.length === 1 ? "host" : "hosts"}
              </span>
            </header>
            <p className="xc-group-claim">{group[0]!.bucketClaim}</p>
            <div className="xc-finds">
              {group.map((f) => (
                <FindingCard key={`${f.host}-${f.product}`} f={f} />
              ))}
            </div>
          </section>
        );
      })}

      {excluded.length > 0 && <Excluded rows={excluded} />}

      <div className="xc-stamp">
        {`Checked ${checkedAt.replace("T", " ").slice(0, 16)} UTC · `}
        {`${stats.hostsProbed ?? 0} hosts probed · `}
        {counted === 0 && verdict !== "exposed"
          ? "passive check only · nothing was exploited"
          : "one unauthenticated GET per host · nothing was exploited"}
      </div>

      <a className="xc-inline" href="#fix">
        See what actually fixes this →
      </a>
      {headline.removes > 0 && (
        <a
          className="iz-btn iz-btn-pri xc-verdict-cta"
          href={demo}
          data-cta="exposure_check_result"
          onClick={() => trackCta("result", verdict)}
        >
          Walk my result with an engineer
        </a>
      )}
    </Verdict>
  );
}

function FindingCard({ f }: { f: Finding }) {
  return (
    <article className="xc-find">
      <div className="xc-find-top">
        <span className="xc-find-host">{f.host}</span>
        <span className="xc-chip">{f.clsLabel}</span>
      </div>

      <div className="xc-find-what">
        {f.vendor && <b>{f.vendor}</b>} {f.product}
      </div>

      {/* CLEAR TEXT IS ITS OWN FINDING. A login page reached over plain
          HTTP sends the password it asks for across the network
          unencrypted, so it gets a line of its own rather than being
          folded into the URL below, where nobody reads the scheme. */}
      {f.scheme === "http" && (
        <p className="xc-find-clear">
          Answers on plain HTTP. Anything typed into this page crosses the
          network unencrypted.
        </p>
      )}

      {/* THE EVIDENCE LINE IS NOT OPTIONAL. It is the whole reason a
          network lead believes the line above it. */}
      <dl className="xc-find-meta">
        {f.evidence[0] && (
          <>
            <dt>matched</dt>
            <dd>{f.evidence[0]}</dd>
          </>
        )}
        {f.server && (
          <>
            <dt>server</dt>
            <dd>{f.server}</dd>
          </>
        )}
        <dt>resolves to</dt>
        <dd>{f.finalUrl}</dd>
      </dl>

      {f.context && <p className="xc-find-ctx">{f.context}</p>}
    </article>
  );
}

function Excluded({ rows }: { rows: { host: string; reason: string }[] }) {
  /* SHOWING THE EXCLUSIONS IS A FEATURE, NOT AN APOLOGY. It demonstrates
     that the tool knows the difference between the customer's own
     infrastructure and their SaaS, which is exactly what a sceptical
     network lead is testing for when they type their domain in. */
  return (
    <details className="xc-excl">
      <summary>
        {rows.length} {rows.length === 1 ? "host" : "hosts"} excluded as
        third-party SaaS
      </summary>
      <ul>
        {rows.map((r) => (
          <li key={`${r.host}-${r.reason}`}>
            <span className="xc-excl-host">{r.host}</span>
            <span className="xc-excl-why">{r.reason}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}
