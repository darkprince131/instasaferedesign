import {
  ArrowsClockwise,
  Bell,
  ClockCounterClockwise,
  DesktopTower,
  Fingerprint,
  Globe,
  Lock,
  Prohibit,
  SignIn,
  Waveform,
  type Icon,
} from "@phosphor-icons/react";

/* ============================================================
   te.data — the one place /platform/trust-engine's numbers live.

   SOURCING. Everything here traces to
   docs/content/InstaSafe_Content_Master_Vol1_Platform.md — the A2
   canonical block at line 54, and the deep-dive spec at line 1273
   ("# 17. /platform/trust-engine"). Where the Content Master stops,
   this file stops:

     · the five INPUT FAMILIES are the spec's own list, verbatim in
       substance — identity, device, location, time, behaviour.
     · FIVE of the twelve trigger types are named in the spec
       ("repeated auth failures, impossible travel, posture drift,
       unusual-hours access, new-device patterns, and further anomaly
       classes"), and the source carries a live [CONFIRM publishable
       full list — Product]. So five are named and the balance is
       stated as configurable. Nothing is invented to reach twelve.
     · the four RESPONSES and their ordering are the spec's
       ("ordered force: challenge before constraining, constrain
       before killing, and always record").

   The WEIGHTS and the THRESHOLD are demonstration numbers for the
   tracer, the same convention every console mock on the site uses.
   They are labelled as such in the interface, and they exist so a
   reader can move an input and watch the verdict move. They are not
   published product configuration.
   ============================================================ */

/* the line the score has to cross before any response fires */
export const THRESHOLD = 40;

export type Verdict = "allow" | "stepup" | "restrict" | "terminate";

export type Response = {
  id: Verdict;
  name: string;
  band: [number, number];
  /** what the engine does */
  does: string;
  /** what the person on the other end experiences */
  felt: string;
  Icon: Icon;
};

/* Ordered force. Challenge before constraining, constrain before
   killing — and alerting runs alongside all three rather than sitting
   at a band of its own, which is why it is held separately below. */
export const RESPONSES: Response[] = [
  {
    id: "stepup",
    name: "Step-up MFA",
    band: [THRESHOLD, 59],
    does: "Re-challenges the person before anything continues, with a factor the auth profile decides rather than the user.",
    felt: "One extra prompt. The session opens if they answer it.",
    Icon: Fingerprint,
  },
  {
    id: "restrict",
    name: "Session restriction",
    band: [60, 79],
    does: "Narrows what the session can still reach instead of ending it, so work that carries no risk keeps going.",
    felt: "Fewer tiles in the portal, and the sensitive ones stop responding.",
    Icon: Lock,
  },
  {
    id: "terminate",
    name: "Session termination",
    band: [80, 100],
    does: "Ends the session outright. Getting another one means a fresh evaluation, not a resumed connection.",
    felt: "The session closes. Signing in again starts the decision over.",
    Icon: Prohibit,
  },
];

/* The fourth response. It has no band because it is not an escalation
   step: it accompanies every crossing, which is the "always record"
   half of the spec's ordered force. */
export const ALERTING = {
  id: "alert" as const,
  name: "Alerting",
  does: "Raises the crossing to the security team with the inputs that produced it, without interrupting the person.",
  felt: "Nothing. That is the point of having it.",
  Icon: Bell,
};

/* ---------- the twelve trigger types ---------- */
export type Trigger = {
  name: string;
  body: string;
  tag: string;
  Icon: Icon;
  /** false for the block that stands in for the unnamed remainder */
  named: boolean;
};

export const TRIGGERS: Trigger[] = [
  {
    name: "Impossible travel",
    tag: "location",
    body: "A sign-in from somewhere the person could not physically have reached since their last one. Two valid logins, one impossible journey between them.",
    Icon: Globe,
    named: true,
  },
  {
    name: "Posture drift",
    tag: "device",
    body: "A device that passed its 25 checks at sign-in and stops passing during the session. Antivirus switched off at four in the afternoon is a mid-session event, not a login event.",
    Icon: ArrowsClockwise,
    named: true,
  },
  {
    name: "Repeated auth failures",
    tag: "identity",
    body: "Failed attempts stacking up against one account. A password being guessed looks nothing like a password being remembered.",
    Icon: SignIn,
    named: true,
  },
  {
    name: "Unusual-hours access",
    tag: "time",
    body: "Activity outside the window this person actually works. Measured against their own history, not a company-wide curfew.",
    Icon: ClockCounterClockwise,
    named: true,
  },
  {
    name: "New-device patterns",
    tag: "device",
    body: "Hardware the account has never authenticated from before, or a run of unfamiliar devices in a short window.",
    Icon: DesktopTower,
    named: true,
  },
  {
    name: "Further anomaly classes",
    tag: "behaviour",
    body: "The remaining trigger types are behavioural deviation classes, scored against each user's own baseline and enabled per tenant. Ask for the set your environment would run in a demo rather than reading a list here.",
    Icon: Waveform,
    named: false,
  },
];

/* ---------- the policy grammar ----------
   The three example rules are the Content Master's own, at Vol1
   line 1291. They are what "compose conditions rather than choose
   from presets" means, and they are quoted rather than rewritten. */
export type Rule = { conditions: string[]; result: string; note: string };

export const RULES: Rule[] = [
  {
    conditions: ["finance group", "managed device", "India", "business hours"],
    result: "Allow, standard MFA",
    note: "The ordinary path. Everything the policy asked for is present, so nothing is asked of the person.",
  },
  {
    conditions: ["finance group", "unmanaged device"],
    result: "Clientless portal, watermarked, no download",
    note: "The same group, one condition changed. Access is not refused, it is reshaped.",
  },
  {
    conditions: ["anyone", "anywhere", "posture failed"],
    result: "Deny and alert",
    note: "A condition that overrides the rest. No identity is good enough to rescue a device that failed its checks.",
  },
];
