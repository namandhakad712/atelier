#!/usr/bin/env node
/**
 * audit-lab.mjs — zero-dependency verifier for atelier labs.
 *
 * Usage:  node skills/atelier/scripts/audit-lab.mjs <lab.html> [more.html ...]
 *
 * Static stage (always runs, pure Node built-ins):
 *   - HTML structure (doctype, html/style/script balance)
 *   - JS syntax parse (classic via vm.Script, ESM via data: URL import)
 *   - importmap JSON validity
 *   - atelier invariants: tabular-nums, DPR cap, dt clamp, pointer/drag listeners
 *   - NaN traps, offline rule (no remote <img>/<audio>/<video> src)
 *
 * Headless stage (opportunistic — never installs anything):
 *   - Playwright (if resolvable from CWD): console/page errors, NaN in live text,
 *     canvas presence + 2D pixel non-blank check, screenshot next to the lab.
 *   - else system Chrome/Edge (if found): render + screenshot for review.
 *   - else: skipped silently, exit 0 for this stage.
 *
 * Exit codes: 0 = pass (or warnings only), 1 = at least one failure.
 */

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const results = [];
let sawFailure = false, sawWarning = false;

function report(file, level, msg) {
  const line = `  [${level}] ${msg}`;
  results.push({ file, level, msg });
  console.log(line);
  if (level === "FAIL") sawFailure = true;
  if (level === "WARN") sawWarning = true;
}

/* ---------- extract inline scripts ---------- */
function extractScripts(html) {
  const out = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    out.push({ attrs: m[1] || "", code: m[2] || "" });
  }
  return out;
}

async function checkSyntax(code, label) {
  // Classic scripts: compile-only via vm.Script (never executes).
  try {
    new vm.Script(code, { filename: label });
    return { ok: true };
  } catch (classicErr) {
    // Module scripts: `import` fails in vm.Script. Parse as ESM through a data:
    // URL import; execution errors (ReferenceError, module-not-found) prove the
    // syntax parsed — only SyntaxError means a real problem.
    const url = "data:text/javascript;charset=utf-8," + encodeURIComponent(code);
    try {
      await import(url);
      return { ok: true };
    } catch (esmErr) {
      if (esmErr instanceof SyntaxError) {
        return { ok: false, msg: `${label}: ${esmErr.message}` };
      }
      return { ok: true };
    }
  }
}

