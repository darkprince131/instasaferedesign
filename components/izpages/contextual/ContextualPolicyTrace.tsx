"use client";

import { useMemo, useRef, useState } from "react";

/* ============================================================
   ContextualPolicyTrace — the page's one signature interactive.

   Sits at roughly 45% scroll, per the interaction-placement rule: never
   in the hero, never a second one competing with it.

   WHAT IT IS FOR. Every competitor page in this category describes
   policy in adjectives — "granular", "flexible", "dynamic". None of
   them shows a rule. This shows one: you set the circumstances of a
   request, and the trace resolves through the conditions one row at a
   time and names the outcome and the reason. It is the closest thing to
   the console that fits on a marketing page, which is the point — it
   shortens the technical evaluation rather than decorating the page.

   The Drag-the-Pin idea from the retired geofencing page is the MAP MODE
   here rather than a second widget. Dragging a pin to set a condition
   and watching the trace re-resolve is a better demonstration than
   dragging a pin to see a green tick, and one interactive absorbing
   both beats two competing for attention.

   ------------------------------------------------------------
   THE RESOLVER IS DETERMINISTIC AND ORDERED, and the order is the
   argument: hard conditions first (a location outside the fence is a
   refusal, not a negotiation), then the ones that degrade rather than
   refuse. That ordering is why the outcome can be `restrict` at all —
   an engine that evaluated everything and OR'd the results could only
   ever say allow or deny, which is exactly the limitation the Outcomes
   section is about.

   It models OUR policy shape, not a general-purpose rules engine. Do
   not grow it into one: the moment it needs nesting or precedence
   controls it has stopped being an illustration and become a toy
   version of the product, which is worse than either.
   ============================================================ */

type Device = "managed" | "byod" | "unknown";
type Outcome = "allow" | "stepup" | "restrict" | "deny";

type Ctx = {
  /** Distance of the request pin from the policy centre, in map units. */
  distance: number;
  /** Radius of the policy boundary, same units. */
  radius: number;
  inHours: boolean;
  device: Device;
  posturePass: boolean;
  admin: boolean;
};

type Row = { label: string; detail: string; state: "pass" | "warn" | "fail" | "skip" };
type Verdict = { outcome: Outcome; reason: string; rows: Row[] };

const OUTCOME_COPY: Record<Outcome, string> = {
  allow: "Allow",
  stepup: "Step up",
  restrict: "Restrict",
  deny: "Deny",
};

/* Conditions in evaluation order. A short-circuit does not delete the
   rows below it — they render as "not evaluated", because the fact that
   a hard refusal STOPS the evaluation is the thing this panel is trying
   to teach. Dropping them would leave a shrinking card and hide the
   precedence. */
const ORDER = ["Location", "Access window", "Device class", "Device posture", "Role"] as const;

function withSkipped(rows: Row[]): Row[] {
  const seen = new Set(rows.map((r) => r.label));
  return ORDER.map(
    (label) =>
      rows.find((r) => r.label === label) ?? {
        label,
        detail: seen.size ? "Not evaluated — the decision was already made" : "",
        state: "skip" as const,
      }
  );
}

/* The whole decision, in one place. Reading top to bottom tells you the
   precedence: geofence, then access window, then device identity, then
   posture, then privilege. */
