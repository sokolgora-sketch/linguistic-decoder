/** @jest-environment node */
import { createReadStream } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Storage } from "@google-cloud/storage";
import {
  lookupExpansionInstrumentProjectionV0_1 as lookup,
  parseExpansionInstrumentProjectionV0_1 as parse,
} from "@/shared/openInstrument/expansionInstrumentProjectionServerOnly.v0_1";
import { EXPANSION_INSTRUMENT_PROJECTION_IDENTITY_V0_1 as identity } from
  "@/shared/openInstrument/expansionInstrumentProjectionIdentity.v0_1";

const prefix = "OPEN_INSTRUMENT_EXPANSION_INSTRUMENT";
const fixture = process.env[`${prefix}_PATH`];
const pinned = fixture ? test : test.skip;
const originalEnv = process.env;
let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "instrument-projection-"));
  process.env = Object.fromEntries(Object.entries(originalEnv).filter(([key]) => !key.startsWith(prefix)));
});

afterEach(async () => {
  jest.restoreAllMocks();
  process.env = originalEnv;
  await rm(root, { recursive: true, force: true });
});

test("isolates missing sources and rejects an oversized projection", async () => {
  expect(await lookup(["key"])).toBeNull();
  process.env[`${prefix}_PATH`] = join(root, "missing");
  expect(await lookup(["key"])).toBeNull();
  expect(parse(" ".repeat(identity.bytes + 1))).toBeNull();
});

pinned("accepts the pinned artifact and rejects wrong version, malformed rows and wrong hash", async () => {
  const text = await readFile(fixture!, "utf8");
  expect(parse(text)?.size).toBe(identity.formCount);
  expect(parse(text.replace("projection.v0_1", "projection.v0_2"))).toBeNull();
  expect(parse(text.replace("\n{", "\n["))).toBeNull();
  const wrongHash = join(root, "wrong-hash");
  const altered = text.replace("An object designed to open and close a lock", "An object designed to open and close a door");
  expect(altered).not.toBe(text);
  expect(parse(altered)?.size).toBe(identity.formCount);
  await writeFile(wrongHash, altered);
  process.env[`${prefix}_PATH`] = wrongHash;
  expect(await lookup(["key"])).toBeNull();
  process.env[`${prefix}_PATH`] = fixture!;
  expect(await lookup(["key"])).toEqual(parse(text)?.get("key"));
  expect(await lookup(["zzzzzzzzz"])).toEqual([]);
});

pinned("coalesces concurrent GCS initialization and rejects a mismatched generation", async () => {
  const metadata = jest.fn().mockResolvedValue([{ generation: "12345", size: String(identity.bytes) }]);
  const stream = jest.fn(() => createReadStream(fixture!));
  const file = jest.fn(() => ({ getMetadata: metadata, createReadStream: stream }));
  const spy = jest.spyOn(Storage.prototype, "bucket").mockImplementation(() =>
    Object.assign(Object.create(null), { file }));
  Object.assign(process.env, {
    [`${prefix}_GCS_BUCKET`]: "fixture",
    [`${prefix}_GCS_OBJECT`]: "projection.jsonl",
    [`${prefix}_GCS_GENERATION`]: "12345",
    [`${prefix}_MATERIALIZED_ROOT`]: root,
  });
  const expected = parse(await readFile(fixture!, "utf8"))?.get("key");
  expect(await Promise.all(Array.from({ length: 5 }, () => lookup(["key"])))).toEqual(Array(5).fill(expected));
  expect(spy).toHaveBeenCalledWith("fixture");
  expect(file).toHaveBeenCalledWith("projection.jsonl", { generation: "12345" });
  expect(metadata).toHaveBeenCalledTimes(1);
  expect(stream).toHaveBeenCalledTimes(1);
  process.env[`${prefix}_GCS_GENERATION`] = "12346";
  expect(await lookup(["key"])).toBeNull();
  expect(metadata).toHaveBeenCalledTimes(2);
  expect(stream).toHaveBeenCalledTimes(1);
});
