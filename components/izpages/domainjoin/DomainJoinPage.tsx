"use client";

import { useEffect, useState } from "react";
import { Buildings, HardDrives, Question, ShieldCheck, Stack, UsersThree } from "@phosphor-icons/react";

import { ChatFaq } from "@/components/home2/ChatFaq";
import { IzAnswerStrip } from "@/components/home2/IzAnswerStrip";
import { IzFinalCta } from "@/components/home2/IzFinalCta";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzLogoMarquee } from "@/components/home2/IzLogoMarquee";
import { IzNav } from "@/components/home2/IzNav";
import { IzRelatedRail } from "@/components/home2/IzRelatedRail";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { DomainRegister } from "@/components/izoutcomes/artifacts/DomainRegister";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { IzSplitPlane } from "@/components/izpages/pro/IzSplitPlane";
import { Magnetic } from "@/components/v2/Magnetic";
import { izFontVars } from "@/lib/iz-fonts";

import { DomainJoinHeroScene, DomainJoinStrip, DomainSituations } from "./DomainJoinScenes";

/* ============================================================
   /domain-joining — SEO-locked live URL, promoted out of the page
   registry into a bespoke route.

   ▸ THE URL ◂ /domain-joining and /platform/domain-joining were BOTH
   live and BOTH self-canonical: one feature, two indexed URLs, each
   telling Google it was the original. This path is the survivor — it
   is the one in lib/indexable.ts — and the scaffold is now a 301 into
   it (lib/redirects.ts), with its lib/site-ia.ts entry deleted. The
   content brief's header says /platform/domain-joining; that is the
   wrong side of the pair.

   ▸ WHAT IS DELIBERATELY NOT ON THIS PAGE ◂ The brief is a writing
   plan, not a spec, and roughly half of it sits behind unresolved
   ==[CONFIRM]== blocks: the protocol dependency list, the seven-step
   First Boot trace, the pre-login tunnel section, the directory
   comparison table, the admin-console walkthrough, offboarding
   revocation timing, and four of the nine FAQs. The reader here is an
   infrastructure admin who will forgive density and will not forgive a
   claim that turns out to be wrong, so none of it ships until
   Engineering and Product answer. Each withheld section has a
   placeholder comment below, in page order, naming the CONFIRM it
   waits on — the section order is built so any of them can be dropped
   in without moving anything else.

   Everything that IS here comes from Content Master Vol1 s.12 or from
   the un-gated parts of the brief. Nothing on this page names a
   protocol, a port, a step order, a directory product or an admin
   field.

   Section order matches the sibling feature pages — hero, claim strip,
   plain answer, the problem, the architecture, three outcomes, FAQ,
   related — so the infrastructure cluster reads as one template.
   ============================================================ */

/* Four questions, four answers, zero CONFIRMs. The AD-vs-LDAP answer
   keeps the Apache/HTTP analogy verbatim: it survived the rewrite
   because it is the clearest sentence in the old draft. */
const FAQ = [
  {
    q: "Can a device be joined to the domain remotely?",
    a: "Yes. The join is brokered by the controller, so the device does not need to be on the corporate network or in an office at any point.",
  },
  {
    q: "How is it configured?",
    a: "AD or LDAP settings go into the controller admin panel. The controller reaches the directory as part of authentication; the directory stays on the internal network.",
  },
  {
    q: "Does the domain controller need to be exposed to the internet?",
    a: "No, and that is the point. It sits on the private network with no public listener and no inbound rule. The gateway reaches it from inside.",
  },
  {
    q: "What is the difference between AD and LDAP?",
    a: "LDAP is the protocol; Active Directory is a directory server that speaks it, among other things. The relationship is the same as HTTP and Apache: one is how you talk, the other is a thing you talk to.",
  },
  /* ▸ WITHHELD FAQs ◂ four more are written and not published:
       · "Does this work with Entra ID?"  — waiting on the same
         CONFIRM as the withheld comparison table (Product): supporting
         Azure AD and brokering a hybrid join are different statements.
       · "Can a user change an expired password from home?" — waiting on
         the pre-login tunnel CONFIRM (Engineering). If the flow is
         supported end to end this is the strongest answer on the page;
         if it is not, the question comes off rather than being hedged.
       · "Which operating systems?" — waiting on the supported Windows
         versions, and whether macOS directory binding is in scope
         (Product).
       · "What happens when the device is offline?" — waiting on cached-
         credential behaviour and any configurable limit on offline
         logins (Engineering).
     Add them to this array in that order when the answers land. */
];

const ANCHORS = [
  { id: "what", label: "What it is", icon: Buildings },
  { id: "situations", label: "Where it breaks", icon: UsersThree },
  { id: "dark", label: "The controller", icon: HardDrives },
  { id: "outcomes", label: "Outcomes", icon: ShieldCheck },
  { id: "faq", label: "FAQ", icon: Question },
];

