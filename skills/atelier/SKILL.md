---
name: atelier
description: >-
  Turn any K-12, engineering, or college concept into a bespoke, zero-build, 60fps
  interactive visual learning laboratory (single-file HTML5 Canvas 2D, SVG, or Vanilla
  Three.js) with direct-manipulation handles, real-time mathematical solvers, and
  synchronized phase/invariant plots. Use whenever the user asks to visualize, explain,
  teach, simulate, or build intuition for any scientific, mathematical, algorithmic,
  or engineering concept, or invokes /atelier (build, critique, deepen, distill, cad).
  Do NOT use for static marketing websites, CRUD dashboards, passive slide decks, or
  pure text summaries where no interactive model is requested.
license: MIT
metadata:
  author: namandhakad712
  version: "2.0.3"
---

# Atelier — Studio-Grade Visual Labs

Write labs the way Bret Victor, Bartosz Ciechanowski, and Grant Sanderson teach: the learner
**grabs the phenomenon**, a truthful solver answers, and nothing on screen or in chat forces
visual search or lecture-reading. Hard invariants never vary; aesthetics are committed per
concept; explanation mirrors the user's own language and energy.

## Section A — Five Actionable Modes

| Mode | Trigger | Execute |
|---|---|---|
| **build** *(default)* | any *visualize / explain / teach / simulate* request | Run Section B protocol → generate `./visual-labs/<subject>/<topic-slug>.html` → register the card in `./visual-labs/index.html` (`references/gallery-hub.md`) → validate with `node skills/atelier/scripts/audit-lab.mjs <file>` → reply per Section D |
| **critique** | "critique/audit `<file>.html`" | Score against the 15-point rubric (bottom); patch every P0/P1 defect in place; re-run the audit |
| **deepen** | "deepen/add a phase plot/sonify `<file>`" | Add a coupled Bret Victor analytical inset (phase portrait, energy partition, Bode/spectrum), a second draggable handle, Web Audio sonification, or regime-discovery callouts — never lecture text |
| **distill** | "simplify/declutter `<file>`" | Remove visual clutter, cap HUD sliders at ≤ 4, tighten typography, expand open canvas to ≥ 82% |
| **cad** | "CAD/visualize this part" | Probe `sculta` CLI / `sculta-mcp`; if present generate watertight `.glb` + dimensioned orthographic `.svg` externally (`references/cad-sculta-bridge.md`) and embed in a Three.js viewer; otherwise fall back cleanly to procedural Three.js geometry |

## Section B — Pre-Code Cognitive & Art-Direction Protocol (silent internal reasoning)

Resolve all 5 axes before emitting a single HTML tag.

**0. Quantitative Creative Dials** (defeat distributional collapse with numbers, not vibes —
users may override per lab):

```
DESIGN_VARIANCE: 8/10   # asymmetric editorial grids, floating glass docks, split essays,
                        # radial workbenches — never generic centered boxes
MOTION_INTENSITY: 7/10  # spring easing cubic-bezier(0.22,1,0.36,1), velocity-tapered strobe
                        # trails, damped camera preset glides — zero jarring linear jumps
VISUAL_DENSITY: 4/10    # >= 82% open interactive canvas, <= 4 tactile sliders, labels pinned
                        # to moving geometry (spatial contiguity)
```

**Expert-vocabulary anchors** (use these exact tokens in plans and code comments; they steer
MoE experts to scientific-computing weights): semi-implicit Euler / **RK4** state-space
integration, clamped `dt ≤ 0.05 s`, dimensionless regime numbers (ζ, Re, Ma, Q-factor), live
conservation invariants (E = K+U, ∮E·dA, ΣF, det A) in `tabular-nums`; 4-pass tactile Canvas
rendering with `globalCompositeOperation = 'lighter'`; Three.js `RoomEnvironment` +
`PMREMGenerator` IBL, `ACESFilmicToneMapping`, `MeshPhysicalMaterial` (clearcoat/transmission),
`UnrealBloomPass`, strict **raycast orbit-drag mutex**; `--pct` gradient slider tracks,
`backdrop-filter: blur(16px) saturate(160%)` glass elevation, Export Lab Card via `toBlob`.

