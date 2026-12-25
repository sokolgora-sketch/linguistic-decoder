import type { NativeSeparativeEventToStateReadingV0_1 } from "./nativeSeparativeEventToState.v0_1";
import { z } from "zod";
import {
  analyzeAlbanianAgentiveDefinitionV0_1,
  extractAlbanianInstrumentPurposeV0_1,
  extractAlbanianDefinitionRelationshipV0_1,
} from "./albanianAgentiveDefinitionAnalyzer.v0_1";
import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
} from "./albanianKaikkiExactLexicalSourceIdentity.v0_1";
import {
  ALBANET_SOURCE_FAMILY_ID_V0_1,
  ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1,
  ALBANET_SOURCE_FILE_SHA256_V0_1,
  ALBANET_SOURCE_LICENSE_V0_1,
  ALBANET_SOURCE_REPOSITORY_V0_1,
  ALBANET_SOURCE_REVISION_V0_1,
} from "./albanetSourceIdentity.v0_1";
import { NATIVE_AGENT_OEWN_SHA256_V0_1 } from "./albanianNativeDomainToAgent.v0_1";
import {
  generalizedComparisonLemmasV0_1, generalizedSourceSenseSchemaV0_1, generalizedFormKeyV0_1,
  type GeneralizedSourceSenseV0_1,
} from "./generalizedFunctionalDiscovery.v0_1";

