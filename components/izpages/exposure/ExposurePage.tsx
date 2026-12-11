"use client";

import { useEffect, useState } from "react";

import { IzAnswerStrip } from "@/components/home2/IzAnswerStrip";
import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { IzDocNav } from "@/components/izpages/solutions/IzDocNav";
import { MechanismEmblem } from "@/components/dev/MechanismEmblem";
import { IzWalkthroughDial } from "@/components/scaffold/IzWalkthroughDial";
import { IzAnswerArt } from "@/components/izanswer/IzAnswerArt";
import { AnswerPatchedDoor } from "@/components/izanswer/AnswerPatchedDoor";
import { izFontVars } from "@/lib/iz-fonts";

import { ExposureCheck } from "./ExposureCheck";
import {
  CAVEAT,
  DATA_PROMISE,
  DEMO,
  DOOR,
  ENVELOPE,
  FIX,
  METHOD,
  NAV,
  NOVEMBER,
  OCTOBER,
  RACE_NUMBERS,
  SOURCES,
  SPINE,
  TECH,
  VERDICT_CARDS,
} from "./exposure-copy";
import { trackCta, useDemoHref } from "./exposure-track";

/* ============================================================
   /research/exposure-check — the page around the tool.

   IT IS A PAGE OF THE SITE. An earlier cut carried its own fixed left
   rail, its own wordmark and a two-line footer, on the argument that a
   research page copied to a new path in two days should not depend on
   the site's furniture. On the screen that argument lost: with no nav
   bar and a rail nobody else has, the page read as a different product
   that happened to share a typeface. It now runs the real IzNav, the
   real IzSideNav scroll rail and the real IzFooterGrid, which is both
   the shorter file and the thing a visitor expects — the next edge CVE
   copies the sections, which is where the work actually is.

   THEME FOLLOWS THE SITE. `paper` by default, sharing Home2's
   `is-theme` key, so arriving from any other page keeps the theme the
   visitor already chose. The terminal result reads as a terminal in
   either one: it is built from --bg-2, --line and the mono stack, not
   from hardcoded near-black.

   THE CAMPAIGN FRAME IS "A PATCHED DOOR IS STILL A DOOR."
   Not "you cannot attack what you cannot see" — that sentence belongs
   to Zscaler, whose CEO ran it verbatim a month ago, and running it now
   would make us look derivative of the largest vendor in our own
   category. The idea survives; the sentence is ours. The four-beat
   argument and the caveat that has to travel with it are documented in
   exposure-copy.ts.

   TWO REGISTERS, PAIRED. Every section reads straight through in plain
   English, and carries a collapsed technical panel with the figures,
   the dates and the engine's real limits. The non-technical buyer is
   not made to wade, and the sceptical network lead is one click from
   everything they will want to argue with. A pre-sales rep has to be
   able to read either register aloud and be right.

   WHAT THE COPY IS NOT ALLOWED TO DO. Call this attack-surface
   management, imply InstaSafe sells ASM, imply the tool demos the
   product, or assert that any checked host is vulnerable. Every section
   below holds that line, and the trademark line at the foot of the
   sources says it once more in plain words.
   ============================================================ */

type Verdict = "exposed" | "clean" | "unconfirmed";

type Theme = "dark" | "paper";


/* The rail takes the long label, not the short one: IzSideNav shows one
   line per item, and "The tool" / "The numbers" alone say nothing about
   which section they are. */
const RAIL = NAV.map((n) => ({ id: n.id, label: n.t }));

