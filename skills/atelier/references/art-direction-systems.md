# Art Direction Systems — The Anti-Convergence Engine

Read this file **before writing any HTML**, right after the Tier Router classifies the concept.
Its purpose is to defeat LLM distributional convergence: without it, every generated lab drifts
toward the same generic look (default `Inter`, centered gray boxes, or neon-on-black dashboards).
With it, two different concepts produce two visibly different, intentional objects — while the
physics invariants stay identical.

## The 4-Axis Commitment (mandatory, do all four)

Before writing a single line of HTML, commit — explicitly, in one line each, in your working
notes or the delivery message:

1. **Aesthetic movement & materiality** — which movement (below) or bespoke synthesis, and why
   it amplifies *this* concept's soul.
2. **Spatial layout topology** — which of the four topologies; vary it across labs. Two
   consecutive labs in the same session must not share both movement and topology.
3. **Typography pairing** — display/editorial face + monospace for numerics (see axis 3 rules in
   SKILL.md). Google Fonts CDN allowed; always with system fallbacks.
4. **Color psychology** — one dominant surface, one ink, one accent trio max, chosen for what
   the concept *means* (danger, conservation, field, flow), not what looks default.

## Aesthetic Movements (pick or synthesize)

Each movement names its surface, ink treatment, accent behavior, ideal domains, and a hint for
the signature visual device that makes it feel authored rather than themed.

### 1. Swiss International Editorial
- **Surface:** crisp warm paper `#F7F6F2`; hairline 1px rules; strict column grid; generous
  whitespace used as structure, not emptiness.
- **Ink:** near-black `#141414`; accents as *small high-chroma fields* — vermilion `#E6311D`,
  cobalt `#1D4ED8`, never glows or gradients.
- **Type:** `Space Grotesk` (display) + `IBM Plex Mono` (numerics).
- **Ideal:** algorithms, linear algebra, economics, logic, statistics.
- **Signature device:** numbered figure captions ("Fig. 3 — phase portrait"), rules that align
  to the grid, red accent used exactly once per composition.

### 2. Darkroom Optical Bench
- **Surface:** deep anodized charcoal `#0B0F17` with visible vignette; matte, never pure black.
- **Ink:** calibrated spectral/emission colors — laser crimson 633nm, sodium amber, mercury
  green; frosted-acrylic HUD panels `rgba(255,255,255,0.06)` + blur.
- **Type:** `Spectral` or `Newsreader` (display) + `JetBrains Mono` (telemetry).
- **Ideal:** optics, quantum mechanics, electromagnetic waves, astrophysics, spectroscopy.
- **Signature device:** beam paths rendered as additive light with soft bloom *only where light
  physically travels*; measurement calipers and angle arcs.

### 3. Archival Botanical / Anatomical Plate
- **Surface:** warm vellum `#F4EFE6` with subtle fiber grain (CSS repeating gradients, no
  external images); deckle-edge framed plate area.
- **Ink:** sepia-to-ink linework `#3E2F1C`; hand-labeled leaders in italic serif; muted
  carmine/ochre/verdigris washes.
- **Type:** `Fraunces` or `Instrument Serif` (display) + `JetBrains Mono` (measurements).
- **Ideal:** biology, organic chemistry, ecology, earth science, anatomy, mycology.
- **Signature device:** "Plate XII" framing, italic Latin names, stippled shading, specimen
  number tags pinned like herbarium labels.

### 4. Technical Drafting Blueprint
- **Surface:** Prussian slate `#0F1E36` with fine cyan grid, **or** crisp architectural white
  `#FAFBFD` with graphite grid — commit to one, don't blend.
- **Ink:** white drafting line on slate, or graphite `#2A3440` on white; dimension leaders with
  arrowheads and value tags; stamped title block in a corner.
- **Type:** `Archivo` or `Space Grotesk` (display) + `IBM Plex Mono` (dimensions).
- **Ideal:** statics, thermodynamics, circuits, mechanical/civil engineering, mechanisms.
- **Signature device:** dimension callouts that update live with dragged geometry; title block
  carrying concept name, "sheet 1/1", and the invariant as a "checked by" stamp.

