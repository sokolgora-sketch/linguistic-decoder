import { createHash, randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, open, readdir, rename, rm, stat } from "node:fs/promises";
import { isAbsolute, join } from "node:path";

import { Storage } from "@google-cloud/storage";

type MaterializationPhaseV0_1 =
  | "metadata_verification"
  | "download_hash_and_temporary_write"
  | "file_synchronization"
  | "disk_sha256_verification";

export type PinnedGcsSourceUnavailableReasonCodeV0_1 =
  | "OBJECT_GENERATION_MISMATCH"
  | "OBJECT_ACCESS_FAILURE"
  | "IDENTITY_MISMATCH"
  | "MATERIALIZATION_FAILURE"
  | "DOWNLOAD_FAILURE";

const STALE_TEMP_MAX_AGE_MS_V0_1 = 24 * 60 * 60 * 1000;

export type PinnedGcsSourceDeliveryConfigV0_1 = Readonly<{
  bucket: string;
  object: string;
  generation: string;
  materializedRoot: string;
}>;

export type PinnedGcsSourceObjectReaderV0_1 = Readonly<{
  getMetadata: () => Promise<Readonly<{
    generation: string | number | undefined;
    size: string | number | undefined;
  }>>;
  createReadStream: () => AsyncIterable<Uint8Array>;
}>;

export type PinnedGcsSourceObjectReaderFactoryV0_1 = (
  config: PinnedGcsSourceDeliveryConfigV0_1,
) => PinnedGcsSourceObjectReaderV0_1;

export type PinnedGcsSourceFileHandleV0_1 = Pick<
  Awaited<ReturnType<typeof open>>,
  "write" | "sync" | "close"
>;

export type PinnedGcsSourceFileHandleFactoryV0_1 = (
  path: string,
) => Promise<PinnedGcsSourceFileHandleV0_1>;

type MaterializationResultV0_1 = Readonly<
  | {
      status: "MATERIALIZED";
      sourcePath: string;
      bytes: number;
      sha256: string;
    }
  | {
      status: "UNAVAILABLE";
      reasonCode: PinnedGcsSourceUnavailableReasonCodeV0_1;
    }
>;

export type PinnedGcsMaterializationOptionsV0_1 = Readonly<{
  expectedBytes: number;
  expectedSha256: string;
  fileName: string;
  objectReaderFactory?: PinnedGcsSourceObjectReaderFactoryV0_1;
  fileHandleFactory?: PinnedGcsSourceFileHandleFactoryV0_1;
  beforeDiskVerification?: (path: string) => Promise<void> | void;
  diagnosticContext?: Readonly<{
    beginPhase: (phase: MaterializationPhaseV0_1) => bigint;
    endPhase: (phase: MaterializationPhaseV0_1, startedAtNs: bigint) => void;
  }>;
}>;

const materializationPromisesV0_1 = new Map<
  string,
  Promise<MaterializationResultV0_1>
>();

export function readPinnedGcsSourceConfigV0_1(prefix: string): Readonly<{
  config: PinnedGcsSourceDeliveryConfigV0_1 | null;
  invalid: boolean;
}> {
  const [bucket, object, generation, materializedRoot] =
    ["GCS_BUCKET", "GCS_OBJECT", "GCS_GENERATION", "MATERIALIZED_ROOT"].map(
      (suffix) => (process.env[`${prefix}_${suffix}`] ?? "").normalize("NFC").trim(),
    );
  if (![bucket, object, generation, materializedRoot].some(Boolean)) {
    return { config: null, invalid: false };
  }
  if (!bucket || !object || !generation || !materializedRoot ||
      !/^\d+$/.test(generation) || !isAbsolute(materializedRoot)) {
    return { config: null, invalid: true };
  }
  return { config: { bucket, object, generation, materializedRoot }, invalid: false };
}

function errorCodeV0_1(error: unknown): number | string | undefined {
  if (!error || typeof error !== "object") return undefined;
  const value = (error as { code?: unknown }).code;
  return typeof value === "number" || typeof value === "string" ? value : undefined;
}

function metadataFailureReasonV0_1(error: unknown): PinnedGcsSourceUnavailableReasonCodeV0_1 {
  const code = errorCodeV0_1(error);
  if (code === 404 || code === "404") return "OBJECT_GENERATION_MISMATCH";
  return "OBJECT_ACCESS_FAILURE";
}

