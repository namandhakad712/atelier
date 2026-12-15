# Contributing to atelier

First: **the fastest contribution is a lab.** Generate one with the skill, open a Discussion
with the path, done. Everything below is for changing the skill itself.

## Repo map

```
skills/atelier/            ← the skill (SKILL.md + references/ + scripts/)
examples/                  ← 3 gold labs, one per aesthetic movement
visual-labs/               ← live gallery (index.html + generated labs)
docs/                      ← screenshots & banner
```

## Ground rules

1. **Invariants are law.** Truthful solver, direct manipulation, live invariant readout,
   prediction-first challenge, clutter caps — PRs that relax these need a written justification
   in the PR body. The full list lives in `skills/atelier/SKILL.md` §C and the 15-point rubric.
2. **Anti-convergence is law too.** New examples must commit a *different* aesthetic movement
   and layout topology than the existing three (Swiss / Blueprint / Bauhaus are taken — try
   Darkroom Optical Bench, Archival Botanical, Instrument Console, Cartographic Atlas, Obsidian
   Telemetry, or a well-argued wildcard).
3. **Every lab passes the audit.** `node skills/atelier/scripts/audit-lab.mjs <file>` must exit
   0 before any PR that touches labs. CI enforces this on every push.
4. **No new runtime deps.** Tier 1 stays 0 KB; Tier 2 stays pinned-Three.js-only. Micro-modules
   (KaTeX, d3 sub-modules, Web Audio) only when pedagogically necessary.
5. **Markdown discipline.** SKILL.md stays ≤ 220 lines (fast models lose the middle). Reference
   files may be long but need a contents block.

## Workflow

```bash
git clone https://github.com/namandhakad712/atelier && cd atelier
# make changes
node skills/atelier/scripts/audit-lab.mjs examples/*.html visual-labs/physics/*.html
git checkout -b feat/your-change && git add -A && git commit
gh pr create   # or open a PR from the GitHub UI
```

## Commit style

Conventional commits, terse: `feat(tier1): ...`, `fix(audit): ...`, `docs(readme): ...`,
`refactor(skill): ...`, `example(darkroom): ...`.

## Lab contribution shortcut

Built a lab with the skill that you're proud of? Open a PR adding it under
`visual-labs/<subject>/<topic-slug>.html` + one gallery entry, and tick the checklist in the PR
template. If it breaks a rubric line, we'll `critique` it together in review — that's the point.

## License

MIT for everything here. The optional CAD bridge invokes Sculta (GPL-3.0) externally via
CLI/MCP and never vendors its source — keep it that way.
