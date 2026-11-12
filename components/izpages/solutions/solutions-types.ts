import type { Icon } from "@phosphor-icons/react";
import type { Slot } from "@/components/home2/IzAnswerStrip";
import type { SpecRow } from "@/components/home2/IzSpecTable";
import type { Outcome } from "@/components/izpages/pro/IzOutcomes";
import type { ComponentType, ReactNode } from "react";
import type { ArtifactSlug } from "@/components/izoutcomes/artifacts";

/* ============================================================
   The section vocabulary for the fourteen /solutions/* pages.

   ONE RENDERER, FOURTEEN BODIES. Like IndustryPage, but where the
   industry template is deliberately locked, a solution page is chosen
   by predicament and its content master gives each page a DIFFERENT
   set of blocks — a comparison table here, a five-step pattern there,
   an engine-support ledger somewhere else. So the body is an ORDERED
   LIST OF SECTIONS, each a tagged union member below, and the renderer
   is a switch. Variety comes from which kinds a page uses and in what
   order, not from fourteen bespoke layouts that would drift apart.

   Every kind maps to a component that already exists in the library
   unless the comment says NEW. The renderer owns gutters: a section
   component that renders a bare div gets wrapped in `.iz-wrap` here,
   so nothing sticks to the viewport edge on a phone.
   ============================================================ */

export type CtaLink = { label: string; href: string };

/** The hero illustration.

   `slug` names the pair in public/solutions/hero/ — `<slug>.webp` (the
   1.4–1.5k-wide master) and `<slug>-1024.webp`. The renderer holds the
   intrinsic pixel size for each slug, because the files are NOT one
   uniform ratio (1.42 to 1.55) and both the `<img>`'s width/height and
   the stage's aspect-ratio have to be the file's own.

   `layout` is the hero's composition, not the artwork's: "wide" centres
   the copy and hangs the figure full width beneath it, "side" keeps the
   left-aligned copy and sets the figure beside it. Three pages take
   "side" because their scene is a single seated person the reader is
   meant to meet at eye level next to the claim; the other eleven read
   as a diagram and want the width. */
/** The hero illustration, in one of two forms.

    `SolutionHeroRaster` is the fourteen rendered scenes: a webp pair on
    disk, sized from HERO_ART_SIZE, cut off on the hero's bottom edge.

    `SolutionHeroNode` is a React component drawn live, for artwork
    that reacts to the pointer and therefore cannot be a picture: the
    calligram on /what-is-zero-trust, the draw-a-zero pad on
    /craft-a-zero-trust-strategy. */
export type SolutionHeroArt = SolutionHeroRaster | SolutionHeroNode;

export type SolutionHeroNode = {
  node: ComponentType;
  /** `side` puts the figure in its own column beside the copy. `wide`
      centres the copy and gives the figure the whole lower half, which
      is what an interactive wants: it needs the width, and it needs to
      be somewhere a thumb can reach. */
  layout: "side" | "wide";
};

export type SolutionHeroRaster = {
  slug: string;
  layout: "wide" | "side";
  alt: string;
  /** WIDE ONLY. How much of the picture's height the stage shows before
      the bottom edge cuts it (0–1). The default 0.66 suits scenes whose
      figure sits high; a desk scene with the person in the lower half
      needs 0.8+ or the frame stops at the shoulders. */
  show?: number;
  /** WIDE ONLY. Vertical anchor of the picture inside the stage, as an
      object-position y ("0%" = the top row is always visible). Raise it
      only when the top rows are empty margin the artist left. */
  focus?: string;
};

export type SolutionHero = {
  eyebrow: string;           // "VPN ALTERNATIVE" — rendered as the kicker
  h1: string;                // full sentence from the master
  highlight?: string;        // the words inside h1 that take the accent (must be a substring of h1)
  sub: string;
  primary?: CtaLink;         // default: Book a demo
  secondary?: CtaLink;       // e.g. "Compare VPN vs ZTNA" → "#compare"; "Visit the Trust Center" → /security
  art?: SolutionHeroArt;     // the hero illustration; see SolutionHeroArt
  /** Centre the copy and the buttons without an illustration. The wide
      art layout already centres; this is the same alignment for a page
      whose first fold is something other than a picture — the secure
      enterprise browser opens straight into its console, and a
      left-aligned lead over a centred window reads as two designs. */
  align?: "center";
};

/** mono key + one sentence, the master's KEY  text  pattern */
export type KeyedRow = { k: string; text: string; Icon?: Icon; href?: string; tone?: "neutral" | "retire" | "ga" | "beta" | "alpha" };

export type MatrixRow = {
  who: string;      // registry user id where one exists (sophia/alen/neha/arjun/ext-*) — renders IzAvatar + role; otherwise plain text
  whoLabel: string;
  device: string;
  path: string;
  controls: string;
};

export type FaqItem = { q: string; a: string };

/** `thumb` overrides IzRelatedRail's three-step art resolution (explicit
    thumb → the route's OG scene → the drawn placeholder). It is set on
    `kind: "case study"` links only, and always to that story's own hero
    photograph: those pages are photographed, so a card carrying the
    isometric drawing would not be the page it opens. */
