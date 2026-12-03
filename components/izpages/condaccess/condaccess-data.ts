/* ============================================================
   /conditional-access — every list on the page.

   STANDALONE BY DESIGN. Built to be lifted onto its own domain, so it
   carries no site nav, no mega menu, no side nav and no footer grid.
   Every internal href is an anchor on this page or one of the two
   CTAs. When the page moves, those are the only strings to rewrite.

   ------------------------------------------------------------
   THE PAGE IS ABOUT THE CONDITION, NOT ABOUT ONE SUITE.

   An earlier draft was a Microsoft 365 page with a licence-tier
   argument for a hero. That is one case. Conditional access is the
   general thing: before an application opens, the device has to answer
   for itself, and the answer is binary. Which suite sits behind it and
   how the device is recognised are both VARIATIONS, and they are
   sections here rather than the whole page.

   So the spine is PATHS: a device can be established by binding, by
   management enrolment, or by an agent reading its posture. Most
   deployments use more than one. Microsoft 365, Google Workspace and
   any other SAML application are destinations, not architectures.

   ------------------------------------------------------------
   CLAIMS ARE SCOPED TO THE PATH THEY BELONG TO.

   Three claims on the previous draft were written as universal and are
   not. An audit of real deployment transcripts found:

     · "a store-installed app is refused" is true of the MDM path,
       where the catalogue carries a key the store copy cannot. It is
       not a property of the product in general.
     · "disconnect and the applications stop being reachable" overstates
       it. Sign-in is refused immediately; an open browser session runs
       until it expires. A standard SAML integration cannot reach into
       a live session and end it, and the page must not imply it can.
     · the agentless parameters are evaluated at the gateway. Device
       posture itself needs the agent. Both are true; they are
       different checks and were being described as one.

   Preconditions sit beside their claim, never in small print. That is
   the house rule from the MFA and SSO rewrites and it applies here.

   ------------------------------------------------------------
   WHAT THIS PAGE IS NOT. Not contextual access and not step-up on a
   risk score. Conditional access is a binary rule on device state.
   There is no scoring, no five-signals framing and no access-hours
   window anywhere on it. Location appears once, in the gateway
   parameters, written as the flat allow-list it is.

   NO LINKS TO DOCUMENTATION YET. The reference pages for these paths
   are out of date, so each section carries the detail inline instead.
   When the docs are current, the detail collapses and these sections
   gain a link. Until then a CTA would send a technical reader to a
   page that contradicts this one.
   ============================================================ */

/* ── the hero fact strip ─────────────────────────────────────── */
export const STRIP: ReadonlyArray<{ n: string; k: string }> = [
  { n: "Device", k: "established by binding, by management enrolment, or by agent posture" },
  { n: "Any", k: "application that speaks SAML, whichever suite it belongs to" },
  { n: "Before", k: "the session exists, not after it has opened" },
];

/* ── the problem ─────────────────────────────────────────────── */
export const GAPS: ReadonlyArray<{ t: string; b: string }> = [
  {
    t: "A credential proves a secret was known",
    b: "That is all it proves. It says nothing about the machine the secret was typed on, who else uses that machine, whether anyone has ever seen it before, or whether its protection was switched off last Tuesday.",
  },
  {
    t: "Mail is the whole estate",
    b: "Once a mailbox opens, so do the archive, the shared drive, the chat history and every attachment anyone ever sent. A personal machine with a valid credential holds all of it, and nobody manages that machine.",
  },
  {
    t: "Second factors answer the wrong question",
    b: "A one-time code confirms the person, which is worth confirming and is not the hard part. A phished credential with a relayed code still arrives from a machine nobody has approved, and nothing in the exchange notices.",
  },
];