const schemaVersion = "open-instrument.albanian-whole-word-context.v0_1";
const pins = {
  Kaikki: {
    family: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
    sha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
    sourceUrl: ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
  },
  AlbaNet: {
    family: ALBANET_SOURCE_FAMILY_ID_V0_1,
    sha256: ALBANET_SOURCE_FILE_SHA256_V0_1,
    sourceUrl: ALBANET_SOURCE_REPOSITORY_V0_1 + "/tree/" + ALBANET_SOURCE_REVISION_V0_1 + "/wns/als",
    license: ALBANET_SOURCE_LICENSE_V0_1,
  },
} as const;
const strings = z.array(z.string());
// Reject lone surrogates before constructing encoded source locators.
const sourceForm = z.string().min(1).regex(/^[^\uD800-\uDFFF]+$/u);
const ordinal = z.number().int().nonnegative();
const related = z.object({
  form: z.string(),
  entryLocator: z.string(),
  relation: z.enum(["SOURCE_RELATED_FORM", "SOURCE_DERIVED_FORM"]),
  sourceRelationAssertion: z.object({
    assertionScope: z.enum(["SOURCE_RECORD", "SOURCE_SENSE", "UNKNOWN_OR_NULL"]),
    sourceSenseId: z.string().nullable(),
    sourceSenseOrdinal: ordinal.nullable(),
    sourceSenseIdentityStatus: z.enum(["VERIFIED", "UNKNOWN_OR_NULL", "NOT_APPLICABLE"]),
    sourceAssertionOrdinal: ordinal.nullable(),
    reasonCodes: strings,
  }),
});
const grammaticalRelations = z.object({
  participleOf: z.string().nullable(),
  alternativeVerbForm: z.object({ form: z.string(), sourceAssertionOrdinal: ordinal }).nullable(),
}).strict();
const category = z.object({
  name: z.string(), kind: z.string().nullable(), parents: strings, source: z.string().nullable(),
  orig: z.string().nullable(), langcode: z.string().nullable(), _dis: z.string().nullable(),
});
const ipaObservation = z.object({ soundIndex: ordinal, ipa: z.string().nullable(), tags: strings });
const inflection = z.object({
  form: sourceForm, tags: strings, rawTags: strings, headNumber: ordinal.nullable(), sourceOrdinal: ordinal,
});
const antonym = z.object({ form: sourceForm, qualifier: z.string().nullable(), tags: strings, sourceOrdinal: ordinal });
const formLink = z.object({
  form: sourceForm,
  relation: z.enum(["INFLECTED_FORM_OF", "ALTERNATIVE_FORM_OF"]),
  note: z.string().nullable(),
  sourceOrdinal: ordinal,
});
const etymologyLink = z.object({ sourceForm: z.string(), reference: z.string() });
const etymologyTemplate = z.object({ name: z.string(), args: z.record(z.string()), expansion: z.string() });
const factSchema = z.object({
  language: z.literal("Albanian"),
  languageCode: z.literal("sq"),
  sourceRecordId: z.string(),
  entryLocator: z.string(),
  form: sourceForm,
  partOfSpeech: z.string().nullable(),
  sourceSnapshot: z.object({
    sourceFamilyId: z.literal(ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1),
    sha256: z.literal(ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1),
  }),
  ipaObservations: z.array(ipaObservation).optional(),
  inflections: z.array(inflection).optional(),
  antonyms: z.array(antonym).optional(),
  formLinks: z.array(formLink).optional(),
  etymologyText: z.string().nullable().optional(),
  etymologyLinks: z.array(etymologyLink).optional(),
  etymologyTemplates: z.array(etymologyTemplate).optional(),
  senses: z.array(z.object({ senseId: z.string().nullable(), glosses: strings, categories: z.array(category).optional(), synonyms: strings.optional(),
    qualifiedGlosses: strings.optional(), antonyms: z.array(antonym).optional(), formLinks: z.array(formLink).optional(),
    participleOf: z.string().optional(), alternativeVerbForm: grammaticalRelations.shape.alternativeVerbForm.optional() })),
  relatedForms: z.array(related).optional(),
});
const usageSchema = z.object({ tags: strings, exampleOrdinals: z.array(ordinal) }).strict();
type Usage = z.infer<typeof usageSchema>;
const evidenceSchema = z.object({
  family: z.enum(["Kaikki", "AlbaNet"]),
  recordId: z.string(),
  locator: z.string(),
  form: sourceForm,
  partOfSpeech: z.string().nullable(),
  senseId: z.string().nullable(),
  senseOrdinal: ordinal,
  definitions: strings,
  qualifiedGlosses: strings,
  antonyms: z.array(antonym),
  formLinks: z.array(formLink),
  synsetLemmas: strings,
  categories: z.array(category),
  synonyms: strings,
  relatedForms: z.array(related),
  grammaticalRelations,
  usage: usageSchema,
  sourceExamples: strings,
}).strict();
type SenseEvidence = z.infer<typeof evidenceSchema>;
const contextEvidenceSchema = z.object({
  schemaVersion: z.literal(schemaVersion),
  inputForm: z.string(),
  languageCode: z.literal("sq"),
  senses: z.array(z.object({ evidence: evidenceSchema })),
});
const senseKey = (row: { recordId: string; senseOrdinal: number }) => JSON.stringify([row.recordId, row.senseOrdinal]);
const emptyUsage: Usage = { tags: [], exampleOrdinals: [] };

