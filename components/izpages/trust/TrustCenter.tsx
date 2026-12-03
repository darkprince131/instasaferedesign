"use client";

import { ArrowUpRight, CheckCircle, LockSimple } from "@phosphor-icons/react";

import { BookCard } from "@/components/home2/BookCard";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { DocPlate } from "@/components/izresources/BookCoverArt";
import { MechanismEmblem } from "@/components/dev/MechanismEmblem";
import { AwardWall } from "@/components/izpages/about/AwardWall";

import { Disclosure } from "./TrustBlocks";
import {
  CONTROLS,
  DOCS,
  FAQ,
  FRAMEWORKS,
  FRAMEWORK_NOTE,
  LEGAL,
  MARKS,
  PAGE_UPDATED,
  SECURITY_MAILBOX,
  SECURITY_OWNER,
  SUBPROCESSOR_NOTE,
  requestHref,
  type TrustDoc,
} from "./trust-data";

import "./trustcenter.css";

/* ============================================================
   TrustCenter — the /security page as a trust centre, not an essay.

   WHY THIS SHAPE. The prose version of this page was accurate and
   unreadable: a security reviewer arrives with a questionnaire open
   and wants to tick lines, not read an argument. So every control is
   one line, present tense, and the argument stays on the pages that
   are FOR arguing (/why-instasafe-zero-trust, the platform pages),
   which this one links to. What lives here is evidence.

   ▸ ONE PAGE, NOT TABS ◂ it was panelled first (user call, reverted).
   Tabs hide four fifths of the evidence behind a click, and a
   reviewer who wants to print this, Ctrl+F it, or send a colleague a
   link to one line cannot. The rail below is navigation over a single
   document: it scrolls, it does not switch.

   ▸ #disclosure IS LOAD-BEARING ◂
   public/.well-known/security.txt points its Policy: line at
   https://instasafe.com/security/#disclosure. In one flow that anchor
   is simply a section id, which is one more reason this shape is the
   safer one.

   ▸ THE HERO CARRIES THE EMBLEM ◂ MechanismEmblem is the platform
   hub's own engine artwork (IzMechanismBand). It belongs here because
   the trust claim and the mechanism claim are the same claim: the
   thing being audited is the thing in the picture. It is decorative
   — aria-hidden, no information lives only in it — and it is not an
   interaction, so it does not count against the one-signature rule.

   ▸ THE FORM COMES LATER ◂ "Request access" is a mailto for now, by
   decision. At go-live it opens a Zoho web form and the mailbox stays
   underneath it as the fallback. One place to change: `requestHref`
   in trust-data.ts.

   Renders a bare div — the caller owns the gutter.
   ============================================================ */

const NAV: { id: string; label: string }[] = [
  { id: "certifications", label: "Certifications" },
  { id: "controls", label: "Controls" },
  { id: "documents", label: "Documents" },
  { id: "compliance", label: "Compliance" },
  { id: "recognition", label: "Recognition" },
  { id: "answers", label: "Answers" },
  { id: "disclosure", label: "Disclosure" },
];

/* ---------------- small shared pieces ---------------- */

function Tick() {
  return <CheckCircle className="iztc-tick" weight="fill" aria-hidden="true" />;
}

function Head({ id, eyebrow, title, sub }: { id: string; eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="iztc-shead">
      <p className="iztc-ey">
        {eyebrow}
        <i aria-hidden="true">_</i>
      </p>
      <h2 id={`${id}-h`}>{title}</h2>
      {sub && <p className="iztc-shead-sub">{sub}</p>}
    </div>
  );
}

/* ---------------- marks ---------------- */

