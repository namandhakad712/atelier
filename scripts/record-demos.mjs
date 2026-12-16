#!/usr/bin/env node
/**
 * record-demos.mjs — deterministic 12-lab demo capture pipeline.
 *
 * For EVERY lab in examples/*.html:
 *   - Playwright (system Chromium fallback) at 1280×800, deviceScaleFactor 1
 *   - real programmatic pointer drags + preset clicks, real solver running
 *   - captures 90 frames (6 s @ 15 fps)
 *   - writes poster  docs/thumbs/<slug>.png (1280×800)
 *   - writes GIF     docs/demos/<slug>.gif  (720×450, 15 fps, FFmpeg 2-pass palettegen/paletteuse)
 *   - exits non-zero if ANY of the 12 thumbnails or GIFs is missing or 0 bytes.
 *
 * Requirements (dev only): playwright (npm i -D playwright), ffmpeg on PATH.
 * Usage: node scripts/record-demos.mjs [--only=<slug>]
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_GIF = path.join(ROOT, "docs", "demos");
const OUT_THUMBS = path.join(ROOT, "docs", "thumbs");
fs.mkdirSync(OUT_GIF, { recursive: true });
fs.mkdirSync(OUT_THUMBS, { recursive: true });

const W = 1280, H = 800, FPS = 15, DUR_S = 6, FRAMES = FPS * DUR_S;

function dependency(name) {
  try { return createRequire(path.join(ROOT, "package.json"))(name); } catch { return null; }
}
const ffmpegOk = spawnSync("ffmpeg", ["-version"], { encoding: "utf8" }).status === 0;
const pw = dependency("playwright");
const labs = fs.readdirSync(path.join(ROOT, "examples"))
  .filter(f => f.endsWith(".html")).map(f => path.basename(f, ".html")).sort();

if (!ffmpegOk || !pw) {
  console.error("record-demos: missing " + [!ffmpegOk ? "ffmpeg" : null, !pw ? "playwright" : null].filter(Boolean).join(" + "));
  console.error("  install: npm i -D playwright && npx playwright install chromium; ffmpeg must be on PATH");
  process.exit(1);
}

/* ---------- pointer helpers ---------- */
async function dragBy(page, selector, fx, fy, dx, dy, steps = 10) {
  const box = await page.locator(selector).first().boundingBox();
  if (!box) return false;
  const x = box.x + box.width * fx, y = box.y + box.height * fy;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    await page.mouse.move(x + dx * i / steps, y + dy * i / steps);
    await page.waitForTimeout(18);
  }
  await page.mouse.up();
  return true;
}
async function setSlider(page, selector, frac) {
  const loc = page.locator(selector).first();
  if (!(await loc.count())) return false;
  await loc.evaluate((el, v) => {
    el.value = +el.min + (+el.max - +el.min) * v;
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, frac);
  return true;
}

/* ---------- per-lab choreography (real drags + preset clicks) ---------- */
const PLAY = {
  "coulomb-field-lab": async (p) => {
    await dragBy(p, "#cv", 0.60, 0.60, -160, 40, 12);
    await p.click('[data-p="twin"]'); await p.waitForTimeout(900);
    await dragBy(p, "#cv", 0.50, 0.28, 60, 20, 8);
  },
  "damped-oscillator-phase": async (p) => {
    await dragBy(p, "#cvStage", 0.32, 0.55, -100, 0, 10);
    await setSlider(p, "#c", 0.55); await p.waitForTimeout(700);
    await p.click('.pill[data-c="8.944"]'); await p.waitForTimeout(800);
    await p.click("#reset"); await setSlider(p, "#c", 0.2);
  },
  "projectile-incline-jee": async (p) => {
    await dragBy(p, "#cv", 0.13, 0.81, 70, -60, 10);
    await p.click('[data-p="jee"]'); await p.waitForTimeout(900);
    await dragBy(p, "#cv", 0.22, 0.72, -20, 15, 8);
  },
  "snells-prism-tir-ncert": async (p) => {
    await dragBy(p, "#cv", 0.30, 0.30, 70, 70, 12);
    await p.waitForTimeout(500);
    await p.click('[data-p="tir"]'); await p.waitForTimeout(700);
    await p.click('[data-p="prism"]'); await p.waitForTimeout(700);
  },
  "nernst-electrochemistry": async (p) => {
    const s = p.locator('input[type="range"]');
    if (await s.count()) {
      await s.nth(Math.min(1, (await s.count()) - 1)).evaluate(el => { el.value = el.min; el.dispatchEvent(new Event("input", { bubbles: true })); });
      await p.waitForTimeout(1000);
      await s.nth(Math.min(1, (await s.count()) - 1)).evaluate(el => { el.value = el.max; el.dispatchEvent(new Event("input", { bubbles: true })); });
      await p.waitForTimeout(900);
    }
  },
  "cardiac-cycle-ecg": async (p) => {
    const s = p.locator('input[type="range"]');
    if (await s.count()) {
      await s.first().evaluate(el => { el.value = +el.min + (+el.max - +el.min) * 0.85; el.dispatchEvent(new Event("input", { bubbles: true })); });
      await p.waitForTimeout(900);
      await s.first().evaluate(el => { el.value = +el.min + (+el.max - +el.min) * 0.25; el.dispatchEvent(new Event("input", { bubbles: true })); });
      await p.waitForTimeout(800);
    }
  },
  "neural-backprop-lab": async (p) => {
    await p.click("#train"); await p.waitForTimeout(1700);
    await setSlider(p, "#sLr", 0.82); await p.waitForTimeout(900);
    await setSlider(p, "#sLr", 0.45); await p.waitForTimeout(700);
  },
  "rl-gridworld-bellman": async (p) => {
    await p.click("#runVI"); await p.waitForTimeout(1400);
    await p.click("#runEp"); await p.waitForTimeout(1400);
    await p.click('[data-p="goals"]'); await p.waitForTimeout(700);
  },
  "beam-bending-sfd-bmd": async (p) => {
    await dragBy(p, "#cv", 0.25, 0.28, 140, 0, 10);
    await p.waitForTimeout(600);
    await dragBy(p, "#cv", 0.55, 0.28, -70, 0, 8);
    await p.waitForTimeout(600);
  },
  "vsepr-orbital-3d": async (p) => {
    await dragBy(p, "#stage canvas", 0.55, 0.55, 80, 40, 8);       // orbit
    await p.click('[data-n="5"]'); await p.waitForTimeout(900);
    await dragBy(p, "#stage canvas", 0.55, 0.42, 70, 40, 8);
  },
  "lorentz-cyclotron-3d": async (p) => {
    await p.click('[data-p="sel"]'); await p.waitForTimeout(800);
    await dragBy(p, "#stage canvas", 0.45, 0.60, 50, 30, 8);      // v0 handle / orbit
    await p.waitForTimeout(500);
    await p.click('[data-p="cyc"]'); await p.waitForTimeout(800);
  },
  "fourier-epicycles-3d": async (p) => {
    await p.click('[data-p="square"]'); await p.waitForTimeout(500);
    await dragBy(p, "#panel", 0.888, 0.17, 0, -62, 12);            // rotary N knob
    await p.waitForTimeout(400);
    await dragBy(p, "#stage canvas", 0.35, 0.35, 30, 20, 8);       // orbit
    await p.waitForTimeout(500);
  },
};

const onlyArg = process.argv.find(a => a.startsWith("--only="));
const list = onlyArg ? labs.filter(l => l === onlyArg.split("=")[1]) : labs;
const failures = [];

for (const slug of list) {
  const labPath = path.join(ROOT, "examples", slug + ".html");
  const gifPath = path.join(OUT_GIF, slug + ".gif");
  const thumbPath = path.join(OUT_THUMBS, slug + ".png");
  const framesDir = path.join(OUT_GIF, `_frames_${slug}`);
  fs.rmSync(framesDir, { recursive: true, force: true });
  fs.mkdirSync(framesDir, { recursive: true });
  console.log("recording " + slug + " …");

  const exe = (() => { try { return pw.chromium.executablePath(); } catch { return null; } })();
  let launchOpts = { headless: true };
  if (!exe || !fs.existsSync(exe)) {
    const sys = ["C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(q => fs.existsSync(q));
    if (sys) launchOpts.executablePath = sys;
  }
  const browser = await pw.chromium.launch(launchOpts);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const pageErrors = [];
  page.on("pageerror", e => pageErrors.push(String(e)));

  await page.goto("file://" + labPath, { waitUntil: "load" });
  await page.waitForTimeout(2600);                              // fonts + CDN + first frames

  let f = 0;
  const captureLoop = (async () => {
    while (f < FRAMES) {
      await page.screenshot({ path: path.join(framesDir, `f${String(f++).padStart(4, "0")}.png`) });
      await page.waitForTimeout(1000 / FPS);
    }
  })();
  const chore = (PLAY[slug] || (async () => {
    await dragBy(page, "canvas", 0.5, 0.5, 60, 30, 8);
  }))(page).catch(e => console.warn("  choreography note: " + String(e).slice(0, 120)));
  await chore;
  await captureLoop;

  if (pageErrors.length) console.warn("  page errors: " + pageErrors.slice(0, 2).join(" | "));
  await page.screenshot({ path: thumbPath });                    // 1280×800 poster
  await browser.close();

  /* FFmpeg 2-pass palettegen → paletteuse (720×450 @ 15 fps) */
  const palette = path.join(framesDir, "palette.png");
  const input = path.join(framesDir, "f%04d.png");
  const p1 = spawnSync("ffmpeg", ["-y", "-framerate", String(FPS), "-i", input,
    "-vf", "fps=15,scale=720:450:flags=lanczos,palettegen=max_colors=128", palette], { encoding: "utf8" });
  const p2 = spawnSync("ffmpeg", ["-y", "-framerate", String(FPS), "-i", input, "-i", palette,
    "-filter_complex", "[0:v]fps=15,scale=720:450:flags=lanczos[v0];[v0][1:v]paletteuse=dither=bayer:bayer_scale=4",
    "-loop", "0", gifPath], { encoding: "utf8" });
  fs.rmSync(framesDir, { recursive: true, force: true });
  if (p1.status !== 0 || p2.status !== 0) {
    console.error("  ffmpeg failed: " + (p1.stderr || p2.stderr || "").split("\n").slice(-2).join(" "));
  }
  const gs = fs.existsSync(gifPath) ? fs.statSync(gifPath).size : 0;
  console.log(`  → docs/demos/${slug}.gif (${Math.round(gs / 1024)} KB) · docs/thumbs/${slug}.png`);
}

/* ---------- hard verification: every lab must have non-empty outputs ---------- */
for (const slug of labs) {
  const g = path.join(OUT_GIF, slug + ".gif"), t = path.join(OUT_THUMBS, slug + ".png");
  const gs = fs.existsSync(g) ? fs.statSync(g).size : 0;
  const ts = fs.existsSync(t) ? fs.statSync(t).size : 0;
  if (gs < 100 || ts < 1000) failures.push(`${slug}: gif=${gs}B thumb=${ts}B`);
}
if (failures.length) {
  console.error("record-demos FAILED: missing/empty outputs:\n  " + failures.join("\n  "));
  process.exit(1);
}
console.log(`record-demos: OK — ${labs.length} labs, ${labs.length} thumbs, ${labs.length} GIFs verified.`);