/* ── what it is ──────────────────────────────────────────────── */
export const WHAT: ReadonlyArray<{ t: string; b: string }> = [
  {
    t: "The condition is evaluated at the identity provider",
    b: "The application hands the sign-in over and InstaSafe decides, so the condition is settled before the application opens. Nothing is installed inside the application, and there is no per-application integration to maintain.",
  },
  {
    t: "The answer is binary",
    b: "The device satisfies the named rules or it does not. There is no score, no weighting and no judgement call, which is what makes the policy something an auditor can read rather than something an engineer has to explain.",
  },
  {
    t: "The device has to be established first",
    b: "A rule about a device needs a device it recognises. That recognition comes from binding, from management enrolment, or from an agent reading the machine's real state. Which one depends on whose hardware it is.",
  },
  {
    t: "Every decision is written down",
    b: "Each evaluation is recorded as an event against the connection, naming the condition that decided it rather than a bare allow or deny, and exports to a SIEM.",
  },
];

/* ── THE SPINE: three ways to establish a device ─────────────
   This replaced the MDM-only framing. Deployments in the field use
   one, two or all three, and which they use is decided by who owns the
   hardware rather than by preference. */
export const PATHS: ReadonlyArray<{
  id: string;
  name: string;
  when: string;
  how: string;
  gives: readonly string[];
  limit: string;
}> = [
  {
    id: "binding",
    name: "Device binding",
    when: "Hardware you can enumerate but do not manage with a platform.",
    how: "A device registers itself on first use and waits. Until an administrator approves it in the console, somebody signing in from it gets nowhere. Approved devices are bound to the people allowed to use them, so an approved machine is not a free pass for everyone in the directory.",
    gives: [
      "A device nobody approved cannot be used",
      "An attempt from an unapproved machine raises a notification",
      "Approval is per person, not per machine",
      "Devices that are lost or retired are revoked in one place",
    ],
    limit:
      "Binding answers whether a device is yours. It does not answer whether the device is healthy. Pair it with posture if you need both.",
  },
  {
    id: "enrolment",
    name: "MDM enrolment",
    when: "An estate already enrolled in mobile device management.",
    how: "The management platform holds enrolment and compliance state, and that state becomes a condition like any other. Enrolment is a first-class check in the policy language, sitting alongside domain membership, so nothing has to be duplicated from the management console.",
    gives: [
      "Compliance comes from the platform already deciding it",
      "No second set of device policies to maintain",
      "The access app is distributed through the management catalogue",
      "Replacing the platform later does not mean rewriting access policy",
    ],
    limit:
      "On this path the access app is issued by the catalogue with a key, and a copy installed from a public store does not carry it. That property belongs to this path and not to the others.",
  },
  {
    id: "posture",
    name: "Agent posture",
    when: "Machines where you need the state of the device, not just its identity.",
    how: "An installed agent reads what is actually true about the machine and hands it to the policy: protection present and running, definitions current, disk encrypted, operating system at or above a floor, required processes there and forbidden ones absent.",
    gives: [
      "Conditions about health, not only identity",
      "Checks are named facts, never inferred",
      "Re-read when the connection is established",
      "The same vocabulary across the estate",
    ],
    limit:
      "Posture needs the agent. Devices with nothing installed can still be conditioned, but on the gateway parameters below rather than on their internal state.",
  },
];

/* ── gateway parameters: what is available with nothing installed ─
   Deliberately separated from posture. These are evaluated at the
   gateway as the sign-in arrives; they are not device posture, and the
   previous draft described the two as one capability. */
export const GATEWAY: ReadonlyArray<{ k: string; d: string }> = [
  {
    k: "Known serial number",
    d: "Access restricted to machines whose serial numbers are recorded. A serial that is not on the list does not proceed.",
  },
  {
    k: "Trusted address range",
    d: "Ranges the organisation defines. Requests from outside them do not proceed, whichever credential they carry.",
  },
  {
    k: "Permitted location",
    d: "Countries or cities from which access is allowed. A flat allow-list, read once as the sign-in arrives.",
  },
];

