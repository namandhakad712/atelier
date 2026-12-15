# atelier

> Studio-grade, direct-manipulation **explorable labs** — for any AI agent, in any harness.

Turn *"visualize simple harmonic motion"*, *"teach me eigenvectors"*, or *"explain refraction
interactively"* into a single-file, zero-build HTML lab with draggable handles, a truthful
numerical solver, live invariant telemetry, and a **bespoke visual identity per concept** — in
the spirit of Bret Victor (*Explorable Explanations*), Bartosz Ciechanowski (tactile, physically
lit apparatus), Grant Sanderson (geometric intuition first), and Tufte/Müller-Brockmann
(data-ink discipline).

```bash
npx skills add namandhakad712/atelier
```

## The core idea: hard invariants, free aesthetics

LLM-generated visualizations fail in two opposite ways. **Rigid templates** produce visual
fatigue — every lab looks the same. **Unconstrained prompts** produce distributional collapse —
default `Inter`, centered gray boxes, neon-on-black slop. `atelier` resolves the tension the way
top `skills.sh` repos do:

| 🔒 **Hard invariants** (never vary) | 🎨 **Committed art direction** (varies per concept) |
|---|---|
| Truthful ODE solver: `state → stepPhysics(dt) → render` — no fake `Math.sin(t)` | **Aesthetic movement** chosen for the concept's soul: Swiss Editorial, Darkroom Optical Bench, Archival Botanical Plate, Drafting Blueprint, Tactile Bauhaus, Instrument Console, Cartographic Atlas, Obsidian Telemetry — or a bespoke synthesis |
| Direct manipulation: 1–2 draggable scene handles (`setPointerCapture` / 3D orbit-drag mutex) | **Layout topology**: full-viewport apparatus + glass dock · Bret Victor split reactive essay · asymmetric telemetry bento · radial stage-center workbench |
| Clamped deltas `dt ≤ 0.05 s`, DPR ≤ 2, 60 fps on integrated graphics, zero per-frame DOM allocation | **Typography**: expressive display face + tabular monospace (never bare `Inter`/`Arial`), `tabular-nums` on every live readout |
| Live conservation invariant (E = K+U, ΣF = 0, KCL, ∮E·dA, det A, step counts) + 3 "What-If" presets + regime-discovery badges | **Color psychology**: one surface family, semantic accents, sequential data ramps — color means something or it doesn't appear |
| **Cognitive load caps** (Sweller/Mayer): ≤ 4 sliders, ≥ 82% open canvas, ≤ 250 words of in-lab prose, labels pinned to geometry, opacity layering `1.0 / 0.3 / 0.12` | **5-step silent reasoning protocol** before any code: audience calibration → core misconception → causal mechanism → clutter pass → aesthetic commitment |
| **Prediction-first challenge** (Generation Effect): one testable causal prompt that auto-resolves when the learner's drag reaches the computed target state | **Chat Companion Protocol**: the delivery reply is a ≤ 180-word lab guide in the **user's own language and register** — core intuition, 3 things to drag, one color-mapped equation, and **1 Socratic predict-before-you-drag question** that turns the next exchange into a dialogue loop |
| **Ghost trails / strobe snapshots** at fixed wall-time intervals so spacing *is* velocity and crowding *is* acceleration | Persistent-context parent anchors when zooming into abstract detail |

## Five modes

| Mode | Say | Effect |
|---|---|---|
| **build** *(default)* | "visualize/teach/build X" | New lab in `visual-labs/<subject>/<topic>.html` + gallery + audit |
| **critique** | "critique this lab" | 15-point Physics & Craft Rubric; patches every P0/P1 flaw |
| **deepen** | "add a phase plot / sonify" | Synchronized mini-plot, second handle, Web Audio, regime badges |
| **distill** | "simplify/declutter" | ≤4 sliders, ≥80% canvas, sharpened hierarchy |
| **cad** | "visualize this mechanical part" | Sculta CLI/MCP (if installed) → watertight `.glb` + dimensioned `.svg`; procedural fallback otherwise |

## Gold examples (three movements, three topologies, three runtimes)

Each shipped example is a **working lab** that passed `audit-lab.mjs`:

| Example | Movement · Topology | Stack |
|---|---|---|
| [`examples/coulomb-field-lab.html`](examples/coulomb-field-lab.html) | Swiss International Editorial · Bret Victor split reactive essay (draggable inline numbers in prose) | Tier 1 Canvas 2D + KaTeX · integrated field lines, marching-squares equipotentials, **draggable Gauss survey sphere** with live Φ = Q/ε₀ audit |
| [`examples/damped-oscillator-phase.html`](examples/damped-oscillator-phase.html) | Technical Drafting Blueprint · asymmetric telemetry bento | Tier 1 Canvas 2D + Web Audio · time-domain + phase-space panels, drafting title block as live invariant, damper knob as second handle |
| [`examples/vsepr-orbital-3d.html`](examples/vsepr-orbital-3d.html) | Tactile Bauhaus · radial stage-center workbench | Tier 2 Three.js pinned ESM · sphere-constrained repulsion solver, drag-a-lobe orbit mutex, dipole arrow, computed geometry classifier |

