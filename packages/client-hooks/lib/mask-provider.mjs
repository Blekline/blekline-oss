/** @typedef {'contracts_local' | 'blekline_hosted_azure' | 'sidecar' | 'customer_http' | 'bedrock_comprehend'} MaskPlacementId */
/** @typedef {'contracts_local' | 'azure_language' | 'bedrock_comprehend' | 'customer_http'} MaskProviderCatalogId */
/** @typedef {import('./mask-backend.mjs').MaskBackend} MaskBackend */

const MASK_PLACEMENTS = new Set([
  "contracts_local",
  "blekline_hosted_azure",
  "sidecar",
  "customer_http",
  "bedrock_comprehend",
]);

const MASK_PROVIDERS = new Set([
  "contracts_local",
  "azure_language",
  "bedrock_comprehend",
  "customer_http",
]);

const LIVE_PLACEMENTS = new Set([
  "contracts_local",
  "blekline_hosted_azure",
  "sidecar",
  "bedrock_comprehend",
  "customer_http",
]);

/**
 * @param {string | null | undefined} raw
 * @returns {MaskPlacementId | null}
 */
export function parseMaskPlacement(raw) {
  const v = String(raw ?? "")
    .trim()
    .toLowerCase();
  return MASK_PLACEMENTS.has(v) ? /** @type {MaskPlacementId} */ (v) : null;
}

/**
 * @param {string | null | undefined} raw
 * @returns {MaskProviderCatalogId | null}
 */
export function parseMaskProvider(raw) {
  const v = String(raw ?? "")
    .trim()
    .toLowerCase();
  return MASK_PROVIDERS.has(v) ? /** @type {MaskProviderCatalogId} */ (v) : null;
}

/**
 * @param {MaskBackend} backend
 * @returns {MaskPlacementId}
 */
export function defaultMaskPlacementForBackend(backend) {
  if (backend === "hosted") return "blekline_hosted_azure";
  if (backend === "sidecar") return "sidecar";
  return "contracts_local";
}

/**
 * @param {MaskPlacementId} placement
 * @returns {'live' | 'planned'}
 */
export function maskPlacementStatus(placement) {
  return LIVE_PLACEMENTS.has(placement) ? "live" : "planned";
}

/**
 * @param {Record<string, unknown>} policy
 * @param {{ maskPlacement?: MaskPlacementId | null; maskProvider?: MaskProviderCatalogId | null }} fields
 */
export function applyMaskCatalogToPolicy(policy, fields) {
  const out = { ...policy };
  if (fields.maskPlacement) out.maskPlacement = fields.maskPlacement;
  if (fields.maskProvider) out.maskProvider = fields.maskProvider;
  return out;
}