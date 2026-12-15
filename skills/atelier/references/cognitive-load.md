# Cognitive Load Engineering — The Pedagogy Engine

Read this file **before writing any HTML**, alongside `art-direction-systems.md`. Art direction
decides how the lab *feels*; this file decides how the lab *teaches*. The research ground:
Sweller's Cognitive Load Theory (split-attention, coherence), Mayer's Multimedia Principles
(spatial contiguity, redundancy, signaling), the Generation Effect, and Tufte's data-ink ratio.

## The 5-Step Deep-Reasoning Protocol (run silently, before any code)

1. **Who is this for, and in what language? (Calibration).** Detect the user's **language,
   script, and register** (English, Hindi, Hinglish, Mandarin, Spanish; casual-intuitive,
   exam-focused K-12, rigorous undergraduate) and mirror it everywhere: UI labels, callouts,
   challenge pills, regime badges, and chat explanations use the user's language — JS/CSS
   identifiers stay clean ASCII. Then calibrate depth:
   - *K-12 / intuitive:* concrete metaphors, force/motion/counting intuition, zero unmotivated
     Greek symbols, instant visual cause-and-effect, chunky hit targets.
   - *Engineering / applied:* real units (`m/s`, `V`, `N·m`, `dB`), boundary conditions,
     stability/failure regimes, transient vs steady state, coupled Bode/stress/PV insets.
   - *College / theoretical:* phase space, eigenstates, vector-calculus operators
     (∇·, ∇×), conserved invariants, asymptotic limits, symbolic↔geometric morphing.
2. **What is the single core misconception?** Name the #1 trap (e.g. "velocity is zero at peak
   height", "current gets used up across a resistor", "eigenvectors are just lines"). Design the
   **primary draggable handle and its ghost trail to break that misconception on the first
   drag** — the lab's center of gravity is the misconception, not the equation.
3. **What is the causal mechanism?** The truthful State → Solver → Render spine (see SKILL.md
   invariants). No decorative oscillators; invariant readout proving the law every frame.
4. **What can be removed?** The Clutter-Removal Pass (below) — after drafting the lab, delete
   or pin every element that forces visual search instead of comprehension.
5. **Which bespoke aesthetic fits?** The Art Direction Commitment (`art-direction-systems.md`).

## Clutter-Removal Pass (Sweller × Tufte)

**Spatial contiguity (kills split-attention):**
- Pin values, vector names, and micro-explanations **directly onto the moving geometry** —
  canvas `fillText` anchors or `worldToScreen` DOM pins — never in a remote legend panel.
- Color-code each HUD slider/label to the exact hue of its vector/curve in the canvas. A learner
  should never have to *search* for what a control affects.
- If the essay/split topology is committed, prose lives left and the canvas answers right —
  scrubbers inline, no legend panels anywhere.

**Opacity layering (the depth hierarchy):**
| Layer | Opacity | Content |
|---|---|---|
| Primary active focus | `1.0` | The object being dragged, its force/velocity vectors, live tracking dot |
| Secondary / ghost context | `0.30–0.40` | Ghost trails, strobe snapshots, previous states, dimmed mini-map |
| Structural substrate | `0.10–0.15` | Grid, axes, graticule, equilibrium references |

Never explain in prose what a causal sweep already shows — redundancy is load.

**Hard caps:**
- HUD: **≤ 4 sliders** + 1 transport strip (Play/Pause/Reset) + 3 "What-If" preset pills.
- **≥ 82% of viewport** open canvas. Zero sidebars of paragraphs, zero modals, zero quiz dialogs.
- One governing equation, displayed once, with color-mapped variables matching the canvas.

## Prediction-First Loop (Generation Effect)

Every lab opens with **one non-blocking causal challenge**, as a subtle pill at the top:
- Phrased as a prediction the learner can *test by dragging*:
  *"Challenge: drag q₂ closer until F⃗net flips — where is the zero-field null point?"*
  *"Predict: at what angle does the refracted ray vanish? Drag past it."*
  *"Can you find the damping where the block never crosses zero?"*
- The challenge **auto-resolves**: when the learner's manipulation reaches the target state
  (computed, never a button), the pill morphs into a crisp confirmation (*"Found it — the null
  point where the two fields cancel"*). Resolution logic = the same threshold machinery as
  regime badges; one extra condition.
- One challenge per lab. It must be completable in ≤ 30 seconds of play.

## Ghost Trails & Strobe Snapshots

- Render faint fading prior positions (opacity ~0.25–0.35, fixed-time strobe intervals — every
  Δt = const, so spacing *is* velocity and crowding *is* acceleration) so rates of change are
  perceived, not narrated. Strobe trails teach calculus without calculus.
- Keep trails bounded (e.g. last N = 20–60 samples at fixed intervals); clear on Reset and on
  drag-rewrite so ghosts never lie about the current run.
- In 3D: same idea via pooled translucent meshes or a fading line strip — never per-frame
  allocations.

## Persistent Context (Representation Morphing)

Never zoom into an abstract or microscopic representation (unit cell, single neuron, one phase
point, a subset of a field) without a dimmed **~30%-scale parent anchor** (mini-map, inset
overview, or ghost of the full scene) so the learner never loses spatial orientation. The
docked mini-plot inset doubles as this for state-space zooms; for spatial zooms add a corner
overview rect with a viewport indicator.

## Chat Companion Protocol — How to Teach Alongside the Lab

The lab is the primary explanation. The chat delivery is a **lab guide ≤ 180 words, written in
the user's exact language, script, and energy** — no robotic openers, no translation-layer
stiffness:

1. **The Core Intuition** (≤ 2 sentences): what the concept *is*, in plain physical terms. No
   "Here is your simulation" preamble, no history lecture.
2. **3 Things to Drag & Observe:** three exact micro-experiments tied to that lab's actual
   controls, each naming the cause, the action, and the expected percept (e.g. *"Drag m to 2× —
   the period stretches but the amplitude stays locked; gravity never cared about mass"*, *"Drag
   the bob to 170° — watch the small-angle formula break"*, *"Slide c to 8.9 — find the damping
   where the mass never crosses zero"*).
3. **The Mathematical Spine** (1 equation): the governing law with variable colors matching the
   canvas, then one line inviting the What-If edge case or `/atelier deepen` / `/atelier cad`.
4. **1 Socratic predict-before-you-drag question:** close by asking the learner to predict an
   edge-case outcome, test it in the canvas, and report what happened — the next exchange starts
   from their observation. This turns the Generation Effect into a dialogue loop: predict →
   manipulate → observe → re-predict.

Rules: no multi-paragraph essays in chat, no repeating what the invariant readout already shows,
no graded quizzes. If the learner asks "why", answer with the next experiment, not a chapter.

## Calibration quick table

| Cue in prompt | Adjust |
|---|---|
| Any non-English prompt (Hindi, Hinglish, Mandarin, Spanish…) | Mirror that language/script in ALL UI text, callouts, challenges, badges, and chat; keep JS/CSS identifiers ASCII |
| "for my kid / grade 8 / simple" | K-12 row; hide symbols; bigger targets; challenge = pure cause-effect |
| "JEE/NEET/AP/exam" | Engineering row; units on everything; transient + regime badges; What-If presets = exam regimes |
| "graduate / proof / formalism" | College row; operators and invariants foregrounded; insets = phase/spectrum; challenge = edge case that breaks the naive formula |
