import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { POST } from "@/app/api/analyze-v2/route";
import { ALBANET_SOURCE_PATH_ENV_V0_1 } from "@/shared/openInstrument/albanetSourceIdentity.v0_1";
import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
} from "@/shared/openInstrument/albanianKaikkiExactLexicalSourceIdentity.v0_1";
import { ALBANIAN_KAIKKI_LEXICAL_SOURCE_PATH_ENV_V0_1 } from "@/shared/openInstrument/albanianKaikkiServerOnlyExactLexicalSource.v0_1";
import {
  buildAlbanianWholeWordContextV0_1,
  comparativePurposeLemmasV0_1,
  replayAlbanianWholeWordContextV0_1,
  wholeWordComparisonSensesV0_1,
  type AlbanianWholeWordContextV0_1,
} from "@/shared/openInstrument/albanianWholeWordContext.v0_1";
import {
  planAlbanianInstrumentPurposeFormsV0_1,
  planAlbanianInstrumentPurposeObjectV0_1,
  type RecursiveFunctionalEmbryoDiscoveryInputV0_1,
} from "@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import { InstrumentPanel } from "@/ui/instrument/InstrumentPanel";

const hasOewn = existsSync(process.env.OPEN_INSTRUMENT_OEWN_2025_ARCHIVE_PATH ?? "");
const itWithSources = [ALBANET_SOURCE_PATH_ENV_V0_1, ALBANIAN_KAIKKI_LEXICAL_SOURCE_PATH_ENV_V0_1]
  .every((key) => existsSync(process.env[key] ?? "")) ? it : it.skip;
const encoded = encodeURIComponent("shesh");
const fact = (ordinal: number, partOfSpeech: string, id: string | null, glosses: string[]) => ({
  language: "Albanian", languageCode: "sq", form: "shesh", partOfSpeech,
  sourceRecordId: `kaikki-albanian-jsonl:word=${encoded}:ordinal=${ordinal}`,
  entryLocator: `jsonl://word/${encoded}/match/${ordinal}`,
  sourceSnapshot: { sourceFamilyId: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1, sha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1 },
  senses: [{ senseId: id, glosses }],
});

