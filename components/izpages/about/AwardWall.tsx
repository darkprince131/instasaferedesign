"use client";

import { ArrowUpRight } from "@phosphor-icons/react";

import "./about.css";

/* ============================================================
   AwardWall — "Recognised. Season after season.", the G2 wall.

   LIFTED OUT OF AboutPage SO TWO PAGES CAN SHOW ONE WALL. It was
   written for /about-us and the Trust Center needs exactly it: a
   security reviewer asking "is anyone else using this, and did they
   like it" is asking the same question a prospect asks on the about
   page, and the answer is the same artefact. Copying it would have
   meant two walls drifting apart the first time a season is added.

   It keeps its `ab-*` class names and about.css on purpose. Renaming
   them would have meant moving ~120 lines of tuned CSS — the 88px
   date column that lines up with the ledger above it on /about-us,
   the five-across badge grid, the two breakpoints — and that tuning
   is the thing that stops this being the shapeless badge grid every
   vendor site has. about.css is fully scoped to `.ab-*` and `.tl-*`,
   so a second page importing it cannot collide with anything.

   LICENCE: the range ends at Spring 2025 and no total is printed.
   Every badge is a G2 report InstaSafe placed in, scored on verified
   customer reviews. Do not add a badge without the report behind it.

   Renders a bare div — the caller owns the gutter.
   ============================================================ */

const WALL: { year: string; seasons: string[]; badges: { src: string; alt: string }[] }[] = [
  {
    year: "2025",
    seasons: ["Winter", "Spring"],
    badges: [
      { src: "/awards/g2/spring-2025/high-performer-24338.svg", alt: "G2 High Performer, Spring 2025" },
      { src: "/awards/g2/spring-2025/users-most-likely-to-recommend-24533.svg", alt: "G2 Users Most Likely To Recommend, Spring 2025" },
      { src: "/awards/g2/winter-2025/best-relationship-22346.svg", alt: "G2 Best Relationship, Winter 2025" },
      { src: "/awards/g2/winter-2025/easiest-to-use-22166.svg", alt: "G2 Easiest To Use, Winter 2025" },
      /* not G2 — a review-site award of the same shape and the same
         year. The artwork names its own issuer, so it needs no caption
         to avoid being read as a G2 badge. */
      { src: "/awards/review-sites/softwaresuggest-best-support-2025.webp", alt: "SoftwareSuggest Best Support, 2025" },
    ],
  },
  {
    year: "2024",
    seasons: ["Winter", "Spring", "Summer", "Fall"],
    badges: [
      { src: "/awards/g2/fall-2024/high-performer-4187.svg", alt: "G2 High Performer, Fall 2024" },
      { src: "/awards/g2/fall-2024/users-most-likely-to-recommend-4241.svg", alt: "G2 Users Most Likely To Recommend, Fall 2024" },
      { src: "/awards/g2/summer-2024/momentum-leader-4016.svg", alt: "G2 Momentum Leader, Summer 2024" },
      { src: "/awards/g2/spring-2024/best-relationship-enterprise-3769.svg", alt: "G2 Best Relationship Enterprise, Spring 2024" },
      { src: "/awards/g2/winter-2024/best-support-3528.svg", alt: "G2 Best Support, Winter 2024" },
    ],
  },
  {
    year: "2023",
    seasons: ["Winter", "Spring", "Summer", "Fall"],
    badges: [
      { src: "/awards/g2/fall-2023/high-performer-3385.svg", alt: "G2 High Performer, Fall 2023" },
      { src: "/awards/g2/fall-2023/best-support-enterprise-3305.svg", alt: "G2 Best Support Enterprise, Fall 2023" },
      { src: "/awards/g2/spring-2023/momentum-leader-2833.svg", alt: "G2 Momentum Leader, Spring 2023" },
      { src: "/awards/g2/spring-2023/high-performer-enterprise-2769.svg", alt: "G2 High Performer Enterprise, Spring 2023" },
      { src: "/awards/g2/winter-2023/easiest-admin-2571.svg", alt: "G2 Easiest Admin, Winter 2023" },
    ],
  },
  {
    year: "2022",
    seasons: ["Winter", "Spring", "Summer", "Fall"],
    badges: [
      { src: "/awards/g2/fall-2022/best-support-2406.svg", alt: "G2 Best Support, Fall 2022" },
      { src: "/awards/g2/fall-2022/easiest-setup-2446.svg", alt: "G2 Easiest Setup, Fall 2022" },
      { src: "/awards/g2/fall-2022/easiest-to-use-2348.svg", alt: "G2 Easiest To Use, Fall 2022" },
      { src: "/awards/g2/fall-2022/best-meets-requirements-2371.svg", alt: "G2 Best Meets Requirements, Fall 2022" },
      /* the first one. Winter 2022 is where the unbroken run starts. */
      { src: "/awards/g2/winter-2022/high-performer-1657.svg", alt: "G2 High Performer, Winter 2022" },
    ],
  },
];