export function ExposurePage() {
  /* Page-scoped, sharing Home2's storage key. */
  const [theme, setTheme] = useState<Theme>("paper");
  useEffect(() => {
    try {
      const t = localStorage.getItem("is-theme");
      if (t === "dark" || t === "paper") setTheme(t);
    } catch {}
  }, []);
  const onThemeChange = (t: Theme) => {
    setTheme(t);
    try {
      localStorage.setItem("is-theme", t);
    } catch {}
  };

  /* Which result the visitor is looking at when they click a CTA. The
     one number that proves or kills the dual-outcome design is CTA
     clicks on the CLEAN path: if checks run and nobody clicks after a
     clean result, the honest copy is not persuading, and the answer is
     to rewrite it rather than to make the result scarier. */
  const [resultState, setResultState] = useState<Verdict | "none">("none");

  /* The technical register, opened for every section at once. A rep
     opening this before a call wants all of it; a visitor reading down
     the page wants none of it until they do. `techOpen` is also part of
     each panel's React key, so flipping it re-mounts the panels with a
     new default and individual toggling still works afterwards. */
  const [techOpen, setTechOpen] = useState(false);

  /* Bare in the HTML, decorated with ?src= once the client is up. */
  const demo = useDemoHref(DEMO);

  /* The scrollspy that used to live here is gone: IzSideNav runs the
     site's own, against the same section ids. Two observers watching one
     set of sections is two chances to disagree about which one is
     current. */

  return (
    <div
      className={`iz xc izso--tech ${izFontVars}`}
      data-theme={theme}
      data-system="orange"
    >
      <IzNav theme={theme} onThemeChange={onThemeChange} />

      {/* The contents rail from the technical solution pages
          (/solutions/secure-access-for-gitlab), not the marketing
          IzSideNav. Same reason those pages use it: somebody who
          arrives at a research page has come for a particular part of
          it — the method, the verdicts, the sources — and the
          structure is the thing they want shown, not hidden behind a
          column of dots. It is fed the same section ids the page's own
          anchors use, so the list and the headings cannot drift. */}
      <IzDocNav items={RAIL} />

      <main className="xc-main">
        {/* the tool */}
        <section id="check" className="xc-sec iz-bd-bloom">
          <div className="xc-tag">
            <span>
              <i />
              One ordinary web request
            </span>
            <span>
              <i />
              No signup
            </span>
            <span>
              <i />
              About ten seconds
            </span>
          </div>

          <h1 className="xc-h1">
            What of yours is on the <em>public internet</em>?
          </h1>
          <p className="xc-lede">
            Your VPN portal. Your webmail. Your admin console. Patched or not,
            each one answers anybody who knocks. This shows you which ones
            answer.
          </p>

          <ExposureCheck onResult={setResultState} />

          <p className="xc-note">
            We look up the names remote access is usually published under, drop
            anything that turns out to be somebody else&rsquo;s SaaS, read the
            public certificate logs, and send{" "}
            <strong>one ordinary GET request</strong> to each live host — the
            same request your browser makes. {ENVELOPE}
          </p>

          <TechToggle open={techOpen} onToggle={setTechOpen} />
          <TechPanel key={`check-${techOpen}`} id="check" open={techOpen} />
        </section>

        {/* the numbers */}
        <section id="race" className="xc-sec">
          <div className="iz-ey">Why this matters</div>
          <h2 className="xc-h2">Patching is losing the race.</h2>
          <p>
            The usual way into a company was a stolen password. This year that
            changed. The most common way in is now a flaw in something the
            company publishes to the internet — and that is usually the box
            staff log in through. The fixing has not kept pace.
          </p>

          <div className="xc-nums">
            {RACE_NUMBERS.map((n) => (
              <div className="xc-num" key={n.k}>
                <div className="k">{n.k}</div>
                <div className="v">{n.v}</div>
                <div className="d">{n.d}</div>
              </div>
            ))}
          </div>

          <div className="xc-callout">
            <p>
              <strong>One caveat that stays in.</strong> {CAVEAT}
            </p>
          </div>

          <TechPanel key={`race-${techOpen}`} id="race" open={techOpen} />
        </section>

        {/* what got listed */}
        <section id="october" className="xc-sec">
          <div className="iz-ey">What got listed</div>
          <h2 className="xc-h2">Three weeks in October.</h2>
          <p>
            Between 27 September and 16 October, CISA added seven
            internet-facing products to its catalogue of flaws attackers are
            already using. Not theoretical. In use. US federal agencies were
            given three days to fix them.
          </p>

          <Kev rows={OCTOBER} caption="Added between 27 September and 16 October 2026" />

          <p>November did not slow down.</p>

          <Kev rows={NOVEMBER} caption="Added during November 2026" />

          <div className="xc-callout">
            <p>
              Three days to fix. <strong>Forty-three days is the median.</strong>{" "}
              Every product on those two lists does the same job: it sits at the
              edge of your network and accepts a connection from anywhere.
            </p>
          </div>

          <TechPanel key={`october-${techOpen}`} id="october" open={techOpen} />
        </section>

        {/* the argument */}
        <section id="door" className="xc-sec">
          <div className="iz-ey">The argument</div>
          <h2 className="xc-h2">{SPINE}</h2>
          <p>
            Patching is real work and you do it. It keeps the door strong. It
            does not make the door <strong>invisible</strong>, and it does not
            stop the knocking.
          </p>
          <p>
            A VPN concentrator, an Exchange front-end, an RD Web portal: each
            one is a door with a public address.
          </p>
          {/* THE SITE'S OWN EXPLAINER BLOCK, not a list unique to this
              page. IzAnswerStrip is what every "what is X?" section on
              the site is built from, and the drawing in its proof
              column carries the argument the prose just made: one
              gateway, three states, and the only thing that changes
              between the first two is the lock. */}
          {/* THE FIGURE IS FULL WIDTH, NOT IN THE PROOF COLUMN. The
              strip's sticky art slot is 401px on this page's measure,
              which is narrow enough to trip answers.css's phone floor
              and far too narrow for three panels meant to be compared
              side by side. The copy keeps the component; the drawing
              gets the width it needs to be read. */}
          <IzAnswerStrip
            variant="band"
            question="Why does patching not close it?"
            answer="Because patching and reachability are two different properties of the same host. A patch changes what an attacker can do once they reach the door. It does not change who can reach it, and the next flaw starts the clock again."
            points={DOOR.map((l) => ({ title: l.h, body: l.p }))}
          />

          {/* IzAnswerArt IS THE REVEAL SIGNAL, not decoration.
              illustrations.css hides every `.iz-art` child by default
              because the outcomes shell restores it with `.izo.in`; an
              answer-art outside that shell needs `.izans-art.in` or it
              renders as an empty box. A bare <figure> here shipped a
              blank rectangle on desktop and only looked fine on a
              phone, where the reduced-motion branch shows everything. */}
          <figure className="xc-fig">
            <IzAnswerArt>
              <AnswerPatchedDoor />
            </IzAnswerArt>
          </figure>

          <div className="xc-callout">
            <p>
              The organisations that sat out October&rsquo;s listings were not
              the ones that patched fastest. They were the ones with{" "}
              <strong>nothing listening on a public address</strong>.
            </p>
          </div>

          <TechPanel key={`door-${techOpen}`} id="door" open={techOpen} />
        </section>

        {/* method */}
        <section id="method" className="xc-sec">
          <div className="iz-ey">Method</div>
          <h2 className="xc-h2">Exactly what this tool does.</h2>
          <p>
            A security tool that will not explain itself should not be trusted
            with your domain. So here is all of it.
          </p>
          <dl className="xc-rows">
            {METHOD.map((m) => (
              <div className="xc-row" key={m.step}>
                <dt>{m.step}</dt>
                <dd>
                  <b>{m.h}</b> {m.p}
                </dd>
              </div>
            ))}
          </dl>
          <div className="xc-callout">
            <p>
              <strong>
                What this tool will never tell you is that you are vulnerable.
              </strong>{" "}
              We report what is reachable and what it appears to be. We do not
              test for flaws, we do not claim a CVE applies to you, and we never
              send anything a vulnerability scanner would send. Reachability is
              the finding.
            </p>
          </div>
          <p className="xc-fineprint">
            Our requests identify themselves as{" "}
            <code>InstaSafe-Exposure-Check/1.0</code> with a contact address, and
            they only ever ask for the root path. Rate limited per visitor.{" "}
            {DATA_PROMISE}
          </p>

          <TechPanel key={`method-${techOpen}`} id="method" open={techOpen} />
        </section>

        {/* verdicts */}
        <section id="reading" className="xc-sec">
          <div className="iz-ey">Verdicts</div>
          <h2 className="xc-h2">Reading your result.</h2>
          <p>
            Every finding also carries one more thing: what we can honestly
            claim about it. Some of what this tool finds can come off the
            internet. Some depends on who signs in there. Some is meant to be
            public and should stay that way. We say which is which, including
            the ones we cannot help with.
          </p>
          <div className="xc-cards">
            {VERDICT_CARDS.map((c) => (
              <div className="xc-card" key={c.ix}>
                <div className="ix">{c.ix}</div>
                <h3>{c.h}</h3>
                <p>{c.p}</p>
              </div>
            ))}
          </div>
          <div className="xc-callout">
            <p>
              A clean result from one request per host is a weak signal, and we
              would rather say so than sell you false comfort. An attacker with
              a week and no rules will find things we will not.
            </p>
          </div>

          <TechPanel key={`reading-${techOpen}`} id="reading" open={techOpen} />
        </section>

        {/* the fix */}
        <section id="fix" className="xc-sec">
          <div className="iz-ey">The fix</div>
          <h2 className="xc-h2">Make them unreachable.</h2>
          <p>
            The answer to a door with a public address is not a stronger door.
            It is <strong>no door</strong>.
          </p>
          <p>
            A connector sitting beside your applications dials{" "}
            <strong>out</strong>. Nothing listens on a public address. There is
            no inbound port to scan, nothing to enumerate, and nothing to
            credential-stuff.
          </p>
          <ul className="xc-plain">
            {FIX.map((f) => (
              <li key={f.h}>
                <strong>{f.h}</strong> {f.p}
              </li>
            ))}
          </ul>
          {/* THE CLOSING BANDS GET THE ART, not another beige box.
              These two blocks were a heading, a paragraph and two
              buttons on an empty half-wrap — the plainest thing on the
              page, closing it. Both take components the site already
              ships rather than anything drawn for here: the stopwatch
              face that every "book a walkthrough" band uses, and the
              movement from the platform hub's engine band. */}
          <div className="xc-cta xc-split">
            <div className="xc-split-t">
              <h3>Take what you just found off the internet.</h3>
              <p>
                InstaSafe has been replacing internet-facing VPN and
                remote-access infrastructure for enterprises since 2012. We
                will walk your result line by line and show you what each host
                looks like behind Zero Trust access &mdash; and say plainly
                which ones have to stay public.
              </p>
              <div className="xc-btns">
                <a
                  className="iz-btn iz-btn-pri"
                  href={demo}
                  data-cta="exposure_check_fix"
                  onClick={() => trackCta("fix", resultState)}
                >
                  Book a walkthrough
                </a>
                <a className="iz-btn iz-btn-ghost" href="#talk">
                  Ask a question first
                </a>
              </div>
            </div>
            <div className="xc-split-a">
              <IzWalkthroughDial />
            </div>
          </div>
        </section>

        {/* contact */}
        <section id="talk" className="xc-sec">
          <div className="iz-ey">Contact</div>
          <div className="xc-split xc-split--bare">
            <div className="xc-split-t">
          <h2 className="xc-h2">Map the whole estate.</h2>
          <p>
            This page checks one domain from the outside. Most organisations have
            several domains, acquired subsidiaries nobody has audited, and
            infrastructure that predates whoever is currently responsible for it.
          </p>
          <p>
            Want the full picture — every domain, every surface, and a route off
            the ones that should not be public? Talk to our team. We reply
            within one business day.
          </p>
          <div className="xc-btns">
            <a
              className="iz-btn iz-btn-pri"
              href={demo}
              data-cta="exposure_check_talk"
              onClick={() => trackCta("talk", resultState)}
            >
              Talk to our team
            </a>
            <a className="iz-btn iz-btn-ghost" href="#check">
              Back to the checker
            </a>
          </div>
            </div>
            <div className="xc-split-a">
              <MechanismEmblem size={400} beat={1.2} />
            </div>
          </div>
        </section>

        {/* references */}
        <section id="sources" className="xc-sec">
          <div className="iz-ey">References</div>
          <h2 className="xc-h2">Sources.</h2>
          <p>
            Every figure on this page carries a source and a date. Follow them
            and check our reading.
          </p>
          <ul className="xc-src">
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a
                  className="xc-ext"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.t}
                  <span className="xc-ext-mark" aria-hidden="true">
                    &#8599;
                  </span>
                  <span className="xc-sr">(opens on {hostOf(s.href)})</span>
                </a>
                <span className="who">
                  {hostOf(s.href)} &middot; {s.who}
                </span>
              </li>
            ))}
          </ul>
          <p className="xc-fineprint">
            Vendor and product names are trademarks of their respective owners
            and are used here to identify publicly reachable services. A product
            named above was added to CISA&rsquo;s Known Exploited Vulnerabilities
            catalogue on the date given, which is a matter of public record.
            Nothing on this page asserts that any named product, or any host
            belonging to anyone who uses this tool, is vulnerable.
          </p>
        </section>
      </main>

      <IzFooterGrid />
    </div>
  );
}

