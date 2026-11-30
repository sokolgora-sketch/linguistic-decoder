import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_PRONUNCIATION_AUTHORITY_V0_1,
  createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1,
  type AlbanianKaikkiExactLexicalSourceFactV0_1,
} from "@/shared/openInstrument/albanianKaikkiServerOnlyExactLexicalSource.v0_1";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";

import { buildHeartInstrumentV1 } from "@/v1/heartInstrument.v1";
import { runAnalysisDeterministic } from "@/lib/runAnalysisDeterministic";
import { enginePayloadToAnalysisResult } from "@/shared/analysisAdapter";
import { toMotivationEngineDiscoveryV0_2 } from "@/shared/openInstrument/motivationEngineDiscovery.v0_2";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import {
  buildMotivationEngineDiscoveryServerOnlyV0_1,
} from "@/shared/openInstrument/motivationEngineDiscoveryServerOnly.v0_1";
import {
  adaptEnglishKaikkiJsonlRecordV0_1,
  ENGLISH_KAIKKI_ADAPTER_EXPECTED_SNAPSHOT_IDENTITY_V0_1,
} from "@/shared/openInstrument/englishKaikkiSourceFamilyAdapter.v0_1";
import {
  createEnglishKaikkiServerOnlyExactIndexProviderForSyntheticFixtureV0_1,
  type EnglishKaikkiServerOnlyExactIndexProviderV0_1,
} from "@/shared/openInstrument/englishKaikkiServerOnlyExactIndexProvider.v0_1";
import type { AnalyzeWordResultV1 } from "@/shared/analysisResult.v1";
import { projectNeutralInterpretationNodeV2 } from "@/shared/analyzeWordResult.v2.contract";

const FIXTURE_ROOT = resolve(
  "tests/fixtures/openInstrument/englishKaikkiDeterministicIndexProvider.v0_1",
);

jest.setTimeout(30_000);

const fixtureAdapter = (input: Parameters<typeof adaptEnglishKaikkiJsonlRecordV0_1>[0]) =>
  adaptEnglishKaikkiJsonlRecordV0_1({
    ...input,
    verifiedSnapshot: ENGLISH_KAIKKI_ADAPTER_EXPECTED_SNAPSHOT_IDENTITY_V0_1,
  });

function isKaikkiSourceUrl(value: string | null | undefined): boolean {
  if (!value) return false;
  try {
    const hostname = new URL(value).hostname;
    return hostname === "kaikki.org" || hostname.endsWith(".kaikki.org");
  } catch {
    return false;
  }
}

async function fixtureProvider(): Promise<EnglishKaikkiServerOnlyExactIndexProviderV0_1> {
  return createEnglishKaikkiServerOnlyExactIndexProviderForSyntheticFixtureV0_1({
    fixtureRoot: FIXTURE_ROOT,
    sourcePath: join(FIXTURE_ROOT, "source.jsonl"),
    indexPath: FIXTURE_ROOT,
    adaptRecord: fixtureAdapter,
  });
}

async function analysisFor(word: string, alphabet = "auto"): Promise<AnalyzeWordResultV1> {
  const payload = await runAnalysisDeterministic(word, {
    mode: "strict",
    alphabet,
  });
  return enginePayloadToAnalysisResult(payload);
}

function unavailableProvider(): EnglishKaikkiServerOnlyExactIndexProviderV0_1 {
  const failure = async (query: unknown) => ({
    status: "PROVIDER_CONFIGURATION_FAILURE" as const,
    reasonCode: "PROVIDER_CONFIGURATION_FAILURE",
    queryForm: typeof query === "string" ? query : null,
    records: Object.freeze([]) as readonly [],
  });
  return {
    providerId: "open-instrument.english-kaikki-server-only-exact-index-provider.v0.1",
    runtimeBoundary: "SERVER_ONLY",
    query: failure,
    queryWithMetrics: async (query) => ({
      result: await failure(query),
      metrics: {
        directoryBytesRead: 0,
        postingsBytesRead: 0,
        sourceBytesRead: 0,
        sourceRecordsRecovered: 0,
        adapterRecordsEmitted: 0,
      },
    }),
  };
}

