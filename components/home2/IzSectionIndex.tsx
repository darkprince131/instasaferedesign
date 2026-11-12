import type { SideNavItem } from "./IzSideNav";

/* ============================================================
   IzSectionIndex — the index that sits under the hero.

   ▸ WHY IT EXISTS WHEN THERE IS ALREADY A STICKY RAIL ◂
   IzSideNav is a rail that appears once you are already scrolling,
   collapsed to dots until you reach for it. It is good at telling a
   reader where they are, and useless to the reader who has not
   started yet — which is exactly the reader this is for.

   Two people open a page like this. One wants to be taught, and will
   read down. The other evaluates three products this afternoon, knows
   what MFA is, and wants the specification sheet. The second reader
   currently has to scroll past eight sections to find out whether we
   answer their RFP at all, and some of them simply leave.

   So the index is NOT sticky, it is one block under the hero, and it
   is lopsided on purpose: the full contents on the left for the first
   reader, and one highlighted shortcut on the right for the second.
   The shortcut is a button rather than a link in the list, because a
   link that looks like its eleven neighbours is not a shortcut.

   ▸ IT IS A SHORTCUT, NOT A GATE ◂ everything it points at is on the
   page below it. Nothing is hidden behind it, and a reader who
   ignores it loses nothing — see docs the interaction-placement rule.
   ============================================================ */

export function IzSectionIndex({
  items,
  highlight,
  label = "On this page",
  shortcutEyebrow = "Short on time?",
  shortcutLabel = "Go straight to the specifications",
  shortcutNote = "Every claim on this page as a checklist you can tick and copy into an RFP or a ticket.",
}: {
  items: SideNavItem[];
  /** the id of the entry the shortcut points at — usually the spec sheet */
  highlight: string;
  label?: string;
  shortcutEyebrow?: string;
  shortcutLabel?: string;
  shortcutNote?: string;
}) {
  /* The highlighted section is deliberately still in the list. It is
     where it belongs in the reading order, and a reader who scrolls
     the list should not find a gap where the spec sheet ought to be. */
  const target = items.find((i) => i.id === highlight);

  return (
    <nav className="izsx" aria-label={label}>
      <div className="iz-wrap izsx-in">
        <div className="izsx-list">
          <span className="iz-ey">{label}</span>
          <ul>
            {items.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`} className={i.id === highlight ? "is-key" : undefined}>
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {target && (
          <div className="izsx-short">
            <span className="izsx-short-ey">{shortcutEyebrow}</span>
            <a className="iz-btn iz-btn-pri izsx-short-btn" href={`#${target.id}`}>
              {shortcutLabel}
            </a>
            <p className="izsx-short-note">{shortcutNote}</p>
          </div>
        )}
      </div>
    </nav>
  );
}