type Theme = "dark" | "paper";

export function DomainJoinPage() {
  /* theme is page-scoped and shares Home2's storage key, so a visitor who
     picked dark on the homepage keeps it here */
  const [theme, setTheme] = useState<Theme>("paper");
  useEffect(() => {
    try {
      const t = localStorage.getItem("is-theme");
      setTheme(t === "dark" ? "dark" : "paper");
    } catch {}
  }, []);
  const onThemeChange = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem("is-theme", t);
    } catch {}
  };

  return (
    <div className={`iz ${izFontVars}`} data-theme={theme} data-system="orange">
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      {/* ---------------- S1 · HERO ---------------- */}
      <header className="dj-hero">
        <div className="iz-wrap dj-hero-in">
          <div>
            <span className="iz-ey">Domain joining</span>
            <h1 className="iz-h1">
              It has never seen your network. <em>Domain-joined anyway.</em>
            </h1>
            <p className="iz-lead">
              Domain-joined Windows devices are the ones IT can actually govern. Remote work broke the assumption
              underneath: that joining a domain meant being on the corporate network. We put the domain within reach
              of the device instead of the device within reach of the domain.
            </p>
            <div className="dj-hero-cta">
              <Magnetic>
                <a data-cta="domain_join_page" href="/book-a-demo/" className="iz-btn iz-btn-pri">
                  Book a demo
                </a>
              </Magnetic>
              <a href="#what" className="iz-btn iz-btn-ghost">
                See how it works ↓
              </a>
            </div>
          </div>
          <div className="dj-hero-visual">
            <DomainJoinHeroScene />
          </div>
        </div>
      </header>

      <DomainJoinStrip />

      <p className="dj-kicker iz-wrap">
        <Stack size={17} weight="regular" />
        The directory stays where it is. The reach is what changes.
      </p>

      <IzLogoMarquee />
      <IzSideNav items={ANCHORS} />

      {/* ---------------- S2 · PLAIN ANSWER ----------------
          Content Master s.12 is the authority on this wording, so the
          answer line and the four points are its paragraphs, not the
          brief's expansion of them. The proof slot is a grant/deny
          ledger rather than an illustration: what the domain controller
          is and is not reachable from is the single fact this section
          has to leave behind, and a ledger states it as a refusal. */}
      <section className="dj-sec" id="what">
        <div className="iz-wrap">
          <IzAnswerStrip
            variant="proof"
            eyebrow="Domain joining"
            heading="What is remote domain joining?"
            question="The domain was never the problem."
            emphasis="The network"
            questionTail="in front of it was."
            answer="Domain joining registers a Windows device with an Active Directory domain, so the machine has its own identity in the directory and comes under central control. Remote domain joining removes the network dependency without removing the domain: the ZTNA controller brokers the connection between the remote device and your AD, so the device can join and stay governed from anywhere."
            points={[
              {
                title: "A machine in the directory is a machine you govern",
                body: "Group policy, centrally managed credentials, enforced configuration, revocation from one place. Domain-joined devices are the ones IT can actually act on, which is why leaving a remote fleet outside the domain costs so much more than it appears to.",
              },
              {
                title: "The old procedure assumed a network, not a domain",
                body: "Joining traditionally required the device to be on the corporate network, because the join has to find and talk to a domain controller. That was fine when every laptop was issued at a desk. It broke the moment fleets went remote.",
              },
              {
                title: "The controller brokers it instead",
                body: "The connection between the remote device and your AD is brokered, so the device can join, receive policy and stay governed from anywhere, with no office visit and no VPN concentrator in the path.",
              },
              {
                title: "The directory does not move",
                body: "It stays exactly where it is: private, unexposed, reached only through the gateway. Nothing about this puts a directory endpoint on a public address.",
              },
            ]}
            ctas={[
              { label: "Book a demo", href: "/book-a-demo/", primary: true },
              { label: "Always-On connectivity", href: "/zero-trust-features/always-on/" },
            ]}
            long={[
              "Domain joining is the act of registering a Windows device with an Active Directory domain, so the machine has its own identity in the directory and comes under central control: group policy, centrally managed credentials, enforced configuration, revocation from one place.",
              "Traditionally it required the device to be on the corporate network, because the join process needs to find and talk to a domain controller. That assumption was fine when every laptop was issued at a desk. It broke the moment fleets went remote. The fallout was fleets of laptops running outside AD governance entirely, or IT couriering machines to an office for a five-minute procedure.",
              "Remote domain joining removes the network dependency without removing the domain. The ZTNA controller brokers the connection between the remote device and your AD, so the device can join, receive policy, and stay governed from anywhere. The directory itself stays where it is: private, unexposed, reachable only through the gateway.",
            ]}
            slot={{
              kind: "grant-deny",
              grantHead: "Reaches the directory",
              denyHead: "Cannot reach it",
              grant: [
                "The remote device, through the gateway",
                "The controller, as part of authentication",
                "Group policy, on the normal refresh schedule",
                "Your administrators, from the internal network",
              ],
              deny: [
                "The public internet",
                "A port scan of your perimeter",
                "Anything without a brokered session",
              ],
            }}
          />
        </div>
      </section>

      {/* ---------------- S3 · THREE ORDINARY SITUATIONS ----------------
          No section and no iz-wrap here. DomainSituations renders its OWN
          `.izug.iz-railed > .iz-wrap`, and nesting a second wrap inside
          the first applies the rail gutter twice — the trap that took the
          posture illustration down to 174px on a phone. */}
      <DomainSituations />

      {/* ============================================================
          ▸ WITHHELD · S4 "The connection is not one port" ◂
          The DNS / Kerberos / LDAP / SMB / NTP dependency list belongs
          HERE, immediately after the three situations and before the
          architecture section — it is the page's credibility section and
          it earns the right to the architecture claim that follows.

          BLOCKED ON (Engineering): which dependencies the controller
          brokers today and how — internal-zone DNS resolution, Kerberos,
          LDAP/LDAPS, SMB for SYSVOL, RPC/netlogon, NTP time sync. Every
          line of that section is a protocol-level assertion to an
          audience that will check it. If any dependency is handled
          differently — split DNS, a resolver on the connector, time sync
          out of scope — the wording changes to match.
          Suggested component when it lands: IzSpecTable, or a mono list
          block in the shape of AlwaysOnSignals' izug cells.
          ============================================================ */}

      {/* ============================================================
          ▸ WITHHELD · S5 "First Boot" — the signature interactive ◂
          Belongs at roughly 45% scroll, which is here. A horizontal step
          trace in three lanes (device / controller / directory), the
          login step arriving LAST because that is the argument.

          BLOCKED ON (Engineering): the seven-step sequence itself. An
          inaccurate trace is worse than no interactive, and this page
          therefore ships with NO signature interactive rather than a
          guessed one. The interaction-placement rule is already
          satisfied by the withholding — the hero scene above is static
          and stays static when this arrives.
          ============================================================ */}

      {/* ============================================================
          ▸ WITHHELD · S6 "The tunnel that exists before the user does" ◂
          The pre-login differentiator, in its own section between the
          trace and the architecture.

          BLOCKED ON (Engineering, top of the verification queue): does
          the agent establish connectivity at the Windows login screen on
          device identity, and is the expired-password change flow
          supported end to end? Two sections and two FAQs rest on it.
          NOTE the hero strip's "works before the user logs in" is a
          weaker and separately-approved claim (Content Master s.12 plus
          the brief's un-gated stat strip); it does not license the
          mechanism detail this section would carry.
          ============================================================ */}

      {/* ---------------- S7 · THE CONTROLLER STAYS DARK ----------------
          Approved outright: Content Master s.12 states the AD-stays-
          private claim directly, and the split-plane half is the
          standing architecture claim the platform pages already make.

          THE DRAWING IS IzSplitPlane — built for the platform outcomes
          section, never wired to a page, and it draws exactly the two
          sentences of this section: a control plane that only signs
          decisions, and a data path that runs straight across. Its sheet
          (izpages/pro/splitplane.css) is imported by this route and no
          other. Do NOT also import izscoreprocess.css here — that file
          claims the same `.izsp` class for a different component. */}
      <section className="dj-sec dj-sec--alt" id="dark">
        <div className="iz-wrap dj-dark">
          <div className="dj-dark-copy">
            <span className="iz-ey">Reachable, not published_</span>
            <h2>
              The domain controller <em>stays dark</em>.
            </h2>
            <p>
              The alternative most organisations reach for is exposing something. Publish the domain controller, open
              a VPN concentrator, put a directory endpoint on a public IP with a firewall rule in front of it. All of
              them create an internet-facing target for the most valuable system on the network. A domain controller
              is the whole estate in one box.
            </p>
            <p>
              Nothing here is published. The directory sits on the private network with no public listener and no
              inbound rule; the gateway reaches it from inside. The device reaches the domain because the connection
              exists, not because the domain has been moved anywhere.
            </p>
            <p>
              <b>And the traffic does not come to us either.</b> The control plane makes the access decision; the
              data path runs device to gateway. Domain traffic does not transit InstaSafe infrastructure.
            </p>
            <a href="/why-instasafe-zero-trust/" className="dj-ilink">
              How the split plane works
            </a>
          </div>
          <div className="dj-dark-art">
            <IzSplitPlane />
          </div>
        </div>
      </section>

      {/* ============================================================
          ▸ WITHHELD · S8 "On-premise AD, Entra ID, or both" ◂
          The three-column comparison table belongs here, after the
          architecture and before the outcomes. It is also the page's
          strongest SEO play ("hybrid azure ad join remote", "entra id vs
          active directory").

          BLOCKED ON (Product): the Entra ID and hybrid rows. The old-site
          FAQ claims support for "on-prem AD and Azure AD", but SUPPORTING
          Azure AD and BROKERING A HYBRID JOIN are different statements
          and a table has to make the right one. The withheld FAQ "Does
          this work with Entra ID?" is blocked on the same answer.
          Component when it lands: IzSpecTable, variant "versus" is wrong
          here — this is three columns, not two.
          ============================================================ */}

      {/* ---------------- S9 · THREE OUTCOMES ----------------
          Sourced from Content Master s.12's capability list, which is
          approved, rather than from the brief's four use situations.

          WHY NOT THE BRIEF'S FOUR. Item 4 (offboarding) is behind its own
          CONFIRM on revocation timing. Item 2 (an expired password
          changed at the login screen) is the SAME claim as the withheld
          S6 — asserting it in an outcomes column while declining to
          assert it two sections earlier would make the page contradict
          itself, so it is withheld too and is listed with S6 above. That
          leaves two of the four, and the outcomes shell takes exactly
          three. The capability list gives three that are approved,
          independent, and share one noun.

          THE ARTIFACT is DomainRegister — the directory seen from
          inside, one column per outcome. The shared noun is the
          directory, per docs/three-outcomes-rule.md, and it carries no
          connecting lines. `side="right"` alternates against the
          split-plane drawing sitting on the right above it. */}
      <div id="outcomes">
        <IzOutcomes
          side="right"
          tag="Domain joining outcomes"
          title={["The domain reaches", "further.", "Nothing else does."]}
          accentFrom={1}
          sub="Three things change once the join stops depending on which network the machine is sitting on, and one thing pointedly does not."
          artifact={DomainRegister}
          outcomes={[
            {
              Icon: Buildings,
              title: "The join happens wherever the laptop is",
              body: "Devices join the corporate domain through the controller, with no office visit and no courier.",
            },
            {
              Icon: Stack,
              title: "Policy keeps reaching the fleet",
              body: "GPO reaches remote devices, so AD and LDAP compliance extends to the whole estate rather than the half of it that comes in.",
            },
            {
              Icon: ShieldCheck,
              title: "The directory stays private",
              body: "AD is reached through the gateway only. Extending its reach never means giving it a public address.",
            },
          ]}
        />
      </div>

      {/* ============================================================
          ▸ WITHHELD · S10 "Four steps in the admin console" ◂
          The numbered setup walkthrough belongs here, between the
          outcomes and the FAQ. Every buyer of an infrastructure feature
          is really asking "how much work is this", and a numbered strip
          answers it better than any adjective.

          BLOCKED ON (Product): each step against the actual admin panel,
          including exact field names wherever we name one. If there is a
          fifth step it is better to show five real ones than four tidy
          ones. Component when it lands: IzStepRail (built, lab 00af,
          still unwired) — it takes `steps` and an `active` index and
          needs no edits.
          ============================================================ */}

      {/* ---------------- S11 · FAQ ---------------- */}
      <section className="dj-sec" id="faq">
        <div className="iz-wrap">
          <ChatFaq
            items={FAQ}
            heading={
              <>
                Domain joining, <em>answered</em>.
              </>
            }
            sub="Tap a question, or open them all and read straight through."
          />
        </div>
      </section>

      {/* ---------------- S12 · RELATED ---------------- */}
      <section className="dj-sec dj-sec--tight">
        <div className="iz-wrap">
          <IzRelatedRail
            variant="cards"
            links={[
              {
                kind: "platform",
                title: "Always-On connectivity",
                href: "/zero-trust-features/always-on/",
                desc: "The tunnel that is up from boot, on the device certificate, before anyone signs in.",
              },
              {
                kind: "platform",
                title: "Device posture check",
                href: "/zero-trust-features/device-posture-check/",
                desc: "25 named checks the machine passes before the connection opens.",
              },
              {
                kind: "platform",
                title: "Identity & access management",
                href: "/platform/iam/",
                desc: "The identity layer your directory feeds, and what it governs afterwards.",
              },
            ]}
          />
        </div>
      </section>

      <IzFinalCta
        reveal={false}
        eyebrow="Bring the laptop you cannot get to"
        title={
          <>
            Describe the machine, the location <em>and the directory</em>.
          </>
        }
        sub="Thirty minutes with an engineer. Tell us where the device is and which directory it has to join, and we will walk the join through the console with you."
      />
      <IzFooterGrid />
    </div>
  );
}
