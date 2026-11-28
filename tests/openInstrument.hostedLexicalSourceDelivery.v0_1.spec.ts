/** @jest-environment node */
import { createHash } from "node:crypto";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  materializePinnedGcsSourceV0_1,
  readPinnedGcsSourceConfigV0_1,
} from "@/shared/openInstrument/pinnedGcsSourceMaterializer.v0_1";

const payload = Buffer.from("verified lexical source bytes");
const expectedBytes = payload.length;
const expectedSha256 = createHash("sha256").update(payload).digest("hex");
const generation = "1792925738171231";

describe("optional pinned lexical source delivery", () => {
  let root: string;
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), "pinned-lexical-source-"));
  });
  afterEach(async () => {
    jest.restoreAllMocks();
    await rm(root, { recursive: true, force: true });
  });

  it("distinguishes missing, partial, invalid and complete config", () => {
    const prefix = "OPEN_INSTRUMENT_OEWN_2025";
    jest.replaceProperty(process, "env", {});
    expect(readPinnedGcsSourceConfigV0_1(prefix)).toEqual({ config: null, invalid: false });
    process.env.OPEN_INSTRUMENT_OEWN_2025_GCS_BUCKET = "fixture";
    expect(readPinnedGcsSourceConfigV0_1(prefix)).toEqual({ config: null, invalid: true });
    Object.assign(process.env, {
      OPEN_INSTRUMENT_OEWN_2025_GCS_OBJECT: "pinned.zip",
      OPEN_INSTRUMENT_OEWN_2025_GCS_GENERATION: "latest",
      OPEN_INSTRUMENT_OEWN_2025_MATERIALIZED_ROOT: root,
    });
    expect(readPinnedGcsSourceConfigV0_1(prefix)).toEqual({ config: null, invalid: true });
    process.env.OPEN_INSTRUMENT_OEWN_2025_GCS_GENERATION = generation;
    expect(readPinnedGcsSourceConfigV0_1(prefix)).toEqual({
      config: { bucket: "fixture", object: "pinned.zip", generation, materializedRoot: root },
      invalid: false,
    });
  });

  it("publishes once per resource across concurrent and later calls", async () => {
    const config = { bucket: "fixture", object: "pinned.zip", generation, materializedRoot: root };
    const objectReaderFactory = jest.fn(() => ({
      getMetadata: async () => ({ generation, size: expectedBytes }),
      createReadStream: async function* () { yield payload; },
    }));
    const options = { fileName: "pinned.zip", expectedBytes, expectedSha256, objectReaderFactory };
    const requests = Array.from({ length: 5 }, () => materializePinnedGcsSourceV0_1(config, options));
    expect(requests.every((request) => request === requests[0])).toBe(true);
    await expect(Promise.all(requests)).resolves.toEqual(Array(5).fill({
      status: "MATERIALIZED", sourcePath: join(root, "pinned.zip"), bytes: expectedBytes, sha256: expectedSha256,
    }));
    expect(materializePinnedGcsSourceV0_1(config, options)).toBe(requests[0]);
    expect(objectReaderFactory).toHaveBeenCalledTimes(1);
    expect(objectReaderFactory).toHaveBeenCalledWith(config);
    await expect(readFile(join(root, "pinned.zip"))).resolves.toEqual(payload);
    await expect(readdir(root)).resolves.toEqual(["pinned.zip"]);
  });

  it.each([
    ["denied access", "OBJECT_ACCESS_FAILURE"],
    ["generation mismatch", "OBJECT_GENERATION_MISMATCH"],
    ["byte-length mismatch", "IDENTITY_MISMATCH"],
    ["SHA256 mismatch", "IDENTITY_MISMATCH"],
  ])("keeps %s unavailable without publishing bytes", async (failure, reasonCode) => {
    const config = { bucket: "fixture", object: "pinned.tab", generation, materializedRoot: root };
    const createReadStream = jest.fn(async function* () { yield Buffer.alloc(expectedBytes); });
    await expect(materializePinnedGcsSourceV0_1(config, {
      fileName: "pinned.tab",
      expectedBytes,
      expectedSha256,
      objectReaderFactory: () => ({
        getMetadata: async () => {
          if (failure === "denied access") throw Object.assign(new Error("denied"), { code: 403 });
          return {
            generation: failure === "generation mismatch" ? "123" : generation,
            size: failure === "byte-length mismatch" ? expectedBytes + 1 : expectedBytes,
          };
        },
        createReadStream,
      }),
    })).resolves.toEqual({ status: "UNAVAILABLE", reasonCode });
    expect(createReadStream).toHaveBeenCalledTimes(failure === "SHA256 mismatch" ? 1 : 0);
    await expect(readdir(root)).resolves.toEqual([]);
  });
});
