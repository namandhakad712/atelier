---
name: atelier-cad
description: >-
  Visualize mechanical or civil CAD parts (brackets, gears, truss nodes, manifold blocks,
  linkages) as interactive Three.js labs with watertight geometry and dimensioned blueprints.
  Use when the user says CAD, blueprint, or asks to visualize a mechanical/civil part, gear,
  bracket, truss, or linkage — /atelier cad <part>. Generates watertight .glb + orthographic
  dimensioned .svg via an external wrong-nebula/sculta CLI/MCP when installed (GPL-safe: never
  vendors Sculta source into this MIT repo), and silently falls back to procedural Three.js
  geometry when it is not. Not for organic/planar concepts (use atelier:build) or for editing
  real engineering CAD files in place.
---

# Atelier CAD — Sculta Bridge (Tier 2B)

Full protocol lives in `../atelier/references/cad-sculta-bridge.md` — read it before executing.
This sub-skill is the trigger wrapper; the reference is the law.

## Execution order

1. **Probe** (in order, remember the answer for the session):
   - MCP tool named `sculta` / `sculta-mcp` exposed by the harness → use its schema.
   - CLI: `Get-Command sculta` (PowerShell) / `command -v sculta` (POSIX).
   - Neither → Tier 2B unavailable → build procedural Three.js and say one line about it.
2. **Generate** (Sculta path): parametric descriptor → `sculta` → `<part>.glb` + `<part>-blueprint.svg`
   into `visual-labs/engineering/<topic>/`. Validate the `.glb` loads before continuing.
3. **Build** the lab on the Tier 2 spine (`../atelier/references/tier2-threejs.md`):
   `GLTFLoader` with a procedural fallback on error, dimensioned `.svg` in a collapsible side
   panel, ≥ 1–2 handles (load point, section plane), live invariant (ΣF = 0, ΣM = 0),
   Art Direction Commitment (Drafting Blueprint is the natural movement — but commit it).
4. **Verify**: `node skills/atelier/scripts/audit-lab.mjs <lab.html>` → exit 0, headless render
   if a browser exists.
5. **Register** in `visual-labs/index.html` per the gallery protocol.

## License boundary (non-negotiable)

Sculta is GPL-3.0; atelier is MIT. Invoke externally as a subprocess/MCP; never copy, vendor,
port, or derive Sculta source into this repository. Only its output artifacts flow into labs.
