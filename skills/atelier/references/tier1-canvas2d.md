# Tier 1 — 2D Canvas + SVG Template (Zero Dependencies)

Read this file when the Tier Router selected **Tier 1** (planar/symbolic concepts: kinematics,
vectors, circuits, optics, graphs, sorting, waveforms, titrations, PV diagrams). It contains the
locked studio skeleton: copy it whole, then adapt per the checklist at the end. The skeleton is a
**working mass–spring–damper lab** — every invariant it demonstrates is load-bearing, so keep the
structure even when you replace the physics.

**Before copying, commit the 4-Axis Art Direction** (`art-direction-systems.md`): this skeleton
demonstrates the *default studio* palette (`#F8F7F4` alabaster). Replace its surface, fonts, and
accents with your committed movement — the CSS custom properties in `:root` and the canvas ink
constants are the only places color lives. The gold example `examples/damped-oscillator-phase.html`
shows the same spine re-skinned as *Technical Drafting Blueprint* with a bento layout; the gold
`examples/coulomb-field-lab.html` re-skins it as *Swiss International Editorial* with a split-essay
layout. Layout topology may change as long as ≥ 80% open canvas and the docked inset survive.

Non-negotiables baked into this skeleton:

1. **State → Solver → Telemetry split.** One `state` object, one `stepPhysics(state, dt)`, pure
   readouts. Never animate with `Math.sin(t)` placeholders — integrate real equations.
2. **Semi-implicit Euler with sub-stepping.** `h = 1/240 s` fixed steps, `dt` clamped to 0.05 s,
   accumulator pattern. Stable for stiff springs, RLC transients, pendulums at any fps.
3. **Direct handles first.** The mass is grabbable via `setPointerCapture`, with `grab`/`grabbing`
   cursors. Every Tier 1 lab ships 1–2 scene-anchored draggable handles.
4. **DPR-crisp canvas.** `Math.min(devicePixelRatio, 2)` cap; one `setTransform` per resize.
5. **Zero DOM creation inside `requestAnimationFrame`.** The frame loop touches canvas only.
6. **Live invariant readout + phase-space inset** with a tracking dot coupled to the drag.

## Multi-Pass Rendering (mandatory — no flat 1px stick figures)

Every Tier 1 lab renders in **4 ordered passes** per frame. The order is load-bearing:
backdrop → trails → glow → bodies.

```js
/* ---- Pass 0 (once): cached procedural grain, no external images ---- */
const grain = document.createElement("canvas"); grain.width = grain.height = 90;
const g = grain.getContext("2d");
for (let i = 0; i < 380; i++){
  g.fillStyle = `rgba(${Math.random()<0.5?"20,20,20":"255,255,255"},${(Math.random()*0.5+0.1).toFixed(2)})`;
  g.fillRect(Math.random()*90, Math.random()*90, 1, 1);
}
let grainPattern = null;                     // created lazily from main ctx
function grainLayer(ctx){
  if (!grainPattern) grainPattern = ctx.createPattern(grain, "repeat");
  ctx.save(); ctx.globalAlpha = 0.06; ctx.fillStyle = grainPattern;
  ctx.fillRect(0, 0, W, H); ctx.restore();
}
/* studio vignette: two radial passes, drawn under everything */
function vignette(ctx){
  const top = ctx.createRadialGradient(W/2, -H*0.1, 0, W/2, -H*0.1, H*1.1);
  top.addColorStop(0, "rgba(255,255,255,0.10)"); top.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = top; ctx.fillRect(0, 0, W, H);
  const bot = ctx.createRadialGradient(W/2, H*1.15, 0, W/2, H*1.15, H*0.9);
  bot.addColorStop(0, "rgba(0,0,0,0.10)"); bot.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = bot; ctx.fillRect(0, 0, W, H);
}

/* ---- the frame, in order ---- */
function draw(){
  /* PASS 1 — textured studio backdrop & coordinate field */
  ctx.clearRect(0, 0, W, H);
  drawGrid(ctx);            // major/minor ticks, structural layer @ ~0.12 alpha
  vignette(ctx);
  grainLayer(ctx);
  // optional: scalar heatmap / equipotential contours behind the apparatus

  /* PASS 2 — strobe ghost trails & streamlines (tapered, alpha-ramped) */
  for (let i = 0; i < state.strobes.length; i++){
    ctx.globalAlpha = 0.30 * (i + 1) / state.strobes.length;   // older = fainter
    drawGhost(ctx, state.strobes[i]);
  }
  ctx.globalAlpha = 1;
  // curved streamlines with velocity-tapered lineWidth for fields/flow

  /* PASS 3 — additive energy/field glow (light-theme: keep weak, 0.10–0.18) */
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  drawEnergyGlows(ctx);      // radial halos on charges, crests, beams, resonant nodes
  ctx.restore();

  /* PASS 4 — tactile shaded bodies & pinned callouts */
  drawShadedBodies(ctx);     // below
  drawPinnedCallouts(ctx);   // geometry-anchored labels, semantic colors
}
```

