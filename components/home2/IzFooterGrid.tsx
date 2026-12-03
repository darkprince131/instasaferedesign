"use client";

import { Logo } from "@/components/brand/Logo";
import { ConsentTrigger } from "@/components/consent/ConsentTrigger";
import { IzShieldField } from "./IzShieldField";
import { FOOTER_LEGAL, FOOTER_TRACKS } from "./iz-footer-data";

/* ============================================================
   IzFooterGrid — homepage footer built as a drawn lattice.

   Every link is its own bordered cell, so the footer reads as a
   schematic rather than a list. The brand cell carries the
   deflection field along its baseline: the page ends with the
   product doing its job.

   This is now the footer for every `.iz` page. `IzFooter` — the
   older list footer with the extra first column — is retired; the
   last three pages still on it (windows-login, single-sign-on and
   its login-race) were switched over in the 07 Sep 2026 mobile
   pass, where the mismatch showed up as "the footer is different".
   Whatever renders this must also import `izfootergrid.css`.
   ============================================================ */

/* Certifications and recognition, as the real marks rather than as
   text. A typed-out "ISO 27001" is a claim; the mark is the thing a
   security buyer scans a footer for and recognises without reading.
   Mixed art (flat SVG wordmarks, round seal rasters) is why each one
   carries its own height — see izfootergrid.css. */
/* G2 award badges — THE CURRENT SEASON, NOT THE LONGEST ROW (2026-09-07).
   The footer used to carry seven badges in G2's 2024 template: big
   category, big year, colour banner. G2 re-cut the template for 2025 —
   the season sits in a small bar at the top and the category is smaller
   — so at footer size the newer art reads less loudly than the older
   art did. It still wins: a badge is dated evidence, and a wall of
   "WINTER 2024" in the footer of a site shipping in 2026 reads as a
   company that stopped winning. Five current badges beat seven stale
   ones, and the height below is up to pay back the legibility.

   The four dated ones are the awards the About page lists for 2025;
   Users Love Us is a milestone with no season, so it closes the row the
   way it always did. The other four categories (Best Support, Easiest
   Setup, Momentum Leader, Easiest To Do Business With) are not dropped
   from the site — they are on /about-us with the year they were won.

   The year is IN THE FILENAME on purpose. Static assets here are served
   with max-age=2592000, so replacing artwork at a stable path fixes it
   only for people who have never seen it — the old file sits in every
   returning visitor's cache for thirty days. Bump the suffix whenever
   the badge art changes, or the fix will not reach the people already
   looking. */
const G2_AWARDS: { file: string; alt: string }[] = [
  { file: "high-performer-spring-2025.svg", alt: "G2 High Performer, Spring 2025" },
  { file: "most-likely-to-recommend-spring-2025.svg", alt: "G2 Users Most Likely To Recommend, Spring 2025" },
  { file: "best-relationship-winter-2025.svg", alt: "G2 Best Relationship, Winter 2025" },
  { file: "easiest-to-use-winter-2025.svg", alt: "G2 Easiest To Use, Winter 2025" },
  { file: "users-love-us-milestone.svg", alt: "G2 Users Love Us" },
];

type Badge = { file: string; alt: string; h: number };
const RECOGNITION: Badge[] = [
  { file: "aicpa-soc.webp", alt: "AICPA SOC — Service Organizations", h: 54 },
  { file: "iso-27001.webp", alt: "ISO 27001:2013 certified company", h: 54 },
  { file: "gartner.svg", alt: "Gartner", h: 20 },
  /* NOTE: this strip loads from /logos/compliance, which carried its OWN
     copy of the badge — both copies were 192x223 with only 101x178 of
     ink, so a height cap was sizing white margin. Both are cropped now;
     47 reproduces the 45px of ink that h56 used to put on screen. */
  { file: "dsci.png", alt: "DSCI Excellence Awards", h: 47 },
  { file: "deloitte-fast50.png", alt: "Deloitte Technology Fast 50", h: 46 },
  { file: "nist.svg", alt: "NIST", h: 17 },
  { file: "hipaa.webp", alt: "HIPAA", h: 30 },
  { file: "gdpr.webp", alt: "GDPR ready", h: 34 },
];

