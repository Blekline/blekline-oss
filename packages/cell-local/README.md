# @blekline/cell-local

Run Blekline **act** runs on your laptop (`clusterId: blekline-local`). Same policy snapshot and `compileHash` as hosted cells.

```bash
export BLEKLINE_WORKSPACE_TOKEN=blw_...
export BLEKLINE_WORKFLOW_ID=wf_...
npx @blekline/cell-local doctor
npx @blekline/cell-local pull
npx @blekline/cell-local run
```

Requires Docker and `BLEKLINE_LOCAL_CELL_ENABLED` on the API deployment (staging first).

Docs: https://app.blekline.com/docs/local-cell