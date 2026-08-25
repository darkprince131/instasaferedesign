/* Targeted verification of the audit's suspicious findings.
 * Re-measures specific selectors with the real painted background, and
 * reports whether the element is genuinely low-contrast or whether the
 * first pass mis-read it (animation state, gradient, inherited alpha).
 */
import { pathToFileURL } from "node:url";
import fs from "node:fs";

const R = "C:/Instasafe Webdesign";
const { launch } = await import(pathToFileURL(R + "/node_modules/chrome-launcher/dist/index.js").href);
const WS = (await import(pathToFileURL(R + "/node_modules/ws/index.js").href)).default;

const chrome = await launch({ chromeFlags: ["--headless=new", "--hide-scrollbars", "--force-color-profile=srgb"] });
const list = await (await fetch(`http://127.0.0.1:${chrome.port}/json/list`)).json();
const ws = new WS(list[0].webSocketDebuggerUrl, { perMessageDeflate: false });
let id = 0;
const waits = new Map();
const send = (m, p = {}) => new Promise((r) => { const i = ++id; waits.set(i, r); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
await new Promise((r) => ws.on("open", r));
ws.on("message", (d) => { const m = JSON.parse(d); if (m.id && waits.has(m.id)) { waits.get(m.id)(m.result); waits.delete(m.id); } });
await send("Page.enable");

const TARGETS = [
  ["/vpn-alternative", 1440, ".izvz-session-who,.izvz-app-host,.izvz-session-meta"],
  ["/platform", 1440, ".cf-q,.iz-ey,.iph-ey"],
  ["/solutions/secure-access-for-github", 1440, ".izsc-kicker"],
  ["/", 1440, ".iaw-orange,.iaw-policy-app"],
  ["/", 1440, ".izfg-cell-head,.izfg-hiring,.consent-trigger"],
];

const PROBE = (sel) => `(() => {
  const out = [];
  const lum = (c) => { const m = c.match(/[\\d.]+/g); if (!m) return null;
    const [r,g,b] = m.slice(0,3).map(x => { x = +x/255; return x <= 0.03928 ? x/12.92 : Math.pow((x+0.055)/1.055, 2.4); });
    return 0.2126*r + 0.7152*g + 0.0722*b; };
  /* walk up for the first opaque painted background, and note gradients */
  const bgOf = (e) => { let n = e, grad = false;
    while (n && n !== document.documentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== "none") grad = true;
      const m = cs.backgroundColor.match(/[\\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0.5)) return { bg: cs.backgroundColor, grad, on: n.tagName + "." + (n.className||"").toString().split(" ")[0] };
      n = n.parentElement; }
    return { bg: "rgb(255,255,255)", grad, on: "html" }; };
  for (const e of document.querySelectorAll(${JSON.stringify(sel)})) {
    const r = e.getBoundingClientRect();
    const cs = getComputedStyle(e);
    const b = bgOf(e);
    const l1 = lum(cs.color), l2 = lum(b.bg);
    const ratio = (l1 === null || l2 === null) ? null : (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
    out.push({ sel: e.tagName.toLowerCase() + "." + (e.className||"").toString().trim().split(/\\s+/)[0],
      text: (e.textContent||"").replace(/\\s+/g," ").trim().slice(0,42),
      color: cs.color, bg: b.bg, bgFrom: b.on, gradient: b.grad,
      size: parseFloat(cs.fontSize), weight: cs.fontWeight, opacity: cs.opacity,
      visible: r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none",
      ratio: ratio === null ? null : +ratio.toFixed(2) });
  }
  return JSON.stringify(out);
})()`;

for (const [path, w, sel] of TARGETS) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "http://localhost:3000" + path });
  await new Promise((r) => setTimeout(r, 3000));
  const res = await send("Runtime.evaluate", { expression: PROBE(sel), returnByValue: true });
  let rows = [];
  try { rows = JSON.parse(res.result.value); } catch { }
  console.log("\n### " + path + "   " + sel);
  const seen = new Set();
  for (const r of rows) {
    const k = r.sel + r.color + r.bg;
    if (seen.has(k)) continue;
    seen.add(k);
    console.log(`  ${r.visible ? "vis" : "HID"} ${String(r.ratio).padStart(6)}:1  ${r.size}px w${r.weight} op${r.opacity}  ${r.sel.slice(0,26).padEnd(26)} fg=${r.color} bg=${r.bg}${r.gradient ? " [gradient above]" : ""} from=${r.bgFrom.slice(0,22)}  "${r.text}"`);
  }
}
try { await chrome.kill(); } catch { }
process.exit(0);
