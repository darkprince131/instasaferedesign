"use client";

import { useEffect, useState } from "react";

import { izFontVars } from "@/lib/iz-fonts";

import { ExposureCheck } from "./ExposureCheck";
import {
  DATA_PROMISE,
  DEMO,
  ENVELOPE,
  FIX,
  LESSON,
  METHOD,
  NAV,
  NUMBERS,
  SOURCES,
  VERDICT_CARDS,
} from "./exposure-copy";

/* ============================================================
   /research/exposure-check — the page around the tool.

   A RESEARCH PAGE, NOT A PRODUCT PAGE. It carries its own left rail and
   a short footer rather than the site nav and footer grid: this is the
   first of a series (see §12 of the brief — the next edge CVE gets a
   copy of this page with the framing rewritten and the wordlist
   narrowed), and a page that depends on the site's furniture cannot be
   copied in two days.

   DARK, FIXED. The design language here is near-black plus one orange,
   which is `.iz[data-theme="dark"]` exactly. No theme toggle: the
   terminal result is the centre of the page and it reads as a terminal.

   WHAT THE COPY IS NOT ALLOWED TO DO. Call this attack-surface
   management, imply InstaSafe sells ASM, imply the tool demos the
   product, or assert that any checked host is vulnerable. Every section
   below holds that line, and the trademark line at the foot of the
   sources says it once more in plain words.
   ============================================================ */