```powershell
# verify any lab yourself (static invariants + runtime smoke + headless render)
node skills/atelier/scripts/audit-lab.mjs examples/coulomb-field-lab.html
```

## The audit script

`skills/atelier/scripts/audit-lab.mjs` is zero-dependency (pure Node built-ins):

- **Static:** HTML structure, `<script>`/`<style>` balance, JS syntax (vm + ESM data-URL parse),
  importmap JSON validity, `tabular-nums`, DPR cap, `dt` clamp, pointer/drag listeners, grab
  cursors, NaN traps, offline rule (no remote media), rAF presence.
- **Runtime smoke:** executes the inline scripts in a stubbed DOM sandbox and drives the frame
  loop 5× — catches "frame loop throws every frame" bugs (a real bug this caught in development).
- **Clutter & pedagogy guards:** slider-count cap, 250-word prose cap, prediction-challenge
  requirement, ghost-trail presence, opacity-layer signal.
- **Headless (opportunistic):** Playwright if resolvable — console/page errors, canvas pixel
  non-blank check, NaN scan, screenshot. Else system Chrome/Edge — render + screenshot. Else
  **skips silently, exit 0**. Never installs anything.

## Install

```bash
npx skills add namandhakad712/atelier
```

Works with: **Claude Code · Gemini CLI · Cursor · Codex · Windsurf · Cline · Antigravity ·
OpenCode · Roo · Trae · Copilot · Zed** — anywhere `SKILL.md`-style skills are read.

Manual install: copy `skills/atelier/` into your harness's skills folder. No `npx`, no MCP
server, no build tools — the skill is markdown + one Node audit script.

## Repo layout

```text
atelier/                              # GitHub repo root (skills.sh auto-discoverable)
├── README.md
├── LICENSE                           # MIT
├── examples/                         # 3 gold labs, 3 different aesthetic movements
│   ├── coulomb-field-lab.html
│   ├── damped-oscillator-phase.html
│   └── vsepr-orbital-3d.html
├── docs/                             # rendered previews
└── skills/
    └── atelier/
        ├── SKILL.md                  # ~150 lines: 5 modes, tier router, art-direction rule, invariants, rubric
        ├── scripts/
        │   └── audit-lab.mjs         # zero-dep static + runtime + headless verifier
        └── references/
            ├── art-direction-systems.md   # 8 movements, 4 topologies, type & color law
            ├── tier1-canvas2d.md          # 2D skeleton (works, audited)
            ├── tier2-threejs.md           # 3D skeleton (works, audited)
            ├── cad-sculta-bridge.md       # optional Tier 2B, GPL-safe CLI/MCP protocol
            ├── domain-grammars.md         # per-subject scene/handle/invariant tables
            └── gallery-hub.md             # self-updating visual-labs/index.html
```

## Design invariants (enforced on every lab)

- ≥ 80% open canvas · HUD ≤ 4 sliders · docked coupled inset with live tracking dot
- 1–2 draggable scene handles · 3 preset pills · Play/Pause/Reset · regime badges on
  *computed* thresholds (ζ = 1, θ > θ_c, ω = ω₀, det = 0)
- Prediction-first challenge pill (auto-resolving) · ghost strobes at fixed intervals ·
  labels pinned to geometry (spatial contiguity) · ≤ 250 words of in-lab prose
- UI language mirrors the user (labels, challenges, badges); JS/CSS identifiers stay ASCII
- Invariant readout drifts → **fix the solver, never hide the readout**
- Works offline from `file://` once cached; only pinned CDN deps, same version core + addons
- Verification: `audit-lab.mjs` mandatory; screenshots only if a browser already exists

## Sample outputs from the bundled 2D/3D labs

<p align="center">
  <img src="docs/preview-tier1.png" width="420" alt="Tier 1 — Mass–Spring–Damper (default studio)">
  <img src="docs/preview-tier2.png" width="420" alt="Tier 2 — Damped Pendulum (Three.js studio)">
</p>
<p align="center">
  <img src="docs/preview-gallery.png" width="620" alt="Self-updating visual-labs/index.html gallery">
</p>

## License

[MIT](LICENSE) — note the CAD bridge invokes Sculta (GPL-3.0) **externally as a CLI/MCP** and
never vendors its source; see `references/cad-sculta-bridge.md`.
