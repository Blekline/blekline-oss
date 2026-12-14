# Grok Bots: webhook → act run (pattern)

**Manifest id:** `example-grok-bots` · **Not verified** without your webhook and workspace wiring.

Grok Bots expose **routine webhooks** and **custom MCP plugins**, not a productized bot chat API for Blekline core.

## Pattern

1. Publish [runtime policy](https://app.blekline.com/docs/runtime-policy).
2. Register a workflow (`wf_` id) for the bot routine side effects.
3. On webhook receive, start an act run (SDK example: `trigger-act-run.mjs` in this folder).
4. Attach Blekline MCP server as a **bot plugin** for tool calls that need mask/enforce (`plugins/grok-bots/README.md`).

```bash
export BLEKLINE_WORKSPACE_TOKEN=blw_...
export BLEKLINE_WORKFLOW_ID=wf_...
node trigger-act-run.mjs "routine-event-id"
```

## Honesty

- Do not promise transcript-level governance inside the bot UI.
- Prefer **metadata audit** and **compileHash** on act runs triggered by your webhook handler.

Docs: [Proactive agents](https://app.blekline.com/docs/integrations/proactive-agents).