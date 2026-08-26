/* ============================================================
   ContextualMisses — the four requests that pass authentication.

   Four panels, each drawing its own failure. Two earlier versions
   failed the same way: first four paragraphs, then a switch whose
   four cases came out of one template. Both made four different
   failures look like one failure with four captions.

   They are not one shape. One is a WINDOW THAT CLOSED, one is a
   JOURNEY NOBODY MADE, one is a CREDENTIAL BECOMING FOUR SESSIONS,
   one is THREE GREEN TICKS IN FRONT OF AN UNMANAGED DEVICE. So each
   panel gets the picture its own failure has: a timeline, a map arc,
   a fan into a ledger, a checklist meeting a posture table.

   Every panel carries a face, because in every one of these the
   person is the thing identity got right and context got wrong. The
   cast is the site's standing personas, and the two who appear in
   the audit log lower down appear here for the same reasons — arjun
   for location, alen for posture.

   Static, all four. The page's interaction budget is spent on the
   policy trace below, and this section sits above it.
   ============================================================ */

type Face = { src: string; name: string; sub: string };

const PANELS = [
  {
    id: "outlived",
    title: "The outlived credential",
    body: "An offboarded contractor's account was disabled in the directory on Friday. The service account they were also using was not. Every credential presented on Monday is valid — only an access window that ended with the engagement catches it.",
  },
  {
    id: "travel",
    title: "The session in two countries",
    body: "A user authenticates from Pune at 09:14 and again from another continent at 09:41. Both logins are legitimate on their own. The sequence is not physically possible, and only a system watching location across requests notices.",
  },
  {
    id: "shared",
    title: "The shared login",
    body: "One set of credentials, four people on a BPO floor, four concurrent sessions. Every one of them authenticates correctly. The audit trail becomes worthless the moment you cannot say which human did which thing.",
  },
  {
    id: "byod",
    title: "The personal laptop on the finance app",
    body: "A valid user, a valid password, a valid OTP — on an unmanaged device with no disk encryption and an antivirus definition file six weeks old. Authentication has no opinion about this. Context does.",
  },
];

/* One avatar treatment for all four panels, so the faces read as the
   same cast rather than four unrelated stock photos. */
function Who({ src, name, sub }: Face) {
  return (
    <div className="ctxm-who">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" aria-hidden="true" width={36} height={36} />
      <p>
        <b>{name}</b>
        <i>{sub}</i>
      </p>
    </div>
  );
}

/* ---------- 01 · a window that closed while nobody watched ---------- */
function DiagramOutlived() {
  return (
    <div
      className="ctxm-dia"
      role="img"
      aria-label="An access window ends on Friday at 18:00; the directory account is disabled but the service account stays live, so Monday's credential is still valid"
    >
      <Who
        src="/people/priya-s-256.webp"
        name="svc_reporting_ext"
        sub="Contractor · offboarded Fri"
      />

      <div className="ctxm-tl-rail" aria-hidden="true">
        <span className="ctxm-tl-line is-live" />
        <span className="ctxm-tl-line is-dead" />
      </div>

      <ol className="ctxm-tl-marks">
        <li>
          <span className="ctxm-tl-dot" aria-hidden="true" />
          <b>Fri 17:00</b>
          <i>Engagement active</i>
        </li>
        <li className="is-end">
          <span className="ctxm-tl-x" aria-hidden="true">
            ✕
          </span>
          <b>18:00</b>
          <i>Window ends</i>
        </li>
        <li>
          <span className="ctxm-tl-dot" aria-hidden="true" />
          <b>Mon 09:00</b>
          <i>Credential presented</i>
        </li>
      </ol>

      <div className="ctxm-tl-accounts">
        <p className="is-off">
          <span>Directory account</span>
          <b>Disabled</b>
        </p>
        <p className="is-on">
          <span>Service account</span>
          <b>Still live</b>
        </p>
      </div>
    </div>
  );
}

/* ---------- 02 · a journey nobody made ----------

   PROJECTED, NOT EYEBALLED. /maps/world-outline.svg turned out to be a
   Mercator, which was worth establishing rather than guessing: pins
   placed by eye landed Pune in the Arabian Sea. The constants below
   were fitted from the bounding boxes of three identifiable paths in
   the artwork — Australia, New Guinea and Svalbard — and reproduce all
   three to within two units of its 800 x 600 space.

   So `project()` takes real coordinates and the map decides where they
   go. Adding a third city is a lat/long, not another round of nudging.

   CROP is the window of the artwork the box shows: full longitude, and
   latitude from about 80N to 47S, which drops the empty Antarctic band
   and the dead margins either side. The mask numbers in
   contextual.css are derived from exactly this rectangle. */
const LON0 = 398.5; // x of the prime meridian
const PPD = 1.695; // artwork units per degree of longitude
const EQ = 308.9; // y of the equator
const R = (PPD * 180) / Math.PI; // Mercator radius implied by PPD
const CROP = { x: 95, y: 60, w: 610, h: 340 };

function project(lon: number, lat: number) {
  return {
    x: LON0 + PPD * lon,
    y: EQ - R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)),
  };
}

const PLACES = {
  pune: project(73.856, 18.516),
  ams: project(4.895, 52.37),
};

const box = (p: { x: number; y: number }) => ({
  left: `${((p.x - CROP.x) / CROP.w) * 100}%`,
  top: `${((p.y - CROP.y) / CROP.h) * 100}%`,
});