/* ── the suites, as destinations ─────────────────────── */
/* Each row is a DESTINATION the condition is enforced in front of.
   Three fields exist only so the row can be read without reading it:

   `kind`  one word for what this row is, so a suite is not confused
           with a protocol before a sentence has been read.
   `logo`  a file in /public/logos/integrations, without .svg. The
           square brand mark, never a wordmark: the plate is 40px and
           google-workspace.svg is 7.8:1, which renders as a hairline
           — the same trap documented in IzIntegrationGrid.
   `glyph` stands in where there is no brand to show, because
           "anything that speaks SAML" is a protocol, not a product.

   `body` is the row's claim; `notes` are the caveats that make it
   honest. They render in ONE column beside the label, never one
   below and one to the right of it. */
export const SUITES: ReadonlyArray<{
  id: string;
  name: string;
  kind: string;
  logo: string | null;
  glyph?: string;
  body: string;
  notes: readonly string[];
}> = [
  {
    id: "m365",
    name: "Microsoft 365",
    kind: "Suite",
    logo: "microsoft-365",
    body: "Federate a domain and every product in the tenant inherits the condition, because they all inherit the sign-in. Outlook, Teams, SharePoint and the rest need no individual integration and none of them quietly stays outside it.",
    notes: [
      "Federation is configured for a domain, not for a handful of people. That is Microsoft's rule, and it is why an evaluation starts on a secondary domain rather than the one payroll reads mail on.",
      "Conditional access through Microsoft's own stack is gated behind higher licence tiers. Evaluating it at the identity provider instead does not depend on the tier.",
    ],
  },
  {
    id: "workspace",
    name: "Google Workspace",
    kind: "Suite",
    logo: "google",
    body: "The same arrangement over SAML: the console becomes the identity provider for the domain, and sign-in is settled there before mail opens. Access can be refused for a person, a device, or a device in the wrong state.",
    notes: [
      "Google Workspace does not offer SCIM provisioning, so people are onboarded in bulk rather than synchronised continuously. Worth knowing before a large rollout, because it decides who maintains the list.",
      "Suspending somebody in the console refuses every new sign-in immediately. A browser session already open runs until it expires.",
    ],
  },
  {
    id: "saml",
    name: "Anything else that speaks SAML",
    kind: "Protocol",
    logo: null,
    glyph: "SAML",
    body: "The mechanism has nothing suite-specific in it. Any application that accepts a SAML assertion can sit behind the same decision, alongside private applications reached over the gateway.",
    notes: [
      "Support is a protocol question rather than a catalogue question: if it speaks SAML, it can be put behind this.",
    ],
  },
];

/* ── device posture vocabulary ───────────────────────────────── */
export const POSTURE_GROUPS: ReadonlyArray<{
  group: string;
  attrs: readonly string[];
}> = [
  { group: "Session and identity", attrs: ["BrowserID", "TenantId"] },
  {
    group: "Malware protection",
    attrs: [
      "Antivirus",
      "AntiVirusStatus",
      "AntiVirusLastUpdate",
      "SEPLastAVUpdate",
      "AntiSpyWare",
      "AntiSpywareStatus",
    ],
  },
  { group: "Operating system", attrs: ["OS", "OSName", "OSVersion", "ServicePack", "Hotfix"] },
  { group: "Running processes", attrs: ["ProcessRunning", "ProcessNotRunning"] },
  { group: "Disk encryption", attrs: ["BitLocker"] },
  { group: "Domain and management", attrs: ["InDomain", "DomainName", "mdm"] },
  { group: "Network protection", attrs: ["Firewall", "FirewallStatus"] },
  { group: "Files and registry", attrs: ["FileExists", "FileNotExists", "RegistryKeyExists"] },
];

/* ── binding options ─────────────────────────────────────────── */
export const BINDING: ReadonlyArray<string> = [
  "Allow the first device, hold the rest for approval",
  "Hold every new device for approval",
  "Allow the first device from desktop and mobile, hold the rest",
  "Approve new devices automatically after a set number of days",
  "Approve nothing automatically",
];

