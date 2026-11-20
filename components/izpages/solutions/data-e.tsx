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
        links: [R.devops, R.gitlab, R.posture, R.thirdParty],
      },

      {
        kind: "cta",
        title: "Watch a valid token",
        emphasis: "go nowhere.",
        sub: "Thirty minutes on a test organisation or a test appliance. We set up single sign-on and the allow list, then you present a working token from outside the path and watch it get refused. Cloud, on-premise or both.",
      },
    ],
  },
};
