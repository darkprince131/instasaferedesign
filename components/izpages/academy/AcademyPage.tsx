"use client";

import { useEffect, useState } from "react";

import {
  ArrowRight,
  ArrowSquareOut,
  Books,
  Browser,
  Buildings,
  Certificate,
  CheckCircle,
  Clock,
  Compass,
  DeviceMobile,
  Fingerprint,
  Flask,
  GraduationCap,
  Handshake,
  Lightning,
  Medal,
  Monitor,
  PlayCircle,
  Rocket,
  SealCheck,
  ShieldCheck,
  Signpost,
  Stack,
  Student,
  Terminal,
  Trophy,
  UsersThree,
} from "@phosphor-icons/react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { Magnetic } from "@/components/v2/Magnetic";
import { izFontVars } from "@/lib/iz-fonts";

import { AcademyRail, type RailItem } from "./AcademyRail";

/* ============================================================
   /academy — InstaSafe Academy.

   ▸ WHAT IT IS ◂ a vendor academy, in the shape every security vendor
   runs one: learning paths, a catalogue, a certification ladder with
   badges, and the ways to take it. It is NOT a capability statement
   with sections named after somebody's evaluation sheet. The first
   build was exactly that, section for section, and read like it; the
   rewrite of 2026-11-18 threw out the role rosters, the boardroom
   sessions and the emerging-technology workshop grid, and replaced
   them with the product the Academy actually teaches.

   ▸ COURSES LIVE ON THE PLATFORM, NOT HERE ◂ every enrolment path
   ends at instasafe.trainercentralsite.com. This page describes paths
   and credentials, never individual courses, so the catalogue can
   change without a site edit.

   ▸ CERTIFICATION NAMES ARE A COMMITMENT ◂ Associate, Professional and
   Expert, plus the specialist badges, are OUR OWN programme. Nothing
   here claims accreditation by anybody else, and nothing here names a
   third-party credential we are not an authorised centre for.

   ▸ RULES ◂ no numbered eyebrows (docs/no-index-numbers-rule.md), no
   learner counts or other vanity numbers, and the hero is the
   /careers photograph pair so the two company pages read as siblings
   (the route imports careers.css for it).
   ============================================================ */

const CATALOGUE = "https://instasafe.trainercentralsite.com/";

const RAIL: RailItem[] = [
  { id: "overview", label: "Overview", icon: Compass },
  { id: "paths", label: "Learning paths", icon: Signpost },
  { id: "certifications", label: "Certifications", icon: Medal },
  { id: "formats", label: "Learn your way", icon: PlayCircle },
  { id: "labs", label: "Hands-on labs", icon: Flask },
  { id: "who", label: "Who it is for", icon: UsersThree },
  { id: "enrol", label: "Get started", icon: Rocket },
];

/* The three things the Academy sells, in the order a newcomer meets
   them. Each card is a jump, not a dead end. */
const OFFERS = [
  {
    Icon: Signpost,
    title: "Learning paths",
    body: "A route through the material for what you actually do: run the console, deploy the platform, or sign off on it.",
    href: "#paths",
    cta: "See the paths",
  },
  {
    Icon: Books,
    title: "Course catalogue",
    body: "Courses, labs and assessments on our learning platform. Enrol, track progress and collect certificates in one place.",
    href: CATALOGUE,
    cta: "Browse the catalogue",
  },
  {
    Icon: Medal,
    title: "Certifications",
    body: "A three-tier ladder with proctored exams and digital badges, from first login to architecture at scale.",
    href: "#certifications",
    cta: "See the ladder",
  },
];

/* Learning paths, by what the platform asks of you. Product-led on
   purpose: this is the thing only we can teach. */
const PATHS = [
  {
    Icon: ShieldCheck,
    title: "Zero trust foundations",
    body: "Identity, device trust, least privilege and the shape of an access decision. The ground every other path stands on.",
    meta: "No prerequisites",
  },
  {
    Icon: Monitor,
    title: "Platform administrator",
    body: "The console end to end: users and groups, applications, policies, conditional rules, logs and day-to-day operations.",
    meta: "Foundations first",
  },
  {
    Icon: Terminal,
    title: "Deployment engineer",
    body: "Gateways and connectors, high availability, network design, directory and IdP integration, and the cutover from a VPN.",
    meta: "Administrator first",
  },
  {
    Icon: Fingerprint,
    title: "Identity, MFA and SSO",
    body: "Federation, phishing-resistant factors, device binding, Windows logon and the recovery paths that keep a rollout alive.",
    meta: "Administrator first",
  },
  {
    Icon: Browser,
    title: "Browser and endpoint controls",
    body: "Secure Enterprise Browser policy, posture checks, data controls on unmanaged devices, and what each control costs a user.",
    meta: "Administrator first",
  },
  {
    Icon: Stack,
    title: "Audit and reporting",
    body: "Reading the access record: what is logged, how to answer an auditor with it, and how to export it to a SIEM.",
    meta: "Foundations first",
  },
];

