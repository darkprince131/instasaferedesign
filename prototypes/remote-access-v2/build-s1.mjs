/* Builds prototypes/remote-access-v2/scene1.html — one composed still
   for "Collaboration & ERP access". Furniture is the kept iso set from
   the v1 prototype; everything added is the floating UI layer, drawn
   screen-aligned the way the reference set draws its cards. */
import fs from "node:fs";
import { chair } from "./chair2.mjs";
import { laptop } from "./laptop.mjs";

const { pal, parts } = JSON.parse(fs.readFileSync("prototypes/remote-access-v2/_s1-parts.json", "utf8"));

/* ---------- the floating panels ----------
   One size ladder (major / minor / chip), one corner radius, one
   stroke weight. Nearest panel is largest. Nothing overlaps the
   person or touches the plate. */
/* PAD is the one number that decides how these read. At 14 the label
   sat on the edge and the workspace tiles ran out of the bottom of
   their card with 2px to spare. One value, applied on all four sides
   of every card, and the card heights below are sized from it. */
const PAD = 18;

function panel({ x, y, w, h, label, rows = 3, accent = false, kind = "rows" }) {
  const r = 12;
  const clip = `clip-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  const body = [];
  /* the sheen is a band longer than the card; without this it escapes
     and lies across the scene as a pale diagonal streak */
  body.push(`<clipPath id="${clip}"><rect x="0" y="0" width="${w}" height="${h}" rx="${r}"/></clipPath>`);
  body.push(`<rect x="0" y="0" width="${w}" height="${h}" rx="${r}" class="g-fill"/>`);
  body.push(`<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${r - 0.5}" class="g-edge"/>`);
  /* the sheen: a soft diagonal band clipped to the card, which is what
     makes a flat translucent rect read as glass rather than as a tint */
  body.push(`<g clip-path="url(#${clip})"><path d="M${-h * 0.5} ${h} L${w * 0.42} 0 L${w * 0.62} 0 L${-h * 0.5 + w * 0.2} ${h} Z" class="g-sheen"/></g>`);
  body.push(`<line x1="${r}" y1="0.5" x2="${w - r}" y2="0.5" class="g-spec"/>`);

  body.push(`<text x="${PAD}" y="${PAD + 8}" class="g-lab">${label}</text>`);
  if (accent) body.push(`<circle cx="${w - PAD - 2}" cy="${PAD + 3}" r="3.4" class="g-dot"/>`);
  body.push(`<line x1="${PAD}" y1="${PAD + 18}" x2="${w - PAD}" y2="${PAD + 18}" class="g-rule"/>`);

  /* Each card's interior says what kind of thing it is, at a glance and
     at 60px: a record list has a label column and a value column; a
     report has bars standing on an axis; a workspace is a tray of app
     tiles. Three identical stacks of grey bars would have made the set
     read as placeholder. */
  if (kind === "rows") {
    for (let i = 0; i < rows; i++) {
      const yy = PAD + 34 + i * 16;
      body.push(`<rect x="${PAD}" y="${yy}" width="28" height="5" rx="2.5" class="g-row is-key"/>`);
      body.push(`<rect x="${PAD + 36}" y="${yy}" width="${(w - PAD * 2 - 36) * (i === 0 ? 0.92 : i === 1 ? 0.6 : 0.78)}" height="5" rx="2.5" class="g-row"/>`);
    }
  } else if (kind === "bars") {
    const hs = [0.4, 0.68, 0.52, 0.88];
    const base = h - PAD;
    const room = base - (PAD + 34);
    hs.forEach((f, i) => {
      const bh = room * f;
      body.push(`<rect x="${PAD + i * 15}" y="${base - bh}" width="8" height="${bh}" rx="2" class="g-bar"/>`);
    });
    body.push(`<line x1="${PAD}" y1="${base + 2.5}" x2="${w - PAD}" y2="${base + 2.5}" class="g-axis"/>`);
  } else if (kind === "grid") {
    const cw = (w - PAD * 2 - 12) / 3;
    for (let i = 0; i < 6; i++) {
      body.push(`<rect x="${PAD + (i % 3) * (cw + 6)}" y="${PAD + 34 + Math.floor(i / 3) * 22}" width="${cw}" height="16" rx="4" class="g-tile"/>`);
    }
  }
  return `<g class="card" transform="translate(${x},${y})">${body.join("")}</g>`;
}


