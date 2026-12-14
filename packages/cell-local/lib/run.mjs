import { createLocalCellRun, getCellRun } from "./api.mjs";
import { dockerRunLocalCell } from "./docker.mjs";

/**
 * @param {object} cfg
 * @param {string} cfg.apiUrl
 * @param {string} cfg.workspaceToken
 * @param {string} cfg.workflowId
 * @param {string} cfg.image
 * @param {boolean} [cfg.dryRun]
 * @param {boolean} [cfg.noDocker]
 * @param {number} [cfg.pollMs]
 */
export async function runLocalCell(cfg) {
  const created = await createLocalCellRun({
    apiUrl: cfg.apiUrl,
    workspaceToken: cfg.workspaceToken,
    workflowId: cfg.workflowId,
  });
  const run = created.run;
  const invoke = created.localCellInvoke;
  if (!invoke) {
    const cluster = created.run?.clusterId;
    const mode = created.run?.launchMode;
    if (cluster === "blekline-local") {
      const hint =
        mode && mode !== "local_job"
          ? `launchMode is "${mode}" (expected local_job). Deploy the latest staging webapp image.`
          : "assign intent or invoke payload missing on API. Check BLEKLINE_LOCAL_CELL_ENABLED and BLEKLINE_ASSIGN_INTENT_STORE on staging.";
      throw new Error(`Server did not return localCellInvoke. ${hint}`);
    }
    throw new Error("Run was not created as a local cell job.");
  }
  console.log("run:", run.id, "status:", run.status, "compileHash:", run.compileHash);

  if (cfg.dryRun) {
    console.log(JSON.stringify({ invoke }, null, 2));
    return { run, invoke, exitCode: 0 };
  }
  if (cfg.noDocker) {
    console.log("localCellInvoke ready (skipped docker). Set env and run image manually.");
    console.log(JSON.stringify(invoke, null, 2));
    return { run, invoke, exitCode: 0 };
  }

  const code = dockerRunLocalCell({ image: cfg.image, invoke });
  if (code !== 0) {
    return { run, invoke, exitCode: code };
  }

  const pollMs = cfg.pollMs ?? 1500;
  const deadline = Date.now() + 120_000;
  while (Date.now() < deadline) {
    const fresh = await getCellRun({
      apiUrl: cfg.apiUrl,
      workspaceToken: cfg.workspaceToken,
      runId: run.id,
    });
    const status = fresh.run?.status;
    if (status === "succeeded" || status === "failed" || status === "cancelled") {
      console.log("final status:", status, "compileHash:", fresh.run?.compileHash);
      return { run: fresh.run, invoke, exitCode: status === "succeeded" ? 0 : 1 };
    }
    await new Promise((r) => setTimeout(r, pollMs));
  }
  console.warn("Timed out waiting for terminal status; check Console → Runs");
  return { run, invoke, exitCode: 0 };
}