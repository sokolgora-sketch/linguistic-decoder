import { discoverTemplateNominations, lookupInstrumentPurposeObjectEvidenceV0_1 } from "../src/shared/openInstrument/motivationEngineDiscoveryServerOnly.v0_1";
import {
  ALBANIAN_KAIKKI_LEXICAL_PRONUNCIATION_AUTHORITY_V0_1,
  type AlbanianKaikkiExactLexicalSourceFactV0_1,
} from "../src/shared/openInstrument/albanianKaikkiServerOnlyExactLexicalSource.v0_1";
import {
  ALBANET_SOURCE_FAMILY_ID_V0_1, ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1,
} from "../src/shared/openInstrument/albanetSourceIdentity.v0_1";
import {
  buildRecursiveFunctionalEmbryoDiscoveryV0_1,
  composeFunctionalRelationshipsV0_2,
  THREE_STEP_RECURSIVE_REASONING_POLICY,
  MIXED_SOURCE_RECURSIVE_REASONING_POLICY,
  buildIntegratedFunctionalReasoningV0_1,
  exactSourceReference,
  investigateRecursiveVoicesV0_1,
  planRecursiveFunctionalEmbryoDiscoveryV0_1, nominateSourceLinkedShortFormV0_1, planShortFormShapeProbeV0_1,
  planRecursiveContributionUnitsV0_1,
  planComparativeToolCitationV0_1,
  planContextualReferenceFormsV0_1,
  planAlbanianInstrumentPurposeObjectV0_1,
  planComparativeCreatedProductProbesV0_1, projectComparativeCreatedProductSensesV0_1,
  planComparativeActionEventProbesV0_1, projectComparativeActionEventSensesV0_1,
  planComparativePassiveResultProbesV0_1, planPassiveResultVerbLookupV0_1, projectComparativePassiveResultSensesV0_1,
  type RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  type RecursiveFunctionalSourceSenseV0_1,
} from "../src/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";
import { buildAlbanianWholeWordContextV0_1 } from "../src/shared/openInstrument/albanianWholeWordContext.v0_1";
import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1, ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
} from "../src/shared/openInstrument/albanianKaikkiExactLexicalSourceIdentity.v0_1";
import { NATIVE_AGENT_OEWN_SHA256_V0_1 } from "../src/shared/openInstrument/albanianNativeDomainToAgent.v0_1";
import { buildGeneralizedFunctionalDiscoveryV0_1 } from "../src/shared/openInstrument/generalizedFunctionalDiscovery.v0_1";
import { buildIndependentFunctionalCompositionV0_1, type IndependentCompositionInputV0_1 } from "../src/shared/openInstrument/independentFunctionalComposition.v0_1";

function sourceSense(
  form: string,
  partOfSpeech: string,
  gloss: string,
  senseOrdinal = 0,
  glossOrdinal = 0,
  relatedForms: RecursiveFunctionalSourceSenseV0_1["relatedForms"] = [],
): RecursiveFunctionalSourceSenseV0_1 {
  const encoded = encodeURIComponent(form);
  return {
    family: "Kaikki",
    form,
    partOfSpeech,
    recordId: `kaikki-albanian-jsonl:word=${encoded}:ordinal=0`,
    locator: `jsonl://word/${encoded}/match/0`,
    senseId: `${form}-${senseOrdinal}`,
    senseOrdinal,
    glossOrdinal,
    gloss,
    synonyms: [],
    relatedForms,
  };
}

function input(word: string, sourceSenses: RecursiveFunctionalSourceSenseV0_1[]): RecursiveFunctionalEmbryoDiscoveryInputV0_1 {
  const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1(word);
  if (!plan) throw new Error(`No bounded structural plan for ${word}`);
  return { word, spans: [...plan.spans], sourceSenses, sourceLimitsReached: false };
}