function MarkRow() {
  return (
    <ul className="iztc-marks2">
      {MARKS.map((m) => (
        <li key={m.label} className="iztc-mark2" data-mono={m.mono ? "" : undefined}>
          <span className="iztc-mark2-art" style={{ ["--h" as string]: `${m.h}px` }}>
            {m.file ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={`/logos/compliance/${m.file}`} alt={m.alt} loading="lazy" decoding="async" />
            ) : (
              <b>{m.label}</b>
            )}
          </span>
          <span className="iztc-mark2-name">
            {m.label}
            <Tick />
          </span>
          <span className="iztc-mark2-kind">{m.kind}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- documents ---------------- */

function standing(validUntil?: string): { label: string; state: "valid" | "ask" | "lapsed" } {
  if (!validUntil) return { label: "On request", state: "ask" };
  const until = new Date(validUntil);
  if (Number.isNaN(until.getTime())) return { label: "On request", state: "ask" };
  if (until.getTime() < Date.now()) return { label: "Renewal in progress", state: "lapsed" };
  return { label: "Valid", state: "valid" };
}

function DocShelf() {
  return (
    <ul className="iztc-shelf">
      {DOCS.map((d: TrustDoc) => {
        const s = standing(d.validUntil);
        const href = d.href ?? requestHref(d.title);
        const gated = !d.href;
        return (
          <li key={d.id} className="iztc-shelf-item">
            <BookCard
              variant="headline"
              chapter={d.kind}
              title={d.title}
              subLabel={d.nda ? "Shared under NDA" : d.href ? "Public, no gate" : "On request"}
              coverArt={<DocPlate topic={d.plate} />}
              /* DECORATIVE ONLY. The pocket lip dims the footer line, so
                 nothing a reviewer must read goes here — see `meta`. */
              author="InstaSafe"
              year="→"
              ctaLabel={d.cta}
              href={href}
            />
            <div className="iztc-det">
              {gated && (
                <p className="iztc-pill" data-state={s.state}>
                  {d.nda && (
                    <>
                      <LockSimple weight="fill" aria-hidden="true" />
                      NDA ·{" "}
                    </>
                  )}
                  {s.label}
                </p>
              )}
              <dl>
                {d.meta.map(([k, v]) => (
                  <div key={k} className="iztc-det-row">
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ---------------- the page ---------------- */

export function TrustCenter() {
  /* THE RAIL IS A SHARED COMPONENT NOW. This page used to carry its
     own: a horizontal strip of links under the hero, with an
     IntersectionObserver scroll-spy and a second effect that nudged
     the strip's own scrollLeft so the current item stayed in view on a
     phone. It worked, and it was still the wrong shape — it spent a
     full band of vertical space and read as a second opaque bar under
     the site nav, which is the reasoning written up in IzSideNav
     itself. IzSideNav costs no layout, carries the same seven ids, and
     is the rail every other long page on the site now uses. */

  return (
    <div className="iztc2">
      {/* ---------- hero ---------- */}
      <header className="iztc-hero">
        <div className="iztc-hero-copy">
          <p className="iztc-ey">
            Trust Center
            <i aria-hidden="true">_</i>
          </p>
          <h1 className="iztc-h1">
            Ask us to <em>prove</em> any of it.
          </h1>
          <p className="iztc-hero-sub">
            Our security, privacy and compliance posture in one place: what we are certified to, the controls behind it,
            the frameworks your auditor procures against, and the documents your review needs.
          </p>
          <div className="iztc-hero-cta">
            {/* At go-live this opens the Zoho web form; the mailbox in
                the meta line below stays as the fallback. */}
            <a className="iz-btn iz-btn-pri" href={requestHref("document access")}>
              Request access
              <LockSimple weight="fill" aria-hidden="true" />
            </a>
            <a className="iz-btn iz-btn-ghost" href="#disclosure">
              Report a vulnerability
            </a>
          </div>
          {/* The last-updated line and the security contact used to sit
              here. They belong at the FOOT of the page (iztc-stamp2):
              they are what a reader checks after reading the claims, not
              before, and in the hero they were three lines of small mono
              type competing with the one call to action. */}
        </div>

        {/* The platform hub's engine emblem. Decorative here: the claim
            it carries is made in words in every section below. */}
        <div className="iztc-hero-art" aria-hidden="true">
          <MechanismEmblem className="iztc-emblem" size={400} beat={1.2} />
          <p className="iztc-hero-art-cap">
            <span>identity</span>
            <span>device</span>
            <span>location</span>
            <span>time</span>
            <span>risk</span>
          </p>
        </div>
      </header>

      <IzSideNav items={NAV} />

      {/* ---------- certifications ---------- */}
      <section className="iztc-sec" id="certifications" aria-labelledby="certifications-h">
        <Head
          id="certifications"
          eyebrow="the marks"
          title="Certified, aligned, and checkable."
          sub="An auditor has examined how InstaSafe runs; the standard the product is built to is a public one. Each mark below says which of those two it is, because they are not the same claim."
        />
        <MarkRow />
      </section>

      {/* ---------- controls ---------- */}
      <section className="iztc-sec" id="controls" aria-labelledby="controls-h">
        <Head
          id="controls"
          eyebrow="the controls"
          title="What is actually in place."
          sub="The controls a security questionnaire asks about, stated once each. Architecture controls sit alongside them because on this platform they do the same job: they remove the risk rather than detect it."
        />
        <div className="iztc-ctrlgrid">
          {CONTROLS.map((g) => (
            <div className="iztc-ctrl" key={g.id}>
              <h3>
                {g.title}
                <i aria-hidden="true">|</i>
                <span>{g.items.length} controls</span>
              </h3>
              <ul>
                {g.items.map((t) => (
                  <li key={t}>
                    <Tick />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- documents ---------- */}
      <section className="iztc-sec" id="documents" aria-labelledby="documents-h">
        <Head
          id="documents"
          eyebrow="the paperwork"
          title="The documents your review needs."
          sub="Scope and validity are stated so you know what each one covers. Anything without a date beside it is one we send on request rather than assert here."
        />
        <DocShelf />
      </section>

      {/* ---------- compliance ---------- */}
      <section className="iztc-sec" id="compliance" aria-labelledby="compliance-h">
        <Head
          id="compliance"
          eyebrow="coverage"
          title="Clause by clause."
          sub="The frameworks Indian and global buyers procure against, and what the platform evidences for each."
        />
        <table className="iztc-fw">
          <thead>
            <tr>
              <th scope="col">Framework</th>
              <th scope="col">What the platform evidences</th>
            </tr>
          </thead>
          <tbody>
            {FRAMEWORKS.map((f) => (
              <tr key={f.name}>
                <th scope="row">{f.name}</th>
                <td>{f.evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="iztc-note">{FRAMEWORK_NOTE}</p>

        <h3 className="iztc-sub-h" id="legal">
          Privacy and legal
        </h3>
        <ul className="iztc-legal">
          {LEGAL.map((l) => (
            <li key={l.label}>
              {l.href ? (
                <a href={l.href}>
                  {l.label}
                  <ArrowUpRight weight="bold" aria-hidden="true" />
                </a>
              ) : (
                <b>{l.label}</b>
              )}
              <span>{l.text}</span>
            </li>
          ))}
        </ul>

        <h3 className="iztc-sub-h" id="subprocessors">
          Sub-processors
        </h3>
        <p className="iztc-note">{SUBPROCESSOR_NOTE}</p>
      </section>

      {/* ---------- recognition ----------
          The same wall /about-us carries, from one component. A
          security reviewer and a prospect are asking the same question
          here — has anyone else run this, and did they like it — so
          they get the same artefact rather than two that drift. */}
      <section className="iztc-sec" id="recognition" aria-labelledby="recognition-h">
        <Head
          id="recognition"
          eyebrow="recognition"
          title="Recognised. Season after season."
          sub="Certificates say an auditor examined us. These say customers rated us: fourteen consecutive G2 report seasons, Winter 2022 through Spring 2025, scored on verified customer reviews rather than on a submission we wrote about ourselves."
        />
        {/* the wall's own heading would be a second head in a row */}
        <AwardWall head={false} />
      </section>

      {/* ---------- answers ---------- */}
      <section className="iztc-sec" id="answers" aria-labelledby="answers-h">
        <Head
          id="answers"
          eyebrow="answers"
          title="The questions reviews always ask."
          sub="If yours is not here, the security mailbox answers it."
        />
        <div className="iztc-faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- disclosure ---------- */}
      <section className="iztc-sec" id="disclosure" aria-labelledby="disclosure-h">
        <Head
          id="disclosure"
          eyebrow="responsible disclosure"
          title="Found something? Tell us first."
          sub="Independent researchers are part of keeping this secure. Report privately and we will work it with you."
        />
        <Disclosure />
      </section>

      {/* ---------- the stamp ---------- */}
      <p className="iztc-stamp2">
        <span>Page last updated {PAGE_UPDATED}</span>
        <span>
          Security contact {SECURITY_OWNER} · <a href={`mailto:${SECURITY_MAILBOX}`}>{SECURITY_MAILBOX}</a>
        </span>
      </p>
    </div>
  );
}