type UsageLookup = (recordId: string, ordinal: number) => Usage | undefined;
function projectKaikki(inputForm: string, facts: readonly unknown[], usage?: UsageLookup) {
  const parsed = facts.flatMap((fact) => {
    const result = factSchema.safeParse(fact);
    return result.success ? [result.data] : [];
  });
  const records = parsed.filter((fact) => {
    const id = `kaikki-albanian-jsonl:word=${encodeURIComponent(fact.form)}:ordinal=`;
    const recordOrdinal = fact.sourceRecordId.slice(id.length);
    return generalizedFormKeyV0_1(fact.form) === generalizedFormKeyV0_1(inputForm) &&
      fact.sourceRecordId.startsWith(id) && /^\d+$/u.test(recordOrdinal) &&
      fact.entryLocator === `jsonl://word/${encodeURIComponent(fact.form)}/match/${recordOrdinal}` &&
      parsed.filter(({ sourceRecordId }) => sourceRecordId === fact.sourceRecordId).length === 1;
  });
  const entries = records.map((fact) => ({
    recordId: fact.sourceRecordId, locator: fact.entryLocator, headword: fact.form, partOfSpeech: fact.partOfSpeech,
    pronunciation: fact.ipaObservations?.filter(({ ipa }) => ipa !== null) ?? [],
    inflections: fact.inflections ?? [],
    formLinks: fact.formLinks ?? [],
    antonyms: fact.antonyms ?? [],
    etymology: fact.etymologyText || fact.etymologyLinks?.length || fact.etymologyTemplates?.length
      ? { text: fact.etymologyText ?? null, links: fact.etymologyLinks ?? [], templates: fact.etymologyTemplates ?? [] }
      : null,
    provenance: pins.Kaikki,
  }));
  const senses = records.flatMap<SenseEvidence>((fact) =>
    fact.senses.map((sense, senseOrdinal) => ({
      family: "Kaikki" as const,
      recordId: fact.sourceRecordId, locator: fact.entryLocator, form: fact.form, partOfSpeech: fact.partOfSpeech,
      senseId: sense.senseId, senseOrdinal, definitions: sense.glosses,
      qualifiedGlosses: sense.qualifiedGlosses ?? [], antonyms: sense.antonyms ?? [],
      formLinks: sense.formLinks ?? [], synsetLemmas: [],
      categories: sense.categories ?? [], synonyms: sense.synonyms ?? [],
      relatedForms: (fact.relatedForms ?? []).filter(({ sourceRelationAssertion: a }) =>
        a.sourceAssertionOrdinal !== null && (
          (a.assertionScope === "SOURCE_RECORD" && a.sourceSenseIdentityStatus === "NOT_APPLICABLE" &&
            a.sourceSenseId === null && a.sourceSenseOrdinal === null) ||
          (a.assertionScope === "SOURCE_SENSE" && a.sourceSenseIdentityStatus === "VERIFIED" &&
            sense.senseId !== null && a.sourceSenseOrdinal === senseOrdinal && a.sourceSenseId === sense.senseId))),
      grammaticalRelations: { participleOf: sense.participleOf ?? null, alternativeVerbForm: sense.alternativeVerbForm ?? null },
      usage: usage?.(fact.sourceRecordId, senseOrdinal) ?? emptyUsage,
      // Kaikki examples stay in the server-only provider. Only their sense-scoped locators cross this boundary.
      sourceExamples: [],
    })),
  );
  return { entries, senses };
}

function albaNetPos(synsetId: string): string | null {
  if (synsetId.endsWith("-n")) return "noun";
  if (synsetId.endsWith("-v")) return "verb";
  if (/-[as]$/u.test(synsetId)) return "adjective";
  if (synsetId.endsWith("-r")) return "adverb";
  return null;
}

type AlbaNetTarget = Readonly<{
  sourceRecordId: string;
  entryLocator: string;
  synsetId: string;
  lemma: string;
  synsetLemmas?: readonly string[];
  definitions: readonly string[];
  examples: readonly string[];
}>;

function projectAlbaNet(inputForm: string, records: readonly AlbaNetTarget[]): SenseEvidence[] {
  return records.flatMap((record) => {
    const lemma = encodeURIComponent(record.lemma);
    if (generalizedFormKeyV0_1(record.lemma) !== generalizedFormKeyV0_1(inputForm) || !/^\d{8}-[nvars]$/u.test(record.synsetId) ||
      record.sourceRecordId !== `${ALBANET_SOURCE_FAMILY_ID_V0_1}:${record.synsetId}:lemma=${lemma}` ||
      record.entryLocator !== `${ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1}#synset=${record.synsetId};lemma=${lemma}` ||
      records.filter((candidate) => candidate.sourceRecordId === record.sourceRecordId).length !== 1) return [];
    return [{
      family: "AlbaNet", recordId: record.sourceRecordId, locator: record.entryLocator, form: record.lemma,
      partOfSpeech: albaNetPos(record.synsetId), senseId: record.synsetId, senseOrdinal: 0,
      definitions: [...record.definitions], qualifiedGlosses: [], antonyms: [], formLinks: [],
      synsetLemmas: (record.synsetLemmas ?? []).filter((lemma) => lemma !== record.lemma),
      categories: [], synonyms: [], relatedForms: [], usage: emptyUsage,
      grammaticalRelations: { participleOf: null, alternativeVerbForm: null },
      sourceExamples: [...record.examples],
    }];
  });
}