function resolve(ctx: Ctx): Verdict {
  const rows: Row[] = [];
  const inside = ctx.distance <= ctx.radius;

  rows.push({
    label: "Location",
    detail: inside
      ? "Inside the permitted radius"
      : "Outside the permitted radius — request origin does not match the geofence",
    state: inside ? "pass" : "fail",
  });
  if (!inside) {
    return {
      outcome: "deny",
      reason: "Denied — outside permitted region. The geofence is a hard condition.",
      rows: withSkipped(rows),
    };
  }

  rows.push({
    label: "Access window",
    detail: ctx.inHours ? "Inside the group's access window" : "Outside the group's access window",
    state: ctx.inHours ? "pass" : "warn",
  });

  rows.push({
    label: "Device class",
    detail:
      ctx.device === "managed"
        ? "Managed and bound to this user"
        : ctx.device === "byod"
          ? "Known personal device, not managed"
          : "Unrecognised device — no binding on record",
    state: ctx.device === "managed" ? "pass" : ctx.device === "byod" ? "warn" : "fail",
  });
  if (ctx.device === "unknown") {
    return {
      outcome: "deny",
      reason: "Denied — the device cannot be identified, so no posture claim about it can be trusted.",
      rows: withSkipped(rows),
    };
  }

  rows.push({
    label: "Device posture",
    detail: ctx.posturePass
      ? "25 of 25 checks pass"
      : "Failing checks — firewall off, definitions stale",
    state: ctx.posturePass ? "pass" : "fail",
  });

  rows.push({
    label: "Role",
    detail: ctx.admin ? "Administrative role reaching production" : "Standard user role",
    state: ctx.admin ? "warn" : "pass",
  });

  /* Ordering below matters as much as the rows above: the narrowest
     response that still lets legitimate work happen wins. */
  if (!ctx.posturePass) {
    return {
      outcome: "restrict",
      reason:
        "Restricted — identity is trusted, the device is not. Browser-only session, no local data, finance apps withdrawn.",
      rows: withSkipped(rows),
    };
  }
  if (ctx.device === "byod") {
    return {
      outcome: "restrict",
      reason:
        "Restricted — a personal device gets the email client, not the production database. Clipboard and download controls applied.",
      rows: withSkipped(rows),
    };
  }
  if (!ctx.inHours || ctx.admin) {
    return {
      outcome: "stepup",
      reason: !ctx.inHours
        ? "Step up — outside the access window, but plausible. One additional factor and the session continues."
        : "Step up — administrative access is allowed here, with one additional factor and session recording on.",
      rows: withSkipped(rows),
    };
  }
  return {
    outcome: "allow",
    reason: "Allowed — every condition met. The user sees nothing happen, which is the point.",
    rows: withSkipped(rows),
  };
}

const PRESETS: { id: string; label: string; ctx: Ctx }[] = [
  {
    id: "contractor",
    label: "Contractor after hours",
    ctx: { distance: 40, radius: 90, inHours: false, device: "managed", posturePass: true, admin: false },
  },
  {
    id: "byod",
    label: "BYOD on the finance app",
    ctx: { distance: 30, radius: 90, inHours: true, device: "byod", posturePass: true, admin: false },
  },
  {
    id: "newcountry",
    label: "Login from a new country",
    ctx: { distance: 150, radius: 90, inHours: true, device: "managed", posturePass: true, admin: false },
  },
  {
    id: "plant",
    label: "Plant-floor radius",
    ctx: { distance: 55, radius: 70, inHours: true, device: "managed", posturePass: true, admin: false },
  },
  {
    id: "admin",
    label: "Admin at 2 a.m.",
    ctx: { distance: 25, radius: 90, inHours: false, device: "managed", posturePass: true, admin: true },
  },
];

/* Map geometry. The viewBox is square and the centre is fixed, so a
   pin's distance from the middle is the only thing the resolver needs —
   no projection, no coordinates, nothing pretending to be cartography. */
const MAP = 260;
const CENTRE = MAP / 2;