Shading recipe for bodies (Pass 4) — this is what turns a `fillRect` into a machined object:

```js
function shadedBlock(ctx, x, y, w, h, r, base /*e.g. "#2A3440"*/){
  /* contact shadow first */
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
  roundRect(ctx, x, y, w, h, r); ctx.fillStyle = base; ctx.fill();
  ctx.restore();
  /* body gradient: key light from upper-left */
  const g = ctx.createLinearGradient(x, y, x + w * 0.4, y + h);
  g.addColorStop(0, lighten(base, 0.18)); g.addColorStop(0.55, base);
  g.addColorStop(1, darken(base, 0.22));
  roundRect(ctx, x, y, w, h, r); ctx.fillStyle = g; ctx.fill();
  /* specular rim: 1px light on top-left arc */
  ctx.strokeStyle = "rgba(255,255,255,0.25)"; ctx.lineWidth = 1;
  roundRect(ctx, x + 0.75, y + 0.75, w - 1.5, h - 1.5, r); ctx.stroke();
}
/* spheres: createRadialGradient(cx - r*0.35, cy - r*0.35, r*0.1, cx, cy, r) */
```

First-load affordance: draggable handles get 2–3 pulsing concentric rings (radius oscillates
with the clamped `dt` clock, alpha 0.25→0.05) until the learner's first `pointerdown`.

