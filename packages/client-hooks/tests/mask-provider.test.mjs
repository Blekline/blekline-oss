import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyMaskCatalogToPolicy,
  defaultMaskPlacementForBackend,
  maskPlacementStatus,
  parseMaskPlacement,
  parseMaskProvider,
} from "../lib/mask-provider.mjs";

describe("mask-provider", () => {
  it("parses placement and provider ids", () => {
    assert.equal(parseMaskPlacement("blekline_hosted_azure"), "blekline_hosted_azure");
    assert.equal(parseMaskPlacement("bedrock_comprehend"), "bedrock_comprehend");
    assert.equal(parseMaskPlacement("azure"), null);
    assert.equal(parseMaskProvider("azure_language"), "azure_language");
    assert.equal(parseMaskProvider("hosted"), null);
  });

  it("defaults placement from mask backend", () => {
    assert.equal(defaultMaskPlacementForBackend("hosted"), "blekline_hosted_azure");
    assert.equal(defaultMaskPlacementForBackend("sidecar"), "sidecar");
    assert.equal(defaultMaskPlacementForBackend("local"), "contracts_local");
  });

  it("marks bedrock placement as planned", () => {
    assert.equal(maskPlacementStatus("bedrock_comprehend"), "planned");
    assert.equal(maskPlacementStatus("blekline_hosted_azure"), "live");
  });

  it("applyMaskCatalogToPolicy is additive", () => {
    const out = applyMaskCatalogToPolicy({ version: 1, maskBackend: "hosted" }, {
      maskPlacement: "blekline_hosted_azure",
      maskProvider: "azure_language",
    });
    assert.equal(out.maskPlacement, "blekline_hosted_azure");
    assert.equal(out.maskProvider, "azure_language");
  });
});