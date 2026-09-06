"use client";

import { IZ_USER_BY_ID } from "@/components/home2/izUsers";
import { UcStage } from "../UcStage";
import { UcSession } from "../UcSession";
import { useAutoAdvance } from "../useAutoAdvance";

/* ============================================================
   HYB-02 · "No ceremony"

   THE ONLY SCENE IN THE KIT THAT STARTS FINISHED. Everything else opens
   on a question — pick a tile, press a button, wait for an approval —
   and resolves it in front of the reader. Hybrid work does not have
   that shape. The claim is that Tuesday at HQ and Wednesday at the
   kitchen table are the same working day, and a panel that made the
   reader watch a sign-in complete would have staged exactly the
   ceremony the page says does not happen. So the verdict is `granted`
   before anybody touches anything, and it stays granted.

   THE GESTURE IS A DAY STEPPER, and it is a stepper rather than a
   switch because three days in a row is a WEEK — an order, with a
   before and an after — where SRA-02's office/home switch is a pair.
   Arrows either side, three named days between them, and the reader can
   walk forward through the week or jump to a day. It advances on its
   own so a reader who never reaches for it still sees Wednesday
   resolve; it stops the moment they do.

   NOTHING ON THE CARD CHANGES EXCEPT WHERE HE IS. The `where` row takes
   the day's context and the rest of the panel re-resolves in one beat to
   exactly what it already said. That sameness IS the argument, and it
   only lands if the reader can see the panel actually redraw and come
   back with the same answer — a card that never flickered would be
   read as a card that was not asked.

   THE READOUT COUNTS PROMPTS, because that is the number a person
   feels. Not a latency figure, not a percentage: how many times the day
   interrupted them. Zero, in the office and out of it.

   ARMS FOLDED, LOOKING UP-RIGHT, no device in the frame — so the card
   takes the right column and nothing is painted anywhere. A scene about
   an absence of ceremony has no screen to show.
   ============================================================ */

const USER = "alen";

const IC = (n: string) => `/illustrations/contexts/${n}.svg`;

/* Three days from the page's own sentence — Tuesday at HQ, Wednesday at
   home — with the third the one hybrid actually breaks on: somebody
   else's building. */
const DAYS = [
  { id: "tue", day: "Tue", where: "office", icon: IC("office") },
  { id: "wed", day: "Wed", where: "home", icon: IC("home") },
  { id: "thu", day: "Thu", where: "client site", icon: IC("client") },
];

export function Hyb02() {
  const user = IZ_USER_BY_ID[USER];
  const { ref, index, setIndex, pause, resume } = useAutoAdvance(DAYS.length, 3000);
  const day = DAYS[index];

  const rows = [
    { k: "signed in", v: "once, at 08:58" },
    { k: "device", v: user.device.host },
    { k: "where", v: `${day.day} · ${day.where}`, icon: day.icon },
  ];

  const step = (d: number) => setIndex((index + d + DAYS.length) % DAYS.length);

  return (
    <div className="uc-scene" ref={ref} onPointerEnter={pause} onPointerLeave={resume}>
      <div className="uc-scene-grid">
        <div className="uc-scene-figure">
          <UcStage cutout="cut-06" slots={{}} />
          <p className="uc-caption">{user.handle} · same laptop · three days</p>
        </div>

        <div className="uc-scene-window">
          {/* THE STEPPER OWNS THE SCENE'S ONE ORANGE. It is the only
              control here, so the accent belongs to the day the reader
              is standing on and to nothing else on the panel. */}
          <div className="uc-steps" role="group" aria-label="Day of the week">
            <button
              type="button"
              className="uc-steps-arrow"
              aria-label="Previous day"
              onClick={() => step(-1)}
              onFocus={pause}
              onBlur={resume}
            >
              &lsaquo;
            </button>
            <ul className="uc-steps-track">
              {DAYS.map((d, i) => (
                <li key={d.id}>
                  <button
                    type="button"
                    className="uc-steps-seg"
                    data-on={i === index || undefined}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => setIndex(i)}
                    onFocus={pause}
                    onBlur={resume}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="uc-steps-pic" src={d.icon} alt="" decoding="async" />
                    <span className="uc-steps-day">{d.day}</span>
                    <span className="uc-steps-where">{d.where}</span>
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="uc-steps-arrow"
              aria-label="Next day"
              onClick={() => step(1)}
              onFocus={pause}
              onBlur={resume}
            >
              &rsaquo;
            </button>
          </div>

          <UcSession
            title="InstaSafe · access"
            rows={rows}
            verdict={{ label: "granted", tone: "allow" }}
            log="granted · 0 prompts"
            size="big"
            who={user}
          />
          <p className="uc-caption">verification is identical; only the row naming the place moves</p>
        </div>
      </div>
    </div>
  );
}