/* Users Love Us is perpetual, not seasonal, so it sits outside the year
   rows rather than being filed under whichever year it was granted.
   Its SVG shipped with width/height and no viewBox — a viewBox matching
   its own dimensions was added so it can scale inside the plate. No
   colour and no path was touched. */
const WALL_ONGOING = { src: "/awards/g2/additional-rewards/users-love-us.svg", alt: "G2 Users Love Us" };

/** `head={false}` drops the block's own heading and note. The Trust
    Center states them in its own section head, and two headings in a
    row read as the page losing its place. /about-us keeps them. */
export function AwardWall({ head = true }: { head?: boolean } = {}) {
  return (
    <div className="ab-wall">
      {head && (
        <div className="ab-wall-head">
          <h3 className="ab-wall-h">Recognised. Season after season.</h3>
          {/* LICENCE: the range ends at Spring 2025 and no total is
              printed. See the block comment on WALL. */}
          <p className="ab-wall-note">
            Fourteen consecutive G2 report seasons, Winter 2022 through Spring 2025. Every badge is a G2 report
            InstaSafe placed in, scored on verified customer reviews rather than on a submission we wrote about
            ourselves.
          </p>
        </div>
      )}

      <ol className="ab-wall-rows">
        {WALL.map((row) => (
          <li key={row.year}>
            <div className="ab-wall-y">
              <span className="ab-wall-yn">{row.year}</span>
              {/* one season per line, no separators. At 88px the
                  separated string wrapped mid-list and left every
                  line ending on a stranded middot; stacked, the
                  rail becomes the literal evidence for "season
                  after season". */}
              <span className="ab-wall-ys">
                {row.seasons.map((sn) => (
                  <i key={sn}>{sn}</i>
                ))}
              </span>
            </div>
            <ul className="ab-wall-b">
              {row.badges.map((b) => (
                <li key={b.src}>
                  <span className="ab-badge-plate">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {/* width/height are the artwork's own 92x106.
                        Every G2 badge shares it, so the intrinsic
                        ratio reserves the row height before a
                        single file arrives and the lazy loads
                        below the fold cost no reflow. */}
                    <img src={b.src} alt={b.alt} width={92} height={106} loading="lazy" decoding="async" />
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
        {/* the perpetual one, on the same rail so it is obviously
            part of the wall, with the outbound link occupying the
            four empty badge slots beside it rather than leaving a
            hole where the row runs short */}
        <li className="ab-wall-row--ongoing">
          <div className="ab-wall-y">
            <span className="ab-wall-yn">Ongoing</span>
            <span className="ab-wall-ys">
              <i>Not seasonal</i>
            </span>
          </div>
          <ul className="ab-wall-b">
            <li>
              <span className="ab-badge-plate">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={WALL_ONGOING.src} alt={WALL_ONGOING.alt} width={92} height={107} loading="lazy" decoding="async" />
              </span>
            </li>
          </ul>
          <p className="ab-wall-tail">
            Users Love Us is awarded once a product passes G2&apos;s review threshold, and it does not expire.
            <a className="ab-link" href="/awards/">
              See every award and recognition <ArrowUpRight weight="bold" aria-hidden="true" />
            </a>
          </p>
        </li>
      </ol>
    </div>
  );
}
