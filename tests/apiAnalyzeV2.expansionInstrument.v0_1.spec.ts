/** @jest-environment node */
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { POST } from "@/app/api/analyze-v2/route";
import { extractAlbanianInstrumentPurposeV0_1 } from "@/shared/openInstrument/albanianAgentiveDefinitionAnalyzer.v0_1";
import { expansionInstrumentPurposeV0_1 } from "@/shared/openInstrument/expansionInstrumentEvidence.v0_1";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import { InstrumentPanel } from "@/ui/instrument/InstrumentPanel";

const pinned = (process.env.OPEN_INSTRUMENT_EXPANSION_INSTRUMENT_PATH ||
  process.env.OPEN_INSTRUMENT_EXTERNAL_SOURCE_ROOT) &&
  process.env.OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH ? test : test.skip;

async function analyze(word: string) {
  const response = await POST(new Request("http://localhost/api/analyze-v2", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ word, language: "sq", alphabet: "albanian", mode: "strict", providerExecution: "disabled" }),
  }));
  expect(response.status).toBe(200);
  const raw = await response.json();
  expect(raw.automaticFunctionalProposalV0_1.status).toBe("skipped_disabled");
  return raw;
}

function instrumentRows(body: Awaited<ReturnType<typeof analyze>>) {
  return adaptAnalysisToTelemetryVM(body).motivationDiscoveryV0_2?.value?.albanianLexicalReading
    ?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning?.partialInvestigations
    ?.filter(({ operation }) => operation === "EXPANSION_INSTRUMENT") ?? [];
}

pinned.each([
  ["ÇELËS", "ÇEL", "ËS", "key", "open a lock"],
  ["KREHËR", "KREH", "ËR", "comb", "groom the hair"],
])("replays the exact instrument role and leaves the added span unresolved for %s", async (
  word, base, suffix, noun, purpose,
) => {
  const body = await analyze(word);
  const rows = instrumentRows(body).filter((row) => row.expansionInstrument);
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    wholeWordStatus: "UNRESOLVED",
    changedState: null,
    claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    components: [{ span: { surface: base }, binding: "EXACT_WRITTEN_FORM" }],
    expansionInstrument: { noun: { gloss: noun }, comparison: { form: noun } },
    unresolvedComponents: [{ span: { surface: suffix }, meaning: null }],
  });
  expect(rows[0]?.interaction).toContain(purpose);
  expect(instrumentRows(JSON.parse(JSON.stringify(body))).filter((row) => row.expansionInstrument)).toEqual(rows);
  expect(renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(body) })))
    .toContain("Comparative evidence for the expansion’s instrument role");
  const altered = JSON.parse(JSON.stringify(body));
  const supplied = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
    .result.integratedFunctionalReasoning.partialInvestigations.find((row: { expansionInstrument?: unknown }) => row.expansionInstrument);
  supplied.expansionInstrument.comparison.senseId += "-altered";
  expect(instrumentRows(altered).filter((row) => row.expansionInstrument)).toHaveLength(0);
}, 40_000);

pinned.each(["ÇELIK", "KREHJE", "THELLOJ"])("abstains from an instrument role for %s", async (word) => {
  expect(instrumentRows(await analyze(word))).toHaveLength(0);
}, 40_000);

test.each(["A person who opens a lock.", "The act of opening a lock.", "A lock opened by a key."])(
  "does not treat an actor, event or affected entity as an explicitly intended tool: %s",
  (gloss) => expect(expansionInstrumentPurposeV0_1(gloss)).toBeNull(),
);

const nativePinned = process.env.OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH &&
  process.env.OPEN_INSTRUMENT_ALBANET_SOURCE_PATH && !process.env.OPEN_INSTRUMENT_EXPANSION_INSTRUMENT_PATH &&
  !process.env.OPEN_INSTRUMENT_EXTERNAL_SOURCE_ROOT ? test : test.skip;

