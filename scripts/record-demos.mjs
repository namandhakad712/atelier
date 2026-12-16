#!/usr/bin/env node
/**
 * record-demos.mjs — records real-interaction demo GIFs of the gold example labs.
 *
 * Pipeline per lab:
 *   1. Playwright (bundled Chromium) opens the lab at 880x550, deviceScaleFactor 2.
 *   2. Programmatically drags the primary handle across regimes, clicks a What-If
 *      preset pill, and lets the sim settle — real interactions, real physics.
 *   3. Captures N frames (page.screenshot) at 15 fps equivalent.
 *   4. FFmpeg 2-pass: palettegen -> paletteuse -> crisp < 2.2 MB looping GIF.
 *   5. Writes a poster PNG (first frame) as fallback.
 *
 * Requirements: playwright (npm i -D playwright && npx playwright install chromium),
 *               ffmpeg on PATH. Skips gracefully with exit 0 when absent.
 *
 * Usage: node scripts/record-demos.mjs [--force]
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "docs", "demos");
fs.mkdirSync(OUT, { recursive: true });

function have(moduleName) {
  try { createRequire(path.join(ROOT, "package.json"))(moduleName); return true; }
  catch { return false; }
}
const ffmpegOnPath = spawnSync("ffmpeg", ["-version"], { encoding: "utf8" }).status === 0;

if (!have("playwright") || !ffmpegOnPath) {
  console.log("record-demos: playwright or ffmpeg not found — skipping (exit 0).");
  console.log("  to enable: npm i -D playwright && npx playwright install chromium && ensure ffmpeg on PATH");
  process.exit(0);
}

const { chromium } = await import("playwright");

/** interaction choreography per lab — real pointer events against real physics */
const DEMOS = [
  {
    name: "coulomb-field",
    file: "examples/coulomb-field-lab.html",
    async play(page) {
      // drag the test charge across the field
      await dragBy(page, "#cv", 0.62, 0.55, -180, 60, 14);
      // drag the positive charge closer
      await dragBy(page, "#cv", 0.40, 0.50, 90, 0, 10);
      // click the "Twin +" preset
      await page.click('[data-p="twin"]');
      await page.waitForTimeout(900);
      // sweep the survey sphere bigger
      await dragBy(page, "#cv", 0.50, 0.24, 80, 40, 8);
    },
  },
  {
    name: "damped-oscillator",
    file: "examples/damped-oscillator-phase.html",
    async play(page) {
      // drag the block to a large amplitude
      await dragBy(page, "#cvStage", 0.30, 0.55, -120, 0, 10);
      // swing damping through regimes
      await setSlider(page, "#c", 0.9); await page.waitForTimeout(700);
      await setSlider(page, "#c", 0.45); await page.waitForTimeout(700);
      await page.click('.pill[data-c="8.944"]');           // critical
      await page.waitForTimeout(900);
      await page.click('#reset'); await page.waitForTimeout(400);
      await setSlider(page, "#c", 0.15);                   // back underdamped
    },
  },
  {
    name: "vsepr-3d",
    file: "examples/vsepr-orbital-3d.html",
    async play(page) {
      // orbit the camera
      await orbit(page, "#stage canvas", 5);
      // drag a lobe inward (canvas center-ish), release, watch it spring back
      await dragBy(page, "#stage canvas", 0.55, 0.42, 90, 60, 8);
      await page.waitForTimeout(1400);                     // solver relaxes
      await page.click('.pill[data-n="5"]');               // AX5 trigonal-bipyramidal
      await page.waitForTimeout(1200);
      await orbit(page, "#stage canvas", 4);
    },
  },
  {
    name: "projectile-incline",
    file: "examples/projectile-incline-jee.html",
    async play(page) {
      await dragBy(page, "#cv", 0.22, 0.75, 60, -40, 8);
      await page.click('.pill[data-p="jee"]');
      await page.waitForTimeout(800);
      await dragBy(page, "#cv", 0.30, 0.72, -30, 20, 8);
      await page.waitForTimeout(900);
    },
  },
  {
    name: "snells-tir",
    file: "examples/snells-prism-tir-ncert.html",
    async play(page) {
      await dragBy(page, "#cv", 0.30, 0.30, 60, 60, 12);
      await page.waitForTimeout(600);
      await page.click('.pill[data-p="prism"]');
      await page.waitForTimeout(900);
    },
  },
  {
    name: "backprop",
    file: "examples/neural-backprop-lab.html",
    async play(page) {
      await page.click("#train");
      await page.waitForTimeout(2600);
      await setSlider(page, "#sLr", 0.82);
      await page.waitForTimeout(1600);
      await page.click("#train");
    },
  },
  {
    name: "gridworld",
    file: "examples/rl-gridworld-bellman.html",
    async play(page) {
      await page.click("#runVI");
      await page.waitForTimeout(2400);
      await page.click("#runEp");
      await page.waitForTimeout(2200);
      await page.click("#runEp");
    },
  },
  {
    name: "beam-sfd-bmd",
    file: "examples/beam-bending-sfd-bmd.html",
    async play(page) {
      await dragBy(page, "#cv", 0.34, 0.24, 140, 0, 10);
      await page.waitForTimeout(700);
      await page.click('.pill[data-p="cant"]');
      await page.waitForTimeout(900);
    },
  },
  {
    name: "nernst",
    file: "examples/nernst-electrochemistry.html",
    async play(page) {
      const sliders = await page.locator('input[type="range"]').all();
      if (sliders.length >= 2){
        await sliders[1].evaluate(el => { el.value = el.min; el.dispatchEvent(new Event("input", {bubbles:true})); });
        await page.waitForTimeout(1600);
        await sliders[1].evaluate(el => { el.value = el.max; el.dispatchEvent(new Event("input", {bubbles:true})); });
        await page.waitForTimeout(1400);
      }
    },
  },
  {
    name: "cardiac",
    file: "examples/cardiac-cycle-ecg.html",
    async play(page) {
      const sliders = await page.locator('input[type="range"]').all();
      if (sliders.length){
        await sliders[0].evaluate(el => { el.value = el.max * 0.85; el.dispatchEvent(new Event("input", {bubbles:true})); });
        await page.waitForTimeout(2400);
        await sliders[0].evaluate(el => { el.value = el.max * 0.3; el.dispatchEvent(new Event("input", {bubbles:true})); });
        await page.waitForTimeout(1800);
      }
    },
  },
];
const W = 880, H = 550, FPS = 15, DUR_S = 8, FRAMES = FPS * DUR_S;

