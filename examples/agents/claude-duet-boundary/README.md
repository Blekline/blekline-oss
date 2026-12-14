# Claude Duet vs Claude Code (buyer boundary)

**Manifest id:** `example-claude-duet` · **Not a verified surface.**

Claude **Duet** is a proactive consumer agent (no repo, no CI API). Engineering buyers should deploy **Claude Code** hooks and MCP for governed dev work.

## Decision tree

| Need | Path |
|------|------|
| IDE agent with repo + tools | [Claude Code MCP](https://app.blekline.com/docs/mcp/claude-code) |
| Consumer proactive assistant | Duet (out of Blekline verified scope) |
| Governed act + audit | [Workflows and runs](https://app.blekline.com/docs/workflows-and-runs) + published runtime policy |

## Honesty

- Do not list Duet in `integrations/manifest.json` as `verified`.
- Do not sell Duet SKU or hook coverage Blekline does not ship.

Docs: [Proactive agents](https://app.blekline.com/docs/integrations/proactive-agents).