/* The ladder. Three tiers, each with what it proves and how it is
   examined, because "certified" without an exam format is decoration. */
const TIERS = [
  {
    Icon: SealCheck,
    code: "Associate",
    name: "InstaSafe Certified Associate",
    body: "Proves you can operate the platform: users, applications, policies, and the everyday tasks a service desk handles.",
    exam: "60 minutes, online, multiple choice",
    who: "Service desk, IT operations, new admins",
  },
  {
    Icon: Medal,
    code: "Professional",
    name: "InstaSafe Certified Professional",
    body: "Proves you can deploy and run it: connectors and gateways, identity integration, posture, troubleshooting under load.",
    exam: "120 minutes, online proctored, with a lab task",
    who: "Platform admins, deployment engineers",
  },
  {
    Icon: Trophy,
    code: "Expert",
    name: "InstaSafe Certified Expert",
    body: "Proves you can design it: multi-site and hybrid architecture, migration from legacy access, scale and failure planning.",
    exam: "Lab exam plus design defence",
    who: "Architects, senior consultants, partner leads",
  },
];

/* Badges are add-ons, not tiers: narrow, quick, and stackable onto any
   of the three. */
const BADGES = [
  { Icon: Fingerprint, title: "MFA and SSO" },
  { Icon: Browser, title: "Secure Enterprise Browser" },
  { Icon: DeviceMobile, title: "Device posture and binding" },
  { Icon: Buildings, title: "Government and air-gapped deployment" },
];

const FORMATS = [
  {
    Icon: PlayCircle,
    title: "Self-paced",
    body: "Modules, labs and assessments you open when the week allows. Progress and certificates live on the platform.",
  },
  {
    Icon: UsersThree,
    title: "Instructor-led",
    body: "Live classes, remote or on site, with an instructor who answers the question in the room rather than in a forum thread.",
  },
  {
    Icon: Lightning,
    title: "Private cohort",
    body: "Your team, your rollout, your environment mirrored in the lab. Scheduled around a go-live rather than around a calendar.",
  },
];

const AUDIENCES = [
  {
    Icon: Buildings,
    title: "Customers",
    body: "Admins and engineers running InstaSafe in production, and the service desks who answer for it on a Monday morning.",
    cta: "Start with the administrator path",
    href: "#paths",
  },
  {
    Icon: Handshake,
    title: "Partners",
    body: "Resellers, system integrators and MSPs who deploy and support the platform. Certification is how enablement is counted.",
    cta: "Partner programme",
    href: "/partners/",
  },
  {
    Icon: Student,
    title: "Students and career starters",
    body: "Zero trust from the beginning, taught on a real platform instead of on diagrams, with a credential at the end of it.",
    cta: "Foundations path",
    href: "#paths",
  },
  {
    Icon: GraduationCap,
    title: "Security teams",
    body: "Teams who want the access layer understood by more than two people, before the two people are on leave at the same time.",
    cta: "Talk to the training desk",
    href: "/contact-us/",
  },
];

type Theme = "dark" | "paper";