/** `thumbLogo` is the other override: a product mark, centred and
    contained in the well instead of cover-fitted like a scene. Set it
    where the linked page is about one named third-party product — the
    GitLab card on the GitHub pages — and the reader recognises the
    mark faster than any drawing of a repository. */
export type RelatedLink = { title: string; href: string; kind: "platform" | "solution" | "industry" | "resource" | "case study"; desc: string; thumb?: string; thumbLogo?: { src: string; mono?: boolean; motif?: "halo" | "blueprint" } };

export type SolutionSection =
  /* IzAnswerStrip — the plain answer. `points` carry the master's numbered
     sub-arguments as title+body so a long answer never renders as a wall.
     `slot` varies per page (grant-deny / posture / terminal / json / art)
     so two consecutive pages never show the same proof panel. */
  | { kind: "answer"; id?: string; variant?: "proof" | "ledger" | "band"; eyebrow?: string; heading: string; headingEmphasis?: string; answer: string; long?: string[]; points?: { title: string; body: string }[]; facts?: { n: string; text: string }[]; slot?: Slot }
  /* IzSpecTable variant="versus" — two-column comparison (VPN vs InstaSafe, VPN-for-VoIP vs direct) */
  | { kind: "versus"; id?: string; heading: string; emphasis?: string; sub?: string; label?: string; usLabel: string; legacyLabel: string; rows: SpecRow[]; footNote?: string }
  /* IzSpecTable variant="ledger" | "checklist" — one-column spec ledger (coverage, framework mapping) */
  | { kind: "ledger"; id?: string; variant?: "ledger" | "checklist"; heading: string; emphasis?: string; sub?: string; label?: string; rows: SpecRow[]; footNote?: string }
  /* NEW `IzKeyedList` — the master's SCOPE / DELIVER / CONSTRAIN pattern.
     layout "rail" = ordered steps down a single accent rail (patterns, stages);
     layout "grid" = unordered 2-col cells (control stacks, what unifies, what you retire);
     layout "tiers" = GA / BETA / ALPHA bands (engine support) — tone drives the band colour. */
  | { kind: "keyed"; id?: string; layout: "rail" | "grid" | "tiers"; heading: string; emphasis?: string; sub?: string; rows: KeyedRow[]; footNote?: string }
  /* NEW `IzAccessMatrix` — SRA's WHO / DEVICE / BEST PATH / CONTROLS table with cast avatars */
  | { kind: "matrix"; id?: string; heading: string; emphasis?: string; sub?: string; rows: MatrixRow[] }
  /* IzProblemCards band=false — the alternatives landscape, a glossary of adjacent categories */
  | { kind: "cards"; id?: string; heading: string; emphasis?: string; headingTail?: string; cards: { Icon: Icon; title: string; body: string }[] }
  /* NEW `IzAside` — the honest-scope note (not a vault; when NOT to replace VDI; shadow SaaS is CASB) */
  | { kind: "aside"; id?: string; label: string; text: string; href?: CtaLink }
  /* the page's built use-case scenes section (components/usecases/*Scenes) — already exists per page */
  | { kind: "scenes" }
  /* IzOutcomes — exactly three; artifact from the registry; side alternates per page order */
  | { kind: "outcomes"; tag: string; title: string[]; accentFrom?: number; sub: string; artifact: ArtifactSlug; side: "left" | "right"; items: [Outcome, Outcome, Outcome] }
  /* ChatFaq */
  | { kind: "faq"; heading?: string; items: FaqItem[] }
  /* IzRelatedRail variant="cards" + the docs cards (kicker DOCS, opens new tab) appended from lib/docs-map.ts */
  | { kind: "related"; links: RelatedLink[] }
  /* IzFinalCta with page-specific title/sub */
  | { kind: "cta"; title: string; emphasis?: string; sub: string }
  /* an arbitrary built block inside the standard railed section — the
     secure browser's simulator, a legal document, the sitemap. The
     renderer supplies the section and the wrap; the node is the content. */
  /* `bare` is for a node that is ALREADY a section: the library has
     both kinds, and IzLogoGrid is the second — it renders its own
     `<section className="izlg iz-railed">` with its own `.iz-wrap`
     inside. Wrapping it again gives it two gutters and two rails, so
     the renderer stands back and emits the node alone. Everything
     wrapless (the default) stays wrapped — see
     feedback_wrapless_components. */
  | { kind: "node"; id?: string; node: ReactNode; bare?: boolean };

export type SolutionBody = {
  hero: SolutionHero;
  sections: SolutionSection[];
  /* Present only on the technical pages. Carrying it switches on the
     always-open contents rail AND the denser, larger-type rhythm
     (`.izso--tech`), because the two exist for the same reader: one
     who came for a specific answer rather than for the argument.
     Each entry's id must match a section's own id. */
  docNav?: { id: string; label: string }[];
};

export type SolutionBodies = Record<string, SolutionBody>;
