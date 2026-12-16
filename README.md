<p align="center">
  <img src="_brand/atelier-hero.svg" alt="atelier — studio-grade explorable STEM labs" width="100%">
</p>

<p align="center">
  <a href="https://skills.sh"><img alt="skills.sh" src="https://img.shields.io/badge/install-npx_skills_add-141414?style=flat-square"></a>
  <a href="LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-0F8A7B?style=flat-square"></a>
  <img alt="zero-build" src="https://img.shields.io/badge/zero--build-single--file-E6311D?style=flat-square">
  <img alt="12 gold labs" src="https://img.shields.io/badge/gold_labs-12-7C3AED?style=flat-square">
  <a href="https://github.com/namandhakad712/atelier/actions/workflows/audit.yml"><img alt="Lab Audit" src="https://img.shields.io/github/actions/workflow/status/namandhakad712/atelier/audit.yml?branch=main&amp;style=flat-square"></a>
  <a href="https://namandhakad712.github.io/atelier/"><img alt="live showcase" src="https://img.shields.io/badge/live-showcase-FFB454?style=flat-square"></a>
</p>

<p align="center">
  <b>v2.0.3 — Bespoke Controls &amp; 3D-First.</b><br>
  Studio-grade <a href="https://explorables.io">explorable</a> STEM labs with real solvers, hand-built control
  surfaces and zero forced exam chrome — by <i>any</i> AI agent, in <i>any</i> harness, as one zero-build HTML file.
</p>

<p align="center">
  <a href="#install"><b>Install</b></a> ·
  <a href="#-what-changed-in-v203"><b>What's new</b></a> ·
  <a href="#-watch-the-handles-move"><b>12 demos</b></a> ·
  <a href="https://namandhakad712.github.io/atelier/"><b>Live showcase ↗</b></a> ·
  <a href="#-12-gold-labs"><b>Lab table</b></a> ·
  <a href="#-the-audit-rig"><b>Audit</b></a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

---

## ⚡ Install

```bash
npx skills add namandhakad712/atelier
```

Also installable as a Claude Code plugin: [`/plugin marketplace add namandhakad712/atelier`](.claude-plugin/marketplace.json).
Works with **Claude Code · Cursor · Gemini CLI · Codex · Windsurf · Cline · Antigravity ·
OpenCode · Roo · Trae · Copilot · Zed**. Manual install: copy `skills/` into your harness's
skills folder.

Four sub-skills ship together:

| Sub-skill | What it does |
|---|---|
| **atelier** | Build a lab from an idea: bespoke control surface, real solver, live derivation, export card. |
| **atelier-critique** | Before │ After │ Why audit that fixes slop visually and physically. |
| **atelier-cad** | Optional CAD bridge (Sculta CLI/MCP) for watertight `.glb` + dimensioned `.svg`. |
| **atelier-study** | Opt-in retrofit for exam prep: turn-by-turn stepper + Study Vault drawer. |

| You say | You get |
|---|---|
| *"visualize simple harmonic motion"* | phase-space oscillator with dial-like controls, damping regimes, audio + export card |
| *"teach me VSEPR geometry"* | 3D drag-a-lobe workbench, constrained repulsion solver, IBL studio |
| *"explain Gauss's law interactively, in Hindi"* | split reactive essay, draggable survey sphere, live flux |
| *"atelier: critique my-lab.html"* | Before │ After │ Why table + P0/P1 patches |

## 🆕 What changed in v2.0.3

- **Bespoke control surfaces replace the dock.** No repeated top bar / bottom slider dock / vault
  chrome. Controls are born from the concept: inline scrubbers in prose, on-canvas vector gizmos,
  rotary N dials, weight cells, tile painters, raycast handles in 3D.
- **Context-triggered pedagogy.** Exam framing, mnemonics, level pills and step scaffolds appear
  **only** when the prompt asks for exam prep or a problem solution. Exploration prompts get pure
  tactile intuition — no NCERT/JEE/NEET tags unless requested.
