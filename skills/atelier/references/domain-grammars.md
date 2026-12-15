# Domain Grammars — Subject-Specific Visual Patterns

Read the section(s) matching your concept's subject **after** picking a tier. Each grammar lists:
the canonical scene, the handles, the coupled inset, the invariant, and regime thresholds. These
are patterns, not prisons — adapt them to the concept at hand, keeping the Tier 1/2 spine intact.

**Pair each row with an aesthetic movement** from `art-direction-systems.md` — the movement is
chosen per *concept soul*, not per subject: an algorithm may want Swiss editorial, while a
circuit may want drafting blueprint, and a spectroscopy lab may want the darkroom bench. The
grammar below fixes *what to teach*; the movement fixes *how it feels*.

## Contents
- [Physics — Mechanics](#physics--mechanics)
- [Physics — Electricity & Magnetism](#physics--electricity--magnetism)
- [Physics — Waves, Optics & Thermo](#physics--waves-optics--thermo)
- [Chemistry](#chemistry)
- [Mathematics](#mathematics)
- [Computer Science](#computer-science)
- [Engineering (EE / Mech / Civil)](#engineering-ee--mech--civil)

---

## Physics — Mechanics

| Concept | Scene (tier) | Handles | Inset | Invariant | Regime badges |
|---|---|---|---|---|---|
| Projectile motion | trajectory + velocity vector decomposition (1) | drag launch point; drag launch angle | y(t) and y(x) curves with live dot | E = K + U constant (no drag) | "Clears wall", "Max range θ = 45°" |
| Collisions (1D/2D) | two carts on a track, velocity arrows (1) | drag each cart's initial position; slider masses | momentum bar pair + KE bars | Σp before = Σp after | "Elastic", "Inelastic (p conserved, KE lost)" |
| Orbits | central star + planet, velocity vector (1 or 2) | drag planet's initial position *and* velocity arrow tip | v vs r plot tracing the orbit | vis-viva v² = GM(2/r − 1/a) | "Circular", "Elliptical", "Escape (> v_esc)" |
| Torque & balance | lever on fulcrum with stacked weights (1) | drag weights along the beam; drag fulcrum | Στ readout bar vs ΣF | Στ = 0 ↔ balance | "Balanced", "CCW tips", "CW tips" |

Mechanics integrator notes: pendulum/rotational systems integrate the angle, never Cartesian
positions with penalty springs. Orbital mechanics needs smaller sub-steps at close approach
(keep h = 1/240; if unstable, halve h near periapsis rather than switching integrators mid-run).

## Physics — Electricity & Magnetism

| Concept | Scene (tier) | Handles | Inset | Invariant | Regime badges |
|---|---|---|---|---|---|
| Electric fields (point charges) | field vector grid, charges as spheres (2) | drag each charge; toggle sign by double-click | V(x) potential slice along a dragged probe line | ∮E·dA = Q_enc/ε₀ (flux count) | "Dipole", "Neutral point exists" |
| RC charging | capacitor plates filling, charge bar (1) | slider R; slider C; toggle battery | V_c(t) exp curve with live dot | Q = CV at every instant | "τ = RC marked", "5τ ≈ 99%" |
| RLC transients | series circuit with live current arrows (1) | sliders R, L, C | q(t) or I(t) trace | E = ½q²/C + ½LI² decays monotonically | "Under/Critical/Overdamped (ζ)" |
| Magnetic force on wire | current-carrying wire in B field (2) | drag wire angle; slider I | F = IL×B magnitude vs θ | F ⊥ B, F ⊥ IL always | "F = 0 (parallel)", "F_max (perpendicular)" |

Field visualization: batch field vectors in one `InstancedMesh` (Tier 2) or batched line segments
(Tier 1) — never one object per vector. Equipotential surfaces as translucent iso-meshes.

## Physics — Waves, Optics & Thermo

| Concept | Scene (tier) | Handles | Inset | Invariant | Regime badges |
|---|---|---|---|---|---|
| Superposition / beats | two traveling waves + their sum (1) | drag each source; sliders f₁, f₂ | amplitude spectrum | sum = w₁ + w₂ pointwise | "Beat freq f₁−f₂ audible range" |
| Thin lenses & mirrors | principal rays through a lens (1) | drag object; drag lens/focal point | magnification m = −i/o dial | 1/o + 1/i = 1/f enforced by solver | "Real image", "Virtual image", "Object at f" |
| Refraction & TIR | ray crossing media, angles marked (1) | drag incident ray; sliders n₁, n₂ | Snell plot sinθᵢ·n₁ vs sinθₜ·n₂ | n₁sinθᵢ = n₂sinθₜ | "Total internal reflection θ > θc" |
| Ideal gas (PV) | piston chamber with particles (1 or 2) | drag piston; heat/cool lever | PV diagram tracing live state | PV = Nk_BT tracked live | "Isothermal", "Adiabatic", "Isochoric" |
| Interference (double slit) | wavefronts + screen intensity (1) | slider d; slider λ; drag screen | I(θ) plot with live dot | path difference Δ = mλ maxima | "Bright fringe", "Dark fringe", "First order" |

Thermo: integrate particle positions with elastic wall reflections; temperature is a derived
readout (⟨½mv²⟩ = 3/2 k_BT), never a direct particle-speed setter.

## Chemistry

| Concept | Scene (tier) | Handles | Inset | Invariant | Regime badges |
|---|---|---|---|---|---|
| Titration | beaker + burette, pH meter (1) | drag stopcock; slider analyte/acid strength | full titration curve with live dot | Σ(moles)⁺ = Σ(moles)⁻ at eq point | "Equivalence point", "Buffer region", "Steep jump" |
| VSEPR geometry | central atom + electron domains (2) | drag/add ligands; toggle lone pairs | domain angle table | minimized repulsion ↔ geometry name | "Tetrahedral 109.5°", "Bent < 120°" |
| Reaction energetics | reactants → products energy surface (1) | drag temperature; drag catalyst onto path | ΔG coordinate diagram | ΔG unchanged by catalyst; E_a lowered | "Spontaneous ΔG < 0", "Catalyst active" |
| Gas laws | piston + particles (shared with thermo) | drag piston V; heat lever | P vs V live curve | PV/T constant across drags | "Boyle", "Charles", "Gay-Lussac" regimes |

Chemistry colors: element CPK coloring is allowed on studio-lit PBR materials (Tier 2), but keep
backgrounds/labels in the atelier palette. Bonds as cylinders; lone pairs as translucent lobes.

## Mathematics

| Concept | Scene (tier) | Handles | Inset | Invariant | Regime badges |
|---|---|---|---|---|---|
| Function transformations | y = a·f(b(x−h)) + k live curve (1) | drag the curve itself (h, k); sliders a, b | derivative f′ overlaid | point-slope identity holds | "Root", "Extremum", "Inflection at x" |
| Unit circle & trig | rotating radius with sin/cos projections (1) | drag the angle point; slider ω | sin/cos traces scrolling | sin² + cos² = 1 always | "Quadrant I–IV", "π/2 singularity" |
| Eigenvectors | A·v live: matrix grid + vector + Av (1) | drag v; edit matrix cells | det/trace plane, λ readouts | Av = λv exactly on eigenvectors | "Real λ₁, λ₂", "Complex pair", "Singular det = 0" |
| Fourier epicycles | rotating circles tracing a square/wave (1) | slider harmonic count N; drag target wave | spectrum bars | partial sum → target as N grows | "Gibbs overshoot at jump" |
| Probability distributions | Galton board / dice sums / sampling (1) | drag n; drop rate | empirical vs theoretical overlay | Σp = 1, mean/variance converge | "CLT kicking in (n ≥ 30)" |

Eigenvector note: for 2×2 real matrices compute λ analytically from the characteristic polynomial;
badge "complex pair" when the discriminant flips sign — that is a real threshold, not decoration.

## Computer Science

| Concept | Scene (tier) | Handles | Inset | Invariant | Regime badges |
|---|---|---|---|---|---|
| Sorting | bar array with active-pointer glyphs (1) | shuffle; slider n; drag a bar to set custom order | comparisons vs swaps scatter, n log n guide | array is a permutation of the input (checksum) | "O(n²) zone", "O(n log n) zone" |
| Graph search (BFS/DFS/Dijkstra) | node-link layout (1) | drag nodes; re-weight edges by dragging midpoints | frontier/queue depth over time | every visited node has a shortest path (Dijkstra) | "Negative edge detected" |
| Binary trees / BST | tree layout with insertion animation (1) | type values; drag to reorder inserts | depth vs n (log₂ n guide) | BST invariant: left < node < right at all times | "Degenerate (linked list)", "Balanced" |
| Hash collisions | buckets filling with keys (1) | slider table size; slider load factor α | collision count vs α curve | every key lands in exactly one bucket | "Rehash at α > 0.75" |
| Recursion / call stack | code + live stack frames (1) | slider n; choose input shape | stack depth over time | each frame's returns match the math definition | "Stack depth O(n)", "Memo hit" |

CS rule: the invariant readout is the *complexity contract* — show step counters for comparisons,
swaps, or node visits against the guide curve. The counter is ground truth; the curve is theory.

## Engineering (EE / Mech / Civil)

| Concept | Scene (tier) | Handles | Inset | Invariant | Regime badges |
|---|---|---|---|---|---|
| Beam bending (cantilever/simply supported) | deflected beam under load (1) | drag load point; slider load P; slider cross-section | bending-moment M(x) diagram | ΣF = 0, ΣM = 0 (static check) | "Yield stress exceeded" |
| Truss analysis | pin-jointed truss with live member forces (1) | drag joint positions; slider load | tension/compression color bars per member | ΣF = 0 at every joint | "Member in buckling risk" |
| Op-amp circuits | inverting/non-inverting amp schematic (1) | drag feedback resistor slider; slider R_in | Bode gain plot | gain = −R_f/R_in enforced | "Slew-rate limited", "Saturation at rails" |
| Stress–strain | specimen under axial load (1) | drag load; material selector pills | σ–ε curve with live dot | σ = Eε in elastic zone | "Yield", "Necking", "Fracture" |
| Heat conduction (1D) | slab with temperature column (1) | drag boundary temps; slider k | T(x) profile; flux q = −kA·dT/dx | Σ heat in = Σ heat out + dU/dt | "Steady state reached" |
| Control (PID) | setpoint vs plant response (1) | sliders Kp, Ki, Kd | error e(t) trace | plant state obeys the ODE | "Overshoot", "Steady-state error", "Oscillating (low Kd)" |

Stress note: badges like "Yield" must come from a real comparison (σ > σ_yield), and the
stress–strain curve inset must match the material's actual constants — never hand-drawn arcs.

---

## Cross-domain conventions

- **Units.** Show units on every slider and readout. Sliders carry SI units unless the domain
  convention is stronger (chemistry pH, EE dB).
- **Discretization honesty.** Any grid/step visibly affecting results (Euler vs exact, mesh size,
  integration step) must be a visible, adjustable parameter — hiding numerical error is lying.
- **Stochastic labs** (gas particles, Galton board): seed deterministically per session so the
  Reset button reproduces the same sequence, making the invariant check meaningful.
- **Scale integrity.** Arrow lengths, bar heights, and plot axes share one scale per quantity;
  annotate the scale (e.g., "1 gridline = 1 m/s²") rather than auto-normalizing per frame.
