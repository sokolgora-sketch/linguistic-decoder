import { z } from "zod";
import type { EnglishKaikkiSourceRecordV0_1 } from "./englishKaikkiSourceFamilyAdapter.v0_1";

export const expansionInstrumentComparisonSchemaV0_1 = z.object({
  form: z.string().regex(/^[a-z]{2,32}$/u),
  pos: z.enum(["noun", "verb"]),
  recordId: z.string().min(1).max(240),
  senseId: z.string().min(1).max(360),
  locator: z.string().min(1).max(180),
  gloss: z.string().min(1).max(480),
}).strict().refine(({ recordId, senseId, locator }) => {
  const identity = /^open-instrument\.wiktionary-kaikki-english-lexical-sense\.snapshot\.2026-10-03\.v0_1#jsonl-record-(\d+)#record-sha256-([0-9a-f]{64})$/u.exec(recordId);
  return !!identity && locator === `jsonl://record/${identity[1]};recordSha256=${identity[2]}` &&
    senseId.startsWith(recordId + "#") && /^#sense-[1-9]\d*#source-sense-id-.+$/u.test(senseId.slice(recordId.length));
});

export type ExpansionInstrumentComparisonV0_1 = z.infer<typeof expansionInstrumentComparisonSchemaV0_1>;

const tool = "(?:object|device|tool|implement|instrument)";
const purposePattern = new RegExp(
  "^(?:a|an) (?:[a-z]+ ){0,2}" + tool +
  " (?:(?:designed|used) to ([a-z]+)|(?:used )?for ([a-z]+)ing)" +
  "(?: and [a-z]+)? ((?:a |an |the )?[a-z]+(?: [a-z]+)?)(?=[,.;]| or |$)", "iu",
);

export function expansionInstrumentPurposeV0_1(gloss: string) {
  const match = purposePattern.exec(gloss);
  if (!match) return null;
  return { action: (match[1] ?? match[2])!.toLowerCase(), object: match[3]!.toLowerCase() };
}

function verbNamesInstrument(verb: ExpansionInstrumentComparisonV0_1, instrument: string, purpose: string) {
  const match = new RegExp(
    "(?:^|, )to " + purpose + " with (?:a |an |the )?(?:[a-z]+ ){0,3}" + tool +
    ", especially (?:a |an |the )?" + instrument + "[.]?$", "iu",
  );
  return match.test(verb.gloss);
}

export function matchExpansionInstrumentV0_1(
  action: string, instrument: string, comparisons: readonly ExpansionInstrumentComparisonV0_1[],
) {
  return comparisons.flatMap((noun) => {
    if (noun.pos !== "noun" || noun.form !== instrument) return [];
    const purpose = expansionInstrumentPurposeV0_1(noun.gloss);
    if (!purpose) return [];
    const verb = comparisons.find((row) => row.pos === "verb" && row.form === action &&
      verbNamesInstrument(row, instrument, purpose.action));
    return action === purpose.action || verb ? [{ noun, purpose, verb }] : [];
  });
}

export function projectExpansionInstrumentComparisonsV0_1(records: readonly EnglishKaikkiSourceRecordV0_1[]) {
  const rows = new Map<string, ExpansionInstrumentComparisonV0_1>();
  for (const record of records) for (const sense of record.senses) for (const gloss of sense.glosses ?? []) {
    if (record.pos === "noun" ? !expansionInstrumentPurposeV0_1(gloss) :
      record.pos !== "verb" || !/, especially (?:a |an |the )?[a-z]+[.]?$/iu.test(gloss)) continue;
    const parsed = expansionInstrumentComparisonSchemaV0_1.safeParse({
      form: record.queryForm, pos: record.pos, recordId: record.sourceRecordId,
      senseId: sense.senseId, locator: record.entryLocator, gloss,
    });
    if (parsed.success) rows.set(JSON.stringify(parsed.data), parsed.data);
  }
  return [...rows.values()].slice(0, 8);
}
