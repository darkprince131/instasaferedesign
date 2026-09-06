/* The office chair, lifted out of the Freepik "modern future professions"
   set (31756129, bottom-right node) — the one node in these sets that
   draws a real chair: seat, back, armrest loops, gas lift, five-star
   base and castors.

   WHY IT IS HERE AT ALL. The desk set we build these scenes from ships a
   chair that is a back-panel and nothing else: no seat, no base. With
   the person drawn over it the figure reads as unsupported, and the
   moment a scene hides that panel he is sitting in mid-air. This chair
   is the fix, and it is the same isometric and the same light as
   everything else in the set.

   Shapes are untouched. Only fills are remapped: the source's two
   gradients become flat family tones, because the tonal system is flat
   by construction and a gradient here would be the one object on the
   plate shaded a different way. `data-src` keeps the original colour so
   the mapping is reversible. */

const MAP = {
  "rgb(62, 73, 99)": "--c-chair-443d89",
  "rgb(55, 64, 86)": "--c-chair-443d89",
  "rgb(44, 50, 64)": "--c-chair-302665",
  "url(\"#linear-gradient-17\")": "--c-chair-302665",
  "url(\"#linear-gradient-19\")": "--c-chair-3f65ae",
  "rgb(224, 224, 224)": "--c-metal-hi",
  "rgb(192, 192, 192)": "--c-metal-hi",
  "rgb(172, 175, 178)": "--c-metal-2",
  "rgb(146, 159, 179)": "--c-metal",
  "rgb(151, 157, 167)": "--c-metal",
  "rgb(170, 170, 170)": "--c-metal-2",
  "rgb(70, 70, 70)": "--c-metal-dk",
  "rgb(32, 32, 32)": "--c-metal-dk",
};

/* The two armrest loops and the brackets that join them to the seat.
   They are the one part of the chair that does not survive a mirror
   cleanly: each loop wraps toward the viewer, so the near one hoops
   across the sitter's chest once the chair is flipped. The far one is
   fine and is what keeps the chair from reading as a bare slab behind
   him, so it is kept and only the near one is dropped.

   The two loops carry the same fill in the source, so they are told
   apart by order: the first white pair is the far loop, the second is
   the near one, and the two dark brackets belong to the near loop. */
const ARM_WHITE = "rgb(224, 224, 224)";
const ARM_BRACKET = new Set(["rgb(55, 64, 86)", "rgb(44, 50, 64)"]);
function armOf(part, whiteSeen) {
  if (part.f === ARM_WHITE) return whiteSeen < 2 ? "far" : "near";
  if (ARM_BRACKET.has(part.f)) return "near";
  return null;
}