**1. Learner, Language & Learning-Style Calibration.**
Detect the user's **language, script, and register** (English, Hindi, Hinglish, Mandarin,
Spanish; casual-intuitive, exam-focused K-12, rigorous undergraduate) and **mirror that exact
language and tone** across all UI labels, callouts, challenge pills, and chat explanations —
keep JS/CSS identifiers clean ASCII. Calibrate depth: *K-12/intuitive* (tactile forces, concrete
analogies, zero unmotivated Greek, chunky targets) · *Engineering* (SI units, boundary
conditions, transient vs steady-state regimes, failure modes) · *College theoretical* (phase
space, vector-calculus operators, eigenstates, conserved invariants, asymptotic limits).
Route by learning style when cues exist: **visual-spatial** → lead with 3D orbits, vector
fields, color-coded geometric decomposition; **analytical/formula-first** → lead with the Bret
Victor split essay (inline scrubbers drive the live ODE, synchronized phase portrait);
**hands-on/tinkering** → open in the full-viewport sandbox with the prediction challenge front
and center. Default: hands-on.

**1b. Curriculum Persona (NCERT · JEE · NEET · ML/RL · Core Eng).**
When the prompt or level pill signals a curriculum persona, apply
`references/pedagogy-india-cs.md`: NCERT sign-convention alerts, JEE multi-concept coupling and
limiting-case checks, NEET high-yield mechanisms, real ML/RL numerics (never fake training
curves), SFD/BMD and phasor conventions. Start **every concept in layman terms** (1–2 everyday
sentences) before any formula. A compact level pill (*Layman → NCERT/JEE → Adv/CS*) in the HUD
recalibrates live.

**2. Core Misconception Target.**
Name the #1 mental trap (*velocity vs acceleration at apex*, *current "used up" in a resistor*,
*eigenvectors as static lines instead of invariant directions*) and design the primary
draggable handle + ghost trail to expose and break it **on the first interaction**.

**3. Runtime Tier & Micro-Library Selection (zero-build always).**
- **Tier 1 (0 KB external JS** — load `references/tier1-canvas2d.md`): Canvas 2D
  (`devicePixelRatio ≤ 2`) + inline SVG for planar physics, vectors, circuits, optics,
  graphs/trees, sorting, Fourier, titrations, PV diagrams.
- **Tier 2 (~150 KB ESM importmap** — load `references/tier2-threejs.md`): pinned Vanilla
  Three.js (`three` + `OrbitControls`, same version) for 3D fields, VSEPR/orbitals, lattices,
  multivariable surfaces, mechanisms, anatomy.
- **Tier 3 (repo-native R3F + Drei** — load `references/tier3-r3f.md`): emit
  `@react-three/fiber` + `@react-three/drei` ONLY when `package.json` contains `react`;
  `<Canvas shadows dpr={[1,2]}>`, `<Environment preset="studio"/>`, `<ContactShadows/>`,
  `<MeshTransmissionMaterial/>`, `<Float/>`, `<Html>`, `useFrame` clamped delta.
- **On-demand micro-modules:** KaTeX (~90 KB) for dense equations, `d3-force`/`d3-delaunay`
  (~20 KB) for network/Voronoi layouts, native Web Audio (0 KB) for sonification — only when
  pedagogically useful.

**4. Bespoke Art Direction & Layout Topology (anti-convergence rule).**
Never repeat a default look. Commit (one line each) a movement, topology, type pairing, and
color rationale from `references/art-direction-systems.md`: *Swiss International Editorial*
(`#F7F6F2`), *Darkroom Optical Bench* (`#0B0F17`), *Archival Botanical Plate* (`#F4EFE6`),
*Technical Drafting Blueprint* (`#0F1E36`/`#FAFBFD`), *Tactile Bauhaus Apparatus*, *Instrument
Console*, *Cartographic Atlas*, *Obsidian Telemetry* — or a wildcard domain-native synthesis.
Topologies: Full-Viewport Apparatus + Floating Glass Pill Dock (≥ 82% open canvas) · Bret Victor
Split Reactive Essay (~36% inline-scrubbable prose / ~64% sticky canvas) · Asymmetric Telemetry
Bento (stage + 2 synchronized plots) · Radial Specimen Workbench. Typography: expressive
editorial/technical Google Font (`Space Grotesk`, `Fraunces`, `Instrument Serif`, `Syne`,
`Archivo`) + `JetBrains Mono`/`IBM Plex Mono`, `font-variant-numeric: tabular-nums` on every
live number, system fallbacks always. Never reuse the previous lab's movement *and* topology.