/* The desk group ships shapes that do not belong in this crop: three
   panels and legs that sit past the end of its own top slab (the set
   was assembled from a wider desk), a standing folder that reads as a
   second laptop next to the real one, and a loose triangle on the
   desktop. They are removed from the GEOMETRY rather than hidden with
   CSS, because the cast shadow is a <use> of this group and author
   styles do not reach inside a use shadow tree — hiding them in CSS
   would leave their silhouettes in the shadow. */
function dropChildren(group, indices) {
  const open = group.indexOf(">") + 1;
  const head = group.slice(0, open);
  const body = group.slice(open, group.lastIndexOf("</g>"));
  const tail = group.slice(group.lastIndexOf("</g>"));
  const kids = body.match(/<[a-z]+[^>]*\/>/g) || [];
  if (!kids.length) throw new Error("desk: no children matched");
  const kept = kids.filter((_, i) => !indices.includes(i));
  return head + kept.join("") + tail;
}

const UI = [
  /* nearest and largest: the thing the use case is named for */
  panel({ x: 396, y: 6, w: 168, h: 122, label: "SAP ERP", accent: true, kind: "rows", rows: 3 }),
  /* further out, smaller, dimmer — the depth cue that keeps them a set */
  panel({ x: 556, y: 96, w: 128, h: 104, label: "REPORTS", kind: "bars" }),
  panel({ x: 524, y: 212, w: 132, h: 106, label: "WORKSPACE", kind: "grid" }),
].join("\n");

/* The plant stays where the source drew it: its group carries a stray
   shape from a neighbouring object, so translating the group pulls that
   stray across the plate. The dead space it was meant to fill is dealt
   with by the crop instead. */
const PLANT = parts[1];

const CHAIR = chair({ x: 292, y: 214, scale: 0.82, parts: "back" });
const DESK = dropChildren(parts[4], [3, 5, 6, 13, 14, 15]);

const LAPTOP = laptop({ x: 318, y: 152, scale: 0.44 });

const ART = `
<svg viewBox="0 0 686 392" xmlns="http://www.w3.org/2000/svg" id="scene">
  <defs>
    <radialGradient id="contact" cx="50%" cy="50%" r="50%">
      <stop offset="0%" class="cs-in"/>
      <stop offset="60%" class="cs-mid"/>
      <stop offset="100%" class="cs-out"/>
    </radialGradient>
    <filter id="cardshadow" x="-30%" y="-30%" width="180%" height="200%">
      <feDropShadow dx="0" dy="10" stdDeviation="9" class="ds"/>
    </filter>
    <!-- flattens whatever it is applied to into a single soft dark
         silhouette: colour out, alpha kept, blurred, then knocked back.
         Used on a squashed copy of the furniture so the ground shadow
         is the shape of the thing casting it. An ellipse under an
         isometric desk reads as a smudge, which is exactly what the
         first pass looked like. -->
    <filter id="shadowify" x="-40%" y="-60%" width="180%" height="260%">
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/>
      <feGaussianBlur stdDeviation="7"/>
    </filter>
  </defs>

  <g transform="translate(-58,-20) scale(1.06)">
    ${parts[0]}

    <!-- the ground shadow: the desk, chair and person squashed onto the
         floor plane and blurred. Drawn straight after the plate so the
         furniture itself covers the top of it. -->
    <g id="contacts" class="cast" filter="url(#shadowify)"
       transform="translate(0,300) scale(1.04,0.30) translate(0,-300) translate(22,7)">
      <use href="#chair"/>
      <use href="#s1-person"/>
      <use href="#s1-desk"/>
      <use href="#s1-plant"/>
    </g>

    ${PLANT}
    ${CHAIR}
    ${parts[3]}
    ${DESK}
    ${LAPTOP}
    ${parts[6]}

    <g id="ui" filter="url(#cardshadow)">
      ${UI}
    </g>
  </g>
</svg>`;