- **The existing 10 labs open on the apparatus.** Their legacy turn bar and Study Vault tab are
  now opt-in behind a native `Study ✦` toggle, default labels are concept-driven rather than
  exam-branded, and the densest HUD collisions were repaired. All 12 recordings were refreshed.
- **3D-first studio upgrade.** Tier 2 now demands `RoomEnvironment` + `PMREMGenerator` IBL,
  ACES filmic tone mapping, `MeshPhysicalMaterial` clearcoat/transmission, `UnrealBloomPass`,
  camera waypoints and strict raycast drag-mutex. New **Tier 3** reference adds a complete
  React Three Fiber + Drei architecture (`<Canvas>`, `<Environment preset="studio">`,
  `<ContactShadows>`, `<MeshTransmissionMaterial>`, `<Float>`, `<Trail>`, `<Html>`).
- **Two new 3D labs → 12 total.** `lorentz-cyclotron-3d` (RK4 in E×B, glowing bloom helix, 3D
  velocity handle, velocity-selector discovery) and `fourier-epicycles-3d` (real DFT of a
  drawn loop, 32 rotating 3D phasors, rotary N knob, spectrum, Web Audio).
- **12-lab capture pipeline.** `scripts/record-demos.mjs` records every lab at 1280×800,
  writes `docs/thumbs/<slug>.png` + 720×450 15 fps two-pass GIFs in `docs/demos/`, and exits
  non-zero if any of the 24 outputs is missing or empty.
- **Awwwards-grade showcase.** `docs/index.html` rebuilt: live Three.js wave-interference
  hero, GSAP `ScrollTrigger` pinned chapters, draggable before/after curtain, persona-driven
  live iframe lab switcher, 12-lab exhibition with poster→GIF hover and fullscreen modal.

## 🎬 Watch the handles move

Every GIF below is a **real Playwright interaction** — pointer drags on the actual handles,
preset clicks, then FFmpeg two-pass palette encoding:

<p align="center">
  <a href="examples/coulomb-field-lab.html"><img alt="Coulomb field lab" src="docs/demos/coulomb-field-lab.gif" width="32%"></a>
  <a href="examples/damped-oscillator-phase.html"><img alt="Damped oscillator" src="docs/demos/damped-oscillator-phase.gif" width="32%"></a>
  <a href="examples/projectile-incline-jee.html"><img alt="Projectile incline" src="docs/demos/projectile-incline-jee.gif" width="32%"></a>
</p>
<p align="center">
  <a href="examples/snells-prism-tir-ncert.html"><img alt="Snells prism TIR" src="docs/demos/snells-prism-tir-ncert.gif" width="32%"></a>
  <a href="examples/nernst-electrochemistry.html"><img alt="Nernst electrochemistry" src="docs/demos/nernst-electrochemistry.gif" width="32%"></a>
  <a href="examples/cardiac-cycle-ecg.html"><img alt="Cardiac cycle ECG" src="docs/demos/cardiac-cycle-ecg.gif" width="32%"></a>
</p>
<p align="center">
  <a href="examples/neural-backprop-lab.html"><img alt="Neural backpropagation" src="docs/demos/neural-backprop-lab.gif" width="32%"></a>
  <a href="examples/rl-gridworld-bellman.html"><img alt="RL gridworld Bellman" src="docs/demos/rl-gridworld-bellman.gif" width="32%"></a>
  <a href="examples/beam-bending-sfd-bmd.html"><img alt="Beam SFD BMD" src="docs/demos/beam-bending-sfd-bmd.gif" width="32%"></a>
</p>
<p align="center">
  <a href="examples/vsepr-orbital-3d.html"><img alt="VSEPR 3D" src="docs/demos/vsepr-orbital-3d.gif" width="32%"></a>
  <a href="examples/lorentz-cyclotron-3d.html"><img alt="Lorentz cyclotron 3D" src="docs/demos/lorentz-cyclotron-3d.gif" width="32%"></a>
  <a href="examples/fourier-epicycles-3d.html"><img alt="Fourier epicycles 3D" src="docs/demos/fourier-epicycles-3d.gif" width="32%"></a>
