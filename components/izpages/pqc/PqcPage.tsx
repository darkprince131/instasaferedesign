"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Clock, Key, ShieldCheck } from "@phosphor-icons/react";
import { IzNav } from "@/components/home2/IzNav";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { ChatFaq } from "@/components/home2/ChatFaq";
import { IzRelatedRail } from "@/components/home2/IzRelatedRail";
import { IzSectionIndex } from "@/components/home2/IzSectionIndex";
import { IzSideNav, type SideNavItem } from "@/components/home2/IzSideNav";
import { IzAnswerStrip } from "@/components/home2/IzAnswerStrip";
import { IzOutcomes } from "@/components/izpages/pro/IzOutcomes";
import { IzFinalCta } from "@/components/home2/IzFinalCta";
import { KexLedger } from "@/components/izoutcomes/artifacts/KexLedger";
import { Magnetic } from "@/components/v2/Magnetic";
import { useSectionReveals } from "@/components/home2/useIzMotion";
import { IZ_FX } from "@/components/iz-fx/fx.config";
import { IzQuantumCore } from "./IzQuantumCore";
import {
  INV_CHIPS,
  LEGS_CHIPS,
  PqcChips,
  PqcInventory,
  PqcSplitPlane,
  PqcTwoLegs,
  SPLIT_CHIPS,
} from "./PqcDiagrams";
import { ShelfLife } from "./ShelfLife";
import { ALGOS, DECEMBER, EXPOSURE, INSTASAFE_PQC, MANDATES, PQC_FAQ, PQC_POSTS, STEPS } from "./pqc-data";

/* ============================================================
   PqcPage — /harvest-now-decrypt-later-protection.

   WHAT THIS PAGE IS FOR. Somebody has been told to have an answer on
   post-quantum cryptography and does not yet have one. They need, in
   this order: whether anything is actually happening to them today,
   what the words mean, what the standards require, where their own
   estate is exposed, and what the first move is. The product comes
   after all of that, because a page that pitches before it explains
   gets closed at the second paragraph.

   STRUCTURE. The hero is static apart from one ornament. The single
   signature interactive is ShelfLife at fold 2, where the scroller is
   already holding the question "does this apply to me?" and the answer
   is two sliders away. Section variants alternate (railed → band →
   open → railed → cells → open → railed → open → railed → open) so no
   two adjacent sections read the same.

   WHAT THIS PAGE WILL NOT SAY. That RSA or elliptic curve has been
   broken. It has not been, every official statement in December 2026
   said so, and the whole argument here works without it — see the
   header of pqc-data.ts. The product block is gated on
   INSTASAFE_PQC.cleared for the same reason: the claims are probably
   right and they are not yet confirmed against a shipped build, and a
   version number a support engineer has to walk back is worth less
   than the sentence it was in.
   ============================================================ */

type Theme = "dark" | "paper";
type DesignSystem = "orange" | "teal" | "violet" | "blue";

/* The contents, shared by the under-hero index and the sticky rail so
   the two can never disagree about what this page holds. */
const ANCHORS: SideNavItem[] = [
  { id: "risk", label: "Your exposure" },
  { id: "what", label: "What PQC is" },
  { id: "exposure", label: "What breaks" },
  { id: "algorithms", label: "The algorithms" },
  { id: "hybrid", label: "Hybrid exchange" },
  { id: "tunnel", label: "Your VPN" },
  { id: "instasafe", label: "InstaSafe" },
  { id: "dates", label: "The dates" },
  { id: "start", label: "Where to start" },
  { id: "faq", label: "Questions" },
];

/** The verdict words the exposure table uses, kept out of the JSX so
 *  the mapping from data to colour is in one place. */
const VERDICT: Record<string, { word: string; tone: "no" | "ok" }> = {
  breaks: { word: "Breaks", tone: "no" },
  halves: { word: "Halves", tone: "no" },
  holds: { word: "Holds", tone: "ok" },
};

function Arrow() {
  return <ArrowRight size={18} weight="bold" aria-hidden="true" />;
}

