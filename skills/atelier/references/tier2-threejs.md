# Tier 2 — Three.js Studio Template (ESM Importmap, Zero Build)

Read this file when the Tier Router selected **Tier 2** (spatial/volumetric concepts: 3D fields,
molecular geometry, lattices, tensors, surfaces, mechanisms, anatomy). It contains the locked
studio skeleton — a **working damped pendulum lab**. Copy it whole, then adapt per checklist.

**Before copying, commit the 4-Axis Art Direction** (`art-direction-systems.md`): this skeleton
uses the *default studio* look (alabaster background + key/fill lights). Re-skin per your
committed movement — `scene.background`, fog, floor material, and label pill CSS are the knobs.
For genuinely dark-field phenomena (*Darkroom Optical Bench*, *Obsidian Telemetry*), a dark
surface is honest and allowed; otherwise stay light. The gold example
`examples/vsepr-orbital-3d.html` shows the same spine as *Tactile Bauhaus* with a stage-center
workbench (perimeter callouts + bottom transport dock instead of a corner HUD).

Non-negotiables baked into this skeleton:

1. **Pinned CDN version** — core and `OrbitControls` from the **same** release (`three@0.170.0`).
   Never mix versions; never use `@latest`, UMD builds, or `three.js` `<script>` tags.
2. **Numeric integration, not decorative `Math.sin(t)`.** Same State → Solver → Telemetry split and
   fixed-substep accumulator as Tier 1 (`h = 1/240 s`, `dt ≤ 0.05 s`).
3. **Orbit / drag mutex.** `pointerdown` raycasts handles first; on hit, `controls.enabled = false`
   until `pointerup`. Camera spin during a drag is a hard failure.
4. **DOM-projected labels via `worldToScreen`** — crisp HTML pills with Unicode math
   (`θ`, `ω`, `F⃗`), never blurry canvas-texture sprites. Zero DOM *creation* per frame: labels are
   pooled once, then only `transform` is updated.
5. **Studio palette.** Warm alabaster `#F8F7F4` background + subtle fog, key/fill lighting,
   `MeshStandardMaterial` PBR, soft shadows. No pitch-black voids, no neon emissive glow.
6. **Live invariant readout** in `tabular-nums`, updated with `textContent` only.

/* ---------- 2. RENDERER / SCENE / CINEMATIC STUDIO LIGHTING ---------- */
const stage = document.getElementById("stage");
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));       // iGPU budget
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;                 // filmic, not 1998-GL
renderer.toneMappingExposure = 1.08;
stage.appendChild(renderer.domElement);

/* Image-based lighting: RoomEnvironment → PMREM → scene.environment.
   This one move is what separates "unlit plastic" from hardware-render grade. */
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
pmrem.dispose();                                                    // env is baked; free it

scene.background = new THREE.Color(0xF8F7F4);
scene.fog = new THREE.Fog(0xF8F7F4, 18, 42);

/* Keep ONE directional key for shadows; IBL supplies ambient/specular. */
const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(6, 9, 4); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = key.shadow.camera.bottom = -8;
key.shadow.camera.right = key.shadow.camera.top = 8;
key.shadow.bias = -0.0004;                                          // kill acne
scene.add(key);

/* grounded pedestal: radial-alpha grid plane so objects sit in a studio, not a void */
const pedestal = new THREE.Mesh(
  new THREE.CircleGeometry(14, 64).rotateX(-Math.PI / 2),
  new THREE.MeshStandardMaterial({
    color: 0xEFECE6, roughness: 0.9, metalness: 0,
    transparent: true,
    alphaMap: (() => {                    // radial alpha fade, generated — no assets
      const c = document.createElement("canvas"); c.width = c.height = 256;
      const g = c.getContext("2d");
      const rg = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(0.62, "rgba(255,255,255,1)");
      rg.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = rg; g.fillRect(0, 0, 256, 256);
      return new THREE.CanvasTexture(c);
    })(),
  })
);
pedestal.receiveShadow = true; scene.add(pedestal);
```

Physical materials — the default for every lab body:

```js
/* machined metal (masses, mechanisms) */
new THREE.MeshPhysicalMaterial({
  color: 0x8F98A3, metalness: 0.9, roughness: 0.32,
  clearcoat: 0.7, clearcoatRoughness: 0.15,          // brushed-steel lacquer sheen
});
/* glass / orbitals / lenses */
new THREE.MeshPhysicalMaterial({
  color: 0xffffff, transmission: 0.88, thickness: 1.2,
  ior: 1.45, roughness: 0.06, clearcoat: 0.9, transparent: true,
});
```

Post-processing (optics, EM, plasma, quantum only — never as decoration):

```js
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.55, 0.6, 0.82);
composer.addPass(bloom);
/* frame loop: composer.render() instead of renderer.render(); update bloom.strength
   from live state (field energy), not constants */
