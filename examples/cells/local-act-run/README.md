# Local act run

Run a governed act on your laptop via `@blekline/cell-local`.

```bash
export BLEKLINE_WORKSPACE_TOKEN=blw_...
export BLEKLINE_WORKFLOW_ID=wf_...
npx @blekline/cell-local doctor
npx @blekline/cell-local run
```

Docs: https://app.blekline.com/docs/local-cell

The API must have `BLEKLINE_LOCAL_CELL_ENABLED=true` (staging first).