function partiallyFailingProvider(): EnglishKaikkiServerOnlyExactIndexProviderV0_1 {
  const fixtureQuery = async (query: unknown) => {
    if (query === "banana") {
      return {
        status: "MATCHES_FOUND" as const,
        queryForm: "banana",
        records: Object.freeze([]),
      };
    }
    return {
      status: "INDEX_ARTIFACT_FAILURE" as const,
      reasonCode: "INDEX_ARTIFACT_FAILURE",
      queryForm: typeof query === "string" ? query : null,
      records: Object.freeze([]) as readonly [],
    };
  };
  return {
    providerId: "open-instrument.english-kaikki-server-only-exact-index-provider.v0.1",
    runtimeBoundary: "SERVER_ONLY",
    query: fixtureQuery,
    queryWithMetrics: async (query) => ({
      result: await fixtureQuery(query),
      metrics: {
        directoryBytesRead: 0,
        postingsBytesRead: 0,
        sourceBytesRead: 0,
        sourceRecordsRecovered: 0,
        adapterRecordsEmitted: 0,
      },
    }),
  };
}

describe("server-only English Kaikki Discovery integration v0.1", () => {
  it("preserves the Albanian profile path through the server-only seam after spoken projection", async () => {
    const word = "zemër";
    const heart = buildHeartInstrumentV1(word);
    const analysis = await analysisFor(word, "albanian");
    delete analysis.primaryPath;

    const result = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word,
      inputLanguage: "sq",
      inputProfile: "albanian",
      analysis,
      heart,
      profileDerivedVoicePath: ["E", "Ë"],
      provider: unavailableProvider(),
    });

    expect(result.discovery.derivedStructure.voicePath).toEqual(["E", "Ë"]);
    expect(result.discovery.derivedStructure.voicePathSource).toBe("albanian_profile");
    const self = result.discovery.candidates.find((candidate) => candidate.candidateForm === word);
    expect(self?.structuralComparison.inputVoicePath).toEqual(["E", "Ë"]);
  });

  it("projects exact fixture matches through generic Discovery with multiplicity and provenance", async () => {
    const word = "banana";
    const heart = buildHeartInstrumentV1(word);
    const result = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word,
      inputLanguage: "en",
      inputProfile: heart.spokenPronunciation.sourceProfileId,
      analysis: await analysisFor(word),
      heart,
      provider: await fixtureProvider(),
    });

    expect(result.englishProvider).toMatchObject({
      status: "AVAILABLE",
      queryFormsAttempted: expect.any(Number),
      matchQueries: 1,
      lexicalMisses: expect.any(Number),
      failureReasonCodes: [],
    });
    expect(result.targetLexicalSenseLookupV0_1).toMatchObject({
      status: "MATCHES_FOUND",
      reasonCode: null,
    });
    expect(result.targetLexicalSenseLookupV0_1.sourceRecords?.map((record) => ({
      word: record.word,
      partOfSpeech: record.pos,
      senseCount: record.senses.length,
    }))).toEqual([{ word: "Banana", partOfSpeech: "noun", senseCount: 2 }]);
    const english = result.discovery.candidates.filter(
      (candidate) => candidate.candidateLanguage === "English",
    );
    expect(english).toHaveLength(3);
    expect(english.map((candidate) => candidate.candidateGloss)).toEqual([
      "A tropical fruit",
      "A yellow fruit",
      "The plant",
    ]);
    expect(english.every((candidate) => candidate.candidateVoicePath.length === 0)).toBe(true);
    expect(english.every((candidate) =>
      candidate.functionalInterpretation.status === "UNKNOWN_OR_NULL" ||
      candidate.functionalInterpretation.status === "NOT_APPLICABLE_SELF_MATCH",
    )).toBe(true);
    expect(english.every((candidate) =>
      candidate.functionalInterpretation.reason === "INSUFFICIENT_FUNCTIONAL_EVIDENCE" ||
      candidate.functionalInterpretation.reason === "LEXICAL_SELF_MATCH_NOT_FUNCTIONAL_MOTIVATION",
    )).toBe(true);
    expect(english.every((candidate) => candidate.historicalRelation === "not_claimed")).toBe(true);
    expect(english.every((candidate) => candidate.noSingleWinner && candidate.userDecisionPosture === "user_decides")).toBe(true);
    expect(english.every((candidate) => isKaikkiSourceUrl(candidate.sourceFact.sourceUrlOrArchiveRef))).toBe(true);
    expect(english.every((candidate) => candidate.sourceFact.entryLocator?.startsWith("jsonl://record/"))).toBe(true);
  });

  it("keeps an absent English key as a valid lexical miss without erasing the generic Null boundary", async () => {
    const word = "learning";
    const heart = buildHeartInstrumentV1(word);
    const result = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word,
      inputLanguage: "en",
      inputProfile: heart.spokenPronunciation.sourceProfileId,
      analysis: await analysisFor(word),
      heart,
      provider: await fixtureProvider(),
    });

    expect(result.englishProvider).toMatchObject({
      status: "AVAILABLE",
      matchQueries: 0,
      failureReasonCodes: [],
    });
    expect(result.targetLexicalSenseLookupV0_1).toMatchObject({
      status: "LEXICAL_SENSE_SOURCE_NOT_FOUND",
      sourceRecords: [],
    });
    expect(result.discovery.candidates.filter(
      (candidate) => candidate.candidateLanguage === "English",
    )).toEqual([]);
    expect(result.discovery.status).toBe("NO_MATCHES");
    expect(result.discovery.unknownOrNull.reason).toBe("NO_GENERIC_AUTHORIZED_SOURCE_WITNESS");
  });

  it("degrades when the optional provider is unavailable while preserving existing Albanian Discovery", async () => {
    const word = "study";
    const heart = buildHeartInstrumentV1(word);
    const result = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word,
      inputLanguage: "en",
      inputProfile: heart.spokenPronunciation.sourceProfileId,
      analysis: await analysisFor(word),
      heart,
      provider: unavailableProvider(),
    });

    expect(result.englishProvider).toMatchObject({
      status: "UNAVAILABLE",
      failureReasonCodes: ["PROVIDER_CONFIGURATION_FAILURE"],
    });
    expect(result.targetLexicalSenseLookupV0_1).toMatchObject({
      status: "UNAVAILABLE",
      reasonCode: "PROVIDER_CONFIGURATION_FAILURE",
    });
    expect(result.discovery.candidates.filter(
      (candidate) => candidate.candidateLanguage === "English",
    )).toEqual([]);
    expect(result.discovery.candidates.some(
      (candidate) => candidate.sourceFact.sourceId === "reviewed.external.di.knowledge.candidate.v0_1",
    )).toBe(true);
    expect(JSON.stringify(result.discovery)).not.toContain("LEXICAL_SENSE_SOURCE_NOT_FOUND");
  });

  it("discards partial English results after a non-lexical provider failure", async () => {
    const word = "banana";
    const heart = buildHeartInstrumentV1(word);
    const result = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word,
      inputLanguage: "en",
      inputProfile: heart.spokenPronunciation.sourceProfileId,
      analysis: await analysisFor(word),
      heart,
      provider: partiallyFailingProvider(),
    });

    expect(result.englishProvider).toMatchObject({
      status: "UNAVAILABLE",
      failureReasonCodes: ["INDEX_ARTIFACT_FAILURE"],
    });
    expect(result.discovery.candidates.filter(
      (candidate) => candidate.candidateLanguage === "English",
    )).toEqual([]);
  });

  it("keeps the integrated discovery object compatible with the existing UI contract adapter", async () => {
    const word = "banana";
    const heart = buildHeartInstrumentV1(word);
    const discovery = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word,
      inputLanguage: "en",
      inputProfile: heart.spokenPronunciation.sourceProfileId,
      analysis: await analysisFor(word),
      heart,
      provider: await fixtureProvider(),
    });
    const routeLikePayload = {
      word,
      sanitized: word,
      engineVersion: "fixture",
      primaryPath: { voicePath: heart.canonicalSpokenVoicePath },
      candidates: [],
      motivationDiscoveryV0_1: discovery.discovery,
    };

    const vm = adaptAnalysisToTelemetryVM(routeLikePayload);
    expect(vm.readout.word).toBe(word);
    expect(vm.motivationDiscoveryV0_2?.kind).toBe("present");
    if (vm.motivationDiscoveryV0_2?.kind === "present") {
      expect(vm.motivationDiscoveryV0_2.value.candidates).toHaveLength(3);
      expect(vm.motivationDiscoveryV0_2.value.candidates[0]?.candidateLanguage).toBe("English");
    }
  });
});