```

Preset camera glide — What-If pills move the *camera* too, damped:

```js
function flyTo(pos, target){
  cameraFly = { from: camera.position.clone(), to: pos,
                tFrom: controls.target.clone(), tTo: target, k: 0 };
}
/* in frame loop, after controls.update():
   if (cameraFly){ cameraFly.k = Math.min(1, cameraFly.k + dt * 2.2);
     const e = 1 - Math.pow(1 - cameraFly.k, 3);            // easeOutCubic
     camera.position.lerpVectors(cameraFly.from, cameraFly.to, e);
     controls.target.lerpVectors(cameraFly.tFrom, cameraFly.tTo, e);
     if (cameraFly.k === 1) cameraFly = null; } */
```

Export Lab Card: `preserveDrawingBuffer: true` (set above) makes this synchronous and safe:

```js
function exportLabCard(){
  renderer.render(scene, camera);                        // fresh frame, guaranteed
  const card = document.createElement("canvas");
  card.width = renderer.domElement.width; card.height = renderer.domElement.height + 130;
  const c = card.getContext("2d");
  c.fillStyle = "#F8F7F4"; c.fillRect(0, 0, card.width, card.height);
  c.drawImage(renderer.domElement, 0, 130);
  c.fillStyle = "#1E293B"; c.font = "700 30px 'Space Grotesk', sans-serif";
  c.fillText("Damped Pendulum — Atelier Lab", 36, 58);
  c.fillStyle = "#0D9488"; c.font = "17px ui-monospace, monospace";
  c.fillText("m·L²·θ̈ = −mgL·sinθ − 2ζω₀θ′   ·   E = " + energy().E.toFixed(3)
             + " J/kg   ·   ζ = " + state.zeta.toFixed(2), 36, 96);
  card.toBlob(b => { const a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = "atelier-lab-card.png"; a.click();
    URL.revokeObjectURL(a.href); }, "image/png");
}
```

## Complete skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Damped Pendulum — Atelier Lab</title>
<style>
  :root{
    --canvas:#F8F7F4; --ink:#1E293B; --ink-soft:#64748B;
    --cobalt:#2563EB; --vermilion:#E11D48; --teal:#0D9488;
  }
  *{margin:0;box-sizing:border-box}
  html,body{height:100%;overflow:hidden}
  body{font-family:"Avenir Next","Segoe UI",system-ui,sans-serif;background:var(--canvas);color:var(--ink)}
  #stage{position:fixed;inset:0}
  #stage canvas{display:block;touch-action:none}

  #hud{position:fixed;top:16px;left:16px;width:248px;padding:14px 16px 12px;
    background:rgba(255,255,255,0.84);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
    border:1px solid rgba(15,23,42,0.08);border-radius:14px;box-shadow:0 8px 24px rgba(15,23,42,0.08);
    user-select:none;font-size:13px;line-height:1.45}
  #hud h1{font-size:14px;font-weight:600;letter-spacing:-0.01em;margin-bottom:2px}
  #hud .sub{color:var(--ink-soft);font-size:11.5px;margin-bottom:10px}
  .ctl{display:flex;align-items:center;gap:8px;margin:6px 0}
  .ctl label{width:96px;color:var(--ink-soft)}
  .ctl input[type=range]{flex:1;accent-color:var(--cobalt)}
  .ctl .val{width:56px;text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
  .row,.pills{display:flex;gap:6px;margin-top:10px}
  .pill{flex:1;padding:5px 0;text-align:center;font-size:12px;border-radius:999px;cursor:pointer;
    border:1px solid rgba(15,23,42,0.12);background:#fff;transition:all .15s}
  .pill:hover{border-color:var(--cobalt);color:var(--cobalt)}
  .pill.on{background:var(--cobalt);border-color:var(--cobalt);color:#fff}
  .badge{position:fixed;top:16px;right:16px;padding:6px 14px;border-radius:999px;font-size:12.5px;
    font-weight:600;background:rgba(255,255,255,0.84);backdrop-filter:blur(12px);
    border:1px solid rgba(13,148,136,0.35);color:var(--teal);opacity:0;transition:opacity .3s}
  .badge.show{opacity:1}
  #challenge{position:fixed;top:60px;right:16px;max-width:280px;padding:6px 14px;border-radius:999px;
    font-size:12.5px;background:rgba(255,255,255,0.84);backdrop-filter:blur(12px);
    border:1px solid rgba(37,99,235,0.35);color:var(--cobalt);transition:all .3s}
  #challenge.done{border-color:rgba(13,148,136,0.45);color:var(--teal)}

  /* telemetry panel — DOM, tabular, never WebGL text */
  #telemetry{position:fixed;left:16px;bottom:14px;padding:10px 14px;border-radius:12px;
    background:rgba(255,255,255,0.84);backdrop-filter:blur(12px);
    border:1px solid rgba(15,23,42,0.08);font:12px ui-monospace,'Cascadia Mono',Consolas,monospace;
    font-variant-numeric:tabular-nums;line-height:1.7;color:var(--ink);white-space:pre}

  /* projected 3D anchors → crisp HTML pills */
  #labels{position:fixed;inset:0;pointer-events:none;overflow:hidden}
  .lbl{position:absolute;transform:translate(-50%,-140%);padding:3px 9px;border-radius:999px;
    background:rgba(255,255,255,0.92);border:1px solid rgba(15,23,42,0.10);
    font-size:12px;font-weight:600;color:var(--ink);box-shadow:0 2px 8px rgba(15,23,42,0.08);
    font-variant-numeric:tabular-nums;white-space:nowrap}
  .lbl small{font-weight:400;color:var(--ink-soft)}
</style>
</head>
<body>
<div id="stage"></div>
<div id="labels"></div>
<div id="hud">
  <h1>Damped Pendulum</h1>
  <div class="sub">Drag the bob · orbit with empty-space drag</div>
  <div class="ctl"><label>Damping ζ</label><input id="z" type="range" min="0" max="1.6" step="0.02" value="0.08"><span class="val" id="zV">0.08</span></div>
  <div class="ctl"><label>Length L</label><input id="L" type="range" min="1.2" max="2.8" step="0.05" value="1.8"><span class="val" id="LV">1.80 m</span></div>
  <div class="pills">
    <div class="pill" data-z="0.08">Under</div>
    <div class="pill" data-z="1.00">Critical</div>
    <div class="pill" data-z="1.40">Over</div>
  </div>
  <div class="row">
    <div class="pill" id="play">⏸ Pause</div>
    <div class="pill" id="reset">↺ Reset</div>
  </div>
</div>
<div class="badge" id="regime"></div>
<div id="challenge">Challenge: find the damping where the bob returns to vertical without ever swinging past it</div>
<div id="telemetry"></div>

<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"
  }
}
</script>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/* ---------- 1. STATE → SOLVER → TELEMETRY ---------- */
const G = 9.81;
const state = {
  zeta: 0.08, L: 1.8,                    // independent variables (HUD-bound)
  theta: 1.1, omega: 0, t: 0,            // dynamic state (rad, rad/s)
  running: true, dragging: false,
  strobeAcc: 0,                          // fixed wall-time ghost strobes
  challengeDone: false,
};
function omega0(){ return Math.sqrt(G / state.L); }                 // small-angle frequency
function energy(){                                                  // per unit mass
  const K = 0.5 * state.L * state.L * state.omega * state.omega;
  const U = G * state.L * (1 - Math.cos(state.theta));
  return { K, U, E: K + U };
}
const H = 1 / 240; let acc = 0;
function stepPhysics(s, dt){                                        // θ″ = −ω₀²·sinθ − 2ζω₀·θ′
  const a = -omega0() * omega0() * Math.sin(s.theta) - 2 * state.zeta * omega0() * s.omega;
  s.omega += a * dt;                                                // semi-implicit Euler
  s.theta += s.omega * dt;
  s.t += dt;
}

/* ---------- 2. RENDERER / SCENE / STUDIO LIGHTING ---------- */
const stage = document.getElementById("stage");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));       // iGPU budget
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xF8F7F4);
scene.fog = new THREE.Fog(0xF8F7F4, 18, 42);

const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
camera.position.set(5.2, 3.4, 6.8);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 2.2, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 3; controls.maxDistance = 16;
controls.maxPolarAngle = Math.PI * 0.495;                           // stay above the floor

/* key + fill + hemi: soft studio, single shadow source */
scene.add(new THREE.HemisphereLight(0xffffff, 0xE7E2D8, 0.55));
const key = new THREE.DirectionalLight(0xffffff, 1.5);
key.position.set(6, 9, 4); key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = key.shadow.camera.bottom = -8;
key.shadow.camera.right = key.shadow.camera.top = 8;
scene.add(key);
const fill = new THREE.DirectionalLight(0xDCE4F0, 0.5); fill.position.set(-6, 4, -5); scene.add(fill);

/* floor + drafting grid */
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(16, 64).rotateX(-Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: 0xEFECE6, roughness: 0.95, metalness: 0 })
);
floor.receiveShadow = true; scene.add(floor);
const grid = new THREE.GridHelper(32, 32, 0xD9D4C9, 0xE6E2D8);
grid.position.y = 0.001; scene.add(grid);

/* ---------- 3. LAB GEOMETRY (pooled; never created in the frame loop) ---------- */
const PIVOT = new THREE.Vector3(0, 3.9, 0);
const pivot = new THREE.Mesh(
  new THREE.CylinderGeometry(0.06, 0.06, 0.18, 24),
  new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.5 })
);
pivot.position.copy(PIVOT); scene.add(pivot);

/* dashed swing arc at bob height */
function makeArc(thetaMax){
  /* unit-length arc at L = 1; scaled by state.L each frame — never rebuilt */
  const pts = [];
  for (let th = -thetaMax; th <= thetaMax; th += 0.02)
    pts.push(new THREE.Vector3(Math.sin(th), -Math.cos(th), 0));
  const g = new THREE.BufferGeometry().setFromPoints(pts);
  return new THREE.Line(g, new THREE.LineDashedMaterial({ color: 0x94A3B8, dashSize: 0.12, gapSize: 0.10 }));
}
const arc = makeArc(1.3); arc.position.copy(PIVOT); scene.add(arc);

/* pendulum group: rod + bob, rotated about the pivot */
const pend = new THREE.Group(); pend.position.copy(PIVOT); scene.add(pend);
const rod = new THREE.Mesh(
  new THREE.CylinderGeometry(0.022, 0.022, 1, 12),
  new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.4 })
);
rod.position.y = -0.5; pend.add(rod);
const bob = new THREE.Mesh(
  new THREE.SphereGeometry(0.30, 48, 32),
  new THREE.MeshStandardMaterial({ color: 0x2563EB, roughness: 0.28, metalness: 0.15 })
);
bob.castShadow = true; bob.position.y = -1; pend.add(bob);
rod.castShadow = true;

function syncPendulum(){
  pend.scale.setScalar(state.L);
  pend.rotation.z = state.theta;                     // bob world = (L·sinθ, PIVOT.y − L·cosθ, 0)
  arc.scale.setScalar(state.L);
  bob.getWorldPosition(_bobWorld);
}

/* pooled ghost bobs — fixed wall-time strobes; spacing IS angular velocity */
const GHOSTS = 14;
const ghostMat = new THREE.MeshBasicMaterial({ color: 0x2563EB, transparent: true, opacity: 0.30 });
const ghosts = [];
for (let i = 0; i < GHOSTS; i++){
  const g = new THREE.Mesh(new THREE.SphereGeometry(0.30, 24, 16), ghostMat);
  g.visible = false; scene.add(g);
  ghosts.push(g);                                    // ghosts[0] = newest
}
let ghostHead = 0;
function syncGhosts(dt){
  if (state.running && !state.dragging){
    state.strobeAcc += dt;
    if (state.strobeAcc >= 0.22){
      state.strobeAcc = 0;
      const g = ghosts[ghostHead];
      g.position.set(state.L * Math.sin(state.theta), PIVOT.y - state.L * Math.cos(state.theta), 0);
      g.visible = true;
      ghostHead = (ghostHead + 1) % GHOSTS;          // ring buffer, zero allocation
    }
  }
}

/* ---------- 4. DOM LABELS (pooled; only transforms update per frame) ---------- */
const labelsEl = document.getElementById("labels");
function makeLabel(html){
  const d = document.createElement("div");
  d.className = "lbl"; d.innerHTML = html; labelsEl.appendChild(d);
  return d;
}
const lblBob = makeLabel("m·L²·θ̈ = −mgL·sinθ");
const lblTheta = makeLabel("θ = <span>0.000</span> rad <small>· drag me</small>");
const _v = new THREE.Vector3();
const _pivotTop = new THREE.Vector3(0, PIVOT.y + 0.35, 0);
function worldToScreen(p){
  _v.copy(p).project(camera);
  return { x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, behind: _v.z > 1 };
}
function updateLabels(){
  const b = worldToScreen(_bobWorld);
  lblBob.style.opacity = b.behind ? 0 : 1;
  lblBob.style.transform = `translate(-50%,-320%) translate(${b.x}px,${b.y}px)`;   /* floats above sphere */
  const tp = worldToScreen(_pivotTop);
  lblTheta.style.opacity = tp.behind ? 0 : 1;
  lblTheta.style.transform = `translate(-50%,-150%) translate(${tp.x}px,${tp.y}px)`;
  lblTheta.querySelector("span").textContent = state.theta.toFixed(3);
}

/* ---------- 5. ORBIT/DRAG MUTEX + 3D HANDLE DRAG (plane raycast) ---------- */
const ray = new THREE.Raycaster();
const ptr = new THREE.Vector2();
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);   // the swing plane (z = 0)
const hitPt = new THREE.Vector3();
const _bobWorld = new THREE.Vector3();

function setPtr(e){
  const r = renderer.domElement.getBoundingClientRect();
  ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  ptr.y = -((e.clientY - r.top) / r.height) * 2 + 1;
}
renderer.domElement.addEventListener("pointerdown", e => {
  setPtr(e); ray.setFromCamera(ptr, camera);
  if (ray.intersectObject(bob, false).length){
    state.dragging = true; controls.enabled = false;               // ← the mutex
    renderer.domElement.setPointerCapture(e.pointerId);
    renderer.domElement.style.cursor = "grabbing";
  }
});
renderer.domElement.addEventListener("pointermove", e => {
  setPtr(e);
  if (state.dragging){
    ray.setFromCamera(ptr, camera);
    if (ray.ray.intersectPlane(dragPlane, hitPt)){
      /* exact inversion of bob world position: x = L·sinθ, PIVOT.y − y = L·cosθ */
      state.theta = Math.max(-2.4, Math.min(2.4, Math.atan2(hitPt.x, PIVOT.y - hitPt.y)));
      state.omega = 0;                                             // grab = rewrite history
      syncPendulum();
    }
  } else {
    ray.setFromCamera(ptr, camera);
    renderer.domElement.style.cursor = ray.intersectObject(bob, false).length ? "grab" : "default";
  }
});
renderer.domElement.addEventListener("pointerup", e => {
  if (!state.dragging) return;
  state.dragging = false; controls.enabled = true;
  try{ renderer.domElement.releasePointerCapture(e.pointerId); }catch(_){}
  renderer.domElement.style.cursor = "grab";
});

/* ---------- 6. HUD WIRING ---------- */
const $ = id => document.getElementById(id);
function bindSlider(id, key, fmt){
  $(id).addEventListener("input", () => { state[key] = +$(id).value; $(id + "V").textContent = fmt(+$(id).value); });
}
bindSlider("z", "zeta", v => v.toFixed(2));
bindSlider("L", "L", v => v.toFixed(2) + " m");
document.querySelectorAll(".pill[data-z]").forEach(p => p.addEventListener("click", () => {
  state.zeta = +p.dataset.z; $("z").value = state.zeta; $("zV").textContent = state.zeta.toFixed(2);
}));
$("play").addEventListener("click", () => { state.running = !state.running; $("play").textContent = state.running ? "⏸ Pause" : "▶ Play"; });
$("reset").addEventListener("click", () => { state.theta = 1.1; state.omega = 0; state.t = 0; ghosts.forEach(g => g.visible = false); });
addEventListener("resize", onResize);
function onResize(){
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}
onResize();

/* ---------- 7. REGIME BADGE ---------- */
const regimeEl = $("regime"); let lastRegime = "";
function updateRegime(){
  const z = state.zeta; let msg = "";
  if (Math.abs(z - 1) < 0.03) msg = "Critical damping · ζ ≈ 1.00";
  else if (z < 1)             msg = "Underdamped · ζ = " + z.toFixed(2);
  else                        msg = "Overdamped · no oscillation";
  if (msg !== lastRegime){ regimeEl.textContent = msg; regimeEl.classList.add("show"); lastRegime = msg; }
  /* prediction-first challenge: resolves when the learner finds critical damping */
  if (!state.challengeDone && Math.abs(z - 1) < 0.03){
    state.challengeDone = true;
    const c = document.getElementById("challenge");
    c.textContent = "Found it — ζ = 1: fastest return, zero overshoot";
    c.classList.add("done");
  }
}

/* ---------- 8. TELEMETRY (textContent only — no layout thrash) ---------- */
const tele = $("telemetry");
function updateTelemetry(){
  const en = energy();
  tele.textContent =
    `t = ${state.t.toFixed(2)} s   θ = ${state.theta.toFixed(3)} rad\n` +
    `ω = ${state.omega.toFixed(3)} rad/s   ω₀ = ${omega0().toFixed(3)} rad/s\n` +
    `E = K + U = ${en.E.toFixed(3)} J/kg   (K ${en.K.toFixed(3)} · U ${en.U.toFixed(3)})`;
}

/* ---------- 9. FRAME LOOP ---------- */
let last = performance.now();
function frame(now){
  requestAnimationFrame(frame);
  const dt = Math.min((now - last) / 1000, 0.05);                  // tab-switch guard
  last = now;
  if (state.running && !state.dragging){
    acc += dt;
    while (acc >= H){ stepPhysics(state, H); acc -= H; }           // fixed-substep integration
  }
  syncPendulum();
  syncGhosts(dt);
  controls.update();
  updateRegime();
  updateTelemetry();
  updateLabels();
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
</script>
</body>
</html>
```