describe("recursive functional embryo discovery v0.1", () => {
  describe("explicit three-transition reasoning policy", () => {
    const word = "RIBALKOSJE";
    const senses = [
      sourceSense("balk", "noun", "location"),
      sourceSense("balkos", "verb", "to decide"),
      sourceSense("balkos", "verb", "to position", 1),
      sourceSense("ribalkos", "verb", "to move around"),
      sourceSense("ribalkos", "verb", "to displace", 1),
      sourceSense("ribalkosje", "noun", "displacement"),
    ];
    const build = (sourceSenses: RecursiveFunctionalSourceSenseV0_1[]) =>
      buildRecursiveFunctionalEmbryoDiscoveryV0_1({
        ...input(word, sourceSenses), reasoningPolicy: THREE_STEP_RECURSIVE_REASONING_POLICY,
      })!;

    test("keeps a supported three-transition path when competing source pairs exhaust the budget", () => {
      const otherSenses = senses.filter(({ senseOrdinal }) => senseOrdinal === 0).flatMap((sense, formIndex) =>
        Array.from({ length: 24 }, (_, ordinal): RecursiveFunctionalSourceSenseV0_1 => {
          const id = String(10000000 + formIndex * 24 + ordinal) + (sense.partOfSpeech === "verb" ? "-v" : "-n");
          return {
            ...sense, family: "AlbaNet", gloss: "an unrelated interpretation", senseId: id, senseOrdinal: ordinal,
            recordId: `${ALBANET_SOURCE_FAMILY_ID_V0_1}:${id}:lemma=${sense.form}`,
            locator: `${ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1}#synset=${id};lemma=${sense.form}`,
          };
        }));
      const expanded = [...otherSenses, ...senses];
      const prior = build(expanded);
      expect(prior.metrics.sensePairsCompared).toBe(640);
      expect(prior.alternatives.some(({ steps }) => steps.length === 3)).toBe(false);
      const request = { ...input(word, expanded), reasoningPolicy: MIXED_SOURCE_RECURSIVE_REASONING_POLICY };
      const actual = buildRecursiveFunctionalEmbryoDiscoveryV0_1(request)!;
      expect(actual.metrics.sensePairsCompared).toBe(640);
      const chain = actual.alternatives.find(({ steps }) => steps.length === 3);
      expect(chain?.steps.map(({ baseSense, expandedSense }) => [baseSense.senseId, expandedSense.senseId]))
        .toEqual([["balk-0", "balkos-1"], ["balkos-1", "ribalkos-1"], ["ribalkos-1", "ribalkosje-0"]]);
      expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(JSON.parse(JSON.stringify(request)))).toEqual(actual);
    });

    test("joins the exact placement and relocation senses, with the written addition still independently unresolved", () => {
      const result = build(senses);
      expect(result.metrics.searchDepth).toBe(3);
      const three = result.alternatives.filter(({ steps }) => steps.length === 3);
      expect(three).toHaveLength(1);
      expect(three[0]!.steps.map(({ baseSense, expandedSense }) =>
        [baseSense.gloss, expandedSense.gloss])).toEqual([
        ["location", "to position"], ["to position", "to displace"], ["to displace", "displacement"],
      ]);
      expect(three[0]!.steps[1]!.addedComponents).toEqual([expect.objectContaining({
        span: expect.objectContaining({ surface: "RI" }),
        sourceMeanings: [],
        independentMeaning: null,
        contributionHypothesis: expect.stringContaining("changing placement"),
      })]);
      expect(result.alternatives[0]).toEqual(three[0]);
      expect(result).toMatchObject({ noSingleWinner: true, userDecisionPosture: "user_decides" });
      expect(build(senses)).toEqual(result);
    });

    test.each(["to position", "to displace"])("does not join an incompatible sense when %s is absent", (gloss) => {
      const result = build(senses.filter((sense) => sense.gloss !== gloss));
      expect(result.alternatives.some(({ steps }) => steps.length === 3)).toBe(false);
      expect(result.alternatives.flatMap(({ steps }) => steps)
        .some(({ transformation }) => transformation.includes("changing an existing location"))).toBe(false);
    });

    test("keeps both local edges when their shared written form binds to different senses", () => {
      const result = build([
        ...senses.filter(({ form }) => form !== "ribalkosje"),
        sourceSense("ribalkos", "verb", "to shift", 2),
        sourceSense("ribalkosje", "noun", "shift"),
      ]);
      expect(result.alternatives.some(({ steps }) => steps.length === 3)).toBe(false);
      const edges = result.alternatives.flatMap(({ steps }) => steps);
      expect(edges.some(({ baseSense, expandedSense }) =>
        baseSense.gloss === "to position" && expandedSense.gloss === "to displace")).toBe(true);
      expect(edges.some(({ baseSense, expandedSense }) =>
        baseSense.gloss === "to shift" && expandedSense.gloss === "shift")).toBe(true);
    });

    test.each([2, 3] as const)("checks the onward meaning even when intermediate identity matches at depth %s", (depth) => {
      const check = (targetGloss: string) => {
        const value = input(word, [
          ...senses.filter(({ form }) => form !== "ribalkos" && form !== "ribalkosje"),
          sourceSense("ribalkos", "verb", "to move, (of a building), to displace"),
          sourceSense("ribalkosje", "noun", targetGloss),
        ]);
        return buildRecursiveFunctionalEmbryoDiscoveryV0_1(depth === 3
          ? { ...value, reasoningPolicy: THREE_STEP_RECURSIVE_REASONING_POLICY } : value)!;
      };
      const allowed = check("displacement of a building");
      const chain = allowed.alternatives.find(({ status, steps }) => status === "COMPLETE_CHAIN" && steps.length === depth);
      expect(chain?.steps[depth - 2]?.expandedSense).toEqual(chain?.steps[depth - 1]?.baseSense);
      expect(chain?.steps[depth - 2]?.expandedSense.gloss).toContain("(of a building)");

      const blocked = check("displacement");
      expect(blocked.alternatives.some(({ status, steps }) => status === "COMPLETE_CHAIN" &&
        steps.some(({ baseSense }) => baseSense.form === "ribalkos"))).toBe(false);
      const edges = blocked.alternatives.flatMap(({ steps }) => steps);
      const incoming = edges.find(({ expandedSense }) => expandedSense.form === "ribalkos");
      const onward = edges.find(({ baseSense, expandedSense }) =>
        baseSense.form === "ribalkos" && expandedSense.gloss === "displacement");
      expect(incoming?.senseRelationshipStatus).toBe("SUPPORTED_EXPLORATORY");
      expect(onward?.senseRelationshipStatus).toBe("SUPPORTED_EXPLORATORY");
      expect(incoming?.expandedSense).toEqual(onward?.baseSense);
    });

    test("bounds retained three-step alternatives and keeps two-step replay for absent policy", () => {
      const repeated = senses.flatMap((sense, index) => index < 3 ? [sense] :
        Array.from({ length: 8 }, (_, i) => ({
          ...sense, senseOrdinal: sense.senseOrdinal * 8 + i, senseId: sense.senseId + ":" + i,
        })));
      const result = build(repeated);
      expect(result.alternatives.filter(({ steps }) => steps.length === 3)).toHaveLength(6);
      expect(result.alternatives.length).toBeLessThanOrEqual(12);
      expect(result.metrics.sourceLimitsReached).toBe(true);
      expect(build(repeated)).toEqual(result);
      const legacy = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input(word, senses))!;
      expect(legacy.metrics.searchDepth).toBe(2);
      expect(legacy.alternatives.every(({ steps }) => steps.length <= 2)).toBe(true);
      expect(JSON.stringify(legacy.alternatives)).not.toContain("changing an existing location relationship");
    });
  });

  test("distinguishes acquiring a property from causing it across independent source families", () => {
    // Glosses transcribed from the pinned 2026-10-22 Kaikki Albanian snapshot.
    const value = input("KALTËROJ", [
      sourceSense("kaltër", "adj", "sky blue, light blue"),
      sourceSense("kaltër", "adj", "blue", 1),
      sourceSense("kaltëroj", "verb", "to become blue"),
      sourceSense("kaltëroj", "verb", "to make blue", 1),
      sourceSense("kaltëroj", "verb", "to make fun of blue", 2),
    ]);
    const unit = value.spans.find(({ surface }) => surface === "OJ")!;
    const withComparisons = { ...value, familyComparisons: [{ unit, pairs: [{
      base: [sourceSense("shkurt", "adj", "short")],
      expanded: [sourceSense("shkurtoj", "verb", "to cut; to make shorter")],
    }] }] };
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(withComparisons)!;
    const acquisition = "an affected entity comes to have the retained property";
    const causation = "an action brings about the retained property in an affected entity";
    const serialized = JSON.stringify(result);
    expect(serialized).toContain(acquisition);
    expect(serialized).toContain(causation);
    expect(result.contributionInvestigations).toEqual(expect.arrayContaining([expect.objectContaining({
      unit,
      independentMeaning: null,
      contribution: causation,
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      supportingComparisons: [expect.objectContaining({
        base: expect.objectContaining({ form: "shkurt", gloss: "short" }),
        expanded: expect.objectContaining({ form: "shkurtoj", gloss: "to cut; to make shorter" }),
        retainedMeaning: ["short"],
      })],
      targetComparisons: expect.arrayContaining([
        expect.objectContaining({ sense: expect.objectContaining({ gloss: "to become blue" }), compatibility: "CONFLICTING" }),
        expect.objectContaining({ sense: expect.objectContaining({ gloss: "to make blue" }), compatibility: "COMPATIBLE" }),
        expect.objectContaining({ sense: expect.objectContaining({ gloss: "to make fun of blue" }), compatibility: "UNRESOLVED" }),
      ]),
    })]));
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(withComparisons)).toEqual(result);
  });

  test("does not corroborate a property change through a related family or incidental overlap", () => {
    const value = input("KALTËROJ", [
      sourceSense("kaltër", "adj", "blue"),
      sourceSense("kaltëroj", "verb", "to make blue"),
    ]);
    const unit = value.spans.find(({ surface }) => surface === "OJ")!;
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1({ ...value, familyComparisons: [{
      unit, pairs: [{
        base: [sourceSense("rikaltër", "adj", "blue")],
        expanded: [sourceSense("rikaltëroj", "verb", "to make blue")],
      }, {
        base: [sourceSense("shkurt", "adj", "short")],
        expanded: [sourceSense("shkurtoj", "verb", "to make fun of short")],
      }],
    }] });
    expect(result?.alternatives.length).toBeGreaterThan(0);
    expect(result?.contributionInvestigations).toBeUndefined();
  });

  test("connects compatible generalized evidence to an exact recursive target sense without selecting a winner", () => {
    const general = {
      word: "RIPUNOJ",
      targets: [
        { family: "Kaikki" as const, form: "ripunoj", gloss: "work again", partOfSpeech: "verb", senseId: null,
          senseOrdinal: 0, glossOrdinal: 0, recordId: "kaikki-albanian-jsonl:word=ripunoj:ordinal=0", locator: "jsonl://word/ripunoj/match/0" },
        { family: "Kaikki" as const, form: "ripunoj", gloss: "not to work again", partOfSpeech: "verb", senseId: null,
          senseOrdinal: 1, glossOrdinal: 0, recordId: "kaikki-albanian-jsonl:word=ripunoj:ordinal=0", locator: "jsonl://word/ripunoj/match/0" },
      ],
      comparisons: [], sourceLimitsReached: false,
      components: [
        { family: "Kaikki" as const, form: "ri-", gloss: "denotes repetition. re-, again", partOfSpeech: "prefix", senseId: null,
          senseOrdinal: 0, glossOrdinal: 0, recordId: "kaikki-albanian-jsonl:word=ri-:ordinal=0", locator: "jsonl://word/ri-/match/0" },
        { family: "Kaikki" as const, form: "punoj", gloss: "to work", partOfSpeech: "verb", senseId: null,
          senseOrdinal: 0, glossOrdinal: 0, recordId: "kaikki-albanian-jsonl:word=punoj:ordinal=0", locator: "jsonl://word/punoj/match/0" },
        { family: "Kaikki" as const, form: "puno", gloss: "to work", partOfSpeech: "verb", senseId: null,
          senseOrdinal: 0, glossOrdinal: 0, recordId: "kaikki-albanian-jsonl:word=puno:ordinal=0", locator: "jsonl://word/puno/match/0" },
      ],
    };
    const generalized = buildGeneralizedFunctionalDiscoveryV0_1(general)!;
    const recursiveInput = input("RIPUNOJ", [...general.components, ...general.targets].map((source) => ({
      ...source, family: "Kaikki" as const, synonyms: [], relatedForms: [],
    })));
    expect(recursiveInput.spans).toContainEqual(generalized.alternatives[0]?.components[0]?.span);
    const recursive = buildRecursiveFunctionalEmbryoDiscoveryV0_1(recursiveInput)!;
    const integrated = buildIntegratedFunctionalReasoningV0_1(recursiveInput, recursive, {
      generalized: { input: general, result: generalized },
    });

    expect(generalized.alternatives[0]?.result).toBe("work again");
    expect(generalized.alternatives[0]?.targetComparisons.map(({ status }) => status)).toEqual(["compatible", "conflicting"]);
    expect(integrated.connections).toHaveLength(1);
    expect(integrated.connections[0]).toMatchObject({
      operation: "GENERALIZED_FUNCTIONAL_DISCOVERY",
      functionalBridgeStatus: "COMPATIBLE",
      target: { form: "ripunoj", gloss: "work again", senseOrdinal: 0 },
    });
    expect(integrated.connections[0]?.components).toContainEqual(expect.objectContaining({
      span: expect.objectContaining({ surface: "RI", start: 0, end: 2 }),
      sourceForm: "ri-",
      sourceMeaning: "denotes repetition. re-, again",
    }));
    expect(integrated.connections[0]?.explanation).toContain("work again");
    expect(integrated.connections[0]?.claimStatus).toBe("EXPLORATORY_FUNCTIONAL_HYPOTHESIS");
    expect(integrated.smallerUnitInvestigations).toContainEqual(expect.objectContaining({
      span: expect.objectContaining({ surface: "RI" }),
      evidenceScope: "SOURCE_REPORTED_COMPONENT",
      minimality: "SMALLER_THAN_WHOLE_WORD; MINIMALITY_UNRESOLVED",
    }));
    expect(integrated.noSingleWinner).toBe(true);
    expect(integrated.userDecisionPosture).toBe("user_decides");
    expect(integrated.automaticInterpretationSelection).toBe("DISABLED");

    const corrupted = buildIntegratedFunctionalReasoningV0_1(recursiveInput, recursive, {
      generalized: { input: general, result: { ...generalized, alternatives: [] } },
    });
    expect(corrupted.connections).toEqual([]);

    const compatibleAlternative = generalized.alternatives.find((alternative) =>
      alternative.targetComparisons.some(({ status }) => status === "compatible"));
    const requiredComponents = compatibleAlternative?.components.filter((component) => component !== null) ?? [];
    expect(requiredComponents).toHaveLength(2);
    const missingSource = requiredComponents[1]!.source;
    const missingBindingInput = {
      ...recursiveInput,
      sourceSenses: recursiveInput.sourceSenses.filter((source) =>
        !(source.family === missingSource.family && source.form === missingSource.form &&
          source.partOfSpeech === missingSource.partOfSpeech && source.recordId === missingSource.recordId &&
          source.locator === missingSource.locator && source.senseId === missingSource.senseId &&
          source.senseOrdinal === missingSource.senseOrdinal && source.glossOrdinal === missingSource.glossOrdinal &&
          source.gloss === missingSource.gloss)),
    };
    const partialJoin = buildIntegratedFunctionalReasoningV0_1(missingBindingInput, recursive, {
      generalized: { input: general, result: generalized },
    });
    const partialConnections = partialJoin.connections.filter((connection) =>
      connection.operation === "GENERALIZED_FUNCTIONAL_DISCOVERY" && connection.target.gloss === "work again");
    expect(partialConnections.length).toBeGreaterThan(0);
    expect(partialConnections.every((connection) => connection.functionalBridgeStatus === "UNRESOLVED")).toBe(true);
    expect(partialConnections[0]).toMatchObject({ action: null, interaction: null, changedState: null });
    expect(partialConnections[0]?.components.some(({ sourceReference }) => sourceReference === null)).toBe(true);
    expect(partialConnections[0]?.alternatives.join(" ")).toContain("exact binding");
  });

  test("keeps a joint operation partial when a required written component span is unavailable", () => {
    const target = {
      form: "abcd", partOfSpeech: "noun" as const,
      sourceRecordId: "kaikki-albanian-jsonl:word=abcd:ordinal=0", entryLocator: "jsonl://word/abcd/match/0",
      senses: [{ senseId: "abcd-0", glosses: ["collaboration"] }],
    };
    const operationInput: IndependentCompositionInputV0_1 = {
      inputForm: "ABCD",
      target,
      lexicalRecords: [
        { form: "ab", partOfSpeech: "adv", sourceRecordId: "kaikki-albanian-jsonl:word=ab:ordinal=0",
          entryLocator: "jsonl://word/ab/match/0", senses: [{ senseId: "ab-0", glosses: ["together", "jointly"] }] },
        { form: "cd", partOfSpeech: "noun", sourceRecordId: "kaikki-albanian-jsonl:word=cd:ordinal=0",
          entryLocator: "jsonl://word/cd/match/0", senses: [{ senseId: "cd-0", glosses: ["work"] }] },
      ],
      comparisons: [{ lemma: "collaboration", senseId: "collaboration%1:04:01::", synsetId: "01207646-n",
        definition: "act of working jointly" }],
    };
    const operation = buildIndependentFunctionalCompositionV0_1(operationInput)!;
    expect(operation.alternatives).toHaveLength(2);
    const value = input("ABCD", [sourceSense("abcd", "noun", "collaboration")]);
    const recursive = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const operations = { independentComposition: operation, independentCompositionInput: operationInput };
    const complete = buildIntegratedFunctionalReasoningV0_1(value, recursive, operations);
    expect(complete.connections).toHaveLength(2);
    expect(complete.connections[0]).toMatchObject({
      operation: "JOINT_PARTICIPATION", functionalBridgeStatus: "COMPATIBLE",
    });

    const missingActivitySpan = { ...value, spans: value.spans.filter(({ surface }) => surface !== "CD") };
    const partial = buildIntegratedFunctionalReasoningV0_1(missingActivitySpan, recursive, operations);
    expect(operation.alternatives).toHaveLength(2);
    expect(partial.connections).toHaveLength(1);
    expect(partial.connections.every((connection) => connection.functionalBridgeStatus === "UNRESOLVED")).toBe(true);
    expect(partial.connections[0]).toMatchObject({
      operation: "JOINT_PARTICIPATION", functionalBridgeStatus: "UNRESOLVED",
      action: null, interaction: null, changedState: null,
    });
    expect(partial.connections[0]?.components).toHaveLength(2);
    expect(partial.connections[0]?.components.every(({ sourceReference }) => sourceReference !== null)).toBe(true);
    expect(partial.connections[0]?.components.map(({ role }) => role)).toEqual(["joint modifier", "joint modifier"]);
    expect(partial.connections[0]?.alternatives.join(" ")).toContain("shared activity");
  });

  describe("conditional static shape comparisons (synthetic except for the retained negative pair)", () => {
    const smaller = sourceSense("bark", "noun", "beam, spar");
    const target = sourceSense("barket", "noun", "rounded projection; edge", 0, 0, [{
      form: smaller.form, relation: "SOURCE_RELATED_FORM", entryLocator: "jsonl://word/bark",
      sourceRelationAssertion: {
        assertionScope: "SOURCE_RECORD", sourceSenseId: null, sourceSenseOrdinal: null,
        sourceSenseIdentityStatus: "NOT_APPLICABLE", sourceAssertionOrdinal: 0, reasonCodes: [],
      },
    }]);
    const value = input("BARKET", [target, smaller]);
    const spatialGloss = "a long beam with a platform in the middle; used for standing";
    const comparative = {
      family: "OEWN" as const, form: "spar", partOfSpeech: "noun", senseId: "spar%1:06:00::",
      recordId: "00000001-n", locator: "oewn:2025:00000001-n#spar%1:06:00::",
      senseOrdinal: 0, glossOrdinal: 0, gloss: spatialGloss,
    };
    // Synthetic records exercise the same ownership rules as the pinned provider.
    const snapshotId = "open-instrument.wiktionary-kaikki-english-lexical-sense.snapshot.2026-10-03.v0_1" as const;
    const english = (word: string, gloss: string, ordinal = 1) => {
      const recordSha256 = String(ordinal).padStart(64, "0");
      const sourceRecordId = snapshotId + "#jsonl-record-" + ordinal + "#record-sha256-" + recordSha256;
      const sourceSenseId = "synthetic-" + ordinal;
      return {
        sourceFamilyId: "open-instrument.wiktionary-kaikki-english-lexical-sense.v0_1" as const,
        snapshotId, recordOrdinal: ordinal, recordSha256, sourceRecordId,
        entryLocator: "jsonl://record/" + ordinal + ";recordSha256=" + recordSha256,
        word, queryForm: word, lang: "English" as const, lang_code: "en" as const, pos: "noun" as const,
        senses: [{ senseOrdinal: 1, sourceSenseId, senseId: sourceRecordId + "#sense-1#source-sense-id-" + sourceSenseId,
          glosses: [gloss] }],
      };
    };
    const support = english("platform", "A support on which to stand.");
    const feature = (source: typeof comparative, text: string, record = support) => {
      const start = source.gloss.indexOf(text);
      return { comparison: source, phrase: { text, start, end: start + text.length }, surface: [record] };
    };
    const witness = feature(comparative, "a platform");
    const bundle = {
      referenceFeatures: [witness],
      span: value.spans.find(({ surface }) => surface === "BARK")!, base: exactSourceReference(smaller),
      archiveSha256: NATIVE_AGENT_OEWN_SHA256_V0_1,
      lookups: [{ lemma: "beam", capped: false, senses: [] }, { lemma: "spar", capped: false, senses: [comparative] }],
    };
    const grounded = { ...value, propertyComparisons: [bundle] };
    const comparison = "Example spur (“overhang”)";
    const fact = {
      language: "Albanian", languageCode: "sq", form: target.form, partOfSpeech: target.partOfSpeech,
      sourceRecordId: target.recordId, entryLocator: target.locator,
      sourceSnapshot: { sourceFamilyId: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1, sha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1 },
      senses: [{ senseId: target.senseId, glosses: [target.gloss] }], relatedForms: target.relatedForms,
      etymologyText: "From *bar (“beam”) (modern bark), compare " + comparison + ".",
      etymologyLinks: [{ sourceForm: "bark", reference: "bark#Albanian" }, { sourceForm: "spur", reference: "spur#Example" }],
      etymologyTemplates: [{ name: "cog", args: { "1": "xx", "2": "spur", "4": "overhang" }, expansion: comparison }],
    };
    const context = (record = fact) => buildAlbanianWholeWordContextV0_1({
      inputForm: value.word, facts: [record], albaNetTargets: [],
    });
    const recursive = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const investigate = (candidate = grounded, record = fact, result = recursive) =>
      buildIntegratedFunctionalReasoningV0_1(candidate, result, { wholeWordContext: context(record) })
        .partialInvestigations?.filter(({ operation }) => operation === "SHARED_FUNCTIONAL_PROPERTY") ?? [];

    test("compares an independently selected noun to the exact qualified target clause", () => {
      const rows = investigate();
      expect(rows).toHaveLength(1);
      expect(rows[0]).toMatchObject({
        claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS", wholeWordStatus: "UNRESOLVED", changedState: null,
        sharedProperty: { target: exactSourceReference(target), propertyClause: "rounded projection" },
        components: [{ sourceReference: exactSourceReference(smaller), span: { start: 0, end: 4 } }],
        unresolvedComponents: [{ span: { surface: "ET", start: 4, end: 6 }, meaning: null }],
      });
      expect(rows[0]?.interaction).toContain("“rounded” is reported only for BARKET");
      expect(investigate({ ...grounded, spans: [...value.spans].reverse(), sourceSenses: [smaller, target] })).toEqual(rows);
      expect(investigate({ ...grounded, sourceSenses: [target, smaller, sourceSense("bark", "noun", "tree cover", 1)] })).toEqual(rows);
    });

    test("does not infer shape from lexical identity alone, including the retained silence defect", () => {
      expect(investigate(value)).toEqual([]);
      const abstract = { ...smaller, gloss: "silence" };
      const candidate = input(value.word, [target, abstract]);
      const record = { ...fact, etymologyText: fact.etymologyText.replace("beam", "silence") };
      const core = buildRecursiveFunctionalEmbryoDiscoveryV0_1(candidate)!;
      expect(core.alternatives[0]?.steps[0]?.senseRelationshipStatus).toBe("UNRESOLVED");
      expect(investigate(candidate, record, core)).toEqual([]);
      expect(investigate({ ...candidate, propertyComparisons: [{ ...bundle, base: exactSourceReference(abstract) }] },
        record, core)).toEqual([]);
    });

    test("keeps the concrete reading and rejects an unsupported spatial contribution", () => {
      const candidate = { ...grounded, propertyComparisons: [{
        ...bundle, lookups: [bundle.lookups[0]!, {
          ...bundle.lookups[1]!, senses: [{ ...comparative, gloss: "a long beam used for supporting a roof" }],
        }],
      }] };
      expect(investigate(candidate)).toEqual([]);
      expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(candidate)).toEqual(recursive);
    });

    const cases: [category: string, description: string, reading: string, expected: boolean][] = [
      ["affirmative support", "a platform in the middle", support.senses[0]!.glosses[0]!, true],
      ["independent contact", "a pad in the middle", "A support on which to kneel.", true],
      ["absence", "an absence in the middle", "Failure to be present.", false],
      ["possibility", "a possibility in the middle", "The quality of being possible.", false],
      ["belief", "a belief in the middle", "Mental acceptance of a claim as true.", false],
      ["proposal", "a proposal in the middle", "Something which is proposed.", false],
      ["missing", "a missing bracket in the middle", "A support on which to stand.", false],
      ["possible", "a possible bracket in the middle", "A support on which to stand.", false],
      ["absent plural", "missing brackets in the middle", "A support on which to stand.", false],
      ["uncertain", "a presumed bracket in the middle", "A support on which to stand.", false],
      ["negated position", "a platform not in the middle", "A support on which to stand.", false],
      ["negated", "no platform in the middle", "A support on which to stand.", false],
      ["conditional", "a platform in the middle if installed", "A support on which to stand.", false],
      ["restricted", "a platform in the middle (rarely)", "A support on which to stand.", false],
      ["wrong owner", "a platform in the middle of a wall", "A support on which to stand.", false],
      ["subordinate", "a box on a shelf in the middle", "A support on which to stand.", false],
      ["ambiguous", "a platform or pad in the middle", "A support on which to stand.", false],
      ["wrong position", "a platform at one end", "A support on which to stand.", false],
      ["financial support", "a grant in the middle", "A support for a business in financial difficulty.", false],
      ["emotional support", "a friend in the middle", "A support for someone in distress.", false],
      ["unrelated use", "a platform in the middle", "A support on which to kneel.", false],
      ["qualified sense", "a platform in the middle", "A support on which to stand (in a boat).", false],
      ["negated sense", "a platform in the middle", "A support on which not to stand.", false],
      ["incidental mention", "a platform in the middle", "A proposal for a support on which to stand.", false],
      ["bare physical noun", "a bracket in the middle", "A support projecting from a wall.", false],
    ];
    test.each([
      "a long beam without a platform in the middle; used for standing",
      "a long beam that may have a platform in the middle; used for standing",
      "a long beam; a platform in the middle; used for standing",
      "a long beam with a platform in the middle; not used for standing",
      "a long beam with a platform in the middle; only used for standing",
      "a long rod with a platform in the middle; used for standing",
      "a long beam with a platform; used for standing",
    ])("requires a complete affirmative clause on the matching object: %s", (gloss) => {
      const source = { ...comparative, gloss };
      const candidate = { ...grounded, propertyComparisons: [{
        ...bundle, lookups: [bundle.lookups[0]!, { ...bundle.lookups[1]!, senses: [source] }],
        referenceFeatures: [feature(source, "a platform")],
      }] };
      expect(investigate(candidate)).toEqual([]);
    });

    test.each(cases)("requires a compatible source-owned support role: %s", (category, description, reading, positive) => {
      const use = category === "independent contact" ? "kneeling" : "standing";
      const source = { ...comparative, gloss: "a long beam with " + description + "; used for " + use };
      const phrase = description.split(" in the middle")[0]!;
      const record = english(phrase.replace(/^an? /u, ""), reading);
      const candidate = { ...grounded, propertyComparisons: [{
        ...bundle, lookups: [bundle.lookups[0]!, { ...bundle.lookups[1]!, senses: [source] }],
        referenceFeatures: [feature(source, phrase, record)],
      }] };
      const rows = investigate(candidate);
      expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(candidate)).toEqual(recursive);
      if (!positive) {
        expect(rows).toEqual([]);
        return;
      }
      expect(rows).toHaveLength(1);
      expect(rows[0]?.sharedProperty?.grounding).toMatchObject({
        comparison: source, referencePoint: { text: phrase, start: 17, end: 17 + phrase.length },
        feature: { support: { sense: record.senses[0], role: { use } } },
        inference: "EXTENSION_BEYOND_INTERMEDIATE_POINT",
      });
      expect(rows[0]?.components[0]?.contributionHypothesis).toBe(
        "On this reading, the beam extends beyond the " + record.word + ".",
      );
    });

    test("requires the complete lexical witness and rejects ambiguous, incomplete and misowned records", () => {
      const check = (features: typeof bundle.referenceFeatures) =>
        investigate({ ...grounded, propertyComparisons: [{ ...bundle, referenceFeatures: features }] });
      expect(check([])).toEqual([]);
      expect(check([witness, witness])).toEqual([]);
      expect(check([{ ...witness, phrase: { ...witness.phrase, start: 16 } }])).toEqual([]);
      expect(check([{ ...witness, comparison: { ...comparative, senseId: "wrong" } }])).toEqual([]);
      for (const surface of [
        [english("form", "A support on which to stand.")],
        [{ ...support, recordSha256: "f".repeat(64) }],
        [{ ...support, sourceRecordId: "other" }],
        [{ ...support, senses: [{ ...support.senses[0]!, sourceSenseId: "other" }] }],
        [{ ...support, senses: [{ ...support.senses[0]!, raw_glosses: ["(rarely) A support on which to stand."] }] }],
        [support, english("platform", "A support on which to stand.", 2)],
        [support, support, support, support, support],
      ]) expect(check([{ ...witness, surface }])).toEqual([]);
      expect(investigate({ ...grounded, propertyComparisons: [{ ...bundle,
        lookups: [bundle.lookups[0]!, { ...bundle.lookups[1]!, capped: true }],
      }] })).toEqual([]);
    });


    test("keeps alternative senses separate and requires unique evidence ownership", () => {
      const alternate = { ...comparative, senseId: "spar%1:06:01::", senseOrdinal: 1,
        recordId: "00000002-n", locator: "oewn:2025:00000002-n#spar%1:06:01::" };
      const withReadings = (senses: typeof comparative[]) => investigate({ ...grounded, propertyComparisons: [{
        ...bundle, lookups: [bundle.lookups[0]!, { ...bundle.lookups[1]!, senses }],
        referenceFeatures: senses.filter(({ gloss }) => gloss === spatialGloss).map((source) => feature(source, "a platform")),
      }] });
      expect(withReadings([comparative, { ...alternate, gloss: "a long beam" }])).toEqual(investigate());
      const rows = withReadings([comparative, alternate]);
      expect(rows).toHaveLength(2);
      expect(withReadings([alternate, comparative])).toEqual(rows);
      expect(withReadings([comparative, comparative])).toEqual([]);
      expect(withReadings([comparative, { ...alternate, senseOrdinal: 0 }])).toEqual([]);
      expect(withReadings([{ ...comparative, gloss: "a long beam" }, { ...alternate, gloss: "a bracket in the middle" }])).toEqual([]);
      expect(withReadings([{ ...comparative, locator: "wrong" }])).toEqual([]);
      expect(withReadings([])).toEqual([]);
      expect(investigate({ ...grounded, propertyComparisons: [bundle, bundle] })).toEqual([]);
      expect(investigate({ ...grounded, propertyComparisons: [{ ...bundle, base: exactSourceReference(target) }] })).toEqual([]);
      expect(investigate({ ...grounded, propertyComparisons: [{ ...bundle, span: { ...bundle.span, end: 3 } }] })).toEqual([]);
    });

    test("requires the exact edge, both senses, unambiguous binding and independently owned context", () => {
      for (const sourceSenses of [
        [target], [smaller], [target, { ...smaller, senseId: "other" }], [smaller, { ...target, senseId: "other" }],
        [target, smaller, sourceSense("bark", "noun", "beam", 1)], [target, smaller, smaller],
      ]) expect(investigate({ ...grounded, sourceSenses })).toEqual([]);
      expect(investigate({ ...grounded, spans: value.spans.map((span) =>
        span.surface === "BARK" ? { ...span, start: 1 } : span) })).toEqual([]);
      expect(investigate(grounded, fact, { ...recursive, alternatives: [] })).toEqual([]);
      for (const record of [
        { ...fact, senses: [] }, { ...fact, senses: [{ ...fact.senses[0]!, senseId: "wrong" }] },
        { ...fact, etymologyLinks: [] }, { ...fact, etymologyTemplates: [] },
        { ...fact, etymologyText: fact.etymologyText.replace("beam", "bark") },
        { ...fact, etymologyText: fact.etymologyText.replace("overhang", "flat surface") },
      ]) expect(investigate(grounded, record)).toEqual([]);
    });

    test.each(["not a projection", "non-projecting surface", "without a protrusion", "flat surface; projection",
      "rounded projection (figurative)", "absence of projection"])("rejects incompatible target clause: %s", (gloss) => {
      const candidate = { ...input(value.word, [{ ...target, gloss }, smaller]), propertyComparisons: [bundle] };
      const record = { ...fact, senses: [{ ...fact.senses[0]!, glosses: [gloss] }] };
      expect(investigate(candidate, record, buildRecursiveFunctionalEmbryoDiscoveryV0_1(candidate)!)).toEqual([]);
    });

    test("the retained DALLË → DYNDALLË link cannot transfer a protrusion to a flood", () => {
      const base = { ...sourceSense("dallë", "noun", "protuberance, jag, protrusion, nub"), senseId: "en-dallë-sq-noun-GIsF0OkZ" };
      const flood = { ...sourceSense("dyndallë", "noun", "flood, inundation"), senseId: "en-dyndallë-sq-noun-sFYH2BsA" };
      const linked = { ...base, relatedForms: [{
        form: flood.form, relation: "SOURCE_RELATED_FORM" as const, entryLocator: "jsonl://word/dyndall%C3%AB",
        sourceRelationAssertion: {
          assertionScope: "SOURCE_SENSE" as const, sourceSenseId: base.senseId, sourceSenseOrdinal: 0,
          sourceSenseIdentityStatus: "VERIFIED" as const, sourceAssertionOrdinal: 1, reasonCodes: [],
        },
      }] };
      const candidate = input("DYNDALLË", [linked, flood]);
      const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(candidate)!;
      expect(result.alternatives.some(({ steps }) => steps.some((step) => step.sourceRelationEvidence.length))).toBe(true);
      const wholeWordContext = buildAlbanianWholeWordContextV0_1({
        inputForm: candidate.word, albaNetTargets: [], facts: [{
          language: fact.language, languageCode: "sq", form: flood.form, partOfSpeech: flood.partOfSpeech,
          sourceRecordId: flood.recordId, entryLocator: flood.locator, sourceSnapshot: fact.sourceSnapshot,
          senses: [{ senseId: flood.senseId, glosses: [flood.gloss] }],
        }],
      });
      expect(buildIntegratedFunctionalReasoningV0_1(candidate, result, { wholeWordContext })
        .partialInvestigations?.some(({ operation }) => operation === "SHARED_FUNCTIONAL_PROPERTY")).toBeFalsy();
    });
  });

  describe("annotated predicate composition (synthetic test data only)", () => {
    const predicate = sourceSense("bart", "verb", "to carry");
    const noun = sourceSense("ujë", "noun", "water");
    const target = sourceSense("bartujë", "adj", "water-bearing");
    const value = input("BARTUJË", [target, predicate, noun]);
    const expansion = "bart (“to carry”) + ujë (“water”)";
    const fact = {
      language: "Albanian", languageCode: "sq", form: target.form, partOfSpeech: target.partOfSpeech,
      sourceRecordId: target.recordId, entryLocator: target.locator,
      sourceSnapshot: { sourceFamilyId: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1, sha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1 },
      senses: [{ senseId: target.senseId, glosses: [target.gloss] }],
      etymologyText: "From " + expansion + ".",
      etymologyLinks: [predicate, noun].map(({ form }) => ({ sourceForm: form, reference: form + "#Albanian" })),
      etymologyTemplates: [{ name: "af", args: { "1": "sq", "2": "bart", "3": "ujë", t1: "to carry", t2: "water" }, expansion }],
    };
    const context = (record = fact) => buildAlbanianWholeWordContextV0_1({
      inputForm: value.word, facts: [record], albaNetTargets: [],
    });
    const recursive = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const compose = (candidate = value, record = fact) =>
      buildIntegratedFunctionalReasoningV0_1(candidate, recursive, { wholeWordContext: context(record) });

    test("joins independently attested senses without a verb target or comparison frame", () => {
      const result = compose();
      expect(result.connections).toHaveLength(1);
      expect(result.connections[0]).toMatchObject({
        operation: "PREDICATE_ARGUMENT_COMPOSITION", claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        functionalBridgeStatus: "UNRESOLVED", interaction: "to carry water", changedState: null,
        target: exactSourceReference(target),
        components: [
          { span: { surface: "BART", start: 0, end: 4 }, sourceReference: exactSourceReference(predicate) },
          { span: { surface: "UJË", start: 4, end: 7 }, role: "possible object", sourceReference: exactSourceReference(noun) },
        ],
      });
      expect(compose({ ...value, sourceSenses: [...value.sourceSenses].reverse() })).toEqual(result);
      expect(buildIntegratedFunctionalReasoningV0_1(value, recursive, {}).connections).toEqual([]);
    });

    test.each([
      "to carry (a tune)", "to carry (a tune), to sing", "to sing; carry (a tune)",
      "to carry (a tune, a melody); to sing", "to sing (a tune; to carry)", "to carry (a tune).",
    ])("keeps a restricted predicate out of the interaction and its units: %s", (gloss) => {
      const result = compose({ ...value, sourceSenses: [target, { ...predicate, gloss }, noun] });
      expect(result.connections).toEqual([]);
      expect(result.smallerUnitInvestigations).toEqual([]);
    });

    test("selects the unrestricted alternative without broadening a competing sense", () => {
      const restricted = sourceSense("bart", "verb", "to carry (a tune)", 1);
      const unrestricted = sourceSense("bart", "verb", "to sing (a tune); to carry", 2);
      const result = compose({ ...value, sourceSenses: [target, restricted, unrestricted, noun] });
      expect(result.connections).toHaveLength(1);
      expect(result.connections[0]?.components[0]?.sourceReference).toEqual(exactSourceReference(unrestricted));
      expect(result.connections[0]?.interaction).toBe("to carry water");
      expect(result.smallerUnitInvestigations).toHaveLength(2);
      expect(compose({ ...value, sourceSenses: [target, restricted, unrestricted, predicate, noun] })
        .connections).toEqual([]);
    });

    test("rejects missing, incompatible or ambiguous senses and invalid span bindings", () => {
      const variants = [
        [target, predicate], [target, noun],
        [target, { ...predicate, partOfSpeech: "pron", gloss: "some" }, noun],
        [target, predicate, { ...noun, gloss: "favour" }],
        [target, { ...predicate, gloss: "to open" }, noun],
        [target, predicate, noun, sourceSense("ujë", "noun", "water", 1)],
        [target, predicate, noun, sourceSense("bart", "verb", "to carry", 1)],
      ];
      for (const sourceSenses of variants) expect(compose({ ...value, sourceSenses }).connections).toEqual([]);
      for (const start of [3, 5]) {
        const spans = value.spans.map((span) => span.surface === "UJË" ? { ...span, start } : span);
        expect(compose({ ...value, spans }).connections).toEqual([]);
      }
      const overlap = sourceSense("bartu", "verb", "to carry");
      const overlapping = input(value.word, [target, overlap, noun]);
      const altered = "bartu (“to carry”) + ujë (“water”)";
      expect(compose(overlapping, {
        ...fact, etymologyText: "From " + altered + ".",
        etymologyLinks: [{ sourceForm: "bartu", reference: "bartu#Albanian" }, fact.etymologyLinks[1]!],
        etymologyTemplates: [{ name: "af", args: { ...fact.etymologyTemplates[0]!.args, "2": "bartu" }, expansion: altered }],
      }).connections).toEqual([]);
    });

    test("requires target ownership, an unambiguous annotation and the documented order", () => {
      const template = fact.etymologyTemplates[0]!;
      for (const record of [
        { ...fact, senses: [{ senseId: "other", glosses: [target.gloss] }] },
        { ...fact, etymologyTemplates: [template, template] },
        { ...fact, etymologyTemplates: [{ ...template, name: "coin" }] },
        { ...fact, etymologyTemplates: [{ ...template, args: { ...template.args, t2: "favour" } }] },
        { ...fact, etymologyTemplates: [{ ...template, args: { ...template.args, "2": "ujë", "3": "bart" } }] },
        { ...fact, etymologyLinks: [] },
      ]) expect(compose(value, record).connections).toEqual([]);
    });
  });

  test.each([
    ["clap one's hands or shout after performances", "to hit, strike, clap, tap", "hand", "object of the action"],
    ["cut with a blade", "to cut", "blade", "means used in the action"],
  ])("binds the action and noun in a single target definition clause: %s", (definition, verb, noun, role) => {
    const value = input("DUARTROKAS", [
      sourceSense("duar", "noun", "indefinite nominative/accusative plural of dorë"),
      sourceSense("dorë", "noun", noun), sourceSense("dorë", "noun", "ability", 1),
      sourceSense("trokas", "verb", verb), sourceSense("trokas", "verb", "to approach", 1),
      sourceSense("duartrokas", "verb", "to applaud"),
    ]);
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const frame = { family: "OEWN" as const, form: "applaud", partOfSpeech: "verb", senseId: "applaud%2:32:00::",
      recordId: "00000001-v", locator: "oewn:2025:00000001-v#applaud%2:32:00::", senseOrdinal: 0, glossOrdinal: 0 };
    const compare = (gloss: string) => buildIntegratedFunctionalReasoningV0_1(value, result, { predicateFrames: [{ ...frame, gloss }] });
    const connections = compare(definition).connections;
    expect(connections).toHaveLength(1);
    expect(connections[0]).toMatchObject({ operation: "PREDICATE_ARGUMENT_COMPOSITION",
      components: [{ sourceMeaning: verb }, { role, sourceForm: "dorë", span: { surface: "DUAR" }, sourceMeaning: noun }] });
    expect(compare("approach the gate or lift a " + noun).connections).toEqual([]);
    expect(compare("never " + definition).connections).toEqual([]);
  });

  test("keeps the PU span and source sense without treating Albanian grammatical overlap as retained function", () => {
    const value = input("PUNËTOR", [
      sourceSense("pu", "noun", "metal radioaktiv dhe mineral"),
      sourceSense("punë", "noun", "veprimtari dhe profesion"),
      sourceSense("punëtor", "noun", "njeri në një profesion", 0),
      sourceSense("punëtor", "noun", "koloni insektesh", 1),
    ]);
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value);
    expect(value.spans).toContainEqual(expect.objectContaining({ surface: "PU", start: 0, end: 2 }));
    expect(result?.alternatives.flatMap(({ steps }) => steps)).not.toContainEqual(expect.objectContaining({
      from: expect.objectContaining({ surface: "PU" }),
    }));
    expect(result?.alternatives.flatMap(({ steps }) => steps)).toContainEqual(expect.objectContaining({
      from: expect.objectContaining({ surface: "PUNË" }),
      expandedSense: expect.objectContaining({ gloss: "njeri në një profesion" }),
    }));
    expect(result?.wholeWordSenses.map(({ gloss }) => gloss)).toContain("koloni insektesh");
  });

  test("derives an event contribution from distinct families and applies it before comparing the target senses", () => {
    const value = input("VENDOSJE", [sourceSense("vendos", "verb", "to decide")]);
    const unit = planRecursiveContributionUnitsV0_1(value.word, value.spans, value.sourceSenses)
      .find(({ unit }) => unit.surface === "JE")!.unit;
    const pair = (base: string, baseGloss: string, expandedGloss: string) => ({
      base: [sourceSense(base, "verb", baseGloss)],
      expanded: [sourceSense(base + "je", "noun", expandedGloss)],
    });
    const hapPair = pair("hap", "to open", "opening");
    hapPair.expanded.push(sourceSense("hapje", "verb", "to spread across a wide area", 1));
    const familyComparisons = [{ unit, pairs: [
      hapPair,
      pair("përhap", "to spread", "spreading"),
      pair("vras", "to wound", "wounding"),
    ] }];
    const withEvidence = { ...value, familyComparisons };
    const contributionOnly = buildRecursiveFunctionalEmbryoDiscoveryV0_1(withEvidence);
    expect(contributionOnly).toMatchObject({ status: "SUPPORTED", alternatives: [], wholeWordSenses: [], reasonCodes: [] });
    const unresolved = contributionOnly?.contributionInvestigations?.[0];
    expect(unresolved?.explanation).toContain("an event, process, or result of the action “to decide”");
    expect(unresolved?.supportingComparisons.map(({ base }) => base.form)).toEqual(["hap", "vras"]);
    expect(unresolved?.competingComparisons.map(({ expanded }) => expanded.gloss)).toContain("to spread across a wide area");
    expect(unresolved?.independentMeaning).toBeNull();
    expect(unresolved?.targetComparisons).toEqual([]);
    const observed = buildRecursiveFunctionalEmbryoDiscoveryV0_1({ ...withEvidence, sourceSenses: [...value.sourceSenses,
      sourceSense("vendosje", "noun", "decision"), sourceSense("vendosje", "adj", "unrelated adjective", 1),
    ] })?.contributionInvestigations?.[0];
    expect(observed?.targetComparisons.map(({ compatibility }) => compatibility)).toEqual(["UNRESOLVED", "CONFLICTING"]);
    expect(observed?.explanation).toBe(unresolved?.explanation);
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)?.contributionInvestigations).toBeUndefined();
    const withoutSharedMeanings = { ...withEvidence, familyComparisons: familyComparisons.map((group) => ({
      ...group, pairs: group.pairs.map((observation) => ({ ...observation,
        expanded: observation.expanded.map((sense) => ({ ...sense, gloss: "unrelated mark" })),
      })),
    })) };
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(withoutSharedMeanings)?.contributionInvestigations).toBeUndefined();
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1({ ...value, familyComparisons: [
      { unit, pairs: [pair("vendos", "to place", "placement")] },
    ] })).toEqual(buildRecursiveFunctionalEmbryoDiscoveryV0_1(value));
  });

  test("qualifies location transfer by the base function even with no known target meaning", () => {
    const probe = (word: string, base: string, gloss: string) => {
      const value = input(word, [sourceSense(base, "noun", gloss)]);
      const unit = value.spans.find(({ surface }) => surface === "os")!;
      return buildRecursiveFunctionalEmbryoDiscoveryV0_1({ ...value, familyComparisons: [{ unit, pairs: [{
        base: [sourceSense("vend", "noun", "a place or location")],
        expanded: [sourceSense("vendos", "verb", "to put something in a place")],
      }] }] })?.contributionInvestigations?.[0];
    };
    const destination = probe("portos", "port", "a place where ships dock");
    expect(destination?.applicability).toBe("CONTEXT_SUPPORTED");
    expect(destination?.explanation).toContain("the location “a place where ships dock”");
    const emotion = probe("mallos", "mall", "feelings of longing or affection");
    expect(emotion?.applicability).toBe("SPECULATIVE_ANALOGY");
    expect(emotion?.explanation).toContain("The base sense does not establish that context here");
    expect(emotion?.explanation).not.toContain("the location “feelings");
  });

  test("keeps the exact local chain if optional comparisons have duplicate senses or the wrong span", () => {
    const value = input("vetëvrasje", [sourceSense("vras", "verb", "to kill"),
      sourceSense("vrasje", "noun", "the act of killing another person"),
      sourceSense("vetëvrasje", "noun", "the act of killing oneself")]);
    const local = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value);
    expect(local?.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(true);
    const unit = value.spans.find(({ surface }) => surface === "vetë")!;
    const base = sourceSense("ndaj", "verb", "to separate");
    const pair = { base: [base, base], expanded: [sourceSense("vetëndaj", "verb", "to separate oneself")] };
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1({ ...value, familyComparisons: [
      { unit, pairs: [pair] },
    ] })).toEqual(local);
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1({ ...value, familyComparisons: [
      { unit: { ...unit, surface: "vet" }, pairs: [] },
    ] })).toEqual(local);
  });
  test("joins two transitions only through the same intermediate sense and keeps alternatives", () => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("vetëvrasje", [
      sourceSense("vras", "verb", "to kill"),
      sourceSense("vrasje", "noun", "the act of killing another person"),
      sourceSense("vetë", "noun", "self, oneself"),
      sourceSense("vetëvrasje", "noun", "the act of killing oneself", 0, 0),
      sourceSense("vetëvrasje", "noun", "suicide, a self-directed act that kills its performer", 0, 1),
    ]));

    expect(result?.status).toBe("SUPPORTED");
    expect(result?.noSingleWinner).toBe(true);
    expect(result?.userDecisionPosture).toBe("user_decides");
    expect(result?.automaticInterpretationSelection).toBe("DISABLED");
    const complete = result?.alternatives.filter(({ status }) => status === "COMPLETE_CHAIN") ?? [];
    expect(complete).toHaveLength(2);
    expect(complete[0]?.steps.map(({ from, to }) => [from.surface, to.surface])).toEqual([
      ["vras", "vrasje"],
      ["vrasje", "vetëvrasje"],
    ]);
    expect(complete[0]?.steps[0]?.expandedSense).toEqual(complete[0]?.steps[1]?.baseSense);
    expect(complete.every(({ explanation }) => explanation.includes("exploratory chain"))).toBe(true);
  });

  test("does not join distinct senses of the same intermediate spelling", () => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("vendosje", [
      sourceSense("vend", "noun", "a place or location"),
      sourceSense("vendos", "verb", "to put something into a particular place", 0),
      sourceSense("vendos", "verb", "to write words or text", 1),
      sourceSense("vendosje", "noun", "the act of writing words or text"),
    ]));

    expect(result?.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(false);
    expect(result?.alternatives.some(({ status, steps }) => status === "PARTIAL_CHAIN" &&
      steps[0]?.from.surface === "vendos" && steps[0]?.to.surface === "vendosje" &&
      steps[0]?.baseSense.senseOrdinal === 1)).toBe(true);
  });

  test("keeps a useful complete chain when added written spans have no independent source meaning", () => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("vendosje", [
      sourceSense("vend", "noun", "a place or location"),
      sourceSense("vendos", "verb", "to put something into a particular place"),
      sourceSense("vendosje", "noun", "the act of putting something in a certain place"),
    ]));

    const complete = result?.alternatives.find(({ status }) => status === "COMPLETE_CHAIN");
    expect(complete).toBeDefined();
    expect(complete?.unresolvedComponents.length).toBeGreaterThan(0);
    expect(complete?.steps.map(({ transformation }) => transformation)).toEqual([
      "a location or destination becomes a role in the action",
      "an action is expressed as an event, process, or result",
    ]);
  });

  test("retains exact Albanian spelling and returns local Null without source meanings", () => {
    const empty = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("mendjemadhësi", []));
    const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1("mendjemadhësi");

    expect(empty).toMatchObject({
      inputForm: "mendjemadhësi",
      status: "NULL",
      alternatives: [],
      noSingleWinner: true,
      userDecisionPosture: "user_decides",
    });
    expect(plan?.spans.some(({ surface }) => surface === "mendjemadhë")).toBe(true);
  });

  test.each([
    {
      word: "vetëvrasje",
      chain: ["vras", "vrasje", "vetëvrasje"],
      senses: [sourceSense("vras", "verb", "to kill"),
        sourceSense("vrasje", "noun", "killing, murder"),
        sourceSense("vetëvrasje", "noun", "suicide")],
    },
    {
      word: "përhapje",
      chain: ["hap", "përhap", "përhapje"],
      senses: [sourceSense("hap", "verb", "to open"),
        sourceSense("përhap", "verb", "to spread, distribute"),
        sourceSense("përhapje", "noun", "spread, dissemination")],
    },
    {
      word: "vendosje",
      chain: ["vend", "vendos", "vendosje"],
      senses: [sourceSense("vend", "noun", "place"),
        sourceSense("vendos", "verb", "to place"),
        sourceSense("vendosje", "noun", "placement"),
        sourceSense("vendosje", "noun", "decision", 0, 1)],
    },
    {
      word: "kryebashkiak",
      chain: ["bashki", "bashkiak", "kryebashkiak"],
      senses: [sourceSense("bashki", "noun", "municipality"),
        sourceSense("bashkiak", "adj", "municipal, of or related to municipalities"),
        sourceSense("krye", "noun", "leader"),
        sourceSense("krye", "noun", "head, cranium", 1),
        sourceSense("kryebashkiak", "noun", "mayor, the head of an Albanian municipality")],
    },
  ])("constructs the exposed $word chain from source-sense contrast", ({ word, chain, senses }) => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input(word, senses));
    const complete = result?.alternatives.find(({ status, steps }) => status === "COMPLETE_CHAIN" &&
      JSON.stringify([steps[0]?.from.surface, ...steps.map(({ to }) => to.surface)]) === JSON.stringify(chain));

    expect(complete).toBeDefined();
    expect(complete?.claimStatus).toBe("EXPLORATORY_FUNCTIONAL_HYPOTHESIS");
    expect(result?.noSingleWinner).toBe(true);
    expect(result?.userDecisionPosture).toBe("user_decides");
    expect(result?.automaticInterpretationSelection).toBe("DISABLED");
  });

  test.each(["DH", "GJ", "LL", "NJ", "RR", "SH", "TH", "XH", "ZH"])(
    "keeps %s intact in nested spans, edges and added components",
    (digraph) => {
      const word = `ËBA${digraph}ITO`;
      const planned = planRecursiveFunctionalEmbryoDiscoveryV0_1(word)!;
      const spans = [...planned.spans, ...planned.edges.flatMap(({ base, expanded }) => [base, expanded])];
      expect(spans.some(({ surface, start }) => surface === digraph && start === 3)).toBe(true);
      for (const { start, end, surface } of spans) {
        expect(start).not.toBe(4);
        expect(end).not.toBe(4);
        expect(surface).toBe(word.slice(start, end));
      }
      const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input(word, [
        sourceSense("ëba", "verb", "to open"),
        sourceSense(word.toLowerCase(), "verb", "to open across a wide area"),
      ]));
      const step = result?.alternatives.flatMap(({ steps }) => steps)
        .find(({ from, to }) => from.surface === "ËBA" && to.surface === word);
      expect(step?.addedComponents.map(({ span }) => span)).toEqual([
        expect.objectContaining({ surface: `${digraph}ITO`, start: 3, end: word.length }),
      ]);
    },
  );

  test.each([
    {
      word: "vetëvrasje", base: "vrasje", transformation: "the existing action or event is directed toward its performer",
      supporting: sourceSense("vetëvrasje", "noun", "suicide", 1),
      incompatible: sourceSense("vetëvrasje", "noun", "murder of another person, without killing oneself", 2),
      lexical: [sourceSense("vras", "verb", "to kill"), sourceSense("vrasje", "noun", "killing, murder")],
    },
    {
      word: "kryebashkiak", base: "bashkiak", transformation: "a leadership role is specified within the retained domain",
      supporting: sourceSense("kryebashkiak", "noun", "mayor, head of a municipality", 1),
      incompatible: sourceSense("kryebashkiak", "noun", "municipal resident, not the mayor", 2),
      lexical: [sourceSense("bashki", "noun", "municipality"), sourceSense("bashkiak", "adj", "related to municipalities"),
        sourceSense("krye", "noun", "head, cranium"), sourceSense("krye", "noun", "leader", 1)],
    },
    {
      word: "duartrokas", base: "trokas", transformation: "an added entity specifies a participant, body part, or means of the action",
      supporting: sourceSense("duartrokas", "verb", "to strike with hands", 1),
      incompatible: sourceSense("duartrokas", "verb", "to strike without using hands", 2),
      lexical: [sourceSense("trokas", "verb", "to strike"), sourceSense("duar", "noun", "plural of dorë"),
        sourceSense("dorë", "noun", "hands"), sourceSense("dorë", "noun", "batch", 1)],
    },
  ])("binds $word transformation to the supporting sense and responds to ablation",
    ({ word, base, transformation, supporting, incompatible, lexical }) => {
      const matching = (senses: RecursiveFunctionalSourceSenseV0_1[]) =>
        buildRecursiveFunctionalEmbryoDiscoveryV0_1(input(word, senses))?.alternatives
          .flatMap(({ steps }) => steps).filter((step) =>
            step.from.surface === base && step.to.surface === word && step.transformation === transformation);
      const positive = matching([...lexical, supporting, incompatible]);
      expect(positive?.length).toBeGreaterThan(0);
      expect(positive?.every(({ expandedSense, sourceReferences }) =>
        expandedSense.senseOrdinal === 1 && !sourceReferences.some(({ gloss }) => gloss === incompatible.gloss))).toBe(true);
      expect(matching([...lexical, incompatible])).toEqual([]);
      if (base === "trokas") {
        expect(positive?.[0]?.sourceReferences.map(({ gloss }) => gloss)).toContain("hands");
        expect(positive?.[0]?.sourceReferences.map(({ gloss }) => gloss)).not.toContain("batch");
        expect(matching([...lexical.filter(({ gloss }) => gloss !== "hands"), supporting, incompatible])).toEqual([]);
      }
    },
  );

  test("a record-level pointer does not bind incompatible senses", () => {
    const related = {
      form: "hapje",
      relation: "SOURCE_DERIVED_FORM" as const,
      entryLocator: "jsonl://word/hapje",
      sourceRelationAssertion: {
        assertionScope: "SOURCE_RECORD" as const,
        sourceSenseId: null,
        sourceSenseOrdinal: null,
        sourceSenseIdentityStatus: "NOT_APPLICABLE" as const,
        sourceAssertionOrdinal: 0,
        reasonCodes: [],
      },
    };
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("hapje", [
      sourceSense("hap", "verb", "to rise (of the sun)", 0, 0, [related]),
      sourceSense("hapje", "noun", "an unrelated object"),
    ]));
    const local = result?.alternatives.find(({ steps }) =>
      steps[0]?.from.surface === "hap" && steps[0]?.to.surface === "hapje");

    expect(local?.status).toBe("PARTIAL_CHAIN");
    expect(local?.steps[0]?.senseRelationshipStatus).toBe("UNRESOLVED");
    expect(local?.steps[0]?.sourceRelationEvidence[0]?.assertionScope).toBe("SOURCE_RECORD");
    expect(result?.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(false);
  });

  test("rejects a source-sense pointer whose owner identity does not match", () => {
    const malformed = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("hapje", [
      sourceSense("hap", "verb", "to rise (of the sun)", 0, 0, [{
        form: "hapje",
        relation: "SOURCE_DERIVED_FORM",
        entryLocator: "jsonl://word/hapje",
        sourceRelationAssertion: {
          assertionScope: "SOURCE_SENSE",
          sourceSenseId: "another-sense",
          sourceSenseOrdinal: 0,
          sourceSenseIdentityStatus: "VERIFIED",
          sourceAssertionOrdinal: 0,
          reasonCodes: [],
        },
      }]),
      sourceSense("hapje", "noun", "an unrelated object"),
    ]));
    expect(malformed).toBeNull();
  });

  test("uses a boundary-marked affix entry as comparative evidence only", () => {
    const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1("mendjemadhësi");
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("mendjemadhësi", [
      sourceSense("mendjemadh", "adj", "arrogant, haughty, big-headed"),
      sourceSense("mendjemadhësi", "noun", "arrogance, haughtiness"),
      sourceSense("-ësi", "suffix", "indicates a state of being: -ism, -ness, -hood, -ity"),
    ]));
    const step = result?.alternatives.find(({ steps }) => steps[0]?.from.surface === "mendjemadh")?.steps[0];

    expect(plan?.lookupForms).toContain("-ësi");
    expect(step?.addedComponents[0]).toMatchObject({
      span: { surface: "ësi" },
      sourceMeaningMatch: "RELATED_AFFIX_FORM",
      independentMeaning: null,
    });
    expect(step?.addedComponents[0]?.sourceMeanings[0]?.form).toBe("-ësi");
  });

  test("keeps a noun-as-means idea as a generic unresolved action expansion", () => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("duartrokas", [
      sourceSense("trokas", "verb", "to hit, strike, clap, tap"),
      sourceSense("duar", "noun", "hands"),
      sourceSense("duartrokas", "verb", "to applaud"),
    ]));
    const candidate = result?.alternatives.find(({ steps }) =>
      steps[0]?.from.surface === "trokas" && steps[0]?.to.surface === "duartrokas");

    expect(candidate?.status).toBe("PARTIAL_CHAIN");
    expect(candidate?.steps[0]?.senseRelationshipStatus).toBe("UNRESOLVED");
    expect(candidate?.steps[0]?.addedComponents[0]).toMatchObject({
      span: { surface: "duar" },
      contributionHypothesis: "the added noun may specify a participant or means in performing the expanded action",
    });
    expect(result?.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(false);
  });

  test("removing the whole-word source sense removes a complete chain but preserves local evidence", () => {
    const full = input("vendosje", [
      sourceSense("vend", "noun", "place"),
      sourceSense("vendos", "verb", "to place"),
      sourceSense("vendosje", "noun", "placement"),
    ]);
    const withoutWholeWord = buildRecursiveFunctionalEmbryoDiscoveryV0_1({
      ...full,
      sourceSenses: full.sourceSenses.filter(({ form }) => form !== "vendosje"),
    });

    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(full)?.alternatives.some(({ status }) =>
      status === "COMPLETE_CHAIN")).toBe(true);
    expect(withoutWholeWord?.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(false);
    expect(withoutWholeWord?.alternatives.some(({ status }) => status === "PARTIAL_CHAIN")).toBe(true);
  });
});


