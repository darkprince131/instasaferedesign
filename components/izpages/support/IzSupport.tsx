"use client";

import {
  ArrowUpRight,
  Envelope,
  LifebuoyIcon,
  Phone,
  UsersThreeIcon,
} from "@phosphor-icons/react";
import { useEffect, useState } from "react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { IzMailCompose, type MailLine } from "@/components/izmail/IzMailCompose";
import { izFontVars } from "@/lib/iz-fonts";

import { IzLibMark, type LibMark } from "./IzLibMarks";
import { IzMetaMark } from "./IzMetaMarks";
import { IzRungRise } from "./IzRungRise";
import { IzSeverityMark } from "./IzSeverityMark";

import "./support.css";

/* ============================================================
   /support — where an existing customer goes for help.

   Until now the site had no such page. The support portal was a link in
   the help widget and a line inside the demo form's "already a user"
   branch, which means the only way to find it was to start booking a
   demo. Anyone searching "InstaSafe support" landed on the sales form —
   the same failure /login was built to fix for people who cannot sign in.

   The page front-loads the three real routes: the portal, the mailbox,
   and the phone for when access is down and a queue is not fast enough.
   Below them sits the one thing that decides how fast a person gets
   helped — whether their problem belongs to their own IT helpdesk or to
   us.

   NO HOURS, NO RESPONSE TIMES. Nothing here states an SLA, because the
   contractual one lives in the customer's agreement and a marketing page
   that guesses at it is worse than silence. Add them only from a signed
   support policy.

   Theme boilerplate matches IzFindLogin exactly, including the shared
   `is-theme` storage key.
   ============================================================ */

type Theme = "dark" | "paper";

const PORTAL = "https://support.instasafe.com/portal/en/home";
const SUPPORT_EMAIL = "support@instasafe.com";
/* Supplied by the user 2026-11-26. Rendered spaced, dialled unspaced —
   `tel:` wants E.164 and nothing else. Matches the number already in
   IzBookDemo's support card. */
const HELPLINE_DISPLAY = "+91 844 844 8548";
const HELPLINE_TEL = "+918448448548";

/* What belongs to whom. The customer's own administrators come first on
   purpose: that is the larger share of the traffic and the faster route
   back to work. Same argument the /login FAQ makes, stated once rather
   than six times. */
const SPLIT = [
  {
    tone: "yours" as const,
    kicker: "Your side",
    Icon: UsersThreeIcon,
    head: "Your own IT helpdesk",
    p: "Passwords, OTP and MFA re-enrolment, a locked account, approving a new laptop or phone. Your organisation issues your InstaSafe access, so your administrators are the only people who can restore it. We do not hold your password and cannot reset it for you.",
    link: { label: "Find your company's login page", href: "/login/" },
  },
  {
    tone: "ours" as const,
    kicker: "Our side",
    Icon: LifebuoyIcon,
    head: "InstaSafe support",
    p: "The product itself: a gateway or connector that is unreachable, a policy that is not applying the way it was written, console errors, certificate and upgrade work, an integration that has stopped. Anything that needs our engineers rather than your admin console.",
    link: { label: "Raise a ticket", href: PORTAL, external: true },
  },
];

/* A ticket that arrives with these already in it skips a round trip.
   Written as the things to say, not as a numbered checklist — see
   docs/no-index-numbers-rule.md. */
const TICKET = [
  "Your tenant name, and the address your people sign in on.",
  "A name and a number we can reach you on while it is open.",
  "What they were trying to reach, and from where: office, home, which network.",
  "What happened instead: the exact error text, or a screenshot of it.",
  "When it started, how many people it affects, and what it is costing you.",
  "The severity you think it is, and the ticket number on your own side if your helpdesk already has one open.",
];

/* ---------- severity ----------
   P1 to P4 as InstaSafe support actually runs them, with the response and
   escalation windows published on the blog (Nov 2026). The page states
   them because support states them; the agreement still wins, which is
   what SEV_NOTE says and why it sits directly under the table. This is
   the one place on the site that carries a timeline — see the memory note
   on /support, which forbade inventing one. */
