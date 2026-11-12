"use client";
import type { SolutionBodies, RelatedLink } from "./solutions-types";
import {
  ArrowsLeftRight,
  Broadcast,
  Browsers,
  Certificate,
  Cloud,
  Cpu,
  Eye,
  EyeSlash,
  FileText,
  Fingerprint,
  Gauge,
  GitBranch,
  Globe,
  HardDrives,
  Key,
  Lock,
  Package,
  Plugs,
  Prohibit,
  Robot,
  ShieldCheck,
  ShieldWarning,
  SlidersHorizontal,
  Terminal,
  Timer,
  UsersThree,
} from "@phosphor-icons/react";

import { IzSpecTable } from "@/components/home2/IzSpecTable";
import { IzLogoGrid } from "@/components/izpages/pro/IzLogoGrid";
import { UcSession } from "@/components/usecases/UcSession";

import { IzGhFunnel } from "./github/IzGhFunnel";
import { IzGhSurface, type GhPort } from "./github/IzGhSurface";
import { IzGhMascot } from "./github/IzGhMascot";
import { IzGhScope } from "./github/IzGhScope";
import { IzGhPaths } from "./github/IzGhPaths";
import { IzGhTable } from "./github/IzGhTable";
import { IzGhThreats } from "./github/IzGhThreats";

/* ============================================================
   BUILD LANE E — the GitHub pair.

     /solutions/secure-access-for-github                the overview
     /solutions/secure-access-for-github/architecture   the brief

   TWO PAGES, ONE SUBJECT, TWO READERS. The overview is for whoever
   is deciding; the brief is for whoever has to approve the design.
   The overview's hero sends the second reader straight to the brief
   and the brief sends them back, so neither page has to be both.

   WHAT IS DELIBERATELY NOT HERE.

     · The source drafts carried an analyst pull-quote attributed to
       a GigaOm ZTNA Radar. Nothing in this repository cites GigaOm,
       so there is nothing to check it against, and a misattributed
       analyst quote is the one kind of proof that costs more than it
       earns. Dropped rather than reworded. Add it back with the
       report in hand.
     · No customer counts, device counts or per-user prices
       (feedback_no_vanity_numbers). The only numbers here are
       platform capability facts and GitHub's own port numbers.
     · Nothing asserts a GHES release in which a given behaviour
       changed beyond the published fix for CVE-2024-4985, and
       nothing claims a patch window we have not measured.

   TWO OUTSIDE FACTS ARE CITED BY NAME, because the brief is weaker
   without them and both are public record:

     · CVE-2024-4985 (May 2024) — unauthenticated SAML assertion
       forgery against GitHub Enterprise Server with encrypted
       assertions enabled, scored 10.0, fixed in 3.13.0 and in the
       patch releases of the supported 3.9 to 3.12 lines.
     · April 2022 — OAuth user tokens issued to the Heroku and
       Travis CI integrations were stolen and used to download
       private repositories from a number of organisations.

   ▸ TO EDIT ◂ these are DATA. Section kinds live in
   solutions-types.ts; the renderer is SolutionPage.tsx; the four
   blocks the `node` sections use live in ./github.
   ============================================================ */

/* ---------- related links ---------- */
const R = {
  devops: {
    title: "DevOps Security",
    href: "/solutions/devops-security/",
    kind: "solution",
    desc: "The whole toolchain, not just the repository: SSH, build servers, staging and ticketing.",
  },
  gitlab: {
    title: "Secure Access for GitLab",
    href: "/solutions/secure-access-for-gitlab/",
    kind: "solution",
    desc: "The same two patterns for a self-managed instance or GitLab.com.",
    /* The mark, not a drawing. A reader on a GitHub page who is also
       running GitLab recognises the tanuki in a fraction of the time
       it takes to read the card title, which is the whole job of a
       thumbnail. The tanuki is full-colour artwork, so it holds on
       both themes without a knockout, and must NEVER take `mono`. */
    thumbLogo: { src: "/logos/integrations/gitlab.svg" },
  },
  ztaa: {
    title: "Zero Trust Application Access",
    href: "/zero-trust-application-access/",
    kind: "platform",
    desc: "The portal that brokers SSH, web, RDP and database access without a network route.",
  },
  posture: {
    title: "Device Posture Check",
    href: "/zero-trust-features/device-posture-check/",
    kind: "platform",
    desc: "The checks a laptop has to pass before the path opens, and again while it is open.",
  },
  thirdParty: {
    title: "Third-Party Access",
    href: "/solutions/third-party-access/",
    kind: "solution",
    desc: "Contractor and partner access that ends on its own date instead of on a reminder.",
  },
  trustEngine: {
    title: "Trust Engine",
    href: "/platform/trust-engine/",
    kind: "platform",
    desc: "Where user, device, time and location become one decision, re-taken per request.",
  },
  privileged: {
    title: "Privileged Access",
    href: "/solutions/privileged-access/",
    kind: "solution",
    desc: "The admin shell and the management console, on a policy of their own.",
  },
  contextual: {
    title: "Contextual Access",
    href: "/platform/contextual-access/",
    kind: "platform",
    desc: "Time windows, geography and network as conditions attached to a grant.",
  },
  brief: {
    title: "GitHub: the architecture brief",
    href: "/solutions/secure-access-for-github/architecture/",
    kind: "resource",
    desc: "Exposure inventory, eight threat scenarios with residual risk, both deployment patterns and the verification tests.",
    /* THE SAME MARK AS THE CARD BELOW, ON A DIFFERENT GROUND. These
       two cards point at each other from opposite pages, so the mark
       alone would make them one picture used twice. The brief sits on
       the blueprint field — dashed construction lines and a pair of
       axes through the mark — which says "the drawing of this" before
       the title is read. `mono`: GitHub ships one near-black path,
       which needs knocking through on the dark theme. */
    thumbLogo: { src: "/logos/integrations/github.svg", mono: true, motif: "blueprint" },
  },
  overview: {
    title: "Zero Trust Access for GitHub",
    href: "/solutions/secure-access-for-github/",
    kind: "solution",
    desc: "The shorter version: what goes wrong, what changes, and how the two deployments differ.",
    /* The halo, against the brief card's blueprint: the lit one is the
       page you land on, the ruled one is the page you are sent to. */
    thumbLogo: { src: "/logos/integrations/github.svg", mono: true, motif: "halo" },
  },
} satisfies Record<string, RelatedLink>;

/* ---------- the GHES port set, shared by both pages ----------
   One list, drawn twice: open on the brief's exposure inventory, gated
   on the overview's port split and on Pattern A. Keeping it in one
   place is what guarantees the two drawings are the SAME drawing with
   one thing changed, which is the only reason the comparison works.

   `owner` is the policy that publishes the port. 9418 deliberately has
   none: it is published to nobody, and a port in no enclosure is the
   honest picture of that. */
const GH_PORTS: GhPort[] = [
  { port: "443", name: "web, git over HTTPS, API", owner: "dev" },
  { port: "22", name: "git over SSH", owner: "dev" },
  { port: "122", name: "administrative shell", owner: "adm" },
  { port: "8443", name: "management console", owner: "adm" },
  { port: "9418", name: "unauthenticated git", off: true },
];

/* The ledger that sits under the drawing. Same five ports, but these
   values are sentences about WHO gets each one, which is the half a
   socket diagram cannot carry. */
const PORT_ROWS = [
  {
    key: "443 · web, git over HTTPS, API",
    icon: Browsers,
    value: "Developers and contractors, on a posture pass with a second factor.",
  },
  { key: "22 · git over SSH", icon: GitBranch, value: "The same audience and the same policy as 443." },
  {
    key: "122 · administrative shell",
    icon: Terminal,
    value: "GHES administrators only. Managed device, fresh second factor.",
  },
  {
    key: "8443 · management console",
    icon: SlidersHorizontal,
    value: "Holds the authentication settings. Administrators only, as 122.",
  },
  {
    key: "9418 · unauthenticated git",
    icon: Prohibit,
    value: "Published to nobody. Turn on private mode as well.",
  },
];

/* Pattern A's ledger. Same five ports as PORT_ROWS, but named as the
   APPLICATIONS an implementer creates in the console rather than as
   the audiences the overview describes — which is the difference
   between the two pages and the reason both ledgers exist. */
