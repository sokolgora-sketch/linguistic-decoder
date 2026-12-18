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
  replayAlbanianWholeWordContextV0_1,
  wholeWordComparisonSensesV0_1,
  type AlbanianWholeWordContextV0_1,
} from "@/shared/openInstrument/albanianWholeWordContext.v0_1";
import { planAlbanianInstrumentPurposeFormsV0_1 } from "@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import { InstrumentPanel } from "@/ui/instrument/InstrumentPanel";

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
      return { payload, reading, context, html };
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
      expect(event.html).toContain("Result described · ndarje si rezultat");
      expect(event.html).toContain("connected whole");
      const instrument = await analyze("KREHËR");
      expect(instrument.context.senses.flatMap(({ definitionReadings }) =>
        definitionReadings.flatMap(({ understanding }) => understanding.instrumentPurpose?.purposes ?? []))).toContainEqual({ predicate: "ndrequr", object: "flokët" });
      expect(instrument.html).toContain("Instrument or tool");
      expect(instrument.html).toContain("Inferred purpose · krehur / ndrequr flokët");
      expect(instrument.html).toContain("Relationship described · fitting of a weapon");
      expect(instrument.reading.recursiveFunctionalEmbryoDiscovery.input.sourceSenses)
        .toContainEqual(expect.objectContaining({ form: "krehur" }));
      expect(instrument.html.indexOf("primary-albanian-whole-word")).toBeLessThan(instrument.html.indexOf("primary-albanian-generalized-discovery"));
      expect(instrument.reading.generalizedFunctionalDiscovery.input.targets).toEqual(wholeWordComparisonSensesV0_1(instrument.context, false));
      const { word, spans, sourceSenses } = instrument.reading.recursiveFunctionalEmbryoDiscovery.input;
      const plan = (context: AlbanianWholeWordContextV0_1) =>
        planAlbanianInstrumentPurposeFormsV0_1(word, spans, sourceSenses, context);
      expect(plan(instrument.context)).toEqual(["krehur", "ndrequr"]);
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
      expect(property.context.senses.find(({ evidence }) => evidence.partOfSpeech === "adj")?.evidence.definitions).toContain("flat, level");
      const multiple = await analyze("ATDHE");
      expect(multiple.context.senses).toEqual(expect.arrayContaining([
        expect.objectContaining({ evidence: expect.objectContaining({ definitions: ["homeland, fatherland"] }) }),
        expect.objectContaining({ evidence: expect.objectContaining({ definitions: ["cradle (place of origin)"], usage: expect.objectContaining({ tags: expect.arrayContaining(["figuratively"]) }) }) }),
      ]));
      const unresolved = await analyze("FILXHAN");
      expect(unresolved.reading.recursiveFunctionalEmbryoDiscovery.result.status).toBe("NULL");
      expect(unresolved.context.senses[0].hypotheses).toEqual([]);
      expect(unresolved.html).toContain(">cup<");
      expect(unresolved.html).toContain("Specific function unresolved.");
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