const SEVERITY = [
  {
    tag: "P1",
    level: 1 as const,
    name: "Critical",
    mean: "Work has stopped and there is no way around it. Nobody can reach the applications, or the service is down.",
    who: "Everyone, or most of a site",
    first: "1 hour",
    stall: "4 hours",
    act: (
      <>
        Raise the ticket with <b>P1 CRITICAL</b> in the subject, then call{" "}
        <a className="izsp-sev-tel" href={`tel:${HELPLINE_TEL}`}>
          {HELPLINE_DISPLAY}
        </a>
        . A P1 is triaged as it arrives and needs no escalation contacts in copy.
      </>
    ),
  },
  {
    tag: "P2",
    level: 2 as const,
    name: "High",
    mean: "A major function is badly degraded, and there is a workaround. Logins fail for a large group, one department cannot reach a server, throughput has collapsed.",
    who: "A team, a department, a site",
    first: "4 business hours",
    stall: "1 business day",
    act: <>Raise the ticket with your tenant name and the logs attached, or mail them to support.</>,
  },
  {
    tag: "P3",
    level: 3 as const,
    name: "Medium",
    mean: "A small fault with an easy workaround. One person sees an odd error, a report will not load, a session needs reconnecting twice.",
    who: "One person, or a few",
    first: "1 business day",
    stall: "3 business days",
    act: <>A normal portal ticket, with screenshots and the device details.</>,
  },
  {
    tag: "P4",
    level: 4 as const,
    name: "Low",
    mean: "A how-to question, a configuration change, planned work, a feature request. Nothing is blocked.",
    who: "Nobody is blocked",
    first: "2 business days",
    stall: "Not normally escalated",
    act: <>Mail support, or raise it in the portal when it suits you.</>,
  },
];

/* ---------- the escalation ladder ----------
   Roles, not names: the people change and a page that names them is
   wrong within a quarter. Each rung is a role an account already has a
   contact for. */
const LADDER = [
  {
    rung: "First contact",
    who: "InstaSafe Support",
    when: "Every new issue, request and question. One mail to support@instasafe.com with nobody in copy. It opens a ticket, the ticket gets an owner, and it is visible to support leadership from that moment.",
  },
  {
    rung: "Level 1",
    who: "Manager, Customer Success",
    when: "The ticket has missed its first response or its update interval, or it is open and showing no clear progress.",
  },
  {
    rung: "Level 2",
    who: "Head of CET",
    when: "Level 1 is engaged and the issue still is not moving inside the escalation window for its severity.",
  },
  {
    rung: "Level 3",
    who: "Head of Sales",
    when: "Level 2 is engaged and it is still unresolved, or the business impact is serious and has lasted.",
  },
];

const ESCALATE_YES = [
  "No reply inside the first-response time for the severity it was raised at.",
  "The thread has gone quiet past the update interval you were given.",
  "A committed fix or action date has passed with no word about it.",
  "The same fault has come back after the ticket was closed as resolved.",
  "The impact has grown a long way beyond what you described when you raised it.",
];

const ESCALATE_NO = [
  "It was raised today. Escalation is for a ticket that has stalled, not for a new one.",
  "It is still inside its response or update window.",
  "Support is waiting on logs, access or an answer from your side.",
  "It is a how-to question, a configuration change or a routine request.",
];

/* How to escalate so it lands. One line per rule, read down beside the
   message those rules produce — the five of them ARE that message,
   taken apart. Heads are short because they are what the eye catches
   on the way down, before any of the bodies are read at all. */
const ESCALATE_HOW: { head: string; p: string }[] = [
  {
    head: "Reply, do not start",
    p: "Answer on the ticket thread you already have. A fresh mail opens a second ticket and splits the history across both.",
  },
  {
    head: "One rung, not the top",
    p: "Add the next level only, and keep support@instasafe.com on the thread. Skipping rungs costs a hop: a senior contact routes it back to support.",
  },
  {
    head: "The rung leads the subject",
    p: "Put the level at the front, then the ticket number, then one line of what is wrong. The subject is what gets it triaged before anyone opens it.",
  },
  {
    head: "Four lines, no more",
    p: "What you expected, what has not happened, what the impact is now, and what you need today. Anything else is already in the ticket.",
  },
  {
    head: "Then let the window run",
    p: "Give that level its escalation window before going up again. Escalating never replaces the ticket, which stays where the work is recorded.",
  },
];

