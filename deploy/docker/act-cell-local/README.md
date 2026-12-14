# act-cell-local (public image)

Job-only act runner for laptop placement (`clusterId: blekline-local`). No assign worker, Redis, or pool operator token.

**Build (operator):**

```bash
docker build -t ghcr.io/blekline/act-cell-local:latest deploy/docker/act-cell-local
```

**Run:** env from `POST /api/workspace/cell-runs` → `localCellInvoke` (`@blekline/cell-local run` sets these).

| Env | Source |
|-----|--------|
| `BLEKLINE_API_URL` | invoke `env` |
| `WORKSPACE_ID` | invoke `env` |
| `RUN_ID` | invoke `env` |
| `INTENT_ID` | invoke `env` |
| `ASSIGN_TOKEN` | invoke `env` |
| `BLEKLINE_LIFECYCLE_BEARER` | invoke `lifecycleBearer` |
| `COMPILE_HASH` | invoke `compileHash` (optional logging) |

Private fleet image: `deploy/docker/blekline-act-cell` (warm pool + operator token).