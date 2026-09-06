/* bake-casestudy-photos.mjs — turns the 24 generated case-study photos
   (Downloads/s<N><role>.png) into web assets under
   public/case-studies/<key>/ and prints a focus point per image.

   focus = centre of mass of local contrast (Laplacian energy), which on
   these centre-safe compositions lands on the subject. Eyeball the
   heroes and override in casestudies-data.tsx where it's off.

   node lib/scripts/bake-casestudy-photos.mjs            # all
   node lib/scripts/bake-casestudy-photos.mjs --sheets   # also contact sheets */
import sharp from "sharp";
import { mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const DL = "C:/Users/Darkprince131/Downloads";
const OUT = "public/case-studies";
const KEYS = ["banking","it-sector","logistics","real-estate","sap-access","erp-access","government","life-insurance"];
const ROLES = { hero: 2400, situation: 2400, detail: 1600 };
const sheets = process.argv.includes("--sheets");

async function focus(buf) {
  const { data, info } = await sharp(buf).grayscale().resize(320, null, { fit: "inside" }).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  let sx = 0, sy = 0, s = 0;
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x;
    const lap = Math.abs(4 * data[i] - data[i - 1] - data[i + 1] - data[i - W] - data[i + W]);
    // weight towards the safe zone a little so edge clutter doesn't drag it
    const wx = 1 - Math.abs(x / W - 0.5), wy = 1 - Math.abs(y / H - 0.5);
    const w = lap * lap * (0.4 + wx) * (0.4 + wy);
    sx += x * w; sy += y * w; s += w;
  }
  return [Math.round((sx / s / W) * 100), Math.round((sy / s / H) * 100)];
}

const rows = [];
const tiles = { hero: [], situation: [], detail: [] };
for (let i = 0; i < KEYS.length; i++) {
  const key = KEYS[i], n = i + 1;
  mkdirSync(join(OUT, key), { recursive: true });
  for (const [role, width] of Object.entries(ROLES)) {
    const src = join(DL, `s${n}${role}.png`);
    if (!existsSync(src)) { rows.push(`${key}/${role}: MISSING ${src}`); continue; }
    const img = sharp(src);
    const meta = await img.metadata();
    const [fx, fy] = await focus(await img.png().toBuffer());
    await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: 82 }).toFile(join(OUT, key, `${role}.webp`));
    if (role === "hero") {
      // 1200x630 cover crop around the focus point
      const ar = 1200 / 630;
      let cw = meta.width, ch = Math.round(cw / ar);
      if (ch > meta.height) { ch = meta.height; cw = Math.round(ch * ar); }
      const left = Math.min(Math.max(Math.round(meta.width * fx / 100 - cw / 2), 0), meta.width - cw);
      const top = Math.min(Math.max(Math.round(meta.height * fy / 100 - ch / 2), 0), meta.height - ch);
      await sharp(src).extract({ left, top, width: cw, height: ch }).resize(1200, 630).jpeg({ quality: 84 }).toFile(join(OUT, key, "hero-og.jpg"));
    }
    rows.push(`${key.padEnd(14)} ${role.padEnd(9)} ${meta.width}x${meta.height}  focus [${fx}, ${fy}]`);
    if (sheets) tiles[role].push(await sharp(src).resize(560, role === "detail" ? 700 : 373, { fit: "cover" }).png().toBuffer());
  }
}
console.log(rows.join("\n"));

if (sheets) {
  const SC = process.env.SC;
  for (const role of Object.keys(tiles)) {
    const th = role === "detail" ? 700 : 373, cols = 4, rowsN = 2;
    const comps = tiles[role].map((input, i) => ({ input, left: (i % cols) * 580 + 10, top: Math.floor(i / cols) * (th + 20) + 10 }));
    await sharp({ create: { width: cols * 580 + 10, height: rowsN * (th + 20) + 10, channels: 3, background: "#e8e6e0" } })
      .composite(comps).jpeg({ quality: 80 }).toFile(join(SC, `sheet-${role}.jpg`));
  }
  console.log("sheets written");
}
