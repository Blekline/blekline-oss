# act-cell-local (public container image)

Job-only act runner for laptop placement (`clusterId: blekline-local`). No warm pool, Redis, or operator tokens in the image.

**Image:** `ghcr.io/blekline/act-cell-local:latest`  
**Build source:** [blekline-oss](https://github.com/Blekline/blekline-oss) (`deploy/docker/act-cell-local/`)  
**Docs:** https://app.blekline.com/docs/local-cell

## Contents (intentionally minimal)

- Alpine + `curl` + `local-runner.sh` only
- No monorepo sources, branding assets, or internal runbooks

## Run

Env comes from `POST /api/workspace/cell-runs` → `localCellInvoke` (or `@blekline/cell-local run`).

| Env | Source |
|-----|--------|
| `BLEKLINE_API_URL` | invoke `env` |
| `WORKSPACE_ID` | invoke `env` |
| `RUN_ID` | invoke `env` |
| `INTENT_ID` | invoke `env` |
| `ASSIGN_TOKEN` | invoke `env` |
| `BLEKLINE_LIFECYCLE_BEARER` | invoke `lifecycleBearer` |
| `COMPILE_HASH` | invoke `compileHash` (optional logging) |

Private fleet image `ghcr.io/blekline/blekline-act-cell` is not published from this Dockerfile.