/* ── use cases, with the fact that makes each one real ───────── */
export const USE_CASES: ReadonlyArray<{
  t: string;
  b: string;
  fact: string;
}> = [
  {
    t: "Shift workers on shared machines",
    b: "A floor of desktops used by different people across a morning and an evening shift. The machine is approved once; each person is bound to it separately, so the desk is shared and the sessions are not.",
    fact: "One machine, many approved people, one session at a time",
  },
  {
    t: "Contractors on hardware you will never own",
    b: "Partner engineers and contract staff who need mail and chat on their own machines. Domain membership is impossible, so it is traded for binding and posture rather than waived, and the access ends when the engagement does.",
    fact: "Weaker than a managed laptop, far stronger than a credential",
  },
  {
    t: "Personal devices doing real work",
    b: "A phone or a laptop somebody owns, carrying the work container. Access is permitted while the device meets the bar and refused the moment it stops, without the organisation taking ownership of the hardware.",
    fact: "Re-read when the connection is established",
  },
  {
    t: "Somebody leaves on a Friday",
    b: "Suspend the person and every new sign-in is refused at once, on every device they hold. Revoke the device and the same is true of the machine. Neither needs the hardware back.",
    fact: "New sign-ins refused immediately; open sessions run to expiry",
  },
];

/* ── what changes ────────────────────────────────────────────── */
export const OUTCOMES: ReadonlyArray<{ t: string; b: string }> = [
  {
    t: "An unmanaged machine stops being a way in",
    b: "The common intrusion is a valid credential on hardware nobody has approved. That path closes, and it closes for every application behind the same sign-in rather than one at a time.",
  },
  {
    t: "The estate becomes something you can list",
    b: "Every device that has ever attempted a sign-in is in one console with its details attached, which is usually the first accurate device inventory an organisation has had.",
  },
  {
    t: "Policy survives a change of platform",
    b: "Enrolment is a condition, not an integration. Replacing the management platform later does not mean rewriting access policy around whatever the new one calls things.",
  },
  {
    t: "The decision is defensible",
    b: "Each evaluation names the condition that decided it. A year later that is the difference between showing an auditor a record and describing an intention.",
  },
];

/* ── rollout ─────────────────────────────────────────────────── */
export const ROLLOUT: ReadonlyArray<{ t: string; b: string }> = [
  {
    t: "Stand up the gateway",
    b: "One virtual machine inside the network, on its own rather than sharing a host with existing web services. It needs to reach the directory, and that is the whole footprint.",
  },
  {
    t: "Bring the people in",
    b: "Users and groups come from the directory already in use. Where the directory supports continuous provisioning it synchronises; where it does not, people are onboarded in bulk and the list is maintained deliberately.",
  },
  {
    t: "Start on a population you can afford to break",
    b: "A pilot group, or a secondary domain where federation is domain-wide. A handful of accounts means the blast radius is a handful of accounts.",
  },
  {
    t: "Watch it answer real people",
    b: "Sign in from an approved machine, then an unapproved one, then one a version behind. Every attempt writes a record naming the condition that decided it, and that record is the artefact worth keeping.",
  },
];

/* ── the spec sheet, for the reader comparing three products ─── */
export const SPECS: ReadonlyArray<{ k: string; v: string }> = [
  { k: "Decision point", v: "At the identity provider, before the application opens" },
  { k: "Decision type", v: "Binary. No scoring, no weighting" },
  { k: "Device established by", v: "Binding, management enrolment, or agent posture" },
  { k: "Applications", v: "Any SAML application, plus private apps over the gateway" },
  { k: "Posture checks", v: "25 check types expressed as 144 named rules" },
  { k: "Without an agent", v: "Serial number, address range and location, at the gateway" },
  { k: "Device approval", v: "Administrator-held, per person, revocable in one place" },
  { k: "Second factor", v: "One condition among the set, scoped org-wide, per group or per user" },
  { k: "On revocation", v: "New sign-ins refused immediately; open sessions run to expiry" },
  { k: "Record", v: "One event per evaluation, naming the deciding condition, SIEM-exportable" },
  { k: "Deployment", v: "Gateway on a virtual machine inside the network" },
];