describe("contextual Voice investigation", () => {
  const investigate = (word: string, senses: RecursiveFunctionalSourceSenseV0_1[]) => {
    const value = input(word, senses);
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const voiceResult = investigateRecursiveVoicesV0_1(value, result);
    return { value, result, voices: voiceResult.investigations, truncated: voiceResult.truncated };
  };
  test("retains knowing through I and explores added E without forcing an event reading", () => {
    const { value, result, voices } = investigate("DIJE", [sourceSense("di", "verb", "to know"), sourceSense("dije", "noun", "knowledge, learning")]);
    expect(voices).toContainEqual(expect.objectContaining({ event: { eventId: "voice-event-1", voice: "I", sourcePosition: 1 },
      relation: "RETAINED", property: expect.objectContaining({ id: "knowledge", sourceClass: "EXPLICIT_DOCTRINE" }) }));
    const added = voices.find(({ event, property }) => event.voice === "E" && property?.id === "transformation");
    expect(added?.explanation).toContain("specific transition remains open");
    expect(added?.explanation).not.toContain("event, process, or result");
    expect(investigateRecursiveVoicesV0_1(value, result).investigations).toEqual(voices);
    const altered = investigate("DIJE", [sourceSense("di", "verb", "to know"), sourceSense("dije", "noun", "unrelated stone")]);
    expect(altered.voices.every(({ property }) => property === null)).toBe(true);
  });
  test("compares JE transformation with context and leaves retained A unresolved", () => {
    const { value, result, voices } = investigate("VRASJE", [sourceSense("vras", "verb", "to kill"), sourceSense("vrasje", "noun", "killing, murder")]);
    expect(voices.some(({ event, property }) => event.voice === "E" && property?.id === "transformation")).toBe(true);
    expect(voices.filter(({ event }) => event.voice === "A").every(({ property }) => property === null)).toBe(true);
    const spoken = [{ sourceRecordId: value.sourceSenses[1]!.recordId, soundIndex: 0, rawIpa: "/vrasje/", status: "NULL" as const, voicePath: [], reasonCodes: ["NUCLEUS_STRUCTURE_UNRESOLVED"] }];
    const withSpoken = investigateRecursiveVoicesV0_1(value, result, spoken);
    expect(withSpoken.investigations.map(({ event }) => event)).toEqual(voices.map(({ event }) => event));
    expect(withSpoken.investigations.some(({ pronunciationEvidenceRefs }) => pronunciationEvidenceRefs.some((reference) =>
      reference.evidenceIndex === 0 && reference.formRole === "EXPANDED" && reference.form === "vrasje"))).toBe(true);
    expect(withSpoken.investigations.every(({ pronunciationEvidenceRefs }) => pronunciationEvidenceRefs.every((reference) =>
      !(reference.formRole === "COMPONENT" && reference.form === "vrasje")))).toBe(true);
    expect(withSpoken.investigations.some(({ property }) => property?.id === "peace" || property?.id === "nourishment")).toBe(false);
  });
  test("keeps target senses with null sense IDs distinct", () => {
    const value = input("DIJE", [sourceSense("di", "verb", "to know"),
      { ...sourceSense("dije", "noun", "knowledge, learning", 0), senseId: null },
      { ...sourceSense("dije", "noun", "knowledge and understanding", 1), senseId: null }]);
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const first = investigateRecursiveVoicesV0_1(value, result);
    const second = investigateRecursiveVoicesV0_1(value, result);
    const targets = first.investigations.flatMap(({ wholeMeaning, sourceReferences }) => {
      const target = sourceReferences.find((source) => source.form === "dije");
      return target ? [[target.recordId, target.locator, target.senseId, target.senseOrdinal, target.glossOrdinal, wholeMeaning].join("|")] : [];
    });
    expect(new Set(targets).size).toBe(2);
    expect(second).toEqual(first);
  });

  test("keeps different glosses in the same null-sense record distinct", () => {
    const value = input("DIJE", [sourceSense("di", "verb", "to know"),
      { ...sourceSense("dije", "noun", "knowledge and learning", 0, 0), senseId: null },
      { ...sourceSense("dije", "noun", "knowledge and understanding", 0, 1), senseId: null }]);
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const output = investigateRecursiveVoicesV0_1(value, result).investigations;
    const glosses = output.flatMap(({ sourceReferences }) => sourceReferences
      .filter((source) => source.form === "dije")
      .map((source) => [source.recordId, source.senseOrdinal, source.glossOrdinal, source.gloss].join("|")));
    expect(new Set(glosses).size).toBe(2);
    expect(glosses.some((identity) => identity.includes("|0|0|knowledge and learning"))).toBe(true);
    expect(glosses.some((identity) => identity.includes("|0|1|knowledge and understanding"))).toBe(true);
  });

  test("keeps identical senses from distinct source records separate and deduplicates exact replays", () => {
    const first = sourceSense("dije", "noun", "knowledge, learning");
    const second = { ...first, recordId: first.recordId.replace("ordinal=0", "ordinal=1"),
      locator: first.locator.replace("/match/0", "/match/1") };
    const value = input("DIJE", [sourceSense("di", "verb", "to know"), first, second]);
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const original = investigateRecursiveVoicesV0_1(value, result);
    const duplicated = investigateRecursiveVoicesV0_1(value, { ...result,
      alternatives: [...result.alternatives, ...result.alternatives] });
    const targetRecords = original.investigations.flatMap(({ sourceReferences }) =>
      sourceReferences.filter((source) => source.form === "dije").map((source) => source.recordId));
    expect(new Set(targetRecords).size).toBe(2);
    const targetReferences = original.investigations.flatMap(({ sourceReferences }) =>
      sourceReferences.filter((source) => source.form === "dije"));
    expect(targetReferences.every((source) => Object.keys(source).sort().join(",") ===
      ["family", "form", "gloss", "glossOrdinal", "locator", "partOfSpeech", "recordId", "senseId", "senseOrdinal"].sort().join(","))).toBe(true);
    expect(new Set(original.investigations.map((investigation) => JSON.stringify(investigation))).size)
      .toBe(original.investigations.length);
    expect(duplicated.investigations).toEqual(original.investigations);
  });

  test("binds pronunciation only to its exact form and leaves invalid or unrelated evidence unresolved", () => {
    const value = input("VRASJE", [sourceSense("vras", "verb", "to kill"), sourceSense("vrasje", "noun", "killing, murder")]);
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const evidence = [{ sourceRecordId: value.sourceSenses[1]!.recordId, soundIndex: 0, rawIpa: "/vrasje/",
      status: "NULL" as const, voicePath: [] as const, reasonCodes: ["NUCLEUS_STRUCTURE_UNRESOLVED"] }];
    const bound = investigateRecursiveVoicesV0_1(value, result, evidence);
    expect(bound.investigations.some(({ pronunciationEvidenceRefs }) => pronunciationEvidenceRefs.some((reference) =>
      reference.formRole === "EXPANDED" && reference.form === "vrasje"))).toBe(true);
    expect(bound.investigations.every(({ pronunciationEvidenceRefs }) => pronunciationEvidenceRefs.every((reference) =>
      !(reference.formRole === "COMPONENT" && reference.form === "vrasje")))).toBe(true);
    expect(investigateRecursiveVoicesV0_1(value, result).investigations.every(({ pronunciationEvidenceRefs }) =>
      pronunciationEvidenceRefs.length === 0)).toBe(true);
    const unrelated = investigateRecursiveVoicesV0_1(value, result, [{ ...evidence[0]!, sourceRecordId: "unrelated-record" }]);
    expect(unrelated.investigations.every(({ pronunciationEvidenceRefs }) => pronunciationEvidenceRefs.length === 0)).toBe(true);
    const malformed = investigateRecursiveVoicesV0_1(value, result, [{ rawIpa: "/forged/" }] as never);
    expect(malformed.investigations.every(({ pronunciationEvidenceRefs }) => pronunciationEvidenceRefs.length === 0)).toBe(true);
  });

  test("lets aligned, competing, and absent comparisons inform but not determine Voice hypotheses", () => {
    const value = input("DIJE", [sourceSense("di", "verb", "to know"), sourceSense("dije", "noun", "knowledge, learning")]);
    const unit = planRecursiveContributionUnitsV0_1(value.word, value.spans, value.sourceSenses)
      .find(({ unit }) => unit.surface === "JE")!.unit;
    const pair = (base: string, baseGloss: string, expandedGloss: string) => ({
      base: [sourceSense(base, "verb", baseGloss)],
      expanded: [sourceSense(base + "je", "noun", expandedGloss)],
    });
    const competingPair = pair("hap", "to open", "opening");
    competingPair.expanded.push(sourceSense("hapje", "verb", "to spread across a wide area", 1));
    const withComparisons = { ...value, familyComparisons: [{ unit, pairs: [
      competingPair, pair("vras", "to kill", "killing"),
    ] }] };
    const comparedResult = buildRecursiveFunctionalEmbryoDiscoveryV0_1(withComparisons)!;
    const compared = investigateRecursiveVoicesV0_1(withComparisons, comparedResult).investigations;
    const eHypothesis = compared.find(({ event, comparisons }) => event.voice === "E" && comparisons.length > 0);
    expect(eHypothesis?.comparisons.some(({ classification, scopes, voiceContext }) =>
      classification === "SUPPORTING" && scopes.includes("INDIVIDUAL_VOICE_CONTEXT") && voiceContext?.relation === "ADDED")).toBe(true);
    expect(eHypothesis?.comparisons.some(({ classification, scopes }) =>
      classification === "COMPETING" && scopes.includes("CONTRASTING_OR_UNRESOLVED"))).toBe(true);
    expect(eHypothesis?.explanation).toContain("not an individual cause");
    expect(compared.some(({ event, property }) => event.voice === "E" && property?.id === "transformation")).toBe(true);
    const retainedI = compared.filter(({ event, relation }) => event.voice === "I" && relation === "RETAINED");
    expect(retainedI.length).toBeGreaterThan(0);
    expect(retainedI.every(({ comparisons }) => comparisons.every(({ scopes }) =>
      !scopes.includes("INDIVIDUAL_VOICE_CONTEXT")))).toBe(true);
    const withoutComparisons = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const exploratory = investigateRecursiveVoicesV0_1(value, withoutComparisons).investigations;
    expect(exploratory.some(({ event, property }) => event.voice === "E" && property?.id === "transformation")).toBe(true);
    expect(exploratory.every(({ comparisons }) => comparisons.length === 0)).toBe(true);
    const sameExploratoryContext = exploratory.find((candidate) => candidate.event.eventId === eHypothesis?.event.eventId &&
      candidate.relation === eHypothesis?.relation && candidate.base.surface === eHypothesis?.base.surface &&
      candidate.expanded.surface === eHypothesis?.expanded.surface && candidate.component.surface === eHypothesis?.component.surface &&
      candidate.baseMeaning === eHypothesis?.baseMeaning);
    expect(sameExploratoryContext).toBeDefined();
    expect(eHypothesis?.explanation).toContain("A supporting comparison");
    expect(eHypothesis?.explanation).not.toEqual(sameExploratoryContext?.explanation);
  });

  test("marks the bounded candidate output as incomplete when it omits further contexts", () => {
    const senses = [
      ...Array.from({ length: 12 }, (_, ordinal) => sourceSense("di", "verb", "to know", ordinal)),
      ...Array.from({ length: 12 }, (_, ordinal) => sourceSense("dije", "noun", "knowledge, learning", ordinal)),
    ];
    const value = input("DIJE", senses);
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    const output = investigateRecursiveVoicesV0_1(value, result);
    expect(output.investigations.length).toBeLessThanOrEqual(48);
    expect(output.truncated).toBe(true);
  });

  test("preserves both E events in the exact written MENDJEMADHËSI ledger", () => {
    const { voices } = investigate("MENDJEMADHËSI", [sourceSense("madh", "adj", "big, large"),
      sourceSense("mendjemadh", "adj", "arrogant, haughty, big-headed"), sourceSense("mendjemadhësi", "noun", "arrogance, haughtiness")]);
    const events = [...new Map(voices.map(({ event }) => [event.eventId, event])).values()].sort((a,b) => a.sourcePosition-b.sourcePosition);
    expect(events.map(({ voice }) => voice)).toEqual(["E", "E", "A", "Ë", "I"]);
  });
});

