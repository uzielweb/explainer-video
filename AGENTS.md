# Explainer Video (`uzielweb/explainer-video`) — Agent Guide

Welcome! This repository is an open-source (MIT) pure-code motion graphics & YouTube explainer video studio (fork of [`doorlessai/explainer-video`](https://github.com/doorlessai/explainer-video) with Windows portability fixes, `pt-BR` TTS voices, and ready-to-use integrations for **Google Antigravity**, **Gemini CLI / Gemini Code Assist**, **GitHub Copilot**, **Claude Code**, **OpenAI Codex**, and **Cursor**).

## Key Entry Points
- **Main Skill Workflow**: [`skills/explainer-video/SKILL.md`](skills/explainer-video/SKILL.md) (mirrored in [`.github/skills/explainer-video/SKILL.md`](.github/skills/explainer-video/SKILL.md))
- **Gemini Context & CLI Setup**: [`GEMINI.md`](GEMINI.md) & [`.gemini/settings.json`](.gemini/settings.json)
- **GitHub Copilot Instructions & MCP**: [`.github/copilot-instructions.md`](.github/copilot-instructions.md), [`.vscode/mcp.json`](.vscode/mcp.json), & [`.github/prompts/create-explainer-video.prompt.md`](.github/prompts/create-explainer-video.prompt.md)
- **Director & Retention Playbook**: [`skills/explainer-video/references/director-playbook.md`](skills/explainer-video/references/director-playbook.md)
- **Engine & CLI Architecture**: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- **100+ YouTube 3D & Animation Styles and Developer Launches** (132 templates): [`styles/INDEX.md`](styles/INDEX.md)
- **Interactive Studio MCP Server**: [`core/mcp/server.mjs`](core/mcp/server.mjs) (`open_explainer_studio`, `list_explainer_styles`, `get_style_spec`)

## Golden Guardrails
1. **Deterministic Frame Function**: Scene visuals must depend strictly on `t` (seconds). Never use `Math.random()` or wall-clock `Date.now()`. Use `createRng(seed)` and `noise2D(x, y, seed)` from `core/runtime/motion.js`.
2. **Dual-Aspect Native**: Every scene must adapt cleanly to `16:9` (`1920×1080`) and `9:16` (`1080×1920`) using `st.isPortrait` and `st.safe`.
3. **Registered Typography**: Draw primary headlines, labels, and chips via `st.drawText`, `st.drawParagraph`, and `st.drawChip` so `readcheck` can validate boundaries and overlaps.
4. **Token-Budget Guardrail**: Read `styles/<style-id>/STYLE.md` and `style.json` (or call `get_style_spec`) before opening `demo/index.html`. A few demos (e.g. `finance-diorama-3d`, `vox-halftone`) exceed 1 MB due to embedded assets — never load them wholesale into context.
5. **Cross-Platform & Mandatory QA**: Use `core/render/python.mjs` (`execPython`) in Node scripts instead of hardcoded `"python3"`, save all files in **UTF-8 without BOM**, and run `node core/render/readcheck.mjs <style-or-html> --aspect both` before rendering MP4.