export function ExposurePage() {
  const [active, setActive] = useState<string>(NAV[0].id);

  /* Scrollspy. IntersectionObserver rather than a scroll handler reading
     offsetTop: the sections here are tall enough that "whichever section
     last crossed the line" is the behaviour wanted, and an observer gives
     it without running on every frame. */
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        }
        let best = active;
        let bestRatio = 0;
        for (const n of NAV) {
          const r = seen.get(n.id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = n.id;
          }
        }
        if (bestRatio > 0) setActive(best);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: [0, 0.2, 0.5, 1] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
    /* `active` is read only as a fallback when nothing intersects, so it
       deliberately does not re-create the observer. */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`iz xc iz-bd-macro ${izFontVars}`}
      data-theme="dark"
      data-system="orange"
    >
      <nav className="xc-nav" aria-label="On this page">
        <div>
          <div className="xc-brand">
            <b>InstaSafe</b> · Research
          </div>
          <div className="xc-wordmark">
            Exposure<em>Check</em>
          </div>
        </div>
        <ul className="xc-navlist">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={active === n.id ? "on" : undefined}
                aria-current={active === n.id ? "true" : undefined}
              >
                <span className="n">{n.n}</span>
                <span className="t">{n.t}</span>
                <span className="s">{n.s}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="xc-navfoot">Passive check · Nothing exploited</div>
      </nav>

      <main className="xc-main">
        {/* 00 — the tool */}
        <section id="check" className="xc-sec iz-bd-bloom">
          <div className="xc-tag">
            <span>
              <i />
              Passive reconnaissance
            </span>
            <span>
              <i />
              No signup
            </span>
            <span>
              <i />
              ~10 seconds
            </span>
          </div>

          <h1 className="xc-h1">
            What of yours is on the <em>public internet</em>?
          </h1>
          <p className="xc-lede">
            Your VPN portal. Your webmail. Your admin console. If your staff can
            reach them from a coffee shop, so can every scanner on earth — and
            scanners never stop looking.
          </p>

          <ExposureCheck />

          <p className="xc-note">
            We resolve the hostnames remote-access infrastructure is
            conventionally published under, drop anything that turns out to be
            somebody else&rsquo;s SaaS, cross-check certificate transparency
            logs, and send <strong>one ordinary GET request</strong> to each
            live host — the same request your browser makes. {ENVELOPE}
          </p>
        </section>

        {/* 01 — why this matters */}
        <section id="numbers" className="xc-sec">
          <div className="iz-ey">Why this matters</div>
          <h2 className="xc-h2">Four numbers from one campaign.</h2>
          <p>
            In June 2026, researchers published their findings on{" "}
            <strong>FortiBleed</strong> — a credential-harvesting operation
            against internet-facing Fortinet firewalls and SSL-VPN gateways.
          </p>
          <div className="xc-nums">
            {NUMBERS.map((n) => (
              <div className="xc-num" key={n.k}>
                <div className="k">{n.k}</div>
                <div className="v">{n.v}</div>
                <div className="d">{n.d}</div>
              </div>
            ))}
          </div>
          <div className="xc-callout">
            <p>
              Fortinet&rsquo;s own position was that this was not a new
              vulnerability in their product.{" "}
              <strong>They were right — and that is exactly the problem.</strong>{" "}
              Nothing was broken. The gateways did precisely what they were built
              to do: accept a connection from anywhere and ask for a password.
            </p>
          </div>
        </section>

        {/* 02 — the lesson */}
        <section id="lesson" className="xc-sec">
          <div className="iz-ey">The lesson</div>
          <h2 className="xc-h2">Patching was never going to fix this.</h2>
          <p>
            Every patch cycle assumes the same model: a flaw exists, a fix ships,
            you apply it, you are safe until the next one. That model works for
            software defects. It does nothing about the thing underneath.
          </p>
          <p>
            A VPN concentrator, an Exchange front-end, an RD Web portal — each
            one is a door with a public address. Patching makes the door
            stronger. It does not make the door <strong>invisible</strong>, and
            it never stops the knocking.
          </p>
          <ul className="xc-plain">
            {LESSON.map((l) => (
              <li key={l.h}>
                <strong>{l.h}</strong> {l.p}
              </li>
            ))}
          </ul>
          <div className="xc-callout">
            <p>
              The organisations that came through FortiBleed intact were not the
              ones that patched fastest. They were the ones with{" "}
              <strong>nothing to find</strong>.
            </p>
          </div>
        </section>

        {/* 03 — method */}
        <section id="method" className="xc-sec">
          <div className="iz-ey">Method</div>
          <h2 className="xc-h2">Exactly what this tool does.</h2>
          <p>
            We publish the method in full, because a security tool that will not
            explain itself should not be trusted with your domain.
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
        </section>

        {/* 04 — verdicts */}
        <section id="reading" className="xc-sec">
          <div className="iz-ey">Verdicts</div>
          <h2 className="xc-h2">Reading your result.</h2>
          <p>
            Every finding also carries one more thing: what we can honestly claim
            about it. Some of what this tool finds, Zero Trust access removes
            outright. Some of it depends on who signs in there. And some of it
            has to stay public to work at all — we say which is which, including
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
              A clean result from a tool that sends one request per host is a
              weak signal, and we would rather say so than sell you false
              comfort. An attacker with a week and no rules will find things we
              will not.
            </p>
          </div>
        </section>

        {/* 05 — the fix */}
        <section id="fix" className="xc-sec">
          <div className="iz-ey">The actual fix</div>
          <h2 className="xc-h2">Make them unreachable.</h2>
          <p>
            There is only one durable answer to a door with a public address, and
            it is not a stronger door. It is <strong>no door</strong>.
          </p>
          <p>
            Zero Trust Network Access inverts the model. Instead of publishing a
            gateway and letting the internet knock, nothing listens on a public
            address at all. A lightweight connector sitting beside your
            applications makes an <strong>outbound</strong> connection to the
            control plane. There is no inbound port, so there is nothing to scan,
            nothing to enumerate, and nothing to credential-stuff.
          </p>
          <ul className="xc-plain">
            {FIX.map((f) => (
              <li key={f.h}>
                <strong>{f.h}</strong> {f.p}
              </li>
            ))}
          </ul>
          <div className="xc-cta">
            <h3>The surfaces this tool just found can stop existing.</h3>
            <p>
              InstaSafe ZTNA has been replacing internet-facing VPN and
              remote-access infrastructure for enterprises since 2012. We will
              walk your result line by line and show you what each one looks like
              once it is behind Zero Trust access.
            </p>
            <div className="xc-btns">
              <a
                className="iz-btn iz-btn-pri"
                href={DEMO}
                data-cta="exposure_check_fix"
              >
                Book a walkthrough
              </a>
              <a className="iz-btn iz-btn-ghost" href="#talk">
                Ask a question first
              </a>
            </div>
          </div>
        </section>

        {/* 06 — contact */}
        <section id="talk" className="xc-sec">
          <div className="iz-ey">Contact</div>
          <h2 className="xc-h2">Map the whole estate.</h2>
          <p>
            This page checks one domain from the outside. Most organisations have
            several domains, acquired subsidiaries nobody has audited, and
            infrastructure that predates whoever is currently responsible for it.
          </p>
          <p>
            If you want the full picture — every domain, every surface, and a
            concrete migration path off the ones that should not be public — talk
            to our team. We reply within one business day.
          </p>
          <div className="xc-btns">
            <a
              className="iz-btn iz-btn-pri"
              href={DEMO}
              data-cta="exposure_check_talk"
            >
              Talk to our team
            </a>
            <a className="iz-btn iz-btn-ghost" href="#check">
              Back to the checker
            </a>
          </div>
        </section>

        {/* 07 — sources */}
        <section id="sources" className="xc-sec">
          <div className="iz-ey">References</div>
          <h2 className="xc-h2">Sources.</h2>
          <p>
            Figures on this page come from published research. Follow them and
            check our reading of them.
          </p>
          <ul className="xc-src">
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener">
                  {s.t}
                </a>
                <span className="who">{s.who}</span>
              </li>
            ))}
          </ul>
          <p className="xc-fineprint">
            Vendor and product names are trademarks of their respective owners
            and are used here to identify publicly reachable services. Nothing on
            this page asserts that any named product is vulnerable.
          </p>
        </section>
      </main>

      <footer className="xc-foot">
        <span>InstaSafe · Zero Trust Network Access</span>
        <span>
          <a href="#check">Back to the checker</a> ·{" "}
          <a href="https://www.instasafe.com/">instasafe.com</a>
        </span>
      </footer>
    </div>
  );
}
