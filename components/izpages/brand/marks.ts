/* ============================================================
   THE RECOGNITION MARKS — certifications, analysts, review sites.

   THESE ARE NOT OURS. Every file below belongs to the body that issued
   it. They are gathered here because they were scattered across four
   folders with three copies of the Gartner wordmark and two of the DSCI
   mark, and because the question "where is the G2 badge" was being
   answered by someone digging through the repo. One list, one page.

   NOTHING IS COPIED. Each `src` points at the file the live site
   already serves, so there is no second copy to go stale — the same
   reason the glossy logo originals live in brand-src/ rather than being
   duplicated into public/brand. The downloadable zip is built FROM
   these paths at bake time, so it cannot drift from the page either.

   THE CAPTIONS ARE THE SITE'S OWN. `label` is lifted verbatim from the
   alt text in IzFooterGrid, IzTrustBar and StoryTimeline. If a caption
   changes there it should change here, and the reverse — what a mark
   asserts is a claim, and two pages making it differently is how one of
   them ends up wrong. "DSCI Excellence Awards" rather than "DSCI", and
   "Gartner Peer Insights" rather than "Gartner", are both deliberate.

   bake-brand-kit.mjs reads the `src` strings out of this file and FAILS
   if one of them is not on disk, so a renamed asset cannot quietly
   produce a zip with a hole in it.
   ============================================================ */

export type Mark = {
  /** the path the live site already serves it from */
  src: string;
  /** the site's own alt text for it, verbatim */
  label: string;
  /** what it is, in one line */
  note: string;
  /** a dark tile, for art that is white or near-white */
  dark?: boolean;
};

export type MarkGroup = {
  id: string;
  head: string;
  lede: string;
  marks: Mark[];
};

export const MARK_GROUPS: MarkGroup[] = [
  {
    id: "certifications",
    head: "Certifications and compliance",
    lede:
      "The marks that say an audit happened or a regime applies. Use them where the claim is being made, not as decoration.",
    marks: [
      {
        src: "/logos/compliance/iso-27001.webp",
        label: "ISO 27001:2013 certified company",
        note: "The information-security management certification.",
      },
      {
        src: "/logos/compliance/aicpa-soc.webp",
        label: "AICPA SOC — Service Organizations",
        note: "The AICPA's SOC mark for service organisations.",
      },
      {
        src: "/logos/compliance/hipaa.webp",
        label: "HIPAA",
        note: "For material addressing US healthcare obligations.",
      },
      {
        src: "/logos/compliance/gdpr.webp",
        label: "GDPR ready",
        note: "For material addressing EU data-protection obligations.",
      },
      {
        src: "/logos/compliance/nist.svg",
        label: "NIST",
        note: "The institute's wordmark, for the standards we cite.",
      },
    ],
  },
  {
    id: "analysts",
    head: "Analysts and awards",
    lede:
      "Each of these names a specific recognition in a specific year. The year is part of the claim; a badge shown without it is a stronger statement than the award was.",
    marks: [
      {
        src: "/logos/compliance/gartner.svg",
        label: "Gartner",
        note: "The wordmark. InstaSafe was a representative vendor for Zero Trust Network Access in 2018.",
      },
      {
        src: "/logos/compliance/dsci.png",
        label: "DSCI Excellence Awards",
        note: "The Data Security Council of India's awards mark.",
      },
      {
        src: "/logos/compliance/deloitte-fast50.png",
        label: "Deloitte Technology Fast 50",
        note: "Deloitte Technology Fast 50 India. Ink sits inside a square canvas, so crop rather than height-cap it.",
      },
    ],
  },
  {
    id: "reviews",
    head: "Review platforms",
    lede:
      "The platform marks, for citing a rating. Quote the score and the count beside them, and link the source — a platform mark on its own says nothing a reader can check.",
    marks: [
      {
        src: "/logos/ratings/g2.svg",
        label: "G2",
        note: "The round mark. /logos/g2.svg is the same artwork, kept because older components point at it.",
      },
      {
        src: "/logos/ratings/gartner.svg",
        label: "Gartner Peer Insights",
        note: "Same wordmark file as above, used where the rating rather than the research is being cited.",
      },
      {
        src: "/logos/ratings/capterra.svg",
        label: "Capterra",
        note: "The wordmark. /logos/ratings/capterra-mark.svg is the symbol on its own.",
      },
    ],
  },
  {
    id: "g2-badges",
    head: "G2 season badges",
    lede:
      "The current season, which is the set the footer carries. A badge names its award and its season and may only be shown for that one; older seasons are still in /logos/g2badges and in /awards/g2 by season, and they stay there rather than on a deck.",
    marks: [
      {
        src: "/logos/g2badges/high-performer-spring-2025.svg",
        label: "G2 High Performer, Spring 2025",
        note: "",
      },
      {
        src: "/logos/g2badges/most-likely-to-recommend-spring-2025.svg",
        label: "G2 Users Most Likely To Recommend, Spring 2025",
        note: "",
      },
      {
        src: "/logos/g2badges/best-relationship-winter-2025.svg",
        label: "G2 Best Relationship, Winter 2025",
        note: "",
      },
      {
        src: "/logos/g2badges/easiest-to-use-winter-2025.svg",
        label: "G2 Easiest To Use, Winter 2025",
        note: "",
      },
      {
        src: "/logos/g2badges/users-love-us-milestone.svg",
        label: "G2 Users Love Us",
        note: "A milestone rather than a season, which is why it carries no date.",
      },
    ],
  },
];
