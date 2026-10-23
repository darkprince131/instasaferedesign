"use client";

import { ArrowUpRight, Cube, Monitor, Terminal, WindowsLogo } from "@phosphor-icons/react";
import { IzTabSwitch, type IzTabSwitchTab } from "@/components/izpages/pro/IzTabSwitch";

/* ============================================================
   IamPlatform — "identity reaches past the browser".

   The four surfaces used to be a clause inside a spec row, which
   is the wrong weight for the thing that separates this from a
   browser-only IdP. Each one is a tab now, and each tab shows the
   decision that surface actually returns — a Windows logon is not
   a bullet point, it is a request with an answer.

   Chassis: IzTabSwitch in its console variant (lab 00ao).
   ============================================================ */

const TABS: IzTabSwitchTab[] = [
  {
    id: "winlogon",
    label: "Windows logon",
    Icon: WindowsLogo,
    json: {
      outcomes: ["Password only", "Second factor passed"],
      payloads: [
        `{
  "surface": "windows_logon",
  "user": "alen.j@instasafe.com",
  "workstation": "WS-FIN-014",
  "factors": ["password"],
  "decision": "challenge",
  "required": "totp"
}`,
        `{
  "surface": "windows_logon",
  "user": "alen.j@instasafe.com",
  "workstation": "WS-FIN-014",
  "factors": ["password", "totp"],
  "decision": "allow",
  "elapsed_ms": 310
}`,
      ],
    },
  },
  {
    id: "rdp",
    label: "RDP",
    Icon: Monitor,
    json: {
      outcomes: ["Unenrolled device", "Enrolled device"],
      payloads: [
        `{
  "surface": "rdp",
  "target": "fin-app-02",
  "device": { "enrolled": false },
  "decision": "deny",
  "reason": "device-unenrolled"
}`,
        `{
  "surface": "rdp",
  "target": "fin-app-02",
  "device": { "enrolled": true, "posture": "compliant" },
  "decision": "allow",
  "session": "rdp-8f3x-2k7q"
}`,
      ],
    },
  },
  {
    id: "ssh",
    label: "SSH",
    Icon: Terminal,
    json: {
      outcomes: ["Outside window", "Inside window"],
      payloads: [
        `{
  "surface": "ssh",
  "host": "prod-db-01",
  "user": "alen.j",
  "time": "02:14 IST",
  "decision": "deny",
  "reason": "outside-change-window"
}`,
        `{
  "surface": "ssh",
  "host": "prod-db-01",
  "user": "alen.j",
  "time": "11:02 IST",
  "decision": "allow",
  "recorded": true
}`,
      ],
    },
  },
  {
    id: "vdi",
    label: "VDI",
    Icon: Cube,
    json: {
      outcomes: ["Shared endpoint", "Bound endpoint"],
      payloads: [
        `{
  "surface": "vdi",
  "pool": "contractor-desktops",
  "endpoint": { "bound": false },
  "decision": "challenge",
  "required": "push"
}`,
        `{
  "surface": "vdi",
  "pool": "contractor-desktops",
  "endpoint": { "bound": true },
  "decision": "allow",
  "session": "vdi-4c19"
}`,
      ],
    },
  },
];

/* The header is a ReactNode, and the console skin's own default
   carries a GitHub-style star count that means nothing here. These
   are the same classes, so the replacement inherits the type scale
   rather than restating it. */
const HEAD = (
  <>
    <h2 className="izts-title">
      Identity that reaches <mark>past the browser</mark>
    </h2>
    <p className="izts-sub">
      A browser-based identity provider stops at the browser. InstaSafe enforces the same identity at the operating
      system. Windows logon, remote desktop, SSH and virtual desktops all ask the same policy engine, and get the same
      kind of answer back.
    </p>
    <span className="izts-ctas">
      <a className="izts-btn izts-btn--primary" href="/platform/">
        See the platform
        <ArrowUpRight weight="bold" aria-hidden="true" />
      </a>
      <a data-cta="iam_platform" className="izts-btn" href="/book-a-demo/">
        Book a demo
      </a>
    </span>
  </>
);

export function IamPlatform() {
  return <IzTabSwitch variant="console" tabs={TABS} head={HEAD} />;
}
