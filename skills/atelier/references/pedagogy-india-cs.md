# Pedagogy for India & CS — NCERT · JEE · NEET · ML/RL · Core Engineering

Read this file when the learner persona matches any curriculum below (detected from the prompt
or the level pill). It extends `cognitive-load.md` with exam-specific conventions, traps, and
high-yield mechanisms. Everything here is additive — the Five Invariants, Tactile Kit, and
clutter caps still rule.

## Persona Table

| Persona | Notation & depth | Non-negotiables | Classic traps to flag |
|---|---|---|---|
| **NCERT Class 9–12** | Textbook symbols exactly as printed; full step-by-step derivations; SI units always | Sign conventions **as NCERT defines them per subject** (see below); diagrams labeled like the textbook | Cross-subject sign flips (Chemistry vs Physics work); "g = 9.8 always" (use 10 for MCQ speed, 9.8 for derivations) |
| **JEE Main** | Multi-concept coupling; approximations allowed with justification | Limiting-case checks (θ→0, m₁≫m₂); quick MCQ pacing aids | Forgetting pseudo-force frames; mixing up g and g·sinθ |
| **JEE Advanced** | Rigor: instantaneous axis, symmetry shortcuts, constraint relations | Multi-object systems; second-order regime analysis | Sign errors in constraint equations; ignoring rolling condition |
| **NEET** | High-yield mechanism emphasis; NCERT exception flags | Visual memory hooks; physiology numbers (HR 72, BP 120/80) | Bio-Chem boundary values (pH of blood 7.35–7.45); enzyme vs equilibrium framing |
| **CS — ML** | Matrix shapes always annotated; chain rule explicit | Real numeric training in JS (never fake curves); loss actually decreasing | Vanishing gradients hidden behind "the model isn't learning"; lr too high = divergence |
| **CS — RL** | MDP tuple (S, A, P, R, γ); Bellman as fixed-point iteration | Value iteration convergence Δ<ε; ε-greedy decay visible | γ=1 with cliffs → diverging V; terminal-state handling |
| **Core Engineering** | SI units + realistic magnitudes; safety factors | SFD/BMD sign conventions (shear jump at point loads); phasor phase angles | Max moment ≠ max shear; zero-shear location is where BMD peaks |

## NCERT Sign-Convention Alerts (sticky)

- **Thermodynamics:** NCERT **Chemistry** uses work done ON the system: ΔU = Q + W.
  NCERT **Physics** uses work done BY the gas: ΔU = Q − W_on... i.e. W_by = ∫P dV. Flag the
  subject explicitly in the Study Vault trap tab.
- **Optics:** Cartesian convention — distances measured from pole/optic center; positive in the
  direction of incident light for mirrors, opposite for lenses. `1/v − 1/u = 1/f` (lenses) vs
  `1/v + 1/u = 1/f` (mirrors).
- **Electrochemistry:** E°cell = E°cathode − E°anode (reduction potentials only, never oxidize
  the wrong half). Anode = oxidation = left electrode in standard cell notation.
- **Rotation:** v = ωr only with radians; rolling without slipping ⇒ a = αR and f_static ≤ μN.

## Turn-by-Turn Stepper Protocol

Numerical problems, derivations, and multi-stage mechanisms split into **3–5 Turns**:

```
Turn 1 — Setup & FBD / problem frame      (spotlight: the object, axes, given quantities)
Turn 2 — Decompose / derive intermediate  (spotlight: components, subsystem, active vectors)
Turn 3 — Apply the core law               (spotlight: conservation quantities, the key relation)
Turn 4 — Solve & edge case                (spotlight: final answer + limiting-case probe)
```

- HUD pill: `◀ Turn i/N ▶` — compact transport in the HUD bar, keyboard `←`/`→` supported.
- `state.currentTurn` drives **three synchronized things**: canvas spotlight (active vectors
  full opacity 1.0, inactive context dimmed to 0.35), equation highlighting (the variable group
  active in this turn gets `color: var(--accent-result)`), and the layman + math caption text.
- Chat explanation turns map 1:1 to canvas turns — the student steps through what the mentor
  narrates, frame for frame.
- Turn 4 always includes an **edge-case probe** (θ→0, γ→1, c→∞...) that animates the limit.

## Study Vault Drawer

A `[Study Vault ✦]` tab pinned at the viewport edge (usually right, vertically centered);
clicking opens a ≤ 360px drawer over the canvas edge — canvas stays ≥ 82% open when closed.
Three tabs inside:

1. **Mnemonic & Exam Trap** — one sticky memory hook (Hinglish/English allowed) + one classic
   exam trap with a **"Load Trap on Canvas"** button that snaps the simulation to that exact
   boundary condition (sets sliders, positions, turns — deterministic snapshot).
2. **Symbol-to-Visual Decoder** — every symbol of the governing equation mapped to its live
   canvas element with color swatches matching the canvas colors exactly.
3. **3-Question Active Recall** — three "Predict-then-Verify" checks: picking an option runs a
   targeted animation that visually proves why it is right or wrong (never a blocking modal;
   never "Correct! 🎉" alone — always show the mechanism).

## High-Yield Mechanisms (NEET / Bio-Chem)

- **Cardiac cycle:** Wiggers stages (atrial systole 0.1 s, ventricular systole 0.3 s, diastole
  0.4 s at 72 bpm); S1 = AV valves close (start of systole), S2 = semilunar close; ECG
  P→QRS→T maps to atrial depolarization → ventricular depolarization → repolarization.
- **Galvanic cell:** Zn|Zn²⁺‖Cu²⁺|Cu, E° = 1.10 V; e⁻ flow anode→cathode through wire,
  anions migrate through salt bridge toward anode; Nernst: E = E° − (0.0591/n)·log Q at 298 K.
- **Enzymes:** Michaelis-Menten v = V_max[S]/(K_M+[S]); competitive → K_M↑, V_max same;
  non-competitive → V_max↓, K_M same.

## ML/RL Mechanics (real numbers, never decorative)

- **Backprop lab:** 2-16-16-1 MLP on spiral/XOR; forward pass with real matmuls (Float32Array),
  backward pass with explicit chain-rule gradient values displayed; activation toggles
  (ReLU/tanh/sigmoid) show vanishing gradients honestly; loss curve must decrease or the lab
  says why (lr diverging, dead ReLUs) — never a fake descending curve.
- **Bellman gridworld:** 6×6, V(s) ← max_a Σ P(s'|s,a)[R + γV(s')], γ ∈ [0, 0.99]; value
  heatmap + policy arrows update per sweep; ε-greedy episode trails drawn with tapering alpha;
  cliff tiles demonstrate why γ→1 without terminal handling diverges.

## Exam-Style Presets (replace generic What-If where persona applies)

Presets become **exam-named regimes**, e.g. for projectile: *"JEE 2019 variant"* (45°−β/2
optimum), *"NEET boundary"* (range on incline = 0), *"NCERT base"* (β = 0). Same machinery —
3 pills, distinct regimes — but named for the curriculum so the learner recognizes the exam
flavor instantly.
