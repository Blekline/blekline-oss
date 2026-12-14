#!/usr/bin/env node
/**
 * Post-build checks for public act-cell-local image (layer list + OCI labels).
 *
 * Usage:
 *   node scripts/verify-act-cell-local-image.mjs
 *   node scripts/verify-act-cell-local-image.mjs --image ghcr.io/blekline/act-cell-local:latest
 *   node scripts/verify-act-cell-local-image.mjs --image ghcr.io/blekline/act-cell-local:test --skip-pull
 */
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const imageIdx = args.indexOf("--image");
const skipPull = args.includes("--skip-pull");
const image =
  (imageIdx >= 0 ? args[imageIdx + 1] : null)?.trim() ||
  process.env.BLEKLINE_ACT_CELL_LOCAL_IMAGE?.trim() ||
  "ghcr.io/blekline/act-cell-local:latest";

const forbiddenPath = /\b(webapp|extension|marketing|docs\/outreach|enterprise-private|PRODUCTION_LAUNCH)\b/i;
const errors = [];

function run(cmd, cmdArgs) {
  const r = spawnSync(cmd, cmdArgs, { encoding: "utf8" });
  if (r.status !== 0) {
    throw new Error(r.stderr || r.stdout || `${cmd} failed`);
  }
  return (r.stdout || "").trim();
}

if (!skipPull) {
  try {
    run("docker", ["pull", image]);
  } catch (e) {
    console.error(`verify-act-cell-local-image: pull failed for ${image}`);
    console.error(e.message || e);
    process.exit(1);
  }
}

const listing = run("docker", ["run", "--rm", "--entrypoint", "find", image, "/", "-maxdepth", "2", "-type", "f"]);
for (const line of listing.split("\n").filter(Boolean)) {
  if (forbiddenPath.test(line)) {
    errors.push(`forbidden path in image: ${line}`);
  }
}

if (!listing.includes("/local-runner.sh")) {
  errors.push("missing /local-runner.sh in image");
}

const inspect = JSON.parse(run("docker", ["inspect", image]))[0];
const labels = inspect?.Config?.Labels ?? {};
const source = labels["org.opencontainers.image.source"] || "";
const buildUrl = labels["org.opencontainers.image.url"] || "";
if (!source.includes("Blekline/act-cell-local")) {
  errors.push(
    `org.opencontainers.image.source must reference Blekline/act-cell-local (got: ${source || "(missing)"})`,
  );
}
if (!buildUrl.includes("blekline-oss")) {
  errors.push(
    `org.opencontainers.image.url must reference blekline-oss Dockerfile (got: ${buildUrl || "(missing)"})`,
  );
}

if (errors.length) {
  console.error("verify-act-cell-local-image FAILED:\n");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`verify-act-cell-local-image OK (${image}, source=${source})`);