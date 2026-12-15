# Explainer Video Studio — Gemini CLI & Code Assist Guide

This repository (`uzielweb/explainer-video`, fork of `doorlessai/explainer-video`) renders broadcast-grade **1080p MP4 explainer videos** (`16:9` and `9:16`) in pure deterministic code (`HTML5 + HiDPI Canvas + SVG + Three.js`) at **$0 image/video generation API cost**, with full **Windows / macOS / Linux** compatibility and native **`pt-BR` TTS** support.

---

## Quick Capabilities & MCP Server

Gemini CLI automatically loads the MCP server defined in [`.gemini/settings.json`](.gemini/settings.json):
- `open_explainer_studio` — Browse all 132 deterministic templates across 8 categories (and launch the Antigravity Studio UI).
- `list_explainer_styles` — Filter templates by channel (`Vox`, `@kurzgesagt`, `@fern`), `@handle`, keyword, or station (`01-product-launch` … `08-creative-brand`).
- `get_style_spec` — Retrieve `STYLE.md`, palette, sound cues, and demo path for any `styleId`.

---

## 5-Step Production Workflow

1. **Pick Style & Aspect Ratio**
   - Inspect [`styles/INDEX.md`](styles/INDEX.md) or call `list_explainer_styles` / `get_style_spec`.
   - Read `styles/<style-id>/STYLE.md` and `style.json` first.
   - Support both `16:9` (`1920×1080`) and `9:16` (`1080×1920`) using `st.isPortrait` and `st.safe`.
2. **Generate Narration & Word-Aligned Captions (Optional Voiceover)**
   - Supports English (`en`, `en-female`), Portuguese (`pt`, `pt-br`, `pt-female`), and Chinese (`zh`, `zh-female`):
   ```powershell
   # Windows PowerShell
   python core/audio/tts_align.py --script-file narration.txt --lang pt --out-wav out/voice.wav --out-json out/captions.json --out-srt out/captions.srt
   ```
   ```bash
   # macOS / Linux
   python3 core/audio/tts_align.py --script-file narration.txt --lang en --out-wav out/voice.wav --out-json out/captions.json --out-srt out/captions.srt
   ```
3. **Author Deterministic Scene HTML**
   - Import from `/core/runtime/stage.js` (`ExplainerStage`), `/core/runtime/motion.js`, `/core/runtime/physical-world.js`, `/core/runtime/cinema.js`, `/core/runtime/primitives.js`, etc.
   - Follow [`skills/explainer-video/references/director-playbook.md`](skills/explainer-video/references/director-playbook.md) and [`skills/explainer-video/references/retention-hooks.md`](skills/explainer-video/references/retention-hooks.md).
4. **Run Mandatory Dual-Aspect Readcheck QA**
   ```bash
   node core/render/readcheck.mjs <project-html-or-style> --aspect both
   ```
   - Iterate layout fixes until `"passed": true` on both `16:9` and `9:16` (max 3 repair passes).
5. **Render `-14 LUFS` Mastered 1080p MP4**
   ```bash
   node core/build-film.mjs <project-html-or-style> --aspect 16:9 --fps 30 --out out/explainer-16x9.mp4 --poster out/poster.webp
   ```
   - Or on Windows PowerShell via helper: `./skills/explainer-video/scripts/quick-render.ps1 <style-or-html> out/explainer.mp4 16:9`
   - Zero-config GitHub repo launch video: `node core/cli.mjs <owner/repo> --style macbook-3d-showcase --aspect both`

---

## Golden Guardrails

1. **Deterministic Time Contract**: Visuals inside `stage.start((t, st) => ...)` / `window.seekTo(t)` must be pure functions of `t` (seconds). **Never** use `Math.random()` or `Date.now()`; use `createRng(seed)` and `noise2D(x, y, seed)`.
2. **Registered Typography**: Draw all headlines, labels, numbers, and chips through `st.drawText(...)`, `st.drawParagraph(...)`, and `st.drawChip(...)` so `readcheck.mjs` verifies edge clearance and overlap collisions (`<= 32%`).
3. **Token-Budget Guardrail (>1 MB Demos)**: Never load large demo files wholesale into context (e.g., `styles/finance-diorama-3d/demo/index.html` is ~3.3 MB and `styles/vox-halftone/demo/index.html` is ~1.6 MB with embedded assets). Always read `STYLE.md` and `style.json` first, and read only targeted line ranges when inspecting demos.
4. **Cross-Platform Python**: In Node scripts under `core/`, always call `execPython()` from `core/render/python.mjs` (never hardcode `"python3"`, which fails on Windows Store aliases) and use `pathToFileURL(path.resolve(process.argv[1])).href` for ESM CLI entrypoints.
5. **Encoding**: Save all HTML, JS, JSON, Python, and Markdown files in **UTF-8 without BOM**.