export function PqcPage() {
  const [theme, setTheme] = useState<Theme>("paper");
  const [system, setSystem] = useState<DesignSystem>("orange");

  useEffect(() => {
    try {
      const t = localStorage.getItem("is-theme");
      setTheme(t === "dark" ? "dark" : "paper");
    } catch {}
  }, []);

  useEffect(() => {
    try {
      const s = localStorage.getItem("is-system") as DesignSystem | null;
      if (s === "orange" || s === "teal" || s === "violet" || s === "blue") setSystem(s);
    } catch {}
  }, []);

  const setT = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem("is-theme", t);
    } catch {}
  };

  useSectionReveals();

  const toRisk = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("risk")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="iz" data-theme={theme} data-system={system} data-fx={IZ_FX.backlight ? undefined : "off"}>
      <IzNav theme={theme} onThemeChange={setT} />

      {/* ---------------- HERO ---------------- */}
      <section className="iz-hero izpq-hero iz-sec--railed">
        <span className="iz-cross iz-cross--tl" aria-hidden="true" />
        <span className="iz-cross iz-cross--tr" aria-hidden="true" />
        <span className="iz-cross iz-cross--bl" aria-hidden="true" />
        <span className="iz-cross iz-cross--br" aria-hidden="true" />
        <div className="iz-wrap izpq-hero-grid">
          <div className="izpq-hero-copy">
            <span className="iz-ey">Post-quantum cryptography</span>
            {/* THE H1 IS THE PHRASE PEOPLE SEARCH FOR, and the line
                that was the h1 is now the deck under it. "Harvest now,
                decrypt later" is what this page has to rank on; it is
                also the only name for the attack, so a reader who
                already knows the term lands on it and a reader who
                does not gets it defined in the next breath. The
                category sits in the eyebrow and the title. */}
            <h1 className="iz-h1 izpq-h1">
              Harvest now, <em>decrypt later</em>.
            </h1>
            <p className="iz-lead izpq-deck">
              Encrypted traffic recorded today can be opened once a quantum computer exists.
            </p>
            <p className="iz-lead izpq-def">
              Post-quantum cryptography (PQC) replaces the key exchange that a future quantum computer could break with
              one it cannot.
            </p>
            <p className="izpq-edge">
              Nobody is reading your traffic this week. The problem is that storage is cheap and patience is free: a
              handshake captured now can be kept until there is a machine able to open it, and anything inside that
              session is read then. If your data has to stay secret for longer than that wait, it is already exposed.
            </p>
            <div className="iz-hero-cta">
              <Magnetic>
                <a data-cta="pqc_hero" href="/book-a-demo/" className="iz-btn iz-btn-pri">
                  Talk to our engineers <Arrow />
                </a>
              </Magnetic>
              <a href="#risk" className="iz-btn iz-btn-ghost" onClick={toRisk}>
                Check your own exposure ↓
              </a>
            </div>
          </div>
          <div className="izpq-hero-visual">
            <IzQuantumCore />
          </div>
        </div>
      </section>

      {/* The shortcut points at the sequence rather than at a spec
          sheet, which is the component's default target. On this page
          the specification is the one thing that does not render yet,
          and the reader who is short on time wants the first move. */}
      <IzSectionIndex
        items={ANCHORS}
        highlight="start"
        shortcutEyebrow="Short on time?"
        shortcutLabel="Go straight to the first move"
        shortcutNote="The order the work goes in, from the inventory to the day you require the new exchange."
      />

      <IzSideNav items={ANCHORS} />

      {/* ---------------- THE SIGNATURE — shelf life (fold 2) ---------------- */}
      <section className="iz-section iz-sec--band" id="risk">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">Your exposure</span>
            <h2 className="iz-h2">
              Your data&apos;s secrecy outlives <em>your migration</em>.
            </h2>
            <p className="iz-lead">
              Michele Mosca put the whole question in one line: if the time your data must stay secret, plus the time
              your migration takes, runs past the arrival of a machine that can break today&apos;s key exchange, the
              data is exposed now. Set the two numbers only you know.
            </p>
          </div>
        </div>
        <div className="iz-wrap iz-reveal">
          <ShelfLife />
        </div>
      </section>

      {/* ---------------- PLAIN ANSWER ---------------- */}
      <section className="iz-section iz-sec--open" id="what">
        <div className="iz-wrap">
          <IzAnswerStrip
            variant="proof"
            eyebrow="plain answer"
            heading="Post-quantum cryptography changes the key exchange, not the cipher."
            question="What is post-quantum cryptography?"
            answer="A family of algorithms built so that a quantum computer gives an attacker no advantage. They run on the servers, laptops and phones you already have: this is a software and configuration change, not new hardware."
            slot={{
              kind: "terminal",
              title: "handshake · sales-crm",
              badge: "negotiated",
              lines: [
                { cmd: "connect sales-crm" },
                { out: "TLS: peer offers X25519MLKEM768, X25519, secp384r1", tone: "dim" },
                { out: "TLS: group selected X25519MLKEM768", tone: "ok" },
                { out: "Control Channel: TLSv1.3, TLS_AES_256_GCM_SHA384", tone: "ok" },
                { out: "Data Channel: AES-256-GCM", tone: "ok" },
              ],
            }}
            points={[
              {
                title: "The handshake is the target",
                body: "Both ends agree a session key in the open, protected by mathematics a quantum computer is good at. That exchange is what gets recorded.",
              },
              {
                title: "The payload cipher stays",
                body: "AES-256 is not in reach of a quantum machine. Your traffic keeps the cipher it has; what changes is how the key in front of it is agreed.",
              },
              {
                title: "No quantum computer required",
                body: "ML-KEM is lattice arithmetic on an ordinary CPU. The cost is a larger handshake, not a new machine room.",
              },
            ]}
          />
          {/* The reader who got this far and wants it in fewer technical
              words — or who has to hand it to someone who will not read
              a page about key exchange at all. */}
          <p className="izpq-start-cta iz-reveal">
            The same ground with none of the vocabulary:{" "}
            <a href="/blog/what-organisations-should-do-about-post-quantum-cryptography/" data-cta="pqc_blog_inline">
              what organisations should do about post-quantum cryptography
            </a>
            .
          </p>
        </div>
      </section>

      {/* ---------------- WHAT BREAKS ---------------- */}
      <section className="iz-section iz-sec--railed" id="exposure">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">What breaks</span>
            <h2 className="iz-h2">
              A quantum computer breaks the key exchange and <em>leaves the cipher alone</em>.
            </h2>
            <p className="iz-lead">
              Two algorithms do the damage and they do very different amounts of it. Shor&apos;s algorithm solves the
              problems public-key cryptography is built on. Grover&apos;s algorithm speeds up a brute-force search,
              which costs a symmetric key about half its strength and no more.
            </p>
          </div>
          {/* THE FIGURE SAYS THE HEADING. The section head above is
              "breaks the key exchange and leaves the cipher alone",
              and that is one picture: the control plane's two rows
              replaced, the data plane's one row untouched. The table
              under it then gives the reader the detail to check it
              with. Figure first, evidence second. */}
          <figure className="izpq-fig iz-reveal iz-block-top">
            <PqcChips items={SPLIT_CHIPS} />
            <PqcSplitPlane />
            <figcaption className="izpq-fig-cap">
              Signatures and key agreement move. The cipher carrying your traffic, and the hashing underneath it, stay
              where they are.
            </figcaption>
          </figure>
          <div className="izpq-table iz-reveal iz-block-top">
            {EXPOSURE.map((row) => (
              <div key={row.subject} className="izpq-row">
                <span className="izpq-row-k">{row.subject}</span>
                <span className="izpq-row-v" data-tone={VERDICT[row.verdict].tone}>
                  {VERDICT[row.verdict].word}
                </span>
                <p className="izpq-row-d">{row.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- THE ALGORITHMS ---------------- */}
      <section className="iz-section iz-sec--cells" id="algorithms">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">The standards</span>
            <h2 className="iz-h2">
              NIST named the replacements in <em>August 2024</em>.
            </h2>
            <p className="iz-lead">
              Eight years of public review, seventy candidates, three standards. Two of them sign things and one of them
              agrees keys, and knowing which is which is most of what a procurement conversation needs.
            </p>
          </div>
          <div className="iz-bento iz-reveal iz-block-top">
            {ALGOS.map((a) => (
              <div key={a.name} className="iz-bento-cell iz-fx-card c-sm izpq-algo">
                <span className="iz-kicker">{a.job}</span>
                <h3>
                  {a.name} <span className="izpq-algo-fips">{a.fips}</span>
                </h3>
                <p className="izpq-algo-was">formerly {a.was}</p>
                <p>{a.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- HYBRID ---------------- */}
      <section className="iz-section iz-sec--open" id="hybrid">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">Hybrid exchange</span>
            <h2 className="iz-h2">
              Hybrid key exchange runs the old method and <em>the new one together</em>.
            </h2>
            <p className="iz-lead">
              Almost nobody is deploying ML-KEM on its own, and the reason is sound engineering rather than caution.
            </p>
          </div>
          <div className="izpq-two iz-reveal iz-block-top">
            <div className="izpq-two-col">
              <h3>How it works</h3>
              <p>
                One handshake carries both exchanges. The classical method produces a shared secret, ML-KEM produces a
                second one, and both are mixed into the key that encrypts the session. An attacker has to break both to
                read anything. The pairing has a name you will meet in logs and in configuration:{" "}
                <code>X25519MLKEM768</code>.
              </p>
            </div>
            <div className="izpq-two-col">
              <h3>Why not the new one alone</h3>
              <p>
                ML-KEM became a standard in 2024. The classical methods have thirty years of people trying to break
                them and failing. Running both means a weakness found in either one, by a person or by a model, does not
                open the session on its own. The cost is a larger handshake, which a tunnel pays once at setup and
                never notices afterwards.
              </p>
            </div>
          </div>
          {/* The parameter sets, the handshake sizes and the
              configuration belong in a post, not on a page somebody is
              reading to decide whether this applies to them. User call,
              2026-12-17: technicalities go to the blog and the page
              links them. */}
          <p className="izpq-start-cta iz-reveal">
            The pairing above, the RFC that registers it and what crypto-agility means when NIST defines it are
            written up in{" "}
            <a
              href="/blog/post-quantum-cryptography-readiness-for-zero-trust-access/"
              data-cta="pqc_blog_inline"
            >
              post-quantum readiness for Zero Trust access
            </a>
            .
          </p>
        </div>
      </section>

      {/* ---------------- YOUR VPN — the honesty block ---------------- */}
      <section className="iz-section iz-sec--railed" id="tunnel">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">Your VPN</span>
            <h2 className="iz-h2">
              A VPN&apos;s exposure is the handshake, <em>not the payload</em>.
            </h2>
          </div>
          {/* THE LIMITS, IN PLAIN WORDS. A security reviewer tests this
              paragraph before anything else on the page, and a VPN
              vendor claiming its tunnels are the top harvesting target
              fails that test in one sentence. They are a real target
              and a middling one, and saying so is what makes the rest
              of the page worth reading. */}
          <div className="izpq-aside iz-reveal iz-block-top">
            <p>
              A recorded tunnel is a worthwhile target and not the best one. Forward secrecy means each session has its
              own key, so one recovered handshake opens one session rather than a year of them, and a great deal of
              what passes through a tunnel is stale within a week.
            </p>
            <p>
              What makes it worth upgrading anyway is the traffic that is not stale: file transfers, database
              replication, backup streams, administrative credentials, source code, case files and anything with a
              retention rule attached. Those sessions are recorded in the same capture as everything else, and they are
              the ones still worth reading in 2040.
            </p>
            <p>
              Turning post-quantum key exchange on at the gateway does not upgrade a client that cannot speak it, and it
              does not touch certificates, signing keys or firmware. Those are separate projects on separate clocks.
            </p>
          </div>
          {/* The drawing belongs to the honesty block, not to a
              capability section: it exists to show the leg we do not
              control. A figure of an end-to-end quantum-safe path
              would be a figure of a migration nobody has finished. */}
          <figure className="izpq-fig iz-reveal iz-block-top">
            <PqcChips items={LEGS_CHIPS} />
            <PqcTwoLegs />
            <figcaption className="izpq-fig-cap">
              The leg between your people and the gateway is the one that moves first. The leg from there to your own
              systems keeps whatever those systems already accept, which is why the inventory below covers both.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------------- INSTASAFE — gated ---------------- */}
      <section className="iz-section iz-sec--open" id="instasafe">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">InstaSafe</span>
            <h2 className="iz-h2">
              InstaSafe negotiates its key exchange rather than <em>hard-coding it</em>.
            </h2>
            <p className="iz-lead">
              An InstaSafe tunnel agrees its key exchange per connection, against a list the gateway accepts. That is
              the property this whole migration depends on: a stronger exchange can be added, preferred and then
              required without changing the transport, and clients that cannot yet speak it keep connecting while you
              work through them.
            </p>
          </div>

          {/* MEMBERSHIP, NOT A BADGE WALL. One line, in the section
              where the reader is deciding whether we know what we are
              talking about. The PKI Consortium is where the migration
              guidance and the interoperability testing for this
              transition are worked out in public, and being in that
              room is a different claim from having a feature. It sits
              above the gated block on purpose: while the specifics are
              withheld, this is the evidence the section has. */}
          <div className="izpq-member iz-reveal iz-block-top">
            <span className="izpq-member-k">Where we stand</span>
            <p>
              InstaSafe is a member of the{" "}
              <a href="https://pkic.org/" target="_blank" rel="noreferrer">
                PKI Consortium
              </a>
              , where the post-quantum migration guidance, the certificate work and the interoperability testing behind
              this transition are done in the open. The dates above are not something we read about afterwards.
            </p>
          </div>

          {INSTASAFE_PQC.cleared ? (
            <div className="izpq-spec iz-reveal iz-block-top">
              {INSTASAFE_PQC.specs.map((s) => (
                <div key={s.label} className="izpq-spec-row">
                  <span className="izpq-spec-k">{s.label}</span>
                  <span className="izpq-spec-v">{s.value}</span>
                </div>
              ))}
              {INSTASAFE_PQC.confirmedAgainst && (
                <p className="izpq-spec-note">Confirmed against {INSTASAFE_PQC.confirmedAgainst}.</p>
              )}
            </div>
          ) : (
            /* WHILE THE FLAG IS FALSE this is what the section says: the
               protocol-level truth above, and an invitation to ask about
               the build. No version numbers, no group names, no "already
               supports". See pqc-data.ts. */
            <div className="izpq-aside iz-reveal iz-block-top">
              <p>
                The specifics for your deployment — which key-exchange groups your gateway accepts today, what your
                client builds can negotiate, and what it takes to prefer or require a hybrid exchange — depend on the
                version you are running and on which clients your people use. We will go through your configuration with
                you rather than publish a number here that is wrong for half our customers.
              </p>
              <p className="izpq-aside-cta">
                <a href="/book-a-demo/" className="iz-btn iz-btn-pri" data-cta="pqc_config">
                  Go through your configuration <Arrow />
                </a>
              </p>
            </div>
          )}

          {/* OUTSIDE THE FLAG, because it is true either way. What the
              posture above describes is one gateway setting; turning it
              into a programme across an estate — gateways, TLS
              termination, IdP and device certificates, internal CAs —
              is a different piece of work, and it is written down rather
              than described on a call. This line sat inside the
              uncleared branch at first and silently disappeared the
              moment the posture was cleared; the conditional holds the
              SPEC, not everything after it. */}
          <p className="izpq-start-cta iz-reveal">
            Across the whole access and identity estate rather than one gateway, the scope of the work is set out in{" "}
            <a href="/blog/instasafe-crypto-agility-services/" data-cta="pqc_blog_inline">
              InstaSafe Crypto-Agility Services
            </a>
            .
          </p>
        </div>
      </section>

      {/* ---------------- THE DATES ---------------- */}
      <section className="iz-section iz-sec--railed" id="dates">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">The dates</span>
            <h2 className="iz-h2">
              The dates you will be <em>held to</em>.
            </h2>
            <p className="iz-lead">
              Every published roadmap has the same two-stage shape: the old algorithms are deprecated, then they are
              disallowed. Procurement language lands first, which is why these dates start showing up in tenders years
              before they bind anybody.
            </p>
          </div>
          <div className="izpq-table iz-reveal iz-block-top">
            {MANDATES.map((m) => (
              <div key={m.who} className="izpq-row izpq-row--wide">
                <span className="izpq-row-k">{m.who}</span>
                <span className="izpq-row-v" data-tone="doc">
                  {m.doc}
                </span>
                <p className="izpq-row-d">
                  <strong>{m.dates}.</strong> {m.scope}
                </p>
              </div>
            ))}
          </div>

          {/* The week the timetable moved, stated so that a reader who
              has already read the official releases finds nothing here
              to argue with. */}
          <div className="izpq-events iz-reveal iz-block-top">
            <h3 className="izpq-events-h">What changed in December 2026</h3>
            {DECEMBER.map((e) => (
              <div key={e.when} className="izpq-event">
                <span className="izpq-event-w">{e.when}</span>
                <p>{e.what}</p>
              </div>
            ))}
          </div>

          {/* INDIA IS NOT IN THE TABLE ABOVE, AND THAT IS THE POINT.
              The DST roadmap is advisory, with enforcement left to the
              sector regulators — so it is not a date anyone is held to
              in the sense this section means, and putting it in the
              table would overstate it. It still governs what an Indian
              buyer is asked for in a tender, which is why it gets a
              line of its own and a post that reads it properly. */}
          <p className="izpq-start-cta iz-reveal">
            India sets its milestones through the Department of Science and Technology rather than through a binding
            mandate, so it is read differently:{" "}
            <a
              href="/blog/indias-dst-quantum-safe-roadmap-what-the-2027-2033-milestones-mean-for-access-infrastructure/"
              data-cta="pqc_blog_inline"
            >
              what the 2027 to 2033 milestones mean for access infrastructure
            </a>
            .
          </p>
        </div>
      </section>

      {/* ---------------- WHERE TO START ---------------- */}
      <section className="iz-section iz-sec--open" id="start">
        <div className="iz-wrap">
          <div className="iz-reveal iz-headblock">
            <span className="iz-ey">Where to start</span>
            <h2 className="iz-h2">
              Start with the inventory, <em>not the cutover</em>.
            </h2>
            <p className="iz-lead">
              Programmes stall here, and not because the algorithms are hard. Cryptography is hidden, hard-coded and
              unowned across most estates, so the work that looks administrative is the work that decides whether any of
              the rest can happen.
            </p>
          </div>
          <ol className="izpq-steps iz-reveal iz-block-top">
            {STEPS.map((s) => (
              <li key={s.n} className="izpq-step">
                <span className="izpq-step-n">{s.n}</span>
                <div>
                  <h3>{s.head}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          {/* Sits under the sequence rather than over it: the reader
              has just been told the first step is the inventory, and
              this is what that word covers. A constellation, not a
              flowchart — there is no order to these six, and a
              flowchart would claim there was. */}
          <figure className="izpq-fig iz-reveal iz-block-top">
            <PqcChips items={INV_CHIPS} />
            <PqcInventory />
            <figcaption className="izpq-fig-cap">
              Six places public-key cryptography is already running in most estates — and each one hides more: firmware
              and code signing under the keys, MTU and handshake size under the middleboxes. The algorithms are the
              easy part; finishing the list is the step programmes stall on.
            </figcaption>
          </figure>
          <p className="izpq-start-cta iz-reveal">
            What the inventory records, and what a machine-readable CBOM adds to it, is set out in{" "}
            <a
              href="/blog/cryptographic-inventory-and-the-cbom-the-practical-foundation-for-post-quantum-readiness/"
              data-cta="pqc_blog_inline"
            >
              cryptographic inventory and the CBOM
            </a>
            .
          </p>
          <p className="izpq-start-cta iz-reveal">
            Already want a reading on what of yours is reachable from the internet?{" "}
            <a href="/research/exposure-check/">Run the exposure check</a>, which looks at what a stranger can see of
            your domain today.
          </p>
        </div>
      </section>

      {/* ---------------- OUTCOMES ---------------- */}
      <div className="iz-reveal">
        <IzOutcomes
          side="right"
          tag="What changes"
          title={["The recording", "opens to", "nothing."]}
          accentFrom={1}
          sub="A migration that can be done in the order you choose, on the clients you already have, and shown to an auditor afterwards."
          artifact={KexLedger}
          outcomes={[
            {
              Icon: Key,
              title: "The handshake changes, the protocol does not",
              body: "Key exchange is negotiated per connection. A stronger method is added to the accepted list, preferred, then required — without a new protocol or a forklift.",
            },
            {
              Icon: ShieldCheck,
              title: "A captured session stays shut",
              body: "Hybrid mixes a classical secret and an ML-KEM secret into the same session key. A recording made today opens only if both are broken.",
            },
            {
              Icon: Clock,
              title: "You can show what each session used",
              body: "Every connection logs the group it negotiated, so you can tell which teams are still on the classical path before you require the new one.",
            },
          ]}
        />
      </div>

      {/* ---------------- FAQ ---------------- */}
      <section className="iz-section iz-sec--open" id="faq">
        <div className="iz-wrap">
          <ChatFaq
            items={PQC_FAQ}
            eyebrow="Questions"
            heading="The questions that come up first"
            sub="Asked by the people who have to write the answer down for a board paper."
          />
        </div>
      </section>

      {/* ---------------- FURTHER READING ----------------

          This page is the pillar: it has to answer "what is harvest
          now, decrypt later" and "what do we do about it" in one
          place, and every extra paragraph of arithmetic or standards
          detail makes it worse at that job. Everything below is a
          question that deserved its own page and pulls its own search.

          LIVE SLUGS SINCE 21 DECEMBER 2026. The hrefs pointed at the
          blog index while the posts were being written; they now point
          at the posts. Each of these is also linked inline from the
          section it belongs to — see PQC_POSTS in pqc-data.ts. */}
      <section className="iz-section iz-sec--railed" id="reading">
        <div className="iz-wrap">
          <div className="iz-headblock iz-reveal">
            <span className="iz-ey">Further reading</span>
            <h2 className="iz-h2">
              The detail that does not belong <em>on this page</em>.
            </h2>
            <p className="iz-sub">
              Written to go deeper than a page like this should: the ground in plain words, what it means for the
              remote access you already have, the inventory the work starts with, how India sets its milestones, and
              what we do about it with you.
            </p>
          </div>
          <ul className="izpq-reading iz-reveal iz-block-top">
            {PQC_POSTS.map((post) => (
              <li key={post.slug} className="izpq-read">
                <a className="izpq-read-a" href={post.href} data-slug={post.slug} data-cta="pqc_blog">
                  <span className="izpq-read-k">{post.kicker}</span>
                  <span className="izpq-read-t">{post.title}</span>
                  <span className="izpq-read-d">{post.deck}</span>
                  <span className="izpq-read-go">
                    Read it <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="iz-wrap">
        <IzRelatedRail
          label="Related"
          links={[
            {
              kind: "resource",
              title: "Exposure check",
              href: "/research/exposure-check/",
              desc: "What a stranger can see of your domain today, before any of this.",
            },
            {
              kind: "platform",
              title: "Zero Trust Network Access",
              href: "/zero-trust-network-access/",
              desc: "The tunnel this key exchange sits inside, and what decides who gets one.",
            },
            {
              kind: "solution",
              title: "VPN alternative",
              href: "/vpn-alternative/",
              desc: "Why the concentrator is the thing to replace, not the thing to upgrade.",
            },
          ]}
        />
      </div>

      <IzFinalCta
        eyebrow="Post-quantum readiness"
        title="Find out what your tunnels negotiate today"
        sub="Bring your gateway version and a client build. We will read the handshake with you and tell you what has to move first."
        secondaryLabel="Run the exposure check"
        secondaryHref="/research/exposure-check/"
      />

      <IzFooterGrid />
    </div>
  );
}