describe("partial possibility reasoning", () => {
  const word = "UNBALKSHMËRI";
  const derived: RecursiveFunctionalSourceSenseV0_1["relatedForms"] = [{
    form: "balkshëm",
    relation: "SOURCE_DERIVED_FORM",
    entryLocator: "jsonl://word/balksh%C3%ABm",
    sourceRelationAssertion: {
      assertionScope: "SOURCE_RECORD",
      sourceSenseId: null,
      sourceSenseOrdinal: null,
      sourceSenseIdentityStatus: "NOT_APPLICABLE",
      sourceAssertionOrdinal: 0,
      reasonCodes: [],
    },
  }];
  const absence = sourceSense("un", "prep", "without, minus");
  const action = sourceSense("balk", "verb", "to untangle", 0, 0, derived);
  const possibility = sourceSense("-shëm", "suffix", "Its meaning is comparable to -able.");
  const condition = sourceSense("-ëri", "suffix", "Forming nouns denoting the state or condition.");
  const target = sourceSense(word.toLowerCase(), "noun", "abstract noun of unbalkshëm");
  function investigate(senses: RecursiveFunctionalSourceSenseV0_1[], form = word) {
    const replay = input(form, senses);
    const recursive = buildRecursiveFunctionalEmbryoDiscoveryV0_1(replay)!;
    return buildIntegratedFunctionalReasoningV0_1(replay, recursive, {}).partialInvestigations ?? [];
  }

  test("connects a cited derivative to independent possibility support without binding it to the written gap", () => {
    const senses = [absence, action, possibility, condition, target];
    const rows = investigate(senses);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      operation: "ABSENCE_OF_POSSIBLE_ACTION",
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      wholeWordStatus: "UNRESOLVED",
      changedState: "The resulting condition is that the entity cannot undergo the action.",
      relatedPossibilityEvidence: {
        derivedForm: derived[0], citedForm: "unbalkshëm",
        affix: { recordId: possibility.recordId, senseId: possibility.senseId },
      },
      unresolvedComponents: [{ span: { surface: "SHM", start: 6, end: 9 }, meaning: null }],
    });
    expect(rows[0]!.components.map(({ span }) => span.surface)).toEqual(["UN", "BALK", "ËRI"]);
    expect(investigate(senses)).toEqual(rows);
  });

  test("retains absence and action while leaving possibility unresolved without the independent affix", () => {
    expect(investigate([absence, action, condition, target])).toEqual([expect.objectContaining({
      interaction: expect.stringContaining("the possibility of performing it remains unresolved"),
      changedState: null,
    })]);
    expect(investigate([absence, action, condition, target])[0]).not.toHaveProperty("relatedPossibilityEvidence");
  });

  test("cannot derive the action or derivative link from the target gloss or an incidental substring", () => {
    const targetMeaning = sourceSense(word.toLowerCase(), "noun", "impossible to untangle", 1);
    expect(investigate([absence, possibility, condition, target, targetMeaning])).toEqual([]);
    expect(investigate([absence, { ...action, relatedForms: [] }, possibility, condition, target, targetMeaning])).toEqual([]);
    expect(investigate([absence, action, possibility, condition, target], "UNABALKSHMËRI")).toEqual([]);
  });

  test("allows an exactly written possibility suffix with independently bound action and absence", () => {
    const rows = investigate([absence, action, possibility], "UNBALKSHËM");
    expect(rows).toEqual([expect.objectContaining({
      operation: "ABSENCE_OF_POSSIBLE_ACTION",
      components: expect.arrayContaining([expect.objectContaining({
        role: "possibility", binding: "EXACT_WRITTEN_FORM", span: expect.objectContaining({ surface: "SHËM" }),
      })]),
    })]);
  });
});

