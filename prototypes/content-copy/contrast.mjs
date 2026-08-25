/* Corrected contrast sweep.
 *
 * The first pass mis-parsed CSS Color 4 output: Chrome serialises a
 * color-mix() background as `color(srgb 0.96 0.89 0.86)`, components on a
 * 0-1 scale, and the parser divided them by 255 again. Every element on a
 * mixed background therefore looked near-black and produced impossible
 * ratios like 1.00:1. This version reads both forms.
 */
import { pathToFileURL } from "node:url";
import fs from "node:fs";

const R = "C:/Instasafe Webdesign";
const { launch } = await import(pathToFileURL(R + "/node_modules/chrome-launcher/dist/index.js").href);
const WS = (await import(pathToFileURL(R + "/node_modules/ws/index.js").href)).default;

const src = fs.readFileSync(R + "/lib/indexable.ts", "utf8");
const paths = [...new Set([...src.matchAll(/"(\/[^"]*)"/g)].map((m) => m[1]))].filter((p) => !p.startsWith("/blog/"));

const chrome = await launch({ chromeFlags: ["--headless=new", "--hide-scrollbars", "--force-color-profile=srgb"] });
const list = await (await fetch(`http://127.0.0.1:${chrome.port}/json/list`)).json();
const ws = new WS(list[0].webSocketDebuggerUrl, { perMessageDeflate: false });
let id = 0;
const waits = new Map();
const send = (m, p = {}) => new Promise((r) => { const i = ++id; waits.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
await new Promise((r) => ws.on("open", r));
ws.on("message", (d) => { const m = JSON.parse(d); if (m.id && waits.has(m.id)) { waits.get(m.id)(m.result); waits.delete(m.id); } });
await send("Page.enable");

const PROBE = `(() => {
  const parse = (c) => {
    if (!c) return null;
    const nums = (c.match(/-?[\\d.]+(?:e-?\\d+)?/g) || []).map(Number);
    if (!nums.length) return null;
    let r, g, b, a = 1;
    if (/^color\\(/.test(c)) { [r, g, b] = nums; if (nums.length > 3) a = nums[3]; }   /* 0..1 */
    else { [r, g, b] = nums.map(n => n / 255); if (nums.length > 3) a = nums[3]; }      /* 0..255 */
    if ([r, g, b].some(v => v === undefined || Number.isNaN(v))) return null;
    return { r, g, b, a };
  };
  const lin = (x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
  const lum = (o) => 0.2126 * lin(o.r) + 0.7152 * lin(o.g) + 0.0722 * lin(o.b);
  const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  const bgOf = (e) => {
    let n = e, stack = [];
    while (n && n !== document.documentElement) {
      const cs = getComputedStyle(n);
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0.01) { stack.push(c); if (c.a > 0.99) break; }
      n = n.parentElement;
    }
    let base = { r: 1, g: 1, b: 1, a: 1 };
    for (let i = stack.length - 1; i >= 0; i--) base = over(stack[i], base);
    return base;
  };
  const seen = new Map();
  const els = [...document.querySelectorAll("body *")];
  for (const e of els) {
    const cs = getComputedStyle(e);
    if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity < 0.15) continue;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const direct = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 6);
    if (!direct) continue;
    let fg = parse(cs.color); if (!fg) continue;
    const bg = bgOf(e);
    if (fg.a < 0.99) fg = over(fg, bg);
    const l1 = lum(fg), l2 = lum(bg);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const fs = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700;
    const need = (fs >= 24 || (fs >= 18.66 && bold)) ? 3 : 4.5;
    if (ratio + 0.01 < need) {
      const cls = (e.className || "").toString().trim().split(/\\s+/)[0] || e.tagName.toLowerCase();
      const key = cls + "|" + cs.color + "|" + Math.round(fs);
      if (!seen.has(key))
        seen.set(key, { cls, ratio: +ratio.toFixed(2), need, fs: +fs.toFixed(1),
          text: (e.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 46), color: cs.color });
    }
  }
  return JSON.stringify([...seen.values()]);
})()`;

const all = {};
let i = 0;
for (const p of paths) {
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://localhost:3000" + p });
  await new Promise((r) => setTimeout(r, 2400));
  const res = await send("Runtime.evaluate", { expression: PROBE, returnByValue: true });
  try { all[p] = JSON.parse(res.result.value); } catch { all[p] = []; }
  i++;
  if (all[p].length) process.stdout.write(`${String(i).padStart(3)}/${paths.length} ${p} · ${all[p].length}\n`);
}
fs.writeFileSync(R + "/prototypes/content-copy/contrast.json", JSON.stringify(all, null, 1));
const tot = Object.values(all).reduce((a, v) => a + v.length, 0);
console.log("\nreal contrast failures:", tot);
try { await chrome.kill(); } catch { }
process.exit(0);
