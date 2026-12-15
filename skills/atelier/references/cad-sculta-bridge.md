# CAD Bridge — Sculta for Watertight Parts (Tier 2B, Optional)

Read this file in **`cad` mode**, or when a `build` targets a mechanical/civil part whose
geometry must be dimensionally real (brackets, gears, truss nodes, manifold blocks) rather than
suggestive primitives.

## License boundary (non-negotiable)

Sculta (`wrong-nebula/sculta`) is GPL-3.0. `atelier` is MIT. Therefore:

- **Invoke Sculta externally** — as a CLI subprocess or via `sculta-mcp` if the harness exposes
  it. Never copy, vendor, port, or derive Sculta source into this MIT repository.
- Only its *outputs* (`.glb`, `.svg`) flow into labs; outputs are not covered by this boundary,
  but respect the tool's own output licensing statement when it provides one.
- If Sculta is not installed, **fall back silently** to procedural Three.js geometry (primitives,
  CSG-free constructions, LatheGeometry, ExtrudeGeometry). Never block a lab on a missing tool,
  never ask the user to install anything mid-build.

## Capability probe (run before committing to Tier 2B)

Check, in order, and remember the answer for the session:

1. **MCP:** does the environment expose a `sculta` or `sculta-mcp` tool? (If yes, use its
   documented schema — this file does not guess it.)
2. **CLI:** is `sculta` on PATH?
   ```powershell
   Get-Command sculta -ErrorAction SilentlyContinue
   ```
3. Neither present → Tier 2B unavailable → build Tier 2 procedurally and say one line about it.

## CLI protocol (when `sculta` exists)

Generate assets into the lab's folder, then reference them from the lab:

```text
visual-labs/engineering/<topic>/
├── <topic>.html          # Tier 2 lab with a GLTFLoader stage
├── <part>.glb            # watertight geometry from Sculta
└── <part>-blueprint.svg  # orthographic dimensioned drawing
```

Parameters are passed as Sculta's own CLI accepts them (parametric script or descriptor file) —
consult `sculta --help`; this skill does not duplicate its interface. Constraints that apply
regardless of invocation:

- ** Watertight in, watertight out.** Validate the `.glb` loads (see below) before registering
  the lab in the gallery; a lab with a broken model is a P0 failure.
- **Blueprint = second view, not decoration.** Show the dimensioned `.svg` in a collapsible
  side panel with `object-fit: contain`; dragging geometry in 3D may highlight the matching
  dimension in the blueprint when cheap to do so.
- **Units:** carry Sculta's units into the lab's `state` and readouts (mm vs m is the classic
  silent error; label the axis and HUD).

## Loading the `.glb` in the Tier 2 lab

Pinned importmap, loaders addon, progress-safe — same spine as `tier2-threejs.md`:

```html
<script type="importmap">
{
  "imports": {
    "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
    "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"
  }
}
</script>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const loader = new GLTFLoader();
loader.load("<part>.glb", (gltf) => {
  const part = gltf.scene;
  // normalize scale to the lab's world; keep units honest in telemetry
  const box = new THREE.Box3().setFromObject(part);
  const size = box.getSize(new THREE.Vector3()).length();
  const scale = 4 / size;
  part.scale.setScalar(scale);
  part.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true; o.receiveShadow = true;
      o.material = new THREE.MeshStandardMaterial({ color: 0xB8BDC4, roughness: 0.42, metalness: 0.65 });
    }
  });
  scene.add(part);
}, undefined, (err) => {
  // asset missing/corrupt: degrade to primitives, never to a broken page
  console.warn("CAD asset unavailable, using procedural fallback:", err);
  buildProceduralFallback();
});
</script>
```

## Always enforce, whatever the geometry source

- The Five Invariants and the 15-point rubric apply unchanged — a CAD lab is still a lab:
  ≥1–2 draggable handles (e.g., drag a load point on the part; drag a section plane), live
  invariant (e.g., ΣF = 0, ΣM = 0), clamped dt, pooled DOM.
- Art Direction Commitment still happens (movement 4, *Technical Drafting Blueprint*, is the
  natural fit for CAD — but commit, don't default).
- `node skills/atelier/scripts/audit-lab.mjs <lab.html>` before delivery.
- The lab must degrade gracefully: `.glb` missing → procedural fallback → lab still runs from
  `file://`.
