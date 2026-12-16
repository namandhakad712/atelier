---
name: atelier-study
description: >-
  Author or retrofit a lab with the Turn-by-Turn Visual-Synced Stepper (3–5 synchronized
  Turns with canvas spotlights) and the collapsible Study Vault drawer (mnemonic + exam trap
  with Load-Trap-on-Canvas, symbol decoder, 3-question active recall). Use when the user says
  add turns / stepper / steps, add a study vault / mnemonics / exam trap / recall quiz to a
  lab, asks to make a lab NCERT/JEE/NEET/ML-curriculum aware, or invokes /atelier study
  <file>. Not for building a brand-new lab from scratch (use atelier:build) or pure audits
  (use atelier-critique).
---

# Atelier Study — Stepper & Study Vault Authoring

Full specs live in `../atelier/references/pedagogy-india-cs.md` (Turn-by-Turn Stepper Protocol
and Study Vault Drawer sections) — read them first. This sub-skill is the retrofit workflow.

## Retrofit workflow (for an existing lab)

1. **Read the lab**; identify its governing equation, handles, presets, and one classic exam
   trap for its concept (`pedagogy-india-cs.md` persona table has the canonical traps).
2. **Design 3–5 Turns** following the canonical spine: Setup & FBD → Decompose → Core Law →
   Solve & Edge Case. For each turn define exactly which canvas elements spotlight (opacity 1.0)
   and which dim to 0.35.
3. **Add `state.currentTurn`** and the `◀ Turn i/N ▶` transport pill (keyboard ←/→ included).
   Wire `setTurn(i)` to update: canvas spotlights, equation variable highlighting
   (`var(--accent-result)` on active variable groups), and the layman+math caption.
4. **Add the Study Vault drawer** per spec: `[Study Vault ✦]` edge tab, ≤ 360px drawer,
   3 tabs, "Load Trap on Canvas" writes a deterministic state snapshot (sliders, positions,
   turn index), symbol decoder rows with swatches matching canvas colors, 3 predict-then-verify
   recall items that run a targeted animation on answer.
5. **Verify**: `node skills/atelier/scripts/audit-lab.mjs <file>` exit 0; canvas ≥ 82% open
   with the vault closed; stepper keyboard support works; the trap snapshot is deterministic
   (Reset reproduces it).

## Authoring quality bar

- A Turn that doesn't change what the learner *sees* is a caption, not a turn — every turn must
  move at least one spotlight.
- The trap must be a real trap from the curriculum (NCERT sign flips, JEE constraint errors,
  NEET exception flags, ML lr-divergence) — not a generic "watch out".
- Recall options are never trivia: each wrong option corresponds to a real misconception and
  the verification animation disproves it visually.
