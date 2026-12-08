import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { iteratePhysicalRecordsV0_1 } from "./openInstrumentEnglishKaikkiDeterministicIndexBuild.v0_1";
import {
  adaptEnglishKaikkiJsonlRecordV0_1,
  ENGLISH_KAIKKI_ADAPTER_EXPECTED_SNAPSHOT_IDENTITY_V0_1 as snapshot,
  ENGLISH_KAIKKI_SNAPSHOT_ID_V0_1,
} from "../src/shared/openInstrument/englishKaikkiSourceFamilyAdapter.v0_1";
import {
  projectExpansionInstrumentComparisonsV0_1,
  type ExpansionInstrumentComparisonV0_1,
} from "../src/shared/openInstrument/expansionInstrumentEvidence.v0_1";

async function main() {
  const [source, output] = process.argv.slice(2);
  if (!source || !output) throw new Error("Usage: generator <pinned English JSONL> <new projection file>");
  const digest = createHash("sha256");
  const byForm = new Map<string, Map<string, ExpansionInstrumentComparisonV0_1>>();
  let bytes = 0;
  for await (const { recordBytes, recordOrdinal } of iteratePhysicalRecordsV0_1(source)) {
    digest.update(recordBytes);
    bytes += recordBytes.length;
    const raw: unknown = JSON.parse(recordBytes.toString("utf8"));
    const pos = (raw as { pos?: unknown } | null)?.pos;
    if (pos !== "noun" && pos !== "verb") continue;
    const record = adaptEnglishKaikkiJsonlRecordV0_1({ recordBytes, recordOrdinal, verifiedSnapshot: snapshot });
    if (!record.ok) continue;
    for (const row of projectExpansionInstrumentComparisonsV0_1([record.record])) {
      const bucket = byForm.get(row.form) ?? new Map<string, ExpansionInstrumentComparisonV0_1>();
      const key = JSON.stringify(row);
      // The source order is physical ordinal order. Distinct records have
      // distinct identities, so the first eight distinct rows per form suffice.
      if (bucket.size < 8) bucket.set(key, row);
      byForm.set(row.form, bucket);
    }
  }
  if (bytes !== snapshot.byteLength || digest.digest("hex") !== snapshot.sha256) {
    throw new Error("English source snapshot identity mismatch");
  }
  const rows = [...byForm.keys()].sort().flatMap((form) => [...byForm.get(form)!.values()]);
  const manifest = {
    schemaVersion: "open-instrument.expansion-instrument-projection.v0_1",
    source: { snapshotId: ENGLISH_KAIKKI_SNAPSHOT_ID_V0_1, ...snapshot },
    generator: {
      path: "scripts/openInstrumentExpansionInstrumentProjectionBuild.v0_1.ts",
      sha256: createHash("sha256").update(await readFile(process.argv[1]!)).digest("hex"),
    },
    rowCount: rows.length,
    formCount: byForm.size,
    attribution: "English Wiktionary contributors, extracted by Wiktextract and distributed by Kaikki",
    sourceUrl: "https://kaikki.org/dictionary/English/",
    attributionUrl: "https://en.wiktionary.org/",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    notice: "Filtered and grouped projection; selected glosses remain verbatim. Original record and sense identities are retained.",
  };
  const artifact = [JSON.stringify(manifest), ...rows.map((row) => JSON.stringify(row))].join("\n") + "\n";
  await writeFile(output, artifact, { flag: "wx", mode: 0o600 });
  console.log(JSON.stringify({
    ...manifest, bytes: Buffer.byteLength(artifact), sha256: createHash("sha256").update(artifact).digest("hex"),
  }));
}

void main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