nativePinned("retains a native purpose with an unresolved action sense and no English comparison", async () => {
  const body = await analyze("KREHËR");
  const result = body.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const rows = instrumentRows(body);
  expect(rows.find((row) => row.nativeInstrumentPurpose)).toMatchObject({
    components: [{ span: { surface: "KREH" }, sourceMeaning: null, sourceReference: null }],
    nativeInstrumentPurpose: {
      noun: { senseId: "03074855-n", glossOrdinal: 0 },
      inflection: { senseId: "en-krehur-sq-verb-5JzUNSgW" },
      purpose: { purposes: [{ predicate: "krehur", object: null }, { predicate: "ndrequr", object: "flokët" }] },
    },
    unresolvedComponents: [{ span: { surface: "ËR" }, meaning: null }],
  });
  expect(result.input.expansionInstrumentComparisons ?? []).toEqual([]);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(body) }));
  expect(html).toContain("Albanian evidence for the expansion’s instrument role");
  const altered = JSON.parse(JSON.stringify(body));
  const supplied = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
    .result.integratedFunctionalReasoning.partialInvestigations.find((row: { nativeInstrumentPurpose?: unknown }) =>
      row.nativeInstrumentPurpose);
  supplied.nativeInstrumentPurpose.inflection.senseId += "-altered";
  const participant = rows.find((row) => row.instrumentPurposeParticipant);
  expect(participant).toMatchObject({
    claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    instrumentPurposeParticipant: {
      noun: {
        recordId: "albanet-omw-sq-v0.1:03074855-n:lemma=kreh%C3%ABr",
        senseId: "03074855-n", senseOrdinal: 0, glossOrdinal: 0,
      },
      predicate: "ndrequr",
      purposeSpan: { text: "ndrequr flokët", start: 169, end: 183 },
      objectSpan: { text: "flokët", start: 177, end: 183 },
      inflectedNoun: { form: "flokët", senseId: "en-flokët-sq-noun-Z8RjML8X" },
      inflection: { relation: "INFLECTED_FORM_OF", form: "flok", sourceOrdinal: 0 },
      lemma: { form: "flok", senseId: "en-flok-sq-noun-TcIVm7oF", gloss: "hair" },
    },
  });
  const retainedRows = instrumentRows(altered);
  expect(retainedRows.find((row) => row.nativeInstrumentPurpose)).toBeUndefined();
  expect(retainedRows.find((row) => row.instrumentPurposeParticipant)).toEqual(participant);
  expect(instrumentRows(JSON.parse(JSON.stringify(body)))).toEqual(rows);
  expect(instrumentRows(await analyze("ÇELËS"))).toHaveLength(0);
}, 40_000);


test.each([
  "Person që përdoret për të hapur derën.",
  "Mjet i thjeshtë, që përdoret për të mos hapur derën.",
  "Mjet fig., që shërben për të hapur derën.",
])("does not infer purpose from incompatible or negated definitions: %s", (definition) => {
  expect(extractAlbanianInstrumentPurposeV0_1(definition)).toBeNull();
});


const combinedPinned = process.env.OPEN_INSTRUMENT_ALBANET_SOURCE_PATH ? pinned : test.skip;

