/**
 * Mask placement catalog (where inference runs). Distinct from runtime pipeline
 * `MaskProvider` (`azure` | `fallback_local` | `fast_local`) in mask-pipeline.
 */
export const MASK_PLACEMENT_IDS = [
  "contracts_local",
  "blekline_hosted_azure",
  "sidecar",
  "customer_http",
  "bedrock_comprehend",
] as const;

export type MaskPlacementId = (typeof MASK_PLACEMENT_IDS)[number];

export const MASK_PROVIDER_IDS = [
  "contracts_local",
  "azure_language",
  "bedrock_comprehend",
  "customer_http",
] as const;

export type MaskProviderCatalogId = (typeof MASK_PROVIDER_IDS)[number];

export type MaskBackendPath = "local" | "hosted" | "sidecar";

/** Live on the hosted API today; others stay `planned` until bypass tests ship. */
export const LIVE_MASK_PLACEMENT_IDS: ReadonlySet<MaskPlacementId> = new Set([
  "contracts_local",
  "blekline_hosted_azure",
  "sidecar",
  "bedrock_comprehend",
  "customer_http",
]);

export function isMaskPlacementId(value: string): value is MaskPlacementId {
  return (MASK_PLACEMENT_IDS as readonly string[]).includes(value);
}

export function isMaskProviderCatalogId(value: string): value is MaskProviderCatalogId {
  return (MASK_PROVIDER_IDS as readonly string[]).includes(value);
}

export function defaultMaskPlacementForBackend(backend: MaskBackendPath): MaskPlacementId {
  switch (backend) {
    case "hosted":
      return "blekline_hosted_azure";
    case "sidecar":
      return "sidecar";
    default:
      return "contracts_local";
  }
}

export function defaultMaskProviderForPlacement(placement: MaskPlacementId): MaskProviderCatalogId {
  switch (placement) {
    case "blekline_hosted_azure":
      return "azure_language";
    case "bedrock_comprehend":
      return "bedrock_comprehend";
    case "customer_http":
      return "customer_http";
    case "sidecar":
      return "contracts_local";
    default:
      return "contracts_local";
  }
}

export function maskPlacementStatus(placement: MaskPlacementId): "live" | "planned" {
  return LIVE_MASK_PLACEMENT_IDS.has(placement) ? "live" : "planned";
}