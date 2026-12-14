# Local act run

Run a governed act on your laptop via `@blekline/cell-local`.

## Platform path

1. Publish [runtime policy](https://app.blekline.com/docs/runtime-policy) and a workflow.
2. Run an act via [workflows and runs](https://app.blekline.com/docs/workflows-and-runs) (local placement uses `BLEKLINE_LOCAL_CELL_ENABLED` on the API).

```bash
export BLEKLINE_WORKSPACE_TOKEN=blw_...
export BLEKLINE_WORKFLOW_ID=wf_...
npx @blekline/cell-local doctor   # after F7 npm publish; until then use monorepo CLI below
npx @blekline/cell-local run

# Until @blekline/cell-local is on npm (F7):
#   node packages/cell-local/cli.mjs run
```

Docs: https://app.blekline.com/docs/local-cell

The API must have `BLEKLINE_LOCAL_CELL_ENABLED=true` (staging first).