function createGoogleCloudStorageObjectReaderV0_1(
  config: PinnedGcsSourceDeliveryConfigV0_1,
): PinnedGcsSourceObjectReaderV0_1 {
  const storage = new Storage({ retryOptions: { autoRetry: false, maxRetries: 0 } });
  const file = storage.bucket(config.bucket).file(config.object, {
    generation: config.generation,
  });

  return Object.freeze({
    getMetadata: async () => {
      const [metadata] = await file.getMetadata();
      return Object.freeze({
        generation: metadata.generation,
        size: metadata.size,
      });
    },
    createReadStream: () => file.createReadStream({ validation: false }),
  });
}

async function cleanupStaleTemporaryFilesV0_1(root: string, temporaryPrefix: string): Promise<void> {
  const entries = await readdir(root, { withFileTypes: true });
  const cutoff = Date.now() - STALE_TEMP_MAX_AGE_MS_V0_1;
  await Promise.all(
    entries
      .filter((entry) => entry.isFile() && entry.name.startsWith(temporaryPrefix))
      .map(async (entry) => {
        const path = join(root, entry.name);
        try {
          const details = await stat(path);
          if (details.mtimeMs < cutoff) await rm(path, { force: true });
        } catch {
          // A concurrent cleanup or instance termination may have removed it.
        }
      }),
  );
}

