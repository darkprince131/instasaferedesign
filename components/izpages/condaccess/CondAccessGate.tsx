"use client";

import { useMemo, useState } from "react";
import {
  ArrowClockwise,
  Browsers,
  Check,
  DeviceMobile,
  Laptop,
  LockKey,
  Minus,
  Prohibit,
  ShieldCheck,
  Warning,
  X,
} from "@phosphor-icons/react";

/* ============================================================
   CondAccessGate — the page's one signature interactive.

   Sits at roughly 40% scroll. Not in the hero, and nothing else on the
   page competes with it, per the interaction-placement rule.

   ------------------------------------------------------------
   WHAT IT IS, AND WHY IT IS NOT THE POLICY TRACE AGAIN.

   /platform/contextual-access already ships a policy trace, and it is
   a MAP: four people in four places, and location is the thing being
   argued. Reusing that arrangement here would have said the wrong
   thing twice. Conditional access over a federated domain has nothing
   to do with where somebody is standing. Its whole subject is the
   SIGN-IN PAGE: every request in the tenant is redirected to one login
   screen, and that screen is where the machine gets interrogated.

   So the stage here is the login page itself. Four requests queue
   against it, the policy sits beside it as a rail of conditions, and
   the verdict replaces the sign-in button rather than appearing in a
   panel somewhere else. The reader is looking at the exact surface the
   product puts in front of Microsoft 365.

   ------------------------------------------------------------
   TWO LEVERS, DELIBERATELY.

   The toggles answer "what does the policy let through". The one
   remedy button per request answers "what does the person do about
   it". A demo with only toggles teaches that security is a dial you
   turn down; a demo with only remedies hides the cost of relaxing a
   condition. Having both is what makes switching OFF management
   enrolment legible as a decision rather than a fix.

   ------------------------------------------------------------
   THE RESOLVER IS DETERMINISTIC AND ORDERED, AND THE ORDER IS THE
   ARGUMENT. Hard conditions run first and short-circuit: there is no
   graded answer to "this machine is not managed". Graded conditions
   run afterwards and degrade instead of refusing, which is the only
   reason `restrict` can exist as an outcome. When a hard condition
   short-circuits, the rows below it render as NOT EVALUATED rather
   than vanishing, because the short-circuit is the lesson.

   It models our policy shape, not a general rules engine. The moment
   it wants nesting or precedence controls it has stopped illustrating
   the product and started being a worse copy of it.

   Nothing inside the widget scrolls, in any state. If a later addition
   does not fit, cut something.
   ============================================================ */

type Tone = "hard" | "graded";
type Outcome = "allow" | "stepup" | "restrict" | "deny";
type CondId =
  | "approved"
  | "managed"
  | "os"
  | "country"
  | "domain"
  | "av"
  | "crypt"
  | "factor";

type Condition = {
  id: CondId;
  label: string;
  rule: string;
  tone: Tone;
  /** what failing it does, when it is a graded condition */
  degrade?: "restrict" | "stepup";
  /** the one-line reason, written as the console writes it */
  fail: string;
};

/* Order is enforcement order. Hard first. */
const CONDITIONS: readonly Condition[] = [
  {
    id: "approved",
    label: "Device approved",
    rule: "device-binding-approved",
    tone: "hard",
    fail: "This machine is pending administrator approval.",
  },
  {
    id: "managed",
    label: "Management enrolment",
    rule: "management-agent-present",
    tone: "hard",
    fail: "No management agent and no work container on this machine.",
  },
  {
    id: "os",
    label: "Operating system floor",
    rule: "os-version-at-or-above-floor",
    tone: "hard",
    fail: "Operating system is below the version the policy allows.",
  },
  {
    id: "country",
    label: "Permitted country",
    rule: "request-origin-in-list",
    tone: "hard",
    fail: "Request arrived from a country that is not on the list.",
  },
  {
    id: "domain",
    label: "Domain membership",
    rule: "directory-joined",
    tone: "graded",
    degrade: "restrict",
    fail: "Not joined to the directory, so it is treated as unmanaged hardware.",
  },
  {
    id: "av",
    label: "Antivirus current",
    rule: "endpoint-protection-active",
    tone: "graded",
    degrade: "restrict",
    fail: "Antivirus is absent, stopped, or its definitions are stale.",
  },
  {
    id: "crypt",
    label: "Disk encryption",
    rule: "volume-encryption-on",
    tone: "graded",
    degrade: "restrict",
    fail: "The volume holding the mail cache is not encrypted.",
  },
  {
    id: "factor",
    label: "Second factor held",
    rule: "factor-registered",
    tone: "graded",
    degrade: "stepup",
    fail: "No factor registered on this device, so one is asked for now.",
  },
];