const PATTERN_A_ROWS = [
  {
    key: "443 · ghes-web",
    icon: Browsers,
    value: "Web, git over HTTPS, API. Developers and contractors, posture pass, second factor.",
  },
  { key: "22 · ghes-ssh", icon: GitBranch, value: "git over SSH. The same audience and policy as 443." },
  {
    key: "122 · ghes-admin-ssh",
    icon: Terminal,
    value: "Administrative shell. Admin group, managed device, fresh second factor.",
  },
  {
    key: "8443 · ghes-console",
    icon: SlidersHorizontal,
    value: "Management console. The same administrator-only policy as 122.",
  },
  {
    key: "9418 · not published",
    icon: Prohibit,
    value: "Unauthenticated git protocol. Enable private mode as well.",
  },
];

const GH_OWNERS = [
  { id: "dev", label: "developers · posture pass, second factor" },
  { id: "adm", label: "administrators · managed device, fresh second factor" },
];

/* ---------- the destinations panel, shared by both pages ---------- */
const GH_HOSTS = [
  { host: "github.com", carries: "Web interface, git over HTTPS, git over SSH" },
  { host: "api.github.com", carries: "REST, GraphQL, the gh command line" },
  { host: "codeload.github.com", carries: "Archive downloads" },
  { host: "objects.githubusercontent.com", carries: "Large File Storage, release assets" },
  { host: "raw.githubusercontent.com", carries: "Raw file reads" },
  { host: "uploads.github.com", carries: "Release uploads" },
  { host: "ghcr.io and *.pkg.github.com", carries: "GitHub Packages and the container registry" },
];

const HOSTS_FOOT =
  "Check this list against GitHub's own meta endpoint before go-live and after any GitHub estate change. It is GitHub's to alter, not ours, and a destination missing from your gateway is a developer whose clone hangs.";