const CSS = `
:root{
  --bg:#0B0B0C; --fg:#ECEAE6; --muted:#8E8B86; --line:#2A2A2C; --card:#131315; --accent:#FF6A2C;
  --il-ink:#ECEAE6; --il-ink-soft:#83848D; --il-paper:#D9D5CC; --il-plate-3:#17171B;
  --il-device:#4B4B57; --il-device-2:#2A2A33; --il-device-3:#5C5C6A;
  --il-chip:#1B1B1E; --il-chip-line:#34343A; --il-warn:#FF6A2C;
  --mono:"IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,monospace;

  /* glass */
  --g-fill:rgba(255,255,255,.08);
  --g-edge:rgba(255,255,255,.22);
  --g-sheen:rgba(255,255,255,.055);
  --g-spec:rgba(255,255,255,.34);
  --g-ink:#ECEAE6;
  --g-row:rgba(255,255,255,.20);
  --ds:rgba(0,0,0,.45);
  --cs:0,0,0;
}
[data-theme="light"]{
  --bg:#F9F9F7; --fg:#1B1A17; --muted:#6D6963; --line:#E3DFD8; --card:#FFFFFF; --accent:#F2480A;
  --il-ink:#1B1A17; --il-ink-soft:#6D6963; --il-paper:#FFFFFF; --il-plate-3:#A2ABBF;
  --il-device:#5A5A66; --il-device-2:#3A3A44; --il-device-3:#73737F;
  --il-chip:#FFFFFF; --il-chip-line:rgba(20,18,12,.17); --il-warn:#F2480A;

  --g-fill:rgba(255,255,255,.88);
  --g-edge:rgba(20,18,12,.16);
  --g-sheen:rgba(255,255,255,.55);
  --g-spec:rgba(255,255,255,.9);
  --g-ink:#1B1A17;
  --g-row:rgba(20,18,12,.16);
  --ds:rgba(40,35,25,.20);
  --cs:40,44,60;
}
${pal}
/* the chair sat within a couple of steps of the plate and merged into
   it, which is what made the person read as floating. Lifted, after
   the generated palette so it wins. */
/* ---- SEPARATION PASS -------------------------------------------
   Measured, not eyeballed. Every object on this plate sat within
   1.07-1.3:1 of the plate it stands on, which is why the chair read
   as absent and the whole scene read as mush. The plate is pushed
   down the ramp so it behaves like a background, and each object
   family is pushed away from it. Target: no object-against-plate
   boundary under 2:1, and the two things that overlap - chair and
   sweater - at least 1.9:1 from each other.
   These override the generated tonal palette, which was tuned per
   family in isolation and never checked pairwise. */
:root{
  --c-plate-4b7abf:#161922; --c-plate-5889d6:#1C1F29; --c-plate-f3fbff:#2B3040;
  /* the chair goes graphite rather than indigo: it overlaps the sitter,
     and an indigo chair behind a violet sweater was 1.48:1 - two shapes
     of the same hue AND value. Neutral against violet separates on hue
     as well as on value. */
  /* five upholstery steps and three metal steps, the ramp the new
     chair is drawn with. Spaced against the plate above, not tuned in
     isolation. */
  --c-chair-1:#3A3E4A; --c-chair-2:#454A58; --c-chair-3:#525869;
  --c-chair-4:#666D80; --c-chair-5:#7C8496;
  --c-cloth-d8483d:#9E90D6; --c-cloth-b2323f:#8072BC;
  /* these two are the NEAR and FAR leg, not two shading steps on one
     object. Splitting them for contrast gave him odd socks. */
  --c-trouser-2b529e:#474D63; --c-trouser-5889d6:#4E5570;
  --c-laptop-e3f6fd:#5F6676; --c-laptop-ffffff:#6E7686;
  --c-laptop-lid:#6A7180; --c-laptop-deck:#4C5261;
  --c-metal:#9AA0B0; --c-metal-2:#8A90A0; --c-metal-hi:#C3C8D4; --c-metal-dk:#3A3E48;
}
[data-theme="light"]{
  --c-plate-4b7abf:#C0C6D6; --c-plate-5889d6:#CDD3E0; --c-plate-f3fbff:#E9ECF2;
  --c-chair-1:#3E434F; --c-chair-2:#4A5060; --c-chair-3:#575E71;
  --c-chair-4:#6B7284; --c-chair-5:#838A9B;
  --c-cloth-d8483d:#4A3D7E; --c-cloth-b2323f:#3B3067;
  --c-trouser-2b529e:#3A3F55; --c-trouser-5889d6:#41465E;
  --c-laptop-e3f6fd:#7B8090; --c-laptop-ffffff:#8B91A1;
  --c-laptop-lid:#868C9D; --c-laptop-deck:#6A7183;
  --c-metal:#8F95A5; --c-metal-2:#7F8595; --c-metal-hi:#B7BDC9; --c-metal-dk:#4A4F5B;
}


*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 ui-sans-serif,system-ui,Inter,sans-serif}
.wrap{max-width:1160px;margin:0 auto;padding:32px 24px 64px}
.bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
.kicker{font:600 11px/1 var(--mono);letter-spacing:1.6px;color:var(--accent)}
.tbtn{border:1px solid var(--line);background:var(--card);color:var(--fg);padding:8px 14px;border-radius:999px;font:inherit;font-size:13px;cursor:pointer}
.frame{border:1px solid var(--line);border-radius:16px;background:var(--card);padding:10px}
.frame svg{display:block;width:100%;height:auto}

/* contact shadow ramp */
.cs-in{stop-color:rgb(var(--cs));stop-opacity:.16}
.cs-mid{stop-color:rgb(var(--cs));stop-opacity:.08}
.cs-out{stop-color:rgb(var(--cs));stop-opacity:0}
.ds{flood-color:var(--ds)}
.cast{opacity:.62}
[data-theme="light"] .cast{opacity:.26}

/* glass cards */
.g-fill{fill:var(--g-fill)}
.g-edge{fill:none;stroke:var(--g-edge);stroke-width:1}
.g-sheen{fill:var(--g-sheen)}
.g-spec{stroke:var(--g-spec);stroke-width:1}
.g-lab{fill:var(--g-ink);font:600 10px var(--mono);letter-spacing:1.5px}
.g-rule{stroke:var(--g-edge);stroke-width:1}
.g-row{fill:var(--g-row)}
.g-row.is-key{opacity:.55}
.g-axis{stroke:var(--g-edge);stroke-width:1}
.g-tile{fill:var(--g-row)}
.g-bar{fill:var(--g-row)}
.g-dot{fill:var(--accent)}

/* depth: the further a card is, the quieter it gets */
#ui .card:nth-of-type(2){opacity:.86}
#ui .card:nth-of-type(3){opacity:.78}
`;

const HTML = `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>SRA scene 1 v2 — one portal, many tools</title>
<style>${CSS}</style></head><body>
<div class="wrap">
  <div class="bar">
    <div><div class="kicker">COLLABORATION &amp; ERP ACCESS</div><strong>One portal, many tools</strong></div>
    <button class="tbtn" id="theme">Light</button>
  </div>
  <div class="frame">${ART}</div>
</div>
<script>
document.getElementById('theme').addEventListener('click',e=>{const r=document.documentElement;const l=r.dataset.theme==='light';r.dataset.theme=l?'dark':'light';e.target.textContent=l?'Light':'Dark';});
</script></body></html>`;

fs.writeFileSync("prototypes/remote-access-v2/scene1.html", HTML);
console.log("wrote prototypes/remote-access-v2/scene1.html", fs.statSync("prototypes/remote-access-v2/scene1.html").size);
