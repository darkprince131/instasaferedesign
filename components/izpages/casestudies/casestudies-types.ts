import type { Icon } from "@phosphor-icons/react";
import type { ArtifactSlug } from "@/components/izoutcomes/artifacts";
import type { Outcome } from "@/components/izpages/pro/IzOutcomes";
import type { KeyedRow, RelatedLink } from "@/components/izpages/solutions/solutions-types";

/* ============================================================
   The shape of a customer story.

   ONE RENDERER, SEVEN BODIES — the SolutionPage arrangement, minus
   the ordered-section machinery. A solution page is chosen by
   PREDICAMENT and each one argues differently, so its body is a list
   of tagged sections. A case study is not: every story answers the
   same four questions in the same order — who they are, what was in
   the way, what was put in place, what changed. So this is a FIXED
   RECORD and CaseStudyPage hard-codes the order, exactly as
   IndustryPage does for the locked vertical template. If something
   in the renderer needs an `if (path === …)`, it belongs here.

   ▸ THE GUARDRAILS ARE IN THE TYPE ◂ three fields exist to stop the
   old site's habits coming back with the copy:

     · `metrics[].cleared` — every headcount, device count and
       percentage from the 2019-era pages lives here with
       `cleared: false` and NOTHING RENDERS IT. The numbers are kept
       because losing them would mean re-deriving them from a dead
       site when legal finally clears one; they are not published
       because no customer has approved a figure attached to their
       own story. Flipping a flag to true is a decision with a name
       on it, not a copy edit.
     · `quote.org` — a SECTOR DESCRIPTOR, never a company. The
       stories are anonymous by contract: no names, no logos.
     · `putInPlace[].href` — every control named on a story must
       resolve to a platform page that actually documents it. A case
       study is the one page where a reader will click a control name
       to check the claim, and a dead link there reads as a bluff.
   ============================================================ */

/** Filter facets on the hub. Sector answers "is this my industry"… */
export type SectorKey =
  | "bfsi"
  | "it-bpm"
  | "logistics"
  | "real-estate"
  | "manufacturing"
  | "public-sector";

/** …and use case answers "is this my problem". A story carries both,
    because the two readers arrive from different places and neither
    one should have to read seven summaries to find their own. */
export type UseCaseKey =
  | "third-party"
  | "remote-access"
  | "device-trust"
  | "mfa"
  | "sap-erp"
  | "on-premise"
  | "voip"
  | "agentless";

export const SECTOR_LABEL: Record<SectorKey, string> = {
  bfsi: "Banking & BFSI",
  "it-bpm": "IT, ITES & BPM",
  logistics: "Logistics",
  "real-estate": "Real estate",
  manufacturing: "Manufacturing",
  "public-sector": "Government & PSU",
};

export const USECASE_LABEL: Record<UseCaseKey, string> = {
  "third-party": "Third-party access",
  "remote-access": "Remote access",
  "device-trust": "Device trust",
  mfa: "MFA",
  "sap-erp": "SAP & ERP",
  "on-premise": "On-premise",
  voip: "VoIP",
  agentless: "Agentless",
};

/** The right-hand card in the hero band — the facts a reader checks
    before deciding whether the story is about them. */
export type StoryProfile = {
  sector: string;
  footprint: string;
  geography: string;
  deployment: "cloud" | "on-premise" | "hybrid";
  products: { label: string; href: string }[];
};

/** An old-site figure, parked. See the header note — nothing renders
    a metric while `cleared` is false, and none of them are true yet. */
export type StoryMetric = { label: string; value: string; cleared: boolean };

export type StoryQuote = {
  /** verbatim from the original page; typography fixed, wording not */
  text: string;
  role: string;
  /** sector descriptor — NEVER a company name */
  org: string;
};

/** ONE PHOTOGRAPH, FIVE CROPS.
 *
 *  `focus` is the SUBJECT'S CENTRE as a percentage of the file's width
 *  and height, and it is the only reason one file can serve the 3:2
 *  hero plate, the 21:9 situation strip, the 4:3 hub card and the
 *  industry band without a second master. It is written straight into
 *  `object-position`, so a crop that would otherwise cut the subject in
 *  half slides to keep them. Measure it once, when the file lands.
 *
 *  `alt` DESCRIBES THE SCENE — never the company (the stories are
 *  anonymous by contract) and never the claim the section is making.
 *  "A support engineer at a counter in a bank branch's back-office
 *  hall", not "Secure third-party access to a mail server". */
export type StoryImage = {
  src: string;
  /** [x, y] as percentages — drives object-position */
  focus: [number, number];
  alt: string;
};

/** hero → plate, hub card, industry band, rail thumb, OG card ·
    situation → the 21:9 editorial strip · detail → the 4:5 portrait
    beside the put-in-place rail. */
export type StoryImages = {
  hero: StoryImage;
  situation: StoryImage;
  detail: StoryImage;
};

export type Story = {
  path: string;
  slug: string;
  sector: SectorKey[];
  useCases: UseCaseKey[];
  /** outcome-led and number-free — what changed, not how many seats */
  headline: string;
  /** the substring of `headline` that takes the accent */
  highlight?: string;
  /** one sentence, plain words, no jargon */
  summary: string;
  /** the story's three photographs — see StoryImage */
  images: StoryImages;
  profile: StoryProfile;
  /** 2–3 plain paragraphs: who they are, then what was happening */
  situation: string[];
  /** the challenge bullets, as a SET — equal cells, no order implied */
  inTheWay: { k: string; text: string; Icon?: Icon }[];
  /** the solution bullets, as an ORDER — a rail, each step linking to
      the platform page that documents the control it names */
  putInPlace: KeyedRow[];
  outcomes: {
    tag: string;
    title: string[];
    accentFrom?: number;
    sub: string;
    artifact: ArtifactSlug;
    side: "left" | "right";
    items: [Outcome, Outcome, Outcome];
  };
  metrics?: StoryMetric[];
  quote: StoryQuote;
  related: RelatedLink[];
  /** two cards, same treatment as SolutionPage's `.izso-docs` */
  docs: { label: string; url: string }[];
  cta: { title: string; emphasis?: string; sub: string };
};

export type StoryBodies = Record<string, Story>;