describe("source-linked possibility action", () => {
  const word = "UNPLOCKUESHËM";
  const verb = sourceSense("plockoj", "verb", "to fold");
  const owner = sourceSense(word.toLowerCase(), "adj", "unfoldable");
  const relation: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number] = {
    form: verb.form,
    relation: "SOURCE_RELATED_FORM",
    entryLocator: "jsonl://word/plockoj",
    sourceRelationAssertion: {
      assertionScope: "SOURCE_SENSE",
      sourceSenseId: owner.senseId,
      sourceSenseOrdinal: owner.senseOrdinal,
      sourceSenseIdentityStatus: "VERIFIED",
      sourceAssertionOrdinal: 0,
      reasonCodes: [],
    },
  };
  const linkedOwner = { ...owner, relatedForms: [relation] };
  const anchors = [sourceSense("un", "prep", "without, minus"), sourceSense("-shëm", "suffix", "Comparable to -able.")];
  function investigate(senses: RecursiveFunctionalSourceSenseV0_1[]) {
    const grounded = input(word, [...anchors, ...senses]);
    const recursive = buildRecursiveFunctionalEmbryoDiscoveryV0_1(grounded);
    return recursive ? buildIntegratedFunctionalReasoningV0_1(grounded, recursive, {}).partialInvestigations ?? [] : [];
  }

  test("preserves the source-owned relation and the verb sense outside the written bindings", () => {
    expect(investigate([linkedOwner, verb, { ...verb, senseOrdinal: 1, senseId: "unrelated", gloss: "to swim" }]))
      .toEqual([expect.objectContaining({
        relatedActionEvidence: { binding: "NEARBY_LEXICAL_PROBE", owner: expect.objectContaining({ senseId: owner.senseId }),
          assertion: relation, verb: expect.objectContaining({ senseId: verb.senseId }) },
        components: [expect.objectContaining({ role: "absence" }), expect.objectContaining({ role: "possibility" })],
        unresolvedComponents: [{ span: { surface: "PLOCKUE", start: 2, end: 9, reductionIds: [] }, meaning: null }],
      })]);
  });

  test("requires the cited verb and valid ownership rather than spelling or a target gloss alone", () => {
    expect(investigate([linkedOwner])).toEqual([]);
    expect(investigate([owner, verb])).toEqual([]);
    expect(investigate([linkedOwner, { ...verb, gloss: "to swim" }])).toEqual([]);
    expect(investigate([{ ...owner, relatedForms: [{
      ...relation, sourceRelationAssertion: { ...relation.sourceRelationAssertion, sourceSenseIdentityStatus: "UNKNOWN_OR_NULL" },
    }] }, verb])).toEqual([]);
    expect(investigate([{ ...owner, relatedForms: [{
      ...relation, sourceRelationAssertion: { ...relation.sourceRelationAssertion, sourceSenseId: "different-sense" },
    }] }, verb])).toEqual([]);
  });
});

describe("comparative action to event", () => {
  const word = "BALKJE";
  const action = sourceSense("balk", "verb", "to lose, misplace");
  const event = sourceSense("balkje", "noun", "loss");
  const witness = {
    family: "OEWN" as const, form: "loss", partOfSpeech: "noun", recordId: "00068346-n",
    locator: "oewn:2025:00068346-n#loss%1:04:00::", senseId: "loss%1:04:00::",
    senseOrdinal: 2, glossOrdinal: 0, gloss: "the act of losing someone or something",
  };
  const label = "an independently reported action is expressed as the compared event";
  function build(base = action, comparison = witness) {
    const local = input(word, [base, event]);
    const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1(word)!;
    const probes = planComparativeActionEventProbesV0_1(plan, word, local.sourceSenses);
    const withEvidence = {
      ...local,
      sourceSenses: [...local.sourceSenses, ...projectComparativeActionEventSensesV0_1([comparison], probes)],
    };
    return buildRecursiveFunctionalEmbryoDiscoveryV0_1(withEvidence)!;
  }

  test("records a sense-specific event comparison while leaving JE independently unresolved", () => {
    const result = build();
    const steps = result.alternatives.flatMap(({ steps }) => steps);
    expect(steps).toEqual([expect.objectContaining({
      transformation: label, senseRelationshipStatus: "SUPPORTED_EXPLORATORY",
      baseSense: expect.objectContaining({ senseId: action.senseId }),
      expandedSense: expect.objectContaining({ senseId: event.senseId }),
      sourceReferences: expect.arrayContaining([witness]),
      addedComponents: [expect.objectContaining({
        span: expect.objectContaining({ surface: "JE", start: 4, end: 6 }),
        sourceMeanings: [], sourceMeaningMatch: "UNKNOWN_OR_NULL", independentMeaning: null,
      })],
    })]);
    expect(build()).toEqual(result);
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(input(word, [action, event]))?.alternatives).toEqual([]);
  });

  test.each([
    ["incidental vocabulary", action.gloss, "the value lost in a transaction"],
    ["role reversal", "to get lost", witness.gloss],
    ["different participant", "to lose a race", witness.gloss],
    ["scope restriction", "to lose (in a competition)", witness.gloss],
    ["specific additional entity", "to lose", "the act of losing money in business"],
    ["incompatible voice", "to lose", "the event of being lost"],
  ])("rejects %s", (_label, gloss, definition) => {
    expect(build({ ...action, gloss }, { ...witness, gloss: definition }).alternatives.flatMap(({ steps }) => steps)
      .some(({ transformation }) => transformation === label)).toBe(false);
  });

  test("does not substitute a birth kinship relation for the event of being born", () => {
    const local = input(word, [sourceSense("balk", "verb", "to be born"), sourceSense("balkje", "noun", "birth")]);
    const probes = planComparativeActionEventProbesV0_1(planRecursiveFunctionalEmbryoDiscoveryV0_1(word)!, word, local.sourceSenses);
    const kinship = { ...witness, form: "birth", senseId: "birth%1:24:00::", recordId: "13835977-n",
      locator: "oewn:2025:13835977-n#birth%1:24:00::", gloss: "the kinship relation of an offspring to the parents" };
    expect(projectComparativeActionEventSensesV0_1([kinship], probes)).toEqual([]);
  });

  test("drops invalid witness identity and preserves the no-evidence result", () => {
    const legacy = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input(word, [action, event]));
    expect(build(action, { ...witness, locator: "oewn:2025:99999999-n#loss%1:04:00::" })).toEqual(legacy);
    expect(build(action, { ...witness, form: "other", senseId: "other%1:04:00::" })).toEqual(legacy);
  });

  test("plans at most two noun probes anchored to a written verb expansion", () => {
    const local = input(word, [action, event, sourceSense("balkje", "noun", "birth", 1), sourceSense("balkje", "noun", "birthplace", 2)]);
    expect([...planComparativeActionEventProbesV0_1(planRecursiveFunctionalEmbryoDiscoveryV0_1(word)!, word, local.sourceSenses).keys()])
      .toEqual(["loss", "birth"]);
  });
});

