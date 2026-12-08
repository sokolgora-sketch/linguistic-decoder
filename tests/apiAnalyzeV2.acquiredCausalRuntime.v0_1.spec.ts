/** @jest-environment node */
import JSZip from "jszip";
import { createReadStream, statSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const localArchive = process.env.OPEN_INSTRUMENT_OEWN_2025_ARCHIVE_PATH;
const pinnedTest = localArchive && process.env.OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH ? test : test.skip;

async function analyze() {
  const { POST } = await import("@/app/api/analyze-v2/route");
  const response = await POST(new Request("http://localhost/api/analyze-v2", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      word: "HAPJE", language: "sq", alphabet: "albanian", mode: "strict", providerExecution: "disabled",
    }),
  }));
  expect(response.status).toBe(200);
  return (await response.json()).motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
}

afterEach(() => {
  jest.dontMock("@/shared/openInstrument/pinnedGcsSourceMaterializer.v0_1");
  jest.dontMock("@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1");
  jest.dontMock("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1");
  jest.restoreAllMocks();
});

pinnedTest("resolves a configured GCS archive for a causal-only request", async () => {
  const root = await mkdtemp(join(tmpdir(), "oe-causal-gcs-"));
  const generation = "1792925738171231";
  const reader = jest.fn(() => ({
    getMetadata: async () => ({ generation, size: statSync(localArchive!).size }),
    createReadStream: () => createReadStream(localArchive!),
  }));
  jest.doMock("@/shared/openInstrument/pinnedGcsSourceMaterializer.v0_1", () => {
    const original = jest.requireActual("@/shared/openInstrument/pinnedGcsSourceMaterializer.v0_1");
    return {
      ...original,
      materializePinnedGcsSourceV0_1: (config: object, options: object) =>
        original.materializePinnedGcsSourceV0_1(config, { ...options, objectReaderFactory: reader }),
    };
  });
  jest.doMock("@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1", () => {
    const original = jest.requireActual("@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1");
    return {
      ...original,
      planComparativePassiveResultProbesV0_1: (...args: unknown[]) => ({
        ...original.planComparativePassiveResultProbesV0_1(...args), lemmas: [],
      }),
      planComparativeCreatedProductProbesV0_1: () => [],
    };
  });
  const compare = jest.fn().mockResolvedValue({ senses: [], capped: false });
  jest.doMock("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1", () => ({
    ...jest.requireActual("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1"),
    lookupOewnDefinitionComparisonsServerOnlyV0_1: compare,
    lookupOewnAgentFramesServerOnlyV0_1: async () => [],
    lookupOewnCognitiveStateFramesServerOnlyV0_1: async () => [],
    lookupOewnCompositionComparisonsServerOnlyV0_1: async () => [],
  }));
  jest.spyOn(globalThis, "fetch").mockRejectedValue(new Error("network forbidden in runtime fixture"));
  jest.replaceProperty(process, "env", {
    ...process.env, OPEN_INSTRUMENT_OEWN_2025_ARCHIVE_PATH: "",
    OPEN_INSTRUMENT_OEWN_2025_GCS_BUCKET: "fixture",
    OPEN_INSTRUMENT_OEWN_2025_GCS_OBJECT: "pinned.zip",
    OPEN_INSTRUMENT_OEWN_2025_GCS_GENERATION: generation,
    OPEN_INSTRUMENT_OEWN_2025_MATERIALIZED_ROOT: root,
  });
  try {
    await jest.isolateModulesAsync(async () => {
      const recursive = await analyze();
      expect(compare).not.toHaveBeenCalled();
      expect(reader).toHaveBeenCalledTimes(1);
      expect(reader).toHaveBeenCalledWith({
        bucket: "fixture", object: "pinned.zip", generation, materializedRoot: root,
      });
      expect(recursive.result.integratedFunctionalReasoning.partialInvestigations)
        .toEqual(expect.arrayContaining([expect.objectContaining({ operation: "ACQUIRED_CAUSAL_ROLE" })]));
    });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 40_000);

pinnedTest("preserves legacy Analyze output on a rejected asynchronous acquisition", async () => {
  const lookup = jest.fn();
  jest.doMock("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1", () => {
    const original = jest.requireActual("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1");
    lookup.mockImplementation(original.lookupOewnAcquiredCausalRolesV0_1);
    return { ...original, lookupOewnAcquiredCausalRolesV0_1: lookup };
  });
  await jest.isolateModulesAsync(async () => {
    const previous = await analyze();
    lookup.mockRejectedValueOnce(new Error("optional acquisition fixture"));
    const after = await analyze();
    expect(lookup).toHaveBeenCalledTimes(2);
    expect(after.input.acquiredCausalEvidence).toBeUndefined();
    const legacy = ({ integratedFunctionalReasoning, ...rest }: typeof previous.result) => ({
      ...rest,
      integratedFunctionalReasoning: {
        ...integratedFunctionalReasoning,
        partialInvestigations: (integratedFunctionalReasoning.partialInvestigations ?? []).filter(
          ({ operation }: { operation: string }) => operation !== "ACQUIRED_CAUSAL_ROLE",
        ),
      },
    });
    expect(previous.input.acquiredCausalEvidence).toHaveLength(2);
    expect(legacy(after.result)).toEqual(legacy(previous.result));
  });
}, 40_000);

pinnedTest("catches a rejected member read inside the verified causal archive", async () => {
  const load = JSZip.loadAsync.bind(JSZip);
  const mock = jest.spyOn(JSZip, "loadAsync").mockImplementationOnce(async (bytes, options) => {
    const zip = await load(bytes, options);
    zip.file("entries-o.json", "{");
    return zip;
  });
  const { lookupOewnAcquiredCausalRolesV0_1 } = await import("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1");
  await expect(lookupOewnAcquiredCausalRolesV0_1(["open"], localArchive!)).resolves.toEqual([]);
  expect(mock).toHaveBeenCalledTimes(1);
}, 40_000);
