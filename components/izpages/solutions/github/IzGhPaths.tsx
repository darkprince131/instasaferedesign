"use client";

/* ============================================================
   IzGhPaths — "Server gets hidden. Cloud gets fenced."

   The one distinction the whole GitHub page rests on, and the one
   readers get wrong: we can take a box you own off the internet, and
   we cannot take github.com off the internet. Said in prose it reads
   as a caveat. Drawn as two tracks with different last stations it
   reads as two architectures, which is what it is.

   STATIC BY DESIGN. docs feedback_interaction_placement puts heavy
   interactives at fold two and below and allows one signature per
   page; this sits at fold two but it is a diagram, not a toy. There
   is nothing here for a reader to operate, so there is nothing to
   fall back to when motion is reduced.

   Wrapless: SolutionPage's `node` kind supplies the section, the
   heading and the gutter.
   ============================================================ */

export type GhStation = {
  /** the mono column label — WHERE this station lives */
  where: string;
  title: string;
  detail: string;
  /** the station the track exists to protect; takes the accent fill */
  hold?: boolean;
};

export type GhTrack = {
  heading: string;
  /** the verb — "hidden" / "fenced" */
  tag: string;
  stations: [GhStation, GhStation, GhStation];
  note: string;
};

export function IzGhPaths({ tracks }: { tracks: GhTrack[] }) {
  return (
    <div className="izgh-paths">
      {tracks.map((t) => (
        <div className="izgh-track" key={t.heading}>
          <h3 className="izgh-track-h">
            {t.heading}
            <span className="izgh-track-tag">{t.tag}</span>
          </h3>
          {/* An ordered list: the path is the content, so a screen
              reader has to hear the stations in order too. The
              connectors are ::before/::after on the stations, so the
              list contains only <li> and nothing gets hoisted out. */}
          <ol className="izgh-stations">
            {t.stations.map((s) => (
              <li className="izgh-station" key={s.title} data-hold={s.hold ? "true" : undefined}>
                <span className="izgh-station-k">{s.where}</span>
                <p className="izgh-station-t">{s.title}</p>
                <p className="izgh-station-p">{s.detail}</p>
              </li>
            ))}
          </ol>
          <p className="izgh-track-note">{t.note}</p>
        </div>
      ))}
    </div>
  );
}