## Adaptation checklist (swap the concept, keep the spine)

1. **`state` + `stepPhysics`** — real ODE/PDE reductions only. Fields → sample on a grid and
   integrate per-cell; rigid bodies → torque/angle pairs; circuits → state-space ODEs for
   capacitor voltage and inductor current.
2. **Handles** — re-point the `pointerdown` raycast at your interactive meshes (collect them in an
   array `handles[]`, `ray.intersectObjects(handles, true)`). ≥ 2 handles where meaningful (drag a
   charge *and* a test probe; drag two lattice ions; drag a control point *and* a camera target).
   Choose the drag plane per handle (`Plane` with the natural normal: XY for 2D-ish surfaces,
   camera-facing `Plane.setFromNormalAndCoplanarPoint` for free moves).
3. **Instancing** — > 200 repeated objects (field vectors, lattice sites, particles) must use
   `InstancedMesh` with per-instance matrices updated in place — never per-object `Mesh` creation.
4. **Labels** — pool one `.lbl` per anchored concept; keep `updateLabels()` to `project()` +
   `transform`. Hide with `opacity` when `behind`, never by removing nodes.
5. **Regime badge** — real thresholds only: total internal reflection θ > θ_c, resonance
   ω → ω₀, Re(poles) > 0 instability, ΔG < 0 spontaneity, percolation threshold, O(n²) vs
   O(n log n) crossover.
