# Grok Terminal UI hooks (spike)

**Not verified.** Agents Window uses `.cursor/hooks.json`. **Grok Terminal UI** uses a separate trust boundary: `/.grok/hooks/` with PascalCase event names per [Grok Terminal hooks](https://docs.grok.com/build/features/hooks).

## Platform path

Publish [runtime policy](https://app.blekline.com/docs/runtime-policy), then prove governed side effects with [workflows and runs](https://app.blekline.com/docs/workflows-and-runs) (`compileHash` on act runs). Terminal hooks add depth-A guardrails only where xAI exposes events.

## Goal

Reuse the same `@blekline/cursor-hooks` binaries as Grok Build / Cursor, wired to Terminal hook entrypoints after xAI documents stable event names on your build channel.

## Steps (operator)

1. Install Blekline MCP for tool governance (`npx @blekline/init`, `BLEKLINE_CLIENT_SURFACE=grok-build`).
2. Copy `hooks.json.example` to your home or project `/.grok/hooks/hooks.json` (see xAI `/hooks-trust` for allowed paths).
3. Point each hook `command` at the Blekline wrappers (this spike uses relative paths; adjust for your layout).
4. Run Terminal with trust enabled; confirm mask block + clipboard on prompt submit if `BeforeSubmitPrompt` (or equivalent) is exposed.

## Honesty

- Event names and matchers in `hooks.json.example` are **placeholders** until matched to your Terminal build docs.
- No `verified` manifest row; do not claim parity with Agents Window without a recorded smoke on your version.

## Related

- [Grok Build MCP](/docs/mcp/grok-build) (Agents Window, primary)
- Plugin kit: `plugins/grok-build/`