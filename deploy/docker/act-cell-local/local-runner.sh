#!/bin/sh
# Public act-cell-local — single-run job on laptop (no warm pool / Redis).
set -eu

: "${BLEKLINE_API_URL:?BLEKLINE_API_URL required}"
: "${WORKSPACE_ID:?WORKSPACE_ID required}"
: "${RUN_ID:?RUN_ID required}"
: "${INTENT_ID:?INTENT_ID required}"
: "${ASSIGN_TOKEN:?ASSIGN_TOKEN required}"

AUTH_BEARER="${BLEKLINE_LIFECYCLE_BEARER:-${OPERATOR_TOKEN:-}}"
if [ -z "$AUTH_BEARER" ]; then
  echo "Set BLEKLINE_LIFECYCLE_BEARER (from create-run localCellInvoke)" >&2
  exit 2
fi

AGENT_VERSION="${BLEKLINE_CELL_AGENT_VERSION:-0.3.0-local}"
WORKER_ID="${WORKER_ID:-local-${HOSTNAME:-cell}}"
RUN_SLEEP_SEC="${BLEKLINE_CELL_RUN_SLEEP_SEC:-0}"

api_post() {
  path="$1"
  body="$2"
  curl -sf -m 30 -X POST "${BLEKLINE_API_URL%/}${path}" \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer ${AUTH_BEARER}" \
    -d "$body"
}

now_iso() {
  date -u +%Y-%m-%dT%H:%M:%S.000Z 2>/dev/null || date -u +%Y-%m-%dT%H:%M:%SZ
}

lifecycle() {
  status="$1"
  running_at=""
  if [ "$status" = "running" ]; then
    running_at="$(now_iso)"
    payload=$(printf '{"workspace_id":"%s","run_id":"%s","intent_id":"%s","assign_token":"%s","status":"%s","pool_worker_id":"%s","running_at":"%s"}' \
      "$WORKSPACE_ID" "$RUN_ID" "$INTENT_ID" "$ASSIGN_TOKEN" "$status" "$WORKER_ID" "$running_at")
  else
    payload=$(printf '{"workspace_id":"%s","run_id":"%s","intent_id":"%s","assign_token":"%s","status":"%s","pool_worker_id":"%s"}' \
      "$WORKSPACE_ID" "$RUN_ID" "$INTENT_ID" "$ASSIGN_TOKEN" "$status" "$WORKER_ID")
  fi
  api_post "/api/compute/cell-pool/run-lifecycle" "$payload"
}

agent_event() {
  event_id="$1"
  kind="$2"
  title="$3"
  detail="$4"
  payload=$(printf '{"workspace_id":"%s","run_id":"%s","intent_id":"%s","assign_token":"%s","pool_worker_id":"%s","events":[{"id":"%s","kind":"%s","title":"%s","detail":"%s","agent_version":"%s"}]}' \
    "$WORKSPACE_ID" "$RUN_ID" "$INTENT_ID" "$ASSIGN_TOKEN" "$WORKER_ID" \
    "$event_id" "$kind" "$title" "$detail" "$AGENT_VERSION")
  api_post "/api/compute/cell-pool/cell-agent/events" "$payload" >/dev/null || true
}

run_act_step() {
  agent_event "local_start" "info" "Local cell started" "worker_id=${WORKER_ID}" ""
  echo "act-cell-local run=${RUN_ID} compile_hash=${COMPILE_HASH:-unknown}"
  if [ "$RUN_SLEEP_SEC" -gt 0 ] 2>/dev/null; then
    sleep "$RUN_SLEEP_SEC"
  fi
  agent_event "act_stub" "success" "Act step complete" "local cell smoke" ""
}

rm -rf /work/* 2>/dev/null || true
lifecycle running
run_act_step
lifecycle succeeded
rm -rf /work/* 2>/dev/null || true