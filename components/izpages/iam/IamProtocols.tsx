"use client";

import { useRef } from "react";
import { useHoverIndex } from "@/components/izpages/pro/useHoverIndex";

/* ============================================================
   IamProtocols — the identity-provider claim, as objects.

   The claim used to be a sentence: "InstaSafe acts as IdP across
   SAML, RADIUS, OpenID Connect, OAuth, JWT, CAS and TACACS+".
   Seven protocol names inside one line of body copy is a list
   nobody counts and nobody believes — the eye reads it as filler
   and moves on. So each protocol gets a cell of its own, and each
   cell says what that protocol REACHES, which is the thing the
   list was standing in for.

   The chassis is the 00an four-grid (`izug-*` in
   izpages/pro/sections.css), reused exactly the way IzTunnelCards
   reuses it: two heading cells, one copy cell, then the subject in
   the rest. Seven protocols after those three fills five rows of
   two with no gap left over. Only the type inside a cell is new.
   ============================================================ */

type Protocol = { name: string; reach: string; tag: string };

const PROTOCOLS: Protocol[] = [
  { name: "SAML 2.0", reach: "SaaS applications. Both IdP-initiated and SP-initiated flows.", tag: "saas" },
  { name: "RADIUS", reach: "VPN concentrators, Wi-Fi controllers and network equipment.", tag: "network" },
  { name: "OpenID Connect", reach: "Modern web and mobile applications.", tag: "saas" },
  { name: "OAuth", reach: "Delegated access between services and APIs.", tag: "api" },
  { name: "JWT", reach: "Signed claims passed between your own services.", tag: "api" },
  { name: "CAS", reach: "Campus estates and older enterprise web systems.", tag: "legacy" },
  { name: "TACACS+", reach: "Router, switch and firewall administration.", tag: "network" },
];

export function IamProtocols() {
  const ref = useRef<HTMLDivElement>(null);
  const { index, canHover } = useHoverIndex(ref, ".izug-cell");

  return (
    <section className="izug iamp iz-railed" aria-labelledby="iamp-h">
      <div className="iz-wrap">
        <div className="izug-grid" ref={ref}>
          <div className="izug-head">
            <h2 id="iamp-h">One identity source.</h2>
          </div>
          <div className="izug-head">
            <h2>Seven ways in.</h2>
          </div>

          <div className="izug-copy">
          <p>
            <b>InstaSafe issues identity as well as consuming it.</b>
            <br />
            That is how one account reaches modern SaaS, the equipment in the rack and the systems nobody has touched
            in a decade — from a single source. It can equally sit <b>behind</b> an identity provider you already run,
            as the service provider.
          </p>
        </div>

        {PROTOCOLS.map((p, i) => (
          <div
            key={p.name}
            className={`izug-cell iamp-cell${canHover && index === i ? " is-live" : ""}`}
            tabIndex={0}
            aria-label={`${p.name} — ${p.reach}`}
          >
            <span className="izug-field iz-gridfield" aria-hidden="true" />
            <span className="izug-sel" aria-hidden="true">
              <i className="izug-h izug-h--tl" />
              <i className="izug-h izug-h--tr" />
              <i className="izug-h izug-h--bl" />
              <i className="izug-h izug-h--br" />
            </span>
            <span className="iamp-tag">{p.tag}</span>
            <b className="iamp-name">{p.name}</b>
            <span className="iamp-reach">{p.reach}</span>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