/* geometry as extracted, in the source file's own coordinates */
const PARTS = [
  { t: "path", f: "rgb(146, 159, 179)", d: "M334.78,367.05l-8.9,10.45-.33.3-1.12-.32v-.69l8-10.44-18.43-.8v-.69l18.86-.05-2.12-9.15,0-.35v-.69l4.81,9.95,17.67-3.36v.69L336.68,366l12.72,8.5v.69l-.39.25-.5.28Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(172, 175, 178)", d: "M334.78,365.65l-8.9,11.16-.33.3-1.12-.32,8-11.84L314,364.86l.2-.73,18.66-.72L330.7,355l0-.35,1.25-.12,3.56,8.67,17.08-2.62.59.66-16.46,3.34L349,374.2l.38.25-.39.25-.5.28Z", transform: "translate(-13.16)" },
  { t: "polygon", f: "rgb(192, 192, 192)", points: "312.6 376.55 321.58 365.27 335.36 374.64 335.75 374.41 335.92 374.31 335.76 374.2 323.12 364.31 339.64 360.96 339.31 360.6 322.2 363.22 318.63 354.55 317.69 354.64 317.7 354.81 319.87 363.44 301.13 364.15 301.02 364.55 319.55 364.64 311.54 376.55 312.35 376.77 312.6 376.55" },
  { t: "path", f: "rgb(32, 32, 32)", d: "M347.35,375.89a.89.89,0,1,0,.88-.89A.88.88,0,0,0,347.35,375.89Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(32, 32, 32)", d: "M313.93,366a.89.89,0,1,0,.88-.89A.88.88,0,0,0,313.93,366Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(32, 32, 32)", d: "M330.29,356.62a.89.89,0,1,0,.89-.89A.89.89,0,0,0,330.29,356.62Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(151, 157, 167)", d: "M332.43,364.19h0v-7.72h3.95v7.72h0a1,1,0,0,1-.59.81,3.11,3.11,0,0,1-2.79,0A1,1,0,0,1,332.43,364.19Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(170, 170, 170)", d: "M333,357.28a3.11,3.11,0,0,0,2.79,0,.86.86,0,0,0,0-1.62,3.08,3.08,0,0,0-2.79,0A.85.85,0,0,0,333,357.28Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(151, 157, 167)", d: "M333,356.31h0V345.73h2.88v10.58h0a.7.7,0,0,1-.43.58,2.24,2.24,0,0,1-2,0A.73.73,0,0,1,333,356.31Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(70, 70, 70)", d: "M333.38,346.32a2.27,2.27,0,0,0,2,0c.57-.33.57-.85,0-1.18a2.24,2.24,0,0,0-2,0A.62.62,0,0,0,333.38,346.32Z", transform: "translate(-13.16)" },
  { t: "path", f: "url(\"#linear-gradient-19\")", d: "M339.56,332.22l-1.78-19.32c-.11-1.25-1.13-1.63-2.28-.84l-.07.05a4.58,4.58,0,0,0-1.89,3.64l1.13,19.59.5,21.34,2.24-1.28,2.51-6.8Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(62, 73, 99)", d: "M318.76,336.38l19.31-11.15a1.07,1.07,0,0,1,1.13-.08h0l21.15,12.21-22.94,18-21.17-12.22Z", transform: "translate(-13.16)" },
  { t: "path", f: "url(\"#linear-gradient-17\")", d: "M339.92,348.6l-2.51,6.8,21.87-12.63a3.39,3.39,0,0,0,1.54-2.71l-.05-1.78c0-.94-.71-1.31-1.54-.83Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(224, 224, 224)", d: "M315.36,338.71a3.83,3.83,0,0,1-2-3.29c-.09-1.27-.08-2.88-.08-4.17,0-.62,0-1.15,0-1.53a5.1,5.1,0,0,1,.34-1.92,3.29,3.29,0,0,1,.57-1l.13-.16a14.93,14.93,0,0,1,4.07-3.71L333,314.48a2.25,2.25,0,0,1,2.22-.19,2.14,2.14,0,0,1,1,1.88c0,.91,0,1.72,0,2.2,0,1.13-4.07,12.37-7.63,14.42L318,338.93a1.84,1.84,0,0,1-.92.2A3.69,3.69,0,0,1,315.36,338.71Zm18.17-23.29L319,323.83a13.6,13.6,0,0,0-3.79,3.48l-.13.15a2.58,2.58,0,0,0-.38.72,4.16,4.16,0,0,0-.27,1.51h0c0,.39,0,.93,0,1.56,0,1.27,0,2.86.08,4.1a2.72,2.72,0,0,0,1.4,2.4,2,2,0,0,0,1.54.24L328,331.86c3.08-1.78,7-12.49,7.09-13.54,0-.45,0-1.23,0-2.1a1.11,1.11,0,0,0-.45-1,.71.71,0,0,0-.34-.08A1.66,1.66,0,0,0,333.53,315.42Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(224, 224, 224)", d: "M316.2,339.19a3.81,3.81,0,0,1-2-3.29c-.08-1.26-.08-2.86-.07-4.14,0-.63,0-1.18,0-1.56h0a4.89,4.89,0,0,1,.35-1.92,3.32,3.32,0,0,1,.56-1l.12-.15a15,15,0,0,1,4.08-3.72l14.57-8.4a2.2,2.2,0,0,1,2.22-.19,2.11,2.11,0,0,1,1,1.87c0,.68,0,1.42,0,2.2-.05,1.13-4.07,12.36-7.63,14.42l-10.63,6.14a1.91,1.91,0,0,1-.93.21A3.63,3.63,0,0,1,316.2,339.19Zm18.16-23.29-14.56,8.41a13.82,13.82,0,0,0-3.81,3.48l-.12.15a2.32,2.32,0,0,0-.37.72,4.14,4.14,0,0,0-.28,1.51h0c0,.4,0,.95,0,1.59,0,1.27,0,2.84.07,4.07a2.74,2.74,0,0,0,1.4,2.4,2,2,0,0,0,1.54.24l10.63-6.13c3.09-1.79,7.05-12.48,7.09-13.53,0-.46,0-1.24,0-2.11a1.13,1.13,0,0,0-.44-1,.78.78,0,0,0-.35-.08A1.73,1.73,0,0,0,334.36,315.9Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(55, 64, 86)", d: "M360,327.68a2.48,2.48,0,0,0-2.78,0l-14.56,8.4a13.49,13.49,0,0,0-1.42,1l-1.67-1a13.47,13.47,0,0,1,1.42-1l14.56-8.41a2.81,2.81,0,0,1,2.78,0Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(44, 50, 64)", d: "M360,328.63c-.62-.64-1.64-.69-2.78,0L342.69,337a12.09,12.09,0,0,0-1.42.95l-1.67-1v-1a4.15,4.15,0,0,0,1.42,0l14.56-8.4c1.15-.66,2.51-1.14,3.14-.51a6.29,6.29,0,0,1,1.31.55C360.43,327.9,360,328.63,360,328.63Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(224, 224, 224)", d: "M338,351.79a3.81,3.81,0,0,1-2-3.29c-.09-1.26-.08-2.85-.08-4.14,0-.63,0-1.17,0-1.56h0a5.06,5.06,0,0,1,.34-1.92,3.53,3.53,0,0,1,.57-1l.13-.15a14.62,14.62,0,0,1,4.07-3.71l14.57-8.41a2.2,2.2,0,0,1,2.22-.19,2.14,2.14,0,0,1,1,1.88c0,.91,0,1.72,0,2.19-.05,1.14-4.07,12.37-7.64,14.42L340.61,352a1.84,1.84,0,0,1-.92.21A3.7,3.7,0,0,1,338,351.79Zm18.17-23.29-14.57,8.41a13.89,13.89,0,0,0-3.79,3.48l-.13.15a2.4,2.4,0,0,0-.37.72,4,4,0,0,0-.28,1.52c0,.39,0,1,0,1.59,0,1.26,0,2.84.07,4.06a2.77,2.77,0,0,0,1.4,2.41,2.08,2.08,0,0,0,1.54.24l10.63-6.14c3.09-1.78,7.05-12.48,7.09-13.53,0-.46,0-1.23,0-2.1a1.11,1.11,0,0,0-.44-1,.67.67,0,0,0-.35-.08A1.64,1.64,0,0,0,356.19,328.5Z", transform: "translate(-13.16)" },
  { t: "path", f: "rgb(224, 224, 224)", d: "M338.86,352.27a3.82,3.82,0,0,1-2-3.29c-.08-1.26-.08-2.85-.07-4.14,0-.62,0-1.17,0-1.56h0a5.28,5.28,0,0,1,.35-1.92,3.67,3.67,0,0,1,.56-1l.13-.15a14.66,14.66,0,0,1,4.08-3.71l14.56-8.41a2.23,2.23,0,0,1,2.22-.19,2.12,2.12,0,0,1,1,1.88c0,.69,0,1.43,0,2.19,0,1.14-4.07,12.37-7.63,14.43l-10.63,6.13a1.88,1.88,0,0,1-.93.21A3.63,3.63,0,0,1,338.86,352.27ZM357,329l-14.56,8.4a13.93,13.93,0,0,0-3.8,3.48l-.13.15a2.84,2.84,0,0,0-.37.73,4.11,4.11,0,0,0-.28,1.51h0c0,.39,0,.95,0,1.59,0,1.26,0,2.84.07,4.06a2.73,2.73,0,0,0,1.41,2.41,2.08,2.08,0,0,0,1.54.24l10.63-6.14c3.08-1.78,7-12.48,7.09-13.53,0-.45,0-1.23,0-2.1a1.11,1.11,0,0,0-.44-1,.67.67,0,0,0-.35-.08A1.73,1.73,0,0,0,357,329Z", transform: "translate(-13.16)" },
];