combinedPinned("groups all three KREHËR investigations while preserving their independent evidence", async () => {
  const body = await analyze("KREHËR");
  const rows = instrumentRows(body);
  const subtypes = ["nativeInstrumentPurpose", "expansionInstrument", "instrumentPurposeParticipant"] as const;
  expect(rows).toHaveLength(3);
  expect(rows.map((row) => subtypes.filter((subtype) => row[subtype]).join(",")).sort())
    .toEqual([...subtypes].sort());
  expect(rows.find((row) => row.nativeInstrumentPurpose)).toMatchObject({
    components: [{ sourceReference: null }],
    nativeInstrumentPurpose: { noun: { senseId: "03074855-n" } },
    unresolvedComponents: [{ span: { surface: "ËR" }, meaning: null }],
  });
  expect(rows.find((row) => row.expansionInstrument)).toMatchObject({
    components: [{ sourceReference: { senseId: "en-kreh-sq-verb-IgbsUSDq" } }],
    expansionInstrument: { noun: { senseId: "en-krehër-sq-noun-704~UHmD" } },
  });
  const participant = rows.find((row) => row.instrumentPurposeParticipant);
  expect(participant).toMatchObject({
    claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    instrumentPurposeParticipant: {
      noun: {
        recordId: "albanet-omw-sq-v0.1:03074855-n:lemma=kreh%C3%ABr",
        senseId: "03074855-n", senseOrdinal: 0, glossOrdinal: 0,
      },
      predicate: "ndrequr",
      purposeSpan: { text: "ndrequr flokët", start: 169, end: 183 },
      objectSpan: { text: "flokët", start: 177, end: 183 },
      inflectedNoun: { form: "flokët", senseId: "en-flokët-sq-noun-Z8RjML8X" },
      inflection: { relation: "INFLECTED_FORM_OF", form: "flok", sourceOrdinal: 0 },
      lemma: { form: "flok", senseId: "en-flok-sq-noun-TcIVm7oF", gloss: "hair" },
    },
  });
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(body) }));
  expect(html).toMatch(/Albanian evidence for the expansion’s instrument role.*?<details[^>]*><summary>Comparative instrument investigation · comb.*?<\/section>/su);
  expect(html).toContain("Lexical evidence supplied by the analysis");
  expect(instrumentRows(JSON.parse(JSON.stringify(body)))).toEqual(rows);
}, 40_000);

nativePinned("replays the native SHESH property as a changed condition in SHESHOJ", async () => {
  const body = await analyze("SHESHOJ");
  const recursive = body.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive.input.expansionInstrumentComparisons ?? []).toEqual([]);
  const view = adaptAnalysisToTelemetryVM(body);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: view }));
  expect(html).toContain("native Albanian action brings about a property change");
  expect(html).toContain("comes to have the property");
  const restored = adaptAnalysisToTelemetryVM(JSON.parse(JSON.stringify(body)));
  expect(restored.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result)
    .toEqual(view.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result);
}, 40_000);

nativePinned("replays a related property bridge without assigning a span to the cited action", async () => {
  const body = await analyze("SHKURTOHEM");
  const read = (value: typeof body) => adaptAnalysisToTelemetryVM(value).motivationDiscoveryV0_2?.value
    ?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning
    ?.partialInvestigations?.find((row) => row.relatedPropertyBridge);
  const result = read(body);
  expect(result).toMatchObject({
    components: [{ span: { surface: "SHKURT" }, sourceReference: { senseId: "en-shkurt-sq-adj--bAHi131" } }],
    relatedPropertyBridge: {
      action: { form: "shkurtoj", senseId: "00316768-v" },
      target: { senseId: "en-shkurtohem-sq-verb-B8zk-7AL" },
      assertion: { sourceRelationAssertion: { assertionScope: "SOURCE_RECORD" } },
      senseAlignment: null,
      participantContinuity: null,
    },
    unresolvedComponents: [{ span: { surface: "OHEM" }, meaning: null }],
    wholeWordStatus: "UNRESOLVED",
  });
  expect(read(JSON.parse(JSON.stringify(body)))).toEqual(result);
  const altered = JSON.parse(JSON.stringify(body));
  const row = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery.result
    .integratedFunctionalReasoning.partialInvestigations.find((item: { relatedPropertyBridge?: unknown }) => item.relatedPropertyBridge);
  row.relatedPropertyBridge.action.locator += "-altered";
  expect(read(altered)).toBeUndefined();
  expect(read(await analyze("SHKURTUAR"))).toBeUndefined();
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(body) }));
  expect(html).toContain("Evidence for the related property change");
  expect(html).toContain("Related action outside the written spans");
}, 40_000);