function hypothesesForSense(evidence: SenseEvidence, native?: NativeSeparativeEventToStateReadingV0_1) {
  // Keep compatible frames at sense scope. They cannot establish a participant
  // identity or license a consequence for another sense of this word.
  return (native?.alternatives ?? []).flatMap(({ target, claimStatus, action, patient, changedState }) =>
    claimStatus === "EXPLORATORY_HYPOTHESIS" && evidence.family === "AlbaNet" &&
    target.sourceRecordId === evidence.recordId && target.entryLocator === evidence.locator &&
    target.synsetId === evidence.senseId && target.lemma === evidence.form &&
    JSON.stringify(target.definitions) === JSON.stringify(evidence.definitions)
      ? [{ claimStatus, comparisonAction: action, patient, possibleResult: changedState }] : []);
}

export type ComparativeLookup = { senses: GeneralizedSourceSenseV0_1[]; capped: boolean };

function purposeLemma(evidence: SenseEvidence, definition: string) {
  if (evidence.family !== "Kaikki" || evidence.partOfSpeech !== "noun" || !evidence.senseId ||
    !evidence.categories.length || !evidence.synonyms.length || evidence.usage.tags.includes("figuratively") ||
    !/^[a-z]+(?: \([a-z ]+\))?$/u.test(definition)) return;
  return generalizedComparisonLemmasV0_1(definition)[0];
}

export function comparativePurposeLemmasV0_1(context: AlbanianWholeWordContextV0_1) {
  const lemmas = context.senses.flatMap(({ evidence }) =>
    evidence.definitions.flatMap((definition) => purposeLemma(evidence, definition) ?? []));
  return [...new Set(lemmas)].slice(0, 4);
}

// Match the target's topical category against the activity or its result.
// A definition must also explicitly describe use or a material transformation.
function comparativePurpose(evidence: SenseEvidence, glossOrdinal: number, lookup?: ComparativeLookup) {
  const gloss = evidence.definitions[glossOrdinal];
  if (!lookup || typeof lookup.capped !== "boolean") return;
  const lemma = purposeLemma(evidence, gloss);
  if (!lemma) return;
  const matches = lookup.senses.flatMap((source) => {
    const parsed = generalizedSourceSenseSchemaV0_1.safeParse(source);
    if (!parsed.success || source.family !== "OEWN" || source.form !== lemma || source.partOfSpeech !== "noun" ||
      !source.senseId?.startsWith(lemma + "%1:06:") || !/^[a-z]+%1:06:\d{2}::$/u.test(source.senseId) ||
      !/^\d{8}-n$/u.test(source.recordId) || source.locator !== `oewn:2025:${source.recordId}#${source.senseId}` ||
      source.senseOrdinal >= 8 || source.glossOrdinal !== 0) return [];
    const text = source.gloss;
    const use = /^(?:a|an) ([a-z ]+?) (usually )?used for ([a-z]+ing)(?:; [a-z ]+)?$/u.exec(text);
    const process = /^(?:a|an) ([a-z ]+?) for ([a-z]+ing) ([a-z]+) into (?:a |an )?([a-z]+)$/u.exec(text);
    const match = use ?? process;
    if (!match) return [];
    const predicate = use ? match[3] : match[2];
    const topic = use ? predicate.slice(0, -3) : match[4];
    const head = match[1].split(" ").at(-1);
    const category = evidence.categories.find(({ name }) => {
      const terms = name.toLowerCase().match(/[a-z]{4,}/gu) ?? [];
      return terms.some((term) => term === topic || term === topic + "s") &&
        (!use || terms.some((term) => term === head || term === head + "s"));
    });
    if (!category) return [];
    const span = (value: string, start: number) => ({ text: value, start, end: start + value.length });
    const subject = span(match[1], text.indexOf(match[1]));
    const action = span(predicate, text.indexOf(predicate, subject.end));
    const material = process ? span(match[3], text.indexOf(match[3], action.end)) : null;
    const result = material ? span(match[4], text.indexOf(match[4], material.end)) : null;
    return [{
      claimStatus: "EXPLORATORY_HYPOTHESIS" as const,
      target: { family: evidence.family, recordId: evidence.recordId, locator: evidence.locator,
        senseId: evidence.senseId, senseOrdinal: evidence.senseOrdinal, glossOrdinal, gloss, category: category.name },
      comparison: parsed.data,
      // Bind the derived roles to a distinct reference so a changed source ordinal fails replay.
      comparisonOwner: {
        recordId: source.recordId, locator: source.locator, senseId: source.senseId,
        senseOrdinal: source.senseOrdinal, glossOrdinal: source.glossOrdinal,
      },
      archiveSha256: NATIVE_AGENT_OEWN_SHA256_V0_1, lookupCapped: lookup.capped,
      subject, predicate: action, material, result, qualifier: use?.[2]?.trim() ?? null, actor: null,
      purpose: text.slice(subject.end + 1, result?.end ?? action.end),
    }];
  });
  // A capped lookup supplies positive evidence only. It cannot establish uniqueness.
  return matches.length === 1 ? matches[0] : undefined;
}

