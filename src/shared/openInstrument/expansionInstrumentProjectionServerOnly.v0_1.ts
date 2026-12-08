import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { isAbsolute } from "node:path";
import {
  expansionInstrumentComparisonSchemaV0_1,
  type ExpansionInstrumentComparisonV0_1,
} from "./expansionInstrumentEvidence.v0_1";
import { EXPANSION_INSTRUMENT_PROJECTION_IDENTITY_V0_1 as identity } from "./expansionInstrumentProjectionIdentity.v0_1";
import { materializePinnedGcsSourceV0_1, readPinnedGcsSourceConfigV0_1 } from "./pinnedGcsSourceMaterializer.v0_1";

const PREFIX = "OPEN_INSTRUMENT_EXPANSION_INSTRUMENT";
type Lookup = ReadonlyMap<string, readonly ExpansionInstrumentComparisonV0_1[]>;
let cached: { key: string; table: Promise<Lookup | null> } | undefined;

export function parseExpansionInstrumentProjectionV0_1(text: string): Lookup | null {
  if (Buffer.byteLength(text) !== identity.bytes) return null;
  const lines = text.split("\n");
  if (lines.pop() !== "" || lines.length !== identity.rowCount + 1) return null;
  const { bytes: _bytes, sha256: _sha256, ...manifest } = identity;
  if (lines.shift() !== JSON.stringify(manifest)) return null;
  const table = new Map<string, ExpansionInstrumentComparisonV0_1[]>();
  const seen = new Set<string>();
  let previous = "";
  try {
    for (const line of lines) {
      const row = expansionInstrumentComparisonSchemaV0_1.safeParse(JSON.parse(line));
      if (!row.success || row.data.form < previous) return null;
      const key = JSON.stringify(row.data);
      if (seen.has(key)) return null;
      seen.add(key);
      const bucket = table.get(row.data.form) ?? [];
      if (bucket.length === 8) return null;
      bucket.push(row.data);
      table.set(row.data.form, bucket);
      previous = row.data.form;
    }
  } catch {
    return null;
  }
  return table.size === identity.formCount ? table : null;
}

async function load(path: string): Promise<Lookup | null> {
  if (!isAbsolute(path)) return null;
  const info = await stat(path);
  if (!info.isFile() || info.size !== identity.bytes) return null;
  const bytes = await readFile(path);
  if (bytes.length !== identity.bytes ||
      createHash("sha256").update(bytes).digest("hex") !== identity.sha256) return null;
  return parseExpansionInstrumentProjectionV0_1(bytes.toString("utf8"));
}

/** Null means unavailable. An empty array is a verified miss. */
export async function lookupExpansionInstrumentProjectionV0_1(
  lemmas: readonly string[],
): Promise<ExpansionInstrumentComparisonV0_1[] | null> {
  if (!lemmas.length) return [];
  const local = process.env[`${PREFIX}_PATH`];
  const config = local ? null : readPinnedGcsSourceConfigV0_1(PREFIX).config;
  if (!local && !config) return null;
  const key = local ?? JSON.stringify(config);
  if (cached?.key !== key) {
    cached = { key, table: (async () => {
      if (local) return load(local);
      if (!config) return null;
      const source = await materializePinnedGcsSourceV0_1(config, {
        fileName: "expansion-instrument-projection.v0_1.jsonl",
        expectedBytes: identity.bytes, expectedSha256: identity.sha256,
      });
      return source.status === "MATERIALIZED" ? load(source.sourcePath) : null;
    })().catch(() => null) };
  }
  const table = await cached.table;
  return table ? lemmas.slice(0, 2).flatMap((lemma) => table.get(lemma) ?? []) : null;
}