/* ---------- static stage ---------- */
async function staticAudit(file) {
  const abs = path.resolve(file);
  if (!fs.existsSync(abs)) { report(abs, "FAIL", "file not found"); return; }
  const html = fs.readFileSync(abs, "utf8");
  const name = path.basename(abs);

  // Galleries (index cards) are not labs: structure + syntax + offline only.
  const isGallery = !/<canvas[\s>]/i.test(html) && /(<title>[^<]*gallery|id="grid")/i.test(html);
  // Marketing/showcase pages (GSAP storytelling sites) are not labs either.
  const isShowcase = !isGallery && /ScrollTrigger|id="hero"/i.test(html) && /<h1[^>]*>atelier<\/h1>/i.test(html);
  if (isGallery || isShowcase) {
    report(abs, "PASS", isShowcase ? "showcase page detected — lab invariants not applicable" : "gallery file detected — lab invariants not applicable");
  }

  // 1. HTML structure
  if (!/^\s*(<!doctype html|<!DOCTYPE html)/.test(html)) report(abs, "FAIL", "missing <!DOCTYPE html>");
  if (!/<html[\s>]/i.test(html)) report(abs, "FAIL", "missing <html>");
  if (!/<style[\s>]/.test(html) && !/<link[^>]+stylesheet/.test(html)) report(abs, "FAIL", "no styling found (lab must be self-styled)");

  // 2. script/style balance
  const open = (html.match(/<script\b/gi) || []).length;
  const close = (html.match(/<\/script>/gi) || []).length;
  if (open !== close) report(abs, "FAIL", `unbalanced <script> tags: ${open} open / ${close} close`);
  const sOpen = (html.match(/<style\b/gi) || []).length;
  const sClose = (html.match(/<\/style>/gi) || []).length;
  if (sOpen !== sClose) report(abs, "FAIL", `unbalanced <style> tags: ${sOpen} open / ${sClose} close`);

  // 3. scripts: syntax + importmap validity
  const scripts = extractScripts(html);
  if (scripts.length === 0) report(abs, "FAIL", "no <script> found — a lab without a solver is a picture");
  for (const s of scripts) {
    const isJSON = /type\s*=\s*["']importmap["']/i.test(s.attrs);
    const isExternal = /\ssrc\s*=\s*["']/i.test(s.attrs);
  if (isJSON) {
      try { JSON.parse(s.code); report(abs, "PASS", "importmap JSON valid"); }
      catch (e) { report(abs, "FAIL", `importmap is not valid JSON: ${e.message}`); }
      continue;
    }
    if (isExternal || !s.code.trim()) continue;
    const verdict = await checkSyntax(s.code, name);
    if (!verdict.ok) report(abs, "FAIL", `JS syntax: ${verdict.msg}`);
    else report(abs, "PASS", `JS syntax OK (${s.code.length} chars)`);
  }

  if (isGallery || isShowcase) return;

  // 4. atelier invariants (labs only)
  if (/tabular-nums/.test(html)) report(abs, "PASS", "tabular-nums present");
  else report(abs, "FAIL", "tabular-nums missing — live numbers will jitter");

  if (/Math\.min\(\s*(window\.)?devicePixelRatio(\s*\|\|\s*1)?\s*,\s*2\s*\)/.test(html))
    report(abs, "PASS", "devicePixelRatio capped at 2");
  else if (/devicePixelRatio/.test(html))
    report(abs, "WARN", "devicePixelRatio used but not capped via Math.min(dpr, 2)");
  else report(abs, "FAIL", "no devicePixelRatio handling — blurry on HiDPI / slow on iGPU");

  // lazy scan within the Math.min( call; tolerates inner parens like ((now - last) / 1000, 0.05)
  if (/Math\.min\(.{0,100}?0\.05\s*\)/.test(html))
    report(abs, "PASS", "dt clamp Math.min(..., 0.05) present");
  else report(abs, "FAIL", "dt clamp missing — tab switches will explode the physics");

  if (/pointerdown/i.test(html))
    report(abs, "PASS", "pointer event listeners present");
  else report(abs, "FAIL", "no pointerdown — lab is not directly manipulable");

  if (/setPointerCapture|controls\.enabled/.test(html))
    report(abs, "PASS", "drag capture / orbit-drag mutex present");
  else report(abs, "WARN", "no setPointerCapture or controls.enabled mutex — drags may fight the camera/scroll");

  if (/(pointerdown|click)[\s\S]{0,400}(grab|grabbing)/.test(html) || /cursor\s*:\s*grab/.test(html))
    report(abs, "PASS", "grab/grabbing cursor affordance present");
  else report(abs, "WARN", "no grab cursor affordance found");

  // 5. NaN traps
  if (/=\s*NaN\b|=\s*NaN\s*;/.test(html)) report(abs, "FAIL", "literal `= NaN` assignment found");
  else report(abs, "PASS", "no literal NaN assignments");
  if (/Math\.tan\(/.test(html)) report(abs, "WARN", "Math.tan() used — verify inputs stay away from π/2 poles");

  // 6. offline rule: remote media (fonts/CDN scripts are allowed and cached)
  const remoteMedia = html.match(/<(img|audio|video|source)[^>]+src\s*=\s*["']https?:\/\/[^"']+["']/gi) || [];
  if (remoteMedia.length) report(abs, "FAIL", `remote media breaks offline rule: ${remoteMedia.length} tag(s)`);
  else report(abs, "PASS", "no remote media tags (offline-safe)");

  // 7. requestAnimationFrame presence
  if (/requestAnimationFrame/.test(html)) report(abs, "PASS", "rAF frame loop present");
  else report(abs, "WARN", "no requestAnimationFrame found");

  if (isGallery) return;

  // 8. cognitive load & clutter guards (labs only)
  if (isShowcase) { report(abs, "PASS", "showcase — clutter caps not applicable"); return; }
  const sliders = (html.match(/<input[^>]+type\s*=\s*["']range["']/gi) || []).length;
  if (sliders > 5) report(abs, "WARN", `${sliders} sliders exceed the ≤4 HUD cap (cognitive load)`);
  else if (sliders >= 1) report(abs, "PASS", `${sliders} slider(s) within HUD cap`);
  else report(abs, "PASS", "no range sliders (handles/presets only)");

  // prose bloat: strip tags, scripts, styles; count words in visible text
  const visible = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/gi, " ");
  const words = visible.split(/\s+/).filter(w => w.length > 1).length;
  if (words > 250) report(abs, "WARN", `${words} visible words exceed the 250-word lab cap (lecture bloat)`);
  else report(abs, "PASS", `${words} visible words within the 250-word cap`);

  // prediction-first challenge pill
  if (/challenge|predict/i.test(html)) report(abs, "PASS", "prediction-first challenge prompt present");
  else report(abs, "FAIL", "no prediction-first challenge — labs must open with a testable causal prompt");

  // ghost trails / strobe layer
  if (/ghost|trail|strobe|history/i.test(html)) report(abs, "PASS", "ghost trail / strobe layer present");
  else report(abs, "WARN", "no ghost trails — prior states should be visible (opacity ~0.3)");

  // opacity layering signal: at least one low-opacity structural layer
  if (/0\.1[0-9]?|0\.12|0\.15/.test(html)) report(abs, "PASS", "low-opacity structural layer present");
  else report(abs, "WARN", "no low-opacity (~0.12) structural layer — grid competing with focus");

  // 9. v2.0 extra-mile craft checks -------------------------------------------------
  const isTier2 = /type\s*=\s*["']importmap["']|three/i.test(html) && !isGallery;

  // custom tactile sliders (no raw unstyled range inputs)
  const hasSliders = /<input[^>]+type\s*=\s*["']range["']/i.test(html);
  if (hasSliders) {
    if (/-webkit-appearance\s*:\s*none|appearance\s*:\s*none/.test(html) &&
        /::-webkit-slider-thumb/.test(html))
      report(abs, "PASS", "tactile sliders styled (appearance:none + custom thumb)");
    else report(abs, "WARN", "raw unstyled range sliders — apply the Tactile Instrument Kit");
  } else report(abs, "PASS", "no range sliders (handles/presets only)");

  // visual depth signals
  const tier1Depth = /createRadialGradient|createLinearGradient|shadowBlur|createPattern/.test(html);
  const tier2Depth = /PMREMGenerator|RoomEnvironment|MeshPhysicalMaterial|ACESFilmicToneMapping/.test(html);
  if (isGallery) report(abs, "PASS", "gallery — depth signals not applicable");
  else if (isTier2) {
    if (tier2Depth) report(abs, "PASS", "studio depth signals present (PMREM/Physical/ACES)");
    else report(abs, "FAIL", "unlit 3D — add RoomEnvironment+PMREM, ACESFilmicToneMapping, MeshPhysicalMaterial");
  } else {
    if (tier1Depth) report(abs, "PASS", "canvas depth signals present (gradients/shadowBlur/pattern)");
    else report(abs, "FAIL", "flat stick-figure canvas — add multi-pass rendering: gradients, contact shadows, grain");
  }

  // additive glow / composite craft (tier 1)
  if (!isGallery && !isTier2) {
    if (/globalCompositeOperation\s*=\s*["']?lighter/.test(html))
      report(abs, "PASS", "additive glow pass present (composite 'lighter')");
    else report(abs, "WARN", "no additive glow pass — energy/fields render flat");
  }

  // export lab card wired
  if (isGallery) report(abs, "PASS", "gallery — export not applicable");
  else if (/toBlob|toDataURL|html2canvas/.test(html))
    report(abs, "PASS", "Export Lab Card wired (toBlob/toDataURL/html2canvas)");
  else report(abs, "FAIL", "no Export Lab Card — add the 1-click PNG snapshot action");
}

/* ---------- headless stage ---------- */
/* Runtime smoke test: execute the lab's inline scripts in a stubbed DOM and run
   its frame callback ~5 times. Catches "frame loop throws every frame" bugs that
   static checks cannot see (e.g. an undefined variable inside requestAnimationFrame). */
async function runtimeSmoke(abs) {
  const html = fs.readFileSync(abs, "utf8");
  const scripts = extractScripts(html)
    .filter(s => !/type\s*=\s*["']importmap["']/i.test(s.attrs) && !/\ssrc\s*=/i.test(s.attrs))
    .map(s => s.code);
  if (!scripts.length) { report(abs, "PASS", "runtime smoke: no inline scripts"); return; }

  /* auto-stub: a magic Proxy that tolerates any property access/call. Anything the
     sandbox lacks (document, canvas contexts, DOM nodes) behaves as a no-op object.
     Genuine ReferenceErrors/TypeErrors on lab variables still surface. */
  function makeAutoStub() {
    const stub = function () { return autoStub; };
    const autoStub = new Proxy(stub, {
      get(target, prop) {
        if (prop === Symbol.toPrimitive) return () => 0;
        if (prop === "toString" || prop === "valueOf") return () => "";
        if (prop === Symbol.iterator) return function * () {};
        /* function-own properties must not leak: a stubbed Vector3 must answer
           `.length()` with a callable, not the underlying function's arity 0.
           Return fresh stubs — the function target's own props are read-only. */
        if (prop === "length" || prop === "name" || prop === "call" ||
            prop === "apply" || prop === "bind" || prop === "constructor" ||
            prop === "prototype" || prop === "arguments" || prop === "caller") {
          return makeAutoStub();
        }
        if (!(prop in target)) target[prop] = makeAutoStub();
        return target[prop];
      },
      set() { return true; },
      apply() { return autoStub; },
      construct() { return autoStub; },
    });
    return autoStub;
  }
  const sandbox = {
    console,                                  // module under test may log; fine
    performance: { now: () => 0 },
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    addEventListener() {}, removeEventListener() {},
    innerWidth: 1440, innerHeight: 900, devicePixelRatio: 1,
    document: makeAutoStub(),
    navigator: makeAutoStub(),
    location: makeAutoStub(),
    ResizeObserver: function () { this.observe = () => {}; this.disconnect = () => {}; },
    getComputedStyle: () => makeAutoStub(),
    Event: makeAutoStub(),
    CustomEvent: makeAutoStub(),
    dispatchEvent() {},
    AudioContext: makeAutoStub(),
    webkitAudioContext: makeAutoStub(),
    matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }),
  };
  const frameFns = [];
  sandbox.requestAnimationFrame = fn => { frameFns.push(fn); return frameFns.length; };
  sandbox.__importStub = spec => makeAutoStub();
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.top = sandbox;
  sandbox.parent = sandbox;
  sandbox.frames = sandbox;

  /* module scripts are rewritten: `import ... from "..."` → destructuring from an
     auto-stub namespace, so THREE-style APIs exist and calls return stubs. */
  function rewriteImports(code) {
    let out = "", re = /import\s+(default\s+)?(?:(\w+)|\{([^}]*)\}|(\*\s+as\s+\w+))?\s*(?:from\s*)?["']([^"']+)["']\s*;?/g;
    let m, had = false;
    while ((m = re.exec(code))) {
      had = true;
      const spec = m[5];
      const ns = "__ns_" + spec.replace(/\W/g, "_");
      out += `const ${ns} = __importStub("${spec}");\n`;
      const clauses = [];
      if (m[2]) clauses.push(`const ${m[2]} = ${ns};`);
      if (m[4]) clauses.push(`const ${m[4].replace(/^\*\s+as\s+/, "")} = ${ns};`);
      if (m[3]) {
        for (const part of m[3].split(",")) {
          const [orig, alias] = part.split(/\s+as\s+/).map(x => x.trim());
          if (!orig) continue;
          clauses.push(`const ${alias || orig} = ${ns}.${orig};`);
        }
      }
      out += clauses.join("\n") + "\n";
    }
    if (!had) return code;
    out += code.replace(re, "");
    return out;
  }

  const ctx = vm.createContext(sandbox);
  sandbox.__errs = [];
  let executed = 0;
  for (const raw of scripts) {
    const code = rewriteImports(raw);
    try {
      vm.runInContext(
        `(async () => {\n${code}\n})().catch(e => __errs.push(String(e && e.message || e)))`,
        ctx, { timeout: 2000 });
      executed++;
    } catch (e) { sandbox.__errs.push(String(e && e.message || e)); }
  }
  if (!executed) { report(abs, "WARN", "runtime smoke: scripts could not execute in sandbox — skipped"); return; }
  // await the async wrapper(s) before stepping frames
  await new Promise(r => setTimeout(r, 30));
  if (sandbox.__errs.length) {
    report(abs, "WARN", `runtime smoke: script errors in sandbox (${sandbox.__errs.length}): ` +
      sandbox.__errs[0].slice(0, 120));
  }
  let t = 16, n = 0;
  try {
    while (frameFns.length && n < 5) {
      const fns = frameFns.splice(0);
      t += 16;
      for (const fn of fns) fn(t);
      n++;
    }
    if (n === 0) report(abs, "PASS", "runtime smoke: scripts ran (no frame loop registered)");
    else report(abs, "PASS", `runtime smoke: frame loop executed ${n}× without throwing`);
  } catch (e) {
    report(abs, "FAIL", `runtime smoke: frame loop threw: ${String(e && e.message || e).slice(0, 160)}`);
  }
}

function findPlaywright() {
  try {
    const req = createRequire(path.join(process.cwd(), "package.json"));
    return req("playwright");
  } catch { return null; }
}

function findSystemChromium() {
  const candidates = process.platform === "win32" ? [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ] : [
    "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ];
  return candidates.find(p => fs.existsSync(p)) || null;
}

async function headlessPlaywright(pw, abs) {
  let launchOpts = { headless: true };
  let exe = null;
  try { exe = pw.chromium.executablePath(); } catch { /* unresolved */ }
  if (!exe || !fs.existsSync(exe)) {
    const sys = ["C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "/usr/bin/chromium", "/usr/bin/google-chrome",
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
      .find(p => fs.existsSync(p));
    if (sys) launchOpts.executablePath = sys;
  }
  const browser = await pw.chromium.launch(launchOpts);
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", e => errors.push(String(e)));
  await page.goto("file://" + abs, { waitUntil: "load" });
  await page.waitForTimeout(3000);
  const info = await page.evaluate(() => {
    const canvases = [...document.querySelectorAll("canvas")];
    let nonBlank = null;
    for (const c of canvases) {
      const ctx2d = c.getContext("2d");
      if (ctx2d && c.width > 0 && c.height > 0) {
        try {
          const d = ctx2d.getImageData(0, 0, c.width, c.height).data;
          let sum = 0;
          for (let i = 0; i < d.length; i += 4 * 997) sum += d[i] + d[i + 1] + d[i + 2];
          nonBlank = nonBlank || sum > 0;
        } catch { /* cross-origin: ignore */ }
      }
    }
    return {
      canvasCount: canvases.length,
      nonBlank,
      text: (document.body && document.body.innerText) || "",
    };
  });
  if (errors.length) report(abs, "FAIL", `console/page errors: ${errors.slice(0, 5).join(" | ")}`);
  else report(abs, "PASS", "zero console/page errors");
  /* labs must render a canvas; galleries/showcases legitimately have none */
  const htmlSrc = fs.readFileSync(abs, "utf8");
  const exempt = !/<canvas[\s>]/i.test(htmlSrc);
  if (exempt) report(abs, "PASS", "no canvas by design (gallery/showcase)");
  else if (info.canvasCount === 0) report(abs, "FAIL", "no <canvas> rendered");
  else report(abs, "PASS", `${info.canvasCount} canvas element(s)`);
  if (info.nonBlank === false) report(abs, "FAIL", "2D canvas appears blank");
  else if (info.nonBlank === true) report(abs, "PASS", "canvas non-blank (pixel-sampled)");
  if (/NaN/.test(info.text)) report(abs, "FAIL", "live text contains NaN");
  else report(abs, "PASS", "no NaN in live telemetry");
  const shot = abs.replace(/\.html$/, ".audit.png");
  await page.screenshot({ path: shot, fullPage: false });
  report(abs, "PASS", `screenshot saved: ${path.basename(shot)}`);
  await browser.close();
}

function headlessSystemChrome(chrome, abs) {
  const shot = abs.replace(/\.html$/, ".audit.png");
  /* profile lives in the OS temp dir — never next to the lab (Chrome writes ~MBs there) */
  const profile = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "atelier-audit-")), "p");
  const args = ["--headless=new", "--disable-gpu", "--no-sandbox", `--user-data-dir=${profile}`,
    "--window-size=1440,900", "--virtual-time-budget=10000", `--screenshot=${shot}`, "file://" + abs];
  const r = spawnSync(chrome, args, { timeout: 90000, encoding: "utf8" });
  fs.rmSync(path.dirname(profile), { recursive: true, force: true, maxRetries: 3 });
  if (r.status !== 0) { report(abs, "WARN", `headless render exited ${r.status} (review manually)`); return; }
  const size = fs.existsSync(shot) ? fs.statSync(shot).size : 0;
  if (size < 1024) report(abs, "WARN", "screenshot suspiciously small — review manually");
  else report(abs, "PASS", `headless render OK, screenshot: ${path.basename(shot)} (${Math.round(size / 1024)} KB)`);
}

/* ---------- main ---------- */
const files = process.argv.slice(2).filter(a => !a.startsWith("--"));
if (files.length === 0) {
  console.log("usage: node audit-lab.mjs <lab.html> [more.html ...]");
  process.exit(files.length ? 1 : 0);
}

for (const f of files) {
  console.log(`\n== ${f}`);
  await staticAudit(f);
  await runtimeSmoke(path.resolve(f));
}

// Headless stage only for files that passed statics.
const pw = findPlaywright();
const chrome = pw ? null : findSystemChromium();
if (pw) console.log("\n-- headless stage: Playwright found");
else if (chrome) console.log(`\n-- headless stage: system Chromium found (${chrome})`);
else console.log("\n-- headless stage: no Playwright/Chromium found — skipping silently");

for (const f of files) {
  const failed = results.some(r => r.file === path.resolve(f) && r.level === "FAIL");
  if (failed) continue;
  const abs = path.resolve(f);
  try {
    if (pw) await headlessPlaywright(pw, abs);
    else if (chrome) headlessSystemChrome(chrome, abs);
  } catch (e) {
    report(abs, "WARN", `headless stage skipped: ${String(e).slice(0, 160)}`);
  }
}

const fails = results.filter(r => r.level === "FAIL").length;
const warns = results.filter(r => r.level === "WARN").length;
const passes = results.filter(r => r.level === "PASS").length;
console.log(`\n== summary: ${passes} passed, ${warns} warnings, ${fails} failed across ${files.length} file(s)`);
process.exit(fails ? 1 : 0);
