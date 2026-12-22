"use client";

import { ArrowUpRight, CheckIcon, CopyIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

import { IzFooterGrid } from "@/components/home2/IzFooterGrid";
import { IzNav } from "@/components/home2/IzNav";
import { IzSideNav } from "@/components/home2/IzSideNav";
import { izFontVars } from "@/lib/iz-fonts";

import { MARK_GROUPS } from "./marks";

import "./brand.css";

/* ============================================================
   /brand — the logo, for everyone who has to put it on something.

   This page exists because the request arrives every month and the
   answer has always been a private reply with an attachment: a partner
   building a landing page, an event organiser who needs artwork for a
   backdrop by Friday, a new joiner setting up an email signature, a
   journalist writing us up. Every one of those was a person waiting on
   somebody in marketing to find a file.

   WHAT MAKES IT A PAGE RATHER THAN A ZIP LINK. Two things that a zip
   cannot do on its own: show the white logo on a dark background and the
   colour logo on a light one, so nobody picks the wrong ink; and carry
   the email-signature snippet as copyable text, which is the single most
   asked-for item and the one people get wrong most often.

   Everything it offers is baked by lib/scripts/bake-brand-kit.mjs from
   the six master SVGs in public/brand. Nothing here is hand-placed, so
   adding a size means adding it to the baker, not to this file.
   ============================================================ */

type Theme = "dark" | "paper";

const ANCHORS = [
  { id: "logos", label: "Logos" },
  { id: "email", label: "Email signature" },
  { id: "colour", label: "Colour" },
  { id: "using", label: "Using it" },
  { id: "recognition", label: "Recognition" },
];

/* The three inks, and the background each one is FOR. `tile` decides
   what the preview sits on: showing the white logo on the page's own
   background would show an empty box on paper and a correct logo on
   dark, which is exactly the confusion the page is here to remove. */
type Ink = "color" | "white" | "black";

const INK_NOTE: Record<Ink, { name: string; use: string; tile: "light" | "dark" }> = {
  color: { name: "Colour", use: "Light backgrounds. The default.", tile: "light" },
  white: { name: "White", use: "Dark backgrounds and photographs.", tile: "dark" },
  black: { name: "Black", use: "One-colour printing, etching, fax.", tile: "light" },
};

const LOCKUP_WIDTHS = [400, 800, 1600];
const MARK_WIDTHS = [256, 512, 1024];

type Asset = { kind: "lockup" | "mark"; ink: Ink };

const LOCKUPS: Asset[] = (["color", "white", "black"] as Ink[]).map((ink) => ({ kind: "lockup", ink }));
const MARKS: Asset[] = (["color", "white", "black"] as Ink[]).map((ink) => ({ kind: "mark", ink }));

function AssetCard({ kind, ink }: Asset) {
  const note = INK_NOTE[ink];
  const base = `/brand/instasafe-${kind}-${ink}`;
  const widths = kind === "lockup" ? LOCKUP_WIDTHS : MARK_WIDTHS;
  const label = `InstaSafe ${kind === "lockup" ? "logo" : "symbol"}, ${note.name.toLowerCase()}`;

  return (
    <figure className="izbr-card">
      <div className={`izbr-tile izbr-tile--${note.tile} izbr-tile--${kind}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${base}.svg`} alt={label} loading="lazy" decoding="async" />
      </div>
      <figcaption className="izbr-cap">
        <h3 className="izbr-cap-name">{note.name}</h3>
        <p className="izbr-cap-use">{note.use}</p>
        <p className="izbr-files">
          <a className="izbr-file izbr-file--lead" href={`${base}.svg`} download>
            SVG
          </a>
          <span className="izbr-file-sep" aria-hidden="true" />
          {widths.map((w) => (
            <a
              key={w}
              className="izbr-file"
              href={`/brand/png/instasafe-${kind}-${ink}-${w}.png`}
              download
            >
              {w}
              <span className="izbr-file-unit">px</span>
            </a>
          ))}
        </p>
      </figcaption>
    </figure>
  );
}

/* The four email files, each answering a different way mail clients
   break. The order is the order of likelihood, not of completeness. */
const EMAIL_FILES = [
  {
    file: "instasafe-email-logo.png",
    head: "The one to use",
    p: "Transparent, 360px wide so it stays sharp on a retina screen at a 180px display width. This is the file for a normal signature on a white or light background.",
    tile: "light" as const,
  },
  {
    file: "instasafe-email-logo-onwhite.png",
    head: "When the reader may be in dark mode",
    p: "The same logo on a solid white panel. Outlook's dark mode repaints the background behind a transparent PNG without touching the artwork, which turns the dark tagline invisible. A white panel survives it.",
    tile: "light" as const,
  },
  {
    file: "instasafe-email-logo-white.png",
    head: "On a dark band",
    p: "White ink, transparent, same size. For signature templates that sit the logo on a dark header strip.",
    tile: "dark" as const,
  },
  {
    file: "instasafe-email-mark.png",
    head: "When there is only room for the symbol",
    p: "The ring and sphere alone, 128px square. A one-line signature, a chat avatar, a profile picture.",
    tile: "light" as const,
  },
];

const SNIPPET = `<a href="https://instasafe.com/">
  <img src="https://instasafe.com/brand/instasafe-email-logo.png"
       width="180" alt="InstaSafe">
</a>`;

function Snippet() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <div className="izbr-snip">
      <div className="izbr-snip-bar">
        <span className="izbr-snip-label">Signature HTML</span>
        <button
          type="button"
          className="izbr-snip-copy"
          onClick={() => {
            navigator.clipboard?.writeText(SNIPPET).then(
              () => setCopied(true),
              () => {},
            );
          }}
        >
          {copied ? <CheckIcon size={14} weight="bold" /> : <CopyIcon size={14} weight="bold" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="izbr-snip-code">
        <code>{SNIPPET}</code>
      </pre>
      <p className="izbr-snip-note">
        Keep the <code>width</code> attribute. Outlook on Windows ignores CSS sizing and will
        otherwise render the file at its full 360px.
      </p>
    </div>
  );
}

