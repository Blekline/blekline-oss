import { z } from "zod";
import { executionTierSchema, workflowNodeKindSchema } from "./execution-routing.js";

export const createCellRunRequestSchema = z.object({
  displayName: z.string().max(120).optional(),
  workflowId: z.string().min(1).max(120).optional(),
  executionTier: executionTierSchema.optional(),
  nodeKind: workflowNodeKindSchema.optional(),
  toolCall: z.boolean().optional(),
  clusterId: z.string().max(120).optional(),
  cellProfileId: z.string().max(120).optional(),
  region: z.string().max(64).optional(),
  modelId: z.string().max(120).optional(),
  idempotencyKey: z.string().min(8).max(128).optional(),
});

export type CreateCellRunRequest = z.infer<typeof createCellRunRequestSchema>;

/** Sensible defaults for a governed act run (matches console Run). */
export const defaultActCellRunRequest: CreateCellRunRequest = {
  executionTier: "act",
  toolCall: true,
};

export const localCellInvokeSchema = z.object({
  image: z.string().min(1),
  env: z.record(z.string(), z.string()),
  compileHash: z.string().min(1),
  intentId: z.string().min(1),
  assignToken: z.string().min(16),
  lifecycleBearer: z.string().min(32),
});

export type LocalCellInvoke = z.infer<typeof localCellInvokeSchema>;