/* ── FAQ. Several of these are questions real evaluators asked, in
   roughly the words they asked them. ─────────────────────────── */
export const FAQ: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "Does this replace our device-management platform?",
    a: "No, and it is not trying to. The management platform enrols devices and holds the compliance policies. Conditional access consumes that state and decides on top of it. If you have no management platform, binding and posture cover the same ground by different means.",
  },
  {
    q: "We share desktops across shifts. Does that work?",
    a: "Yes, and it is a common reason people arrive here. The machine is approved once, and each person who uses it is bound to it separately. One person holds a session at a time, so the desk is shared and the sessions stay apart.",
  },
  {
    q: "Will people have to authenticate twice?",
    a: "On machines where the agent carries the condition, the agent authenticates and so does the browser. That is deliberate on shared hardware, where a single sign-in would let whoever sits down next inherit the session. On personal and single-user machines it can be reduced to one.",
  },
  {
    q: "Does the agent slow the machine down?",
    a: "It is small, under ten megabytes, and it is reading state rather than inspecting traffic. It is not an endpoint protection product and does not behave like one.",
  },
  {
    q: "Somebody leaves. What actually happens?",
    a: "Suspend them in the console and every new sign-in is refused at once, across every device they hold. A browser session already open runs until it expires, which is a property of federated sign-in rather than a setting. Where the session has to end immediately, revoke the device as well.",
  },
  {
    q: "Can we block phones by default and allow them on request?",
    a: "Yes. New devices can be held pending approval as a rule, so a laptop can be approved and a phone left waiting until somebody asks for it. It is the same approval queue either way.",
  },
  {
    q: "Which password policy applies if our suite has its own?",
    a: "Whichever one the sign-in passes through. Once the domain is federated, the policy configured here is the one evaluated, so the two should be set to agree rather than left to differ quietly.",
  },
  {
    q: "What about devices with nothing installed at all?",
    a: "A known serial number, a trusted address range and a permitted location are all still enforceable at the gateway. Fewer checks are available this way than with the agent, which is the honest trade-off for installing nothing. Device posture specifically needs the agent.",
  },
  {
    q: "What exactly counts as compliant?",
    a: "Whatever you define, from 25 check types expressed as 144 named rules: protection present and current, firewall state, disk encryption, operating system and patch level, domain membership, management enrolment, required and forbidden processes, and file and registry presence. A rule is a check, a threshold, and the group it applies to.",
  },
  {
    q: "What does an auditor get?",
    a: "One event per evaluation, against the connection, naming the condition that decided it rather than a bare allow or deny, exportable to a SIEM.",
  },
];

/* ── the signature interactive: same app, two install sources ──
   SCOPED TO THE ENROLMENT PATH. This demonstrates one property of one
   path: where a management catalogue issues the app, the copy it
   issues carries a key the public store copy does not. It is not a
   claim about the product in general, and the section that renders it
   says so. An audit of deployment transcripts found the universal
   version of this claim contradicted by a deployment with no
   management platform in it at all. */
export type TraceRow = {
  step: string;
  k: string;
  v: string;
  state: "ok" | "bad" | "idle" | "note";
};

export const TRACE_MANAGED: ReadonlyArray<TraceRow> = [
  { step: "01/04", k: "App source", v: "Issued by the management catalogue", state: "ok" },
  { step: "02/04", k: "Enrolment key", v: "Present and matched", state: "ok" },
  { step: "03/04", k: "Management", v: "Active on the device", state: "ok" },
  { step: "04/04", k: "Assertion", v: "Issued", state: "ok" },
];

export const TRACE_SIDELOADED: ReadonlyArray<TraceRow> = [
  { step: "01/04", k: "App source", v: "Installed from a public store", state: "bad" },
  { step: "02/04", k: "Enrolment key", v: "Absent", state: "note" },
  { step: "03/04", k: "Management", v: "Not evaluated", state: "idle" },
  { step: "04/04", k: "Assertion", v: "Not issued", state: "idle" },
];