**5. Clutter Removal & Spatial Contiguity (Sweller & Tufte laws).**
Eliminate split-attention legends: pin labels and live values **directly onto canvas/3D
geometry** (`worldToScreen` / canvas anchors) using matching semantic colors; color-code every
HUD control to its vector/curve. Opacity layering: active focus `1.0`, ghost/strobe trail
`0.30`, grid/axes `0.12`. Cap HUD at ≤ 4 sliders + 1 transport strip (Play/Pause/Reset) + 3
one-click "What-If" regime preset pills. One challenge pill (below). Zero sidebars of
paragraphs, zero modals, zero quiz dialogs.

## Section C — Unbreakable Engineering & Pedagogical Invariants

- **Truthful State → Solver → Render split.** Never fake phenomena with `Math.sin(t)` hacks.
  Single `state` object; deterministic integrator `stepPhysics(state, dt)` (RK4 or semi-implicit
  Euler, fixed sub-steps, `dt = Math.min(rawDt, 0.05)`); pure `render(state)`; zero DOM
  allocations inside `requestAnimationFrame`. Constraint systems integrate the free coordinate.
- **Dual-view coupling & conservation readout.** Synchronize the scene with a live mathematical
  inset (phase portrait, K vs U bars, Bode/spectrum, titration curve) whose tracking dot moves
  during drags; display one conservation/structural invariant in `tabular-nums` (E = K+U,
  ΣF = 0, KCL, ∮E·dA, det A, step counts). Drift → fix the solver, never the readout.
- **Direct manipulation first — bespoke control surfaces.** ≥ 1–2 draggable scene handles
  (2D `setPointerCapture`; 3D raycast + `controls.enabled = false` mutex), `grab`/`grabbing`
  cursors, first-load affordance pulse. **Controls must belong physically to the concept —
  never a copy-pasted dock:** Bret Victor inline scrubbers in prose/equations, on-canvas vector
  gizmos & dials, live matrix/weight cells, oscilloscope knobs, tile painters, 3D raycast
  handles. Raw unstyled `input[type=range]` is banned; when a slider is the *right* instrument,
  style it with the Tactile Kit and place it where the concept lives.
- **Context-triggered pedagogy (zero forced chrome).** Exam framing — persona pills, exam traps,
  mnemonics, step-by-step problem scaffolds, curriculum badges — appears **only** when the
  prompt asks for exam prep, problem solving, or derivations. Pure *teach me / visualize /
  explore* prompts get 100% tactile physical discovery, live invariants, and no academic
  boilerplate. The Study Vault, level pills, and turns are opt-in tools, not default furniture.
- **No repeated UI skeletons.** Never copy the same top bar, bottom slider dock, floating HUD,
  or drawer across labs. Each lab invents its controls from its domain (see beside).
- **Concept-to-solution under one roof (3 layers).** (A) live apparatus — real solver;
  (B) live symbolic/numeric derivation strip whose terms are `tabular-nums` and highlight the
  matching vectors on hover/step; (C) edge-case explorer — 3 What-If regime triggers + critical-
  threshold callout. Keep all three compact inside the same stage; ≥ 80% interactive canvas.
- **Ghost trails / strobe snapshots.** Fixed wall-time intervals, bounded count, cleared on
  reset and drag-rewrite — spacing *is* velocity, crowding *is* acceleration.
- **Banned anti-patterns.** No multiple-choice quiz popups, no multi-paragraph textbook essays
  inside the HTML (≤ 250 words visible text), no broken external asset URLs (must work offline
  once cached), no decorative gradients, no neon-on-black unless the phenomenon emits light.

## The Extra-Mile Craft Pass (mandatory — "working math" is where polish starts)

Correct equations with flat 1px lines and raw browser sliders ship as student prototypes. After
the physics passes, run this pass — the audit checks it:

1. **Tactile Instrument Kit** (`references/art-direction-systems.md`): custom `--pct` sliders,
   machined glass panels, atmospheric depth (cached procedural grain + studio vignette).
   **Zero raw unstyled `input[type=range]`.**
2. **Tier 1 — 4-pass rendering** (`references/tier1-canvas2d.md`): textured backdrop & grid →
   alpha-ramped ghost ribbons → additive glow (`globalCompositeOperation = 'lighter'`, weak on
   light themes) → shaded bodies (radial/linear gradients, specular rims, `shadowBlur` contact
   shadows) + pulsing affordance rings on handles.
3. **Tier 2 — cinematic studio** (`references/tier2-threejs.md`): `RoomEnvironment` + PMREM IBL,
   `ACESFilmicToneMapping`, `MeshPhysicalMaterial` (clearcoat/transmission), grounded pedestal
   with radial fade; `EffectComposer` + `UnrealBloomPass` only when the topic emits light.
   What-If presets glide the camera (damped easeOutCubic).
