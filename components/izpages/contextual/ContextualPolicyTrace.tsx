"use client";

import { useMemo, useRef, useState } from "react";
import { DeviceMobile, GlobeSimple, MapPin, ShieldCheck, ShieldWarning } from "@phosphor-icons/react";

/* ============================================================
   ContextualPolicyTrace — the page's one signature interactive.

   Sits at roughly 45% scroll, per the interaction-placement rule: never
   in the hero, never a second one competing with it.

   WHAT IT IS FOR. Every competitor page in this category describes
   policy in adjectives — "granular", "flexible", "dynamic". None shows
   a rule. This shows one: you set the circumstances of a request, and
   the trace resolves through the conditions one at a time and names the
   outcome and the reason. It is the closest thing to the console that
   fits on a marketing page, which shortens the technical evaluation
   rather than decorating the page.

   ------------------------------------------------------------
   IT BORROWS STEP 02/04's VOCABULARY on purpose — the platform
   walkthrough in pro.config.tsx — because a reader who has seen that
   page should recognise this as the same system rather than a second
   one:

     · the real Bengaluru basemap, inverted on dark exactly as
       .izpro-mapimg does, rather than the abstract dot grid this
       component used to draw
     · a host + posture-score card above it (WS-FIN-014 · 25/25)
     · a city · IP footline under it
     · NN/NN numbering on every condition
     · corner brackets marking the row that decided the outcome — the
       same "this is the bit that just resolved" device

   What is added on top is the geofence: a dashed boundary over the map
   with a draggable request pin. That is the Drag-the-Pin idea from the
   retired geofencing page, merged in rather than shipped beside this —
   moving the pin re-resolves the policy instead of showing a tick.

   ------------------------------------------------------------
   THE RESOLVER IS DETERMINISTIC AND ORDERED, and the order is the
   argument: hard conditions first (a location outside the fence is a
   refusal, not a negotiation), then the ones that degrade rather than
   refuse. That ordering is why the outcome can be `restrict` at all —
   an engine that evaluated everything and OR'd the results could only
   say allow or deny, which is the exact limitation the outcomes section
   is about. A short-circuit greys the rows below instead of deleting
   them, because the short-circuit is the lesson.

   It models OUR policy shape, not a general-purpose rules engine. The
   moment it needs nesting or precedence controls it has stopped being
   an illustration and become a toy version of the product.
   ============================================================ */

type Device = "managed" | "byod" | "unknown";
type Outcome = "allow" | "stepup" | "restrict" | "deny";

type Ctx = {
  /** Pin distance from the site, in map units — the box is 100 across. */
  distance: number;
  /** Geofence radius, same units. */
  radius: number;
  inHours: boolean;
  device: Device;
  posturePass: boolean;
  admin: boolean;
};

type Row = { label: string; detail: string; state: "pass" | "warn" | "fail" | "skip" };
type Verdict = { outcome: Outcome; reason: string; rows: Row[]; decidedBy: string | null };

const OUTCOME_COPY: Record<Outcome, string> = {
  allow: "Allow",
  stepup: "Step up",
  restrict: "Restrict",
  deny: "Deny",
};

const ORDER = ["Location", "Access window", "Device class", "Device posture", "Role"] as const;

function withSkipped(rows: Row[]): Row[] {
  return ORDER.map(
    (label) =>
      rows.find((r) => r.label === label) ?? {
        label,
        detail: "Not evaluated — the decision was already made",
        state: "skip" as const,
      }
  );
}