function organizeSense(evidence: SenseEvidence, comparisons?: ReadonlyMap<string, ComparativeLookup>) {
  const definitionReadings = evidence.definitions.map((definition, glossOrdinal) => {
    const analysis = evidence.family === "AlbaNet" ? analyzeAlbanianAgentiveDefinitionV0_1({
      headword: evidence.form, definitionText: definition, posTag: evidence.partOfSpeech, sourceRowOrdinal: glossOrdinal,
    }) : null;
    const purpose = evidence.family === "AlbaNet" && evidence.partOfSpeech === "noun"
      ? extractAlbanianInstrumentPurposeV0_1(definition)
      : null;
    const lexicalKind = evidence.partOfSpeech === "adj" || evidence.partOfSpeech === "adjective" ? "ADJECTIVE_OR_PROPERTY"
      : evidence.partOfSpeech === "verb" ? "VERBAL_PREDICATE"
      : evidence.partOfSpeech === "noun" || evidence.partOfSpeech === "name" ? "NOMINAL_SENSE" : null;
    const definitionKind = analysis && analysis.classification !== "UNKNOWN_OR_NULL" ? analysis.classification : null;
    // Keep the wording of dependent clauses. Never resolve a pronoun or
    // transfer an object between coordinated predicates.
    const description = purpose ? definition.slice(0, purpose.span.start).replace(/,\s*$/u, "") : null;
    const relation = evidence.family === "Kaikki" && lexicalKind === "NOMINAL_SENSE"
      ? /^([^()]+?)\s+\(((?:which|that|who)\s+[^()]+)\)$/iu.exec(definition) : null;
    const process = definitionKind === "ACTIVITY_OR_PROCESS"
      ? analysis?.evidenceSpan?.text.replace(/^\S+\s+\S+\s+/u, "") : null;
    const clauses = evidence.family === "AlbaNet" ? definition.split(";").map((part) => part.trim()) : [];
    const resultClause = clauses.find((part) => /^[\p{L}\p{M}]+\s+si rezultat (?:i|e|të|së)\s+/iu.test(part));
    const condition = evidence.family === "AlbaNet"
      ? /(?:^|\s)(kur\s+[^;,.!?]+)/iu.exec(definition)?.[1] : null;
    // AlbaNet definitions are Albanian text. Keep this optional reading
    // anchored to the exact sense and gloss already owned by M1.
    const relationship = evidence.family === "AlbaNet" && evidence.partOfSpeech === "noun"
      ? extractAlbanianDefinitionRelationshipV0_1(definition)
      : null;
    const lemma = comparisons && purposeLemma(evidence, definition);
    const comparative = lemma ? comparativePurpose(evidence, glossOrdinal, comparisons?.get(lemma)) : undefined;
    return {
      glossOrdinal,
      ...(comparative ? { comparativePurpose: comparative } : {}),
      ...(relationship ? { functionalRelationship: {
        source: {
          // Keep older optional relationship payloads byte-compatible in replay.
          ...(relationship.interpretation === "RESULT_OF" ? { family: evidence.family } : {}),
          recordId: evidence.recordId, locator: evidence.locator, senseId: evidence.senseId,
          senseOrdinal: evidence.senseOrdinal, glossOrdinal,
        },
        ...relationship,
      } } : {}),
      qualifiers: definition.match(/\([^()]+\)/gu) ?? [],
      understanding: {
        kind: purpose ? "INSTRUMENT_OR_TOOL" : definitionKind ?? lexicalKind,
        basis: purpose || definitionKind || relation || resultClause ? "DEFINITION_ANALYSIS" : lexicalKind ? "GRAMMATICAL_CATEGORY" : null,
        evidenceSpan: analysis?.evidenceSpan ?? null,
        description: description ?? relation?.[1] ?? null,
        property: lexicalKind === "ADJECTIVE_OR_PROPERTY" ? definition : null,
        relation: relation?.[2] ?? null,
        activity: process ?? null,
        role: definitionKind === "HUMAN_AGENT_ROLE" ? analysis?.evidenceSpan?.text ?? null : null,
        instrumentPurpose: purpose,
        condition: condition ?? null,
        resultDescription: resultClause ?? null,
      },
    };
  });
  return {
    evidence, provenance: pins[evidence.family], sourceStatus: "SOURCE_REPORTED_UNREVIEWED_RESEARCH_CANDIDATE" as const,
    definitionReadings, hypotheses: hypothesesForSense(evidence),
  };
}