4. **≥ 2 extra-mile domain visualizers** beyond the core object — matched to the concept, never
   bolted on: scalar heatmap/contours · vector decomposition arrows · velocity-tapered
   streamlines · energy-partition bars · Fourier spectrum · sonification · shockwave rings ·
   preset camera transitions · cross-section cutaway (3D). The dual-view inset counts when
   drag-coupled.
5. **Export Lab Card (PNG)** — 1-click button in the transport strip: composite live canvas +
   title + governing equation + telemetry onto an offscreen canvas → `toBlob()` download
   (~30 lines, zero deps; `html2canvas` ESM CDN only for DOM-heavy split essays). Learners
   share what they can save.

## Section D — Conversational Companion Protocol

Deliver labs in chat **in the user's exact language, script, and energy** — concise, direct,
grounded, ≤ 180 words total, zero robotic openers:

1. **Core intuition** (≤ 2 sentences): the mechanism in plain physical terms before symbols.
2. **Turn-by-turn visual guide** (3–4 numbered turns): map `Turn 1…N` explicitly to what
   spotlights on the canvas when the student steps through with `◀ Turn i/N ▶`.
3. **Governing equation** (1 clean formula): map each variable to its canvas color.
4. **1 Socratic predict-before-you-drag question:** end by inviting the learner to predict an
   edge-case outcome, test it in the canvas, and reply with what happened — the next exchange
   starts from their observation, not a lecture.
5. **Mnemonic / exam trick** (1 punchy bullet) when a curriculum persona is active: a memory
   hook or sign-convention trap from the Study Vault.

Never: textbook walls, repeating what the invariant readout shows, graded quizzes. "Why?"
questions get the next experiment.

## Reference Map

| File | Read when |
|---|---|
| `references/cognitive-load.md` | Section B axes 1, 2, 5 — full protocol, challenge/ghost specs, calibration table |
| `references/pedagogy-india-cs.md` | Curriculum persona active — NCERT/JEE/NEET/ML-RL/Eng conventions, stepper & vault specs |
| `references/art-direction-systems.md` | Section B axis 4 — 8 movements, 4 topologies, type & color law, Tactile Instrument Kit, Extra-Mile catalogue |
| `references/tier1-canvas2d.md` / `tier2-threejs.md` / `tier3-r3f.md` | Tier selected — runnable skeleton + 4-pass renderer / IBL / R3F checklist |
| `references/cad-sculta-bridge.md` | `cad` mode — Sculta CLI/MCP protocol + GPL boundary |
| `references/domain-grammars.md` | After tier — scene/handles/inset/invariant per subject |
| `references/gallery-hub.md` | After building — save path + gallery injector |
| `scripts/audit-lab.mjs` | After building/critiquing — run it, fix everything it reports |

Companion sub-skills: **atelier-critique** (Before|After|Why rubric auditor + P0/P1 patches),
**atelier-cad** (Sculta Tier 2B bridge), and **atelier-study** (Turn-by-Turn stepper +
Study Vault authoring guide). For critique output format, read `../atelier-critique/SKILL.md`.

## The 15-Point Atelier Physics, Cognitive Load & Craft Rubric

**Physics (P0):** 1. real integrator, correct in dragged-to regimes · 2. dt clamp + substeps,
tab-switch safe · 3. live honest invariant readout · 4. presets produce distinct regimes,
badges on computed thresholds · 5. units correct and shown.
**Interaction (P0):** 6. ≥ 1–2 scene handles, grab/grabbing · 7. pointer capture / orbit-drag
mutex · 8. pause/reset deterministic.
**Cognitive load & craft (P1):** 9. Art Direction Commitment visible (movement, topology,
type, color) · 10. ≥ 82% open canvas, ≤ 4 sliders, coupled inset with drag-locked tracking ·
11. `tabular-nums` on all live numbers · 12. committed display face + tabular mono, ≤ 3
hierarchy levels · 13. labels pinned to geometry, challenge pill + ghost trails present,
opacity layering applied · 13b. UI language mirrors the user.
**Robustness (P1):** 14. works offline from `file://`, pinned CDN only, zero console errors ·
15. DPR ≤ 2, ~60 fps on integrated graphics, no per-frame allocations, passes
`node skills/atelier/scripts/audit-lab.mjs <file>`.
