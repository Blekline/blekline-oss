#!/usr/bin/env node
/**
 * Example webhook handler body: start a governed act run after a Grok Bot routine fires.
 *
 * Env:
 *   BLEKLINE_WORKSPACE_TOKEN (blw_..., runs:write)
 *   BLEKLINE_WORKFLOW_ID (wf_...)
 *   BLEKLINE_API_URL (optional, default app.blekline.com)
 *
 * Usage:
 *   node trigger-act-run.mjs [idempotency-key]
 */
import { BleklineClient } from "@blekline/client";
import { defaultActCellRunRequest } from "@blekline/contracts";

const token = process.env.BLEKLINE_WORKSPACE_TOKEN;
const workflowId = process.env.BLEKLINE_WORKFLOW_ID;
const baseUrl = process.env.BLEKLINE_API_URL ?? "https://app.blekline.com";

if (!token || !workflowId) {
  console.error("Set BLEKLINE_WORKSPACE_TOKEN and BLEKLINE_WORKFLOW_ID");
  process.exit(1);
}

const idempotencyKey =
  process.argv[2] ?? `grok-bot-routine-${new Date().toISOString().slice(0, 10)}`;

const client = new BleklineClient({
  baseUrl,
  workspaceToken: token,
  metadata: { clientSurface: "sdk" },
});

const result = await client.createCellRun({
  workflowId,
  ...defaultActCellRunRequest,
  displayName: "Grok Bot routine (webhook)",
  idempotencyKey,
});

console.log(JSON.stringify(result, null, 2));