type Request = {
  id: string;
  name: string;
  role: string;
  photo: string;
  host: string;
  kind: "laptop" | "phone";
  /** what the person was trying to open when the redirect happened */
  app: string;
  os: string;
  facts: Record<CondId, boolean>;
  /** one button, one fact flipped, and what flipping it means */
  remedy: { fixes: CondId; label: string; note: string } | null;
  /** shown in place of a remedy, when the outcome is already correct */
  calm?: string;
};

/* THE CAST PRODUCES ALL FOUR OUTCOMES UNDER THE FULL POLICY, which is
   the whole reason the section above it can promise four answers. An
   earlier arrangement had three denials and an allow, and it argued
   something the page does not believe: that conditional access is a
   wall. Two of the four have nothing to fix, for opposite reasons. */
const REQUESTS: readonly Request[] = [
  {
    id: "priya",
    name: "Priya S",
    role: "Finance",
    photo: "/people/priya-s-256.webp",
    host: "WS-FIN-014",
    kind: "laptop",
    app: "Outlook",
    os: "Windows 11 26H1",
    facts: {
      approved: true,
      managed: true,
      os: true,
      country: true,
      domain: true,
      av: true,
      crypt: true,
      factor: true,
    },
    remedy: null,
    calm: "A compliant company laptop, which is what most sign-ins are on most days. Eight conditions were evaluated and nobody noticed any of them.",
  },
  {
    id: "sophia",
    name: "Sophia S",
    role: "New starter",
    photo: "/people/sophia-s-256.webp",
    host: "WS-FIN-031",
    kind: "laptop",
    app: "Teams",
    os: "Windows 11 26H1",
    facts: {
      approved: true,
      managed: true,
      os: true,
      country: true,
      domain: true,
      av: true,
      crypt: true,
      factor: false,
    },
    remedy: {
      fixes: "factor",
      label: "Register an authenticator",
      note: "Second week, company laptop, no factor registered yet. The portal walks her through it against the email address already in the directory, so this is not a service-desk ticket.",
    },
  },
  {
    id: "neha",
    name: "Neha V",
    role: "Regional sales",
    photo: "/people/neha-v-256.webp",
    host: "ANDROID-NV-02",
    kind: "phone",
    app: "Outlook mobile",
    os: "Android 15",
    facts: {
      approved: true,
      managed: true,
      os: true,
      country: true,
      domain: false,
      av: true,
      crypt: true,
      factor: true,
    },
    remedy: null,
    calm: "An enrolled handset carrying the work container. A phone is never joined to a directory, so the reduced session is not a failure to fix. It is the answer the mobile profile exists to give.",
  },
  {
    id: "arjun",
    name: "Arjun M",
    role: "Partner engineer",
    photo: "/people/arjun-m-256.webp",
    host: "DESKTOP-4KQ2N1",
    kind: "laptop",
    app: "Outlook",
    os: "Windows 11 24H2",
    facts: {
      approved: true,
      managed: false,
      os: true,
      country: true,
      domain: false,
      av: true,
      crypt: false,
      factor: true,
    },
    remedy: {
      fixes: "managed",
      label: "Enrol the machine",
      note: "A service-partner engineer on his own laptop. Enrolment is the one thing he can actually do, and it is what the partner profile asks for in place of domain membership. Watch what it earns him, which is not everything.",
    },
  },
];

type Row = {
  cond: Condition;
  state: "pass" | "fail" | "skipped" | "off";
};

type Verdict = {
  outcome: Outcome;
  rows: Row[];
  /** the condition that produced the outcome, if any */
  decidedBy: Condition | null;
};

function resolve(req: Request, enabled: Record<CondId, boolean>): Verdict {
  const rows: Row[] = [];
  let outcome: Outcome = "allow";
  let decidedBy: Condition | null = null;
  let halted = false;

  for (const cond of CONDITIONS) {
    if (!enabled[cond.id]) {
      rows.push({ cond, state: "off" });
      continue;
    }
    if (halted) {
      rows.push({ cond, state: "skipped" });
      continue;
    }
    const ok = req.facts[cond.id];
    if (ok) {
      rows.push({ cond, state: "pass" });
      continue;
    }
    rows.push({ cond, state: "fail" });
    if (cond.tone === "hard") {
      outcome = "deny";
      decidedBy = cond;
      halted = true;
      continue;
    }
    const degraded = cond.degrade === "restrict" ? "restrict" : "stepup";
    /* restrict outranks stepup: a reduced session is the stronger
       statement, and a request can earn both. */
    if (outcome === "allow" || (outcome === "stepup" && degraded === "restrict")) {
      outcome = degraded;
      decidedBy = cond;
    }
  }

  return { outcome, rows, decidedBy };
}