## Complete skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Mass–Spring–Damper — Atelier Lab</title>
<style>
  :root{
    --canvas:#F8F7F4; --grid:rgba(15,23,42,0.05); --ink:#1E293B; --ink-soft:#64748B;
    --cobalt:#2563EB; --vermilion:#E11D48; --teal:#0D9488;
  }
  *{margin:0;box-sizing:border-box}
  html,body{height:100%;overflow:hidden}
  body{font-family:"Avenir Next","Segoe UI",system-ui,sans-serif;background:var(--canvas);color:var(--ink)}
  #stage{position:fixed;inset:0}
  #stage canvas{display:block;width:100%;height:100%;cursor:grab;touch-action:none}
  #stage canvas.dragging{cursor:grabbing}

  /* Floating frosted-glass HUD — ≤ 20% of viewport */
  #hud{position:fixed;top:16px;left:16px;width:248px;padding:14px 16px 12px;
    background:rgba(255,255,255,0.84);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
    border:1px solid rgba(15,23,42,0.08);border-radius:14px;box-shadow:0 8px 24px rgba(15,23,42,0.08);
    user-select:none;font-size:13px;line-height:1.45}
  #hud h1{font-size:14px;font-weight:600;letter-spacing:-0.01em;margin-bottom:2px}
  #hud .sub{color:var(--ink-soft);font-size:11.5px;margin-bottom:10px}
  .ctl{display:flex;align-items:center;gap:8px;margin:6px 0}
  .ctl label{width:86px;color:var(--ink-soft)}
  .ctl input[type=range]{flex:1;accent-color:var(--cobalt)}
  .ctl .val{width:52px;text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
  .row{display:flex;gap:6px;margin-top:10px}
  .pill{flex:1;padding:5px 0;text-align:center;font-size:12px;border-radius:999px;cursor:pointer;
    border:1px solid rgba(15,23,42,0.12);background:#fff;transition:all .15s}
  .pill:hover{border-color:var(--cobalt);color:var(--cobalt)}
  .pill.on{background:var(--cobalt);border-color:var(--cobalt);color:#fff}
  .pills{display:flex;gap:6px;margin-top:10px}
  .badge{position:fixed;top:16px;right:16px;padding:6px 14px;border-radius:999px;font-size:12.5px;
    font-weight:600;background:rgba(255,255,255,0.84);backdrop-filter:blur(12px);
    border:1px solid rgba(13,148,136,0.35);color:var(--teal);opacity:0;transition:opacity .3s}
  .badge.show{opacity:1}
  #challenge{position:fixed;top:16px;left:50%;transform:translateX(-50%);max-width:56%;
    padding:6px 16px;border-radius:999px;font-size:12.5px;text-align:center;
    background:rgba(255,255,255,0.84);backdrop-filter:blur(12px);
    border:1px solid rgba(37,99,235,0.35);color:var(--cobalt);transition:all .3s}
  #challenge.done{border-color:rgba(13,148,136,0.45);color:var(--teal)}
  .legend{position:fixed;left:16px;bottom:14px;font-size:11.5px;color:var(--ink-soft)}
  .legend b{font-weight:600}
  .num{font-variant-numeric:tabular-nums}
</style>
</head>
<body>
<div id="stage"><canvas id="cv"></canvas></div>

<div id="hud">
  <h1>Mass–Spring–Damper</h1>
  <div class="sub">Drag the block · watch energy stay honest</div>
  <div class="ctl"><label>Mass m</label><input id="m" type="range" min="0.5" max="4" step="0.1" value="1"><span class="val" id="mV">1.0 kg</span></div>
  <div class="ctl"><label>Stiffness k</label><input id="k" type="range" min="5" max="60" step="1" value="20"><span class="val" id="kV">20 N/m</span></div>
  <div class="ctl"><label>Damping c</label><input id="c" type="range" min="0" max="18" step="0.1" value="2"><span class="val" id="cV">2.0 N·s/m</span></div>
  <div class="pills">
    <div class="pill" data-c="1">Under</div>
    <div class="pill" data-c="8.94">Critical</div>
    <div class="pill" data-c="16">Over</div>
  </div>
  <div class="row">
    <div class="pill" id="play">⏸ Pause</div>
    <div class="pill" id="reset">↺ Reset</div>
  </div>
</div>

<div class="badge" id="regime"></div>
<div id="challenge">Challenge: can you find the damping where the block returns home without ever crossing zero?</div>
<div class="legend"><b style="color:var(--vermilion)">●</b> drag handle &nbsp;·&nbsp;
  <b style="color:var(--cobalt)">—</b> velocity &nbsp;·&nbsp; <b style="color:var(--teal)">—</b> equilibrium</div>

<script>
"use strict";
/* ---------- 1. STATE — the single source of truth ---------- */
const state = {
  m: 1, k: 20, c: 2,            // independent variables (HUD-bound)
  x0: 0.45,                     // initial displacement (m)
  x: 0.45, v: 0, t: 0,          // dynamic state
  running: true, drag: null, dragWasRunning: false,
  trail: [],                    // phase-space history {x, v}
  strobes: [], strobeAcc: 0,    // ghost snapshots at fixed wall-time intervals
  challengeDone: false,
};
const HIST_MAX = 420;

/* ---------- 2. DERIVED QUANTITIES ---------- */
function zeta(){ return state.c / (2 * Math.sqrt(state.m * state.k)); } // damping ratio
function energy(){ const K = .5*state.m*state.v*state.v, U = .5*state.k*state.x*state.x; return {K, U, E: K+U}; }

/* ---------- 3. SOLVER — semi-implicit Euler, fixed sub-steps ---------- */
const H = 1/240;                 // 240 Hz physics
let acc = 0;
function stepPhysics(s, dt){
  const a = (-s.k * s.x - s.c * s.v) / s.m;   // m·ẍ = −k·x − c·ẋ
  s.v += a * dt;                               // velocity first → semi-implicit
  s.x += s.v * dt;
  s.t += dt;
}

/* ---------- 4. CANVAS SETUP (DPR-capped, resize-safe) ---------- */
const cv = document.getElementById("cv"), ctx = cv.getContext("2d");
let W = 0, Hh = 0;
function resize(){
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; Hh = innerHeight;
  cv.width = W * dpr; cv.height = Hh * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener("resize", resize); resize();

/* world ↔ screen: x ∈ [−1, 1] m maps to [140, W−140] px */
const toPx   = x => 140 + (x + 1) / 2 * (W - 280);
const floorY = () => Hh * 0.52;

/* ---------- 5. DIRECT MANIPULATION — pointer capture on the handle ---------- */
function evWorld(e){ const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left), y: (e.clientY - r.top) }; }
function hitMass(p){ return Math.abs(p.x - toPx(state.x) - 34) < 44 && Math.abs(p.y - (floorY() - 46)) < 52; }

cv.addEventListener("pointerdown", e => {
  const p = evWorld(e);
  if (hitMass(p)){
    state.drag = true; state.dragWasRunning = state.running; state.running = false;
    cv.setPointerCapture(e.pointerId); cv.classList.add("dragging");
  }
});
cv.addEventListener("pointermove", e => {
  if (!state.drag) return;
  const p = evWorld(e);
  state.x = Math.max(-0.95, Math.min(0.95, ((p.x - 34) - 140) / (W - 280) * 2 - 1));
  state.v = 0; state.trail.length = 0;            // dragging rewrites history
});
cv.addEventListener("pointerup", e => {
  if (!state.drag) return;
  state.drag = null; cv.classList.remove("dragging");
  try{ cv.releasePointerCapture(e.pointerId); }catch(_){}
  state.running = state.dragWasRunning;
});

/* ---------- 6. HUD WIRING (DOM outside the frame loop) ---------- */
const $ = id => document.getElementById(id);
function bindSlider(id, key, fmt){
  const el = $(id); el.addEventListener("input", () => {
    state[key] = +el.value; $(id + "V").textContent = fmt(+el.value);
  });
}
bindSlider("m", "m", v => v.toFixed(1) + " kg");
bindSlider("k", "k", v => v.toFixed(0) + " N/m");
bindSlider("c", "c", v => v.toFixed(1) + " N·s/m");
document.querySelectorAll(".pill[data-c]").forEach(p => p.addEventListener("click", () => {
  state.c = +p.dataset.c; $("c").value = state.c; $("cV").textContent = state.c.toFixed(1) + " N·s/m";
}));
$("play").addEventListener("click", () => {
  state.running = !state.running; $("play").textContent = state.running ? "⏸ Pause" : "▶ Play";
});
$("reset").addEventListener("click", () => { state.x = state.x0; state.v = 0; state.t = 0; state.trail.length = 0; state.strobes.length = 0; });

/* ---------- 7. REGIME BADGE — discovery, not quizzing ---------- */
const regimeEl = $("regime"); let lastRegime = "";
function updateRegime(){
  const z = zeta(); let msg = "";
  if (Math.abs(z - 1) < 0.03)      msg = "Critical damping · ζ ≈ 1.00";
  else if (z < 1)                  msg = "Underdamped · ζ = " + z.toFixed(2);
  else                             msg = "Overdamped · ζ = " + z.toFixed(2);
  if (msg !== lastRegime){ regimeEl.textContent = msg; regimeEl.classList.add("show"); lastRegime = msg; }
  /* prediction-first challenge: resolves when the learner finds critical damping */
  if (!state.challengeDone && Math.abs(z - 1) < 0.03){
    state.challengeDone = true;
    const c = document.getElementById("challenge");
    c.textContent = "Found it — ζ = 1: the fastest return home with zero overshoot";
    c.classList.add("done");
  }
}

/* ---------- 8. RENDER ---------- */
const INSET = { pad: 14 };   // phase plot docked bottom-right, ~20% viewport
function insetRect(){ return { w: 260, h: 190, x: W - 260 - INSET.pad, y: Hh - 190 - INSET.pad }; }

function draw(){
  ctx.clearRect(0, 0, W, Hh);

  /* drafting grid */
  ctx.strokeStyle = "rgba(15,23,42,0.05)"; ctx.lineWidth = 1;
  for (let gx = 0; gx < W; gx += 48){ ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, Hh); ctx.stroke(); }
  for (let gy = 0; gy < Hh; gy += 48){ ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

  const fy = floorY(), mx = toPx(state.x), massCX = mx + 34, massCY = fy - 46;

  /* equilibrium line (teal = conservation/reference) */
  ctx.strokeStyle = "#0D9488"; ctx.setLineDash([6, 6]); ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(toPx(0), fy - 46); ctx.lineTo(W - 140, fy - 46); ctx.stroke(); ctx.setLineDash([]);

  /* ghost strobe snapshots — spacing IS velocity, crowding IS deceleration */
  ctx.globalAlpha = 0.3; ctx.fillStyle = "#1E293B";
  for (const s of state.strobes){ roundRect(ctx, toPx(s.x), fy - 92, 68, 92, 10); ctx.fill(); }
  ctx.globalAlpha = 1;

  /* wall — anchors spring and damper */
  ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(52, fy - 150); ctx.lineTo(52, fy + 4); ctx.stroke();

  /* spring zigzag wall → mass */
  const sx0 = 52, sx1 = mx, sy = fy - 46, coils = 9, amp = 14;
  ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx0, sy);
  for (let i = 1; i <= coils; i++){
    const px = sx0 + (sx1 - sx0) * i / coils;
    ctx.lineTo(px, sy + (i % 2 ? amp : -amp));
  }
  ctx.lineTo(sx1, sy); ctx.stroke();

  /* damper: wall-mounted cylinder + piston rod reaching the mass */
  ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(sx0, fy - 8); ctx.lineTo(mx + 18, fy - 8); ctx.stroke();
  ctx.fillStyle = "#1E293B"; ctx.fillRect(sx0 - 4, fy - 22, 44, 28);
  ctx.fillStyle = "#F8F7F4"; ctx.fillRect(sx0 + 10, fy - 14, 16, 10);

  /* mass block — vermilion rim while grabbed */
  ctx.fillStyle = state.drag ? "#E11D48" : "#1E293B";
  roundRect(ctx, mx, fy - 92, 68, 92, 10); ctx.fill();
  ctx.fillStyle = "#F8F7F4"; ctx.font = "600 13px 'Segoe UI', system-ui, sans-serif";
  ctx.textAlign = "center"; ctx.fillText(state.m.toFixed(1) + " kg", massCX, fy - 40);

  /* velocity arrow (cobalt) */
  const vScale = 26;
  ctx.strokeStyle = "#2563EB"; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(massCX, fy - 112);
  ctx.lineTo(massCX + state.v * vScale, fy - 112); ctx.stroke();
  arrowHead(ctx, massCX + state.v * vScale, fy - 112, Math.sign(state.v || 1));

  /* telemetry — monospace on canvas keeps digits still */
  const en = energy();
  ctx.textAlign = "right"; ctx.fillStyle = "#1E293B";
  ctx.font = "12px ui-monospace, 'Cascadia Mono', Consolas, monospace";
  const tx = W - 24, ty = 64, lh = 18;
  ctx.fillText("t = " + state.t.toFixed(2) + " s", tx, ty);
  ctx.fillText("x = " + state.x.toFixed(3) + " m", tx, ty + lh);
  ctx.fillText("v = " + state.v.toFixed(3) + " m/s", tx, ty + 2 * lh);
  ctx.fillStyle = "#0D9488";
  ctx.fillText("E = K + U = " + en.E.toFixed(3) + " J", tx, ty + 3 * lh);
  ctx.fillStyle = "#64748B";
  ctx.fillText("K = " + en.K.toFixed(3) + "  U = " + en.U.toFixed(3), tx, ty + 4 * lh);

  /* ---- phase-space inset (x, v) with live tracking dot ---- */
  drawInset(en);
}

