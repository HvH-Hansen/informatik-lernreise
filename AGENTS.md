# AGENTS.md — Informatik-Lernreise

## Commands
- Bundle & Sheets tests: `node tests/test_kap1_bundle.mjs`
- Local server selftest: `python scripts/serve_local.py --selftest`
- Packaging/release tests: `python -m unittest discover -s tests`
- Local preview: `python scripts/serve_local.py --open-browser`

## Ownership & Design
- `index.html` (Hub + Kap. 0) and `kap1_lessons.js` (Insel 1) — follow `ROADMAP_LERNWELT.md` for new islands.
- `google_apps_script/Code.gs` (Sheets sync), `scripts/` (server, version, package builder), `tests/`.
- Preserve the child-friendly Klasse 5/6 design (`Fredoka` + `Lexend`, `>= 44px` touch targets, A2/B1 max. 15 words/sentence, GSAP/Lottie). Do not replace it with adult/corporate dashboard templates.

## Done means
- Relevant tests pass (`node tests/test_kap1_bundle.mjs`, `serve_local.py --selftest`).
- Visual UI changes checked in browser (max 1–2 screenshot rounds).
- Summary < 15 lines with exact verified file paths and test outputs.

## Never
- Never commit student lists, real names beyond `Klasse|Vorname|Initial`, CSV/Excel exports, `.env*`, or a live `endpointUrl` in `config.example.js` or release packages (DSGVO / § 48 SchulG NRW).
- Never push or publish a release without explicit user approval.
- Stop after 2 failed attempts on the same root error and report the blocker.