/* the extracted set's own bounding box, used as the anchor so a caller
   positions the chair by where its castors touch the floor rather than
   by a number out of the source file */
export const CHAIR_BOX = { x: 301.02, y: 311.65, w: 59.8, h: 66.15 };

/** `place` puts the chair's base centre at (x, y) at the given scale.
 *  `flip` mirrors it: the source sitter faces away-right, ours faces
 *  down-left, so the chair has to turn to stand behind him. */
export function chair({ x, y, scale = 3, flip = false, id = "chair", arms = "far" }) {
  const cx = CHAIR_BOX.x + CHAIR_BOX.w / 2;
  const baseY = CHAIR_BOX.y + CHAIR_BOX.h;
  /* The armrest loops are the one part that does not survive the
     mirror: they wrap toward the viewer, so on a flipped chair they
     hoop across the sitter's front. Off by default where the chair is
     mirrored. */
  let whiteSeen = 0;
  const tagged = PARTS.map((p) => {
    const a = armOf(p, whiteSeen);
    if (p.f === ARM_WHITE) whiteSeen++;
    return { ...p, arm: a };
  });
  const parts = tagged.filter((p) => (arms === "both" ? true : arms === "none" ? !p.arm : p.arm !== "near"));
  const shapes = parts.map((p) => {
    const tok = MAP[p.f];
    if (!tok) throw new Error("unmapped fill " + p.f);
    const geo = p.d ? `d="${p.d}"` : `points="${p.points}"`;
    const tr = p.transform ? ` transform="${p.transform}"` : "";
    return `<${p.t} ${geo}${tr} fill="var(${tok})" data-src="${p.f}"/>`;
  });
  return `<g id="${id}" transform="translate(${x},${y}) scale(${flip ? -scale : scale},${scale}) translate(${-cx},${-baseY})">${shapes.join("")}</g>`;
}
