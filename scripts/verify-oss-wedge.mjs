#!/usr/bin/env node
/**
 * E17: minimal OSS wedge checks (init + cell-local help). Does not sync oss/.
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function runNode(script, args = []) {
  const res = spawnSync(process.execPath, [script, ...args], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (res.status !== 0) {
    console.error(res.stderr || res.stdout);
    process.exit(res.status ?? 1);
  }
  return res.stdout;
}

const cellLocalCli = join(root, "packages/cell-local/cli.mjs");
const initCli = join(root, "packages/init/init.mjs");

if (!existsSync(cellLocalCli)) {
  console.error("verify:oss-wedge: missing packages/cell-local/cli.mjs");
  process.exit(1);
}
if (!existsSync(initCli)) {
  console.error("verify:oss-wedge: missing packages/init/init.mjs");
  process.exit(1);
}

runNode(cellLocalCli, ["--help"]);
runNode(initCli, ["--help"]);

console.log("verify:oss-wedge: ok");