function DiagramTravel() {
  const a = PLACES.pune;
  const b = PLACES.ams;
  return (
    <div
      className="ctxm-dia"
      role="img"
      aria-label="The same person logs in from Pune at 09:14 and from Amsterdam at 09:41 — an implied speed of 41,200 km/h"
    >
      {/* The same face at both ends. That is the whole picture: identity
          is not the thing that is wrong here, the pair of places is. */}
      <div className="ctxm-world">
        <span className="ctxm-worldmap" aria-hidden="true" />

        {/* the overlay shares the artwork's coordinates, so the arc can
            be written straight from the projected points */}
        <svg
          className="ctxm-worldarc"
          viewBox={`${CROP.x} ${CROP.y} ${CROP.w} ${CROP.h}`}
          aria-hidden="true"
        >
          <path
            d={`M${a.x} ${a.y} C ${a.x - 20} ${a.y - 90}, ${b.x + 30} ${b.y - 70}, ${b.x} ${b.y}`}
            className="ctxm-arc"
          />
        </svg>

        <span className="ctxm-wpin" style={box(a)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/people/arjun-m-256.webp" alt="" aria-hidden="true" width={34} height={34} />
          <b>Pune, IN</b>
          <i>09:14 · allowed</i>
        </span>

        <span className="ctxm-wpin is-b" style={box(b)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/people/arjun-m-256.webp" alt="" aria-hidden="true" width={34} height={34} />
          <b>Amsterdam, NL</b>
          <i>09:41 · 203.0.113.54</i>
        </span>
      </div>

      <p className="ctxm-flag">
        Impossible travel<i>41,200 km/h implied · sequence flagged</i>
      </p>
    </div>
  );
}

/* ---------- 03 · one credential, four humans ---------- */
const SHARERS = [
  "/people/sophia-s-256.webp",
  "/people/alen-joseph-256.webp",
  "/people/neha-v-256.webp",
  "/people/priya-s-256.webp",
];
const TRAIL = [
  { t: "09:41", a: "EXPORT customers.csv" },
  { t: "09:42", a: "APPROVE refund" },
  { t: "09:44", a: "CHANGE bank detail" },
];

function DiagramShared() {
  return (
    <div
      className="ctxm-dia"
      role="img"
      aria-label="One credential opening four concurrent sessions for four different people, producing an audit trail in which the identity is ambiguous"
    >
      <div className="ctxm-shared-in">
        <span className="ctxm-cred">ops.floor2@veno.co.in</span>
        <svg viewBox="0 0 48 108" className="ctxm-fan" aria-hidden="true">
          {[12, 44, 76, 108].map((y, i) => (
            <path
              key={y}
              d={`M1 54 C24 54 24 ${y - 6} 47 ${y - 6}`}
              className="ctxm-fanline"
              style={{ opacity: 1 - i * 0.12 }}
            />
          ))}
        </svg>
        <ul className="ctxm-sessions">
          {SHARERS.map((src, i) => (
            <li key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" aria-hidden="true" width={22} height={22} />
              <span>session_0{i + 1}</span>
              <i>active</i>
            </li>
          ))}
        </ul>
      </div>

      <div className="ctxm-trail">
        <p className="ctxm-trail-h">Audit trail · who did this?</p>
        {TRAIL.map((r) => (
          <p className="ctxm-trail-r" key={r.t}>
            <span>{r.t}</span>
            {r.a}
          </p>
        ))}
        <p className="ctxm-trail-v">Identity = ambiguous</p>
      </div>
    </div>
  );
}

/* ---------- 04 · three ticks in front of an unmanaged device ---------- */
const AUTHED = ["User", "Password", "OTP"];
const POSTURE = [
  { k: "Managed", v: "No" },
  { k: "Disk encryption", v: "Off" },
  { k: "AV definitions", v: "42 days" },
];

function DiagramByod() {
  return (
    <div
      className="ctxm-dia"
      role="img"
      aria-label="Identity, password and OTP all pass on an unmanaged laptop that fails every posture check, so access is denied"
    >
      <Who
        src="/people/alen-joseph-256.webp"
        name="alen.joseph@veno.co.in"
        sub="Personal laptop · home network"
      />

      <div className="ctxm-byod">
        <ul className="ctxm-authed">
          {AUTHED.map((a) => (
            <li key={a}>
              <span aria-hidden="true">✓</span>
              {a}
            </li>
          ))}
        </ul>

        <div className="ctxm-byod-lap">
          <div className="ctxm-byod-screen">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/integrations/sap.svg" alt="" aria-hidden="true" />
            <span>Finance Portal</span>
          </div>
          <span className="ctxm-byod-base" aria-hidden="true" />
        </div>

        <div className="ctxm-posture">
          <p className="ctxm-posture-h">Device posture</p>
          {POSTURE.map((r) => (
            <p key={r.k}>
              <span>{r.k}</span>
              <b>{r.v}</b>
            </p>
          ))}
        </div>
      </div>

      <p className="ctxm-denied">
        Access denied<i>identity passed, context did not</i>
      </p>
    </div>
  );
}

const DIAGRAMS: Record<string, () => React.JSX.Element> = {
  outlived: DiagramOutlived,
  travel: DiagramTravel,
  shared: DiagramShared,
  byod: DiagramByod,
};

export function ContextualMisses() {
  return (
    <div className="ctxm-grid">
      {PANELS.map((p) => {
        const Diagram = DIAGRAMS[p.id];
        return (
          <article className="ctxm-panel" key={p.id}>
            <h3>{p.title}</h3>
            <p className="ctxm-body">{p.body}</p>
            <Diagram />
          </article>
        );
      })}
    </div>
  );
}