export function AcademyPage() {
  /* page-scoped, sharing Home2's storage key, so a visitor who picked
     dark elsewhere on the site keeps it here */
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

      {/* ---------------- HERO ----------------
          The /careers room, same photograph pair and same contract:
          BOTH images render and CSS hides the wrong one for the theme.

          `izac-hero` is this page's own scrim: the careers ramp was
          measured for a short centred block and this hero carries a
          headline, a lead, a badge row and two buttons, so the copy
          reaches further down the frame than the ramp covers. See
          academy.css. */}
      <header className="czr-hero czr-hero--shot izac-hero iz-railed">
        <div className="czr-shot" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="czr-shot-paper"
            src="/careers/office-day-1672.webp"
            srcSet="/careers/office-day-640.webp 640w, /careers/office-day-960.webp 960w, /careers/office-day-1280.webp 1280w, /careers/office-day-1672.webp 1672w"
            sizes="100vw"
            width={1672}
            height={941}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="czr-shot-dark"
            src="/careers/office-night-1672.webp"
            srcSet="/careers/office-night-640.webp 640w, /careers/office-night-960.webp 960w, /careers/office-night-1280.webp 1280w, /careers/office-night-1672.webp 1672w"
            sizes="100vw"
            width={1672}
            height={941}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="iz-wrap">
          <div className="czr-hero-in">
            <span className="iz-ey">InstaSafe Academy</span>
            <h1 className="iz-h1">
              Learn it. Prove it. <em>Run it.</em>
            </h1>
            <span className="czr-rule" aria-hidden="true" />
            <p className="iz-lead">
              Training and certification for the people who deploy, operate and audit zero trust access, taught by the
              engineers who build the platform.
            </p>
            <div className="czr-hero-cta">
              <Magnetic>
                <a href={CATALOGUE} className="iz-btn iz-btn-pri">
                  Browse the course catalogue
                </a>
              </Magnetic>
              <a href="#certifications" className="iz-btn iz-btn-ghost">
                See the certifications
              </a>
            </div>
            <ul className="izac-hero-badges">
              <li>
                <Medal size={16} weight="regular" aria-hidden="true" /> Associate, Professional, Expert
              </li>
              <li>
                <Flask size={16} weight="regular" aria-hidden="true" /> Hands-on labs
              </li>
              <li>
                <Certificate size={16} weight="regular" aria-hidden="true" /> Digital badges
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* ---------------- BODY ----------------
          One grid: the rail in its own track, the sections beside it. */}
      <div className="iz-wrap izac-shell">
        <AcademyRail items={RAIL} />

        <main className="izac-body">
          {/* ---------- OVERVIEW ---------- */}
          <section className="izac-sec" id="overview">
            <span className="iz-ey">Overview</span>
            <h2 className="iz-h2">
              Learn it, prove it, <em>then teach the next person</em>.
            </h2>
            <p className="izac-lead">
              The Academy is how InstaSafe is taught: short courses and labs for the people who run it day to day, a
              certification ladder that says how far someone has got, and private cohorts for teams going live. Courses,
              enrolment, progress and certificates all sit on our learning platform.
            </p>
            <ul className="izac-cards izac-cards--three">
              {OFFERS.map(({ Icon, title, body, href, cta }) => (
                <li className="izac-card iz-gridcell" key={title}>
                  <span className="iz-cross iz-cross--tr" aria-hidden="true" />
                  <Icon className="izac-ic" size={24} weight="regular" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <a className="izac-link" href={href}>
                    {cta}
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- PATHS ---------- */}
          <section className="izac-sec" id="paths">
            <span className="iz-ey">Learning paths</span>
            <h2 className="iz-h2">Pick the route, not the course</h2>
            <p className="izac-lead">
              Each path is an ordered set of courses, labs and checks with an exam at the end of it. Start where your job
              starts; the platform tracks what you have cleared and what comes next.
            </p>
            <ul className="izac-cards izac-cards--three izac-cards--paths">
              {PATHS.map(({ Icon, title, body, meta }) => (
                <li className="izac-card iz-gridcell" key={title}>
                  <span className="iz-cross iz-cross--tr" aria-hidden="true" />
                  <Icon className="izac-ic" size={24} weight="regular" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <span className="izac-meta">
                    <Clock size={13} weight="regular" aria-hidden="true" />
                    {meta}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- CERTIFICATIONS ---------- */}
          <section className="izac-sec" id="certifications">
            <span className="iz-ey">Certifications</span>
            <h2 className="iz-h2">
              InstaSafe <em>certified</em>
            </h2>
            <p className="izac-lead">
              Three tiers, each with an exam rather than an attendance sheet. Pass one and the badge is yours to publish,
              verifiable from the certificate, valid for two years.
            </p>

            <ol className="izac-tiers">
              {TIERS.map(({ Icon, code, name, body, exam, who }) => (
                <li className="izac-tier" key={code}>
                  <span className="izac-tier-mark" aria-hidden="true">
                    <Icon size={26} weight="regular" />
                  </span>
                  <div className="izac-tier-body">
                    <span className="izac-tier-code">{code}</span>
                    <h3>{name}</h3>
                    <p>{body}</p>
                    <dl className="izac-tier-facts">
                      <div>
                        <dt>Exam</dt>
                        <dd>{exam}</dd>
                      </div>
                      <div>
                        <dt>Built for</dt>
                        <dd>{who}</dd>
                      </div>
                    </dl>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="izac-sub">
              <Stack size={18} weight="regular" aria-hidden="true" />
              Specialist badges
            </h3>
            <p className="izac-note">
              Short, narrow and stackable onto any tier. A badge is one assessment and a lab, taken when a deployment
              actually needs that piece.
            </p>
            <ul className="izac-badges">
              {BADGES.map(({ Icon, title }) => (
                <li key={title}>
                  <Icon size={18} weight="regular" aria-hidden="true" />
                  {title}
                </li>
              ))}
            </ul>

            <ul className="izac-facts">
              <li>
                <CheckCircle size={18} weight="regular" aria-hidden="true" />
                Exams are online and proctored at Professional and Expert.
              </li>
              <li>
                <CheckCircle size={18} weight="regular" aria-hidden="true" />
                One free retake, then a cooling-off period rather than a queue of attempts.
              </li>
              <li>
                <CheckCircle size={18} weight="regular" aria-hidden="true" />
                Certificates carry the holder, the tier and the date, and can be verified on request.
              </li>
            </ul>

            {/* The exams and their prep courses are booked on the
                learning platform, so the ladder has to end at it.
                Without this the section describes three credentials
                and leaves the reader to scroll back to the hero for
                the only link that acts on them. */}
            <div className="izac-cta">
              <a className="iz-btn iz-btn-pri" href={CATALOGUE}>
                Enrol on the learning platform
                <ArrowSquareOut size={15} weight="bold" aria-hidden="true" />
              </a>
              <p>
                Exam bookings, preparation courses and your certificates all live on the platform. New account or
                existing one, it is the same door.
              </p>
            </div>
          </section>

          {/* ---------- FORMATS ---------- */}
          <section className="izac-sec" id="formats">
            <span className="iz-ey">Learn your way</span>
            <h2 className="iz-h2">Three ways to take it</h2>
            <ul className="izac-cards izac-cards--three">
              {FORMATS.map(({ Icon, title, body }) => (
                <li className="izac-card iz-gridcell" key={title}>
                  <span className="iz-cross iz-cross--tr" aria-hidden="true" />
                  <Icon className="izac-ic" size={24} weight="regular" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- LABS ---------- */}
          <section className="izac-sec" id="labs">
            <span className="iz-ey">Hands-on labs</span>
            <h2 className="iz-h2">
              A console you can <em>break</em>
            </h2>
            <p className="izac-lead">
              Every path above is mostly lab. Each learner gets their own tenant and a small estate to work on: an
              identity provider, a few applications, managed and unmanaged devices, and a policy set that starts wrong.
            </p>
            <div className="izac-split">
              <div>
                <Flask className="izac-ic" size={24} weight="regular" aria-hidden="true" />
                <h3>Guided, then not</h3>
                <p>
                  Early labs are stepped and checked as you go. Later ones give you an outcome and a broken environment,
                  and the check runs only at the end.
                </p>
              </div>
              <div>
                <ShieldCheck className="izac-ic" size={24} weight="regular" aria-hidden="true" />
                <h3>Isolated, and reset</h3>
                <p>
                  Lab tenants are segmented, reach nothing of yours or ours in production, and are restored to the same
                  starting state between runs.
                </p>
              </div>
            </div>
          </section>

          {/* ---------- WHO ---------- */}
          <section className="izac-sec" id="who">
            <span className="iz-ey">Who it is for</span>
            <h2 className="iz-h2">Four kinds of people open this</h2>
            <ul className="izac-cards izac-cards--two">
              {AUDIENCES.map(({ Icon, title, body, cta, href }) => (
                <li className="izac-card iz-gridcell" key={title}>
                  <span className="iz-cross iz-cross--tr" aria-hidden="true" />
                  <Icon className="izac-ic" size={24} weight="regular" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <a className="izac-link" href={href}>
                    {cta}
                    <ArrowRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- ENROL ---------- */}
          <section className="izac-sec izac-sec--last" id="enrol">
            <span className="iz-ey">Get started</span>
            <h2 className="iz-h2">Open the catalogue</h2>
            <div className="izac-split">
              <div>
                <GraduationCap className="izac-ic" size={24} weight="regular" aria-hidden="true" />
                <h3>On your own</h3>
                <p>Create an account on the learning platform, pick a path, and the certificate follows the exam.</p>
                <a className="iz-btn iz-btn-pri izac-btn" href={CATALOGUE}>
                  Course catalogue
                </a>
              </div>
              <div>
                <UsersThree className="izac-ic" size={24} weight="regular" aria-hidden="true" />
                <h3>With your team</h3>
                <p>
                  Tell us the roles, the headcount and the go-live date. We come back with a cohort plan, a lab
                  specification and a schedule.
                </p>
                <a className="iz-btn iz-btn-ghost izac-btn" href="/contact-us/">
                  Talk to the training desk
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>

      <IzFooterGrid />
    </div>
  );
}