6. **Invariant readout** — ΣF = 0 on statics, flux conservation ∮B·dA = 0, energy/momentum,
   ∫|ψ|² = 1, node voltage consistency, strain-energy balance. Drift = solver bug; fix the solver.
7. **Camera** — set `controls.target` to the phenomenon's center, clamp `min/maxDistance` and
   `maxPolarAngle` so learners can't lose the scene.
8. **Challenge** — reword the prediction pill for your concept; resolution = one computed
   threshold condition. Ghost strobes: pooled ring-buffer meshes (never per-frame allocation),
   fixed wall-time interval, bounded count, cleared on reset and drag.

## Anti-slop gates (check before delivering)

- [ ] Drag a handle while orbiting: camera never spins; release returns orbit smoothly.
- [ ] Tab away 10 s and return: no position/energy explosion.
- [ ] HUD sliders at extremes: stable, invariant holds, badge reflects the true regime.
- [ ] Console clean: zero errors, zero warnings (including texture/material warnings).
- [ ] No DOM created/removed inside `requestAnimationFrame`; labels pooled.
- [ ] Background is `#F8F7F4` studio, shadows soft, no emissive neon, no starfields.
- [ ] Device-pixel ratio capped at 2; total per-frame allocations ≈ 0 (reused `_v`, `_bobWorld`).
- [ ] Numeric text is `tabular-nums` and never reflows (fixed-width telemetry panel).