function resolve(ctx: Ctx): Verdict {
  const rows: Row[] = [];
  const inside = ctx.distance <= ctx.radius;

  rows.push({
    label: "Location",
    detail: inside
      ? "Inside the permitted radius"
      : "Outside the permitted radius — origin does not match the geofence",
    state: inside ? "pass" : "fail",
  });
  if (!inside) {
    return {
      outcome: "deny",
      reason: "Denied — outside permitted region. The geofence is a hard condition.",
      rows: withSkipped(rows),
      decidedBy: "Location",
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
      reason:
        "Denied — the device cannot be identified, so no posture claim about it can be trusted.",
      rows: withSkipped(rows),
      decidedBy: "Device class",
    };
  }

  rows.push({
    label: "Device posture",
    detail: ctx.posturePass ? "25 of 25 checks pass" : "21 of 25 — firewall off, definitions stale",
    state: ctx.posturePass ? "pass" : "fail",
  });

  rows.push({
    label: "Role",
    detail: ctx.admin ? "Administrative role reaching production" : "Standard user role",
    state: ctx.admin ? "warn" : "pass",
  });

  if (!ctx.posturePass) {
    return {
      outcome: "restrict",
      reason:
        "Restricted — identity is trusted, the device is not. Browser-only session, no local data, finance apps withdrawn.",
      rows: withSkipped(rows),
      decidedBy: "Device posture",
    };
  }
  if (ctx.device === "byod") {
    return {
      outcome: "restrict",
      reason:
        "Restricted — a personal device gets the email client, not the production database. Clipboard and download controls applied.",
      rows: withSkipped(rows),
      decidedBy: "Device class",
    };
  }
  if (!ctx.inHours || ctx.admin) {
    return {
      outcome: "stepup",
      reason: !ctx.inHours
        ? "Step up — outside the access window, but plausible. One additional factor and the session continues."
        : "Step up — administrative access is allowed here, with one additional factor and session recording on.",
      rows: withSkipped(rows),
      decidedBy: !ctx.inHours ? "Access window" : "Role",
    };
  }
  return {
    outcome: "allow",
    reason: "Allowed — every condition met. The user sees nothing happen, which is the point.",
    rows: withSkipped(rows),
    decidedBy: null,
  };
}

/* The site the fence is drawn around, in percent of the map box. Same
   focal point pro.css crops the basemap to (46% / 42%), so the drawing
   and the photograph agree about where the office is. */
const SITE_X = 46;
const SITE_Y = 42;
const MAX_R = 46;

const PRESETS: { id: string; label: string; ctx: Ctx }[] = [
  {
    id: "contractor",
    label: "Contractor after hours",
    ctx: { distance: 16, radius: 32, inHours: false, device: "managed", posturePass: true, admin: false },
  },
  {
    id: "byod",
    label: "BYOD on the finance app",
    ctx: { distance: 12, radius: 32, inHours: true, device: "byod", posturePass: true, admin: false },
  },
  {
    id: "newcountry",
    label: "Login from a new country",
    ctx: { distance: 44, radius: 32, inHours: true, device: "managed", posturePass: true, admin: false },
  },
  {
    id: "plant",
    label: "Plant-floor radius",
    ctx: { distance: 18, radius: 22, inHours: true, device: "managed", posturePass: true, admin: false },
  },
  {
    id: "admin",
    label: "Admin at 2 a.m.",
    ctx: { distance: 10, radius: 32, inHours: false, device: "managed", posturePass: true, admin: true },
  },
];

/* Where the request claims to be. Named rather than left as
   "elsewhere" — the trace's whole job is to name the reason, and a
   footline reading "outside" would be the vaguest thing on the page. */
function placeName(inside: boolean, far: boolean) {
  if (inside) return { city: "Koramangala, Bengaluru", ip: "10.24.8.101" };
  if (far) return { city: "Unlisted country", ip: "203.0.113.54" };
  return { city: "Outside the fence · Bengaluru", ip: "49.205.14.7" };
}

