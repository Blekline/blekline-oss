# act-cell-local

Public container image for **laptop local cell** placement (`clusterId: blekline-local`). Job-only runner: no warm pool, Redis, or fleet assign-worker stack in the image.

| | |
| --- | --- |
| **Pull** | `docker pull ghcr.io/blekline/act-cell-local:latest` |
| **Docs** | https://app.blekline.com/docs/local-cell |
| **CLI** | `npx @blekline/cell-local run` (after workspace API returns `localCellInvoke`) |
| **Dockerfile** | https://github.com/Blekline/blekline-oss/tree/main/deploy/docker/act-cell-local |
| **Build workflow** | https://github.com/Blekline/blekline-oss/actions/workflows/act-cell-local-image.yml |

This package README is maintained in [Blekline/act-cell-local](https://github.com/Blekline/act-cell-local). Image layers are built only from **blekline-oss** (`deploy/docker/act-cell-local/`). It is not the private monorepo, browser extension, or `blekline-act-cell` fleet image.

## What is in the image

- Node Alpine base, `curl`, and `local-runner.sh` only
- No app source tree, marketing assets, or internal runbooks

## How it runs

The control plane returns env via `POST /api/workspace/cell-runs` → `localCellInvoke` (or use `@blekline/cell-local run`).

| Env | Source |
| ----- | ------ |
| `BLEKLINE_API_URL` | invoke `env` |
| `WORKSPACE_ID` | invoke `env` |
| `RUN_ID` | invoke `env` |
| `INTENT_ID` | invoke `env` |
| `ASSIGN_TOKEN` | invoke `env` |
| `BLEKLINE_LIFECYCLE_BEARER` | invoke `lifecycleBearer` |
| `COMPILE_HASH` | invoke `compileHash` (optional logging) |

## Fleet image (not this package)

Production warm/job fleet uses private `ghcr.io/blekline/blekline-act-cell`. That image is separate and not published from this Dockerfile.