</p>
<p align="center">
  <b><a href="https://namandhakad712.github.io/atelier/">▶ Open the live showcase</a></b> — live Three.js hero, pinned chapters, 12-lab exhibition.
</p>

## 🧪 12 gold labs

| # | Lab | Depth · curriculum | Aesthetic · topology | Signature craft |
|---|---|---|---|---|
| 1 | [coulomb-field-lab](examples/coulomb-field-lab.html) | NCERT 12 / JEE | Swiss Editorial · split essay | inline scrubbers, draggable Gauss sphere, ∮E·dA |
| 2 | [damped-oscillator-phase](examples/damped-oscillator-phase.html) | JEE / Engineering | Oscilloscope bench · bento | phase-space attractor, ζ regimes, Web Audio |
| 3 | [projectile-incline-jee](examples/projectile-incline-jee.html) | JEE problem-solving | Drafting Blueprint · stage | rotated axes, α* = 45° − β/2 discovery |
| 4 | [snells-prism-tir-ncert](examples/snells-prism-tir-ncert.html) | NCERT 12 / JEE | Darkroom Optical Bench | spectral beams, θc TIR regime, prism fan |
| 5 | [nernst-electrochemistry](examples/nernst-electrochemistry.html) | NEET / JEE Chem | Archival Scientific Plate | animated e⁻, salt-bridge ions, live Nernst |
| 6 | [cardiac-cycle-ecg](examples/cardiac-cycle-ecg.html) | NEET Biology | Physiological Monitor | 4-valve mechanics, Wiggers, Lead-II ECG, lub-dub |
| 7 | [neural-backprop-lab](examples/neural-backprop-lab.html) | CS · ML | Obsidian Telemetry | real Float32 MLP, ∂L/∂w pulses, decision heatmap |
| 8 | [rl-gridworld-bellman](examples/rl-gridworld-bellman.html) | CS · RL | Swiss Editorial · grid | tile painter, Bellman sweeps, ε-greedy trails |
| 9 | [beam-bending-sfd-bmd](examples/beam-bending-sfd-bmd.html) | Core Engineering | Tactile Bauhaus · stack | statics, SFD/BMD sync, zero-shear M_max flag |
| 10 | [vsepr-orbital-3d](examples/vsepr-orbital-3d.html) | Chemistry | 3D IBL studio · radial | drag-a-lobe repulsion, dipole, bond angles |
| 11 | [lorentz-cyclotron-3d](examples/lorentz-cyclotron-3d.html) | Physics · 3D | Obsidian Bloom studio | RK4 E×B, helix trail, 3D v₀ handle, velocity selector |
| 12 | [fourier-epicycles-3d](examples/fourier-epicycles-3d.html) | Math · Signals · 3D | Three.js + Canvas Hybrid | DFT of drawn loop, 32 phasors, rotary N dial, audio |

Each lab is a single self-contained HTML file: one `state` object, a deterministic solver
(`dt = Math.min(rawDt, 0.05)`), 4-pass Canvas 2D shading or studio-lit Three.js PBR rendering,
a live `tabular-nums` invariant, a prediction challenge that auto-resolves from the physics,
and a one-click **Export Lab Card** PNG.

**Tier 1** — zero external JS, Canvas 2D + inline SVG.
**Tier 2** — pinned Three.js ESM importmap: RoomEnvironment + PMREM IBL, ACES filmic,
MeshPhysicalMaterial, optional UnrealBloomPass, raycast drag-mutex.
**Tier 3** — repo-native React Three Fiber + Drei: `<Canvas shadows dpr={[1,2]}>`, `<Environment>`,
`<ContactShadows>`, `<MeshTransmissionMaterial>`, `<Float>`, `<Trail>`, `<Html>`, clamped
`useFrame` delta.

## 🏗️ Skills architecture