/* Straight off the master SVGs, which is the only place these two should
   ever be read from. */
const COLOURS = [
  { name: "InstaSafe Orange", hex: "#F06823", on: "#ffffff", note: "The ring, and InstaSafe up to the capital S." },
  { name: "InstaSafe Purple", hex: "#652C8F", on: "#ffffff", note: "The sphere, and Safe." },
];

/* Stated as the thing to do and the thing not to do, side by side. Five
   rules, because a sixth nobody reads is worse than five everyone does. */
const RULES = [
  {
    do: "Leave clear space around it",
    p: "At least the height of the I in InstaSafe, on all four sides. Crowding is what makes a good logo look cheap.",
  },
  {
    do: "Scale both dimensions together",
    p: "Drag a corner, never an edge. A stretched logo is the one misuse people notice without being able to name.",
  },
  {
    do: "Switch ink rather than recolour",
    p: "If it will not sit on your background, take the white version or change the background. Do not tint it, outline it, or add a shadow.",
  },
  {
    do: "Never set the wordmark in a font",
    p: "The lettering is outlined paths on purpose, so nothing has to have the typeface and nothing reflows. Retyping it is how it last broke.",
  },
  {
    do: "Keep the colour logo off dark backgrounds",
    p: "The purple half of the wordmark disappears. That is what the white version is for.",
  },
];