function drawInset(en){
  const r = insetRect();
  ctx.fillStyle = "rgba(255,255,255,0.84)";
  ctx.strokeStyle = "rgba(15,23,42,0.10)";
  roundRect(ctx, r.x, r.y, r.w, r.h, 12); ctx.fill(); ctx.stroke();

  const px = x => r.x + 30 + (x + 1) / 2 * (r.w - 50);
  const py = v => r.y + r.h / 2 - v / 1.6 * (r.h / 2 - 18);
  ctx.strokeStyle = "rgba(15,23,42,0.15)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(r.x + 30, py(0)); ctx.lineTo(r.x + r.w - 12, py(0)); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(px(0), r.y + 12); ctx.lineTo(px(0), r.y + r.h - 12); ctx.stroke();

  ctx.strokeStyle = "#2563EB"; ctx.lineWidth = 1.8; ctx.beginPath();
  state.trail.forEach((p, i) => i ? ctx.lineTo(px(p.x), py(p.v)) : ctx.moveTo(px(p.x), py(p.v)));
  ctx.stroke();

  ctx.fillStyle = "#E11D48";
  ctx.beginPath(); ctx.arc(px(state.x), py(state.v), 4.5, 0, 7); ctx.fill();

  ctx.fillStyle = "#64748B"; ctx.font = "11px 'Segoe UI', system-ui, sans-serif"; ctx.textAlign = "left";
  ctx.fillText("phase space (x, ẋ)", r.x + 14, r.y + 18);
}

