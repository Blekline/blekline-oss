#!/usr/bin/env node
import { doctor } from "./lib/doctor.mjs";
import { dockerPull } from "./lib/docker.mjs";
import { readConfig, requireConfig } from "./lib/config.mjs";
import { runLocalCell } from "./lib/run.mjs";

const USAGE = `blekline-cell — local act cell runner

Usage:
  blekline-cell run [--dry-run] [--no-docker]
  blekline-cell pull
  blekline-cell doctor
  blekline-cell --help

Environment:
  BLEKLINE_WORKSPACE_TOKEN   Workspace token (runs:write)
  BLEKLINE_WORKFLOW_ID       wf_… from Console
  BLEKLINE_API_URL           Default https://app.blekline.com
  BLEKLINE_ACT_CELL_LOCAL_IMAGE  Runner image override
`;

function hasFlag(argv, flag) {
  return argv.includes(flag);
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.length === 0 || hasFlag(argv, "-h") || hasFlag(argv, "--help")) {
    console.log(USAGE.trim());
    process.exit(0);
  }
  const cmd = argv[0];
  if (cmd === "doctor") {
    process.exit(await doctor());
  }
  if (cmd === "pull") {
    const { image } = readConfig();
    process.exit(dockerPull(image));
  }
  if (cmd === "run") {
    const cfg = requireConfig(readConfig());
    try {
      const result = await runLocalCell({
        ...cfg,
        dryRun: hasFlag(argv, "--dry-run"),
        noDocker: hasFlag(argv, "--no-docker"),
      });
      process.exit(result.exitCode);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("run failed:", msg);
      process.exit(1);
    }
  }
  console.error(`Unknown command: ${cmd}\n\n${USAGE.trim()}`);
  process.exit(1);
}

main();