export function ContextualPolicyTrace() {
  const [ctx, setCtx] = useState<Ctx>(PRESETS[0].ctx);
  const [preset, setPreset] = useState(PRESETS[0].id);
  const [angle, setAngle] = useState(-0.7);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  const verdict = useMemo(() => resolve(ctx), [ctx]);
  const inside = ctx.distance <= ctx.radius;
  const place = placeName(inside, ctx.distance > 38);

  function apply(next: Partial<Ctx>) {
    setPreset("");
    setCtx((c) => ({ ...c, ...next }));
  }

  function usePreset(p: (typeof PRESETS)[number]) {
    setPreset(p.id);
    setCtx(p.ctx);
  }

  /* Pointer position → distance from the site, in the same percentage
     units the fence circle is drawn in, so the maths and the drawing
     cannot disagree. */
  function pointerTo(e: React.PointerEvent<HTMLDivElement>) {
    const box = mapRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100 - SITE_X;
    const y = ((e.clientY - r.top) / r.height) * 100 - SITE_Y;
    const dist = Math.min(Math.round(Math.hypot(x, y)), MAX_R);
    setAngle(Math.atan2(y, x));
    setPreset("");
    setCtx((c) => ({ ...c, distance: dist }));
  }

  const pinX = SITE_X + Math.cos(angle) * ctx.distance;
  const pinY = SITE_Y + Math.sin(angle) * ctx.distance;

  return (
    <section className="ctx-sec ctx-trace" id="trace" aria-labelledby="ctx-trace-title">
      <div className="iz-wrap">
        <div className="ctx-head">
          <span className="iz-ey">Policy trace</span>
          <h2 id="ctx-trace-title" className="iz-h2">
            Build a policy. <em>Watch a request meet it.</em>
          </h2>
          <p>
            Drag the request across the boundary, change the circumstances, and the trace
            re-resolves. The outcome names the condition that produced it — which is what the log
            records too.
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
          {/* ---------------- the request ---------------- */}
          <div className="ctx-panel">
            <div className="ctx-phead">
              <span className="ctx-plabel">The request</span>
              <span className="ctx-pright">Live</span>
            </div>

            <div className="ctx-mapcard">
              <span className={`ctx-mapcard-i is-${ctx.posturePass ? "ok" : "no"}`}>
                {ctx.posturePass ? (
                  <ShieldCheck weight="fill" aria-hidden="true" />
                ) : (
                  <ShieldWarning weight="fill" aria-hidden="true" />
                )}
              </span>
              <span className="ctx-mapcard-host">
                {ctx.device === "unknown" ? "UNKNOWN-HOST" : "WS-FIN-014"}
              </span>
              <span className={`ctx-mapcard-score is-${ctx.posturePass ? "ok" : "no"}`}>
                {ctx.posturePass ? "25/25" : "21/25"}
              </span>
            </div>

            <div
              className="ctx-mapwrap"
              ref={mapRef}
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
              role="img"
              aria-label={`Policy boundary around the Bengaluru office, with the request ${
                inside ? "inside" : "outside"
              } it`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="ctx-mapimg" src="/platform/bengaluru-map.png" alt="" aria-hidden="true" />

              <svg
                className="ctx-mapfence"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <circle cx={SITE_X} cy={SITE_Y} r={ctx.radius} className="ctx-fenceline" />
              </svg>

              <span
                className="ctx-mapsite"
                style={{ left: `${SITE_X}%`, top: `${SITE_Y}%` }}
                aria-hidden="true"
              />

              <span
                className={`ctx-mappin is-${inside ? "in" : "out"}`}
                style={{ left: `${pinX}%`, top: `${pinY}%` }}
                aria-hidden="true"
              >
                <MapPin weight="fill" />
              </span>

              <span className="ctx-maphint">Drag the request</span>
            </div>

            <div className="ctx-mapfoot">
              <span>
                <GlobeSimple weight="regular" aria-hidden="true" />
                {place.city} · {place.ip}
              </span>
              <span className={ctx.device === "managed" ? undefined : "is-out"}>
                <DeviceMobile weight="fill" aria-hidden="true" />
                {ctx.device === "managed"
                  ? "Device bound · certificate valid"
                  : ctx.device === "byod"
                    ? "Personal device · not managed"
                    : "No binding on record"}
              </span>
            </div>

            <div className="ctx-controls">
              <label className="ctx-range">
                <span>
                  Boundary radius <i>{ctx.radius} km</i>
                </span>
                <input
                  type="range"
                  min={14}
                  max={MAX_R}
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
                  onLabel="25 of 25"
                  offLabel="21 of 25"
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
          </div>

          {/* ---------------- the trace ---------------- */}
          <div className="ctx-panel">
            <div className="ctx-phead">
              <span className="ctx-plabel">The trace</span>
              <span className="ctx-pright">5 conditions</span>
            </div>

            <ol className="ctx-rows">
              {verdict.rows.map((r, i) => (
                <li
                  key={r.label}
                  className={`ctx-row is-${r.state}${
                    verdict.decidedBy === r.label ? " is-decider" : ""
                  }`}
                >
                  <span className="ctx-rowstep" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}/05
                  </span>
                  <span className="ctx-rowmark" aria-hidden="true" />
                  <span className="ctx-rowlabel">{r.label}</span>
                  <span className="ctx-rowdetail">{r.detail}</span>
                  {verdict.decidedBy === r.label && (
                    <span className="ctx-focus" aria-hidden="true">
                      <i className="tl" />
                      <i className="tr" />
                      <i className="bl" />
                      <i className="br" />
                      <span className="ctx-focus-tag">Decided here</span>
                    </span>
                  )}
                </li>
              ))}
            </ol>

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