export const BODIES_E: SolutionBodies = {
  /* ═══════════════════ THE OVERVIEW ═══════════════════ */
  "/solutions/secure-access-for-github": {
    hero: {
      eyebrow: "GITHUB",
      h1: "GitHub checks the credential. Nothing checks the path.",
      highlight: "Nothing checks the path.",
      sub: "A personal access token works from any network until somebody revokes it. A self-hosted appliance answers the internet on three ports. A contractor clones to a laptop you have never seen. InstaSafe puts a path check and a device check in front of GitHub's own sign-in, for both GitHub Enterprise Server and GitHub Enterprise Cloud.",
      secondary: {
        label: "Read the architecture brief",
        href: "/solutions/secure-access-for-github/architecture/",
      },
      /* The mark as a hovering medallion in the right column. `side`,
         not `wide`: a wide node becomes the hero's backdrop and the
         copy sits on top of it, which is right for a scene and wrong
         for an object. The ornament opts out of the full-screen
         pedestal hero in github.css — see `:has(.izghm)` there. */
      art: { node: IzGhMascot, layout: "side" },
    },
    sections: [
      {
        kind: "answer",
        variant: "proof",
        eyebrow: "the gap",
        heading: "A valid token is a valid token,",
        headingEmphasis: "from anywhere.",
        answer:
          "GitHub's own controls are good ones. Single sign-on, two-factor authentication, fine-grained tokens, secret scanning and, on Enterprise Cloud, an IP allow list. What none of them answer on their own is where a credential is being presented from, which machine is presenting it, and whether that network path should exist at all. Tokens, SSH keys and session cookies are bearer secrets: whoever holds one is treated as whoever earned it.",
        points: [
          {
            title: "The host goes dark",
            body: "On Enterprise Server the appliance keeps no public listener. Our gateway sits beside it and does not answer a client that has not authenticated, so a scan of your ranges finds nothing to attack.",
          },
          {
            title: "The credential gets a path",
            body: "On Enterprise Cloud the only address in GitHub's IP allow list is your gateway's, and only an authenticated, posture-checked agent reaches the gateway. A leaked token used from somewhere else is refused by GitHub itself.",
          },
          {
            title: "The session gets a record",
            body: "Every grant is logged with the user, the device, the posture result and how long it lasted, and exported to the monitoring platform your analysts already watch.",
          },
        ],
        long: [
          "None of this replaces what GitHub does. It sits in front of it. After the change there are two independent checks on every clone: ours on the path, GitHub's on the account. Either one can refuse.",
          "That is also the honest limit. We can take a box you own off the internet. We cannot take github.com off the internet, so on Enterprise Cloud the refusal is GitHub's and our job is to control who gets to use the one address it trusts.",
        ],
        /* `dark-pipeline`, NOT `phish-dead-end`. The plate here was
           "a hooded figure with a stolen key card, second factor
           missing, door stays shut" — an MFA picture, filed on the
           shelf under multi-factor authentication. This section's
           claim is about ORIGIN, not about a missing factor, so a
           reader who studied the plate was being taught the wrong
           mechanism. `dark-pipeline` is "a pipeline from GIT through
           CI, STAGE and PROD, sealed from the outside; the external
           scan finds nothing", which is this section's second point
           exactly. */
        slot: { kind: "plate", slug: "dark-pipeline" },
      },

      {
        kind: "versus",
        id: "exposure",
        heading: "Four ways a GitHub organisation",
        emphasis: "actually gets exposed.",
        sub: "Each of these is something GitHub's own settings cannot see, because each of them happens somewhere GitHub is not looking.",
        label: "exposure _ github",
        usLabel: "With InstaSafe in front",
        legacyLabel: "GitHub's own controls alone",
        rows: [
          {
            key: "A token outlives its purpose",
            diff: true,
            legacyValue:
              "A personal access token made for one migration script is still valid two years later, sitting in a continuous-integration variable or an old laptop backup. It works from any address.",
            value:
              "Tokens, SSH keys and passwords are accepted only from your InstaSafe path. On Server there is no route to the appliance without the agent; on Cloud the allow list holds your gateway and nothing else.",
          },
          {
            key: "The appliance answers the internet",
            diff: true,
            legacyValue:
              "Enterprise Server on a public address: the web interface on 443, git on 22, and often the management console on 8443. When a GitHub advisory lands, every scanner on the internet already knows where you are.",
            value:
              "No public listener on the appliance. The gateway beside it stays silent to any device that has not authenticated first, so the set of machines that can even attempt an exploit is your enrolled fleet.",
          },
          {
            key: "Laptops you do not manage",
            legacyValue:
              "Contractors and partner teams clone private repositories onto personal machines with no disk encryption and an endpoint agent that expired last year. GitHub has no device signal of its own.",
            value:
              "Disk encryption, patch level, endpoint protection, screen lock and agent integrity are checked before the path opens, and again while the session runs. Access ends if the device drifts.",
          },
          {
            key: "Offboarding that misses a key",
            diff: true,
            legacyValue:
              "You remove the leaver from the directory. Their SSH key and a classic token are still on the GitHub account, and both still work.",
            value:
              "Disabling the user in your directory closes the path. Whatever they left behind on the GitHub side has nowhere to present itself from.",
          },
        ],
      },

      {
        kind: "node",
        id: "deployments",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">two deployment models</span>
              <h2 className="izso-h2">
                Server gets hidden. Cloud gets <em>fenced.</em>
              </h2>
              <p className="izso-sub">
                Get this one distinction right and the rest of the design follows. The two patterns
                end at different places, and the refusal comes from a different party in each.
              </p>
            </div>
            <IzGhPaths
              tracks={[
                {
                  heading: "GitHub Enterprise Server",
                  tag: "hidden",
                  stations: [
                    {
                      where: "laptop",
                      title: "InstaSafe agent",
                      detail:
                        "Signs the developer in against your directory, asks for a second factor, reports the device's posture.",
                    },
                    {
                      where: "your network",
                      title: "Two InstaSafe gateways",
                      detail:
                        "Silent until one authorisation packet arrives from an enrolled client. Run two, so a gateway can fail mid-push.",
                    },
                    {
                      where: "your network",
                      title: "The GHES appliance",
                      detail: "A private address and nothing else. No public listener on any port.",
                      hold: true,
                    },
                  ],
                  note: "Your git traffic goes from the laptop to your own gateway and never through our cloud. Our controller handles sign-in and policy only.",
                },
                {
                  heading: "GitHub Enterprise Cloud",
                  tag: "fenced",
                  stations: [
                    {
                      where: "laptop",
                      title: "InstaSafe agent",
                      detail:
                        "The same sign-in, the same second factor, the same posture check before anything leaves the machine.",
                    },
                    {
                      where: "your cloud",
                      title: "InstaSafe gateway",
                      detail:
                        "Sits in a subnet of yours with a static public address. Every GitHub destination you publish leaves from it.",
                    },
                    {
                      where: "github.com",
                      title: "Your enterprise",
                      detail:
                        "InstaSafe is the SAML identity provider. GitHub's IP allow list holds your gateway's address.",
                      hold: true,
                    },
                  ],
                  note: "GitHub does the refusing here, and its allow list covers the web interface, the API and command-line git alike, for passwords, personal access tokens and SSH keys. InstaSafe federates behind itself to Active Directory, Entra ID, Okta or Google Workspace, so your directory stays the source of truth.",
                },
              ]}
            />
          </>
        ),
      },

      {
        kind: "keyed",
        layout: "rail",
        id: "on-the-wire",
        heading: "What happens when a developer",
        emphasis: "runs git push.",
        sub: "Five steps, four of which the developer never sees. Nothing in a remote URL changes, and there is no proxy line to add to an SSH config.",
        rows: [
          {
            k: "SIGN IN ONCE",
            Icon: Key,
            text: "The developer signs in to the agent. InstaSafe sends them to your directory and asks for a second factor: a push approval, a one-time code or a hardware security key.",
          },
          {
            k: "THE DECISION",
            Icon: ShieldCheck,
            text: "The controller weighs group membership, device posture, time window and location. If a check fails, the agent names the check that failed and what to do about it instead of timing out in silence.",
          },
          {
            k: "ONE PACKET",
            Icon: Lock,
            text: "The agent sends a single authorisation packet to the gateway. Until that packet arrives, the gateway has not answered this client at all.",
          },
          {
            k: "THE PUSH",
            Icon: GitBranch,
            text: "git over SSH or HTTPS runs through the tunnel. On Server the gateway hands it to the appliance; on Cloud it leaves the gateway from the allow-listed address. Same remote URL, same commands.",
          },
          {
            k: "TWO LOCKS",
            Icon: FileText,
            text: "GitHub authenticates the key or the token exactly as it always did. InstaSafe held the path, GitHub holds the account, and the session is logged with user, device and duration.",
          },
        ],
      },

      /* THE PARTITION, DRAWN. This was a flat five-row ledger, which is
         the one shape that hides a partition: the claim is that five
         ports fall into two policies and a third bucket that is
         published to nobody, and five identical rows draw that as one
         group. The surface drawing carries the grouping; the ledger
         stays underneath it because each row's value is a sentence
         about who gets the port, which a drawing cannot hold. */
      {
        kind: "node",
        id: "ports",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">two planes, one appliance</span>
              <h2 className="izso-h2">
                Developer ports and admin ports <em>should never share a policy.</em>
              </h2>
              <p className="izso-sub">
                Enterprise Server has both. Publish each one as its own application, so reaching
                the web interface says nothing about reaching the administrative shell.
              </p>
            </div>
            <IzGhSurface
              subject="Enterprise Server appliance"
              ports={GH_PORTS}
              owners={GH_OWNERS}
              state="behind"
              outside="Reaches the gateway, and only the gateway. No port on the appliance answers it."
            />
            <IzSpecTable
              variant="ledger"
              label="port split _ ghes"
              rows={PORT_ROWS}
              footNote="Five applications, two policies. The split is the point: an admin plane behind the same grant as a clone is an admin plane one phished developer away from an attacker."
            />
          </>
        ),
      },

      /* RAIL, NOT GRID. IzKeyedList reserves `grid` for a SET and
         `rail` for an ORDER, and this content is explicitly an order:
         the heading says "in the order", the sub says the allow list
         "goes on last". It shipped as a grid, which drew five stages
         as five simultaneous controls — the exact confusion the
         section exists to prevent. */
      {
        kind: "keyed",
        layout: "rail",
        id: "cloud-setup",
        heading: "Enterprise Cloud, in the order that",
        emphasis: "does not lock you out.",
        sub: "The allow list applies to every role including enterprise owners, which is why it goes on last, after single sign-on works and the runners have moved.",
        rows: [
          {
            k: "A FIXED EXIT",
            Icon: ArrowsLeftRight,
            text: "Run the gateway in a cloud subnet with a static public address, and publish the GitHub destinations you actually use so agent traffic for them leaves from it.",
          },
          {
            k: "SINGLE SIGN-ON",
            Icon: Key,
            text: "Configure SAML at the enterprise level so every organisation inherits it. Pilot it with one group before you require it of everybody.",
          },
          {
            k: "THE RUNNERS",
            Icon: Plugs,
            text: "Standard GitHub-hosted runners use changing addresses and fail the moment the list goes on. Move private-repository workflows to self-hosted runners that leave through the gateway, or to GitHub's larger runners with static addresses.",
          },
          {
            k: "THE ALLOW LIST",
            Icon: Prohibit,
            text: "Add the gateway's address and a break-glass range you have already tested. Use GitHub's own check-IP tool first, and decide deliberately whether installed GitHub Apps may add their own addresses: it is convenient, and it widens the fence.",
          },
          {
            k: "PROVE IT",
            Icon: EyeSlash,
            text: "From home, agent off, with a valid token: a clone should be refused with an allow-list error. Agent on: the same clone should work. If the first one succeeds, the list is not enforcing yet.",
          },
        ],
      },

      {
        kind: "node",
        id: "compare",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">approaches compared</span>
              <h2 className="izso-h2">
                How the common designs treat <em>a git server.</em>
              </h2>
              <p className="izso-sub">
                Every one of these is a fair choice for somebody. These are the differences that
                show up specifically for git, where SSH and a remote URL are involved.
              </p>
            </div>
            <IzGhTable
              label="How the common designs treat a git server"
              heads={["Design", "Answers before login?", "git over SSH", "Developer-side change"]}
              rows={[
                {
                  head: "Network VPN",
                  cells: [
                    "No public host, but a connected user lands on the whole subnet",
                    "Native",
                    "A VPN profile",
                  ],
                },
                {
                  head: "Tunnel with an identity-aware proxy",
                  cells: [
                    { text: "Yes. A public hostname serves the login page.", mark: "no" },
                    "A second hostname plus a proxy command, or a terminal in the browser",
                    "SSH config edits",
                  ],
                },
                {
                  head: "Per-protocol proxy with a local client proxy",
                  cells: [
                    "Depends on the access tier",
                    "A separate SSH service, a wildcard domain and a rewritten SSH config",
                    "A per-URL proxy setting in git",
                  ],
                },
                {
                  head: "Overlay mesh",
                  cells: ["No", "Native, over overlay addresses", "Usually a new hostname"],
                },
                {
                  head: "InstaSafe gateway with single-packet authorisation",
                  cells: [
                    { text: "No. An unknown client gets no reply at all.", mark: "yes" },
                    "Native, through the agent",
                    "The agent, and nothing else",
                  ],
                },
              ]}
              note="Compiled from each vendor's own published setup guide for a self-hosted git server. The column that matters for a migration is the last one: a design that needs an SSH config edit needs it on every machine, every time somebody joins."
            />
          </>
        ),
      },

      {
        kind: "ledger",
        variant: "checklist",
        id: "github-rules",
        heading: "GitHub's own rules,",
        emphasis: "worth reading before your pilot.",
        sub: "None of this is ours to change, and all of it is easy to plan around if you know it in week one rather than week three.",
        label: "plan for _ github",
        rows: [
          {
            key: "Your plan",
            icon: Certificate,
            group: "Entitlement",
            value:
              "IP allow lists and organisation-level SAML are Enterprise Cloud features. On Free or Team we can still check devices and log access, but GitHub will not refuse other networks.",
          },
          {
            key: "Enterprise Managed Users",
            icon: UsersThree,
            group: "Entitlement",
            value:
              "Identity provider support is narrower than on standard Enterprise Cloud. Confirm InstaSafe's role in that mode with us before you design around it.",
          },
          {
            key: "Codespaces",
            icon: Cloud,
            group: "What stops working",
            value:
              "Not available to an organisation with an IP allow list. Tell the teams who use it early, and offer a development machine behind InstaSafe instead.",
          },
          {
            key: "GitHub Apps and OAuth apps",
            icon: Plugs,
            group: "What stops working",
            value:
              "Blocked unless their addresses are allowed. Inventory what is installed and allow only the ones you intend to keep.",
          },
          {
            key: "Hosted runners",
            icon: Robot,
            group: "What stops working",
            value:
              "Standard GitHub-hosted runners use changing addresses and will fail. Self-hosted runners behind the gateway, or larger runners with static addresses.",
          },
          {
            key: "Enterprise owners",
            icon: Key,
            group: "Before you enable it",
            value:
              "The allow list applies to every role, owners included. Have a tested break-glass entry in the list before you turn it on.",
          },
          {
            key: "Inbound integrations to Server",
            icon: ArrowsLeftRight,
            group: "Before you enable it",
            value:
              "A hosted service on the internet cannot reach a hidden appliance. GitHub Connect calls outward and keeps working; anything that calls inward needs a design of its own. List them before you close public access.",
          },
        ],
        footNote:
          "tick what your estate actually uses, and take the list into the pilot review",
      },

      /* ---------- the clock ----------
         The FAQ below already answers "can contractor access end on
         its own". A console with a window actually closing in front of
         the reader answers it in less time than the sentence takes to
         read, which is the argument for spending a section on it. The
         component is the kit's own third-party console (UcSession) with
         GitHub's applications in it rather than a vendor's systems. */
      {
        kind: "node",
        id: "time-boxed",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">a grant with an end</span>
              <h2 className="izso-h2">
                Contractor access to the repository <em>closes itself.</em>
              </h2>
              <p className="izso-sub">
                The engagement has a date, so the policy has a date. Nobody has to remember to
                revoke anything, and a session that is open when the window shuts does not survive
                it.
              </p>
            </div>
            <div className="izgh-clock">
              <dl className="izgh-clock-copy">
                <div>
                  <dt>scope, not network</dt>
                  <dd>
                    The contractor is published the two developer applications and nothing else. The
                    administrative shell and the management console are not in their policy, so they
                    are not on their screen and not reachable from their machine.
                  </dd>
                </div>
                <div>
                  <dt>the window is the control</dt>
                  <dd>
                    Weekday hours and an engagement end date. Outside the window the path is not
                    merely unauthorised, it does not answer — and a clone running when the window
                    closes stops with it.
                  </dd>
                </div>
                <div>
                  <dt>what GitHub still does</dt>
                  <dd>
                    Everything it did before. Repository permissions, branch protection and required
                    reviews are GitHub&apos;s to enforce; this decides only whether the path to them
                    exists today.
                  </dd>
                </div>
              </dl>
              <UcSession
                title="InstaSafe · contractor grant"
                size="big"
                rows={[
                  { k: "scope", v: "ghes-web, ghes-ssh" },
                  { k: "repos", v: "by team membership" },
                  { k: "hours", v: "Mon–Fri, 09:00–19:00" },
                  { k: "device", v: "disk + patch + agent" },
                  { k: "admin", v: "122, 8443 not published" },
                ]}
                verdict={{ label: "granted", tone: "allow" }}
                /* The console truncates a value rather than wrapping it,
                   and its row grid is ~160px at phone width, so every
                   value here is written to fit that measure. The long
                   versions were cut mid-word at 375px. */
                log={["grant · ghes-ssh · posture pass", "refused · ghes-admin-ssh"]}
                /* Ninety minutes left of a working window. It ticks, flips
                   the verdict to `expired` at zero and wraps, because a
                   panel that ends dead teaches nothing — and under
                   prefers-reduced-motion it never starts and simply states
                   the window's length. */
                countdown={5400}
                all={[
                  { id: "ghes-web", name: "GHES web and API", entitled: true },
                  { id: "ghes-ssh", name: "git over SSH", entitled: true },
                  { id: "ghes-admin-ssh", name: "administrative shell", entitled: false },
                  { id: "ghes-console", name: "management console", entitled: false },
                ]}
                selectedId="ghes-ssh"
              />
            </div>
          </>
        ),
      },

      /* ---------- the estate ----------
         `bare`: IzLogoGrid renders its own section and wrap, so the
         renderer stands back. Logos rather than another prose block
         because every name here is a product the reader either runs or
         does not, and a mark answers that faster than a list does. On
         dark the component puts each mark on a white chip, so the
         single-ink ones (Splunk, Jenkins, Kubernetes) hold up too. */
      {
        kind: "node",
        id: "estate",
        bare: true,
        node: (
          <IzLogoGrid
            kicker="Fits what you run"
            title={["Your directory stays", "the source of truth."]}
            sub="Four things decide whether a clone happens: who the developer is, what their laptop looks like, which runner is asking and where the record lands. InstaSafe reads all four from systems you already operate rather than asking you to keep a second list of developers."
            cta={{ label: "See all integrations", href: "/solutions/" }}
            Icon={Plugs}
            copy={{
              lead: "SAML and OIDC underneath —",
              accent: "so the identity provider you already run",
              tail: "stays the one that decides.",
            }}
            logos={[
              /* identity — who the developer is */
              { file: "microsoft-entra-id", label: "Microsoft Entra ID", lg: [1, 1], sm: [1, 1] },
              { file: "active-directory", label: "Active Directory", lg: [3, 1], sm: [2, 1] },
              { file: "google-workspace", label: "Google Workspace", lg: [4, 2], sm: [1, 2], span: 2, spanSm: 2 },
              /* endpoint — what the laptop looks like */
              { file: "crowdstrike", label: "CrowdStrike", lg: [5, 1], sm: [3, 1] },
              { file: "microsoft-intune", label: "Microsoft Intune", lg: [2, 2], sm: [3, 2] },
              /* the toolchain the runners live in */
              { file: "jenkins", label: "Jenkins", lg: [1, 4], sm: [1, 4] },
              { file: "docker", label: "Docker", lg: [3, 4], sm: null },
              { file: "kubernetes", label: "Kubernetes", lg: [5, 4], sm: [2, 4] },
              { file: "terraform", label: "Terraform", lg: [2, 5], sm: null },
              /* where the record lands */
              { file: "splunk", label: "Splunk", lg: [4, 5], sm: [3, 4] },
            ]}
          />
        ),
      },

      {
        kind: "aside",
        id: "scope",
        label: "what this does not do",
        text: "InstaSafe does not read your code, so keep secret scanning and push protection switched on. It does not stop a permitted developer on a compliant device from keeping a clone, and it does not hide github.com: on Enterprise Cloud the refusal is GitHub's allow list doing its job, and our part is controlling who can use the address on it.",
        /* `.izso-aside-link` renders mono uppercase, so the label has to
           be short: the first draft said "The full residual-risk list is
           in the architecture brief" and arrived as a sentence shouted
           in capitals. */
        href: {
          label: "The residual-risk list",
          href: "/solutions/secure-access-for-github/architecture/",
        },
      },

      {
        kind: "outcomes",
        tag: "OUTCOMES",
        title: ["Same clone URL.", "Nowhere else to use it."],
        accentFrom: 1,
        sub: "What changes the week a GitHub organisation moves behind the path check.",
        artifact: "boundary-plate",
        side: "left",
        items: [
          {
            Icon: EyeSlash,
            title: "Nothing to scan",
            body: "A self-hosted appliance stops appearing on the internet, so the reconnaissance that precedes most attacks against it returns nothing.",
          },
          {
            Icon: Prohibit,
            title: "A leaked token stalls",
            body: "The same valid credential that worked from any network now works from one, and that one is a gateway you control.",
          },
          {
            Icon: GitBranch,
            title: "Nobody changed a command",
            body: "The hostname, the remote URL and the keys stay as they are, so the migration is a client install rather than a retraining exercise.",
          },
        ],
      },

      {
        kind: "faq",
        heading: "GitHub access, answered.",
        items: [
          {
            q: "Does all of our github.com traffic go through the gateway?",
            a: "Only the destinations you publish. Those are the ones that have to leave from the allow-listed address, so size that gateway for large clones, Large File Storage and package pulls rather than for a login page.",
          },
          {
            q: "What happens if a gateway fails in the middle of a push?",
            a: "Run two. Clients move to the healthy one on their own, which is why the deployment pattern asks for a pair rather than treating the second one as optional headroom.",
          },
          {
            q: "Do developers have to change their SSH config or set a git proxy?",
            a: "No. The agent carries the traffic, so remote URLs, deploy keys and the hostname all stay as they are. On Enterprise Server the hostname resolves to the appliance's private address through your own DNS, so even a clone URL baked into a script keeps working.",
          },
          {
            q: "Can we manage this as code?",
            a: "Yes. Applications, policies and users through the InstaSafe API and Terraform, reviewed in the same pull request as the rest of your infrastructure.",
          },
          {
            q: "Can contractors get access that ends on its own?",
            a: "Yes. Set weekday hours and an end date on their policy. Access stops without anybody filing a ticket, including a session that is open when the cut-off arrives.",
          },
          {
            q: "Will GitHub's audit log still show who did what?",
            a: "GitHub keeps recording the user. On Enterprise Cloud the source address it records will be your gateway's, so the user and the device are tied together in InstaSafe's log instead, joined on user and timestamp in your monitoring platform.",
          },
          {
            q: "We run GitLab as well. Is any of this different?",
            a: "The two patterns are the same shape: hide a self-managed instance behind the gateway, or fence the hosted one with a fixed exit address. The settings have different names and GitLab's network controls differ by tier, which the GitLab page covers.",
          },
        ],
      },

      /* The trademark line. It has to be ON the page rather than in
         the footer, because the footer is site-wide and this notice
         is about one named third party; it rides in an IzAside
         because that component is already an editor's margin note,
         which is the exact register a notice wants. Both GitHub
         pages carry it, and so should any page that names a vendor
         this heavily. */
      {
        kind: "aside",
        id: "trademarks",
        label: "trademarks",
        text: "GitHub and the GitHub mark are trademarks of GitHub, Inc. InstaSafe is not affiliated with, endorsed by or sponsored by GitHub. The mark is used here, and drawn in the hero, to identify the product this page describes.",
      },

      {
        kind: "related",
        links: [R.brief, R.devops, R.gitlab, R.posture, R.thirdParty],
      },

      {
        kind: "cta",
        title: "Watch a valid token",
        emphasis: "go nowhere.",
        sub: "Thirty minutes on a test organisation or a test appliance. We set up single sign-on and the allow list, then you present a working token from outside the path and watch it get refused. Cloud, on-premise or both.",
      },
    ],
  },

  /* ═══════════════════ THE ARCHITECTURE BRIEF ═══════════════════ */
  "/solutions/secure-access-for-github/architecture": {
    /* The contents rail, and the denser technical rhythm with it.
       This page is fifteen sections of control architecture read by
       security architects checking one thing — the egress list, the
       rollback order, the residual risk — so the structure is what
       they want on arrival, permanently open and never collapsed.
       Labels are shortened from the headings: a rail is scanned, not
       read, and "Pattern A, in the order that keeps a rollback
       possible" is a sentence. */
    docNav: [
      { id: "authentication-answers-who", label: "Authentication is not access" },
      { id: "exposure-inventory", label: "Exposure inventory" },
      { id: "threats", label: "Threat scenarios" },
      { id: "control-architecture", label: "Control architecture" },
      { id: "access-sequence", label: "Access sequence" },
      { id: "compare", label: "What an unknown client sees" },
      { id: "pattern-a", label: "Pattern A · Enterprise Server" },
      { id: "pattern-a-order", label: "Pattern A · rollout order" },
      { id: "destinations", label: "Egress destinations" },
      { id: "pattern-b-order", label: "Pattern B · rollout order" },
      { id: "side-effects", label: "Allow-list side effects" },
      { id: "residual", label: "Residual risk" },
      { id: "operations", label: "Operations" },
      { id: "verification", label: "Verification tests" },
      { id: "trademarks", label: "Trademarks" },
    ],
    hero: {
      eyebrow: "ARCHITECTURE BRIEF",
      h1: "Secure access for GitHub, at the level your reviewers will ask about.",
      highlight: "at the level your reviewers will ask about.",
      sub: "Scope: the human, administrative and continuous-integration paths to source code. Audience: security architects and platform engineers. Applies to GitHub Enterprise Server 3.x and GitHub Enterprise Cloud. Every scenario below names its residual risk, because a control write-up without one is a sales deck.",
      primary: { label: "Request an architecture review", href: "/book-a-demo/" },
      secondary: {
        label: "The shorter version",
        href: "/solutions/secure-access-for-github/",
      },
      /* The scope statement, drawn. This hero had no artwork at all,
         which left the two GitHub pages' first folds as "orange object
         + h1" and "h1" — indistinguishable in a shared preview. An
         object above the overview, a schematic above the brief. See
         IzGhScope. */
      art: { node: IzGhScope, layout: "side" },
    },
    sections: [
      {
        kind: "answer",
        variant: "ledger",
        eyebrow: "the thesis",
        heading: "Authentication answers who.",
        headingEmphasis: "It does not answer from where.",
        answer:
          "GitHub authenticates credentials well. It does not evaluate where a credential is presented from, which device presents it, or whether the network path carrying it should exist. Personal access tokens, SSH keys, OAuth tokens and app installation tokens are bearer secrets: each is valid from any network until it expires or is revoked. InstaSafe adds a network-path control and a device control in front of GitHub's own authentication, and nothing behind it changes.",
        points: [
          {
            title: "On Enterprise Server",
            body: "Every pre-authentication listener moves behind a gateway that uses single-packet authorisation, so the appliance has no public surface and the population able to attempt an exploit shrinks from the internet to your enrolled fleet.",
          },
          {
            title: "On Enterprise Cloud",
            body: "InstaSafe is the SAML identity provider for the enterprise, and the gateway's static egress address is the only entry in GitHub's IP allow list. GitHub itself performs the refusal.",
          },
          {
            title: "What is genuinely new",
            body: "Two independent checks on every request, in series, owned by two different parties. Either can refuse, and neither depends on the other being configured correctly.",
          },
        ],
        slot: {
          kind: "grant-deny",
          grantHead: "GitHub decides",
          denyHead: "GitHub does not decide",
          grant: [
            "Is this credential valid and unexpired?",
            "Does this identity hold the role the action needs?",
            "Has single sign-on authorised this token?",
            "Is this push breaking a protected-branch rule?",
          ],
          deny: [
            "Which network is this credential arriving from?",
            "Is the device encrypted, patched and protected?",
            "Should a path from this machine exist at all?",
            "Is this the laptop that enrolled, or a copy of its token?",
          ],
        },
      },

      {
        kind: "node",
        id: "exposure-inventory",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">exposure inventory</span>
              <h2 className="izso-h2">
                The default state, with nothing <em>in front.</em>
              </h2>
              <p className="izso-sub">
                Bound means GitHub limits the credential to a device or a network by itself. Read
                the last column first: it is the same answer seven times.
              </p>
            </div>
            {/* The drawing carries the finding; the table is the
                reference under it. At 375 the table hides ~690px of
                itself behind a horizontal scroller, so a phone reader
                who never drags sideways still has to be able to leave
                this section knowing the answer — and the answer is
                that every socket is lit. */}
            <IzGhSurface
              subject="Enterprise Server appliance"
              ports={GH_PORTS}
              state="open"
              outside="A scanner reaches every one of these before anybody authenticates. Nothing binds the credential to a device or a network."
            />
            <IzGhTable
              wide
              label="Exposure inventory with no network control in front of GitHub"
              heads={[
                "Surface",
                "Port",
                "Enterprise Server, internet-facing",
                "Enterprise Cloud",
                "Credentials accepted",
                "Bound",
              ]}
              rows={[
                {
                  head: "Web interface and SAML endpoints",
                  cells: [
                    { code: "443" },
                    "Reachable before authentication",
                    "github.com, public",
                    "Password with a second factor, SAML session cookie",
                    { text: "No", mark: "no" },
                  ],
                },
                {
                  head: "git over HTTPS",
                  cells: [
                    { code: "443" },
                    "Reachable",
                    "Reachable",
                    "Personal access token, classic or fine-grained; OAuth token; app installation token",
                    { text: "No", mark: "no" },
                  ],
                },
                {
                  head: "git over SSH",
                  cells: [
                    { code: "22" },
                    "Reachable",
                    "Reachable",
                    "User SSH key, deploy key",
                    { text: "No", mark: "no" },
                  ],
                },
                {
                  head: "REST and GraphQL API",
                  cells: [
                    { code: "443" },
                    "Reachable",
                    "Reachable",
                    "Personal access token, OAuth token, app installation token, the workflow token",
                    { text: "No", mark: "no" },
                  ],
                },
                {
                  head: "Administrative shell",
                  cells: [
                    { code: "122" },
                    "Reachable unless filtered",
                    "Not applicable",
                    "Administrator SSH key",
                    { text: "No", mark: "no" },
                  ],
                },
                {
                  head: "Management console",
                  cells: [
                    { code: "8443" },
                    "Reachable unless filtered",
                    "Not applicable",
                    "Console password",
                    { text: "No", mark: "no" },
                  ],
                },
                {
                  head: "Unauthenticated git protocol",
                  cells: [
                    { code: "9418" },
                    "Anonymous read if private mode is off",
                    "Not applicable",
                    "None",
                    { text: "n/a", mark: "no" },
                  ],
                },
              ]}
              note="Enterprise Cloud can bind every one of these credential types to a network, with its IP allow list. The feature needs a stable, trusted source address, and a remote developer does not have one. Supplying that address is the whole of what the Cloud pattern below does."
            />
          </>
        ),
      },

      {
        kind: "node",
        id: "threats",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">threat scenarios</span>
              <h2 className="izso-h2">
                Eight scenarios, each with the risk <em>that is left over.</em>
              </h2>
              <p className="izso-sub">
                What is exposed, how it is exploited, what it costs, where GitHub's own control
                stops, what InstaSafe changes, and what remains afterwards.
              </p>
            </div>
            <IzGhThreats
              threats={[
                {
                  id: "T1",
                  stop: { stopAt: 3, residualTo: 5 },
                  Icon: Key,
                  title: "A leaked bearer credential used from the attacker's own network",
                  exposure:
                    "Personal access tokens, SSH keys and OAuth tokens are valid from any address.",
                  path: "The secret surfaces in a public repository, a build log, a laptop backup or a third-party breach, and the holder clones from their own infrastructure. In April 2022, OAuth user tokens issued to the Heroku and Travis CI integrations were stolen and used to download private repositories from a number of organisations.",
                  impact:
                    "Source code and the secrets embedded in it are taken, and those secrets become a pivot into cloud accounts. In the 2022 case an access key found inside downloaded repositories was used against a package registry.",
                  native:
                    "Token expiry, fine-grained tokens, single sign-on authorisation of tokens and secret scanning all limit a token's lifetime and scope. None of them limits where a valid token may be used, with the one exception of the Enterprise Cloud IP allow list.",
                  instasafe:
                    "On Server there is no route to the appliance without an authorised agent session, so the token cannot be presented at all. On Cloud the allow list holds the gateway's egress address and only authenticated, posture-checked agents reach the gateway.",
                  residual:
                    "A credential used from an authorised device, whether by an insider or by malware on an enrolled endpoint. Tokens held by allow-listed third-party applications, used from those applications' own infrastructure.",
                },
                {
                  id: "T2",
                  stop: { stopAt: 3, residualTo: 4 },
                  Icon: ShieldWarning,
                  title: "A pre-authentication exploit against an internet-facing appliance",
                  exposure:
                    "On Enterprise Server the web and SAML endpoints, SSH, and the management console where it is unfiltered, all answer before anybody authenticates.",
                  path: "A single unauthenticated request to a vulnerable endpoint. CVE-2024-4985, published in May 2024 and scored 10.0, let an unauthenticated attacker forge a SAML response and obtain site administrator on an instance with encrypted assertions enabled. It was fixed in 3.13.0 and in patch releases of the supported 3.9 to 3.12 lines.",
                  impact:
                    "Instance compromise: code read and tampered with, a foothold in whatever that code builds, and the credentials stored on the appliance.",
                  native:
                    "Patching, private mode and perimeter firewall rules. The exposure window runs from disclosure to the patch landing, and single sign-on requires the SAML endpoint to stay reachable throughout.",
                  instasafe:
                    "The appliance keeps no public listener and the gateway drops every packet until a valid authorisation packet arrives from an enrolled client. Pre-authentication endpoints become reachable only from authorised devices.",
                  residual:
                    "An authorised user, or a compromised enrolled device, can still reach a vulnerable endpoint. Patching cadence remains a requirement, not an optimisation.",
                },
                {
                  id: "T3",
                  stop: { stopAt: 2, residualTo: 5 },
                  Icon: Fingerprint,
                  title: "A stolen single-sign-on session, or phished credentials",
                  exposure:
                    "Identity provider and GitHub session cookies can be replayed from another host.",
                  path: "A phishing kit sitting in the middle of the exchange captures the live session and replays it from the attacker's infrastructure before it expires.",
                  impact: "Web and API access carrying the victim's rights.",
                  native:
                    "SAML single sign-on, two-factor authentication and session lifetime. A captured session can still be replayed from any network inside that lifetime.",
                  instasafe:
                    "On Server the replaying host has no path to the appliance. On Cloud the allow list rejects a request from an address that is not on it. InstaSafe's own second factor, push approval or a hardware security key, is tied to the enrolled device.",
                  residual: "An attacker operating on the victim's own enrolled device.",
                },
                {
                  id: "T4",
                  stop: { stopAt: 2, residualTo: 5 },
                  Icon: HardDrives,
                  title: "A clone onto an unmanaged or non-compliant endpoint",
                  exposure: "GitHub has no device signal of its own.",
                  path: "A contractor clones to a personal laptop with no disk encryption. The laptop is lost, sold or infected.",
                  impact: "Repository contents sitting at rest on a device nobody controls.",
                  native:
                    "None by default. The exception is identity-provider conditional access used with Enterprise Managed Users, which is a narrower configuration than most estates run.",
                  instasafe:
                    "Posture is evaluated before the path opens, across disk encryption, operating system patch level, endpoint protection, screen lock and agent integrity, and evaluated again during the session, so access ends when a device drifts out of policy.",
                  residual:
                    "A compliant device compromised later in its posture window. Anything already cloned stays on that disk.",
                },
                {
                  id: "T5",
                  stop: { stopAt: 1, residualTo: 5 },
                  Icon: UsersThree,
                  title: "The deprovisioning gap",
                  exposure:
                    "SSH keys and personal access tokens on a GitHub account survive the user's removal from the directory.",
                  path: "A leaver, or anybody holding a leaver's key or token, keeps working git access after the exit interview.",
                  impact: "Unauthorised access after offboarding, attributed to a former employee.",
                  native:
                    "Directory-driven deprovisioning, and revocation of single-sign-on-authorised credentials when the SAML identity is unlinked. Coverage depends on what the provisioning integration actually covers, on credentials that were never tied to single sign-on, and on outside collaborators.",
                  instasafe:
                    "Disabling the user in the directory revokes the InstaSafe session and closes the path, whatever credentials remain on the GitHub side.",
                  residual:
                    "On Enterprise Cloud, a credential stays usable from an allow-listed third-party application's own addresses. Clean up on the GitHub side as well.",
                },
                {
                  id: "T6",
                  stop: { stopAt: 3, residualTo: 4 },
                  Icon: Broadcast,
                  title: "Network-wide reach handed to a contractor by a VPN",
                  exposure: "A VPN profile grants network-layer reach to whole subnets.",
                  path: "Malware on a contractor's device scans the subnet and moves from the segment holding the git server to other hosts on it.",
                  impact: "Compromise that extends well beyond source code.",
                  native: "Outside GitHub's scope entirely.",
                  instasafe:
                    "Access is scoped to the application rather than the network: the appliance's 443 and 22, no subnet route, plus time windows and an end date attached to the policy.",
                  residual:
                    "What a user can do once inside GitHub is still governed by GitHub's own roles and branch protections.",
                },
                {
                  id: "T7",
                  stop: { stopAt: 3, residualTo: 4 },
                  Icon: Terminal,
                  title: "The administrative plane on Enterprise Server",
                  exposure: "The administrative shell on 122 and the management console on 8443.",
                  path: "A console password guessed at leisure, or a stolen administrator SSH key.",
                  impact:
                    "Appliance-level control: configuration, backups and the authentication settings themselves.",
                  native:
                    "Strong passwords and network filtering, where that filtering is usually drawn broadly because the admin plane is used rarely and urgently.",
                  instasafe:
                    "A separate application with its own policy: the admin group only, from a managed device, with a fresh second factor. Developers hold no route to 122 or 8443 at all.",
                  residual: "A compromised administrator device.",
                },
                {
                  id: "T8",
                  stop: { residualTo: 5 },
                  Icon: Robot,
                  title: "Continuous-integration runners and integrations",
                  exposure:
                    "Runner registration tokens, the per-job workflow token, and hosted services that need to reach a self-hosted instance.",
                  path: "A stolen registration token enrols a rogue runner. A compromised runner host reads whatever it checks out. Hosted runners cannot be pinned to an allow list because their addresses change.",
                  impact: "Code read, and the pipeline that builds it tampered with.",
                  native:
                    "Runner groups, ephemeral runners and federated tokens to cloud providers. None of it gives standard hosted runners a stable address.",
                  instasafe:
                    "Self-hosted runners sit in the gateway's network, or run a headless agent under a non-human identity scoped to GitHub alone. On Enterprise Cloud, GitHub's larger runners with static addresses can be allow-listed beside the gateway.",
                  residual:
                    "InstaSafe does not sandbox a job, so hardening the runner host stays with you. An inbound integration to a hidden appliance needs an explicit design.",
                },
              ]}
            />
          </>
        ),
      },

      {
        kind: "ledger",
        id: "control-architecture",
        heading: "Four components,",
        emphasis: "and which plane each one sits in.",
        sub: "The split matters for a privacy review: the controller decides and the gateway carries, and they are not in the same place.",
        label: "components _ control architecture",
        rows: [
          {
            key: "Controller · control plane",
            icon: SlidersHorizontal,
            value: "Authenticates, evaluates policy, issues access. Carries no repository traffic.",
          },
          {
            key: "Gateway · data plane",
            icon: ArrowsLeftRight,
            value: "Your network, beside the appliance or at a static cloud address. Silent without a valid packet.",
          },
          {
            key: "Agent · endpoint",
            icon: Cpu,
            value: "Signs in, reports posture, sends the packet, tunnels the flow. Headless on runners.",
          },
          {
            key: "Identity provider · identity",
            icon: Fingerprint,
            value: "Your directory, unchanged. InstaSafe is GitHub's SAML provider and federates back to it.",
          },
        ],
        footNote:
          "Git traffic goes from the laptop to your gateway to the destination. It does not transit InstaSafe infrastructure, which is the line that decides this for most code-sensitive teams.",
      },

      {
        kind: "keyed",
        layout: "rail",
        id: "access-sequence",
        heading: "The access sequence,",
        emphasis: "end to end.",
        sub: "Six steps. The client-side invariant is in step four and it is the one to check in a proof of concept: no proxy command, no git proxy setting, no rewritten remote.",
        rows: [
          {
            k: "AUTHENTICATE",
            Icon: Key,
            text: "The user authenticates to the agent against the identity provider, then passes a second factor: push approval, a one-time code or a hardware security key.",
          },
          {
            k: "EVALUATE",
            Icon: ShieldCheck,
            text: "The controller evaluates group, device posture, time window, location and source address. On failure the agent names the check that failed rather than returning a generic denial.",
          },
          {
            k: "AUTHORISE THE PATH",
            Icon: Lock,
            text: "The agent sends one authorisation packet to the gateway, which opens for that client alone. Before this point the gateway has not responded to it at all.",
          },
          {
            k: "CARRY THE FLOW",
            Icon: GitBranch,
            text: "git, API and web flows to permitted destinations run through the encrypted tunnel. Remote URLs, SSH configuration and git configuration are untouched.",
          },
          {
            k: "GITHUB DECIDES",
            Icon: UsersThree,
            text: "GitHub authenticates the key or token exactly as before. Two independent checks have now run in series, owned by two parties.",
          },
          {
            k: "RECORD",
            Icon: FileText,
            text: "The session is logged with user, device, posture result, destination, start and end, and exported to your monitoring platform.",
          },
        ],
      },

      {
        kind: "node",
        id: "compare",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">pre-authentication surface</span>
              <h2 className="izso-h2">
                What an unknown client gets back, <em>before it logs in.</em>
              </h2>
              <p className="izso-sub">
                This is the column a reviewer should care about most, because it decides how large
                the population attempting an exploit can be.
              </p>
            </div>
            <IzGhTable
              label="Pre-authentication response by design"
              heads={[
                "Design",
                "Response to an unknown client",
                "git over SSH",
                "Client-side git changes",
              ]}
              rows={[
                {
                  head: "Network VPN",
                  cells: [
                    "The concentrator answers. After login the user reaches the whole subnet.",
                    "Native",
                    "None",
                  ],
                },
                {
                  head: "Tunnel with an identity-aware reverse proxy",
                  cells: [
                    { text: "A public hostname serves a login page", mark: "no" },
                    "A second hostname with a proxy command, or a browser terminal",
                    "SSH config",
                  ],
                },
                {
                  head: "Per-protocol proxy with a local client proxy",
                  cells: [
                    "Depends on the access tier",
                    "A separate SSH service and a wildcard domain",
                    "A per-URL git proxy setting and a rewritten SSH config",
                  ],
                },
                {
                  head: "InstaSafe gateway with single-packet authorisation",
                  cells: [
                    { text: "None. Packets are dropped.", mark: "yes" },
                    "Native, through the agent",
                    "None",
                  ],
                },
              ]}
              note="Compiled from each vendor's own published setup guide for self-hosted git. Where a tier changes the answer, the table says so rather than picking the flattering tier."
            />
          </>
        ),
      },

      /* The same surface drawing as the brief's exposure inventory,
         with the gate in place. Identical geometry, one element
         changed, so the reader compares a change rather than two
         pictures. The ledger keeps the application names, which is
         what an implementer copies into the console. */
      {
        kind: "node",
        id: "pattern-a",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">pattern a, enterprise server</span>
              <h2 className="izso-h2">
                Pattern A, Enterprise Server: <em>one application per port.</em>
              </h2>
              <p className="izso-sub">
                Path: agent, then gateway, then appliance. The appliance holds a private address
                and nothing else.
              </p>
            </div>
            <IzGhSurface
              subject="Enterprise Server appliance"
              ports={GH_PORTS}
              owners={GH_OWNERS}
              state="behind"
              outside="Gets no reply. The gateway drops every packet until an authorisation packet arrives from an enrolled client."
            />
            <IzSpecTable variant="ledger" label="pattern a _ ghes" rows={PATTERN_A_ROWS} />
          </>
        ),
      },

      {
        kind: "keyed",
        layout: "rail",
        id: "pattern-a-order",
        heading: "Pattern A, in the order",
        emphasis: "that keeps a rollback available.",
        sub: "Public ingress comes off last, after the teams have moved. Until that step every change is reversible by stopping.",
        rows: [
          {
            k: "GATEWAYS",
            Icon: Broadcast,
            text: "Deploy two gateways in the appliance's subnet and permit gateway to appliance on 443, 22, 122 and 8443. Leave the existing public rules in place for now.",
          },
          {
            k: "APPLICATIONS",
            Icon: Package,
            text: "Create the five applications above and bind each one to both gateways, so a gateway failure is a failover rather than an outage.",
          },
          {
            k: "SINGLE SIGN-ON",
            Icon: Key,
            text: "Management console, then Authentication, then SAML, with InstaSafe as the identity provider. Keep one built-in site administrator for recovery, and do not enable encrypted assertions unless you are on a release that carries the CVE-2024-4985 fix.",
          },
          {
            k: "PRIVATE DNS",
            Icon: Globe,
            text: "Resolve the appliance's existing hostname to its private address for agent clients. The hostname and every clone URL stay as they are.",
          },
          {
            k: "MIGRATE, THEN CLOSE",
            Icon: EyeSlash,
            text: "Move users team by team. Then remove all internet ingress and release the public address. A laptop without the agent should now get a timeout, not a refusal: a refusal means something is still answering.",
          },
        ],
        footNote:
          "GitHub Connect calls github.com outbound and is unaffected. A hosted service that calls into the appliance loses reachability at the last step, so inventory those before you take it.",
      },

      {
        kind: "node",
        id: "destinations",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">pattern b, enterprise cloud</span>
              <h2 className="izso-h2">
                The destinations that have to leave <em>from one address.</em>
              </h2>
              <p className="izso-sub">
                Path: agent, then gateway, then the gateway's static egress address, then
                github.com. GitHub enforces the allow list; InstaSafe controls who gets to use the
                address on it.
              </p>
            </div>
            {/* The funnel draws the collapse — seven destinations, one
                gateway, one address, one allow-list entry — and carries
                the reference list underneath it, so the hostnames are
                still selectable text. The staleness footnote stays with
                IzGhHosts' own foot below it, because a reader has to be
                told to check GitHub's meta endpoint every time they see
                this list, not once on the page. */}
            <IzGhFunnel hosts={GH_HOSTS} entry="your gateway's static egress address" />
            <p className="izgh-hosts-foot">{HOSTS_FOOT}</p>
          </>
        ),
      },

      {
        kind: "keyed",
        layout: "rail",
        id: "pattern-b-order",
        heading: "Pattern B, in the order",
        emphasis: "that does not lock the owners out.",
        sub: "The allow list applies to every role, enterprise owners included, so it is the last step and it needs a tested way back in before it is taken.",
        rows: [
          {
            k: "A FIXED EXIT",
            Icon: ArrowsLeftRight,
            text: "Deploy the gateway in a cloud subnet with a static public address, IPv4 and IPv6 where one is assigned, and publish the destinations above so agent flows to them leave from it.",
          },
          {
            k: "SINGLE SIGN-ON",
            Icon: Key,
            text: "Configure SAML at the enterprise level, so every organisation inherits it rather than being configured one at a time. Pilot, then require.",
          },
          {
            k: "RUNNERS",
            Icon: Robot,
            text: "Move private-repository workflows to self-hosted runners that leave through the gateway, or to larger runners with static addresses. This has to be finished before the next step, not during it.",
          },
          {
            k: "THE ALLOW LIST",
            Icon: Prohibit,
            text: "Enterprise settings, then Authentication security, then the IP allow list. Add the gateway and a break-glass range you have already tested, validate both with GitHub's check-IP tool, then enable. Decide deliberately whether installed GitHub Apps may contribute their own addresses.",
          },
        ],
      },

      {
        kind: "ledger",
        variant: "checklist",
        id: "side-effects",
        heading: "What the allow list",
        emphasis: "switches off on the way in.",
        sub: "Each of these is GitHub's behaviour, not a limitation of the pattern. They are listed so a pilot plan can absorb them rather than discover them.",
        label: "side effects _ allow list",
        rows: [
          {
            key: "Requires Enterprise Cloud",
            icon: Certificate,
            value:
              "Not available on Free or Team. On Team, InstaSafe still enforces device checks and logging on agent traffic, but GitHub will not reject other networks, so the T1 and T3 mitigations degrade to detection.",
          },
          {
            key: "Codespaces",
            icon: Cloud,
            value: "Unavailable to an organisation with an allow list. Provide development machines behind InstaSafe instead.",
          },
          {
            key: "Standard hosted runners",
            icon: Robot,
            value: "Blocked. Self-hosted runners through the gateway, or larger runners with static addresses.",
          },
          {
            key: "OAuth and GitHub Apps",
            icon: Plugs,
            value:
              "Blocked unless their addresses are allowed. Inventory the installed set and allow only what you intend to keep, understanding that each one widens the fence.",
          },
          {
            key: "Every role, owners included",
            icon: Key,
            value: "A tested break-glass entry has to be in the list before the list is enabled.",
          },
          {
            key: "Enterprise Managed Users",
            icon: UsersThree,
            value:
              "Identity provider support is narrower than on standard Enterprise Cloud. Confirm InstaSafe's role in that mode before designing around it.",
          },
        ],
        footNote: "tick the ones your estate actually uses, and bring the list to the design review",
      },

      {
        kind: "keyed",
        layout: "grid",
        id: "residual",
        heading: "Residual risk",
        emphasis: "and exclusions.",
        sub: "The same list the eight scenarios end on, gathered in one place so it can be lifted into a risk register without reading the brief twice.",
        rows: [
          {
            k: "CODE CONTENT",
            Icon: Eye,
            text: "InstaSafe does not inspect repository content or block a secret in a commit. Keep secret scanning and push protection switched on.",
          },
          {
            k: "A CLONE ON DISK",
            Icon: GitBranch,
            text: "A permitted user on a compliant device can keep a clone. Optional in-session controls over clipboard, screenshot and removable storage reduce casual copying; they do not prevent a clone.",
          },
          {
            k: "GITHUB.COM ITSELF",
            Icon: Prohibit,
            text: "InstaSafe does not hide github.com. On Enterprise Cloud the allow list is GitHub's control, and InstaSafe secures the path to the address on it.",
          },
          {
            k: "THIRD-PARTY TOKENS",
            Icon: Plugs,
            text: "A token held by an allow-listed application remains usable from that application's own infrastructure, which is the cost of allow-listing it.",
          },
          {
            k: "A COMPROMISED DEVICE",
            Icon: Timer,
            text: "An enrolled device inside its posture window holds exactly the access its user holds. Continuous evaluation shortens that window; it does not remove it.",
          },
          {
            k: "JOB ISOLATION",
            Icon: Plugs,
            text: "Isolating a continuous-integration job and hardening the runner host are outside InstaSafe's scope and stay with your platform team.",
          },
        ],
      },

      {
        kind: "ledger",
        id: "operations",
        heading: "Operations,",
        emphasis: "once it is running.",
        sub: "The six answers an operations review asks for, in the order it tends to ask them.",
        label: "operations _ github",
        rows: [
          {
            key: "Logging format and fields",
            icon: FileText,
            value: "CEF, newline-delimited JSON or syslog. User, device, posture result, destination, source, start, end.",
          },
          {
            key: "Source address in GitHub's log",
            icon: Globe,
            value: "On Cloud it is the gateway's, for everybody. Join user and device from the InstaSafe log.",
          },
          {
            key: "Availability",
            icon: Broadcast,
            value: "Two gateways per site. Clients fail over without intervention.",
          },
          {
            key: "Capacity",
            icon: Gauge,
            value: "Size for clone, Large File Storage and package throughput, not request count.",
          },
          {
            key: "Policy as code",
            icon: Terminal,
            value: "Applications, policies and users through the InstaSafe API and Terraform.",
          },
          {
            key: "Contractor access",
            icon: Timer,
            value: "Weekday windows and an end date. An open session closes at the cut-off.",
          },
        ],
        footNote:
          "Write the user-and-device join into your detection content before go-live, not after the first investigation. On Enterprise Cloud it is the only thing standing between one shared source address and an unattributable clone.",
      },

      {
        kind: "node",
        id: "verification",
        node: (
          <>
            <div className="izso-head">
              <span className="izso-ey">verification</span>
              <h2 className="izso-h2">
                Six tests. Run them <em>before you sign it off.</em>
              </h2>
              <p className="izso-sub">
                A control nobody tested is a control nobody has. The second column is the part
                people skip: the test only means something from the right place.
              </p>
            </div>
            <IzGhTable
              label="Verification tests"
              heads={["Check", "Run it from", "Command", "Expected"]}
              rows={[
                {
                  head: "Appliance is unreachable",
                  cells: [
                    "An external host, no agent",
                    { code: "nmap -Pn -p 22,122,443,8443,9418 <ghes-host>" },
                    "All filtered, and no reset packets",
                  ],
                },
                {
                  head: "Gateway is silent",
                  cells: [
                    "An external host, no agent",
                    { code: "nc -vz -w5 <gateway-ip> 443" },
                    "Timeout, with zero response packets",
                  ],
                },
                {
                  head: "Developer access is unchanged",
                  cells: [
                    "A laptop with the agent on",
                    { code: "ssh -T git@<ghes-host>" },
                    "Succeeds with no change to SSH or git configuration",
                  ],
                },
                {
                  head: "A Cloud token off the path",
                  cells: [
                    "A laptop with the agent off",
                    { code: "git ls-remote https://github.com/<org>/<private>.git" },
                    "Refused, with an IP allow list error",
                  ],
                },
                {
                  head: "Cloud SSH off the path",
                  cells: [
                    "A laptop with the agent off",
                    { code: "git clone git@github.com:<org>/<private>.git" },
                    "Refused",
                  ],
                },
                {
                  head: "A leaver's credentials",
                  cells: [
                    "A laptop, user disabled in the directory",
                    { code: "git clone  # with a still-valid token and SSH key" },
                    "Refused on both platforms",
                  ],
                },
              ]}
              note="Test four is the one that catches a half-finished rollout. If it succeeds with the agent off, the allow list is saved but not enforcing, and every other control on this page is resting on an assumption."
            />
          </>
        ),
      },

      {
        kind: "outcomes",
        tag: "WHAT A REVIEW CAN CONFIRM",
        title: ["Three claims,", "each with a test beside it."],
        accentFrom: 1,
        sub: "The brief is written so that a reviewer can refuse it on evidence rather than on taste.",
        artifact: "stamp-record",
        side: "right",
        items: [
          {
            Icon: EyeSlash,
            title: "No pre-auth surface",
            body: "A port scan of the appliance and a connection attempt to the gateway both return nothing, from outside, with no agent.",
          },
          {
            Icon: Prohibit,
            title: "The credential is bound",
            body: "A valid token and a valid SSH key are both refused off the path, and both work on it, from the same machine minutes apart.",
          },
          {
            Icon: FileText,
            title: "The session is attributable",
            body: "Every grant carries user, device and posture result into your monitoring platform, which is what closes the gap GitHub's single source address opens.",
          },
        ],
      },

      {
        kind: "aside",
        id: "trademarks",
        label: "trademarks",
        text: "GitHub and the GitHub mark are trademarks of GitHub, Inc. InstaSafe is not affiliated with, endorsed by or sponsored by GitHub. Product names, port numbers and settings paths are GitHub's and are cited to describe its behaviour, not to claim it.",
      },

      {
        kind: "related",
        links: [R.overview, R.gitlab, R.trustEngine, R.privileged, R.contextual],
      },

      {
        kind: "cta",
        title: "Bring the design review,",
        emphasis: "and the objections.",
        sub: "A session with an architect rather than a demo: your plan, your identity provider, your runner estate, and the six verification tests run against a test organisation or appliance.",
      },
    ],
  },
};