describe("comparative passive results", () => {
  const word = "BALKJE";
  const choice = {
    family: "OEWN" as const, form: "choice", partOfSpeech: "noun", recordId: "05798247-n",
    locator: "oewn:2025:05798247-n#choice%1:09:00::", senseId: "choice%1:09:00::",
    senseOrdinal: 0, glossOrdinal: 0, gloss: "the person or thing chosen or selected",
  };
  const grammar = {
    family: "OEWN", lemma: "choose", form: "chosen", formOrdinal: 1,
    locator: "oewn:2025:entries-c.json#/choose/v/form/1",
  };
  function setup(actionGloss = "to choose", nounGloss = "choice, selection") {
    const local = input(word, [sourceSense("balk", "verb", actionGloss), sourceSense("balkje", "noun", nounGloss)]);
    const planner = planRecursiveFunctionalEmbryoDiscoveryV0_1(word)!;
    const events = planComparativeActionEventProbesV0_1(planner, word, local.sourceSenses);
    const plan = planComparativePassiveResultProbesV0_1(planner, word, local.sourceSenses, [...events.keys()]);
    return { local, plan };
  }

  test("combines coordinated glosses with attested irregular morphology and an affected entity", () => {
    const { local, plan } = setup();
    expect(plan.lemmas).toEqual(["choice", "selection"]);
    expect(planPassiveResultVerbLookupV0_1([choice], plan)).toBe("choose");
    const { senses, morphology } = projectComparativePassiveResultSensesV0_1([choice], plan, [
      { ...grammar, form: "chose", formOrdinal: 0, locator: "oewn:2025:entries-c.json#/choose/v/form/0" }, grammar,
    ]);
    expect(morphology).toEqual(grammar);
    const payload = { ...local, sourceSenses: [...local.sourceSenses, ...senses], passiveResultMorphology: morphology };
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(payload)!;
    expect(result.alternatives[0]).toMatchObject({
      status: "PARTIAL_CHAIN",
      steps: [{
        transformation: "the noun may name the entity affected by the action",
        comparativeGrammarEvidence: grammar,
        sourceReferences: expect.arrayContaining([choice]),
        addedComponents: [expect.objectContaining({ independentMeaning: null, sourceMeanings: [] })],
      }],
    });
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(payload)).toEqual(result);
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1({ ...payload, passiveResultMorphology: undefined })?.alternatives).toEqual([]);
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1({
      ...payload, passiveResultMorphology: { ...morphology!, locator: "invalid" },
    })?.alternatives).toEqual([]);
  });

  test("uses the state reading of a coordinated action without an extra verb read", () => {
    const { local, plan } = setup("to bind, connect, tie, fasten", "connection");
    const state = { ...choice, form: "connection", senseId: "connection%1:26:00::", recordId: "14442568-n",
      locator: "oewn:2025:14442568-n#connection%1:26:00::", gloss: "the state of being connected" };
    expect(planPassiveResultVerbLookupV0_1([state], plan)).toBeNull();
    const { senses, morphology } = projectComparativePassiveResultSensesV0_1([state], plan, []);
    expect(morphology).toBeUndefined();
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1({
      ...local, sourceSenses: [...local.sourceSenses, ...senses],
    })?.alternatives[0]?.steps[0]?.transformation)
      .toBe("an action may leave an entity or relationship in the compared condition");
  });

  test.each([
    "one of a number of things from which only one can be chosen",
    "an instrumentality that connects",
    "an open or empty space in or between things",
    "the rising of the sun",
    "the person or thing choosing",
    "the person or thing chosen by the winner",
    "the person or thing chose",
  ])("rejects an incompatible comparative definition: %s", (gloss) => {
    const { plan } = setup();
    expect(projectComparativePassiveResultSensesV0_1([{ ...choice, gloss }], plan, [grammar]).senses).toEqual([]);
  });

  test("rejects missing, incorrect or mislocated inflection and noun evidence", () => {
    const { plan } = setup();
    expect(projectComparativePassiveResultSensesV0_1([choice], plan, []).senses).toEqual([]);
    expect(projectComparativePassiveResultSensesV0_1([choice], plan, [{ ...grammar, form: "chose" }]).senses).toEqual([]);
    expect(projectComparativePassiveResultSensesV0_1([choice], plan, [{ ...grammar, formOrdinal: 0 }]).senses).toEqual([]);
    expect(projectComparativePassiveResultSensesV0_1([{ ...choice, locator: "wrong" }], plan, [grammar]).senses).toEqual([]);
    expect(projectComparativePassiveResultSensesV0_1([choice], setup("to choose (in an election)").plan, [grammar]).senses).toEqual([]);
    expect(projectComparativePassiveResultSensesV0_1([choice], setup("to be chosen").plan, [grammar]).senses).toEqual([]);
  });

  test("keeps existing event probes ahead of extra noun alternatives under the shared cap", () => {
    const { plan } = setup("to choose", "choice, selection, preference");
    expect(planComparativePassiveResultProbesV0_1(
      planRecursiveFunctionalEmbryoDiscoveryV0_1(word)!, word,
      setup("to choose", "choice, selection, preference").local.sourceSenses, ["election"],
    ).lemmas).toEqual(["election", "choice"]);
    expect(plan.lemmas).toHaveLength(2);
  });
});

describe("sense-owned alternative verb relation", () => {
  const word = "MBILUMEJ";
  const owner: RecursiveFunctionalSourceSenseV0_1 = {
    ...sourceSense("lumej", "verb", "alternative form of lumo"),
    alternativeVerbAssertion: {
      form: "lumo", relation: "SOURCE_ALTERNATIVE_FORM", entryLocator: "jsonl://word/lumo",
      sourceRelationAssertion: {
        assertionScope: "SOURCE_SENSE", sourceSenseId: "lumej-0", sourceSenseOrdinal: 0,
        sourceSenseIdentityStatus: "VERIFIED", sourceAssertionOrdinal: 0, reasonCodes: [],
      },
    },
  };
  const modifier = sourceSense("mbi", "prep", "over");
  const target = sourceSense("mbilumej", "verb", "to overprint");
  const action = sourceSense("lumo", "verb", "to print a label");
  const comparison: RecursiveFunctionalSourceSenseV0_1 = {
    ...sourceSense("overprint", "verb", "print a label or labels above to mark the paper"),
    family: "OEWN", recordId: "99999991-v", senseId: "overprint%2:36:00::",
    locator: "oewn:2025:99999991-v#overprint%2:36:00::",
  };
  const direct = sourceSense("lumej", "verb", "to whistle", 1);
  const check = (sourceSenses = [modifier, owner, target, direct], evidence: unknown = {
    actions: [action], comparisons: [comparison],
  }) => {
    const value = input(word, sourceSenses);
    const recursive = buildRecursiveFunctionalEmbryoDiscoveryV0_1(value)!;
    return buildIntegratedFunctionalReasoningV0_1(value, recursive, { relationalPointerEvidence: evidence });
  };

  test("adds a specific positional relation for a separately referenced verb with an unrelated exact sibling", () => {
    const result = check();
    expect(result).toMatchObject({ noSingleWinner: true, userDecisionPosture: "user_decides" });
    expect(result.connections).toEqual([]);
    expect(result.partialInvestigations).toEqual([expect.objectContaining({
      operation: "SOURCE_LINKED_RELATIONAL_ACTION",
      wholeWordStatus: "UNRESOLVED",
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      interaction: expect.stringContaining("label placed above"),
      changedState: "The label may lie above the affected material.",
      components: [expect.objectContaining({ binding: "EXACT_WRITTEN_FORM", sourceForm: "mbi" })],
      unresolvedComponents: [expect.objectContaining({ span: expect.objectContaining({ surface: "LUMEJ" }), meaning: null })],
      relationalPointerEvidence: expect.objectContaining({
        owner: expect.objectContaining({ senseId: owner.senseId }),
        action: expect.objectContaining({ form: "lumo", senseId: action.senseId }),
        target: expect.objectContaining({ senseId: target.senseId }),
        comparison: expect.objectContaining({ senseId: comparison.senseId }),
      }),
    })]);
    expect(check()).toEqual(result);
  });

  test("rejects wrong direction, unsupported predicates and malformed comparative evidence", () => {
    for (const witness of [
      { ...comparison, gloss: "print a label below to mark the paper" },
      { ...comparison, gloss: "remove a label above to mark the paper" },
      { ...comparison, locator: "oewn:2025:other-sense" },
    ]) {
      expect(check(undefined, { actions: [action], comparisons: [witness] }).partialInvestigations).toBeUndefined();
    }
    expect(check(undefined, { actions: [], comparisons: [comparison] }).partialInvestigations).toBeUndefined();
  });

  test("rejects forged ownership, ambiguity, self-reference and an alias presented as written evidence", () => {
    const assertion = owner.alternativeVerbAssertion!;
    const reversed = { ...owner, alternativeVerbAssertion: {
      ...assertion, sourceRelationAssertion: { ...assertion.sourceRelationAssertion, sourceSenseId: action.senseId },
    } };
    const ambiguous = {
      ...owner, senseOrdinal: 2, senseId: "lumej-2", alternativeVerbAssertion: {
        ...assertion, sourceRelationAssertion: { ...assertion.sourceRelationAssertion, sourceSenseId: "lumej-2", sourceSenseOrdinal: 2 },
      },
    };
    const self = { ...owner, gloss: "alternative form of lumej", alternativeVerbAssertion: {
      ...assertion, form: "lumej", entryLocator: "jsonl://word/lumej",
    } };
    for (const owners of [[reversed], [owner, ambiguous], [self], []]) {
      expect(check([modifier, target, direct, ...owners]).partialInvestigations).toBeUndefined();
    }
    const cycle = {
      ...action, alternativeVerbAssertion: { ...assertion, form: "lumej", entryLocator: "jsonl://word/lumej" },
    };
    for (const verb of [direct, cycle, sourceSense("lumo", "verb", "to paint a label")]) {
      expect(check(undefined, { actions: [verb], comparisons: [comparison] }).partialInvestigations).toBeUndefined();
    }
  });
});

describe("created product comparisons", () => {
  const word = "FASKOJE";
  const base = sourceSense("fasko", "verb", "to paint");
  const target = sourceSense("faskoje", "noun", "painting, paint");
  const value = input(word, [base, target]);
  const label = "the expansion may name a product created through the action";
  const witness = (recordId: string, lexicalFile: string, gloss: string, senseOrdinal = 0): RecursiveFunctionalSourceSenseV0_1 => ({
    ...sourceSense("painting", "noun", gloss, senseOrdinal),
    family: "OEWN", recordId, senseId: `painting%1:${lexicalFile}:00::`,
    locator: `oewn:2025:${recordId}#painting%1:${lexicalFile}:00::`,
  });
  const product = witness("99999901-n", "06", "a picture created by painting");
  const inferredSteps = (evidence: RecursiveFunctionalSourceSenseV0_1[]) =>
    buildRecursiveFunctionalEmbryoDiscoveryV0_1({
      ...value, sourceSenses: [...value.sourceSenses, ...evidence],
    })!.alternatives;

  test("retains a generated artifact beside a generic transformation without promoting the product into a chain", () => {
    expect(planComparativeCreatedProductProbesV0_1(
      planRecursiveFunctionalEmbryoDiscoveryV0_1(word)!, word, value.sourceSenses,
    )).toEqual(["painting"]);
    const alternatives = inferredSteps([product]);
    const row = alternatives.find(({ steps }) => steps.some((step) => step.transformation === label));
    expect(row).toMatchObject({
      status: "PARTIAL_CHAIN",
      explanation: expect.stringContaining("may name the resulting picture"),
      steps: [expect.objectContaining({
        baseSense: expect.objectContaining({ senseId: base.senseId }),
        expandedSense: expect.objectContaining({ senseId: target.senseId }),
        addedComponents: [expect.objectContaining({ independentMeaning: null, sourceMeaningMatch: "UNKNOWN_OR_NULL" })],
      })],
    });
    expect(alternatives).toEqual(expect.arrayContaining(inferredSteps([])));
    expect(inferredSteps([product])).toEqual(alternatives);
  });

  test("rejects processes, existing entities, mismatching methods and invalid references", () => {
    for (const row of [
      witness("99999901-n", "04", "a picture created by painting"),
      witness("99999901-n", "06", "a surface that was painted"),
      witness("99999901-n", "06", "a picture created by engraving"),
    ]) {
      expect(inferredSteps([row]).flatMap(({ steps }) => steps).some(({ transformation }) => transformation === label)).toBe(false);
    }
    const invalid = { ...product, locator: "oewn:2025:wrong" };
    expect(projectComparativeCreatedProductSensesV0_1([invalid], ["painting"], [], 2).senses).toEqual([]);
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1({ ...value, sourceSenses: [...value.sourceSenses, invalid] })).toBeNull();
  });

  test("retains dependent process and artifact witnesses together and deduplicates their existing identities", () => {
    const artifact = witness("99999901-n", "06", "a figure created by shaping material to create a shape");
    const process = witness("99999902-n", "04", "shaping hard material to create a desired shape", 1);
    const wrongProcess = { ...process, gloss: "heating hard material to create a desired shape" };
    expect(projectComparativeCreatedProductSensesV0_1([artifact, process], ["painting"], [], 1))
      .toEqual({ capped: true, senses: [] });
    expect(projectComparativeCreatedProductSensesV0_1([artifact, process, process], ["painting"], [process], 1))
      .toEqual({ capped: false, senses: [artifact] });
    expect(projectComparativeCreatedProductSensesV0_1([artifact, wrongProcess], ["painting"], [], 2).senses)
      .toEqual([]);
    expect(inferredSteps([artifact]).flatMap(({ steps }) => steps).some(({ transformation }) => transformation === label)).toBe(false);
    const retained = inferredSteps([artifact, process]).flatMap(({ steps }) => steps)
      .find(({ transformation }) => transformation === label);
    expect(retained?.sourceReferences.map(({ senseId }) => senseId)).toEqual([
      base.senseId, target.senseId, artifact.senseId, process.senseId,
    ]);
  });
});


test("joins only identical participant and state bindings in structured knowledge", () => {
  const initial = { entity: "recipient", state: "waiting" };
  const intermediate = { entity: "recipient", state: "informed" };
  const finish = { entity: "recipient", state: "ready" };
  const first = { id: "inform", actor: "worker", action: "inform the recipient", requires: initial, yields: intermediate };
  const compatible = { id: "prepare", actor: "worker", action: "prepare the recipient", requires: intermediate, yields: finish };
  const wrongParticipant = { ...compatible, id: "other", requires: { entity: "worker", state: "informed" } };
  const wrongState = { ...compatible, id: "wrong-state", requires: { entity: "recipient", state: "ready" } };
  const record = {
    id: "fixture", groundingId: "fixture", version: "v0_2", status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    concept: "preparation", participants: [{ id: "worker", label: "the worker" }, { id: "recipient", label: "the recipient" }],
    assumption: "communication is available", initial, unresolved: "Later action remains unresolved.",
    relationships: [wrongParticipant, first, wrongState, compatible],
  };
  expect(composeFunctionalRelationshipsV0_2(record)).toEqual([[first, compatible]]);
  expect(composeFunctionalRelationshipsV0_2({ ...record, relationships: [wrongParticipant, first, wrongState] }))
    .toEqual([[first]]);
});

describe("native Albanian property transformations", () => {
  const property = sourceSense("balt", "adj", "soft");
  const synset = "01234567-v";
  const target = (gloss: string): RecursiveFunctionalSourceSenseV0_1 => ({
    ...sourceSense("baltoj", "verb", gloss),
    family: "AlbaNet",
    senseId: synset,
    recordId: `${ALBANET_SOURCE_FAMILY_ID_V0_1}:${synset}:lemma=baltoj`,
    locator: `${ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1}#synset=${synset};lemma=baltoj`,
  });
  const nativeSteps = (result: ReturnType<typeof buildRecursiveFunctionalEmbryoDiscoveryV0_1>) =>
    result?.alternatives.flatMap(({ steps }) => steps)
      .filter(({ transformation }) => transformation.includes("native Albanian")) ?? [];

  test.each([
    ["e bëj balt diçka", "action directed at something", "comes to have the property"],
    ["e bëj më të balt", "action directed at an entity", "increases the degree"],
    ["bëhet i balt", "entity itself", "comes to have the property"],
  ])("binds a positive result predicate in %s only under the explicit replay option", (gloss, role, state) => {
    const legacy = input("BALTOJ", [property, target(gloss)]);
    const request = { ...legacy, nativeAlbanianPropertyTransformation: true as const };
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(request);
    expect(nativeSteps(buildRecursiveFunctionalEmbryoDiscoveryV0_1(legacy))).toHaveLength(0);
    expect(nativeSteps(result)).toHaveLength(1);
    expect(nativeSteps(result)[0]?.explanation).toContain(role);
    expect(nativeSteps(result)[0]?.explanation).toContain(state);
    expect(nativeSteps(result)[0]?.addedComponents).toMatchObject([{ independentMeaning: null }]);
    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(JSON.parse(JSON.stringify(request)))).toEqual(result);
  });

  test.each([
    ["nuk e bëj balt diçka", [property]],
    ["e bëj të kuq duke përdorur balt", [property]],
    ["e bëj balt diçka; bëhet i balt", [property]],
    ["e bëj balt diçka", [sourceSense("balt", "noun", "mud")]],
    ["e bëj balt diçka", [property, sourceSense("balt", "adj", "weak", 1)]],
  ] as const)("abstains from a negated, incidental or ambiguous binding for %s", (gloss, bases) => {
    const request = { ...input("BALTOJ", [...bases, target(gloss)]), nativeAlbanianPropertyTransformation: true as const };
    expect(nativeSteps(buildRecursiveFunctionalEmbryoDiscoveryV0_1(request))).toHaveLength(0);
  });
});

