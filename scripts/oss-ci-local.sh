#!/usr/bin/env bash
# Mirror .github/workflows/oss-ci.yml for pre-push QA (run from oss repo root).
set -euo pipefail
cd "$(dirname "$0")/.."

test -f pnpm-lock.yaml
pnpm install --frozen-lockfile
pnpm verify:oss-wedge
rm -f .blekline/policy.json .blekline/mcp.env
pnpm build:packages
rm -f .blekline/policy.json .blekline/mcp.env
pnpm verify:integrations
pnpm example:smoke
pnpm audit:oss-public
pnpm demo:cursor-plugin-submission-audit
pnpm demo:codex-plugin-submission-audit
pnpm demo:mcp-smoke
pnpm demo:cursor-hook-smoke
pnpm demo:codex-hook-smoke
pnpm demo:vscode-extension-smoke
pnpm --filter @blekline/mcp-proxy test
pnpm --filter @blekline/cluster-posture test
pnpm test:cluster-posture:e2e

if command -v python3 >/dev/null; then
  python3 -m pip install --upgrade pip
  pip install -e "./packages/client-python[dev]"
  pytest packages/client-python/tests -q
  python3 -m pip install pip-audit
  pip-audit
fi

echo "oss-ci-local: OK"