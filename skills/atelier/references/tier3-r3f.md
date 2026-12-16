# Tier 3 — React Three Fiber + Drei (Repo-Native React Only)

Read when the workspace's `package.json` already contains `react` (and ideally
`@react-three/fiber`), or the user explicitly asks for R3F. Never inject R3F/Babel into a
standalone HTML lab — those are Tier 1/2. This tier is a component, not a page.

## Dependencies (repo-native)

```bash
npm i three @react-three/fiber @react-three/drei
# optional post-processing: npm i @react-three/postprocessing postprocessing
```

## Architecture

```
LabRoot.jsx          ← Canvas + HUD overlay + state store (zustand or useState/useRef)
├── StudioStage.jsx  ← lights / environment / shadows / camera rig
├── Apparatus.jsx    ← draggable meshes (R3F pointer events)
├── Telemetry.jsx    ← DOM readouts, tabular-nums, invariant
└── logic/solver.js  ← pure state + stepPhysics(state, dt) — testable, no React inside
```

## Complete skeleton

```jsx
// LabRoot.jsx
import { Canvas } from "@react-three/fiber";
import { useRef } from "react";
import StudioStage from "./StudioStage";

export default function LabRoot({ stateRef }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [4, 3, 6], fov: 40 }}
        gl={{ antialias: true, toneMapping: 3 /* ACESFilmic */, preserveDrawingBuffer: true }}
        onPointerMissed={() => (stateRef.current.dragging = false)}
      >
        <StudioStage stateRef={stateRef} />
      </Canvas>
      {/* DOM HUD lives OUTSIDE Canvas — crisp text, tabular-nums, backdrop-filter */}
      <div className="hud glass">…</div>
    </div>
  );
}
```

```jsx
// StudioStage.jsx
import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Environment, ContactShadows, Float, MeshTransmissionMaterial,
  Html, OrbitControls, Trail,
} from "@react-three/drei";
import * as THREE from "three";

export default function StudioStage({ stateRef }) {
  const mesh = useRef();
  const controls = useRef();

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);          // clamped delta — tab-switch safe
    const s = stateRef.current;
    // integrate REAL physics here (semi-implicit Euler / RK4) — never Math.sin(t) fakes
    stepPhysics(s, dt);
    if (mesh.current) {
      mesh.current.position.set(s.x, s.y, s.z);
      mesh.current.rotation.y = s.theta;
    }
  });

  const onDown = (e, handle) => {
    e.stopPropagation();
    stateRef.current.dragging = handle;
    if (controls.current) controls.current.enabled = false;   // orbit/drag mutex
  };
  const onUp = () => {
    stateRef.current.dragging = null;
    if (controls.current) controls.current.enabled = true;
  };

  return (
    <>
      <Environment preset="studio" environmentIntensity={0.9} />
      <directionalLight position={[6, 9, 4]} intensity={1.8} castShadow
        shadow-mapSize={[2048, 2048]} />
      <mesh ref={mesh} castShadow receiveShadow
            onPointerDown={(e) => onDown(e, "mass")}
            onPointerUp={onUp}
            onPointerOut={onUp}>
        <sphereGeometry args={[0.45, 48, 32]} />
        <MeshTransmissionMaterial transmission={0.9} thickness={1.4} ior={1.45}
                                      roughness={0.08} clearcoat={0.8} />
      </mesh>
      <ContactShadows position={[0, -0.01, 0]} opacity={0.45} scale={12} blur={2.4} far={4} />
      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.3}>
        {/* small secondary object or arrow */}
      </Float>
      <Html position={[0, 1.2, 0]} center distanceFactor={10}>
        <span className="badge" style={{ fontVariantNumeric: "tabular-nums" }}>θ = 0.00 rad</span>
      </Html>
      <OrbitControls ref={controls} enableDamping dampingFactor={0.08}
        minDistance={2.5} maxDistance={16} maxPolarAngle={Math.PI * 0.49} />
      <ContactShadows position={[0, 0, 0]} />
    </>
  );
}
```

### Optional: bloom for optics/EM/plasma

```jsx
import { EffectComposer, Bloom } from "@react-three/postprocessing";
<EffectComposer>
  <Bloom intensity={0.55} luminanceThreshold={0.82} mipmapBlur />
</EffectComposer>
```

### Trails

```jsx
<Trail width={2.5} length={6} color="#7CE8B5" attenuation={(t) => t * t}>
  <mesh position={[state.x, state.y, state.z]} />
</Trail>
```

## Rules (non-negotiable)

- **Pure physics outside React** (`logic/solver.js`): one `state` object, deterministic
  `stepPhysics(state, dt)`, unit-testable. React renders it; React never owns the equations.
- **Clamped delta in `useFrame`**: `Math.min(rawDt, 0.05)` + fixed sub-steps.
- **Orbit/drag mutex**: set `controls.enabled = false` on handle pointerdown; re-enable on up.
- **DPR capped at 2** via `dpr={[1, 2]}`.
- **DOM readouts stay in HTML overlay** (not WebGL text); use `<Html>` only for 3D-anchored
  labels, with `distanceFactor` for depth. All live numbers `font-variant-numeric: tabular-nums`.
- **Tactile Kit** still applies to the overlay HUD (custom sliders, glass panels).
- **Export Lab Card**: `gl={{ preserveDrawingBuffer: true }}` then `canvas.toBlob()` composite
  with title + equation + telemetry, same as Tier 2.
- **No per-frame allocations** in `useFrame` (reuse vectors/matrices).
- **Works without network**: CDN only for a standalone demo; inside a repo all deps are local.

## Verification

If the repo has a test/build script run it (`npm run build` / `npm test`); for standalone HTML
tiers, `node skills/atelier/scripts/audit-lab.mjs <file>` must exit 0.