export function ContextualPolicyTrace() {
  const [ctx, setCtx] = useState<Ctx>(PRESETS[0].ctx);
  const [preset, setPreset] = useState(PRESETS[0].id);
  const [angle, setAngle] = useState(-0.9);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragging = useRef(false);

  const verdict = useMemo(() => resolve(ctx), [ctx]);

  function apply(next: Partial<Ctx>) {
    setPreset("");
    setCtx((c) => ({ ...c, ...next }));
  }

  function usePreset(p: (typeof PRESETS)[number]) {
    setPreset(p.id);
    setCtx(p.ctx);
  }

  /* Pointer position → distance from centre. Clamped so the pin cannot
     leave the frame, and the angle is kept so dragging feels like moving
     a point rather than a slider in disguise. */
  function pointerTo(e: React.PointerEvent<SVGSVGElement>) {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * MAP - CENTRE;
    const y = ((e.clientY - rect.top) / rect.height) * MAP - CENTRE;
    const dist = Math.min(Math.round(Math.hypot(x, y)), 124);
    setAngle(Math.atan2(y, x));
    setPreset("");
    setCtx((c) => ({ ...c, distance: dist }));
  }

  const pinX = CENTRE + Math.cos(angle) * ctx.distance;
  const pinY = CENTRE + Math.sin(angle) * ctx.distance;
  const inside = ctx.distance <= ctx.radius;

  return (
    <section className="ctx-sec ctx-trace" id="trace" aria-labelledby="ctx-trace-title">
      <div className="iz-wrap">
        <div className="ctx-head">
          <span className="iz-ey">Policy trace</span>
          <h2 id="ctx-trace-title" className="iz-h2">
            Build a policy. <em>Watch a request meet it.</em>
          </h2>
          <p>
            Move the boundary or the request, change the circumstances, and the trace re-resolves.
            The outcome names the condition that produced it — which is what the log records too.
          </p>
        </div>

        <div className="ctx-presets" role="group" aria-label="Preset scenarios">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`ctx-preset${preset === p.id ? " is-on" : ""}`}
              onClick={() => usePreset(p)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="ctx-tracegrid">
          {/* ---------- compose ---------- */}
          <div className="ctx-compose">
            <p className="ctx-panelhead">The request</p>

            <div className="ctx-map">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${MAP} ${MAP}`}
                className="ctx-mapsvg"
                role="img"
                aria-label={`Policy boundary with a request ${inside ? "inside" : "outside"} it`}
                onPointerDown={(e) => {
                  dragging.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  pointerTo(e);
                }}
                onPointerMove={(e) => {
                  if (dragging.current) pointerTo(e);
                }}
                onPointerUp={(e) => {
                  dragging.current = false;
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }}
              >
                <defs>
                  <pattern id="ctx-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M20 0H0V20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.25" />
                  </pattern>
                </defs>
                <rect width={MAP} height={MAP} fill="url(#ctx-grid)" className="ctx-mapgrid" />

                <circle
                  cx={CENTRE}
                  cy={CENTRE}
                  r={ctx.radius}
                  className="ctx-fence"
                  strokeDasharray="4 4"
                />
                <circle cx={CENTRE} cy={CENTRE} r={3} className="ctx-site" />
                <line x1={CENTRE} y1={CENTRE} x2={pinX} y2={pinY} className="ctx-leg" />
                <circle
                  cx={pinX}
                  cy={pinY}
                  r={7}
                  className={inside ? "ctx-pin is-in" : "ctx-pin is-out"}
                />
              </svg>
              <p className="ctx-maphint">Drag anywhere on the map to move the request.</p>
            </div>

            <label className="ctx-range">
              <span>
                Boundary radius <i>{ctx.radius}</i>
              </span>
              <input
                type="range"
                min={40}
                max={124}
                value={ctx.radius}
                onChange={(e) => apply({ radius: Number(e.target.value) })}
              />
            </label>

            <div className="ctx-toggles">
              <Toggle
                label="Access window"
                on={ctx.inHours}
                onLabel="Inside hours"
                offLabel="Outside hours"
                onChange={(v) => apply({ inHours: v })}
              />
              <Toggle
                label="Device posture"
                on={ctx.posturePass}
                onLabel="25 of 25 pass"
                offLabel="Checks failing"
                onChange={(v) => apply({ posturePass: v })}
              />
              <Toggle
                label="Role"
                on={ctx.admin}
                onLabel="Administrative"
                offLabel="Standard user"
                onChange={(v) => apply({ admin: v })}
              />
            </div>

            <fieldset className="ctx-devices">
              <legend>Device class</legend>
              {(["managed", "byod", "unknown"] as Device[]).map((d) => (
                <label key={d} className={`ctx-device${ctx.device === d ? " is-on" : ""}`}>
                  <input
                    type="radio"
                    name="ctx-device"
                    checked={ctx.device === d}
                    onChange={() => apply({ device: d })}
                  />
                  {d === "managed" ? "Managed" : d === "byod" ? "BYOD" : "Unknown"}
                </label>
              ))}
            </fieldset>
          </div>

          {/* ---------- trace ---------- */}
          <div className="ctx-verdict">
            <p className="ctx-panelhead">The trace</p>

            <ol className="ctx-rows">
              {verdict.rows.map((r) => (
                <li key={r.label} className={`ctx-row is-${r.state}`}>
                  <span className="ctx-rowmark" aria-hidden="true" />
                  <span className="ctx-rowlabel">{r.label}</span>
                  <span className="ctx-rowdetail">{r.detail}</span>
                </li>
              ))}
            </ol>

            {/* aria-live so a screen reader hears the verdict change
                rather than only seeing it. */}
            <div className={`ctx-outcome is-${verdict.outcome}`} role="status" aria-live="polite">
              <p className="ctx-outcomename">{OUTCOME_COPY[verdict.outcome]}</p>
              <p className="ctx-outcomereason">{verdict.reason}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Toggle({
  label,
  on,
  onLabel,
  offLabel,
  onChange,
}: {
  label: string;
  on: boolean;
  onLabel: string;
  offLabel: string;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="ctx-toggle">
      <span className="ctx-togglelabel">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={`${label}: ${on ? onLabel : offLabel}`}
        className={`ctx-togglebtn${on ? " is-on" : ""}`}
        onClick={() => onChange(!on)}
      >
        {on ? onLabel : offLabel}
      </button>
    </div>
  );
}