function assemble(
  inputForm: string,
  entries: ReturnType<typeof projectKaikki>["entries"],
  evidence: readonly SenseEvidence[],
  comparisons?: ReadonlyMap<string, ComparativeLookup>,
) {
  return {
    schemaVersion, inputForm, languageCode: "sq" as const, userDecisionPosture: "user_decides" as const,
    selection: "no_single_winner" as const,
    entries,
    senses: evidence.map((sense) => organizeSense(sense, comparisons)),
  };
}

export type AlbanianWholeWordContextV0_1 = ReturnType<typeof assemble>;

/** Attach component hypotheses after source-only organization. */
export function attachWholeWordSeparativeHypothesesV0_1(
  context: AlbanianWholeWordContextV0_1 | undefined,
  native?: NativeSeparativeEventToStateReadingV0_1,
): AlbanianWholeWordContextV0_1 | undefined {
  if (!context || native?.inputForm !== context.inputForm) return context;
  return {
    ...context,
    senses: context.senses.map((sense) => ({ ...sense, hypotheses: hypothesesForSense(sense.evidence, native) })),
  };
}

export function buildAlbanianWholeWordContextV0_1(input: Readonly<{
  inputForm: string;
  facts: readonly unknown[];
  albaNetTargets: readonly AlbaNetTarget[];
  useBySense?: UsageLookup;
  comparisons?: ReadonlyMap<string, ComparativeLookup>;
}>): AlbanianWholeWordContextV0_1 | undefined {
  const { entries, senses } = projectKaikki(input.inputForm, input.facts, input.useBySense);
  const evidence = [...senses, ...projectAlbaNet(input.inputForm, input.albaNetTargets)];
  return evidence.length || entries.length
    ? assemble(input.inputForm, entries, evidence, input.comparisons)
    : undefined;
}

/** Keep the existing comparison scope and exact per-gloss identity. */
export function wholeWordComparisonSensesV0_1(
  context: AlbanianWholeWordContextV0_1,
  explicitTargetSelection: boolean,
  selectedRecordId?: string,
): GeneralizedSourceSenseV0_1[] {
  return context.senses.flatMap(({ evidence }) => {
    if (evidence.partOfSpeech === "name" || (explicitTargetSelection && evidence.recordId !== selectedRecordId)) return [];
    const partOfSpeech = evidence.family === "AlbaNet" && !["noun", "verb"].includes(evidence.partOfSpeech ?? "")
      ? null : evidence.partOfSpeech;
    return evidence.definitions.flatMap((gloss, glossOrdinal) => (evidence.family === "Kaikki" || gloss.length > 0) && gloss.length <= 1200 ? [{
      family: evidence.family, form: evidence.form, partOfSpeech, recordId: evidence.recordId, locator: evidence.locator,
      senseId: evidence.senseId, senseOrdinal: evidence.senseOrdinal, glossOrdinal, gloss,
    }] : []);
  });
}

function isReplayRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function withoutOptionalReadings(context: unknown): unknown {
  if (!isReplayRecord(context) || !Array.isArray(context.senses)) return context;
  return {
    ...context,
    senses: context.senses.map((sense: unknown) => {
      if (!isReplayRecord(sense) || !Array.isArray(sense.definitionReadings)) return sense;
      return {
        ...sense,
        definitionReadings: sense.definitionReadings.map((reading: unknown) => {
          if (!isReplayRecord(reading)) return reading;
          const base = { ...reading };
          delete base.functionalRelationship;
          delete base.comparativePurpose;
          return base;
        }),
      };
    }),
  };
}

/** Replay only checks payload consistency. It cannot authenticate a server's AlbaNet source bytes. */
export function replayAlbanianWholeWordContextV0_1(
  inputForm: string, supplied: unknown, exactFacts: readonly unknown[],
  native?: NativeSeparativeEventToStateReadingV0_1,
): AlbanianWholeWordContextV0_1 | undefined {
  const parsed = contextEvidenceSchema.safeParse(supplied);
  if (!parsed.success || parsed.data.inputForm !== inputForm) return undefined;
  const source = parsed.data.senses.map(({ evidence }) => evidence);
  const usage = new Map(source.filter((row) => row.family === "Kaikki").map((row) => [senseKey(row), row.usage]));
  const ka = projectKaikki(inputForm, exactFacts, (recordId, senseOrdinal) => usage.get(senseKey({ recordId, senseOrdinal })));
  const alba = projectAlbaNet(inputForm, source.filter((row) => row.family === "AlbaNet").map((row) => ({
    sourceRecordId: row.recordId, entryLocator: row.locator, synsetId: row.senseId ?? "",
    lemma: row.form, synsetLemmas: row.synsetLemmas, definitions: row.definitions, examples: row.sourceExamples,
  })));
  const expected = attachWholeWordSeparativeHypothesesV0_1(assemble(inputForm, ka.entries, [...ka.senses, ...alba]), native);
  if (!expected || !(expected.senses.length || expected.entries.length) ||
    JSON.stringify(withoutOptionalReadings(expected)) !== JSON.stringify(withoutOptionalReadings(supplied))) return undefined;

  // The legacy fields (including every source sense and definition) have
  // matched. Accept each optional reading, including its source owner and
  // original role spans, only when it matches recomputation in that slot.
  // Old payloads and invalid additions retain the base.
  const submitted = supplied as AlbanianWholeWordContextV0_1;
  return {
    ...expected,
    senses: expected.senses.map((sense, i) => ({
      ...sense,
      definitionReadings: sense.definitionReadings.map((reading, j) => {
        const provided = submitted.senses[i].definitionReadings[j];
        const optional = provided.comparativePurpose;
        const comparison = generalizedSourceSenseSchemaV0_1.safeParse(optional?.comparison);
        const derived = comparison.success && typeof optional?.lookupCapped === "boolean"
          ? comparativePurpose(sense.evidence, j, { senses: [comparison.data], capped: optional.lookupCapped })
          : undefined;
        const verified = derived && JSON.stringify(derived) === JSON.stringify(optional)
          ? { ...reading, comparativePurpose: derived } : reading;
        if (verified.functionalRelationship && JSON.stringify(verified.functionalRelationship) ===
          JSON.stringify(provided.functionalRelationship)) return verified;
        const base = { ...verified };
        delete base.functionalRelationship;
        return base;
      }),
    })),
  };
}
