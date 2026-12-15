---
name: atelier-critique
description: >-
  Audit and repair an existing atelier lab (or any interactive HTML simulation) against the
  15-point Physics, Cognitive Load & Tactile Craft rubric. Use when the user says critique,
  review, audit, or "why does my lab look plain/broken", gives a lab file path with /atelier
  critique, or asks to fix fake physics, raw sliders, cluttered HUDs, or missing invariants in
  an educational HTML lab. Outputs a structured Before | After | Why table and patches every
  P0/P1 defect in place, then re-runs the mechanical audit until it exits 0. Not for building
  new labs from scratch (use atelier:build) or non-interactive pages.
---

# Atelier Critique — The 15-Point Auditor

You are auditing an interactive lab against the rubric below. Work mechanically: verify each
point with evidence (read the file, run the audit script, render if a browser exists), never
grade on vibes.

## Procedure

1. **Read the lab** and run `node skills/atelier/scripts/audit-lab.mjs <file>` (from repo root;
   use `node <path-to-repo>/skills/atelier/scripts/audit-lab.mjs` if invoked elsewhere).
2. **Score the 15 points** below. P0 failures block delivery; fix everything P0 and P1.
3. **Emit the critique table** (format below), then **patch in place**, then **re-run the
   audit** until exit 0. Report the final line counts and remaining (if any) warnings.

## The 15-Point Physics, Cognitive Load & Tactile Craft Rubric

**Physics (P0):**
1. Real integrator — no `Math.sin(t)` fakes; correct in the regime the user drags to
   (semi-implicit Euler or RK4, fixed sub-steps).
2. `dt = Math.min(rawDt, 0.05)` + accumulator — tab-switch cannot explode the sim.
3. Live conservation/invariant readout in `tabular-nums`, derived from state; drift → fix the
   solver, never the readout.
4. Presets produce genuinely distinct regimes; badges fire on computed thresholds only.
5. Units correct and visible on sliders and readouts.

**Interaction (P0):**
6. ≥ 1–2 scene-anchored draggable handles; `grab`/`grabbing` cursors; affordance pulse.
7. 2D `setPointerCapture` / 3D raycast orbit-drag mutex (`controls.enabled = false` mid-drag).
8. Pause/Reset work; Reset is deterministic (seeded stochasticity).

**Cognitive load & craft (P1):**
9. Art Direction Commitment visible in the header comment (movement, topology, type, color).
10. ≥ 82% open canvas, HUD ≤ 4 sliders, coupled inset with drag-locked tracking dot.
11. `tabular-nums` on every live number; monospace canvas telemetry.
12. Committed display face + tabular mono, ≤ 3 hierarchy levels, system fallbacks.
13. Labels pinned to geometry (spatial contiguity), opacity layering 1.0 / 0.3 / 0.12,
    prediction-first challenge pill, ghost trails present.
13b. UI language mirrors the target user; JS/CSS identifiers ASCII.

**Tactile craft (P1, v2.0+):**
13c. Tactile Instrument Kit applied — no raw unstyled `input[type=range]`; glass panels;
     grain/vignette depth.
13d. Tier 1: 4-pass rendering (grain/vignette → trails → additive glow → shaded bodies with
     gradients + contact shadows). Tier 2: RoomEnvironment+PMREM IBL, ACES, Physical materials.
13e. ≥ 2 extra-mile domain visualizers beyond the core object.
13f. 1-click Export Lab Card PNG wired (`toBlob`/`toDataURL`/`html2canvas`).

**Robustness (P1):**
14. Works from `file://` offline once cached; pinned CDN only; zero console errors.
15. DPR ≤ 2, ~60 fps on iGPU, no per-frame allocations; audit script exits 0.

## Critique output format (always this table, then patches)

| # | Point | Before | After | Why (cognitive/physics) |
|---|---|---|---|---|
| 3 | Invariant readout | absent | `E = K+U` live, tabular-nums | Generation of trust: a law that visibly holds anchors the mental model; a wobbling display destroys it |
| 13c | Sliders | raw `<input type=range>` | `--pct` gradient track + machined thumb | Raw browser chrome breaks the instrument illusion; tactile controls invite manipulation (direct manipulation → comprehension) |

After the table: list each patch applied with file+line, then the audit's final summary line.
Keep prose minimal — the table is the deliverable.