describe("contextual reference investigation", () => {
  const partials = (request: RecursiveFunctionalEmbryoDiscoveryInputV0_1) =>
    buildIntegratedFunctionalReasoningV0_1(request, buildRecursiveFunctionalEmbryoDiscoveryV0_1(request)!, {})
      .partialInvestigations?.filter(({ operation }) => operation === "STRUCTURED_WRITTEN_ROLE_BINDING") ?? [];

  test("binds precedence to the independently supported temporal domain without selecting a cutoff", () => {
    const relation = sourceSense("para", "prep", "before");
    const account = sourceSense("histori", "noun", "një përshkrim e asaj cfare ka ndodhur ne te shkuarën");
    const request = input("PARAHISTORI", [relation, account, sourceSense("para", "noun", "money", 1)]);
    const rows = partials(request);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      changedState: null,
      wholeWordStatus: "UNRESOLVED",
      interaction: expect.stringContaining("before the period it describes"),
      components: [
        { span: { surface: "PARA" }, sourceReference: { senseId: relation.senseId } },
        { span: { surface: "HISTORI" }, sourceReference: { senseId: account.senseId } },
      ],
    });
    expect(partials(JSON.parse(JSON.stringify(request)))).toEqual(rows);
    const unsupported = { ...account, gloss: "a piece of stone" };
    expect(partials(input("PARAHISTORI", [relation, unsupported]))[0]).toMatchObject({
      components: [{ sourceForm: "para" }],
      unresolvedComponents: [{ span: { surface: "HISTORI" }, meaning: null }],
    });
  });

  test("nominates the recorded noun lemma without borrowing from a nested dawn verb", () => {
    const relation = sourceSense("pas", "prep", "after");
    const written = sourceSense("dite", "noun", "indefinite dative/ablative singular of ditë");
    const nested = sourceSense("di", "verb", "to dawn (daylight)");
    const request = input("PASDITE", [relation, written, nested]);
    expect(planContextualReferenceFormsV0_1(request.word, request.spans, request.sourceSenses)).toEqual(["ditë"]);
    expect(partials(request)[0]).toMatchObject({
      components: [{ sourceForm: "pas" }],
      unresolvedComponents: [{ span: { surface: "DITE" }, meaning: null }],
    });
    const rows = partials({ ...request, sourceSenses: [...request.sourceSenses, sourceSense("ditë", "noun", "day")] });
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      components: [
        { sourceForm: "pas" },
        { sourceForm: "dite", span: { surface: "DITE" }, contributionHypothesis: expect.stringContaining("independently reported sense “day”") },
      ],
      interaction: expect.stringContaining("does not select an edge"),
    });
  });

  test("opens a boundary slot without fabricating a reference or treating an interior substring as a modifier", () => {
    const relation = sourceSense("jashtë", "prep", "outside");
    const word = "JASHTËZAKONSHËM";
    const unrelated = sourceSense("zakonshëm", "noun", "a tool", 0);
    const rows = partials(input(word, [relation, unrelated, sourceSense(word.toLowerCase(), "adj", "unusual")]));
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      interaction: expect.stringContaining("without implying movement"),
      components: [{ sourceForm: "jashtë" }],
      unresolvedComponents: [{ span: { surface: "ZAKONSHËM" }, meaning: null }],
    });
    expect(partials(input("AJASHTËZAKONSHËM", [relation, unrelated]))).toEqual([]);
  });
});

describe("native component role composition", () => {
  const integrated = (request: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
    operations: Parameters<typeof buildIntegratedFunctionalReasoningV0_1>[2] = {}) =>
    buildIntegratedFunctionalReasoningV0_1(request, buildRecursiveFunctionalEmbryoDiscoveryV0_1(request)!, operations);
  const roles = (request: RecursiveFunctionalEmbryoDiscoveryInputV0_1) =>
    integrated(request).partialInvestigations?.filter(({ operation }) => operation === "STRUCTURED_WRITTEN_ROLE_BINDING") ?? [];

  test.each([["MESNATË", "natë", "night"], ["MESDITË", "ditë", "day"]])(
    "locates an interior time with exact component provenance for %s",
    (word, form, gloss) => {
      const middle = sourceSense("mes", "noun", "middle");
      const interval = sourceSense(form, "noun", gloss);
      const request = input(word, [middle, interval]);
      const rows = roles(request);
      expect(rows).toHaveLength(1);
      expect(rows[0]).toMatchObject({
        claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        wholeWordStatus: "UNRESOLVED",
        changedState: null,
        components: [{ sourceReference: middle }, { sourceReference: interval }].map(({ sourceReference }) => ({
          sourceReference: { senseId: sourceReference.senseId, gloss: sourceReference.gloss, locator: sourceReference.locator },
        })),
        interaction: expect.stringContaining("an earlier and a later portion"),
      });
      expect(roles(JSON.parse(JSON.stringify(request)))).toEqual(rows);
      expect(roles(input(word, [middle, { ...interval, gloss: "a stone tool" }]))).toEqual([]);
      const altered = input(word, [middle, { ...interval, locator: middle.locator }]);
      expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(altered)).toBeNull();
      expect(roles(input(word, [interval, sourceSense("mes", "noun", "an area far from surrounding districts")]))).toEqual([]);
    },
  );

  test("the geometry and written operand are both required for a crossing", () => {
    const word = sourceSense("fjalë", "noun", "word");
    const senseId = "03135532-n";
    const crossing = {
      ...sourceSense("kryq", "noun", "Send që bëhet nga dy vija, shufra etj., të cilat presin njëra-tjetrën."),
      family: "AlbaNet" as const, senseId,
      recordId: `${ALBANET_SOURCE_FAMILY_ID_V0_1}:${senseId}:lemma=kryq`,
      locator: `${ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1}#synset=${senseId};lemma=kryq`,
    };
    expect(roles(input("FJALËKRYQ", [word, crossing]))[0]).toMatchObject({
      interaction: expect.stringContaining("shared letter position"), changedState: null,
      components: [{ span: { surface: "FJALË" } }, { span: { surface: "KRYQ" }, sourceReference: { senseId } }],
    });
    expect(roles(input("FJALËKRYQ", [word, sourceSense("kryq", "noun", "cross")]))).toEqual([]);
    expect(roles(input("FJALËKRYQ", [{ ...word, gloss: "elephant" }, crossing]))).toEqual([]);
  });

  test("keeps shorter feeding senses as source facts without presenting unsupported activity", () => {
    const together = sourceSense("bashkë", "adv", "together");
    const guilt = sourceSense("fajësi", "noun", "guilt (the state of being guilty)");
    const feeding = sourceSense("faj", "verb", "to sate (with food or drink), gorge, stuff");
    const partialComponentRecords = [together, guilt, feeding].map((sense) => ({
      form: sense.form, partOfSpeech: sense.partOfSpeech, sourceRecordId: sense.recordId,
      entryLocator: sense.locator, senses: [{ senseId: sense.senseId, glosses: [sense.gloss] }],
    }));
    const request = input("BASHKËFAJËSI", [together, guilt, feeding]);
    const rows = integrated(request, { partialComponentRecords }).partialInvestigations ?? [];
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      interaction: expect.stringContaining("bear responsibility for the same matter"),
      components: [{ span: { surface: "BASHKË" } }, { span: { surface: "FAJËSI" } }],
    });
    const remaining = input(request.word, [together, feeding]);
    const ablatedRecords = partialComponentRecords.filter(({ form }) => form !== guilt.form);
    const ablated = integrated(remaining, { partialComponentRecords: ablatedRecords }).partialInvestigations;
    expect(ablated).toEqual([expect.objectContaining({
      operation: "JOINT_PARTICIPATION",
      interaction: expect.stringContaining("how it relates to the modifier, remains unresolved"),
      changedState: null,
      wholeWordStatus: "UNRESOLVED",
      components: [
        expect.objectContaining({ span: expect.objectContaining({ surface: "BASHKË" }) }),
        expect.objectContaining({ role: "attested smaller activity",
          sourceReference: expect.objectContaining({ senseId: feeding.senseId, gloss: feeding.gloss }) }),
      ],
      unresolvedComponents: [{ span: { surface: "ËSI", start: 9, end: 12, reductionIds: [] }, meaning: null }],
    })]);
  });
});


describe("source-matched action consequences", () => {
  const active = sourceSense("rrudh", "verb", "to cause to wrinkle, shrink, withdraw (also troops), become smaller (also territories)");
  const affected = sourceSense("rrudhem", "verb", "to wrinkle, shrink, withdraw (also troops), become smaller (also territories)");
  const voice = sourceSense("-em", "suffix", "Forms verbs in mediopassive voice from active voice");
  const investigations = (senses: typeof active[]) => {
    const request = input("RRUDHEM", senses);
    return buildIntegratedFunctionalReasoningV0_1(request, buildRecursiveFunctionalEmbryoDiscoveryV0_1(request)!, {})
      .partialInvestigations ?? [];
  };
  test("keeps the same affected entity in a conditional change and leaves the suffix unbound", () => {
    expect(investigations([active, affected, voice])).toEqual([expect.objectContaining({
      interaction: expect.stringContaining("the affected entity undergoes the change"),
      changedState: expect.stringContaining("the same affected entity becomes smaller than before"),
      unresolvedComponents: [expect.objectContaining({ span: expect.objectContaining({ surface: "EM" }), meaning: null })],
      wholeWordStatus: "UNRESOLVED",
    })]);
    expect(investigations([active, affected])).toEqual([]);
    expect(investigations([active, { ...affected, gloss: "to become larger" }, voice])).toEqual([]);
  });
});

describe("source-owned functional family coverage", () => {
  const link = (form: string, owner: RecursiveFunctionalSourceSenseV0_1): RecursiveFunctionalSourceSenseV0_1["relatedForms"][number] => ({
    form, relation: "SOURCE_DERIVED_FORM", entryLocator: "jsonl://word/" + encodeURIComponent(form),
    sourceRelationAssertion: { assertionScope: "SOURCE_SENSE", sourceSenseId: owner.senseId,
      sourceSenseOrdinal: owner.senseOrdinal, sourceSenseIdentityStatus: "VERIFIED", sourceAssertionOrdinal: 0, reasonCodes: [] },
  });
  const replay = (request: RecursiveFunctionalEmbryoDiscoveryInputV0_1) =>
    buildIntegratedFunctionalReasoningV0_1(request, buildRecursiveFunctionalEmbryoDiscoveryV0_1(request)!, {})
      .partialInvestigations ?? [];

  test("opens a whole short base only and requires the linked sense to retain its property", () => {
    const base = sourceSense("zor", "adv", "hard, difficult");
    const owned = { ...base, relatedForms: [link("zorshëm", base)] };
    const witness = sourceSense("zorshëm", "adj", "difficult, hard");
    const request = { ...input("ZOR", [owned]), linkedFamilySenses: [witness] };
    expect(request.spans).toEqual([{ surface: "ZOR", start: 0, end: 3, reductionIds: [] }]);
    expect(replay(request)).toEqual([expect.objectContaining({
      interaction: expect.stringContaining("the same property"),
      changedState: null, wholeWordStatus: "UNRESOLVED",
    })]);
    expect(replay({ ...request, linkedFamilySenses: [] })).toEqual([]);
    expect(replay({ ...request, linkedFamilySenses: [{ ...witness, gloss: "soft" }] })).toEqual([]);
    expect(replay({ ...request, sourceSenses: [base] })).toEqual([]);
  });

  test("tests compatible and incompatible linked readings before projecting a property", () => {
    const base = sourceSense("xheloz", "adj", "jealous");
    const owned = { ...base, relatedForms: [link("xhelozi", base)] };
    const request = { ...input("XHELOZ", [owned]), linkedFamilySenses: [sourceSense("xhelozi", "noun", "jealousy (suspicion of betrayal)")] };
    expect(replay(request)[0]?.interaction).toContain("names the property or condition itself");
    expect(replay({ ...request, linkedFamilySenses: [sourceSense("xhelozi", "noun", "envy")] })).toEqual([]);
    expect(replay(JSON.parse(JSON.stringify(request)))).toEqual(replay(request));
  });

  test("binds a giving participant without treating the borrowed action as a written span", () => {
    const base = { ...sourceSense("dhënë", "verb", "past participle of jap"), participleOf: "jap" };
    const owningBase = { ...base, relatedForms: [link("dhënës", base)] };
    const noun = sourceSense("dhënës", "noun", "donor, giver, offeror");
    const affix = sourceSense("-ës", "suffix", "used to form agent nouns. -er");
    const action = sourceSense("jap", "verb", "to give");
    const request = { ...input("DHËNËS", [owningBase, noun, affix]), linkedFamilySenses: [action] };
    expect(replay(request)).toEqual([expect.objectContaining({
      interaction: expect.stringContaining("the person who can give"),
      components: [expect.objectContaining({ sourceForm: "dhënë", span: expect.objectContaining({ surface: "DHËNË" }) })],
      unresolvedComponents: [{ span: { surface: "S", start: 5, end: 6, reductionIds: [] }, meaning: null }],
      changedState: null,
    })]);
    expect(replay({ ...request, linkedFamilySenses: [] })).toEqual([]);
    expect(replay({ ...request, sourceSenses: [owningBase, { ...noun, gloss: "receiver" }, affix] })).toEqual([]);
    expect(replay({ ...request, sourceSenses: [owningBase, noun] })).toEqual([]);
  });
});

describe("evidence-bound contextual composition", () => {
  const relation = (owner: RecursiveFunctionalSourceSenseV0_1, form: string,
    kind: "SOURCE_DERIVED_FORM" | "SOURCE_RELATED_FORM" = "SOURCE_DERIVED_FORM"): RecursiveFunctionalSourceSenseV0_1["relatedForms"][number] => ({
    form, relation: kind, entryLocator: "jsonl://word/" + encodeURIComponent(form),
    sourceRelationAssertion: { assertionScope: "SOURCE_SENSE", sourceSenseId: owner.senseId,
      sourceSenseOrdinal: owner.senseOrdinal, sourceSenseIdentityStatus: "VERIFIED", sourceAssertionOrdinal: 0, reasonCodes: [] },
  });
  const replay = (request: RecursiveFunctionalEmbryoDiscoveryInputV0_1) =>
    buildIntegratedFunctionalReasoningV0_1(request, buildRecursiveFunctionalEmbryoDiscoveryV0_1(request)!, {})
      .partialInvestigations ?? [];

  test("composes a linked absence with an alternative without needing a target gloss", () => {
    const pa = sourceSense("pa", "prep", "without, minus");
    const other = sourceSense("tjetër", "adj", "other, another");
    const request = input("PATJETËR", [
      { ...pa, relatedForms: [relation(pa, "patjetër")] },
      { ...other, relatedForms: [relation(other, "patjetër")] },
    ]);
    expect(replay(request)).toEqual([expect.objectContaining({
      interaction: expect.stringContaining("no relevant alternative remains"),
      changedState: null, wholeWordStatus: "UNRESOLVED",
    })]);
    expect(replay(input("PATJETËR", [request.sourceSenses[0]!, other]))).toEqual([]);
    expect(replay(input("PATJETËR", [request.sourceSenses[0]!, { ...request.sourceSenses[1]!, gloss: "next, following" }]))).toEqual([]);
    expect(replay(JSON.parse(JSON.stringify(request)))).toEqual(replay(request));
  });

  test("requires matched property, voice and source relation for the qualitative consequence", () => {
    const shorter = sourceSense("përul", "verb", "to make humble");
    const base = { ...shorter, relatedForms: [relation(shorter, "përulem", "SOURCE_RELATED_FORM")] };
    const target = sourceSense("përulem", "verb", "to become humble; to honour, show reverence, respect");
    const voice = sourceSense("-em", "suffix", "Forms verbs in mediopassive voice from active voice");
    const request = input("PËRULEM", [base, target, voice]);
    expect(replay(request)).toEqual([expect.objectContaining({
      changedState: "If the property-change reading applies, the same affected entity becomes humble.",
      unresolvedComponents: [expect.objectContaining({ span: expect.objectContaining({ surface: "EM" }), meaning: null })],
    })]);
    expect(replay(input("PËRULEM", [shorter, target, voice]))).toEqual([]);
    expect(replay(input("PËRULEM", [base, target]))).toEqual([]);
    expect(replay(input("PËRULEM", [base, { ...target, gloss: "to become angry; to honour" }, voice]))).toEqual([]);
  });

  test("compares shared property slots through reverse lexical evidence and grouped change verbs", () => {
    const action = sourceSense("plak", "verb", "to make old, make age");
    const expanded = sourceSense("plakem", "verb", "to age; to become/grow/get old");
    const voice = sourceSense("-em", "suffix", "Forms verbs in mediopassive voice from active voice");
    const target = { ...expanded, relatedForms: [relation(expanded, "plak", "SOURCE_RELATED_FORM")] };
    const request = input("PLAKEM", [action, target, voice]);
    expect(replay(request)).toEqual([expect.objectContaining({
      changedState: "If the property-change reading applies, the same affected entity becomes old.",
      wholeWordStatus: "UNRESOLVED",
    })]);
    expect(replay(JSON.parse(JSON.stringify(request)))).toEqual(replay(request));
    expect(replay(input("PLAKEM", [action, expanded, voice]))).toEqual([]);
    const incompatible = [
      "to become/grow/get older",
      "not to become/grow/get old",
      "to become/grow/get old enough to work",
      "to make old; to cause someone to become old",
      "to stay old",
      "to become/grow/get wise",
    ];
    for (const gloss of incompatible) {
      expect(replay(input("PLAKEM", [action, { ...target, gloss }, voice]))).toEqual([]);
    }
  });

  test("retains progressive aspect, degree notation and timing from the compared sense", () => {
    const action = sourceSense("plak", "verb", "to make cold(er), warm(er)");
    const expanded = sourceSense("plakem", "verb", "to be getting cold(er) (before hardening)");
    const voice = sourceSense("-em", "suffix", "Forms verbs in mediopassive voice from active voice");
    const target = { ...expanded, relatedForms: [relation(expanded, "plak", "SOURCE_RELATED_FORM")] };
    expect(replay(input("PLAKEM", [action, target, voice]))).toEqual([expect.objectContaining({
      changedState: "If the property-change reading applies, the same affected entity is becoming cold(er) (before hardening).",
    })]);
    expect(replay(input("PLAKEM", [action, { ...target, gloss: "to be getting colder" }, voice]))).toEqual([]);
    expect(replay(input("PLAKEM", [
      { ...action, gloss: "to make tea" }, { ...target, gloss: "to be getting tea" }, voice,
    ]))).toEqual([]);
  });

  test("composes a cited tool purpose without inventing a standalone component sense", () => {
    const target = sourceSense("qysqi", "noun", "iron rod used for breaking stones, drilling holes, etc.");
    const word = "QYSQI";
    const baseline = input(word, [target]);
    const owner = {
      form: target.form, languageCode: "sq", partOfSpeech: "noun",
      sourceRecordId: target.recordId, entryLocator: target.locator,
      etymologyLinks: [{ sourceForm: "qysq", reference: "qysq#Albanian" }],
      etymologyTemplates: [{ name: "cog", args: { "1": "sq", "2": "qysq", "4": "dibble" } }],
    };
    const citation = planComparativeToolCitationV0_1(word, baseline.spans, [owner])!;
    const comparison = {
      family: "OEWN" as const, form: "dibble", partOfSpeech: "noun",
      recordId: "03195142-n", locator: "oewn:2025:03195142-n#dibble%1:06:00::",
      senseId: "dibble%1:06:00::", senseOrdinal: 0, glossOrdinal: 0,
      gloss: "a wooden hand tool with a pointed end; used to make holes in the ground",
    };
    const request = { ...baseline, comparativeToolEvidence: { citation, comparison } };
    expect(replay(request)).toEqual([expect.objectContaining({
      interaction: expect.stringContaining("make a hole in material"),
      changedState: null,
      wholeWordStatus: "UNRESOLVED",
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      components: [expect.objectContaining({
        binding: "CITED_COMPARATIVE_FORM", sourceForm: "qysq",
        sourceReference: expect.objectContaining({ form: "dibble", family: "OEWN" }),
      })],
      unresolvedComponents: [{ span: expect.objectContaining({ surface: "I" }), meaning: null }],
    })]);
    expect(replay(JSON.parse(JSON.stringify(request)))).toEqual(replay(request));
    expect(replay(baseline)).toEqual([]);

    expect(planComparativeToolCitationV0_1(word, baseline.spans, [{ ...owner, etymologyLinks: [] }])).toBeUndefined();
    expect(planComparativeToolCitationV0_1(word, baseline.spans, [{
      ...owner, etymologyLinks: [{ sourceForm: "qysq", reference: "qysq#Turkish" }],
    }])).toBeUndefined();
    expect(planComparativeToolCitationV0_1(word, baseline.spans.filter(({ surface }) => surface !== "QYSQ"), [owner])).toBeUndefined();
    expect(replay({ ...request, comparativeToolEvidence: { citation: { ...citation, ownerRecordId: "other" }, comparison } })).toEqual([]);
    for (const gloss of ["a tool used to fill holes", "a tool not used to make holes", "a bracket that has holes"]) {
      expect(replay({ ...request, comparativeToolEvidence: { citation, comparison: { ...comparison, gloss } } })).toEqual([]);
    }
    expect(replay({ ...request, sourceSenses: [{ ...target, gloss: "rod used for breaking stones" }] })).toEqual([]);
  });

  test("propagates the same domain through two steps and rejects incompatible nested senses", () => {
    const modifier = sourceSense("mbarë", "adv", "entirely, completely, wholly");
    const outer = sourceSense("kombëtar", "adj", "national");
    const adjective = { ...outer, relatedForms: [relation(outer, "komb", "SOURCE_RELATED_FORM"),
      { ...relation(outer, "mbarëkombëtar"), sourceRelationAssertion: {
        ...relation(outer, "mbarëkombëtar").sourceRelationAssertion, sourceAssertionOrdinal: 1,
      } }] };
    const noun = sourceSense("komb", "noun", "nation, people, community, folk");
    const request = { ...input("MBARËKOMBËTAR", [modifier, adjective]),
      linkedFamilySenses: [{ ...noun, relatedForms: [relation(noun, "kombëtar")] }] };
    expect(replay(request)).toEqual([expect.objectContaining({
      interaction: expect.stringContaining("across the whole nation"),
      changedState: null,
      components: [expect.objectContaining({ sourceForm: "mbarë" }), expect.objectContaining({ sourceForm: "kombëtar" })],
    })]);
    expect(replay({ ...request, linkedFamilySenses: [] })).toEqual([]);
    expect(replay({ ...request, linkedFamilySenses: [{ ...request.linkedFamilySenses[0]!, gloss: "stone" }] })).toEqual([]);
    expect(replay({ ...request, sourceSenses: [{ ...modifier, gloss: "favourably" }, adjective] })).toEqual([]);
    expect(replay(JSON.parse(JSON.stringify(request)))).toEqual(replay(request));
  });
});