async function dragBy(page, selector, fx, fy, dx, dy, steps) {
  const box = await page.locator(selector).first().boundingBox();
  if (!box) return;
  const x = box.x + box.width * fx, y = box.y + box.height * fy;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let i = 1; i <= steps; i++) {
    await page.mouse.move(x + dx * i / steps, y + dy * i / steps);
    await page.waitForTimeout(16);
  }
  await page.mouse.up();
}
async function setSlider(page, selector, pct) {
  await page.locator(selector).evaluate((el, v) => {
    el.value = el.min + (el.max - el.min) * v;
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, pct);
}
async function orbit(page, selector, steps) {
  const box = await page.locator(selector).first().boundingBox();
  if (!box) return;
  const cx = box.x + box.width / 2, cy = box.y + box.height * 0.45;
  await page.mouse.move(cx - 90, cy);
  await page.mouse.down();
  for (let i = 1; i <= steps * 4; i++) {
    await page.mouse.move(cx - 90 + i * 12, cy + Math.sin(i / 3) * 14);
    await page.waitForTimeout(16);
  }
  await page.mouse.up();
}

for (const demo of DEMOS) {
  const gif = path.join(OUT, `${demo.name}.gif`);
  const poster = path.join(OUT, `${demo.name}.png`);
  if (fs.existsSync(gif) && !process.argv.includes("--force")) {
    console.log(`skip ${demo.name} (exists; use --force)`);
    continue;
  }
  console.log(`recording ${demo.name}…`);
  /* bundled full Chromium works; the headless-shell variant may be absent — detect */
  let launchOpts = { headless: true };
  let exe = null;
  try { exe = chromium.executablePath(); } catch { /* not resolved */ }
  if (!exe || !fs.existsSync(exe)) {
    const systemChrome = ["C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"]
      .find(p => fs.existsSync(p));
    if (systemChrome) launchOpts.executablePath = systemChrome;
  }
  const browser = await chromium.launch(launchOpts);
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const framesDir = path.join(OUT, `_frames_${demo.name}`);
  fs.rmSync(framesDir, { recursive: true, force: true });
  fs.mkdirSync(framesDir, { recursive: true });

  await page.goto("file://" + path.join(ROOT, demo.file), { waitUntil: "load" });
  await page.waitForTimeout(2500);                        // fonts/CDN settle

  // first half: choreography while capturing
  let f = 0;
  const capture = async () => {
    if (f >= FRAMES) return;
    await page.screenshot({ path: path.join(framesDir, `f${String(f++).padStart(4, "0")}.png`) });
  };
  const runner = demo.play(page);
  const captureLoop = (async () => {
    while (f < FRAMES) { await capture(); await page.waitForTimeout(1000 / FPS); }
  })();
  await runner;
  await captureLoop;

  await browser.close();

  // FFmpeg 2-pass palette GIF
  const palette = path.join(framesDir, "palette.png");
  const fpsArg = `${FRAMES / DUR_S}`;
  spawnSync("ffmpeg", ["-y", "-framerate", fpsArg, "-i", path.join(framesDir, "f%04d.png"),
    "-vf", "fps=15,scale=880:-1:flags=lanczos,palettegen=max_colors=128", palette],
    { stdio: "ignore" });
  const r = spawnSync("ffmpeg", ["-y", "-framerate", fpsArg, "-i", path.join(framesDir, "f%04d.png"),
    "-i", palette, "-filter_complex",
    "[0:v]fps=15,scale=880:-1:flags=lanczos[v0];[v0][1:v]paletteuse=dither=bayer:bayer_scale=4",
    "-loop", "0", gif]);
  if (r.status !== 0) {
    console.log(`  ffmpeg failed for ${demo.name}:`);
    console.log("    " + (r.stderr || "").toString().split("\n").slice(-4).join("\n    "));
  }
  // poster = first frame
  fs.copyFileSync(path.join(framesDir, "f0000.png"), poster);
  fs.rmSync(framesDir, { recursive: true, force: true });
  const size = fs.existsSync(gif) ? fs.statSync(gif).size : 0;
  console.log(`  -> ${path.relative(ROOT, gif)} (${Math.round(size / 1024)} KB), poster ${path.relative(ROOT, poster)}`);
}
console.log("record-demos: done.");
