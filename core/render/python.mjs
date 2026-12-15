/**
 * explainer-video · core/render/python.mjs
 * Cross-platform Python 3 runtime resolver (skips Windows Microsoft Store `python3` alias stub).
 */

import { execFileSync, spawnSync } from "node:child_process";

let cachedPython = null;

function isWorkingPython3(cmd, prefixArgs = []) {
  try {
    const res = spawnSync(cmd, [...prefixArgs, "-c", "import sys; print(sys.version_info[0])"], {
      encoding: "utf-8",
      windowsHide: true,
      timeout: 5000,
    });
    return res.status === 0 && String(res.stdout || "").trim().startsWith("3");
  } catch {
    return false;
  }
}

export function resolvePythonCommand() {
  if (cachedPython) return cachedPython;

  const candidates = [];
  if (process.env.EXPLAINER_PYTHON) {
    candidates.push({ cmd: process.env.EXPLAINER_PYTHON, prefixArgs: [] });
  }
  candidates.push(
    { cmd: "python3", prefixArgs: [] },
    { cmd: "python", prefixArgs: [] },
    { cmd: "py", prefixArgs: ["-3"] }
  );

  for (const candidate of candidates) {
    if (isWorkingPython3(candidate.cmd, candidate.prefixArgs)) {
      cachedPython = candidate;
      return cachedPython;
    }
  }

  throw new Error(
    "Python 3 runtime not found. Install Python 3.10+ (or set EXPLAINER_PYTHON) with numpy, scipy, Pillow, and edge-tts."
  );
}

export function execPython(args = [], options = {}) {
  const py = resolvePythonCommand();
  return execFileSync(py.cmd, [...py.prefixArgs, ...args], {
    windowsHide: true,
    ...options,
  });
}