describe("explicit instrument-purpose participants with synthetic evidence", () => {
  const form = "larëse";
  const senseId = "12345678-n";
  const gloss = "Mjet i thjeshtë, që përdoret për të larë a për të fshirë enët ose për t'i tharë ato.";
  const noun = {
    ...sourceSense(form, "noun", gloss),
    family: "AlbaNet" as const,
    recordId: `${ALBANET_SOURCE_FAMILY_ID_V0_1}:${senseId}:lemma=${encodeURIComponent(form)}`,
    locator: `${ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1}#synset=${senseId};lemma=${encodeURIComponent(form)}`,
    senseId,
  };
  const request = input("LARËSE", [noun]);
  const nomination = planAlbanianInstrumentPurposeObjectV0_1(request.word, request.sourceSenses)!;
  const nounFact = (value: string, definition: string, lemma?: string): AlbanianKaikkiExactLexicalSourceFactV0_1 => {
    const reference = sourceSense(value, "noun", definition);
    return {
      sourceRecordId: reference.recordId, entryLocator: reference.locator, physicalRecordOrdinal: 0,
      form: value, partOfSpeech: "noun", language: "Albanian", languageCode: "sq", ipaObservations: [],
      senses: [{
        senseId: reference.senseId, glosses: [definition],
        ...(lemma ? { formLinks: [{ form: lemma, relation: "INFLECTED_FORM_OF", note: null, sourceOrdinal: 0 }] } : {}),
      }],
      sourceStatus: "observed_external_snapshot", attestationTruth: "fact",
      pronunciationAuthority: ALBANIAN_KAIKKI_LEXICAL_PRONUNCIATION_AUTHORITY_V0_1,
      sourceSnapshot: { sourceFamilyId: "synthetic fixture", sourceUrl: "", sha256: "", bytes: 0 },
    };
  };
  const inflected = nounFact("enët", "definite plural of enë", "enë");
  const lemma = nounFact("enë", "dishes");
  const lookup = (objects: AlbanianKaikkiExactLexicalSourceFactV0_1[], lemmas: AlbanianKaikkiExactLexicalSourceFactV0_1[]) =>
    jest.fn(async (value: string, _budget: { records: number; bytes: number }, _maxBytes: number) => ({
      status: "MATCHES_FOUND" as const, reasonCode: null, queryForm: value, facts: value === "enët" ? objects : lemmas,
    }));
  const findings = (data: RecursiveFunctionalEmbryoDiscoveryInputV0_1) =>
    buildIntegratedFunctionalReasoningV0_1(data, buildRecursiveFunctionalEmbryoDiscoveryV0_1(data)!, {}).partialInvestigations ?? [];

  test("follows two indexed lookups and binds only the explicit affected entity, without an action or written-component match", async () => {
    expect(nomination).toMatchObject({ noun: { senseId, senseOrdinal: 0, glossOrdinal: 0 }, predicate: "fshirë" });
    const start = gloss.indexOf("enët");
    expect(nomination.objectSpan).toEqual({ text: "enët", start, end: start + 4 });
    const queryWithinExpansionBudget = lookup([inflected], [lemma]);
    const instrumentPurposeObjectEvidence = await lookupInstrumentPurposeObjectEvidenceV0_1(nomination, { queryWithinExpansionBudget });
    expect(queryWithinExpansionBudget.mock.calls).toEqual([["enët", expect.any(Object), expect.any(Number)], ["enë", expect.any(Object), expect.any(Number)]]);
    const supplied = { ...request, instrumentPurposeObjectEvidence };
    expect(findings(supplied)).toEqual(findings(JSON.parse(JSON.stringify(supplied))));
    expect(findings(supplied)).toContainEqual(expect.objectContaining({
      components: [],
      interaction: expect.stringContaining("the tool is used on dishes"),
      instrumentPurposeParticipant: expect.objectContaining({
        noun: expect.objectContaining({ senseId }),
        predicate: "fshirë",
        lemma: expect.objectContaining({ form: "enë", gloss: "dishes" }),
      }),
    }));
  });

  test.each([
    ["object missing", [], [lemma], 1],
    ["lemma missing", [inflected], [], 2],
    ["multiple object records", [inflected, inflected], [lemma], 1],
    ["multiple lemma glosses", [inflected], [{ ...lemma, senses: [{ senseId: "synthetic-ambiguous", glosses: ["dishes", "vessel"] }] }], 2],
    ["multiple lemma senses", [inflected], [{ ...lemma, senses: [...lemma.senses, ...lemma.senses] }], 2],
    ["no authored inflection link", [nounFact("enët", "definite plural of enë")], [lemma], 1],
  ] as const)("abstains when %s", async (_scenario, objects, lemmas, count) => {
    const queryWithinExpansionBudget = lookup([...objects], [...lemmas]);
    await expect(lookupInstrumentPurposeObjectEvidenceV0_1(nomination, { queryWithinExpansionBudget })).resolves.toBeUndefined();
    expect(queryWithinExpansionBudget).toHaveBeenCalledTimes(count);
  });
});

describe("source-nominated activity families", () => {
  const target = sourceSense("lirëzim", "noun", "turning something into a statue");
  const action = sourceSense("lirëzoj", "verb", "to turn something into a statue");
  const affix = sourceSense("-im", "suffix", "suffixed to verbs to form nouns of action");
  const fact = (source: RecursiveFunctionalSourceSenseV0_1,
    etymologyTemplates?: AlbanianKaikkiExactLexicalSourceFactV0_1["etymologyTemplates"],
  ): AlbanianKaikkiExactLexicalSourceFactV0_1 => ({
    sourceRecordId: source.recordId, entryLocator: source.locator, physicalRecordOrdinal: 0,
    form: source.form, partOfSpeech: source.partOfSpeech!, language: "Albanian", languageCode: "sq",
    ipaObservations: [], senses: [{ senseId: source.senseId, glosses: [source.gloss] }],
    sourceStatus: "observed_external_snapshot", attestationTruth: "fact",
    pronunciationAuthority: ALBANIAN_KAIKKI_LEXICAL_PRONUNCIATION_AUTHORITY_V0_1,
    sourceSnapshot: { sourceFamilyId: "synthetic fixture", sourceUrl: "", sha256: "", bytes: 0 },
    etymologyTemplates,
  });
  const suffix = (base: string) => ({ name: "suffix", args: { "1": "sq", "2": base, "3": "-im" }, expansion: "" });
  const lookup = (rows: AlbanianKaikkiExactLexicalSourceFactV0_1[]) =>
    jest.fn(async (form: string, _budget: { records: number; bytes: number }, _maxBytes: number) => ({
      status: "MATCHES_FOUND" as const, reasonCode: null, queryForm: form,
      facts: rows.filter((row) => row.form === form),
    }));

  test("resolves only direct suffix arguments, reuses indexed lookups and caps unique attempts", async () => {
    const queryWithinExpansionBudget = lookup([fact(action), fact(affix)]);
    const other = sourceSense("lirëzim", "noun", "an unrelated definition");
    const otherRecord = {
      ...fact(other, [suffix("pesë"), suffix("gjashtë")]), physicalRecordOrdinal: 1,
      sourceRecordId: other.recordId.replace("ordinal=0", "ordinal=1"), entryLocator: other.locator.replace(/0$/u, "1"),
    };
    const records = [
      fact(target, [
        { ...suffix("prefix"), name: "prefix" }, suffix("lirëzoj"), suffix("një"),
        suffix("dy"), suffix("tre"), suffix("katër"), suffix("shtatë"),
      ]),
      otherRecord,
    ];
    const nominated = await discoverTemplateNominations("LIRËZIM", records, { queryWithinExpansionBudget });
    expect(queryWithinExpansionBudget.mock.calls.map(([form]) => form)).toEqual(["lirëzoj", "-im", "një", "dy", "tre", "katër"]);
    const budget = queryWithinExpansionBudget.mock.calls[0]![1];
    expect(budget).toEqual({ records: 24, bytes: 64 * 1024 });
    expect(queryWithinExpansionBudget.mock.calls.every(([, shared, cap]) => shared === budget && cap === budget.bytes)).toBe(true);
    expect(nominated).toEqual([{
      ownerRecordId: target.recordId, templateOrdinal: 1,
      actions: [exactSourceReference(action)], affixes: [exactSourceReference(affix)],
    }]);
  });

  test("requires exact noun sense agreement and does not infer a physical change from a mismatched noun or verb", () => {
    const nomination = {
      ownerRecordId: target.recordId, templateOrdinal: 0,
      actions: [exactSourceReference(action)], affixes: [exactSourceReference(affix)],
    };
    const request = { ...input("LIRËZIM", [target]), activityFamilyNominations: [nomination] };
    const replay = (data: RecursiveFunctionalEmbryoDiscoveryInputV0_1) =>
      buildIntegratedFunctionalReasoningV0_1(data, buildRecursiveFunctionalEmbryoDiscoveryV0_1(data)!, {})
        .partialInvestigations?.filter((row) => row.activityFamily) ?? [];
    expect(replay(request)).toEqual([expect.objectContaining({
      changedState: "The affected thing may become a statue.",
      activityFamily: expect.objectContaining({ target: exactSourceReference(target), action: exactSourceReference(action) }),
    })]);
    expect(replay(JSON.parse(JSON.stringify(request)))).toEqual(replay(request));
    expect(replay({
      ...request, activityFamilyNominations: [{ ...nomination, ownerRecordId: action.recordId }],
    })).toEqual([]);
    expect(replay({ ...request, sourceSenses: [{ ...target, gloss: "turning something away from a statue" }] })).toEqual([]);
    expect(replay({
      ...request, activityFamilyNominations: [{ ...nomination, actions: [{ ...nomination.actions[0]!, gloss: "to turn away" }] }],
    })).toEqual([]);
  });
});

describe("source-nominated short-form edges", () => {
  const word = "THUK";
  const target = sourceSense("thuk", "adv", "twisted");
  const base = sourceSense("uk", "verb", "to twist, turn down");
  const fact = {
    form: target.form, sourceRecordId: target.recordId, entryLocator: target.locator,
    etymologyTemplates: [{ name: "prefix", args: { "1": "sq", "2": "th-", "3": "uk" }, expansion: "th- + uk" }],
    etymologyText: "From th- + uk.",
    etymologyLinks: [
      { sourceForm: "th-", reference: "th-#Albanian" },
      { sourceForm: "uk", reference: "uk#Albanian" },
    ],
  };
  const witness: RecursiveFunctionalSourceSenseV0_1 = {
    ...sourceSense("twist", "verb", "cause an object to assume a twisted or angular form"),
    family: "OEWN", senseId: "twist%2:35:00::", recordId: "99999831-v",
    locator: "oewn:2025:99999831-v#twist%2:35:00::",
  };
  const nomination = nominateSourceLinkedShortFormV0_1(word, [fact])!;
  const ordinary = input(word, [target]);
  const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1(word, nomination)!;
  const evidence = { nomination, spans: [...plan.spans], baseSenses: [base], comparisons: [witness] };
  const replay = (shortFormEvidence: typeof evidence) =>
    buildRecursiveFunctionalEmbryoDiscoveryV0_1({ ...ordinary, shortFormEvidence });

  test("extends the empty-edge fallback without a headword exception", () => {
    expect(planRecursiveFunctionalEmbryoDiscoveryV0_1(word)).toMatchObject({
      edges: [], spans: [{ surface: word, start: 0, end: 4 }],
    });
    expect(plan.lookupForms).toEqual(["uk"]);
    expect(plan.edges).toHaveLength(1);
    expect(planShortFormShapeProbeV0_1(nomination, "uk", [target, base])).toBe("twist");
    const result = replay(evidence);
    expect(result).toMatchObject({
      status: "SUPPORTED", userDecisionPosture: "user_decides", noSingleWinner: true,
      alternatives: [{
        status: "PARTIAL_CHAIN", explanation: expect.stringContaining("resulting twisted orientation"),
        steps: [{
          from: expect.objectContaining({ surface: "UK", start: 2, end: 4 }),
          expandedSense: expect.objectContaining({ senseId: target.senseId }),
          sourceReferences: expect.arrayContaining([expect.objectContaining({ senseId: witness.senseId })]),
        }],
        unresolvedComponents: [{ span: { surface: "TH", start: 0, end: 2, reductionIds: [] }, meaning: null }],
      }],
    });
    expect(replay(evidence)).toEqual(result);
  });

  test("requires a unique, owned, ordered and lossless nomination", () => {
    expect(nominateSourceLinkedShortFormV0_1(word, [fact, fact])).toBeUndefined();
    expect(nominateSourceLinkedShortFormV0_1(word, [{ ...fact, entryLocator: "jsonl://word/thuk/match/1" }])).toBeUndefined();
    expect(nominateSourceLinkedShortFormV0_1(word, [{ ...fact, etymologyLinks: [...fact.etymologyLinks].reverse() }]))
      .toBeUndefined();
    expect(nominateSourceLinkedShortFormV0_1(word, [{
      ...fact, etymologyLinks: [fact.etymologyLinks[0], { sourceForm: "uk", reference: "uk#English" }],
    }])).toBeUndefined();
    expect(planRecursiveFunctionalEmbryoDiscoveryV0_1(word, { ...nomination, components: ["t-", "huk"] })).toBeNull();
    expect(planRecursiveFunctionalEmbryoDiscoveryV0_1(word, { ...nomination, components: ["th-", "ox"] })).toBeNull();
    expect(planRecursiveFunctionalEmbryoDiscoveryV0_1("CUNGIM", nomination))
      .toEqual(planRecursiveFunctionalEmbryoDiscoveryV0_1("CUNGIM"));
  });

  test("retains the ordinary core when the short-form evidence is invalid", () => {
    const fallback = buildRecursiveFunctionalEmbryoDiscoveryV0_1(ordinary);
    for (const shortFormEvidence of [
      { ...evidence, baseSenses: [] },
      { ...evidence, baseSenses: [{ ...base, senseId: null }] },
      { ...evidence, nomination: { ...nomination, recordId: target.recordId.replace(/0$/u, "1"),
        locator: target.locator.replace(/0$/u, "1") } },
      { ...evidence, spans: [...evidence.spans].reverse() },
      { ...evidence, comparisons: [{ ...witness, locator: "oewn:2025:bad" }] },
    ]) expect(replay(shortFormEvidence)).toEqual(fallback);
  });

  test("rejects missing and incompatible comparative shape evidence", () => {
    for (const comparisons of [
      [],
      [{ ...witness, gloss: "turn something around" }],
      [{ ...witness, gloss: "cause an object to assume a straight form" }],
    ]) expect(replay({ ...evidence, comparisons })?.alternatives).toEqual([]);
  });
});