/* ---------- the two messages, drawn ----------
   The page describes two emails and now shows both, in the sections
   that describe them: a NEW message for the ticket somebody is about
   to open, and a REPLY for the escalation, because an escalation that
   starts a new thread is the mistake the rule above names first.

   The addresses are ours; the person, the tenant, the ticket numbers
   and the site are invented, and the phone number is a placeholder
   shape rather than a number anyone owns. The only rung ever named in
   a Cc is the one immediately above support, by ROLE — see LADDER. */
const TICKET_MAIL = {
  to: [{ t: "support@instasafe.com", part: "One mailbox, no Cc" }] as MailLine,
  subject: [
    { t: "P2", part: "Your severity call" },
    " | ",
    { t: "Acme Industries", part: "Your tenant name" },
    " | ERP unreachable from the Pune office",
  ] as MailLine,
  body: [
    "Hello support,",
    [
      "We are ",
      { t: "Acme Industries", part: "Your tenant name" },
      ", signing in at ",
      { t: "acme.instasafe.com", part: "Your sign-in address" },
      ".",
    ],
    [
      "Since ",
      { t: "09:40 today", part: "When it started" },
      ", ",
      { t: "about 40 people at the Pune office", part: "How many it affects" },
      " cannot reach the ERP application. ",
      { t: "They are on the office network; the same accounts work from home.", part: "What, and from where" },
    ],
    [
      "The client shows ",
      { t: '"Gateway unreachable (err 1042)"', part: "The exact error text" },
      ". Screenshot attached.",
    ],
    [
      "Our own helpdesk already has ",
      { t: "HD-8821", part: "Your helpdesk ticket" },
      " open for this.",
    ],
    [
      { t: "Priya Nair, IT Operations", part: "A name" },
      "  ·  ",
      { t: "+91 99999 00000", part: "A number to call you" },
    ],
  ] as MailLine[],
};

const ESC_MAIL = {
  thread: {
    from: "InstaSafe Support",
    when: "20 Nov",
    line: "Ticket #12345 — Gateway unreachable for 200 users",
  },
  to: [
    { t: "support@instasafe.com", part: "Support stays on it" },
    "  ",
    { t: "Manager, Customer Success", part: "The next rung only" },
  ] as MailLine,
  subject: [
    { t: "ESCALATION - L1", part: "The rung you want" },
    " | ",
    { t: "Ticket #12345", part: "Ticket number" },
    " | Gateway unreachable for 200 users",
  ] as MailLine,
  body: [
    "Hello team,",
    [
      "Raising this to L1. ",
      { t: "Ticket #12345", part: "Ticket number" },
      " has been open since 18 November at ",
      { t: "P2", part: "Severity" },
      ", and we shared the gateway logs on 20 November.",
    ],
    [
      "Expected: an update inside the P2 update interval. ",
      { t: "What has not happened: no update for two business days.", part: "What has not happened" },
    ],
    [
      {
        t: "Impact now: about 200 people at the Pune site cannot reach internal applications.",
        part: "The impact today",
      },
    ],
    [{ t: "What we need today: a status update and an action plan.", part: "What you are asking for" }],
    [
      { t: "Priya Nair, IT Operations", part: "Name and role" },
      "  ·  ",
      { t: "+91 99999 00000", part: "A number to call you" },
    ],
  ] as MailLine[],
  quoted: "the original ticket and every update on it",
};

/* ---------- read it yourself ----------
   The three places the answer may already be written down, in the order
   an admin wants them: the manual, then the recorded sessions, then the
   writing. Documentation leaves the site; the other two do not. */
const LIBRARY = [
  {
    kind: "Documentation",
    mark: "docs" as LibMark,
    val: "docs.instasafe.com",
    href: "https://docs.instasafe.com/",
    external: true,
    p: "How to run it: gateway and connector setup, policy and application publishing, identity provider integration, the console itself, upgrades and certificates.",
    go: "Open the docs",
  },
  {
    kind: "Webinars",
    mark: "play" as LibMark,
    val: "Recorded sessions",
    href: "/resource-center/#webinars",
    p: "Walkthroughs of deployment and the product, recorded and watchable without a form. Useful when you are handing an InstaSafe estate to someone new.",
    go: "Watch a session",
  },
  {
    kind: "Blog",
    mark: "article" as LibMark,
    val: "Writing and practice",
    href: "/blog/",
    p: "Longer form on the product and on working with support, including the severity levels and the escalation process set out on this page.",
    go: "Read the blog",
  },
];

