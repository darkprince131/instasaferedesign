/* ============================================================
   motion-capture — render a section's motion to frames, then to video.

   THE PROBLEM THIS SOLVES. Everything on this site that moves is
   scroll-scrubbed or rAF-driven, and none of it can be judged from a
   screenshot. A still of a scroll stage tells you the type is in the
   right place; it tells you nothing about whether the handoff reads,
   whether two paragraphs are legible at once, or whether there is a
   stretch of scroll where literally nothing changes. Those are the
   failures that actually get noticed, and they are invisible to every
   check we had before this.

   So: drive the page in a real headless browser, capture a frame per
   step, and turn the sequence into something that can be watched and
   measured.

   ------------------------------------------------------------
   TWO MODES, BECAUSE THE SITE HAS TWO KINDS OF MOTION.

   `scroll`  the stage is a pure function of scroll position, so the
             capture walks scrollY from the section's first pixel to
             its last in N even steps. Deterministic: the same command
             gives the same frames every time, which is what makes a
             before/after diff meaningful.

   `time`    the thing runs on its own clock (the glass shatter, the
             belt, a CSS loop). The capture holds still and samples at
             a fixed rate.

   ------------------------------------------------------------
   DEAD FRAMES ARE THE POINT. A sequence where consecutive frames are
   identical means the reader is scrolling and nothing is happening —
   the single most common fault in a scrubbed stage, and the hardest to
   spot by hand. ffmpeg's freezedetect finds those intervals exactly,
   so the report is measured rather than impressionistic.

   Usage:
     node lib/scripts/motion-capture.mjs --url <url> --sel <css> [opts]

     --url     page to open                      (required)
     --sel     section to drive, e.g. "#reads"   (required for scroll)
     --mode    scroll | time                     (default: scroll)
     --frames  how many to capture               (default: 120)
     --fps     assembly rate, and sample rate in time mode (default: 30)
     --out     output directory                  (default: .motion/<name>)
     --width   viewport width                    (default: 1440)
     --height  viewport height                   (default: 900)
     --theme   paper | dark                      (default: leave alone)
     --keep    keep the PNG sequence after assembly
   ============================================================ */

import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdir, rm, readdir } from "node:fs/promises";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

/* ── arguments ───────────────────────────────────────────────── */
function args() {
  const a = process.argv.slice(2);
  const o = {};
  for (let i = 0; i < a.length; i++) {
    if (!a[i].startsWith("--")) continue;
    const k = a[i].slice(2);
    const next = a[i + 1];
    if (next === undefined || next.startsWith("--")) o[k] = true;
    else {
      o[k] = next;
      i++;
    }
  }
  return o;
}

const o = args();
if (!o.url) {
  console.error("motion-capture: --url is required");
  process.exit(1);
}

const MODE = o.mode || "scroll";
const FRAMES = Number(o.frames || 120);
const FPS = Number(o.fps || 30);
const W = Number(o.width || 1440);
const H = Number(o.height || 900);
const SEL = o.sel || null;

if (MODE === "scroll" && !SEL) {
  console.error("motion-capture: scroll mode needs --sel (the section to drive)");
  process.exit(1);
}

const name = (SEL || "page").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "page";
const OUT = path.resolve(o.out || path.join(".motion", name));
const FRAMEDIR = path.join(OUT, "frames");

/* ── ffmpeg, wherever it happens to live ─────────────────────
   winget edits the user PATH in the registry, and only processes
   started afterwards inherit it — so the session that installed ffmpeg
   a minute ago still cannot find it by name. Look in the two places it
   actually is before trusting PATH.

   Playwright ships its own build for video recording, which is a
   perfectly good encoder for this and means the harness works even if
   the winget install never happened. */
function findFfmpeg() {
  const fromEnv = process.env.FFMPEG_PATH;
  if (fromEnv && existsSync(fromEnv)) return fromEnv;

  const local = process.env.LOCALAPPDATA;
  if (local) {
    /* winget: .../WinGet/Packages/Gyan.FFmpeg_.../ffmpeg-<ver>-full_build/bin */
    const pkgs = path.join(local, "Microsoft", "WinGet", "Packages");
    try {
      for (const d of readdirSync(pkgs)) {
        if (!d.startsWith("Gyan.FFmpeg")) continue;
        for (const b of readdirSync(path.join(pkgs, d))) {
          const exe = path.join(pkgs, d, b, "bin", "ffmpeg.exe");
          if (existsSync(exe)) return exe;
        }
      }
    } catch {}

    /* playwright's bundled encoder */
    const pw = path.join(local, "ms-playwright");
    try {
      for (const d of readdirSync(pw)) {
        if (!d.startsWith("ffmpeg")) continue;
        const exe = path.join(pw, d, "ffmpeg-win64.exe");
        if (existsSync(exe)) return exe;
      }
    } catch {}
  }
  return "ffmpeg"; // trust PATH
}

function run(cmd, argv) {
  return new Promise((resolve) => {
    const p = spawn(cmd, argv, { shell: false });
    let err = "";
    p.stderr.on("data", (d) => (err += d.toString()));
    p.on("error", () => resolve({ code: -1, err: "spawn failed: " + cmd }));
    p.on("close", (code) => resolve({ code, err }));
  });
}

