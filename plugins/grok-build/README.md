# Blekline Grok Build plugin

Governance for **Grok Build**: chat mask, file/shell/tool/MCP guards, and MCP servers (`blekline` + `blekline-proxy`). Hook paths stay **Cursor-compatible** (Grok loads `.cursor/hooks.json` unchanged).

## Install

**This repo (local):**

1. Grok Build / Cursor Settings → Plugins → add local plugin from `plugins/grok-build/`
2. Or copy this folder to `~/.cursor/plugins/local/blekline-grok-build`
3. Run `npx @blekline/cursor-hooks init` — writes hooks, `.cursor/blekline/run-mcp-*.mjs`, and `.blekline/mcp.env`
4. Set `workspaceToken` in `.blekline/cursor.json` (`blw_...`) then re-run init to refresh `mcp.env`
5. Set `BLEKLINE_CLIENT_SURFACE=grok-build` in MCP env when wiring telemetry

**Monorepo dev:**

```bash
npx @blekline/init
pnpm generate:mcp-configs:local
```

## Native chat is not silent auto-send

`beforeSubmitPrompt` **blocks** on secrets/PII and copies a masked version to the **clipboard**. Paste then send. For zero-click masking on agents you control, use **ingress** or **act runs**.

## Docs

[Grok Build MCP guide](https://app.blekline.com/docs/mcp/grok-build)

## Legacy Cursor app

The `plugins/cursor/` kit remains a compatibility alias until the Cursor app sunset. New installs should use this folder.