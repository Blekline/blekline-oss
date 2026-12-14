import { LOCAL_CLUSTER_ID, LOCAL_PROFILE_ID } from "./config.mjs";

/**
 * @param {object} input
 * @param {string} input.apiUrl
 * @param {string} input.workspaceToken
 * @param {string} input.workflowId
 * @param {string} [input.displayName]
 */
export async function createLocalCellRun(input) {
  const res = await fetch(`${input.apiUrl}/api/workspace/cell-runs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-blekline-workspace-token": input.workspaceToken,
    },
    body: JSON.stringify({
      workflowId: input.workflowId,
      displayName: input.displayName ?? "Local cell CLI run",
      executionTier: "act",
      toolCall: true,
      clusterId: LOCAL_CLUSTER_ID,
      cellProfileId: LOCAL_PROFILE_ID,
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = typeof body.error === "string" ? body.error : res.statusText;
    throw new Error(err || `create failed (${res.status})`);
  }
  return body;
}

/**
 * @param {object} input
 * @param {string} input.apiUrl
 * @param {string} input.workspaceToken
 * @param {string} input.runId
 */
export async function getCellRun(input) {
  const res = await fetch(
    `${input.apiUrl}/api/workspace/cell-runs/${encodeURIComponent(input.runId)}`,
    {
      headers: { "x-blekline-workspace-token": input.workspaceToken },
    }
  );
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(typeof body.error === "string" ? body.error : res.statusText);
  }
  return body;
}