/* ── capture ─────────────────────────────────────────────────── */
const main = async () => {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(FRAMEDIR, { recursive: true });

  const browser = await chromium.launch();
  /* HEADLESS CHROMIUM ASKS FOR REDUCED MOTION. Every stage on this site
     branches on that query and parks itself in a finished state, so a
     capture taken at the default records the reduced-motion build and
     reports the real animation as dead. State the preference rather
     than inheriting it: --motion reduce captures the other branch
     deliberately, which is how the accessible path gets checked too. */
  const page = await browser.newPage({
    viewport: { width: W, height: H },
    deviceScaleFactor: 1,
    reducedMotion: o.motion === "reduce" ? "reduce" : "no-preference",
  });

  /* rAF is throttled in a hidden page, and every scrubbed stage on this
     site is rAF-driven, so a throttled capture records a frozen stage
     and reports it as dead. Headless Chromium keeps the page visible,
     but say so explicitly rather than relying on it. */
  await page.addInitScript(() => {
    Object.defineProperty(document, "hidden", { get: () => false });
    Object.defineProperty(document, "visibilityState", { get: () => "visible" });
  });

  await page.goto(o.url, { waitUntil: "networkidle", timeout: 60000 });

  if (o.theme === "paper" || o.theme === "dark") {
    await page.evaluate((t) => {
      try {
        localStorage.setItem("is-theme", t);
      } catch {}
    }, o.theme);
    await page.reload({ waitUntil: "networkidle" });
  }

  /* CONSENT BANNERS SIT OVER THE THING BEING FILMED, and removing the
     nodes does not work: the CMP is a React component and re-mounts
     itself a frame later, so the banner reappears halfway through a
     capture. A stylesheet cannot be re-mounted away. */
  await page.addStyleTag({
    content:
      '[class*="consent"],[class*="cookie"],[id*="consent"],[class*="cmp-"]{display:none!important}',
  });

  /* fonts decide line breaks, and a capture that starts before they
     land records a layout nobody will ever see */
  await page.evaluate(() => document.fonts && document.fonts.ready);
  await page.waitForTimeout(600);

  let shot = 0;
  const pad = (n) => String(n).padStart(5, "0");

  if (MODE === "scroll") {
    const box = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { top: Math.round(r.top + window.scrollY), height: Math.round(r.height) };
    }, SEL);

    if (!box) {
      console.error(`motion-capture: no element matches ${SEL}`);
      await browser.close();
      process.exit(1);
    }

    /* the stage's own scroll run: its first pixel to its last, which is
       exactly the range a sticky stage maps its progress onto */
    const start = box.top;
    const end = box.top + Math.max(0, box.height - H);
    console.log(`  ${SEL}: top ${start}px, run ${end - start}px, ${FRAMES} frames`);

    for (let i = 0; i < FRAMES; i++) {
      const y = start + ((end - start) * i) / Math.max(1, FRAMES - 1);
      await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);
      /* two frames of settle: one for the rAF loop to read the new
         scroll position, one for it to paint what it computed */
      await page.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      );
      await page.screenshot({ path: path.join(FRAMEDIR, `f${pad(shot++)}.png`) });
    }
  } else {
    if (SEL) {
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (el) el.scrollIntoView({ block: "center", behavior: "instant" });
      }, SEL);
      await page.waitForTimeout(400);
    }
    const step = 1000 / FPS;
    for (let i = 0; i < FRAMES; i++) {
      await page.screenshot({ path: path.join(FRAMEDIR, `f${pad(shot++)}.png`) });
      await page.waitForTimeout(step);
    }
  }

  await browser.close();
  console.log(`  captured ${shot} frames -> ${FRAMEDIR}`);

  /* ── assemble, and measure ────────────────────────────────── */
  const ff = findFfmpeg();
  const mp4 = path.join(OUT, "motion.mp4");

  const enc = await run(ff, [
    "-v", "error", "-y",
    "-framerate", String(FPS),
    "-i", path.join(FRAMEDIR, "f%05d.png"),
    "-c:v", "libx264", "-preset", "slow", "-crf", "20",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    mp4,
  ]);

  if (enc.code !== 0) {
    console.log(`  ffmpeg unavailable (${ff}); frames kept, no video assembled`);
    console.log(`  ${enc.err.split("\n")[0] || ""}`);
    return;
  }
  console.log(`  assembled -> ${mp4}`);

  /* DEAD FRAMES. freezedetect reports every interval where the picture
     stops changing. In a scrubbed stage that is scroll the reader
     spends getting nothing back. */
  const fz = await run(ff, [
    "-v", "info", "-i", mp4,
    "-vf", "freezedetect=n=-55dB:d=0.25",
    "-map", "0:v:0", "-f", "null", "-",
  ]);

  const freezes = fz.err
    .split("\n")
    .filter((l) => l.includes("freeze_start") || l.includes("freeze_duration"))
    .map((l) => l.trim());

  if (!freezes.length) {
    console.log("  dead frames: none — every frame differs from the one before it");
  } else {
    console.log("  DEAD FRAMES FOUND:");
    freezes.forEach((l) => console.log("    " + l));
    console.log("  (each freeze is scroll the reader spends getting nothing back)");
  }

  if (!o.keep) {
    const files = await readdir(FRAMEDIR);
    console.log(`  (${files.length} PNGs kept at ${FRAMEDIR}; pass --keep to silence this)`);
  }
};

main().catch((e) => {
  console.error("motion-capture failed:", e.message);
  process.exit(1);
});