### 5. Tactile Bauhaus Primary Apparatus
- **Surface:** matte off-white `#F5F3EE`; bold geometric primitives with soft real shadows;
  objects feel physical (springs have coils, masses have weight).
- **Ink:** primary triad — constructive red `#D5281B`, cobalt `#1D4ED8`, signal yellow
  `#F2B705` — plus charcoal structure. Shapes carry meaning; color never decorates.
- **Type:** `Archivo Black` or `Space Grotesk` (display) + `Space Mono` (values).
- **Ideal:** K-12 mechanics, probability, geometry, music acoustics, sorting for beginners.
- **Signature device:** chunky grabbable primitives (min 24px hit targets), spring/damper drawn
  with honest mechanical detail, big single-number displays.

### 6. Minimal Console / Instrument Panel
- **Surface:** light putty `#EDEBE4` panels over white `#FBFAF7`; anodized aluminum feel;
  physical toggle/slider styling.
- **Ink:** engraved graphite `#333B45`; signal green `#1F9D55` for "in-range", warning amber
  `#C77700`, fault red `#C4271D`.
- **Type:** `IBM Plex Sans` (display) + `IBM Plex Mono` (all numerics).
- **Ideal:** control systems, electronics, signal processing, measurement/error analysis.
- **Signature device:** oscilloscope-style inset with graticule, channel-color-matched traces,
  knob/slider affordances that look draggable before you know why.

### 7. Cartographic Field Atlas
- **Surface:** aged map cream `#F6F2E8` with coastline-hatched margins; contour lines as
  texture.
- **Ink:** cartographic browns `#5B4636`; field magnitudes as sequential ramps (single hue +
  lightness, colorblind-safe); compass rose instead of north arrow.
- **Type:** `Spectral` (display) + `JetBrains Mono` (coordinates).
- **Ideal:** field theory (gravitational, electric, flow), weather, epidemiology, diffusion.
- **Signature device:** isolines/equipotentials labeled with values, scale bar that updates with
  zoom, legend as a proper map legend block.

### 8. Obsidian Telemetry (use sparingly, with justification)
- **Surface:** obsidian `#101314` with restrained grain; panels as glass `rgba(255,255,255,0.05)`.
- **Ink:** phosphor mint `#7CE8B5`, amber `#FFB454`, ice `#9BD1FF` — emissive only for *data*,
  never for chrome; structure stays dim gray.
- **Type:** `Chivo Mono` or `JetBrains Mono` dominant; display face secondary.
- **Ideal:** astrophysics, orbital mechanics, particle physics, deep-time geology — where the
  phenomenon is genuinely a dark-field observation.
- **Signature device:** starfield/graticule context layer at 5% opacity, readouts framed as
  instrument feeds with timestamps.

### Wildcard: Domain Synthesis (encouraged)
When a concept inspires a stronger metaphor than any movement above, invent one deliberately:
name it, choose surface/ink/accents with a stated rationale, and hold it to the same discipline
(one surface family, restrained accents, meaning-bearing color). A bespoke movement that follows
the discipline beats a mismatched catalog choice. Record the choice in the Art Direction
Commitment.

## Spatial Layout Topologies (vary across labs)

1. **Full-Viewport Apparatus + Floating Glass Dock** — ≥85% open canvas; one translucent
   parameter dock; Bret Victor mini-plot docked in a corner. The default for apparatus-style
   Tier 1/2 labs.
2. **Bret Victor Split Reactive Essay** — left ~38% scrollable interactive prose whose inline
   numbers are *draggable scrubbers* (drag "1.8 m" and the right pane answers); right ~62%
   sticky live canvas. Use when the concept deserves narrative (optics, orbits, thermodynamics).
3. **Asymmetric Telemetry Bento** — primary simulation stage + two synchronized analytical
   panels (e.g., time-domain trace + phase space, or energy bars + frequency spectrum). Use when
   two complementary views genuinely teach together (oscillations, signals, control).
4. **Radial / Stage-Center Workbench** — central circular or 3D specimen; perimeter callout
   badges; bottom tactile transport bar. Use for specimens: molecules, crystals, wavefronts,
   anatomy.

Topology notes: whatever the topology, ≥80% of viewport stays open canvas in apparatus layouts;
in essay/bento layouts the canvas column/panels *are* the content — no decorative filler. HUD
controls stay ≤4 high-leverage sliders in every topology.

