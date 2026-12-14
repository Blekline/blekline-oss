# Blekline for Grok Bots (MCP plugin pattern)

Grok Bots support **custom MCP plugins** for tool calls. Blekline does not ship an in-bot UI; wire the hosted MCP server as a bot plugin and govern side effects with **act runs**.

## Bot plugin (tools)

1. Publish [runtime policy](https://app.blekline.com/docs/runtime-policy) in your workspace.
2. Add the Blekline MCP server to the bot (same config as Grok Build / Cursor: `blekline` + `blekline-proxy` for downstream tools).
3. Use `BLEKLINE_CLIENT_SURFACE=sdk` (or your operator id) on tool calls.

Generated configs: `npx @blekline/init` and `pnpm generate:mcp-configs:local`.

## Routine webhooks → act run

When a bot **routine** fires a webhook, your handler should start a governed act run (not mask inside the bot UI).

Example script and README:

`examples/agents/grok-bots-webhook-act-run/`

Docs: [Proactive agents](https://app.blekline.com/docs/integrations/proactive-agents).