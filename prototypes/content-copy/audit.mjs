/* UI/UX audit harness.
 *
 * Drives headless Chrome over CDP and runs one battery of checks per page at
 * two widths. Everything it reports is measured in the rendered page, not
 * inferred from source, so a finding is something a visitor could actually
 * hit. Writes prototypes/content-copy/audit.json.
 *
 * Run: node prototypes/content-copy/audit.mjs
 */
import { pathToFileURL } from "node:url";
import fs from "node:fs";

const R = "C:/Instasafe Webdesign";
const { launch } = await import(pathToFileURL(R + "/node_modules/chrome-launcher/dist/index.js").href);
const WS = (await import(pathToFileURL(R + "/node_modules/ws/index.js").href)).default;

const src = fs.readFileSync(R + "/lib/indexable.ts", "utf8");
const paths = [...new Set([...src.matchAll(/"(\/[^"]*)"/g)].map((m) => m[1]))].filter((p) => !p.startsWith("/blog/"));

const chrome = await launch({
  chromeFlags: ["--headless=new", "--disable-lcd-text", "--force-color-profile=srgb", "--hide-scrollbars"],
});
const list = await (await fetch(`http://127.0.0.1:${chrome.port}/json/list`)).json();
const ws = new WS(list[0].webSocketDebuggerUrl, { perMessageDeflate: false });
let id = 0;
const waits = new Map();
const send = (m, p = {}) =>
  new Promise((res) => {
    const i = ++id;
    waits.set(i, res);
    ws.send(JSON.stringify({ id: i, method: m, params: p }));
  });
await new Promise((r) => ws.on("open", r));
ws.on("message", (d) => {
  const m = JSON.parse(d);
  if (m.id && waits.has(m.id)) {
    waits.get(m.id)(m.result);
    waits.delete(m.id);
  }
});
await send("Page.enable");
await send("Runtime.enable");

/* The battery. Returns findings[] for the current viewport. */
const PROBE = `(() => {
  const out = [];
  const vw = innerWidth;
  const add = (sev, kind, msg, el) => out.push({ sev, kind, msg, el: el || "" });
  const sel = (e) => {
    if (!e || !e.tagName) return "";
    let s = e.tagName.toLowerCase();
    if (e.id) return s + "#" + e.id;
    const c = (e.className && typeof e.className === "string") ? e.className.trim().split(/\\s+/).slice(0,2).join(".") : "";
    return c ? s + "." + c : s;
  };
  const txt = (e) => (e.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 60);
  const vis = (e) => {
    const cs = getComputedStyle(e);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return false;
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };

  /* 1. page-level horizontal overflow */
  const de = document.documentElement;
  if (de.scrollWidth > de.clientWidth + 1)
    add("high", "overflow-page", "Page scrolls sideways: content is " + (de.scrollWidth - de.clientWidth) + "px wider than the screen");

  /* 2. individual elements crossing the right edge */
  const all = [...document.querySelectorAll("body *")].filter(vis);
  const spill = [];
  for (const e of all) {
    const r = e.getBoundingClientRect();
    if (r.width === 0) continue;
    if (r.right > vw + 2 && r.left < vw && r.width < vw * 2) {
      const cs = getComputedStyle(e);
      if (cs.position === "fixed") continue;
      let par = e.parentElement, clipped = false;
      while (par && par !== document.body) {
        const pcs = getComputedStyle(par);
        if (pcs.overflow !== "visible" || pcs.overflowX !== "visible") { clipped = true; break; }
        par = par.parentElement;
      }
      if (!clipped) spill.push({ s: sel(e), over: Math.round(r.right - vw), t: txt(e) });
    }
  }
  const seenSpill = new Set();
  for (const s of spill.slice(0, 40)) {
    if (seenSpill.has(s.s)) continue;
    seenSpill.add(s.s);
    add("high", "overflow-el", "Sticks out " + s.over + "px past the right edge: " + (s.t || "(no text)"), s.s);
  }

  /* 3. broken or unsized images */
  for (const img of document.images) {
    if (!vis(img) && img.getBoundingClientRect().width === 0) continue;
    if (img.complete && img.naturalWidth === 0)
      add("high", "img-broken", "Image fails to load: " + (img.currentSrc || img.src).split("/").pop(), sel(img));
    if (!img.hasAttribute("alt"))
      add("med", "img-alt", "Image has no alt attribute: " + (img.currentSrc || img.src).split("/").pop(), sel(img));
    const r = img.getBoundingClientRect();
    if (r.width > 4 && img.naturalWidth > 0 && img.naturalWidth > r.width * devicePixelRatio * 2.5)
      add("low", "img-oversize", "Image is " + img.naturalWidth + "px wide but renders at " + Math.round(r.width) + "px", sel(img));
  }

  /* 4. heading structure */
  const hs = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].filter(vis);
  const h1s = hs.filter((h) => h.tagName === "H1");
  if (h1s.length === 0) add("high", "h1-missing", "Page has no visible H1");
  if (h1s.length > 1) add("med", "h1-multi", "Page has " + h1s.length + " H1s: " + h1s.map(txt).join(" / "));
  let prev = 0;
  for (const h of hs) {
    const lvl = +h.tagName[1];
    if (prev && lvl > prev + 1)
      add("low", "h-skip", "Heading jumps from H" + prev + " to H" + lvl + ": " + txt(h), sel(h));
    prev = lvl;
  }

  /* 5. tiny text in real content */
  const tiny = new Map();
  for (const e of all) {
    if (!e.childNodes.length) continue;
    const direct = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 8);
    if (!direct) continue;
    const fs = parseFloat(getComputedStyle(e).fontSize);
    if (fs && fs < 11.5) {
      const k = sel(e) + "|" + Math.round(fs);
      if (!tiny.has(k)) tiny.set(k, { fs, s: sel(e), t: txt(e) });
    }
  }
  for (const v of [...tiny.values()].slice(0, 8))
    add("med", "text-tiny", "Text renders at " + v.fs.toFixed(1) + "px: " + v.t, v.s);

  /* 6. clipped text (content taller than its hidden-overflow box) */
  for (const e of all) {
    const cs = getComputedStyle(e);
    if (cs.overflow !== "hidden" && cs.overflowY !== "hidden") continue;
    if (cs.webkitLineClamp && cs.webkitLineClamp !== "none") continue;
    const r = e.getBoundingClientRect();
    if (r.height < 12) continue;
    if (e.scrollHeight > e.clientHeight + 6 && e.clientHeight > 0 && (e.textContent || "").trim().length > 20)
      add("med", "text-clipped", "Text is cut off (" + (e.scrollHeight - e.clientHeight) + "px hidden): " + txt(e), sel(e));
  }

  /* 7. mobile tap targets */
  if (vw < 700) {
    const small = [];
    for (const e of document.querySelectorAll("a,button,[role=button]")) {
      if (!vis(e)) continue;
      const r = e.getBoundingClientRect();
      if (r.width < 24 || r.height < 24) small.push(sel(e) + " " + Math.round(r.width) + "x" + Math.round(r.height));
    }
    if (small.length) add("med", "tap-small", small.length + " tap targets under 24px: " + small.slice(0, 4).join(", "));
  }

  /* 8. section rhythm: vertical padding of top-level sections */
  const secs = [...document.querySelectorAll("main > section, body > section, .iz-section, [class*='-sec']")].filter(vis);
  const pads = [];
  for (const s of secs) {
    const cs = getComputedStyle(s);
    const pt = parseFloat(cs.paddingTop), pb = parseFloat(cs.paddingBottom);
    if (pt > 8 || pb > 8) pads.push({ s: sel(s), pt: Math.round(pt), pb: Math.round(pb) });
  }
  if (pads.length > 2) {
    const tops = [...new Set(pads.map((p) => p.pt))].sort((a, b) => a - b);
    if (tops.length > 3)
      add("low", "rhythm", "Section top padding uses " + tops.length + " different values: " + tops.join(", ") + "px");
  }

  /* 9. gaps: unusually large empty vertical space between sections */
  const tops = secs.map((s) => s.getBoundingClientRect());
  for (let i = 1; i < tops.length; i++) {
    const gap = tops[i].top - tops[i - 1].bottom;
    if (gap > 160) add("low", "gap-big", "Empty gap of " + Math.round(gap) + "px between sections " + i + " and " + (i + 1));
  }

  /* 10. contrast of body text against its painted background */
  const lum = (c) => {
    const m = c.match(/[\\d.]+/g);
    if (!m) return null;
    const [r, g, b] = m.slice(0, 3).map((x) => {
      x = +x / 255;
      return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const bgOf = (e) => {
    let n = e;
    while (n && n !== document.documentElement) {
      const bg = getComputedStyle(n).backgroundColor;
      const m = bg.match(/[\\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0.5)) return bg;
      n = n.parentElement;
    }
    return "rgb(255,255,255)";
  };
  const seenC = new Set();
  let checked = 0;
  for (const e of all) {
    if (checked > 400) break;
    const direct = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 12);
    if (!direct) continue;
    checked++;
    const cs = getComputedStyle(e);
    const l1 = lum(cs.color), l2 = lum(bgOf(e));
    if (l1 === null || l2 === null) continue;
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const fs = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700;
    const large = fs >= 24 || (fs >= 18.66 && bold);
    const need = large ? 3 : 4.5;
    if (ratio < need) {
      const k = sel(e) + "|" + cs.color;
      if (seenC.has(k)) continue;
      seenC.add(k);
      add(ratio < need - 1 ? "high" : "med", "contrast",
        "Contrast " + ratio.toFixed(2) + ":1 (needs " + need + ") at " + fs.toFixed(0) + "px: " + txt(e), sel(e));
    }
  }

  /* 11. SVG illustrations overflowing their own box */
  for (const s of document.querySelectorAll("svg")) {
    if (!vis(s)) continue;
    const r = s.getBoundingClientRect();
    const p = s.parentElement ? s.parentElement.getBoundingClientRect() : null;
    if (p && p.width > 0 && (r.right > p.right + 3 || r.left < p.left - 3)) {
      const pcs = getComputedStyle(s.parentElement);
      if (pcs.overflow === "visible" && pcs.overflowX === "visible")
        add("med", "svg-spill", "Illustration extends past its container by " +
          Math.round(Math.max(r.right - p.right, p.left - r.left)) + "px", sel(s));
    }
  }

  /* 12. overlapping text blocks */
  const blocks = all.filter((e) => {
    const t = (e.textContent || "").trim();
    if (t.length < 12) return false;
    const cs = getComputedStyle(e);
    return cs.position !== "absolute" && cs.position !== "fixed" && e.children.length === 0;
  }).slice(0, 300);
  let ovl = 0;
  for (let i = 0; i < blocks.length && ovl < 4; i++) {
    for (let j = i + 1; j < blocks.length; j++) {
      const a = blocks[i].getBoundingClientRect(), b = blocks[j].getBoundingClientRect();
      if (a.width < 10 || b.width < 10) continue;
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 12 && oy > 10) {
        add("high", "overlap", "Two text blocks overlap: \\"" + txt(blocks[i]) + "\\" over \\"" + txt(blocks[j]) + "\\"", sel(blocks[i]));
        ovl++;
        break;
      }
    }
  }
  return JSON.stringify(out);
})()`;

const VIEWS = [
  { name: "desktop", w: 1440, h: 900 },
  { name: "mobile", w: 390, h: 844 },
];
const results = {};
let n = 0;

for (const p of paths) {
  results[p] = {};
  for (const v of VIEWS) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: v.w, height: v.h, deviceScaleFactor: 1, mobile: v.w < 700,
    });
    await send("Page.navigate", { url: "http://localhost:3000" + p });
    await new Promise((r) => setTimeout(r, v.w < 700 ? 2200 : 2600));
    const res = await send("Runtime.evaluate", { expression: PROBE, returnByValue: true, awaitPromise: false });
    try {
      results[p][v.name] = JSON.parse(res.result.value);
    } catch {
      results[p][v.name] = [{ sev: "high", kind: "probe-failed", msg: "Could not measure this page", el: "" }];
    }
  }
  n++;
  const c = (results[p].desktop || []).length + (results[p].mobile || []).length;
  process.stdout.write(`${String(n).padStart(3)}/${paths.length} ${p} ${c ? "· " + c + " findings" : ""}\n`);
}

fs.writeFileSync(R + "/prototypes/content-copy/audit.json", JSON.stringify(results, null, 1));
const total = Object.values(results).reduce((a, v) => a + (v.desktop || []).length + (v.mobile || []).length, 0);
console.log("\ntotal findings:", total, "across", paths.length, "pages");
try { await chrome.kill(); } catch {}
process.exit(0);