const VERDICT_COPY: Record<Outcome, { head: string; sub: string }> = {
  allow: {
    head: "Signed in",
    sub: "Every condition held. The mailbox opens and nobody notices this happened.",
  },
  stepup: {
    head: "One more factor",
    sub: "The machine is acceptable and the person has not proved they are holding it. A code, then in.",
  },
  restrict: {
    head: "Reduced session",
    sub: "Enough to work, less than everything. Mail in the browser, no local cache, no file sync.",
  },
  deny: {
    head: "Sign-in refused",
    sub: "A hard condition failed, so nothing below it was evaluated. The password was never the question.",
  },
};

export function CondAccessGate() {
  const [enabled, setEnabled] = useState<Record<CondId, boolean>>({
    approved: true,
    managed: true,
    os: true,
    country: true,
    domain: true,
    av: true,
    crypt: true,
    factor: true,
  });
  const [activeId, setActiveId] = useState<string>("arjun");
  const [fixed, setFixed] = useState<Record<string, boolean>>({});

  const req = REQUESTS.find((r) => r.id === activeId) ?? REQUESTS[0];
  const effective = useMemo<Request>(() => {
    if (!req.remedy || !fixed[req.id]) return req;
    return { ...req, facts: { ...req.facts, [req.remedy.fixes]: true } };
  }, [req, fixed]);

  const verdict = useMemo(() => resolve(effective, enabled), [effective, enabled]);
  const copy = VERDICT_COPY[verdict.outcome];
  const relaxed = CONDITIONS.filter((c) => !enabled[c.id]).length;

  const toggle = (id: CondId) => setEnabled((p) => ({ ...p, [id]: !p[id] }));

  const reset = () => {
    setEnabled({
      approved: true,
      managed: true,
      os: true,
      country: true,
      domain: true,
      av: true,
      crypt: true,
      factor: true,
    });
    setFixed({});
  };

  /* Verdict of every request under the current policy, so the request
     strip answers "who is stuck" before anything is clicked. */
  const strip = REQUESTS.map((r) => {
    const r2 = r.remedy && fixed[r.id] ? { ...r, facts: { ...r.facts, [r.remedy.fixes]: true } } : r;
    return { req: r, outcome: resolve(r2, enabled).outcome };
  });

  return (
    <div className="cag" id="gate">
      {/* ─────────── THE POLICY ─────────── */}
      <aside className="cag-policy" aria-label="Access policy conditions">
        <div className="cag-policy-head">
          <span className="cag-kicker">The policy</span>
          <button type="button" className="cag-reset" onClick={reset}>
            <ArrowClockwise size={13} weight="bold" aria-hidden="true" />
            Reset
          </button>
        </div>

        <p className="cag-policy-note">
          Switch a condition off and watch who walks in. The order is enforcement order, and the top
          four refuse outright.
        </p>

        <CondGroup
          title="Refuse"
          hint="No graded answer exists. The request stops here."
          conds={CONDITIONS.filter((c) => c.tone === "hard")}
          enabled={enabled}
          onToggle={toggle}
        />
        <CondGroup
          title="Downgrade"
          hint="Evaluated after the refusals, and they soften rather than stop."
          conds={CONDITIONS.filter((c) => c.tone === "graded")}
          enabled={enabled}
          onToggle={toggle}
        />

        <p className={`cag-relaxed${relaxed ? " on" : ""}`} aria-live="polite">
          {relaxed === 0 ? (
            <>Full policy enforced.</>
          ) : (
            <>
              <Warning size={13} weight="fill" aria-hidden="true" />
              {relaxed} condition{relaxed === 1 ? "" : "s"} switched off.
            </>
          )}
        </p>
      </aside>

      {/* ─────────── THE SIGN-IN PAGE ─────────── */}
      <div className="cag-stage">
        <div className="cag-strip" role="tablist" aria-label="Sign-in requests">
          {strip.map(({ req: r, outcome }) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={r.id === activeId}
              className={`cag-chip${r.id === activeId ? " on" : ""}`}
              data-outcome={outcome}
              onClick={() => setActiveId(r.id)}
            >
              <span className="cag-chip-face">
                <img src={r.photo} alt="" width={40} height={40} loading="lazy" />
                <i className="cag-chip-ring" aria-hidden="true" />
              </span>
              <span className="cag-chip-txt">
                <b>{r.name}</b>
                <small>
                  {r.kind === "phone" ? (
                    <DeviceMobile size={11} weight="fill" aria-hidden="true" />
                  ) : (
                    <Laptop size={11} weight="fill" aria-hidden="true" />
                  )}
                  {r.app}
                </small>
              </span>
            </button>
          ))}
        </div>

        <div className="cag-plate" data-outcome={verdict.outcome}>
          {/* browser furniture, because the redirect is the point */}
          <div className="cag-omni">
            <Browsers size={13} aria-hidden="true" />
            <span className="cag-url">
              <LockKey size={10} weight="fill" aria-hidden="true" />
              login.
              <b>yourcompany</b>
              .com/sso
            </span>
            <span className="cag-from">redirected from {effective.app}</span>
          </div>

          <div className="cag-sheet">
            <div className="cag-sheet-head">
              <span className="cag-mark" aria-hidden="true" />
              <span>
                Signing in to <b>Microsoft 365</b>
              </span>
            </div>

            <div className="cag-id">
              <img src={effective.photo} alt="" width={44} height={44} />
              <div>
                <b>
                  {effective.name} <small>{effective.role}</small>
                </b>
                <span>
                  {effective.host} · {effective.os}
                </span>
              </div>
            </div>

            <div className="cag-verdict" aria-live="polite">
              <span className="cag-verdict-ico" aria-hidden="true">
                {verdict.outcome === "allow" ? (
                  <ShieldCheck size={18} weight="fill" />
                ) : verdict.outcome === "deny" ? (
                  <Prohibit size={18} weight="fill" />
                ) : (
                  <Warning size={18} weight="fill" />
                )}
              </span>
              <div>
                <b>{copy.head}</b>
                <p>{copy.sub}</p>
              </div>
            </div>

            {verdict.decidedBy && verdict.outcome !== "allow" ? (
              <p className="cag-because">{verdict.decidedBy.fail}</p>
            ) : null}

            {req.remedy ? (
              <div className="cag-remedy">
                {fixed[req.id] ? (
                  <>
                    <p className="cag-remedy-done">
                      <Check size={13} weight="bold" aria-hidden="true" />
                      {req.remedy.label} is done. The policy itself was not edited.
                    </p>
                    <button
                      type="button"
                      className="cag-undo"
                      onClick={() => setFixed((p) => ({ ...p, [req.id]: false }))}
                    >
                      Undo
                    </button>
                  </>
                ) : (
                  <>
                    <p className="cag-remedy-note">{req.remedy.note}</p>
                    <button
                      type="button"
                      className="cag-remedy-btn"
                      onClick={() => setFixed((p) => ({ ...p, [req.id]: true }))}
                    >
                      {req.remedy.label}
                    </button>
                  </>
                )}
              </div>
            ) : (
              <p className="cag-remedy-note cag-remedy-none">{req.calm}</p>
            )}
          </div>
        </div>
      </div>

      {/* ─────────── THE TRACE ─────────── */}
      <div className="cag-trace" aria-label="Decision trace">
        <div className="cag-trace-head">
          <span className="cag-kicker">What the gateway did</span>
          <span className="cag-trace-host">{effective.host}</span>
        </div>
        <ol className="cag-rows">
          {verdict.rows.map((row, i) => (
            <li
              key={row.cond.id}
              className="cag-row"
              data-state={row.state}
              data-decided={verdict.decidedBy?.id === row.cond.id ? "yes" : undefined}
            >
              <span className="cag-row-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="cag-row-ico" aria-hidden="true">
                {row.state === "pass" ? (
                  <Check size={12} weight="bold" />
                ) : row.state === "fail" ? (
                  <X size={12} weight="bold" />
                ) : (
                  <Minus size={12} weight="bold" />
                )}
              </span>
              <span className="cag-row-label">{row.cond.label}</span>
              <span className="cag-row-rule">{row.cond.rule}</span>
              <span className="cag-row-state">
                {row.state === "pass"
                  ? "passed"
                  : row.state === "fail"
                    ? row.cond.tone === "hard"
                      ? "refused"
                      : row.cond.degrade === "restrict"
                        ? "downgraded"
                        : "challenged"
                    : row.state === "off"
                      ? "not in policy"
                      : "not evaluated"}
              </span>
            </li>
          ))}
        </ol>
        <p className="cag-trace-foot">
          Every line above is written to the event log with the request, so the answer to "why was
          this refused" is a record rather than a reconstruction.
        </p>
      </div>
    </div>
  );
}

function CondGroup({
  title,
  hint,
  conds,
  enabled,
  onToggle,
}: {
  title: string;
  hint: string;
  conds: readonly Condition[];
  enabled: Record<CondId, boolean>;
  onToggle: (id: CondId) => void;
}) {
  return (
    <div className="cag-group">
      <h4>
        {title}
        <span>{hint}</span>
      </h4>
      <ul>
        {conds.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              className={`cag-sw${enabled[c.id] ? " on" : ""}`}
              role="switch"
              aria-checked={enabled[c.id]}
              onClick={() => onToggle(c.id)}
            >
              <i aria-hidden="true" />
              <span>{c.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