describe("Albanian whole-word context", () => {
  it("keeps exact glosses and local unknowns for independent records and respects explicit downstream scope", () => {
    const facts = [fact(0, "noun", null, ["flatland (usually uncultivated)"]), fact(1, "adj", "property", ["flat", "level"])];
    const input = { inputForm: "SHESH", facts, albaNetTargets: [] };
    const context = buildAlbanianWholeWordContextV0_1(input)!;
    expect(buildAlbanianWholeWordContextV0_1(input)).toEqual(context);
    expect(context).toMatchObject({ inputForm: "SHESH", languageCode: "sq", selection: "no_single_winner", userDecisionPosture: "user_decides" });
    expect(context.senses).toHaveLength(2);
    expect(context.senses[0]).toMatchObject({
      evidence: { senseId: null, definitions: ["flatland (usually uncultivated)"] },
      definitionReadings: [{ qualifiers: ["(usually uncultivated)"], understanding: { resultDescription: null, instrumentPurpose: null } }],
    });
    expect(context.senses[1].definitionReadings).toMatchObject([
      { glossOrdinal: 0, understanding: { kind: "ADJECTIVE_OR_PROPERTY", basis: "GRAMMATICAL_CATEGORY", resultDescription: null } },
      { glossOrdinal: 1, understanding: { kind: "ADJECTIVE_OR_PROPERTY", basis: "GRAMMATICAL_CATEGORY", resultDescription: null } },
    ]);
    expect(wholeWordComparisonSensesV0_1(context, true, facts[1].sourceRecordId).map(({ gloss }) => gloss)).toEqual(["flat", "level"]);
    expect(replayAlbanianWholeWordContextV0_1("SHESH", context, facts)).toEqual(context);
    expect(replayAlbanianWholeWordContextV0_1("SHESHOJ", context, facts)).toBeUndefined();
    expect(replayAlbanianWholeWordContextV0_1("SHESH", context, facts.slice(1))).toBeUndefined();
    expect(buildAlbanianWholeWordContextV0_1({ ...input, facts: [facts[0], facts[0]] })).toBeUndefined();
  });

  it("requires topical support and rejects incompatible or ambiguous noun comparisons", () => {
    const category = { name: "Food and drink containers", kind: "other", parents: [], source: "w",
      orig: null, langcode: "sq", _dis: null };
    const source = { ...fact(0, "noun", "vessel", ["cup"]),
      senses: [{ senseId: "vessel", glosses: ["cup"], categories: [category], synonyms: ["kupë"] }] };
    const input = { inputForm: "SHESH", facts: [source], albaNetTargets: [] };
    const comparison = { family: "OEWN" as const, form: "cup", partOfSpeech: "noun",
      recordId: "03152175-n", senseId: "cup%1:06:00::", locator: "oewn:2025:03152175-n#cup%1:06:00::",
      senseOrdinal: 0, glossOrdinal: 0, gloss: "a small open container usually used for drinking; usually has a handle" };
    const read = (senses: typeof comparison[], facts = [source]) => buildAlbanianWholeWordContextV0_1({
      ...input, facts, comparisons: new Map([["cup", { senses, capped: true }]]),
    })!.senses[0].definitionReadings[0].comparativePurpose;
    expect(read([comparison])).toMatchObject({ lookupCapped: true, claimStatus: "EXPLORATORY_HYPOTHESIS" });
    expect(read([comparison, comparison])).toBeUndefined();
    expect(read([comparison], [{ ...source, senses: [{ ...source.senses[0], categories: [] }] }])).toBeUndefined();
    // Synthetic SHESH fixture. Only synonym availability varies across the three cases.
    const expected = read([comparison]);
    const sense = { senseId: "vessel", glosses: ["cup"], categories: [category] };
    for (const variant of [source.senses[0], { ...sense, synonyms: [] }, sense]) {
      const facts = [{ ...source, senses: [variant] }];
      const base = buildAlbanianWholeWordContextV0_1({ ...input, facts })!;
      expect(comparativePurposeLemmasV0_1(base)).toEqual(["cup"]);
      const context = buildAlbanianWholeWordContextV0_1({
        ...input, facts, comparisons: new Map([["cup", { senses: [comparison], capped: true }]]),
      })!;
      expect(context.senses[0].evidence.synonyms).toEqual("synonyms" in variant ? variant.synonyms : []);
      expect(context.senses[0].definitionReadings[0].comparativePurpose).toEqual(expected);
      expect(replayAlbanianWholeWordContextV0_1(input.inputForm, context, facts)).toEqual(context);
    }
    for (const [recordId, senseId, gloss] of [
      ["03152567-n", "cup%1:06:01::", "a large metal vessel with two handles that is awarded as a trophy to the winner of a competition"],
      ["13640449-n", "cup%1:23:02::", "a United States liquid unit equal to 8 fluid ounces"],
      ["05333888-n", "anvil%1:08:00::", "a small bone in the middle ear between the malleus and the stapes"],
    ]) {
      expect(read([{ ...comparison, recordId, senseId, gloss, locator: "oewn:2025:" + recordId + "#" + senseId }]))
        .toBeUndefined();
    }
  });

  itWithSources("delivers process, instrument, property, qualified and unresolved readings through Analyze V2 and Instrument", async () => {
    const previousMode = process.env.OPEN_INSTRUMENT_PUBLIC_BETA_MODE;
    process.env.OPEN_INSTRUMENT_PUBLIC_BETA_MODE = "deterministic_only";
    const fetchSpy = jest.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Unexpected external call"));
    async function analyze(word: string) {
      const response = await POST(new Request("http://localhost/api/analyze-v2", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ word, language: "sq", alphabet: "albanian", providerExecution: "disabled" }),
      }));
      expect(response.status).toBe(200);
      const payload = await response.json();
      expect(payload.automaticFunctionalProposalV0_1?.status).toBe("skipped_disabled");
      const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading;
      const context: AlbanianWholeWordContextV0_1 = reading.wholeWordContext;
      const vm = adaptAnalysisToTelemetryVM(payload);
      const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
      expect(html).toContain('data-testid="primary-albanian-whole-word"');
      expect(html.indexOf('data-testid="primary-albanian-whole-word"'))
        .toBeLessThan(html.indexOf('data-testid="instrument-tab-details-overview"'));
      return { payload, reading, context, html, vm };
    }
    try {
      const event = await analyze("NDARJE");
      expect(event.reading.primarySourceFact).toBeNull();
      expect(event.context.senses).toHaveLength(9);
      const process = event.context.senses.find(({ evidence }) => evidence.senseId === "00383606-n")!;
      expect(process.definitionReadings[0].understanding.activity).toBe("veçimit apo i shqitjes");
      expect(process.hypotheses[0]).toMatchObject({
        claimStatus: "EXPLORATORY_HYPOTHESIS", patient: { identity: { text: null } },
        possibleResult: { status: "INFERRED", text: "distinct parts or separated entities" },
      });
      expect(event.context.senses.find(({ evidence }) => evidence.senseId === "00053097-n")?.hypotheses).toEqual([]);
      expect(event.html).toContain("Kaikki · No exact source record returned");
      expect(event.html).toContain("Activity or process");
      expect(event.html).toContain("connected whole");
      expect(event.reading.recursiveFunctionalEmbryoDiscovery.result.status).toBe("NULL");
      const resultIndex = event.context.senses.findIndex(({ evidence }) => evidence.senseId === "00397953-n");
      const resultSense = event.context.senses[resultIndex];
      const resultGloss = "veprimi i ndarjes në particione; ndarje si rezultat i krijimit të kufijve ndarës";
      const resultOf = resultSense.definitionReadings[0].functionalRelationship;
      expect(resultSense.evidence.definitions).toEqual([resultGloss]);
      expect(resultSense.definitionReadings[0].understanding).toMatchObject({
        kind: "NOMINAL_SENSE", activity: null, resultDescription: "ndarje si rezultat i krijimit të kufijve ndarës",
      });
      expect(resultOf).toEqual({
        source: {
          family: "AlbaNet", recordId: "albanet-omw-sq-v0.1:00397953-n:lemma=ndarje",
          locator: "wns/als/wn-data-als.tab#synset=00397953-n;lemma=ndarje",
          senseId: "00397953-n", senseOrdinal: 0, glossOrdinal: 0,
        },
        claimStatus: "INFERRED_FROM_DEFINITION",
        interpretation: "RESULT_OF",
        direction: "ORIGINATING_FACTOR_TO_DESCRIBED_OUTCOME",
        originatingFactor: { text: "krijimit të kufijve ndarës", start: 54, end: 80 },
        originatingFactorClassification: null,
        directionMarker: { text: "si rezultat i", start: 40, end: 53 },
        describedOutcome: { text: "ndarje", start: 33, end: 39 },
        actor: null, affectedEntity: null, initialState: null, changedState: null,
      });
      expect(event.html).toContain(resultGloss);
      expect(event.html).toContain("Originating factor · krijimit të kufijve ndarës");
      expect(event.html).toContain("→ Described outcome · ndarje");
      expect(event.html).not.toContain("Result described · ndarje si rezultat");
      const replay = (payload: unknown) =>
        adaptAnalysisToTelemetryVM(payload).motivationDiscoveryV0_2?.value?.albanianLexicalReading?.wholeWordContext;
      expect(event.vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.wholeWordContext).toEqual(event.context);
      expect(replay(event.payload)).toEqual(event.context);
      const inheritance = event.context.senses.find(({ evidence }) => evidence.senseId === "05867413-n")!;
      expect(inheritance.definitionReadings[0]).toMatchObject({
        understanding: { condition: "kur ndahet një trashëgim a diçka tjetër" },
      });
      expect(inheritance.definitionReadings[0]).not.toHaveProperty("functionalRelationship");
      expect(inheritance.hypotheses[0].patient.identity.text).toBeNull();
      const land = event.context.senses.find(({ evidence }) => evidence.senseId === "05083328-n")!;
      expect(land.definitionReadings[0].functionalRelationship).toMatchObject({
        source: { recordId: "albanet-omw-sq-v0.1:05083328-n:lemma=ndarje", senseId: "05083328-n", senseOrdinal: 0, glossOrdinal: 0 },
        interpretation: "DESCRIPTIVE_RELATIONSHIP",
        subject: { text: "pjesë toke", start: 0, end: 10 },
        predicate: { text: "posedohet", start: 18, end: 27 },
        complement: { text: "nga rreshta me gjëra të ndryshme të cilat kanë hapësirë ndërmjet tyre", start: 28, end: 97 },
        nestedReferent: null, describedResult: null, actor: null, purpose: null, initialState: null, changedState: null,
      });
      expect(event.context.senses.filter(({ definitionReadings }) =>
        definitionReadings.some(({ functionalRelationship }) => functionalRelationship))
        .map(({ evidence }) => evidence.senseId)).toEqual(["00397953-n", "05083328-n"]);
      expect(event.html).toContain("pjesë toke · posedohet nga rreshta me gjëra të ndryshme të cilat kanë hapësirë ndërmjet tyre");
      if (!resultOf || resultOf.interpretation !== "RESULT_OF") throw new Error("Expected the result-of relationship");
      const withoutResult = JSON.parse(JSON.stringify(event.context)) as AlbanianWholeWordContextV0_1;
      delete withoutResult.senses[resultIndex].definitionReadings[0].functionalRelationship;
      const { originatingFactor, originatingFactorClassification, ...sharedResult } = resultOf;
      expect(originatingFactorClassification).toBeNull();
      const corruptions = {
        absent: undefined,
        malformed: ["invalid"],
        factor: { ...resultOf, originatingFactor: { ...originatingFactor, text: "unsupported" } },
        marker: { ...resultOf, directionMarker: { ...resultOf.directionMarker, text: "unsupported" } },
        classification: { ...resultOf, originatingFactorClassification: "EVENT" },
        oldDirection: { ...resultOf, direction: "ORIGINATING_EVENT_TO_DESCRIBED_OUTCOME" },
        oldRepresentation: {
          ...sharedResult, direction: "ORIGINATING_EVENT_TO_DESCRIBED_OUTCOME", originatingEvent: originatingFactor,
        },
        outcome: { ...resultOf, describedOutcome: { ...resultOf.describedOutcome, text: "unsupported" } },
        reversed: { ...resultOf, direction: "DESCRIBED_OUTCOME_TO_ORIGINATING_FACTOR" },
        span: { ...resultOf, originatingFactor: { ...resultOf.originatingFactor, start: 53 } },
        record: { ...resultOf, source: { ...resultOf.source, recordId: "other-record" } },
        family: { ...resultOf, source: { ...resultOf.source, family: "Kaikki" } },
        sense: { ...resultOf, source: { ...resultOf.source, senseId: "05083328-n" } },
        gloss: { ...resultOf, source: { ...resultOf.source, glossOrdinal: 1 } },
        relocated: undefined,
      };
      for (const [scenario, replacement] of Object.entries(corruptions)) {
        const forged = JSON.parse(JSON.stringify(event.payload));
        const forgedContext = forged.motivationDiscoveryV0_2.albanianLexicalReading.wholeWordContext;
        const forgedRow = forgedContext.senses[resultIndex].definitionReadings[0];
        if (replacement === undefined) delete forgedRow.functionalRelationship;
        else forgedRow.functionalRelationship = replacement;
        if (scenario === "relocated") {
          forgedContext.senses[0].definitionReadings[0].functionalRelationship = resultOf;
        }
        expect({ scenario, replay: replay(forged) }).toEqual({ scenario, replay: withoutResult });
        const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(forged) }));
        expect(html).toContain(resultGloss);
        expect(html).toContain("Result described · ndarje si rezultat");
        expect(html).toContain("pjesë toke · posedohet nga rreshta");
        expect(html).toContain("connected whole");
        expect(html).not.toContain("Originating factor ·");
      }

      const instrument = await analyze("KREHËR");
      expect(instrument.context.senses.flatMap(({ definitionReadings }) =>
        definitionReadings.flatMap(({ understanding }) => understanding.instrumentPurpose?.purposes ?? []))).toContainEqual({ predicate: "ndrequr", object: "flokët" });
      expect(instrument.html).toContain("Instrument or tool");
      expect(instrument.html).toContain("Inferred purpose · krehur / ndrequr flokët");
      expect(instrument.html).toContain("Unresolved purpose ·");

      expect(instrument.html).toContain("Relationship described · fitting of a weapon");
      expect(instrument.reading.recursiveFunctionalEmbryoDiscovery.input.sourceSenses)
        .toContainEqual(expect.objectContaining({ form: "krehur" }));
      expect(instrument.html.indexOf("primary-albanian-whole-word")).toBeLessThan(instrument.html.indexOf("primary-albanian-generalized-discovery"));
      expect(instrument.reading.generalizedFunctionalDiscovery.input.targets).toEqual(wholeWordComparisonSensesV0_1(instrument.context, false));
      const { word, spans, sourceSenses } = instrument.reading.recursiveFunctionalEmbryoDiscovery.input;
      const plan = (context: AlbanianWholeWordContextV0_1) =>
        planAlbanianInstrumentPurposeFormsV0_1(word, spans, sourceSenses, context);
      expect(plan(instrument.context)).toEqual(["krehur", "ndrequr"]);
      const nomination = planAlbanianInstrumentPurposeObjectV0_1(word, sourceSenses, instrument.context);
      expect(nomination).toMatchObject({
        noun: {
          recordId: "albanet-omw-sq-v0.1:03074855-n:lemma=kreh%C3%ABr",
          senseId: "03074855-n", senseOrdinal: 0, glossOrdinal: 0,
        },
        predicate: "ndrequr",
        purposeSpan: { text: "ndrequr flokët", start: 169, end: 183 },
        objectSpan: { text: "flokët", start: 177, end: 183 },
      });
      expect(nomination?.noun.gloss.slice(169, 183)).toBe("ndrequr flokët");
      expect(sourceSenses).not.toContainEqual(expect.objectContaining({ form: "flokët" }));
      const recursive = instrument.reading.recursiveFunctionalEmbryoDiscovery;
      const evidence = recursive.input.instrumentPurposeObjectEvidence as NonNullable<
        RecursiveFunctionalEmbryoDiscoveryInputV0_1["instrumentPurposeObjectEvidence"]>;
      expect(evidence).toMatchObject({
        ...nomination,
        inflectedNoun: {
          senseId: "en-flokët-sq-noun-Z8RjML8X", gloss: "definite nominative/accusative plural of flok",
        },
        inflection: { relation: "INFLECTED_FORM_OF", form: "flok", sourceOrdinal: 0 },
        lemma: { senseId: "en-flok-sq-noun-TcIVm7oF", form: "flok", gloss: "hair" },
      });
      const investigations = recursive.result.integratedFunctionalReasoning.partialInvestigations;
      const statement = "In the “ndrequr flokët” purpose, the tool is used on hair.";
      const unresolvedActionSenses = "The lexical action sense of “ndrequr” remains unresolved. " +
        "The object of “krehur” and its exact action sense remain unresolved.";
      const provenanceSummary = "<summary>Lexical evidence supplied by the analysis</summary>";
      expect(investigations).toContainEqual(expect.objectContaining({
        interaction: expect.stringContaining(statement),
        claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        instrumentPurposeParticipant: evidence,
        components: [],
        changedState: null,
      }));
      expect(investigations).toContainEqual(expect.objectContaining({
        nativeInstrumentPurpose: expect.objectContaining({
          actions: expect.arrayContaining([
            expect.objectContaining({ gloss: "to comb" }),
            expect.objectContaining({ gloss: "to edit (text)" }),
          ]),
          purpose: expect.objectContaining({ purposes: [
            { predicate: "krehur", object: null }, { predicate: "ndrequr", object: "flokët" },
          ] }),
        }),
        unresolvedComponents: [expect.objectContaining({ span: expect.objectContaining({ surface: "ËR" }), meaning: null })],
      }));
      expect(instrument.html).toContain(`${statement} ${unresolvedActionSenses}`);
      expect(instrument.html).toContain(provenanceSummary);
      expect(instrument.html).toContain("en-flokët-sq-noun-Z8RjML8X");
      expect(instrument.html).toContain("en-flok-sq-noun-TcIVm7oF");
      expect(renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(instrument.payload) })))
        .toBe(instrument.html);

      const renderWithParticipantChange = (change: (reading: typeof recursive) => void) => {
        const modified = JSON.parse(JSON.stringify(instrument.payload));
        change(modified.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery);
        return renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(modified) }));
      };
      const expectParticipantRejected = (change: (reading: typeof recursive) => void) => {
        const html = renderWithParticipantChange(change);
        expect(html).not.toContain(provenanceSummary);
        expect(html).not.toContain(statement);
        expect(html).toContain("Inferred purpose · krehur / ndrequr flokët");
        expect(html).toContain("Which lexical action sense applies remains unresolved.");
      };
      for (const invalidEvidence of [
        undefined,
        { ...evidence, lemma: undefined },
        { ...evidence, predicate: "krehur" },
        { ...evidence, predicate: "mbajtur" },
        { ...evidence, objectSpan: { ...evidence.objectSpan, text: "ata" } },
        { ...evidence, objectSpan: { ...evidence.objectSpan, start: 176 } },
        { ...evidence, purposeSpan: { ...evidence.purposeSpan, start: 168 } },
        { ...evidence, noun: { ...evidence.noun, recordId: "wrong-record" } },
        { ...evidence, noun: { ...evidence.noun, senseId: "05083328-n" } },
        { ...evidence, noun: { ...evidence.noun, senseOrdinal: 1 } },
        { ...evidence, noun: { ...evidence.noun, glossOrdinal: 1 } },
        { ...evidence, lemma: { ...evidence.lemma, locator: "wrong-locator" } },
        { ...evidence, lemma: { ...evidence.lemma, gloss: "unsupported" } },
        { ...evidence, inflection: { ...evidence.inflection, form: "wrong" } },
      ]) expectParticipantRejected((reading) => { reading.input.instrumentPurposeObjectEvidence = invalidEvidence; });
      expectParticipantRejected((reading) => {
        const rows = reading.result.integratedFunctionalReasoning.partialInvestigations as Array<{
          instrumentPurposeParticipant?: typeof evidence;
        }>;
        const row = rows.find((partial) => partial.instrumentPurposeParticipant)!;
        row.instrumentPurposeParticipant = {
          ...evidence, lemma: { ...evidence.lemma, senseId: "wrong-sense", gloss: "unsupported" },
        };
      });

      // This synthetic gloss characterizes replay consistency, which does not authenticate source bytes.
      const syntheticGloss = "synthetic unsupported material";
      const syntheticEvidence = { ...evidence, lemma: { ...evidence.lemma, gloss: syntheticGloss } };
      const syntheticStatement = `In the “ndrequr flokët” purpose, the tool is used on ${syntheticGloss}.`;
      const coordinatedHtml = renderWithParticipantChange((reading) => {
        reading.input.instrumentPurposeObjectEvidence = syntheticEvidence;
        const rows = reading.result.integratedFunctionalReasoning.partialInvestigations as Array<{
          instrumentPurposeParticipant?: typeof evidence;
          interaction: string;
        }>;
        const row = rows.find((partial) => partial.instrumentPurposeParticipant)!;
        row.instrumentPurposeParticipant = syntheticEvidence;
        row.interaction = row.interaction.replace(statement, syntheticStatement);
      });
      expect(coordinatedHtml).toContain(`${syntheticStatement} ${unresolvedActionSenses}`);
      expect(coordinatedHtml).toContain(provenanceSummary);
      expect(coordinatedHtml).toContain("These are exploratory functional hypotheses.");
      expect(coordinatedHtml).toContain("Inferred purpose · krehur / ndrequr flokët");

      // Remove only the derived purposes. The source glosses and the component inputs stay intact.
      const withoutPurpose: AlbanianWholeWordContextV0_1 = JSON.parse(JSON.stringify(instrument.context));
      for (const sense of withoutPurpose.senses) {
        for (const row of sense.definitionReadings) row.understanding.instrumentPurpose = null;
      }
      expect(plan(withoutPurpose)).toEqual([]);
      expect(planAlbanianInstrumentPurposeFormsV0_1(word, spans, sourceSenses)).toEqual(plan(instrument.context));
      const forged = JSON.parse(JSON.stringify(instrument.payload));
      forged.motivationDiscoveryV0_2.albanianLexicalReading.wholeWordContext.senses[0].evidence.definitions[0] = "unsupported substitute";
      const forgedHtml = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(forged) }));
      expect(forgedHtml).not.toContain('data-testid="primary-albanian-whole-word"');
      expect(forgedHtml).toContain('data-testid="primary-albanian-generalized-discovery"');
      const property = await analyze("SHESH");
      expect(property.html).toContain("Property or relation");
      expect(property.context.senses.find(({ evidence }) => evidence.partOfSpeech === "adj")?.definitionReadings[0])
        .not.toHaveProperty("functionalRelationship");

      expect(property.context.senses.find(({ evidence }) => evidence.partOfSpeech === "adj")?.evidence.definitions).toContain("flat, level");
      const multiple = await analyze("ATDHE");
      expect(multiple.context.senses).toEqual(expect.arrayContaining([
        expect.objectContaining({ evidence: expect.objectContaining({ definitions: ["homeland, fatherland"] }) }),
        expect.objectContaining({ evidence: expect.objectContaining({ definitions: ["cradle (place of origin)"], usage: expect.objectContaining({ tags: expect.arrayContaining(["figuratively"]) }) }) }),
      ]));
      const unresolved = await analyze("FILXHAN");
      expect(unresolved.reading.recursiveFunctionalEmbryoDiscovery.result.status).toBe("NULL");
      expect(unresolved.context.senses[0].hypotheses).toEqual([]);
      expect(unresolved.context.entries[0].pronunciation.map(({ ipa }) => ipa)).toContain("/fildʒan/");
      expect(unresolved.context.senses[0].definitionReadings[0]).not.toHaveProperty("functionalRelationship");
      expect(unresolved.html).toContain(">cup<");
      const cup = unresolved.context.senses[0].definitionReadings[0].comparativePurpose;
      const loom = await analyze("TEZGJAH");
      expect(loom.reading.recursiveFunctionalEmbryoDiscovery.result.status).toBe("NULL");
      expect(loom.context.senses).toHaveLength(5);
      const textile = loom.context.senses[0].definitionReadings[0].comparativePurpose;
      for (const sibling of loom.context.senses.slice(1)) {
        expect(sibling.definitionReadings[0]).not.toHaveProperty("comparativePurpose");
      }
      if (!hasOewn) {
        expect(cup).toBeUndefined();
        expect(textile).toBeUndefined();
        expect(unresolved.html).toContain("Specific function unresolved.");
      } else {
        expect(cup).toMatchObject({
          target: { senseId: "en-filxhan-sq-noun-xhcXgdZf", senseOrdinal: 0, glossOrdinal: 0 },
          comparison: { recordId: "03152175-n", senseId: "cup%1:06:00::" },
          lookupCapped: true, qualifier: "usually", actor: null, material: null, result: null,
          predicate: { text: "drinking", start: 40, end: 48 },
        });
        expect(textile).toMatchObject({
          target: { senseId: "en-tezgjah-sq-noun-Lv84yjcr", senseOrdinal: 0, glossOrdinal: 0 },
          comparison: { recordId: "03694483-n", senseId: "loom%1:06:00::" },
          predicate: { text: "weaving", start: 22, end: 29 },
          material: { text: "yarn", start: 30, end: 34 },
          result: { text: "textile", start: 42, end: 49 }, actor: null,
        });
        expect(unresolved.html).toContain("small open container usually used for drinking");
        expect(loom.html).toContain("textile machine for weaving yarn into a textile");
        expect(loom.html).toContain("Operator and power source unresolved.");
        expect(unresolved.html).toContain("User, contents and consequence unresolved.");
        expect(loom.html.match(/data-testid="comparative-purpose"/gu)).toHaveLength(1);
        expect(replay(loom.payload)).toEqual(loom.context);
        expect(replay(unresolved.payload)).toEqual(unresolved.context);
        // Exercise the whole-word replay and renderer in isolation. The real payload
        // also has a separate synonym-based role candidate, which is not part of this fixture.
        for (const synonyms of [["kupë"], [], undefined]) {
          const facts = JSON.parse(JSON.stringify(unresolved.payload.motivationDiscoveryV0_2.exactLexicalSourceFacts));
          const sourceSense = facts[0].senses[0];
          if (synonyms === undefined) delete sourceSense.synonyms;
          else sourceSense.synonyms = synonyms;
          const context = JSON.parse(JSON.stringify(unresolved.context));
          context.senses[0].evidence.synonyms = synonyms ?? [];
          const projected = replayAlbanianWholeWordContextV0_1("FILXHAN", context, facts);
          expect(projected).toEqual(context);
          expect(projected?.senses[0].definitionReadings[0].comparativePurpose).toEqual(cup);
          const vm = JSON.parse(JSON.stringify(unresolved.vm));
          vm.motivationDiscoveryV0_2.value.albanianLexicalReading.wholeWordContext = projected;
          const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
          expect(html).toContain("small open container usually used for drinking");
          expect(html).toContain("oewn:2025:03152175-n#cup%1:06:00::");
          expect(html.includes("Source synonyms ·")).toBe(Boolean(synonyms?.length));
        }
        const without = JSON.parse(JSON.stringify(loom.context));
        delete without.senses[0].definitionReadings[0].comparativePurpose;
        const changes = [
          (value: typeof textile) => { value!.target.senseId = loom.context.senses[1].evidence.senseId; },
          (value: typeof textile) => { value!.comparison.senseId = "anvil%1:08:00::"; },
          (value: typeof textile) => { value!.comparison.recordId = "05333888-n"; },
          (value: typeof textile) => { value!.comparison.locator = "bad"; },
          (value: typeof textile) => { value!.comparison.senseOrdinal = 1; },
          (value: typeof textile) => { value!.comparisonOwner.senseOrdinal = 1; },
          (value: typeof textile) => { value!.target.glossOrdinal = 1; },
          (value: typeof textile) => { value!.material!.start++; },
          (value: typeof textile) => { value!.predicate.text = "spinning"; },
        ];
        for (const change of changes) {
          const forged = JSON.parse(JSON.stringify(loom.payload));
          change(forged.motivationDiscoveryV0_2.albanianLexicalReading.wholeWordContext.senses[0]
            .definitionReadings[0].comparativePurpose);
          expect(replay(forged)).toEqual(without);
        }
        for (const invalid of [undefined, null, [], { comparison: "invalid" }]) {
          const forged = JSON.parse(JSON.stringify(loom.payload));
          forged.motivationDiscoveryV0_2.albanianLexicalReading.wholeWordContext.senses[0]
            .definitionReadings[0].comparativePurpose = invalid;
          expect(replay(forged)).toEqual(without);
        }
        const moved = JSON.parse(JSON.stringify(loom.payload));
        const slots = moved.motivationDiscoveryV0_2.albanianLexicalReading.wholeWordContext.senses;
        slots[1].definitionReadings[0].comparativePurpose = textile;
        expect(replay(moved)).toEqual(loom.context);
      }
      expect(unresolved.context.senses[0].evidence.definitions).toEqual(["cup"]);
      expect((await analyze("FILXHAN")).context).toEqual(unresolved.context);
      const verb = await analyze("NDAJ");
      expect(verb.context.entries.find(({ partOfSpeech }) => partOfSpeech === "verb")).toMatchObject({
        headword: "ndaj", inflections: expect.arrayContaining([expect.objectContaining({ form: "ndarë" })]),
      });
      expect(verb.context.senses.flatMap(({ evidence }) => evidence.qualifiedGlosses))
        .toContainEqual(expect.stringContaining("(figurative) to decide"));
      expect(verb.html).toContain("Source-reported IPA");
      expect(verb.html).toContain("Source-reported etymology");

      const inflected = await analyze("DRITA");
      const noun = inflected.context.senses.filter(({ evidence }) =>
        evidence.family === "Kaikki" && evidence.partOfSpeech === "noun");
      expect(noun).toHaveLength(2);
      expect(noun.every(({ evidence }) => evidence.formLinks.some(({ form, relation }) =>
        form === "dritë" && relation === "INFLECTED_FORM_OF"))).toBe(true);
      expect(inflected.context.senses.find(({ evidence }) => evidence.partOfSpeech === "name")?.evidence.formLinks).toEqual([]);
      expect(inflected.html).toContain("Inflected form of");
      const physicsIndex = inflected.context.senses.findIndex(({ evidence }) => evidence.senseId === "11473954-n");
      const physics = inflected.context.senses[physicsIndex];
      expect(physics.definitionReadings[0].functionalRelationship).toMatchObject({
        source: { recordId: "albanet-omw-sq-v0.1:11473954-n:lemma=drita", senseId: "11473954-n", glossOrdinal: 0, senseOrdinal: 0 },
        claimStatus: "INFERRED_FROM_DEFINITION",
        interpretation: "DESCRIBED_RESULT",
        qualifier: { text: "(physics)", start: 0, end: 9 },
        subject: { text: "rrezatim magnetik", start: 10, end: 27 },
        predicate: { text: "prodhon", start: 35, end: 42 },
        describedResult: { text: "një ndjesi vizive", start: 43, end: 60 },
      });
      expect(inflected.context.senses.filter(({ definitionReadings }) =>
        definitionReadings.some(({ functionalRelationship }) => functionalRelationship))
        .map(({ evidence }) => evidence.senseId)).toEqual(["11473954-n"]);
      expect(inflected.html).toContain("Described result · një ndjesi vizive");
      expect((await analyze("DRITA")).context).toEqual(inflected.context);

      const renderAfterTampering = (
        change: (context: AlbanianWholeWordContextV0_1) => void,
      ) => {
        const forged = JSON.parse(JSON.stringify(inflected.payload));
        change(forged.motivationDiscoveryV0_2.albanianLexicalReading.wholeWordContext);
        const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(forged) }));
        expect(html).toContain('data-testid="primary-albanian-whole-word"');
        expect(html).toContain("a female given name");
        expect(html).toContain("(physics) rrezatim magnetik i cili prodhon një ndjesi vizive");
        expect(html).not.toContain('data-testid="whole-word-definition-relationship"');
      };
      renderAfterTampering((context) => {
        delete context.senses[physicsIndex].definitionReadings[0].functionalRelationship;
      });
      renderAfterTampering((context) => {
        const row = context.senses[physicsIndex].definitionReadings[0];
        row.functionalRelationship!.source.senseId = "00000000-n";
      });
      renderAfterTampering((context) => {
        const row = context.senses[physicsIndex].definitionReadings[0];
        const relationship = row.functionalRelationship;
        if (!relationship || relationship.interpretation === "RESULT_OF") throw new Error("Expected the physics relationship");
        relationship.predicate = { start: 11, end: 18, text: "prodhon" };
      });
      renderAfterTampering((context) => {
        const row = context.senses[physicsIndex].definitionReadings[0];
        const relationship = row.functionalRelationship;
        if (!relationship || relationship.interpretation === "RESULT_OF") throw new Error("Expected the physics relationship");
        relationship.predicate = { ...relationship.predicate, text: "unsupported" };
      });
      renderAfterTampering((context) => {
        const row = context.senses[physicsIndex].definitionReadings[0];
        context.senses[0].definitionReadings[0].functionalRelationship = row.functionalRelationship;
        delete row.functionalRelationship;
      });
      const malformedEvent = JSON.parse(JSON.stringify(event.payload));
      const malformedLand = malformedEvent.motivationDiscoveryV0_2.albanianLexicalReading.wholeWordContext.senses
        .find((row: { evidence: { senseId: string } }) => row.evidence.senseId === "05083328-n");
      malformedLand.definitionReadings[0].functionalRelationship = ["invalid"];
      const malformedEventHtml = renderToStaticMarkup(createElement(InstrumentPanel, {
        vm: adaptAnalysisToTelemetryVM(malformedEvent),
      }));
      expect(malformedEventHtml).not.toContain("pjesë toke · posedohet nga rreshta");
      expect(malformedEventHtml).toContain("Originating factor · krijimit të kufijve ndarës");
      expect(malformedEventHtml).toContain('data-testid="primary-albanian-whole-word"');
      expect(malformedEventHtml).toContain("connected whole");

      const conditional = await analyze("RRUDHEM");
      expect(conditional.reading.recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning.partialInvestigations)
        .toEqual(expect.arrayContaining([expect.objectContaining({
          changedState: expect.stringContaining("the same affected entity becomes smaller than before"),
          unresolvedComponents: [expect.objectContaining({ span: expect.objectContaining({ surface: "EM" }), meaning: null })],
        })]));

      const base = await analyze("DRITË");
      expect(base.context.entries.find(({ headword }) => headword === "dritë")?.inflections)
        .toEqual(expect.arrayContaining([expect.objectContaining({ form: "drita", tags: ["definite"] })]));
      expect(base.html).toContain("Source-reported grammatical forms");

      const antonyms = await analyze("KEQ");
      expect(antonyms.context.entries.filter(({ antonyms }) => antonyms.some(({ form }) => form === "mirë"))
        .map(({ partOfSpeech }) => partOfSpeech)).toEqual(["adj", "adv"]);
      expect(antonyms.context.senses.every(({ evidence }) => !evidence.antonyms.some(({ form }) => form === "mirë"))).toBe(true);
      expect(antonyms.html).toContain("Entry antonyms");
      const qualifiedAntonyms = await analyze("FORTË");
      expect(qualifiedAntonyms.context.entries.flatMap(({ antonyms }) => antonyms)).toEqual(expect.arrayContaining([
        expect.objectContaining({ form: "dobët", qualifier: "antonym(s) of “strong”" }),
        expect.objectContaining({ form: "butë", qualifier: "antonym(s) of “hard”" }),
      ]));
      expect(qualifiedAntonyms.html).toContain("antonym(s) of “strong”");
      expect(event.context.senses.some(({ evidence }) => evidence.synsetLemmas.length > 0)).toBe(true);
      expect(event.html).toContain("Same AlbaNet synset");
      expect(event.html).toContain("Source examples");
      expect(event.html).toContain("Pronunciation and grammatical forms unresolved");
      expect(property.context.senses.some(({ evidence }) => evidence.relatedForms.some(({ form }) => form === "përshesh"))).toBe(true);
      expect(fetchSpy).not.toHaveBeenCalled();
    } finally {
      fetchSpy.mockRestore();
      if (previousMode === undefined) delete process.env.OPEN_INSTRUMENT_PUBLIC_BETA_MODE;
      else process.env.OPEN_INSTRUMENT_PUBLIC_BETA_MODE = previousMode;
    }
  }, 60000);
});
