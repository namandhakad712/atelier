## Summary

<!-- What does this PR change? One paragraph. -->

## Mode affected

- [ ] `build` pipeline (SKILL.md workflow / templates)
- [ ] `critique` / 15-point rubric
- [ ] `deepen` / `distill`
- [ ] `cad` bridge
- [ ] `audit-lab.mjs`
- [ ] references (art-direction, cognitive-load, grammars, gallery)
- [ ] examples / visual-labs
- [ ] docs & branding

## The atelier checklist

<!-- PRs that change lab output must keep the invariants intact. Tick what applies. -->

- [ ] Truthful solver intact — no `Math.sin(t)` fakes; `dt <= 0.05`; DPR <= 2
- [ ] Direct manipulation preserved (>= 1–2 handles, orbit-drag mutex in 3D)
- [ ] Live invariant readout still honest (drift → solver fix, never readout clamp)
- [ ] Prediction-first challenge present and auto-resolving
- [ ] Ghost trails / strobes bounded, cleared on reset/drag
- [ ] Clutter caps: <= 4 sliders, >= 82% open canvas, <= 250 words in-lab prose
- [ ] Art-direction commitment (movement + topology) stated in the lab header comment
- [ ] UI language mirrors the target user; JS/CSS identifiers ASCII

## Verification

<!-- CI runs audit-lab.mjs on examples + visual-labs. Also run locally: -->

```bash
node skills/atelier/scripts/audit-lab.mjs examples/coulomb-field-lab.html
```

- [ ] `audit-lab.mjs` exits 0 on every touched lab
- [ ] Headless screenshot checked (if a browser is available)
- [ ] Physics spot-checked by hand (drag to extremes, tab away and return)

## Screenshots / recordings

<!-- Before/after for visual changes. Gifs welcome. -->