## Typography & Micro-Craft Rules

- Ban: bare `Arial`/`Helvetica`/`system-ui` as *identity* faces, and `Inter` alone. System
  stacks are fallbacks, never the committed identity.
- Every pairing: one expressive display face + one tabular monospace for numerics. Numeric
  readouts always `font-variant-numeric: tabular-nums` (DOM) or monospace (canvas).
- Hierarchy via weight/size/spacing — at most 3 levels visible at once. No all-caps paragraphs,
  no letter-spaced body text.
- Loading: `<link rel="preconnect">` + one Google Fonts request with `display=swap`. Labs must
  remain fully legible on fallback stacks when offline.

## Color Discipline (all movements)

- One dominant surface family; ink at ≥7:1 contrast on it; accent trio maximum with fixed
  semantic roles (e.g., input vs resultant vs conserved) **kept consistent within a single lab**.
- Never: pure `#000` backgrounds, full-saturation neon on dark, rainbow category palettes,
  decorative gradients unrelated to data.
- Sequential data ramps: single hue varying lightness (colorblind-safe); diverging ramps only
  for values with a meaningful zero.
- If light travels (optics/quantum), emission color is physical (wavelength → color), not
  aesthetic choice — this is the one place "neon" is honest.

## CSS Custom-Property Tokens (required structure)

Every lab declares its committed palette once, as tokens in `:root` — no scattered hex literals
in the body. This is what makes a movement executable (not just describable) and what the audit
and `distill` mode rely on:

```css
:root{
  /* surface + structure */
  --surface:#F7F6F2;         /* the movement's ground */
  --ink:#141414;             /* primary text/line */
  --ink-soft:#6B6862;        /* secondary text */
  --grid:rgba(20,20,20,0.12);/* structural substrate layer (opacity tier 3) */
  /* semantic accents (≤ 3, roles fixed within the lab) */
  --accent-input:#1D4ED8;    /* the thing the learner sets */
  --accent-result:#E6311D;   /* the resultant/force/active handle */
  --accent-law:#0F8A7B;      /* conserved quantity / equilibrium */
  /* type */
  --font-display:"Space Grotesk","Segoe UI",system-ui,sans-serif;
  --font-mono:"IBM Plex Mono",Consolas,monospace;
}
```

Rules: every color in HUD/canvas/labels references a token (canvas constants mirror the same
values); the three accent tokens carry the *same meaning* as their canvas counterparts; a
movement swap is a token swap, not a rewrite. Ghost/strobe layers use `opacity` values from the
layering spec (0.30 / 0.12), never new colors.

## The Tactile Instrument Kit (mandatory in every lab)

Raw browser controls instantly read as a student prototype. This ~45-line kit is the default
chrome for every lab — copy it, re-token the colors, ship. It encodes four ideas: atmospheric
surface depth, progress-filled tactile sliders, machined glass panels, and crisp motion.