export function IzBrand({ zipKb }: { zipKb: number }) {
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
      <IzSideNav items={ANCHORS} />

      <section className="izbr-stage iz-railed">
        <div className="iz-wrap">
          <div className="izbr-stage-in">
            <p className="izbr-eyebrow">Brand</p>
            <h1 className="izbr-h1">
              The InstaSafe logo, <em>ready to use</em>.
            </h1>
            <p className="izbr-lede">
              Vector masters, rendered PNGs at the sizes people actually ask for, and a logo sized
              for an email signature. Take what you need — no request, no reply to wait for.
            </p>
            <div className="izbr-cta">
              <a className="iz-btn iz-btn-pri" href="/brand/instasafe-brand-kit.zip" download>
                <DownloadSimpleIcon size={16} weight="bold" />
                Download everything
                <span className="izbr-cta-size">zip, {zipKb} KB</span>
              </a>
              <a className="iz-btn iz-btn-ghost" href="#email">
                Email signature
              </a>
            </div>
          </div>

          {/* The hero shows the logo it is handing out, at the size it is
              meant to be seen, on the background it is meant for. */}
          <div className="izbr-hero-pair">
            <div className="izbr-tile izbr-tile--light izbr-tile--hero">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/instasafe-lockup-color.svg" alt="The InstaSafe logo in colour" />
            </div>
            <div className="izbr-tile izbr-tile--dark izbr-tile--hero">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/instasafe-lockup-white.svg" alt="The InstaSafe logo in white" />
            </div>
          </div>
        </div>
      </section>

      <section className="izbr-sec iz-railed" id="logos">
        <div className="iz-wrap">
          <p className="izbr-secnote">The logo</p>
          <h2 className="izbr-h2">
            Three inks, and the background each one is for.
          </h2>
          <p className="izbr-sublede">
            Take the SVG wherever something will accept one — it has no resolution to run out of,
            which is what a pull-up banner and a conference backdrop need. The PNGs are for slides,
            documents and anything that refuses vectors.
          </p>

          <div className="izbr-grid">
            {LOCKUPS.map((a) => (
              <AssetCard key={`${a.kind}-${a.ink}`} {...a} />
            ))}
          </div>

          <h3 className="izbr-h3">The symbol on its own</h3>
          <p className="izbr-sublede">
            Square, no wordmark. For avatars, favicons, lanyards, stage badges, and anywhere the
            full logo would be too small to read.
          </p>
          <div className="izbr-grid">
            {MARKS.map((a) => (
              <AssetCard key={`${a.kind}-${a.ink}`} {...a} />
            ))}
          </div>
        </div>
      </section>

      <section className="izbr-sec izbr-sec--alt iz-railed" id="email">
        <div className="iz-wrap">
          <p className="izbr-secnote">Email signature</p>
          <h2 className="izbr-h2">Mail clients need a different file from the web.</h2>
          <p className="izbr-sublede">
            No mail client renders SVG, Outlook on Windows sizes an image by its pixels rather than
            by your CSS, and its dark mode repaints the background behind a transparent PNG. So the
            signature logo is a fixed-size raster, in four cuts.
          </p>

          <div className="izbr-mail">
            <ul className="izbr-mail-list">
              {EMAIL_FILES.map((e) => (
                <li key={e.file} className="izbr-mail-row">
                  <div className={`izbr-tile izbr-tile--${e.tile} izbr-tile--mail`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/brand/${e.file}`} alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="izbr-mail-body">
                    <h3 className="izbr-mail-head">{e.head}</h3>
                    <p>{e.p}</p>
                    <a className="izbr-file izbr-file--lead" href={`/brand/${e.file}`} download>
                      {e.file}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <Snippet />
          </div>
        </div>
      </section>

      <section className="izbr-sec iz-railed" id="colour">
        <div className="iz-wrap">
          <p className="izbr-secnote">Colour</p>
          <h2 className="izbr-h2">Two inks, and they do not move.</h2>
          <div className="izbr-swatches">
            {COLOURS.map((c) => (
              <div key={c.hex} className="izbr-swatch">
                <div className="izbr-swatch-chip" style={{ background: c.hex }} aria-hidden="true" />
                <div className="izbr-swatch-body">
                  <h3 className="izbr-swatch-name">{c.name}</h3>
                  <p className="izbr-swatch-hex">{c.hex}</p>
                  <p className="izbr-swatch-note">{c.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="izbr-sec izbr-sec--alt iz-railed" id="using">
        <div className="iz-wrap">
          <p className="izbr-secnote">Using it</p>
          <h2 className="izbr-h2">What keeps it looking like itself.</h2>
          <ul className="izbr-rules">
            {RULES.map((r) => (
              <li key={r.do} className="izbr-rule">
                <h3>{r.do}</h3>
                <p>{r.p}</p>
              </li>
            ))}
          </ul>

        </div>
      </section>

      {/* ---------------- RECOGNITION ----------------

          A DIFFERENT CLASS OF THING, AND IT SITS IN ITS OWN SECTION FOR
          THAT REASON. Everything above is ours to give away. Nothing
          here is: each mark belongs to the body that issued it, and the
          page has to say so where somebody is about to download one,
          not in a line at the bottom nobody reaches.

          They are gathered because they were spread across four folders
          with the Gartner wordmark duplicated three times, and "where
          is the G2 badge" was being answered by digging. The files
          themselves do not move — see marks.ts. */}
      <section className="izbr-sec iz-railed" id="recognition">
        <div className="iz-wrap">
          <p className="izbr-secnote">Recognition</p>
          <h2 className="izbr-h2">The certifications, analyst and review marks, in one place.</h2>
          <p className="izbr-sublede">
            These are not ours. Each one belongs to the body that issued it, and that body sets the
            rules for showing it. An award badge names an award and a season, and means only that
            — so keep the season on it, and keep a rating beside the score and the link it came
            from.
          </p>

          {MARK_GROUPS.map((g) => (
            <div className="izbr-mgroup" key={g.id}>
              <h3 className="izbr-h3">{g.head}</h3>
              <p className="izbr-sublede">{g.lede}</p>
              <ul className="izbr-marks">
                {g.marks.map((m) => (
                  <li key={m.src} className="izbr-mark">
                    <div
                      className={`izbr-tile izbr-tile--${m.dark ? "dark" : "light"} izbr-tile--mark-art`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={m.src} alt={m.label} loading="lazy" decoding="async" />
                    </div>
                    <h4 className="izbr-mark-name">{m.label}</h4>
                    {m.note && <p className="izbr-mark-note">{m.note}</p>}
                    <p className="izbr-files">
                      <a className="izbr-file izbr-file--lead" href={m.src} download>
                        {m.src.split("/").pop()}
                      </a>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* A SEPARATE ZIP, DELIBERATELY. These do not go in
              instasafe-brand-kit.zip: that file is handed to partners as
              "the InstaSafe logo", and bundling other companies'
              trademarks into it is how one of them ends up on a page
              nobody cleared. */}
          <div className="izbr-ask izbr-ask--split">
            <p>
              All of the marks above in one archive, separate from the logo kit on purpose. Check
              the issuing body&apos;s own rules before you publish one.
            </p>
            <a
              className="iz-btn iz-btn-ghost"
              href="/brand/instasafe-recognition-marks.zip"
              download
            >
              <DownloadSimpleIcon size={16} weight="bold" />
              Recognition marks
            </a>
          </div>

          <div className="izbr-ask">
            <p>
              Need something that is not here — a transparent EPS for a printer, artwork at a
              particular size for an event, an older G2 season, or permission in writing to use the
              logo in a case study?
            </p>
            <a className="izbr-ask-link" href="mailto:marketing@instasafe.com">
              marketing@instasafe.com
              <ArrowUpRight size={14} weight="bold" />
            </a>
          </div>
        </div>
      </section>

      <IzFooterGrid />
    </div>
  );
}