/* ------------------------------------------------------------
   THE TECHNICAL REGISTER.

   Collapsed by design. The plain-English read has to be unbroken for
   the buyer who is not going to argue about DBIR denominators, and the
   detail has to be one click away for the network lead who is. A
   <details> keeps the content in the DOM, so it is still on the page
   for a crawler and for anyone searching the text.
   ------------------------------------------------------------ */
/* THE READER SHOULD KNOW WHERE A LINK GOES BEFORE THEY TAKE IT. Every
   outbound link on this page is a citation, and a citation that does
   not name its publisher is asking to be taken on trust — which is the
   opposite of what the sources section is for. The host goes in the
   visible line, the arrow marks that the link leaves the site, and the
   screen-reader text says so in words. */
function hostOf(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return "external link";
  }
}

function TechPanel({ id, open }: { id: string; open: boolean }) {
  const t = TECH[id];
  if (!t) return null;
  return (
    <details className="xc-tech" open={open}>
      <summary>
        <span className="xc-tech-tag">Technical</span>
        <span className="xc-tech-sum">{t.sum}</span>
      </summary>
      <dl className="xc-tech-rows">
        {t.rows.map((r) => (
          <div className="xc-tech-row" key={r.dt}>
            <dt>{r.dt}</dt>
            <dd>{r.dd}</dd>
          </div>
        ))}
      </dl>
      {t.note && <p className="xc-tech-note">{t.note}</p>}
    </details>
  );
}

function TechToggle({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      className="xc-tech-all"
      aria-pressed={open}
      onClick={() => onToggle(!open)}
    >
      {open
        ? "Hide the technical detail"
        : "Show the technical detail on every section"}
    </button>
  );
}

/* The KEV listings. Dates and product names as fact, nothing about any
   vendor beyond what the catalogue itself records: half the people
   reading this own one of these boxes, and defensiveness loses them. */
function Kev({
  rows,
  caption,
}: {
  rows: readonly { when: string; product: string; what: string }[];
  caption: string;
}) {
  return (
    <div className="xc-kev-wrap">
      <table className="xc-kev">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Listed</th>
            <th scope="col">Product</th>
            <th scope="col">What it is</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.product}>
              <td className="when">{r.when}</td>
              <td className="product">{r.product}</td>
              <td className="what">{r.what}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
