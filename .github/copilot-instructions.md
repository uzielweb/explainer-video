# GitHub Copilot Instructions — Explainer Video Studio (`uzielweb/explainer-video`)

This repository renders deterministic **1080p MP4 explainer videos** (`16:9` and `9:16`) using pure code (`HTML5 + HiDPI Canvas + SVG + Three.js`) at **$0 image/video API cost**, with **132 curated templates across 8 categories** and broadcast `-14 LUFS` audio mastering.

## 1. Architecture & Runtime Contract

- **Engine Core (`core/runtime/`)**:
  - `stage.js` (`ExplainerStage`): Dual-aspect (`1920×1080` & `1080×1920`) deterministic stage, virtual camera (`st.useCamera`), and readcheck bounding-box registry (`st.drawText`, `st.drawParagraph`, `st.drawChip`).
  - `motion.js`: Analytical mass-spring-damper physics, easings, `createRng(seed)`, `noise2D(x, y, seed)`.
  - `physical-world.js`, `cinema.js`, `cinema-fx.js`, `primitives.js`, `sketch-fx.js`, `shaders.js`, `three-helpers.js`: Physical Three.js lighting (`ACESFilmicToneMapping`), tactile paper, maps, charts, and transitions.
- **Visual QA (`core/render/readcheck.mjs`)**: Verifies viewport bounds, pairwise text overlap collisions (`<= 32%`), non-blank contrast (`minPixelStd >= 4.5`), and motion delta (`maxMotionDiff >= 1.2`).
- **Audio Pipeline (`core/audio/`)**:
  - `tts_align.py`: Neural `edge-tts` + `.srt` / `captions.json` word alignment (`en`, `en-female`, `pt`, `pt-br`, `pt-female`, `zh`, `zh-female`) + Windows/macOS/silent offline fallback.
  - `synth_audio.py`: 14 procedural Foley SFX + 6 BGM beds.
  - `mix_master.py`: `-9 dB` voice sidechain ducking + FFmpeg EBU R128 (`-14 LUFS`).
- **MCP Server (`core/mcp/server.mjs`)**: Configured in `.vscode/mcp.json` (`open_explainer_studio`, `list_explainer_styles`, `get_style_spec`).

## 2. Standard Production Workflow

1. **Choose Style & Aspect Ratio**: Consult `styles/INDEX.md` or call MCP `list_explainer_styles` / `get_style_spec`. Read `styles/<style-id>/STYLE.md` and `style.json` first.
2. **Generate Narration (Optional TTS)**:
   - Windows PowerShell: `python core/audio/tts_align.py --script-file narration.txt --lang pt --out-wav out/voice.wav --out-json out/captions.json --out-srt out/captions.srt`
   - Linux / macOS: `python3 core/audio/tts_align.py --script-file narration.txt --lang en --out-wav out/voice.wav --out-json out/captions.json --out-srt out/captions.srt`
3. **Author Scene HTML**: Implement `stage.start((t, st) => ...)` using `st.isPortrait` and `st.safe` so both `16:9` and `9:16` render cleanly.
4. **Mandatory Dual-Aspect QA Gate**:
   ```bash
   node core/render/readcheck.mjs <project-html-or-style> --aspect both
   ```
   Fix any clipped/colliding text and re-run until `"passed": true` (max 3 iterations).
5. **Render Final 1080p MP4**:
   - Unified film builder: `node core/build-film.mjs <project-html-or-style> --aspect 16:9 --fps 30 --out out/explainer-16x9.mp4 --poster out/poster.webp`
   - Windows helper: `./skills/explainer-video/scripts/quick-render.ps1 <style-or-html> out/explainer.mp4 16:9`
   - Repo launch video shortcut: `node core/cli.mjs <owner/repo> --style macbook-3d-showcase --aspect both`

## 3. Mandatory Guardrails

- **Pure Function of `t`**: Never call `Math.random()` or `Date.now()` inside scene renderers. Use `createRng(seed)` and `noise2D(x, y, seed)`.
- **Token-Budget Guardrail (>1 MB Demos)**: Do NOT read huge demo HTML files (such as `styles/finance-diorama-3d/demo/index.html` ~3.3 MB or `styles/vox-halftone/demo/index.html` ~1.6 MB) in full. Read `STYLE.md` and `style.json` first, and inspect demos selectively by line range.
- **Cross-Platform Node -> Python**: Never hardcode `"python3"` in Node `.mjs` scripts — use `execPython()` from `core/render/python.mjs`, and use `pathToFileURL(path.resolve(process.argv[1])).href` for ESM CLI entrypoints so Windows paths work cleanly.
- **Encoding**: Save all edited or created files in **UTF-8 without BOM**.
