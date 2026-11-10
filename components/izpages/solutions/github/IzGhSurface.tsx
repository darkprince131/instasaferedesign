"use client";

/* ============================================================
   IzGhSurface — THE ATTACK SURFACE, AND THE SAME SURFACE BEHIND A
   GATE.

   One drawing, two states, three sections. The pages keep making
   claims about a set of ports — five of them on Enterprise Server —
   and keep rendering that set as a flat list of five rows, which is
   the one shape that hides the two things actually being claimed:

     1. WHO ANSWERS. A port either replies to a stranger or it does
        not, and that is a property of each socket, not a sentence.
     2. THE PARTITION. 443 and 22 belong to developers; 122 and 8443
        belong to administrators; 9418 belongs to nobody. Three
        groups out of five items is a partition, and a five-row
        ledger draws it as one group.

   `state="open"` is the before: every socket answering, a stranger
   outside reaching all of them, and the count said once.
   `state="behind"` is the after: a gate across the front, the
   sockets grouped into the enclosures that own them, and the dark
   one still dark.

   THE SAME COMPONENT FOR BOTH is the point. The reader meets the
   drawing in its open state and meets it again, identical except for
   the gate, when the page explains the fix. A second drawing would
   make them compare two pictures instead of one change.

   ▸ NOT A SEQUENCE ◂ ports are a set; enclosures are a set of sets.
   Nothing here is numbered — docs/no-index-numbers-rule.md. The port
   numbers are the ports' own names, not indices.
   ============================================================ */

export type GhPort = {
  /** the port number, which is its name — "443", "22", "9418" */
  port: string;
  /** what it serves — "web, git over HTTPS, API" */
  name: string;
  /** which enclosure owns it once there is a gate. Omit for a port
      no policy publishes: it is drawn outside every enclosure, dark,
      which is the honest picture of "published to nobody". */
  owner?: string;
  /** true when the port should not be answering even today — 9418 */
  off?: boolean;
};

export type GhSurfaceProps = {
  /** the thing these ports are on — "Enterprise Server appliance" */
  subject: string;
  ports: GhPort[];
  state: "open" | "behind";
  /** enclosure id → label, in drawing order. `behind` only. */
  owners?: { id: string; label: string }[];
  /** what is on the outside, and what it gets */
  outside: string;
};

export function IzGhSurface({ subject, ports, state, owners = [], outside }: GhSurfaceProps) {
  const live = ports.filter((p) => !p.off);
  const loose = ports.filter((p) => p.off || !p.owner);

  /* In the open state every live socket is one undifferentiated set:
     a stranger does not care whose policy a port belongs to, which is
     exactly the claim. Grouping only appears with the gate. */
  const groups =
    state === "behind"
      ? owners.map((o) => ({ ...o, rows: ports.filter((p) => p.owner === o.id && !p.off) }))
      : [{ id: "all", label: "", rows: live }];

  return (
    <div className="izgh-surf" data-state={state}>
      <p className="izgh-stop-sr">
        {state === "open"
          ? `${subject}: ${live.length} of ${ports.length} ports answer before anybody authenticates. ${outside}`
          : `${subject}: no port answers until the gateway has authorised the client. ${outside}`}
      </p>

      <div className="izgh-surf-grid" aria-hidden="true">
        {/* ---------- outside ---------- */}
        <div className="izgh-surf-out">
          <span className="izgh-surf-outk">{state === "open" ? "any address" : "any address"}</span>
          <p className="izgh-surf-outv">{outside}</p>
        </div>

        {/* ---------- the gate, or the absence of one ----------
            In the open state this column is still drawn, as an empty
            run of dashes. The gap IS the finding: there is nothing
            there. Removing the column would re-flow the whole
            drawing between the two states and break the comparison
            the component exists to make. */}
        <div className="izgh-surf-gate">
          {state === "behind" ? (
            <>
              <span className="izgh-surf-gatebar" />
              <span className="izgh-surf-gatek">InstaSafe gateway</span>
            </>
          ) : (
            <span className="izgh-surf-nogate" />
          )}
        </div>

        {/* ---------- the subject and its sockets ---------- */}
        <div className="izgh-surf-box">
          <p className="izgh-surf-subject">{subject}</p>

          {groups.map((g) => (
            <div key={g.id} className="izgh-surf-encl" data-named={g.label ? "1" : undefined}>
              {g.label && <span className="izgh-surf-encl-k">{g.label}</span>}
              <ul className="izgh-surf-ports">
                {g.rows.map((p) => (
                  <li key={p.port} className="izgh-surf-port" data-open={state === "open" ? "1" : undefined}>
                    <span className="izgh-surf-sock" />
                    <b>{p.port}</b>
                    <span>{p.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Ports no policy publishes. Always outside every
              enclosure, in both states, because that is where they
              are: not in a group, not reachable, not an oversight. */}
          {loose.length > 0 && (
            <ul className="izgh-surf-ports izgh-surf-ports--loose">
              {loose.map((p) => (
                <li key={p.port} className="izgh-surf-port" data-off="1">
                  <span className="izgh-surf-sock" />
                  <b>{p.port}</b>
                  <span>{p.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
