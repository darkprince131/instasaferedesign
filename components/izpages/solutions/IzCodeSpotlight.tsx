"use client";

import { ArrowRight } from "@phosphor-icons/react";

import { IzGhMascot } from "./github/IzGhMascot";

/* ============================================================
   IzCodeSpotlight — a page pointing at the code-platform pages.

   ▸ WHY IT IS NOT JUST A RELATED LINK ◂ secure remote access already
   ends with a related rail, and a rail entry is a title and a line
   that a reader skims past. Source code is the one destination on
   that page where the remote-access question has a different answer
   — the repository is not an app you publish, it is the thing an
   attacker is actually after — so it earns a block that says so,
   with somewhere to go at the end of it.

   ▸ TWO KINDS OF ART, AND WHY ◂ `mascot` is the extruded GitHub
   medallion from that page's hero. `logo` is the vendor mark, flat,
   in its own colours, on a plate.

   The GitLab tanuki CANNOT be extruded from the asset we ship. The
   mascot inflates ONE outline; GitLab's SVG is four facets that each
   carry a different red and only read as a tanuki when drawn with
   their own fills. Unioned (nonzero) the gaps between the wings fill
   in and it is a blob; overlaid (evenodd) the facets punch each
   other out; the first subpath alone is not the outline. Three
   attempts, three wrong drawings — so GitLab gets `logo` until
   somebody supplies a flattened single-path silhouette, at which
   point it can switch to `mascot` with no change here.

   Using the real mark flat is also the better trademark answer:
   GitLab's guidance, like GitHub's, asks that the logo not be
   recoloured or modified.

   ▸ DECORATIVE, AND NOT A CONTROL ◂ the mascot is `aria-hidden` and
   `pointer-events: none` inside its own component. The link is the
   button, which is the only thing here a keyboard reaches.
   ============================================================ */

export function IzCodeSpotlight({
  art,
  logo,
  logoAlt,
  eyebrow = "Source code",
  heading,
  emphasis,
  body,
  ctaLabel,
  ctaHref,
}: {
  art: "mascot" | "logo";
  /** file in public/logos/integrations, for `art: "logo"` */
  logo?: string;
  logoAlt?: string;
  eyebrow?: string;
  heading: string;
  emphasis?: string;
  body: string[];
  ctaLabel: string;
  ctaHref: string;
}) {
  /* The emphasis is matched rather than injected, so the copy stays
     one readable string in the data file instead of three fragments
     a translator would have to reassemble. */
  const parts = emphasis && heading.includes(emphasis) ? heading.split(emphasis) : null;

  return (
    <div className="izcs">
      <div className="izcs-copy">
        <span className="iz-ey">{eyebrow}</span>
        <h2 className="izcs-h">
          {parts ? (
            <>
              {parts[0]}
              <em>{emphasis}</em>
              {parts[1]}
            </>
          ) : (
            heading
          )}
        </h2>
        {body.map((p) => (
          <p key={p.slice(0, 28)}>{p}</p>
        ))}
        <a className="izsc-btn izsc-btn--primary izcs-cta" href={ctaHref}>
          {ctaLabel}
          <ArrowRight weight="bold" aria-hidden="true" />
        </a>
      </div>

      <div className="izcs-art" data-art={art}>
        {art === "mascot" ? (
          <IzGhMascot />
        ) : (
          <span className="izcs-plate">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/integrations/${logo}`} alt={logoAlt ?? ""} loading="lazy" decoding="async" />
          </span>
        )}
      </div>
    </div>
  );
}
