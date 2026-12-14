/**
 * Thin wrapper: prefer `npx @blekline/cell-local run`.
 * Exits 0 after printing instructions when env is missing (CI lint friendly).
 */
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");
const cli = join(root, "packages/cell-local/cli.mjs");

const token = process.env.BLEKLINE_WORKSPACE_TOKEN?.trim();
const workflowId = process.env.BLEKLINE_WORKFLOW_ID?.trim();

if (!token || !workflowId?.startsWith("wf_")) {
  console.log("Set BLEKLINE_WORKSPACE_TOKEN and BLEKLINE_WORKFLOW_ID, then:");
  console.log("  npx @blekline/cell-local run");
  process.exit(0);
}

const res = spawnSync(process.execPath, [cli, "run"], { stdio: "inherit" });
process.exit(res.status ?? 1);