describe("generalized functional discovery independent of whole-word source availability", () => {
  const word = "RIPUNOJ";
  const fact = (form: string, partOfSpeech: string, gloss: string, physicalRecordOrdinal: number): AlbanianKaikkiExactLexicalSourceFactV0_1 => ({
    form, partOfSpeech, physicalRecordOrdinal,
    language: "Albanian", languageCode: "sq", attestationTruth: "fact",
    sourceStatus: "observed_external_snapshot",
    pronunciationAuthority: ALBANIAN_KAIKKI_LEXICAL_PRONUNCIATION_AUTHORITY_V0_1,
    sourceRecordId: `kaikki-albanian-jsonl:word=${encodeURIComponent(form)}:ordinal=0`,
    entryLocator: `jsonl://word/${encodeURIComponent(form)}/match/0`,
    senses: [{ senseId: null, glosses: [gloss], categories: [] }],
    ipaObservations: [],
    sourceSnapshot: { sourceFamilyId: "synthetic", sourceUrl: "synthetic://fixture", sha256: "0".repeat(64), bytes: 1 },
  });

  it("resolves a component inflection and proposes an interaction without a target record", async () => {
    const word = "DUARTROKAS";
    const source = createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1({
      facts: [fact("duar", "noun", "indefinite nominative/accusative plural of dorë", 0),
        fact("dorë", "noun", "hand", 1), fact("trokas", "verb", "to hit, strike, clap, tap", 2)],
    });
    const queryWithMetrics = jest.fn(source.queryWithMetrics);
    const { discovery } = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word, inputLanguage: "sq", inputProfile: "albanian",
      analysis: await analysisFor(word, "albanian"), heart: buildHeartInstrumentV1(word),
      provider: unavailableProvider(), albanetSourceAdapter: null, lexinSourceAdapter: null,
      albanianLexicalSourceProvider: { ...source, queryWithMetrics },
    });
    const generalized = discovery.albanianLexicalReading.generalizedFunctionalDiscovery;
    expect(discovery.exactLexicalSourceFacts).toEqual([]);
    expect(queryWithMetrics.mock.calls.filter(([form]) => form === "dorë")).toHaveLength(1);
    expect(generalized?.input).toMatchObject({ targets: [], comparisons: [], componentLemmas: [
      { form: "dorë", gloss: "hand" },
    ] });
    expect(generalized?.result.alternatives).toContainEqual(expect.objectContaining({
      targetComparisons: [], direction: { from: 0, to: 1 },
      result: "bring the hands together in a strike, possibly producing a sound as they meet",
      spans: [expect.objectContaining({ surface: "DUAR" }), expect.objectContaining({ surface: "TROKAS" })],
    }));
    const adapted = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: discovery }).motivationDiscoveryV0_2;
    expect(adapted?.kind === "present" && adapted.value.albanianLexicalReading?.generalizedFunctionalDiscovery?.result)
      .toEqual(generalized?.result);
  });

  it.each([true, false])("retains the source Null with repetition evidence present: %s", async (withPrefix) => {
    const work = fact("punoj", "verb", "to work", 0);
    const source = createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1({
      facts: withPrefix ? [work, fact("ri-", "prefix", "again", 1)] : [work],
    });
    const query = jest.fn(source.query);
    const queryWithMetrics = jest.fn(source.queryWithMetrics);
    const { discovery } = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word, inputLanguage: "sq", inputProfile: "albanian",
      analysis: await analysisFor(word, "albanian"), heart: buildHeartInstrumentV1(word),
      provider: unavailableProvider(), albanetSourceAdapter: null, lexinSourceAdapter: null,
      albanianLexicalSourceProvider: { ...source, query, queryWithMetrics },
    });
    expect(discovery.exactLexicalSourceStatus.status).toBe("SOURCE_NOT_FOUND");
    expect(discovery.exactLexicalSourceFacts).toEqual([]);
    expect(discovery.albanianLexicalReading).toMatchObject({ status: "NULL", primarySourceFact: null });
    const generalized = discovery.albanianLexicalReading.generalizedFunctionalDiscovery;
    expect(generalized?.result.alternatives[0]).toMatchObject(withPrefix
      ? { result: "work again", targetComparisons: [] }
      : { functionalStatement: null, components: [null, { contribution: "work" }] });
    expect(generalized?.input.comparisons).toEqual([]);
    expect(query.mock.calls).toEqual([[word]]);
    expect(queryWithMetrics.mock.calls.length).toBeGreaterThanOrEqual(generalized?.result.lookupCount ?? 0);
    expect(new Set(queryWithMetrics.mock.calls.map(([form]) => form)).size).toBe(queryWithMetrics.mock.calls.length);

    const clean = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: discovery }).motivationDiscoveryV0_2;
    expect(clean?.kind).toBe("present");
    if (clean?.kind !== "present") throw new Error("valid discovery did not adapt");
    expect(clean.value.albanianLexicalReading?.generalizedFunctionalDiscovery?.result.inputForm).toBe(word);
    const malformed = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: {
      ...discovery,
      albanianLexicalReading: {
        ...discovery.albanianLexicalReading,
        generalizedFunctionalDiscovery: { ...generalized, result: { winnerClaim: true } },
      },
    } }).motivationDiscoveryV0_2;
    expect(malformed?.kind).toBe("present");
    if (malformed?.kind !== "present") throw new Error("invalid optional reading suppressed valid discovery");
    expect(malformed.value.albanianLexicalReading?.generalizedFunctionalDiscovery).toBeUndefined();
    expect(malformed.value.exactLexicalSourceStatus).toEqual(clean.value.exactLexicalSourceStatus);
  });

  it("emits a bounded recursive chain through the Analyze V2 server projection and client replay", async () => {
    const word = "vendosje";
    const pinnedFact = (form: string, partOfSpeech: string, gloss: string, ordinal: number) => ({
      ...fact(form, partOfSpeech, gloss, ordinal),
      sourceSnapshot: {
        sourceFamilyId: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
        sourceUrl: ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
        sha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
        bytes: ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
      },
    });
    const intermediate = pinnedFact("vendos", "verb", "to put something into a particular place", 1);
    const relation = (form: string, assertionScope: "SOURCE_RECORD" | "SOURCE_SENSE",
      sourceSenseId: string | null, sourceSenseOrdinal: number | null,
      sourceSenseIdentityStatus: "VERIFIED" | "UNKNOWN_OR_NULL" | "NOT_APPLICABLE",
    ) => ({
      form, relation: "SOURCE_DERIVED_FORM" as const, entryLocator: `jsonl://word/${form}`,
      sourceRelationAssertion: {
        assertionScope, sourceSenseId, sourceSenseOrdinal, sourceSenseIdentityStatus,
        sourceAssertionOrdinal: 0, reasonCodes: sourceSenseIdentityStatus === "UNKNOWN_OR_NULL"
          ? ["SOURCE_SENSE_ID_MISSING"] : [],
      },
    });
    const source = createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1({
      facts: [
        pinnedFact("vend", "noun", "a place or location", 0),
        {
          ...intermediate,
          senses: [
            { ...intermediate.senses[0]!, senseId: "placement-action" },
            { ...intermediate.senses[0]!, senseId: "decision-action", glosses: ["to decide"] },
            { ...intermediate.senses[0]!, senseId: null, glosses: ["to fix"] },
          ],
          relatedForms: [
            relation("vendosje", "SOURCE_RECORD", null, null, "NOT_APPLICABLE"),
            relation("vendosje", "SOURCE_SENSE", "placement-action", 0, "VERIFIED"),
            relation("vend", "SOURCE_SENSE", "decision-action", 1, "VERIFIED"),
            relation("vendosje", "SOURCE_SENSE", null, 2, "UNKNOWN_OR_NULL"),
            relation("vendosje", "SOURCE_SENSE", "wrong-owner", 1, "VERIFIED"),
          ],
        },
        pinnedFact("vendosje", "noun", "the act of putting something in a certain place", 2),
      ],
    });
    const { discovery } = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word, inputLanguage: "sq", inputProfile: "albanian",
      analysis: await analysisFor(word, "albanian"), heart: buildHeartInstrumentV1(word),
      provider: unavailableProvider(), albanetSourceAdapter: null, lexinSourceAdapter: null,
      albanianLexicalSourceProvider: source,
    });

    const recursive = discovery.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
    expect(recursive?.result.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(true);
    const owners = recursive?.input.sourceSenses.filter(({ form }) => form === "vendos");
    expect(owners?.map(({ relatedForms }) => relatedForms.map(({ form, sourceRelationAssertion }) =>
      [form, sourceRelationAssertion.sourceSenseIdentityStatus]))).toEqual([
      [["vendosje", "NOT_APPLICABLE"], ["vendosje", "VERIFIED"]],
      [["vendosje", "NOT_APPLICABLE"], ["vend", "VERIFIED"]],
      [["vendosje", "NOT_APPLICABLE"], ["vendosje", "UNKNOWN_OR_NULL"]],
    ]);
    expect(recursive?.result.alternatives.flatMap(({ steps }) => steps)
      .flatMap(({ sourceRelationEvidence }) => sourceRelationEvidence)
      .some(({ assertionScope, sourceSenseId }) => assertionScope === "SOURCE_SENSE" && sourceSenseId === null)).toBe(false);
    const adapted = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: discovery }).motivationDiscoveryV0_2;
    expect(adapted?.kind).toBe("present");
    if (adapted?.kind !== "present") throw new Error("recursive Analyze V2 result did not adapt");
    const adaptedRecursive = adapted.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result;
    expect(adaptedRecursive).toMatchObject({
      schemaVersion: "open-instrument.recursive-functional-embryo-discovery.v0_1",
      inputForm: word,
      status: "SUPPORTED",
      userDecisionPosture: "user_decides",
      automaticInterpretationSelection: "DISABLED",
      interpretationDecisionPolicy: { multipleInterpretationsMayCoexist: true },
    });
    expect(adaptedRecursive?.alternatives).toEqual(recursive?.result.alternatives);
    expect(adaptedRecursive?.voiceInvestigations?.length).toBeGreaterThan(0);
    expect(recursive?.result.integratedFunctionalReasoning).toMatchObject({
      schemaVersion: "open-instrument.integrated-functional-reasoning.v0_1",
      inputForm: word,
      noSingleWinner: true,
      userDecisionPosture: "user_decides",
      automaticInterpretationSelection: "DISABLED",
    });
    expect(adaptedRecursive?.integratedFunctionalReasoning)
      .toEqual(projectNeutralInterpretationNodeV2(recursive?.result.integratedFunctionalReasoning));
    expect(adaptedRecursive?.integratedFunctionalReasoning).toMatchObject({
      interpretationDecisionPolicy: {
        multipleInterpretationsMayCoexist: true,
        automaticInterpretationSelection: "DISABLED",
        interpretationDecisionAuthority: "USER_DECIDES",
      },
    });
    const corrupted = JSON.parse(JSON.stringify(discovery)) as typeof discovery;
    const corruptedResult = corrupted.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery!.result;
    Object.assign(corruptedResult, { voiceInvestigations: [{ explanation: "forged authority" }] });
    const isolated = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: corrupted }).motivationDiscoveryV0_2;
    if (isolated?.kind !== "present") throw new Error("optional Voice corruption suppressed lexical reading");
    expect(isolated.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.alternatives).toEqual(recursive?.result.alternatives);
    expect(isolated.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.voiceInvestigations).toBeUndefined();

    const corruptedIntegration = JSON.parse(JSON.stringify(discovery)) as typeof discovery;
    Object.assign(corruptedIntegration.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery!.result, {
      integratedFunctionalReasoning: { status: "SUPPORTED", connections: [{ fabricatedWinner: true }] },
    });
    const isolatedIntegration = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: corruptedIntegration }).motivationDiscoveryV0_2;
    if (isolatedIntegration?.kind !== "present") throw new Error("optional integration corruption suppressed lexical reading");
    expect(isolatedIntegration.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.alternatives)
      .toEqual(recursive?.result.alternatives);
    expect(isolatedIntegration.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning)
      .toBeUndefined();


    const wireDiscovery = toMotivationEngineDiscoveryV0_2(discovery);
    expect(wireDiscovery).not.toBeNull();
    const wire = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_2: wireDiscovery }).motivationDiscoveryV0_2;
    if (wire?.kind !== "present") throw new Error("neutral Analyze V2 result did not adapt");
    expect(wire.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result)
      .toEqual(adaptedRecursive);

    const malformed = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: {
      ...discovery,
      albanianLexicalReading: {
        ...discovery.albanianLexicalReading,
        recursiveFunctionalEmbryoDiscovery: { ...recursive, result: { winnerClaim: true } },
      },
    } }).motivationDiscoveryV0_2;
    expect(malformed?.kind).toBe("present");
    if (malformed?.kind !== "present") throw new Error("malformed optional result suppressed valid discovery");
    expect(malformed.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery).toBeUndefined();
    expect(malformed.value.exactLexicalSourceStatus).toEqual(adapted.value.exactLexicalSourceStatus);

    const withoutComparisons = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word, inputLanguage: "sq", inputProfile: "albanian",
      analysis: await analysisFor(word, "albanian"), heart: buildHeartInstrumentV1(word),
      provider: unavailableProvider(), albanetSourceAdapter: null, lexinSourceAdapter: null,
      albanianLexicalSourceProvider: {
        ...source,
        findExpansionPairs: async () => { throw new Error("comparison index unavailable"); },
      },
    });
    expect(withoutComparisons.discovery.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery).toEqual(recursive);
    expect(withoutComparisons.discovery.albanianLexicalReading.generalizedFunctionalDiscovery)
      .toEqual(discovery.albanianLexicalReading.generalizedFunctionalDiscovery);
  });
});