/* THE RAIL'S CONTENTS. The sections below carry no ids of their own
   until this list exists, which is why they gained them in the same
   change: a contents rail is the only thing on the page that needs
   them, and ids nobody links to go stale. The hero is not listed —
   it is where the reader already is. */
const ANCHORS = [
  { id: "who", label: "Who fixes what" },
  { id: "severity", label: "Severity" },
  { id: "ticket", label: "What a ticket needs" },
  { id: "escalate", label: "If it stalls" },
  { id: "docs", label: "Documentation" },
  { id: "other", label: "Anything else" },
];

export function IzSupport() {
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

      {/* ---------- the hero ----------
          The same support desk at midday and at night, one screen
          tall, the way /careers opens on its office. Both plates
          render and CSS hides the wrong one: choosing in JS paints the
          day shot on the server and swaps it after hydration, and on a
          full-viewport photograph that flash is the first thing a
          visitor sees. */}
      <IzSideNav items={ANCHORS} />

      <section className="izsp-stage izsp-stage--shot iz-railed">
        <div className="izsp-shot" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="izsp-shot-paper"
            src="/support/desk-day-1672.webp"
            srcSet="/support/desk-day-640.webp 640w, /support/desk-day-960.webp 960w, /support/desk-day-1280.webp 1280w, /support/desk-day-1672.webp 1672w"
            sizes="100vw"
            width={1672}
            height={941}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="izsp-shot-dark"
            src="/support/desk-night-1672.webp"
            srcSet="/support/desk-night-640.webp 640w, /support/desk-night-960.webp 960w, /support/desk-night-1280.webp 1280w, /support/desk-night-1672.webp 1672w"
            sizes="100vw"
            width={1672}
            height={941}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="iz-wrap">
          <div className="izsp-stage-in">
            <p className="izsp-eyebrow">Support</p>
            <h1 className="izsp-h1">
              Get help with <em>InstaSafe</em>.
            </h1>
            <p className="izsp-lede">
              Raise a ticket in the portal, write to us, or call the helpline when access is down and it cannot wait for a queue.
            </p>
          </div>

          <div className="izsp-routes">
            {/* The portal leads. A ticket gets a number and an owner, which
                is the difference between a conversation and something your
                team can hand over. */}
            <a className="izsp-route" href={PORTAL} target="_blank" rel="noopener">
              <span className="izsp-route-top">
                <span className="izsp-route-ico" aria-hidden="true">
                  <LifebuoyIcon />
                </span>
                <span className="izsp-route-kind">Support portal</span>
              </span>
              <b className="izsp-route-val">support.instasafe.com</b>
              <span className="izsp-route-p">
                A ticket with a number and an owner, so your team can pick it up.
              </span>
              <span className="izsp-route-go">
                Open the portal <ArrowUpRight aria-hidden="true" />
              </span>
            </a>

            <a className="izsp-route" href={`mailto:${SUPPORT_EMAIL}`}>
              <span className="izsp-route-top">
                <span className="izsp-route-ico" aria-hidden="true">
                  <Envelope />
                </span>
                <span className="izsp-route-kind">Email</span>
              </span>
              <b className="izsp-route-val">{SUPPORT_EMAIL}</b>
              <span className="izsp-route-p">
                Send what you have. We open the ticket for you.
              </span>
              <span className="izsp-route-go">
                Write to support <ArrowUpRight aria-hidden="true" />
              </span>
            </a>

            {/* The phone is marked out as the emergency route rather than a
                third equal option: a helpline used for routine questions
                stops being a helpline. */}
            <a className="izsp-route izsp-route--urgent" href={`tel:${HELPLINE_TEL}`}>
              <span className="izsp-route-top">
                <span className="izsp-route-ico" aria-hidden="true">
                  <Phone />
                </span>
                <span className="izsp-route-kind">Emergency helpline</span>
              </span>
              <b className="izsp-route-val">{HELPLINE_DISPLAY}</b>
              <span className="izsp-route-p">
                Access down and nobody can connect. Call, then raise a ticket.
              </span>
              <span className="izsp-route-go">
                Call the helpline <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="izsp-split iz-railed" id="who">
        <div className="iz-wrap">
          <p className="izsp-eyebrow">Who fixes what</p>
          <h2 className="izsp-h2">Not every lock is ours to open.</h2>
          <p className="izsp-sub">
            InstaSafe builds the access system your organisation runs. Your organisation issues the accounts inside it. That split is what
            decides who gets you back to work fastest.
          </p>

          <div className="izsp-split-grid">
            {SPLIT.map((s) => (
              <div className={`izsp-cell izsp-cell--${s.tone}`} key={s.head}>
                <span className="izsp-cell-top">
                  <span className="izsp-cell-ico" aria-hidden="true">
                    <s.Icon />
                  </span>
                  <span className="izsp-cell-kicker">{s.kicker}</span>
                </span>
                <h3 className="izsp-cell-h">{s.head}</h3>
                <p className="izsp-cell-p">{s.p}</p>
                <a
                  className="izsp-cell-link"
                  href={s.link.href}
                  {...(s.link.external ? { target: "_blank", rel: "noopener" } : {})}
                >
                  {s.link.label} <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- severity ----------
          A row per level rather than a <table>: the five fields are read
          one after another on a phone, and a table at 360px either
          scrolls sideways or crushes the longest cell. Each row keeps its
          field labels, so the stacked version is still readable without a
          header to look back up at. */}
      <section className="izsp-sev iz-railed" id="severity">
        <div className="iz-wrap">
          <p className="izsp-eyebrow">Severity</p>
          <h2 className="izsp-h2">P1 means work has stopped.</h2>
          <p className="izsp-sub">
            Severity is triage, not emphasis. Marking a cosmetic fault critical does not move it up the queue, it pushes somebody&rsquo;s real
            outage down. Raise it at the level it is, say why, and ask us to change it if we have it wrong.
          </p>

          <div className="izsp-sev-rows">
            {SEVERITY.map((s) => (
              <article className="izsp-sev-row" key={s.tag}>
                <div className="izsp-sev-tag">
                  <IzSeverityMark level={s.level} />
                  <span className="izsp-sev-id">
                    <b className="izsp-sev-p">{s.tag}</b>
                    <span className="izsp-sev-name">{s.name}</span>
                  </span>
                </div>

                <div className="izsp-sev-mean">
                  <p className="izsp-sev-mean-p">{s.mean}</p>
                  <p className="izsp-sev-act">{s.act}</p>
                </div>

                {/* Mark, then label, then value. The reach mark is the
                    one that changes down the four rows, so the column
                    can be sorted by eye before any value is read. */}
                <dl className="izsp-sev-meta">
                  <div>
                    <IzMetaMark kind="reach" level={s.level} />
                    <dt>Affected</dt>
                    <dd>{s.who}</dd>
                  </div>
                  <div>
                    <IzMetaMark kind="clock" level={s.level} />
                    <dt>First response</dt>
                    <dd>{s.first}</dd>
                  </div>
                  <div>
                    <IzMetaMark kind="step" level={s.level} />
                    <dt>Escalate after</dt>
                    <dd>{s.stall}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <p className="izsp-note">
            These are the timelines support works to, counted from when the ticket is raised. Where your own support agreement sets different
            ones, the agreement is what applies.
          </p>
        </div>
      </section>

      {/* ---------- what a ticket needs ----------
          The list, and the message that list produces. A NEW compose
          window, because this is the mail that opens the ticket; the
          escalation section further down shows the same window as a
          REPLY, which is the difference the two sections are about. */}
      <section className="izsp-ticket iz-railed" id="ticket">
        <div className="iz-wrap">
          <div className="izsp-ticket-copy">
            <p className="izsp-eyebrow">Before you send it</p>
            <h2 className="izsp-h2">What a ticket needs.</h2>
            <p className="izsp-sub">
              An engineer reads the first message and either starts work or asks a question. These are the things that decide which. Put them
              in and the first reply is the fix rather than a form. Hover any marked run in the message to see which part it is.
            </p>
          </div>

          <div className="izsp-ticket-in">
            <ul className="izsp-ticket-list">
              {TICKET.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <div className="izsp-ticket-mail">
              <IzMailCompose
                mode="new"
                to={TICKET_MAIL.to}
                subject={TICKET_MAIL.subject}
                body={TICKET_MAIL.body}
                caption="The same six things, written as one message. Mail opens the ticket; the portal does the same with a form."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- escalation ----------
          The ladder exists so that a stalled ticket has somewhere to go
          that is not a senior leader's inbox on day one. Roles, not
          names: the people change, the rungs do not. */}
      <section className="izsp-esc iz-railed" id="escalate">
        <div className="iz-wrap">
          {/* Head above sub, never beside it. A split head turns the top
              of a section into two things to read at once, and this
              section already carries a ladder, two lists and a window. */}
          <div className="izsp-esc-head">
            <p className="izsp-eyebrow">If it stalls</p>
            <h2 className="izsp-h2">Escalate one rung at a time.</h2>
            <p className="izsp-sub">
              Copying a senior leader on the first mail feels like speed and is not: their inbox fills with routine traffic, and the ticket
              that is genuinely stuck gets lost in it. Start with support, give the clock a chance, then climb.
            </p>
          </div>

          <div className="izsp-esc-main">
            <ol className="izsp-ladder">
              {LADDER.map((l) => (
                <li className="izsp-rung" key={l.rung}>
                  <span className="izsp-rung-k">{l.rung}</span>
                  <b className="izsp-rung-who">{l.who}</b>
                  <span className="izsp-rung-when">{l.when}</span>
                </li>
              ))}
            </ol>

            <IzRungRise />
          </div>

          <div className="izsp-esc-when">
            <div className="izsp-esc-col">
              <h3 className="izsp-cell-h">Escalate when</h3>
              <ul className="izsp-esc-list izsp-esc-list--yes">
                {ESCALATE_YES.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="izsp-esc-col">
              <h3 className="izsp-cell-h">Hold off when</h3>
              <ul className="izsp-esc-list izsp-esc-list--no">
                {ESCALATE_NO.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* The five rules as a list, with the message they produce
              beside it — the same shape as "What a ticket needs" above,
              because it is the same move: the rule on the left, the
              line of the message it is about on the right. */}
          <div className="izsp-esc-how">
            <div className="izsp-how-head">
              <h3 className="izsp-how-h">How to escalate so it lands.</h3>
              <p className="izsp-sub izsp-sub--tight">
                One thread, the rung above the last one, and four lines that say what is stuck. Hover any marked run in the message to see
                which part it is.
              </p>
            </div>

            <div className="izsp-how-in">
              <ul className="izsp-how-list">
                {ESCALATE_HOW.map((r) => (
                  <li key={r.head}>
                    <b className="izsp-how-k">{r.head}.</b> {r.p}
                  </li>
                ))}
              </ul>

              <div className="izsp-how-mail">
                <IzMailCompose
                  mode="reply"
                  thread={ESC_MAIL.thread}
                  to={ESC_MAIL.to}
                  subject={ESC_MAIL.subject}
                  body={ESC_MAIL.body}
                  quoted={ESC_MAIL.quoted}
                  caption="The same window as the ticket above, continuing the thread instead of opening one: reply to all, support still on it, the rung and the number at the front of the subject, and the ticket quoted underneath."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- the library ----------
          Docs, webinars and the blog. Half the tickets a support desk
          takes are answered somewhere in here, and an admin who finds the
          page at two in the morning should not have to go back to a
          search engine to reach the manual. */}
      <section className="izsp-lib iz-railed" id="docs">
        <div className="iz-wrap">
          <p className="izsp-eyebrow">Before you raise it</p>
          <h2 className="izsp-h2">It may already be written down.</h2>
          <p className="izsp-sub">
            Configuration, publishing an application, joining an identity provider, upgrading a gateway: the manual covers it, and the sessions
            show somebody doing it.
          </p>

          <div className="izsp-lib-grid">
            {LIBRARY.map((l) => (
              <a
                className="izsp-lib-card"
                key={l.kind}
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
              >
                <IzLibMark kind={l.mark} />
                <span className="izsp-route-kind">{l.kind}</span>
                <b className="izsp-lib-val">{l.val}</b>
                <span className="izsp-route-p">{l.p}</span>
                <span className="izsp-route-go">
                  {l.go} <ArrowUpRight aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="izsp-else iz-railed" id="other">
        <div className="iz-wrap">
          <p className="izsp-else-p">
            Adding users, renewing or expanding a licence?{" "}
            <a className="izsp-else-link" href="mailto:sales@instasafe.com">
              sales@instasafe.com
            </a>
            . Not an InstaSafe customer yet, and here to evaluate it?{" "}
            <a className="izsp-else-link" href="/book-a-demo/">
              Book a demo
            </a>
            . Training administrators, or after a certification?{" "}
            <a className="izsp-else-link" href="/academy/">
              InstaSafe Academy
            </a>
            .
          </p>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
