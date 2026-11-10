"use client";

import type { Icon } from "@phosphor-icons/react";
import { Broadcast, Eye, Globe, Stack } from "@phosphor-icons/react";

/* ============================================================
   IzLegacyArch — a typical self-managed setup, with a VPN.

   The draft states this as a line of labels:

     USER -> VPN -> EDGE -> whole network -> CORPORATE NETWORK

   which is accurate and tells a non-specialist nothing, because the
   two facts that matter are both hidden in the words. The first is
   that the middle box is ON THE INTERNET — it is the thing being
   protected against, standing in the open. The second is that the
   last arrow is labelled "whole network", and what is on the other
   side of it is not one server but every server.

   So the drawing makes exactly those two things visible: the edge
   station carries a marker and sits above the horizon rule, and the
   destination is a bounded zone with the git server among several
   peers rather than a single box. A layman reading only the picture
   should be able to say "they get into all of it".

   ▸ DOM, NOT SVG ◂ every label here is a real word in the page's own
   type at the page's own size, which SVG text at this scale cannot
   be. Only the connectors are drawn, as borders on pseudo-elements —
   the same technique the deployment tracks use elsewhere.

   ▸ NOT A SEQUENCE ◂ three stations are a topology, not steps, so
   they carry no index. docs/no-index-numbers-rule.md.
   ============================================================ */

type Station = {
  k: string;
  title: string;
  sub: string;
  /** the label on the connector LEAVING this station */
  out?: string;
  /** flags the station as exposed — it gets the open-air treatment */
  exposed?: boolean;
};

const STATIONS: Station[] = [
  { k: "user", title: "VPN client", sub: "profile, certificate", out: "vpn tunnel" },
  { k: "edge", title: "VPN gateway", sub: "on the internet", out: "whole network", exposed: true },
];

/** What is actually on the other side of that last arrow. The git
    server is named; the rest are the reason the arrow matters. */
const ZONE = ["GitLab", "File servers", "Databases", "Build hosts", "Everything else"];

const PROBLEMS: { Icon: Icon; k: string; v: string }[] = [
  { Icon: Stack, k: "Complex to run", v: "Clients, profiles, certificates, firewall rules and capacity to manage." },
  { Icon: Globe, k: "Too much access", v: "One compromised laptop can reach your databases." },
  { Icon: Eye, k: "Blind to devices", v: "An infected laptop gets the same access as a healthy one." },
  { Icon: Broadcast, k: "A target itself", v: "The gateway sits on the internet with its own flaws to patch." },
];

export function IzLegacyArch() {
  return (
    <div className="izva">
      <p className="izva-lab">
        a typical self-managed setup, with a VPN
        <i aria-hidden="true">_</i>
      </p>

      <ol className="izva-row">
        {STATIONS.map((s) => (
          <li key={s.k} className="izva-st" data-exposed={s.exposed ? "1" : undefined}>
            <span className="izva-st-k">{s.k}</span>
            <p className="izva-st-h">{s.title}</p>
            <p className="izva-st-s">{s.sub}</p>
            {s.exposed && (
              <span className="izva-open" aria-label="reachable from the internet">
                open to the internet
              </span>
            )}
            {s.out && (
              <span className="izva-out" aria-hidden="true">
                {s.out}
              </span>
            )}
          </li>
        ))}

        {/* The destination is a ZONE, not a station. That difference
            is the diagram's whole argument: the arrow does not end at
            the git server, it ends at the room the git server is in. */}
        <li className="izva-st izva-zone">
          <span className="izva-st-k">corporate network</span>
          <p className="izva-st-h">Everything inside</p>
          <ul className="izva-zone-list">
            {ZONE.map((z, i) => (
              <li key={z} data-target={i === 0 ? "1" : undefined}>
                {z}
              </li>
            ))}
          </ul>
        </li>
      </ol>

      <ul className="izva-problems">
        {PROBLEMS.map(({ Icon: I, k, v }) => (
          <li key={k}>
            <span className="izva-problem-ico" aria-hidden="true">
              <I size={17} weight="bold" />
            </span>
            <b>{k}</b>
            <span>{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
