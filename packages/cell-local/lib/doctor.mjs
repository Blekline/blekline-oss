import { dockerAvailable } from "./docker.mjs";
import { readConfig } from "./config.mjs";

export async function doctor() {
  const cfg = readConfig();
  let ok = true;
  if (dockerAvailable()) {
    console.log("docker: ok");
  } else {
    console.error("docker: not available (install Docker Desktop or podman-docker)");
    ok = false;
  }
  if (cfg.workspaceToken?.startsWith("blw_")) {
    console.log("BLEKLINE_WORKSPACE_TOKEN: set");
  } else {
    console.error("BLEKLINE_WORKSPACE_TOKEN: missing or invalid (blw_…)");
    ok = false;
  }
  if (cfg.workflowId?.startsWith("wf_")) {
    console.log("BLEKLINE_WORKFLOW_ID: set");
  } else {
    console.error("BLEKLINE_WORKFLOW_ID: missing (create workflow in Console)");
    ok = false;
  }
  console.log("BLEKLINE_API_URL:", cfg.apiUrl);
  console.log("image:", cfg.image);
  return ok ? 0 : 1;
}