"use client";

import { useState } from "react";

import { SCENE_THUMB } from "@/lib/og-scenes";

/* ============================================================
   00aw · IzRelatedRail — the `Related:` line already written at the
   bottom of nearly every Content Master page (~42 of them).

   NO 01–04 markers: related pages are a SET, not a sequence, and
   numbering them would assert an order the content does not have.
   The thumbnail plus the descriptor line is what earns the click —
   a bare list of page names is a sitemap, not a rail.

     cards    — thumbnail card per page. The default.
     clusters — compact text rail grouped by cluster, so it teaches
                site structure while it links. Best on industry
                pages and anywhere a full card grid would outweigh
                the section above it.

   ▸ THUMBNAILS ◂ a card resolves its art in three steps: an explicit
   `thumb` wins, then the isometric scene the linked route's SOCIAL CARD
   uses (lib/og-scenes.ts, keyed by href), then the drawn placeholder.
   The middle step is the one that matters: a rail card and the preview
   that appears when someone shares the same page are now the same
   drawing, so the site looks like one hand made it. Every route with a
   scene gets it; everything else keeps the motif, and a 404 falls back too, so
   the grid never renders as grey boxes or broken images.
   ============================================================ */

export type RelatedLink = {
  /** cluster/kind label — also selects the placeholder motif */
  kind?: "platform" | "solution" | "resource" | "industry" | (string & {});
  title: string;
  href: string;
  /** the descriptor line — this is what earns the click */
  desc?: string;
  /** e.g. "/related/zero-trust-application-access.webp" */
  thumb?: string;
  /** A PRODUCT MARK instead of a scene.

      A different thing from `thumb`, not a shorthand for it: a scene
      is artwork that fills a 16:9 well, and a logo is an object that
      has to be centred inside one with air around it and never
      cropped. Cover-fitting a 1:1 mark into 16:9 cuts a third off
      both sides of it, which is both ugly and, for somebody else's
      trademark, not ours to do. Use it only where the linked page is
      about one named product the reader will recognise faster by its
      mark than by a drawing.

      `mono` knocks a single-ink mark through to the page's own
      foreground, which is the ONLY way a near-black mark like
      GitHub's is visible on a dark theme. Never set it on a
      multi-colour mark: it would flatten the GitLab tanuki to a
      silhouette, and recolouring a brand's own palette is a different
      thing from rendering its one-ink version.

      `motif` is what the mark sits ON, and it is how two cards that
      carry the SAME mark stay distinguishable. The GitHub pair links
      to itself in both directions, so the overview card takes the
      accent halo and the brief card takes a blueprint field — one
      says headline, the other says drawing, before either title is
      read. */
  thumbLogo?: { src: string; mono?: boolean; motif?: "halo" | "blueprint" };
};

export type RelatedCluster = {
  label: string;
  links: { title: string; href: string }[];
};

type Props = {
  variant?: "cards" | "clusters";
  label?: string;
  links?: RelatedLink[];
  clusters?: RelatedCluster[];
  className?: string;
};

/* ---------- placeholder art ----------
   Drawn, not a grey rectangle: each motif is a one-idea diagram in
   the accent, so a rail of placeholders still reads as designed
   while the real thumbnails are being produced. */
function ThumbArt({ kind }: { kind?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 160 90" className="izrr-art" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {kind === "solution" ? (
        /* many paths converging into one */
        <g {...common}>
          <path d="M18 24h34c10 0 12 21 22 21h30" />
          <path d="M18 45h34" />
          <path d="M18 66h34c10 0 12-21 22-21" />
          <circle cx="104" cy="45" r="6" />
          <path d="M116 45h26" />
          <circle cx="18" cy="24" r="2.6" />
          <circle cx="18" cy="45" r="2.6" />
          <circle cx="18" cy="66" r="2.6" />
        </g>
      ) : kind === "resource" ? (
        /* a document: rules of text with one highlighted */
        <g {...common}>
          <rect x="44" y="16" width="72" height="58" rx="3" />
          <path d="M56 32h34M56 42h48M56 62h30" />
          <path d="M56 52h48" strokeWidth={2.6} />
        </g>
      ) : kind === "industry" ? (
        /* a skyline of governed sites */
        <g {...common}>
          <path d="M22 70h116" />
          <rect x="34" y="44" width="22" height="26" />
          <rect x="64" y="30" width="24" height="40" />
          <rect x="96" y="50" width="20" height="20" />
          <path d="M76 30V20" />
          <circle cx="76" cy="17" r="2.6" />
        </g>
      ) : (
        /* platform / default: one verified node inside a perimeter */
        <g {...common}>
          <circle cx="80" cy="45" r="7" />
          <circle cx="80" cy="45" r="19" strokeDasharray="3 5" />
          <circle cx="80" cy="45" r="31" strokeDasharray="2 7" />
          <path d="M80 14V6M80 84v-8M111 45h8M41 45h-8" />
        </g>
      )}
    </svg>
  );
}

