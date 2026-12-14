# act-cell-local (OSS quickstart pointer)

Public job-only act runner for laptop placement (`clusterId: blekline-local`). Build context and Dockerfile live at [`deploy/docker/act-cell-local/`](../../../deploy/docker/act-cell-local/) in this repo.

**Published image (L4):** `ghcr.io/blekline/act-cell-local:latest` — package may stay private until founder **go public**; use `pnpm cell-local run --build` until then.

**Run:** `@blekline/cell-local run` after `POST /api/workspace/cell-runs` returns `localCellInvoke`.