```css
/* ---- Tactile Instrument Kit (v2) ---- */
/* 1. Atmospheric depth: layer a studio vignette + procedural grain over --surface.
      The grain is a tiny cached <canvas> pattern (see tier templates' makeGrain()),
      not an external image — keeps labs offline-clean. */
body{background:
  radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,0.10), transparent 60%),
  radial-gradient(140% 120% at 50% 115%, rgba(0,0,0,0.10), transparent 55%),
  var(--surface)}
#grain{position:fixed;inset:0;pointer-events:none;opacity:0.06;z-index:1}

/* 2. Tactile range sliders: progress-filled track via --pct, machined thumb.
      JS sets el.style.setProperty('--pct', pct+'%') on input. */
input[type="range"]{-webkit-appearance:none;appearance:none;height:26px;
  background:transparent;cursor:ew-resize}
input[type="range"]::-webkit-slider-runnable-track{height:5px;border-radius:3px;
  background:linear-gradient(90deg,var(--accent-input) var(--pct,50%),var(--track,rgba(20,20,20,0.14)) var(--pct,50%));
  box-shadow:inset 0 1px 1px rgba(0,0,0,0.22)}
input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;
  margin-top:-5.5px;border-radius:50%;
  background:radial-gradient(circle at 32% 30%,#fff 0 18%,var(--surface) 60%);
  border:1.5px solid var(--ink);
  box-shadow:0 1px 4px rgba(0,0,0,0.35),inset 0 1px 1px rgba(255,255,255,0.5);
  transition:box-shadow .18s cubic-bezier(0.22,1,0.36,1),transform .18s cubic-bezier(0.22,1,0.36,1)}
input[type="range"]:hover::-webkit-slider-thumb{transform:scale(1.12)}
input[type="range"]:active::-webkit-slider-thumb{box-shadow:0 0 0 5px rgba(37,99,235,0.18),0 1px 4px rgba(0,0,0,0.35)}
input[type="range"]::-moz-range-track{height:5px;border-radius:3px;background:var(--track,rgba(20,20,20,0.14))}
input[type="range"]::-moz-range-progress{height:5px;border-radius:3px;background:var(--accent-input)}
input[type="range"]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
  background:var(--surface);border:1.5px solid var(--ink);
  box-shadow:0 1px 4px rgba(0,0,0,0.35)}

/* 3. Machined glass panels (HUD, docks, title blocks) */
.panel{background:linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0.04)),
  rgba(255,255,255,0.82);
  backdrop-filter:blur(16px) saturate(160%);-webkit-backdrop-filter:blur(16px) saturate(160%);
  border:1px solid var(--border,rgba(20,20,20,0.10));border-radius:14px;
  box-shadow:inset 0 1px 0 rgba(255,255,255,0.14),0 12px 32px -8px rgba(0,0,0,0.18)}

/* 4. Preset pills & transport buttons — segmented, tactile, spring-eased */
.pill,.tbtn{border:1px solid var(--border,rgba(20,20,20,0.16));background:
  linear-gradient(180deg,rgba(255,255,255,0.5),rgba(255,255,255,0.1)),var(--surface);
  border-radius:999px;padding:5px 13px;font:600 12px var(--font-mono);cursor:pointer;
  transition:transform .18s cubic-bezier(0.22,1,0.36,1),box-shadow .18s cubic-bezier(0.22,1,0.36,1)}
.pill:hover,.tbtn:hover{transform:translateY(-1px);box-shadow:0 4px 10px -2px rgba(0,0,0,0.2)}
.pill:active,.tbtn:active{transform:translateY(0) scale(0.97)}
.pill.on{background:var(--accent-input);color:#fff;border-color:var(--accent-input)}

/* 5. Export-lab-card button (camera action) sits in the transport strip */
#exportBtn{display:inline-flex;align-items:center;gap:6px}
```

Dark movements (Darkroom, Obsidian) invert the recipe: swap `rgba(255,255,255,…)` glass stops
for `rgba(255,255,255,0.05)` fills, keep `inset 0 1px 0 rgba(255,255,255,0.08)`, and raise the
grain opacity to `0.08` so machined texture survives the dark surface. Slider `--track` becomes
`rgba(255,255,255,0.16)`.

## Extra-Mile Craft (the anti-"working-math-is-enough" rule)

A lab that stops at correct equations ships flat. After the physics passes the audit, run the
**Extra-Mile Pass** — at least **2 domain visualizers** beyond the core object, drawn from
(matched to the concept, not bolted on):

- scalar potential **heatmap / contour map** behind the apparatus
- **vector decomposition** arrows (components, not just resultants)
- **phase-space attractor** or energy-partition bar (the dual-view inset counts when coupled)
- **streamlines / flow ribbons** with velocity-tapered width and alpha
- **Fourier spectrum** / frequency-domain panel; Web Audio harmonic sonification
- **shockwave / impulse rings** on collisions, releases, switches
- camera **preset transitions** (damped glide between saved viewpoints) · **cross-section
  cutaway** toggle (3D)
- **1-click Export Lab Card PNG** (required — see below)

Controls are always custom-styled (the kit above — zero raw range inputs), and every lab ships
the **Export Lab Card** action: composite the live canvas + title + governing equation + current
telemetry onto an offscreen canvas and download via `canvas.toBlob()` (~30 lines, zero deps;
`html2canvas` from ESM CDN only for DOM-heavy split essays). Learners share what they can save.