/* The blueprint field behind a `motif: "blueprint"` mark. Drawn
   rather than a repeating-linear-gradient so the lines stay exactly
   1px at any DPR and the construction marks can sit where they mean
   something: on the mark's own centre lines. It is the same dashed
   vocabulary the page sections are ruled with (izgrid.css), which is
   what makes "a drawing of this thing" read instead of "graph
   paper". */
function BlueprintField() {
  return (
    <svg className="izrr-blueprint" viewBox="0 0 160 90" aria-hidden="true" preserveAspectRatio="none">
      <g stroke="currentColor" strokeWidth="0.5" fill="none">
        {[18, 36, 54, 72, 90, 108, 126, 142].map((x) => (
          <path key={`v${x}`} d={`M${x} 0V90`} strokeDasharray="2 4" opacity="0.5" />
        ))}
        {[18, 36, 54, 72].map((y) => (
          <path key={`h${y}`} d={`M0 ${y}H160`} strokeDasharray="2 4" opacity="0.5" />
        ))}
        {/* the two centre lines, solid: the axes a thing is drawn about */}
        <path d="M80 0V90M0 45H160" strokeWidth="0.7" opacity="0.9" />
        {/* corner ticks, as on a plate */}
        <path d="M74 45h12M80 39v12" strokeWidth="0.9" opacity="0.9" />
      </g>
    </svg>
  );
}

function Thumb({ link }: { link: RelatedLink }) {
  const [failed, setFailed] = useState(false);
  /* A mark wins over everything, including the scene: it is the most
     specific art a card can be given. It gets its own well modifier
     rather than `thumb`'s, because the two want opposite fits. */
  if (link.thumbLogo && !failed) {
    const { src, mono, motif = "halo" } = link.thumbLogo;
    return (
      <span className="izrr-thumb izrr-thumb--logo" data-motif={motif}>
        {motif === "blueprint" && <BlueprintField />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={mono ? "izrr-logo-mono" : undefined}
          src={src}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
        />
        {link.kind && <span className="izrr-kind">{link.kind}</span>}
      </span>
    );
  }
  /* hrefs are authored with and without a trailing slash across the site */
  const scene = SCENE_THUMB[link.href.replace(/\/+$/, "") || "/"];
  const src = link.thumb ?? scene;
  const showArt = !src || failed;
  return (
    /* The scenes are drawn on bone and are 5:4, so `cover` inside a 16:9
       thumb would crop a third of the illustration away. They are let-
       terboxed instead, on a ground the same bone as their own — which
       makes the letterbox invisible and the card read as one surface. */
    <span className={`izrr-thumb${!showArt && src === scene ? " izrr-thumb--scene" : ""}`}>
      {showArt ? (
        <ThumbArt kind={link.kind} />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} />
      )}
      {link.kind && <span className="izrr-kind">{link.kind}</span>}
    </span>
  );
}

export function IzRelatedRail({
  variant = "cards",
  label = "related",
  links = [],
  clusters = [],
  className,
}: Props) {
  const root = className ? `izrr izrr--${variant} ${className}` : `izrr izrr--${variant}`;

  return (
    <nav className={root} aria-label="Related pages">
      <p className="izrr-mlab">
        {label}
        <i aria-hidden="true">_</i>
      </p>

      {variant === "clusters" ? (
        <div className="izrr-clusters">
          {clusters.map((c) => (
            <div key={c.label} className="izrr-cluster">
              <p className="izrr-mlab izrr-mlab--sub">
                {c.label}
                <i aria-hidden="true">_</i>
              </p>
              {c.links.map((l) => (
                <a key={`${l.href}|${l.title}`} href={l.href} className="izrr-line">
                  <span>{l.title}</span>
                  <i aria-hidden="true">→</i>
                </a>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="izrr-cards">
          {/* keyed on href+title, not href alone: one rail linking twice to
              the same target is legitimate (the lab's fallback demo points
              all four cards at #relatedrail to show the three thumb states),
              and `key={l.href}` made those four collide. */}
          {links.map((l) => (
            <a key={`${l.href}|${l.title}`} href={l.href} className="izrr-card">
              <Thumb link={l} />
              <span className="izrr-body">
                <span className="izrr-title">
                  {l.title}
                  <i aria-hidden="true">→</i>
                </span>
                {l.desc && <span className="izrr-desc">{l.desc}</span>}
              </span>
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
