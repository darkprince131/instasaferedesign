/* Screenshot the specific places the audit flagged, so the findings get
 * looked at rather than trusted. Full-page at mobile width for the overlap
 * candidates, viewport shots for the overflow ones. */
import { pathToFileURL } from "node:url";
import fs from "node:fs";

const R = "C:/Instasafe Webdesign";
const OUT = "C:/Users/DARKPR~1/AppData/Local/Temp/claude/C--Instasafe-Webdesign/acd22ca8-baa1-4bcb-b229-db4d29495b72/scratchpad";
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

/* path, width, scrollToSelector, file */
const SHOTS = [
  ["/platform", 390, ".izpro-wmdesk", "m-platform-wm.png"],
  ["/platform/endpoint-controls", 390, "#controls", "m-endpoint-cards.png"],
  ["/platform/endpoint-controls", 390, ".ep-stack", "m-endpoint-hero.png"],
  ["/integrations", 1440, "footer", "d-integrations-foot.png"],
  ["/", 390, ".iaw", "m-home-flow.png"],
];

for (const [p, w, sel, file] of SHOTS) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 2, mobile: w < 700 });
  await send("Page.navigate", { url: "http://localhost:3000" + p });
  await new Promise((r) => setTimeout(r, 3200));
  await send("Runtime.evaluate", {
    expression: `(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (e) e.scrollIntoView({block:"center"}); return !!e; })()`,
    returnByValue: true,
  });
  await new Promise((r) => setTimeout(r, 1200));
  const shot = await send("Page.captureScreenshot", { format: "png" });
  if (shot && shot.data) {
    fs.writeFileSync(OUT + "/" + file, Buffer.from(shot.data, "base64"));
    console.log("shot", file, p, w + "px");
  } else console.log("FAILED", file);
}
try { await chrome.kill(); } catch { }
process.exit(0);