async function materializeOnceV0_1(
  config: PinnedGcsSourceDeliveryConfigV0_1,
  options: PinnedGcsMaterializationOptionsV0_1,
): Promise<MaterializationResultV0_1> {
  const expectedBytes = options.expectedBytes;
  const expectedSha256 = options.expectedSha256;
  const diagnosticContext = options.diagnosticContext;
  let metadata: Readonly<{ generation: string | number | undefined; size: string | number | undefined }>;
  const metadataPhaseStartedAtNs = diagnosticContext?.beginPhase("metadata_verification");

  let objectReader: PinnedGcsSourceObjectReaderV0_1;
  try {
    objectReader = (options.objectReaderFactory ?? createGoogleCloudStorageObjectReaderV0_1)(config);
    metadata = await objectReader.getMetadata();
    if (String(metadata.generation ?? "") !== config.generation) {
      return Object.freeze({
        status: "UNAVAILABLE" as const,
        reasonCode: "OBJECT_GENERATION_MISMATCH" as const,
      });
    }

    if (Number(metadata.size) !== expectedBytes) {
      return Object.freeze({
        status: "UNAVAILABLE" as const,
        reasonCode: "IDENTITY_MISMATCH" as const,
      });
    }
  } catch (error) {
    return Object.freeze({
      status: "UNAVAILABLE" as const,
      reasonCode: metadataFailureReasonV0_1(error),
    });
  } finally {
    if (metadataPhaseStartedAtNs !== undefined) {
      diagnosticContext?.endPhase("metadata_verification", metadataPhaseStartedAtNs);
    }
  }

  const targetPath = join(config.materializedRoot, options.fileName);
  const temporaryPrefix = `.${options.fileName}.tmp-`;
  const temporaryPath = join(
    config.materializedRoot,
    `${temporaryPrefix}${process.pid}-${randomUUID()}`,
  );
  let temporaryHandle: PinnedGcsSourceFileHandleV0_1 | null = null;

  try {
    await mkdir(config.materializedRoot, { recursive: true, mode: 0o700 });
    await cleanupStaleTemporaryFilesV0_1(config.materializedRoot, temporaryPrefix);
    const openFileHandle =
      options.fileHandleFactory ?? ((path: string) => open(path, "wx", 0o600));
    temporaryHandle = await openFileHandle(temporaryPath);
    const hash = createHash("sha256");
    let streamByteCount = 0;
    let persistedByteCount = 0;

    const downloadPhaseStartedAtNs = diagnosticContext?.beginPhase(
      "download_hash_and_temporary_write",
    );
    try {
      for await (const chunk of objectReader.createReadStream()) {
        const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        streamByteCount += bytes.byteLength;
        if (streamByteCount > expectedBytes) {
          return Object.freeze({
            status: "UNAVAILABLE" as const,
            reasonCode: "IDENTITY_MISMATCH" as const,
          });
        }
        hash.update(bytes);
        let offset = 0;
        while (offset < bytes.byteLength) {
          const remaining = bytes.byteLength - offset;
          const { bytesWritten } = await temporaryHandle.write(
            bytes,
            offset,
            remaining,
            persistedByteCount,
          );
          if (
            !Number.isInteger(bytesWritten) ||
            bytesWritten <= 0 ||
            bytesWritten > remaining
          ) {
            throw new Error("invalid file write progress");
          }
          offset += bytesWritten;
          persistedByteCount += bytesWritten;
        }
      }
      const incomingSha256 = hash.digest("hex");
      if (
        streamByteCount !== expectedBytes ||
        persistedByteCount !== expectedBytes ||
        incomingSha256 !== expectedSha256
      ) {
        return Object.freeze({
          status: "UNAVAILABLE" as const,
          reasonCode: "IDENTITY_MISMATCH" as const,
        });
      }
    } catch {
      if (persistedByteCount !== streamByteCount) {
        return Object.freeze({
          status: "UNAVAILABLE" as const,
          reasonCode: "MATERIALIZATION_FAILURE" as const,
        });
      }
      return Object.freeze({
        status: "UNAVAILABLE" as const,
        reasonCode: "DOWNLOAD_FAILURE" as const,
      });
    } finally {
      if (downloadPhaseStartedAtNs !== undefined) {
        diagnosticContext?.endPhase(
          "download_hash_and_temporary_write",
          downloadPhaseStartedAtNs,
        );
      }
    }

    try {
      const syncPhaseStartedAtNs = diagnosticContext?.beginPhase("file_synchronization");
      try {
        await temporaryHandle.sync();
        await temporaryHandle.close();
        temporaryHandle = null;
      } finally {
        if (syncPhaseStartedAtNs !== undefined) {
          diagnosticContext?.endPhase("file_synchronization", syncPhaseStartedAtNs);
        }
      }

      const diskPhaseStartedAtNs = diagnosticContext?.beginPhase(
        "disk_sha256_verification",
      );
      let diskByteCount = 0;
      let diskSha256 = "";
      try {
        await options.beforeDiskVerification?.(temporaryPath);
        const diskDetails = await stat(temporaryPath);
        if (diskDetails.size !== expectedBytes) {
          return Object.freeze({
            status: "UNAVAILABLE" as const,
            reasonCode: "IDENTITY_MISMATCH" as const,
          });
        }

        const diskHash = createHash("sha256");
        for await (const chunk of createReadStream(temporaryPath)) {
          const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
          diskByteCount += bytes.byteLength;
          diskHash.update(bytes);
        }
        diskSha256 = diskHash.digest("hex");
        if (diskByteCount !== expectedBytes || diskSha256 !== expectedSha256) {
          return Object.freeze({
            status: "UNAVAILABLE" as const,
            reasonCode: "IDENTITY_MISMATCH" as const,
          });
        }

      } finally {
        if (diskPhaseStartedAtNs !== undefined) {
          diagnosticContext?.endPhase("disk_sha256_verification", diskPhaseStartedAtNs);
        }
      }
      await rename(temporaryPath, targetPath);
      return Object.freeze({
        status: "MATERIALIZED" as const,
        sourcePath: targetPath,
        bytes: diskByteCount,
        sha256: diskSha256,
      });
    } catch {
      return Object.freeze({
        status: "UNAVAILABLE" as const,
        reasonCode: "MATERIALIZATION_FAILURE" as const,
      });
    }

  } catch {
    return Object.freeze({
      status: "UNAVAILABLE" as const,
      reasonCode: "MATERIALIZATION_FAILURE" as const,
    });
  } finally {
    if (temporaryHandle) await temporaryHandle.close().catch(() => undefined);
    await rm(temporaryPath, { force: true }).catch(() => undefined);
  }
}

export function materializePinnedGcsSourceV0_1(
  config: PinnedGcsSourceDeliveryConfigV0_1,
  options: PinnedGcsMaterializationOptionsV0_1,
): Promise<MaterializationResultV0_1> {
  const key = [
    config.bucket, config.object, config.generation, config.materializedRoot,
    options.fileName, options.expectedBytes, options.expectedSha256,
  ].join("\u0000");
  const existing = materializationPromisesV0_1.get(key);
  if (existing) return existing;

  const promise = materializeOnceV0_1(config, options);
  materializationPromisesV0_1.set(key, promise);
  return promise;
}
