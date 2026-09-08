"use client";

import { useEffect, useState } from "react";

import { BookOpen, Compass, Heartbeat, House, Lightning, Target, UsersThree } from "@phosphor-icons/react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { Magnetic } from "@/components/v2/Magnetic";
import { izFontVars } from "@/lib/iz-fonts";

import { OpeningsBoard } from "./OpeningsBoard";

/* ============================================================
   /careers — SEO-locked live URL, promoted from the scaffold
   registry to a bespoke route.

   The three drives and the four offers are the LIVE page's own
   lists, carried over word for word as headings; only the one-line
   blurbs under them are new. The hero passage is reproduced
   verbatim — it is the copy the indexed page ranks on.

   No numbered eyebrows anywhere (docs/no-index-numbers-rule.md):
   three drives and four perks are sets, not steps, and numbering a
   set invents an order that does not exist.
   ============================================================ */

const DRIVES = [
  {
    Icon: Target,
    title: "Pursuit of Excellence",
    body: "Shipping is the start of the work, not the end of it. The second pass is where a thing gets good.",
  },
  {
    Icon: Lightning,
    title: "Agility and Persistence",
    body: "Small teams, hard problems, short loops, and the patience to stay with a problem until it gives.",
  },
  {
    Icon: Compass,
    title: "Curiosity",
    body: "The useful question usually comes from someone outside the room the answer lives in. Ask it anyway.",
  },
];

const OFFERS = [
  {
    Icon: Heartbeat,
    title: "Comprehensive Insurance for Entire Family",
    body: "Cover that reaches the people you go home to, not only the person on the payroll.",
  },
  {
    Icon: House,
    title: "Work From Home",
    body: "Work from where you think best. We have been a distributed team for years, not since last quarter.",
  },
  {
    Icon: UsersThree,
    title: "Like Minded Intellectual Colleagues",
    body: "You will be the least experienced person in some rooms here. That is the part people stay for.",
  },
  {
    Icon: BookOpen,
    title: "Plenty of Opportunity to Learn",
    body: "Security keeps moving, so the ground under the job keeps moving. New territory is the normal assignment.",
  },
];

type Theme = "dark" | "paper";

export function CareersPage() {
  /* theme is page-scoped and shares Home2's storage key, so a visitor
     who picked dark on the homepage keeps it here */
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
          The room itself, one screen tall, with the copy centred in the
          top half where the photograph is only ceiling and glass. The
          pair is the same desk at midday and at night, which is what
          makes it a theme swap rather than two pictures: the page is
          about working here, and the light in the room is the only
          thing that changes.

          BOTH images render and CSS hides the wrong one, the same
          contract ThemedImage uses. Choosing in JS would render the day
          shot on the server and swap it after hydration, which on a
          full-viewport photograph is a flash nobody would forgive. */}
      <header className="czr-hero czr-hero--shot iz-railed">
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
            <span className="iz-ey">Careers</span>
            <h1 className="iz-h1">
              Grow with <em>InstaSafe</em>.
            </h1>
            <span className="czr-rule" aria-hidden="true" />
            <p className="iz-lead">
              We build security products from Bengaluru, and we hire people who like hard problems. If that sounds like
              your kind of work, the open roles are below.
            </p>
            {/* One CTA, and it is the only one that belongs here. A
                candidate reading a careers page has no use for a product
                demo, and offering it alongside the roles asks them to
                pick between two unrelated jobs. */}
            <div className="czr-hero-cta">
              <Magnetic>
                <a href="#openings" className="iz-btn iz-btn-pri">
                  See open roles
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </header>

      {/* ---------------- WHAT DRIVES US ---------------- */}
      <section className="czr-sec" id="drives">
        <div className="iz-wrap">
          <div className="czr-head">
            <span className="iz-ey">What drives us</span>
            <h2 className="iz-h2">
              Three things we <em>hire for</em>.
            </h2>
            <p className="iz-dim">
              Not a values poster. These are the three traits that keep coming up in the people who do their best work
              here.
            </p>
          </div>

          <ul className="czr-cards czr-cards--three">
            {DRIVES.map(({ Icon, title, body }) => (
              <li className="czr-card iz-gridcell" key={title}>
                <span className="iz-cross iz-cross--tr" aria-hidden="true" />
                <Icon className="czr-ic" size={22} weight="regular" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- WHAT WE OFFER ---------------- */}
      <section className="czr-sec czr-sec--alt" id="offer">
        <div className="iz-wrap">
          <div className="czr-head">
            <span className="iz-ey">What we offer</span>
            <h2 className="iz-h2">
              The parts of the job <em>that aren&apos;t the job</em>.
            </h2>
            <p className="iz-dim">
              Nothing here is a perk in the table-tennis sense. It is what the work needs to be sustainable.
            </p>
          </div>

          <ul className="czr-cards czr-cards--four">
            {OFFERS.map(({ Icon, title, body }) => (
              <li className="czr-card iz-gridcell" key={title}>
                <span className="iz-cross iz-cross--tr" aria-hidden="true" />
                <Icon className="czr-ic" size={22} weight="regular" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- OPENINGS ----------------
          The heading is the live page's, unchanged: /careers is
          indexed on it and people arrive searching for it.

          The board spans the full `.iz-wrap` — it used to be a ~660px
          third-party widget, which made the page's main ask its
          smallest element. Only the HEADING keeps the narrow measure,
          because a 56ch line is still the readable one for prose. */}
      <section className="czr-sec czr-sec--openings" id="openings">
        <div className="iz-wrap">
          <div className="czr-head">
            <span className="iz-ey">Roles</span>
            <h2 className="iz-h2">Our Openings</h2>
            <p className="iz-dim">
              Live from our recruiting system. If nothing here fits, write to us anyway. We read every one.
            </p>
          </div>

          <OpeningsBoard />
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
