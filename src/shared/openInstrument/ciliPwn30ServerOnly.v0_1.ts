import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { isAbsolute } from "node:path";
import { CILI_PWN30_SHA256_V0_1, type CausalCrosswalkV0_1 } from "./acquiredFunctionalRelationship.v0_1";
import { materializePinnedGcsSourceV0_1, readPinnedGcsSourceConfigV0_1 } from "./pinnedGcsSourceMaterializer.v0_1";

const CILI_BYTES = 2_124_416;
let cached: { path: string; rows: Promise<ReadonlyMap<string, string>> } | undefined;

async function loadCrosswalk(path: string) {
  const index = new Map<string, string>();
  try {
    const info = await stat(path);
    if (!info.isFile() || info.size !== CILI_BYTES) return index;
    const bytes = await readFile(path);
    if (bytes.length !== CILI_BYTES ||
        createHash("sha256").update(bytes).digest("hex") !== CILI_PWN30_SHA256_V0_1) return index;
    const ambiguous = new Set<string>();
    for (const line of bytes.toString("utf8").split(/\r?\n/u)) {
      const [ili, synset] = line.split("\t");
      if (!ili || !synset || !/^i\d+$/u.test(ili) || !/^\d{8}-v$/u.test(synset)) continue;
      if (index.has(synset) && index.get(synset) !== ili) ambiguous.add(synset);
      index.set(synset, ili);
    }
    for (const synset of ambiguous) index.delete(synset);
  } catch {
    return new Map<string, string>();
  }
  return index;
}

export async function lookupCiliPwn30VerbsV0_1(synsets: readonly string[]): Promise<CausalCrosswalkV0_1[]> {
  if (!synsets.length) return [];
  try {
    let path = process.env.OPEN_INSTRUMENT_CILI_PWN30_PATH;
    if (!path) {
      const { config } = readPinnedGcsSourceConfigV0_1("OPEN_INSTRUMENT_CILI_PWN30");
      if (!config) return [];
      const pinned = await materializePinnedGcsSourceV0_1(config, {
        fileName: "ili-map-pwn30.tab", expectedBytes: CILI_BYTES, expectedSha256: CILI_PWN30_SHA256_V0_1,
      });
      if (pinned.status !== "MATERIALIZED") return [];
      path = pinned.sourcePath;
    }
    if (!isAbsolute(path)) return [];
    if (cached?.path !== path) cached = { path, rows: loadCrosswalk(path) };
    const rows = await cached.rows;
    if (!rows.size) cached = undefined;
    return synsets.slice(0, 8).flatMap((pwnSynset) => {
      const ili = rows.get(pwnSynset);
      return ili ? [{ pwnSynset, ili, sha256: CILI_PWN30_SHA256_V0_1 }] : [];
    });
  } catch {
    return [];
  }
}
