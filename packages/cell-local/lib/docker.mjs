import { spawnSync } from "node:child_process";

export function dockerAvailable() {
  const res = spawnSync("docker", ["version", "--format", "{{.Server.Version}}"], {
    encoding: "utf8",
  });
  return res.status === 0;
}

/**
 * @param {object} input
 * @param {string} input.image
 * @param {object} input.invoke - localCellInvoke from create-run API
 */
export function dockerRunLocalCell(input) {
  const inv = input.invoke;
  const envArgs = [
    "-e",
    `BLEKLINE_API_URL=${inv.env.BLEKLINE_API_URL}`,
    "-e",
    `WORKSPACE_ID=${inv.env.WORKSPACE_ID}`,
    "-e",
    `RUN_ID=${inv.env.RUN_ID}`,
    "-e",
    `INTENT_ID=${inv.env.INTENT_ID}`,
    "-e",
    `ASSIGN_TOKEN=${inv.env.ASSIGN_TOKEN}`,
    "-e",
    `COMPILE_HASH=${inv.compileHash}`,
    "-e",
    `BLEKLINE_LIFECYCLE_BEARER=${inv.lifecycleBearer}`,
  ];
  const args = [
    "run",
    "--rm",
    ...envArgs,
    inv.image || input.image,
  ];
  const res = spawnSync("docker", args, { stdio: "inherit" });
  return res.status ?? 1;
}

export function dockerPull(image) {
  const res = spawnSync("docker", ["pull", image], { stdio: "inherit" });
  return res.status ?? 1;
}