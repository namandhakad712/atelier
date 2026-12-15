# Gallery Hub — Self-Updating `visual-labs/index.html`

Read this file **after finishing any lab**, before reporting completion. Every lab you generate is
saved to `visual-labs/<subject>/<topic-slug>.html` and registered in a single local gallery at
`visual-labs/index.html`. The gallery is what turns one-off labs into a growing, searchable
collection — do not skip it.

## File contract

```text
visual-labs/
├── index.html                        # gallery — self-updating, offline, zero deps
└── <subject>/                        # physics · chemistry · math · cs · engineering
    └── <topic-slug>.html             # kebab-case topic slug, e.g. damped-pendulum.html
```

- **Subject folders** (lowercase, fixed vocabulary): `physics`, `chemistry`, `math`, `cs`,
  `engineering`. Add a new folder only when a lab truly fits none of these.
- **Topic slug** = the concept in kebab-case (`damped-pendulum`, `titration-curve`,
  `eigenvectors-2x2`). Never `lab1.html`, never spaces.
- Labs must keep working when opened directly from disk (`file://`): all Tier 1 labs are fully
  offline; Tier 2 labs use only the pinned CDN import map. Do not fetch local JSON/assets.
- After saving, run `node skills/atelier/scripts/audit-lab.mjs <lab.html>` — deliver only when
  it exits 0.

## Injector protocol

`index.html` is a **data-driven gallery**: labs are entries in a `LABS` array. To register a new
lab, add one object at the **top** of the array (newest first). Never rewrite the whole file —
append-edit only, so concurrent labs can't clobber each other's entries.

```js
{
  title:   "Damped Pendulum",
  subject: "physics",                  // must match the folder name
  file:    "physics/damped-pendulum.html",
  tier:    2,                          // 1 or 2 (from the Tier Router)
  concepts:["damping", "SHM", "ζ", "phase space"],
  added:   "2026-12-15"
}
```

If `visual-labs/index.html` does not exist yet, create it from the template below with your entry
already in `LABS`. If it exists, splice your entry in — keep every existing entry untouched.

## Gallery template (create once, edit forever)

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Atelier — Visual Lab Gallery</title>
<style>
  :root{ --canvas:#F8F7F4; --ink:#1E293B; --ink-soft:#64748B;
         --cobalt:#2563EB; --teal:#0D9488; --vermilion:#E11D48; }
  *{margin:0;box-sizing:border-box}
  body{background:var(--canvas);color:var(--ink);
    font-family:"Avenir Next","Segoe UI",system-ui,sans-serif;
    max-width:1060px;margin:0 auto;padding:48px 28px 80px}
  header h1{font-size:26px;font-weight:700;letter-spacing:-0.02em}
  header p{color:var(--ink-soft);margin-top:6px;font-size:14px}
  #filters{display:flex;gap:8px;margin:26px 0 18px;flex-wrap:wrap}
  .f{padding:6px 14px;border-radius:999px;border:1px solid rgba(15,23,42,0.12);
    background:#fff;font-size:13px;cursor:pointer;transition:all .15s}
  .f:hover{border-color:var(--cobalt);color:var(--cobalt)}
  .f.on{background:var(--cobalt);border-color:var(--cobalt);color:#fff}
  #search{width:280px;padding:8px 14px;border-radius:999px;border:1px solid rgba(15,23,42,0.12);
    background:#fff;font-size:13px;outline:none;margin-left:auto}
  #search:focus{border-color:var(--cobalt)}
  #grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;margin-top:8px}
  .card{display:block;background:#fff;border:1px solid rgba(15,23,42,0.08);border-radius:16px;
    padding:18px;text-decoration:none;color:inherit;transition:all .18s}
  .card:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(15,23,42,0.10)}
  .card h2{font-size:15.5px;font-weight:600;margin-bottom:4px}
  .meta{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
  .tag{font-size:11px;padding:3px 9px;border-radius:999px;background:rgba(37,99,235,0.08);
    color:var(--cobalt);font-weight:500}
  .tag.t2{background:rgba(13,148,136,0.10);color:var(--teal)}
  .tag.date{background:rgba(15,23,42,0.05);color:var(--ink-soft)}
  .empty{color:var(--ink-soft);font-size:14px;padding:40px 0;text-align:center}
</style>
</head>
<body>
<header>
  <h1>Atelier — Visual Lab Gallery</h1>
  <p>Interactive explorable labs · direct-manipulation · zero-build HTML</p>
</header>
<div id="filters"></div>
<div id="grid"></div>
<div class="empty" id="empty" hidden>No labs match. Clear the search or filters.</div>

<script>
"use strict";
/* LABS: newest first. To add a lab, insert one object at the top — nothing else changes. */
const LABS = [
  /* { title, subject, file, tier, concepts:[], added } */
];

const SUBJECTS = ["all", ...new Set(LABS.map(l => l.subject))];
let activeSubject = "all", query = "";

function render(){
  const grid = document.getElementById("grid");
  const q = query.trim().toLowerCase();
  const rows = LABS.filter(l =>
    (activeSubject === "all" || l.subject === activeSubject) &&
    (!q || (l.title + " " + l.concepts.join(" ")).toLowerCase().includes(q)));
  grid.innerHTML = rows.map(l => `
    <a class="card" href="${l.file}">
      <h2>${l.title}</h2>
      <div class="meta">
        <span class="tag">${l.subject}</span>
        <span class="tag ${l.tier === 2 ? "t2" : ""}">tier ${l.tier}</span>
        ${l.concepts.slice(0, 3).map(c => `<span class="tag date">${c}</span>`).join("")}
        <span class="tag date">${l.added}</span>
      </div>
    </a>`).join("");
  document.getElementById("empty").hidden = rows.length > 0;
  document.getElementById("filters").innerHTML = SUBJECTS.map(s =>
    `<button class="f ${s === activeSubject ? "on" : ""}" data-s="${s}">${s}</button>`).join("")
    + `<input id="search" placeholder="Search concepts…" value="${query}">`;
}
document.addEventListener("click", e => {
  const b = e.target.closest(".f");
  if (b){ activeSubject = b.dataset.s; render(); }
});
document.addEventListener("input", e => { if (e.target.id === "search"){ query = e.target.value; render();
  const s = document.getElementById("search"); s.focus(); s.setSelectionRange(s.value.length, s.value.length); }});
render();
</script>
</body>
</html>
```

Notes on the template: subject pills are generated from `LABS` (no manual maintenance); the search
re-renders from data (no per-card DOM state); cards are plain `<a href>` so they work from
`file://` and open in a new tab with Ctrl/Cmd-click.

## Post-lab checklist

1. Lab saved to `visual-labs/<subject>/<topic-slug>.html`, opens cleanly from disk.
2. Entry inserted at the top of `LABS` with correct `subject`, `file`, `tier`, `concepts`, `added`
   (ISO date). Existing entries untouched.
3. Gallery opened (headless screenshot if available) and shows the new card with working filter.
4. Tell the user the relative path to both the lab and the gallery.