/* decorative rail — mirrors the measured-drawing rules between blocks */
function Rail() {
  return (
    <div className="izfg-rail" aria-hidden="true">
      <span className="izfg-rail-bar" />
      <span className="izfg-rail-node" />
      <span className="izfg-rail-bar" />
      <span className="izfg-rail-node" />
      <span className="izfg-rail-bar" />
    </div>
  );
}

export function IzFooterGrid() {
  return (
    <footer role="contentinfo" className="izfg">
      <div className="iz-wrap">
        <p className="izfg-corner">Footer</p>

        <Rail />

        {/* ---- brand cell + proof cells ---- */}
        <div className="izfg-top">
          <div className="izfg-brand">
            <div className="izfg-brand-copy">
              <a href="/" className="iz-mark izfg-mark">
                <Logo height={24} />
                <span className="iz-tag">ZTNA</span>
              </a>
              {/* The line introduces the award row directly underneath it.
                  It used to be a product claim about invisible apps, which
                  belongs on a product page — here it sat above seven G2
                  badges and explained none of them. */}
              <p className="izfg-tagline">
                Security teams trust it every day. Their reviews put these
                badges here.
              </p>
              {/* G2 awards, in a row under the tagline and above the
                  shield field. These keep their real colour in BOTH
                  themes — a G2 badge is an award, and a decolourised
                  award reads as a screenshot of one. */}
              <ul className="izfg-g2" aria-label="G2 awards">
                {G2_AWARDS.map((g) => (
                  <li key={g.file}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/logos/g2badges/${g.file}`} alt={g.alt} loading="lazy" decoding="async" />
                  </li>
                ))}
              </ul>
            </div>
            <IzShieldField className="izfg-field" height={188} />
          </div>

          <div className="izfg-proof">
            {/* THIS CELL HEADS A WALL OF CERTIFICATIONS AND AWARDS, so it has
                to be about being checked by outsiders. It used to read
                "Checked before access · 25 device checks · re-evaluated
                during the session" — a product feature, standing at the top
                of a grid of audit marks it explained none of. The page had
                already said 25 device checks twice by then (the capability
                rows and the stat band), so nothing is lost by moving it out.
                Named marks only: ISO 27001 and the AICPA SOC badge are the
                two certifications in the grid below. */}
            <div className="izfg-cell izfg-stat">
              <span className="izfg-cell-head">Independently assessed</span>
              <b>ISO 27001 · AICPA SOC</b>
              <span className="izfg-stat-sub">certified by outside auditors, not self-declared</span>
            </div>
            <div className="izfg-cell izfg-stat">
              <span className="izfg-cell-head">Built to</span>
              <b>NIST SP 800-207</b>
              <span className="izfg-stat-sub">the Zero Trust architecture standard</span>
            </div>
            {RECOGNITION.map((b) => (
              <div key={b.file} className="izfg-cell izfg-badge">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/logos/compliance/${b.file}`}
                  alt={b.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ ["--izfg-bh" as string]: `${b.h}px` }}
                />
              </div>
            ))}
          </div>
        </div>

        <Rail />

        {/* ---- link columns ----
             These used to be bordered cells, one box per link, which
             turned the navigation into a spreadsheet: every link read
             as a data point of equal weight and the eye had nowhere to
             start. Plain stacked lists under a quiet mono heading is
             the ordinary footer grammar, and it lets the drawn lattice
             above stay the thing that's drawn. */}
        <nav
          className="izfg-links"
          aria-label="Footer"
          style={{ ["--izfg-cols" as string]: FOOTER_TRACKS.length }}
        >
          {FOOTER_TRACKS.map((track) => (
            <div className="izfg-track" key={track.map((c) => c.head).join("+")}>
              {track.map((col) => (
                <div key={col.head} className="izfg-col">
                  <span className="izfg-colhead">{col.head}</span>
                  <ul>
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} className="izfg-link">
                          {l.label}
                          {l.badge && <span className="izfg-hiring">{l.badge}</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="izfg-base">
          <span>© 2026 InstaSafe Technologies Pvt. Ltd.</span>
          <span className="izfg-base-geo">Bengaluru · USA · Germany</span>
          {FOOTER_LEGAL.map((l) => (
            <a key={l.href} href={l.href} className="izfg-base-link">
              {l.label}
            </a>
          ))}
          <ConsentTrigger className="izfg-base-link" />
        </div>
      </div>
    </footer>
  );
}