/* ---------- helpers ---------- */
function roundRect(c, x, y, w, h, r){
  c.beginPath(); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function arrowHead(c, x, y, dir){
  c.beginPath(); c.moveTo(x, y);
  c.lineTo(x - 9 * dir, y - 5); c.lineTo(x - 9 * dir, y + 5); c.closePath();
  c.fillStyle = "#2563EB"; c.fill();
}

/* ---------- 9. FRAME LOOP — clamp, sub-step, sample, draw ---------- */
let last = performance.now();
function frame(now){
  const dt = Math.min((now - last) / 1000, 0.05);   // tab-switch guard
  last = now;
  if (state.running && !state.drag){
    acc += dt;
    while (acc >= H){ stepPhysics(state, H); acc -= H; }
    state.strobeAcc += dt;
    if (state.strobeAcc >= 0.25){
      state.strobeAcc = 0;
      state.strobes.push({ x: state.x });
      if (state.strobes.length > 20) state.strobes.shift();
    }
  }
  state.trail.push({ x: state.x, v: state.v });
  if (state.trail.length > HIST_MAX) state.trail.shift();
  updateRegime();
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
</script>
</body>
</html>
```

## Adaptation checklist (swap the physics, keep the spine)

Replace in this order — everything else stays:

0. **Wire the Tactile Instrument Kit** (art-direction-systems.md): grain layer + vignette +
   custom `--pct` sliders + glass panels + export button. Add the 4-pass `draw()` above.
   Export PNG helper (~30 lines, zero deps):
   ```js
   function exportLabCard(){
     const card = document.createElement("canvas");
     card.width = cv.width; card.height = cv.height + 120;
     const c = card.getContext("2d");
     c.fillStyle = "#F8F7F4"; c.fillRect(0, 0, card.width, card.height);
     c.drawImage(cv, 0, 120);                        // live frame
     c.fillStyle = "#1E293B";
     c.font = "700 28px 'Space Grotesk', sans-serif";
     c.fillText("Mass–Spring–Damper — Atelier Lab", 32, 52);
     c.font = "16px ui-monospace, monospace"; c.fillStyle = "#0D9488";
     c.fillText("m·ẍ + c·ẋ + k·x = 0   ·   E = " + energy().E.toFixed(3) + " J   ·   t = "
                + state.t.toFixed(2) + " s", 32, 88);
     card.toBlob(b => {
       const a = document.createElement("a");
       a.href = URL.createObjectURL(b);
       a.download = "atelier-lab-card.png"; a.click();
       URL.revokeObjectURL(a.href);
     }, "image/png");
   }
   /* <button id="exportBtn" class="tbtn">⤓ Export card</button> → exportLabCard() */
   ```

1. **`state`** — independent variables first (they become HUD sliders), dynamic state next.
2. **`stepPhysics`** — the real equations of motion. Stiff systems (spring k > ~500, RLC, orbital
   close passes): keep `H = 1/240`; if still unstable, use RK4 but keep the fixed-step accumulator.
   **Constraint systems** (pendulum, circuit KVL): integrate the free coordinate (angle, charge),
   never Cartesian positions with penalty springs.
3. **Handles** — re-point `hitMass` at your geometry; ≥ 2 handles where meaningful (e.g. drag the
   lens *and* the ray source; drag an eigenvalue *and* see the eigenvector swing).
4. **Inset** — pick the coupling plot that reveals *why*: phase space, energy bars, Bode, I–V,
   titration curve, stress–strain. The tracking dot must move during drags, not just plays.
5. **Regime badge thresholds** — real mathematical thresholds only (ζ = 1, θ = θ_c, ω = ω₀,
   Re(poles) = 0), evaluated in `updateRegime()` each frame.
6. **Invariant readout** — one law that must hold: E = K + U, ΣF = 0, KCL ΣI = 0, ∫|ψ|²dx = 1,
   momentum p = Σpᵢ, comparison-count vs n log n. If it drifts, the solver is wrong — fix the
   solver, never clamp the readout.
7. **Presets** — 3 named parameter sets that produce qualitatively different regimes.
8. **Challenge** — reword the prediction pill for your concept; resolution = one computed
   threshold condition (same machinery as the regime badge). Ghost strobes: fixed wall-time
   interval (0.25 s here), bounded count, cleared on reset and drag.

## Anti-slop gates (check before delivering)

- [ ] Drag a handle mid-motion: motion freezes cleanly, releases resume, no NaN.
- [ ] Switch tabs for 10 s, return: no explosion (dt clamp + accumulator did their job).
- [ ] Slider at both extremes: sim stays stable and the invariant readout holds to 3 decimals.
- [ ] No DOM is created or removed inside `requestAnimationFrame`.
- [ ] Grid visible on `#F8F7F4`, no pure-black backgrounds, no neon glows.
- [ ] All numeric text (HUD + canvas) is tabular (`tabular-nums` / monospace).
- [ ] ≥ 80 % of viewport is open canvas; HUD ≤ 248 px wide; inset docked, ~260 × 190.