```
skills/
├── atelier/SKILL.md                 ← 232 lines (cap 235): build protocol + audit gates
│   ├── references/
│   │   ├── art-direction-systems.md ← 8 aesthetic movements + Tactile Instrument Kit + layout topologies
│   │   ├── tier1-canvas2d.md        ← 4-pass renderer, export card helper
│   │   ├── tier2-threejs.md         ← RoomEnvironment/PMREM/ACES/Bloom studio checklist
│   │   ├── tier3-r3f.md             ← NEW: R3F + Drei component architecture
│   │   ├── pedagogy-india-cs.md     ← personas + optional stepper/Study Vault specs
│   │   ├── cognitive-load.md        ← ≤ 4 HUD inputs, ≥ 82% stage, ≤ 250 words
│   │   ├── domain-grammars.md       ← per-domain visual grammars
│   │   ├── gallery-hub.md           ← multi-lab index pattern
│   │   └── cad-sculta-bridge.md     ← external CAD bridge
│   └── scripts/audit-lab.mjs        ← static + sandbox-runtime + headless Playwright audit
├── atelier-critique/SKILL.md        ← Before │ After │ Why auditor
├── atelier-cad/SKILL.md             ← Sculta CLI/MCP bridge
└── atelier-study/SKILL.md           ← opt-in stepper + Study Vault retrofit
```

**Core v2.0.3 rules in `SKILL.md`:** no copy-pasted top bar / bottom dock / drawer across labs;
controls invented from the domain; exam framing only when context asks for it; 3-layer
concept-to-solution (`apparatus → symbolic spine → edge-case explorer`) on one screen;
≥ 80% interactive stage; real solver → truthful invariant.

## 🎞️ Demos pipeline

```bash
node scripts/record-demos.mjs          # all 12 labs
node scripts/record-demos.mjs --only=fourier-epicycles-3d
```

- Playwright at **1280×800**, `deviceScaleFactor: 1`, real pointer drags + preset clicks.
- Poster → `docs/thumbs/<slug>.png` (1280×800).
- GIF → `docs/demos/<slug>.gif` (720×450, 15 fps, FFmpeg 2-pass `palettegen` + `paletteuse`).
- Exits non-zero if any of the **12 thumbs or 12 GIFs** is missing or 0 bytes.

## 🛰️ Showcase

[docs/index.html](docs/index.html) is a standalone editorial build with:

- **Live Three.js hero** — a studio-lit wave-interference field reacting to cursor velocity
  and scroll depth, over kinetic display typography and a copy-to-clipboard install command.
- **GSAP ScrollTrigger pinned chapters** — (1) a draggable before/after curtain comparing
  generic slop vs. an atelier lab; (2) Intuition → Apparatus → Derivation; (3) adaptive
  depth with persona pills and a live embedded lab iframe.
- **12-lab exhibition** — real poster thumbnails that swap to their GIF recording on hover,
  stack/aesthetic tags, category filters, and a fullscreen modal lab with standalone link.
- GitHub Pages staging rewrites `../examples/` → `examples/` on the promoted page and verifies
  all 12 examples, 12 thumbs and 12 GIFs exist before upload.

## 🔬 The audit rig

```bash
node skills/atelier/scripts/audit-lab.mjs examples/*.html docs/index.html visual-labs/index.html
```

The audit checks HTML integrity, JS syntax (classic + ESM via data-URL import), importmap JSON,
`tabular-nums`, DPR ≤ 2, `dt` clamp, pointerdown/drag capture, grab cursors, no remote media,
rAF loop, HUD slider cap, ≤ 250 visible words, prediction challenge, ghost/trail layer,
tactile slider styling, tier depth signals (gradients/pattern for 2D; PMREM/Physical/ACES for 3D),
additive glow, Export card wiring, sandbox runtime smoke (5 executed frames), then a headless
Playwright render — zero console errors, non-blank canvas, no NaN telemetry. CI also enforces
`SKILL.md ≤ 235 lines` and the reference-file manifest.

## License

MIT — see [LICENSE](LICENSE). Contributions welcome: [CONTRIBUTING.md](CONTRIBUTING.md).
