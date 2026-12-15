---
mode: agent
description: Create and render a deterministic 1080p explainer video (16:9 and/or 9:16) with neural TTS, -14 LUFS audio, and automated Readcheck QA.
---

# Create Explainer Video

Help the user produce a broadcast-ready 1080p MP4 explainer video using `explainer-video`.

## Workflow
1. **Clarify & Pick Style**:
   - Determine the topic, target language (`pt` / `pt-br` / `en` / `zh`), duration (~15–30s), and aspect ratio (`16:9`, `9:16`, or `both`).
   - Use the `explainer_video_studio` MCP tools (`list_explainer_styles`, `get_style_spec`) or read `styles/INDEX.md` and `styles/<style-id>/STYLE.md` (do **not** load >1 MB `demo/index.html` files wholesale into context).
2. **Narration & Timing** (if voiced):
   - Write a punchy retention-first script (0–3.5s hook, 3.5–5s visual beats) following `skills/explainer-video/references/director-playbook.md`.
   - Run `core/audio/tts_align.py` (`python` on Windows, `python3` on POSIX) to generate `voice.wav`, `captions.json`, and `captions.srt` so exact word timing drives scene timestamps.
3. **Author Deterministic Scene HTML**:
   - Import `ExplainerStage` from `/core/runtime/stage.js` and utilities from `/core/runtime/motion.js`, `/core/runtime/physical-world.js`, `/core/runtime/cinema.js`, `/core/runtime/primitives.js`.
   - Keep `stage.start((t, st) => ...)` strictly deterministic (no `Math.random()` or `Date.now()`).
   - Adapt layout for both `16:9` and `9:16` using `st.isPortrait` and `st.safe`, and register all text via `st.drawText`, `st.drawParagraph`, and `st.drawChip`.
4. **Dual-Aspect QA Gate**:
   - Run `node core/render/readcheck.mjs <path-to-html> --aspect both` and fix any issues until `"passed": true` (up to 3 passes).
5. **Render & Inspect**:
   - Run `node core/build-film.mjs <path-to-html> --aspect <16:9|9:16> --fps 30 --out out/<name>.mp4 --poster out/<name>-poster.webp`.
   - Verify the output MP4 and poster files exist and summarize the generated assets for the user.
