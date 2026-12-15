# Security Policy

## Supported versions

| Version | Supported |
|---|---|
| latest on `main` | ✅ |
| older tags | ❌ (upgrade) |

## Reporting a vulnerability

Use GitHub **Private vulnerability reporting** (Security tab → Report a vulnerability) — do not
open a public issue for anything exploitable.

## Scope notes (what is — and isn't — attack surface)

- Labs are **static single-file HTML** meant to run from `file://` or any static host. They
  contain no servers, no secrets, no telemetry, no build step.
- External requests are limited to **pinned CDN assets** (three.js via jsDelivr import maps,
  Google Fonts, KaTeX). The offline rule means labs must degrade gracefully, never fetch user
  data. Anything beyond pinned read-only CDN fetches in a lab is a bug — report it.
- `audit-lab.mjs` spawns only the local system Chromium/Edge (or Playwright's bundled browser)
  with `--headless` against `file://` URLs it is explicitly given. It executes **only** the
  scripts of the lab files you point it at, in a stubbed sandbox for the smoke stage. Don't
  audit untrusted HTML blindly — same rule as opening untrusted HTML in a browser.
- The `cad` bridge shells out to a locally installed `sculta` CLI if present. It never downloads
  or executes Sculta code from the network; if the binary isn't on PATH it falls back to
  procedural geometry.
