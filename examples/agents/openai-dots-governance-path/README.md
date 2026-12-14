# OpenAI Dots: dev-stack governance path (pattern)

**Manifest id:** `example-openai-dots` · **Not verified** for Dots in-app UI.

Dots are an always-on consumer agent. Blekline governs **linked dev surfaces** (Codex CLI, CI, SDK act runs) when dot-assisted work touches repositories or tools.

## Pattern

1. Enterprise admin controls per OpenAI rollout docs.
2. Engineers run governed work through **Codex hooks + MCP proxy** or **CI / createCellRun** (see [workflows and runs](https://app.blekline.com/docs/workflows-and-runs)).
3. Proof in **Runs** and **Audit log** with `compileHash`.

## Honesty

- No claim of masking dot conversations inside ChatGPT.
- Position Blekline on **act paths** your security team can audit.

Docs: [Proactive agents](https://app.blekline.com/docs/integrations/proactive-agents).