export const LOCAL_CLUSTER_ID = "blekline-local";
export const LOCAL_PROFILE_ID = "blekline-local-dev";
export const DEFAULT_IMAGE = "ghcr.io/blekline/act-cell-local:latest";

export function readConfig() {
  const workspaceToken = process.env.BLEKLINE_WORKSPACE_TOKEN?.trim();
  const apiUrl = (process.env.BLEKLINE_API_URL?.trim() || "https://app.blekline.com").replace(
    /\/$/,
    ""
  );
  const workflowId = process.env.BLEKLINE_WORKFLOW_ID?.trim();
  const image = process.env.BLEKLINE_ACT_CELL_LOCAL_IMAGE?.trim() || DEFAULT_IMAGE;
  return { workspaceToken, apiUrl, workflowId, image };
}

export function requireConfig(cfg) {
  const missing = [];
  if (!cfg.workspaceToken) missing.push("BLEKLINE_WORKSPACE_TOKEN");
  if (!cfg.workflowId || !cfg.workflowId.startsWith("wf_")) {
    missing.push("BLEKLINE_WORKFLOW_ID (wf_… from Console)");
  }
  if (missing.length) {
    console.error(`Missing: ${missing.join(", ")}`);
    console.error("Docs: https://app.blekline.com/docs/local-cell");
    process.exit(1);
  }
  return /** @type {Required<Pick<typeof cfg, "workspaceToken" | "apiUrl" | "workflowId">> & typeof cfg} */ (
    cfg
  );
}