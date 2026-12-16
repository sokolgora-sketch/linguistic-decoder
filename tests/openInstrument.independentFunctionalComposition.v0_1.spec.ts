import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { POST } from "@/app/api/analyze-v2/route";
import {
  createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1,
  type AlbanianKaikkiExactLexicalSourceFactV0_1,
} from "@/shared/openInstrument/albanianKaikkiServerOnlyExactLexicalSource.v0_1";
import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
} from "@/shared/openInstrument/albanianKaikkiExactLexicalSourceIdentity.v0_1";
import * as sourceDelivery from "@/shared/openInstrument/albanianKaikkiServerOnlySourceDelivery.v0_1";
import * as oewn from "@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import { InstrumentPanel } from "@/ui/instrument/InstrumentPanel";

jest.mock("@/shared/openInstrument/albanianKaikkiServerOnlySourceDelivery.v0_1", () => ({
  ...jest.requireActual("@/shared/openInstrument/albanianKaikkiServerOnlySourceDelivery.v0_1"),
  createAlbanianKaikkiServerOnlyProductionProviderV0_1: jest.fn(),
}));
jest.mock("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1", () => ({
  ...jest.requireActual("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1"),
  lookupOewnCompositionComparisonsServerOnlyV0_1: jest.fn(),
}));

function fact(form: string, partOfSpeech: string, glosses: string[]): AlbanianKaikkiExactLexicalSourceFactV0_1 {
  const encoded = encodeURIComponent(form);
  return {
    form,
    partOfSpeech,
    language: "Albanian",
    languageCode: "sq",
    sourceRecordId: `kaikki-albanian-jsonl:word=${encoded}:ordinal=0`,
    entryLocator: `jsonl://word/${encoded}/match/0`,
    physicalRecordOrdinal: 0,
    sourceStatus: "observed_external_snapshot",
    attestationTruth: "fact",
    pronunciationAuthority: "CURRENT_KAIKKI_RECORD_ONLY_UNBOUND_TO_FROZEN_PROFILE",
    sourceSnapshot: {
      sourceFamilyId: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
      sourceUrl: ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
      sha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
      bytes: ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
    },
    senses: glosses.map((gloss, ordinal) => ({ senseId: `fixture-${form}-${ordinal}`, glosses: [gloss] })),
    ipaObservations: [],
  };
}

const components = [
  fact("tok", "adv", ["together", "simultaneously"]),
  fact("to", "noun", ["bow, prow"]),
  fact("veprim", "noun", ["action", "acting"]),
  fact("gur", "noun", ["stone"]),
];

async function analyze(word: string) {
  const response = await POST(new Request("http://localhost/api/analyze-v2", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ word, language: "sq", alphabet: "albanian", providerExecution: "disabled" }),
  }));
  expect(response.status).toBe(200);
  return response.json();
}

// The application caches its provider for the process lifetime. Keep that
// provider stable while replacing the synthetic source snapshot per scenario.
let fixtureProvider: ReturnType<typeof createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1>;
let fixtureLookups: unknown[];

beforeEach(() => {
  fixtureLookups = [];
  jest.replaceProperty(process, "env", {
    ...process.env,
    OPEN_INSTRUMENT_PUBLIC_BETA_MODE: "deterministic_only",
    [oewn.OEWN_AGENT_ARCHIVE_PATH_ENV_V0_1]: "/fixture/oewn.zip",
  });
  fixtureProvider = createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1({
    facts: [...components, fact("tokveprim", "noun", ["interaction", "unrelated sense"]),
      fact("tokgur", "noun", ["interaction"])],
  });
  jest.mocked(sourceDelivery.createAlbanianKaikkiServerOnlyProductionProviderV0_1).mockResolvedValue({
    ...fixtureProvider,
    query: (form) => fixtureProvider.query(form),
    queryWithMetrics: (form) => {
      fixtureLookups.push(form);
      return fixtureProvider.queryWithMetrics(form);
    },
  });
  jest.mocked(oewn.lookupOewnCompositionComparisonsServerOnlyV0_1).mockResolvedValue([
    { lemma: "interaction", senseId: "interaction%1:04:00::", synsetId: "00039759-n", definition: "a mutual or reciprocal action" },
    { lemma: "interaction", senseId: "interaction%1:19:00::", synsetId: "11536546-n", definition: "transfer of energy between elementary particles" },
  ]);
  jest.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Unexpected external request"));
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.clearAllMocks();
});

it("discovers and renders sense alternatives without any authored component relation", async () => {
  const payload = await analyze("TOKVEPRIM");
  const discovery = payload.motivationDiscoveryV0_2;
  const reading = discovery.albanianLexicalReading;
  expect(discovery.exactLexicalSourceFacts[0].etymologyTemplates ?? []).toEqual([]);
  expect(discovery.exactLexicalSourceFacts[0].etymologyLinks ?? []).toEqual([]);
  expect(discovery.exactLexicalSourceFacts[0].senses).toHaveLength(2);
  expect(reading.sourceLinkedComponentReading).toBeNull();
  const result = reading.independentFunctionalComposition;
  expect(result).toMatchObject({
    inputForm: "TOKVEPRIM",
    status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    smallestEmbryo: null,
    writtenVoices: [
      { voice: "O", position: 1 }, { voice: "E", position: 4 }, { voice: "I", position: 7 },
    ],
    userDecisionPosture: "user_decides",
    interpretationDecisionPolicy: { automaticInterpretationSelection: "DISABLED" },
  });
  expect(result.alternatives).toHaveLength(2);
  for (const [senseOrdinal, candidate] of result.alternatives.entries()) {
    expect(candidate).toMatchObject({
      modifier: { surface: "TOK", start: 0, end: 3, senseOrdinal: 0 },
      activity: { surface: "VEPRIM", start: 3, end: 9, senseOrdinal },
      unresolved: [],
      relation: "RECIPROCAL",
      targetSenseOrdinal: 0,
      comparison: { senseId: "interaction%1:04:00::" },
      smallerProbes: expect.arrayContaining([expect.objectContaining({ form: "TO", function: null })]),
    });
    expect(candidate.explanation).toContain("with each acting on or responding to another");
  }
  const vm = adaptAnalysisToTelemetryVM(payload);
  expect(vm.motivationDiscoveryV0_2?.kind).toBe("present");
  const markup = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(markup).toContain("primary-albanian-independent-composition");
  expect(markup).toContain(result.alternatives[0].explanation);
  const repeated = await analyze("TOKVEPRIM");
  expect(repeated.motivationDiscoveryV0_2.albanianLexicalReading.independentFunctionalComposition).toEqual(result);
  expect(globalThis.fetch).not.toHaveBeenCalled();
});

it("withholds functional composition when an exact split has incompatible meanings", async () => {
  const payload = await analyze("TOKGUR");
  expect(payload.motivationDiscoveryV0_2.albanianLexicalReading).toMatchObject({
    status: "SUPPORTED",
    primarySourceFact: { form: "tokgur", meaningGlosses: ["interaction"] },
    sourceLinkedComponentReading: null,
  });
  expect(payload.motivationDiscoveryV0_2.albanianLexicalReading.independentFunctionalComposition).toBeUndefined();
  expect(adaptAnalysisToTelemetryVM(payload).motivationDiscoveryV0_2?.kind).toBe("present");
  expect(globalThis.fetch).not.toHaveBeenCalled();
});

it("rejects an explanation or lexical locator that does not agree with its reconstruction", async () => {
  const payload = await analyze("TOKVEPRIM");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading;
  const tampered = JSON.parse(JSON.stringify(payload));
  tampered.motivationDiscoveryV0_2.albanianLexicalReading.independentFunctionalComposition.alternatives[0].explanation = "Unsupported claim";
  expect(adaptAnalysisToTelemetryVM(tampered).motivationDiscoveryV0_2?.kind).toBe("missing");
  reading.independentFunctionalCompositionInput.lexicalRecords[0].entryLocator = "jsonl://wrong";
  expect(adaptAnalysisToTelemetryVM(payload).motivationDiscoveryV0_2?.kind).toBe("missing");
});

describe("target-independent partial investigations", () => {
  type Integrated = import("@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1").IntegratedFunctionalReasoningV0_1;
  const partials = (payload: Awaited<ReturnType<typeof analyze>>): Integrated["partialInvestigations"] =>
    payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
      .result.integratedFunctionalReasoning.partialInvestigations;

  function installFacts(targetGloss?: string, modifierGlosses = ["together", "simultaneously"]) {
    const work = fact("punë", "noun", ["work; labour; job"]);
    work.senses[0] = { ...work.senses[0]!, senseId: "en-punë-sq-noun-A9IRBUBQ" };
    fixtureProvider = createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1({
      facts: [
        ...components, work, fact("bashkë", "adv", modifierGlosses),
        fact("ar", "noun", ["gold"]), fact("je", "verb", ["second-person singular present indicative of jam"]),
        fact("pu", "noun", ["plutonium; chemical element"]),
        ...(targetGloss ? [fact("bashkëpunim", "noun", [targetGloss])] : []),
      ],
    });
  }

  it("retains DA and PUN without a target and preserves exact uncovered spans and written Voices", async () => {
    installFacts();
    const ndarje = await analyze("NDARJE");
    expect(ndarje.motivationDiscoveryV0_2.albanianLexicalReading.primarySourceFact).toBeNull();
    const da = partials(ndarje);
    expect(da).toHaveLength(1);
    expect(da?.[0]).toMatchObject({
      components: [{
        span: { surface: "DA", start: 1, end: 3 }, sourceStatus: "reviewed_accepted",
        evidenceReference: expect.stringContaining("reviewed.external.gheg-da.damage.candidate.citation.v0_1"),
      }],
      unresolvedComponents: [
        { span: { surface: "N", start: 0, end: 1 }, meaning: null },
        { span: { surface: "RJE", start: 3, end: 6 }, meaning: null },
      ],
      writtenVoices: [{ voice: "A", position: 2 }, { voice: "E", position: 5 }],
      interaction: expect.stringContaining("connected whole"),
      changedState: "Distinguishable portions or separated entities.",
      wholeWordStatus: "UNRESOLVED",
    });
    const bashke = await analyze("BASHKËPUNIM");
    expect(bashke.motivationDiscoveryV0_2.albanianLexicalReading.primarySourceFact).toBeNull();
    const joint = partials(bashke);
    expect(joint).toHaveLength(2);
    for (const candidate of joint ?? []) {
      expect(candidate).toMatchObject({
        components: [
          { span: { surface: "BASHKË", start: 0, end: 6 } },
          { span: { surface: "PUN", start: 6, end: 9 }, sourceForm: "punë",
            binding: "NEARBY_LEXICAL_PROBE", sourceReference: { senseId: "en-punë-sq-noun-A9IRBUBQ" } },
        ],
        writtenVoices: [{ voice: "A", position: 1 }, { voice: "Ë", position: 5 },
          { voice: "U", position: 7 }, { voice: "I", position: 9 }],
        unresolvedComponents: [{ span: { surface: "IM", start: 9, end: 11 }, meaning: null }],
      });
    }
    expect(joint?.map(({ interaction, changedState }) => ({ interaction, changedState }))).toEqual([
      { interaction: expect.stringContaining("how it relates to the modifier, remains unresolved"), changedState: null },
      { interaction: expect.stringContaining("how it relates to the modifier, remains unresolved"), changedState: null },
    ]);
    expect(oewn.lookupOewnCompositionComparisonsServerOnlyV0_1).not.toHaveBeenCalled();
    expect(renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(bashke) })))
      .toContain("primary-albanian-partial-functional-investigations");
    installFacts("cooperation");
    expect(partials(await analyze("BASHKËPUNIM"))).toEqual(joint);
    installFacts("unrelated target definition");
    expect(partials(await analyze("BASHKËPUNIM"))).toEqual(joint);
    expect(partials(await analyze("BASHKËPUNIM"))).toEqual(joint);
  });

  it("keeps complete and partial reasoning together and rejects only the altered optional row", async () => {
    const payload = await analyze("TOKVEPRIM");
    const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading;
    expect(reading.independentFunctionalComposition.alternatives).toHaveLength(2);
    expect(partials(payload)?.map(({ interaction }) => interaction)).toEqual(expect.arrayContaining([
      expect.stringContaining("coordinate their activities"),
      expect.stringContaining("remaining independent"),
    ]));
    const render = (data: typeof payload) =>
      renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(data) }));
    const legacy = JSON.parse(JSON.stringify(payload));
    delete legacy.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
      .result.integratedFunctionalReasoning.partialInvestigations;
    expect(render(legacy)).toContain("primary-albanian-independent-composition");
    expect(render(legacy)).not.toContain("primary-albanian-partial-functional-investigations");
    for (const key of ["form", "recordId", "senseId", "locator"] as const) {
      const changed = JSON.parse(JSON.stringify(payload));
      const first = partials(changed)?.[0];
      if (!first) throw new Error("Expected a partial to tamper with");
      const source = first.components[0]!.sourceReference;
      if (!source) throw new Error("Expected a source reference");
      Object.assign(source, { [key]: "forged" });
      Object.assign(first, { interaction: "FORGED_OUTPUT" });
      expect(render(changed)).toContain("primary-albanian-partial-functional-investigations");
      expect(render(changed)).toContain("primary-albanian-independent-composition");
      expect(render(changed)).not.toContain("FORGED_OUTPUT");
    }
    const overlapping = JSON.parse(JSON.stringify(payload));
    const first = partials(overlapping)?.[0];
    if (!first) throw new Error("Expected a partial to tamper with");
    Object.assign(first.components[1]!.span, { start: 1 });
    Object.assign(first, { interaction: "FORGED_OVERLAP" });
    expect(render(overlapping)).toContain("primary-albanian-partial-functional-investigations");
    expect(render(overlapping)).not.toContain("FORGED_OVERLAP");
    expect(partials(await analyze("TOKGUR"))).toBeUndefined();
  });

  it("supports a temporal-only partial result and derives replay status from retained siblings", async () => {
    installFacts(undefined, ["simultaneously"]);
    const payload = await analyze("BASHKËPUNIM");
    const integrated = payload.motivationDiscoveryV0_2.albanianLexicalReading
      .recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning;
    expect(integrated.connections).toEqual([]);
    expect(integrated.smallerUnitInvestigations).toEqual([]);
    expect(integrated.status).toBe("SUPPORTED");
    expect(partials(payload)).toHaveLength(1);
    expect(partials(payload)?.[0]).toMatchObject({
      operation: "JOINT_PARTICIPATION",
      interaction: expect.stringContaining("how it relates to the modifier, remains unresolved"),
      changedState: null,
      components: [
        expect.objectContaining({ role: "temporal modifier" }),
        expect.objectContaining({ role: "attested smaller activity" }),
      ],
      wholeWordStatus: "UNRESOLVED",
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      unresolvedComponents: [{ span: { surface: "IM", start: 9, end: 11 }, meaning: null }],
    });

    installFacts();
    const siblingPayload = await analyze("BASHKËPUNIM");
    const malformedSibling = JSON.parse(JSON.stringify(siblingPayload));
    const incoming = partials(malformedSibling);
    if (!incoming || incoming.length < 2) throw new Error("Expected independently replayable partial siblings");
    incoming[0]!.interaction = "FORGED_PARTIAL";
    const adaptedSibling = adaptAnalysisToTelemetryVM(malformedSibling).motivationDiscoveryV0_2;
    if (adaptedSibling?.kind !== "present") throw new Error("valid lexical payload did not adapt");
    const retained = adaptedSibling.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery
      ?.result.integratedFunctionalReasoning;
    expect(retained?.partialInvestigations).toHaveLength(1);
    expect(retained?.status).toBe("SUPPORTED");
    expect(JSON.stringify(retained)).not.toContain("FORGED_PARTIAL");

    const malformedAll = JSON.parse(JSON.stringify(siblingPayload));
    for (const row of partials(malformedAll) ?? []) row.interaction = "FORGED_PARTIAL";
    const adaptedNone = adaptAnalysisToTelemetryVM(malformedAll).motivationDiscoveryV0_2;
    if (adaptedNone?.kind !== "present") throw new Error("valid lexical payload did not adapt");
    const rejected = adaptedNone.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery
      ?.result.integratedFunctionalReasoning;
    expect(rejected?.partialInvestigations).toBeUndefined();
    expect(rejected?.connections).toEqual([]);
    expect(rejected?.smallerUnitInvestigations).toEqual([]);
    expect(rejected?.status).toBe("NULL");
  });
});

it.each(["related forms", "senses"])("bounds optional affix %s without losing the recursive result", async (overflow) => {
  const relation = (form: string, index: number) => ({
    form,
    relation: "SOURCE_DERIVED_FORM" as const,
    entryLocator: `jsonl://word/${encodeURIComponent(form)}`,
    sourceRelationAssertion: {
      assertionScope: "SOURCE_RECORD" as const,
      sourceSenseId: null,
      sourceSenseOrdinal: null,
      sourceSenseIdentityStatus: "NOT_APPLICABLE" as const,
      sourceAssertionOrdinal: index,
      reasonCodes: [],
    },
  });
  const affix = fact("-shëm", "suffix", [
    "Its meaning is comparable to -able.",
    ...Array.from({ length: overflow === "senses" ? 24 : 0 }, (_, index) => `Other sense ${index + 1}`),
  ]);
  fixtureProvider = createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1({
    facts: [
      fact("un", "prep", ["without, minus"]),
      { ...fact("balk", "verb", ["to untangle"]), relatedForms: [relation("balkshëm", 0)] },
      fact("unbalkshmëri", "noun", ["abstract noun of unbalkshëm"]),
      fact("-ëri", "suffix", ["Forming nouns denoting the state or condition."]),
      {
        ...affix,
        relatedForms: Array.from({ length: overflow === "related forms" ? 25 : 0 },
          (_, index) => relation(`balkshëm${index}`, index)),
      },
    ],
  });
  const payload = await analyze("UNBALKSHMËRI");
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive?.input.sourceLimitsReached).toBe(true);
  const retained = recursive.input.sourceSenses.filter(({ form }: { form: string }) => form === "-shëm");
  expect(retained).toHaveLength(overflow === "senses" ? 24 : 1);
  expect(retained[0].relatedForms).toHaveLength(overflow === "related forms" ? 24 : 0);
  expect(retained[0].senseId).toBe(affix.senses[0]?.senseId);
  expect(recursive.result.integratedFunctionalReasoning.partialInvestigations).toEqual([expect.objectContaining({
    operation: "ABSENCE_OF_POSSIBLE_ACTION",
    relatedPossibilityEvidence: expect.objectContaining({ affix: expect.objectContaining({ form: "-shëm" }) }),
    unresolvedComponents: [{ span: { surface: "SHM", start: 6, end: 9, reductionIds: [] }, meaning: null }],
  })]);
  const vm = adaptAnalysisToTelemetryVM(payload);
  expect(vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery
    ?.result.integratedFunctionalReasoning?.partialInvestigations).toEqual(
    recursive.result.integratedFunctionalReasoning.partialInvestigations,
  );
});

describe("source-linked local activities", () => {
  const target = "tokbisedim";
  const noun = fact("bisedë", "noun", ["conversation", "discussion"]);
  const verb = fact("bisedoj", "verb", ["to talk, to converse", "to swim"]);
  const assertion: NonNullable<AlbanianKaikkiExactLexicalSourceFactV0_1["relatedForms"]>[number] = {
    form: verb.form, relation: "SOURCE_DERIVED_FORM", entryLocator: "jsonl://word/bisedoj",
    sourceRelationAssertion: {
      assertionScope: "SOURCE_RECORD", sourceSenseId: null, sourceSenseOrdinal: null,
      sourceSenseIdentityStatus: "NOT_APPLICABLE", sourceAssertionOrdinal: 0, reasonCodes: [],
    },
  };
  const derivedNoun = { ...noun, relatedForms: [assertion] };
  function install(owner: AlbanianKaikkiExactLexicalSourceFactV0_1, action = verb) {
    fixtureProvider = createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1({
      facts: [...components, fact(target, "noun", ["conference"]), owner, action],
    });
  }
  const recursive = (result: Awaited<ReturnType<typeof analyze>>) =>
    result.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;

  it.each(["record", "sense"])("retains distinct readings with %s ownership and one related lookup", async (scope) => {
    const relation = scope === "record" ? assertion : {
      ...assertion, sourceRelationAssertion: {
        ...assertion.sourceRelationAssertion, assertionScope: "SOURCE_SENSE" as const,
        sourceSenseId: noun.senses[0]!.senseId, sourceSenseOrdinal: 0, sourceSenseIdentityStatus: "VERIFIED" as const,
      },
    };
    install({ ...noun, relatedForms: [relation, {
      ...relation, form: "dialogoj", entryLocator: "jsonl://word/dialogoj",
      sourceRelationAssertion: { ...relation.sourceRelationAssertion, sourceAssertionOrdinal: 1 },
    }] });
    const result = await analyze(target.toUpperCase());
    expect(fixtureLookups.filter((word) => word === verb.form)).toHaveLength(1);
    expect(fixtureLookups).not.toContain("dialogoj");
    const reading = recursive(result);
    const rows = reading.result.integratedFunctionalReasoning.partialInvestigations;
    expect(rows).toHaveLength(2);
    expect(rows.map(({ interaction }: { interaction: string }) => interaction)).toEqual(expect.arrayContaining([
      "Participants may converse together and coordinate their contributions to the activity.",
      "Participants may converse at the same time. Their activities can remain independent.",
    ]));
    expect(rows).toEqual(Array.from({ length: 2 }, () => expect.objectContaining({
      components: [
        expect.objectContaining({ binding: "EXACT_WRITTEN_FORM", span: expect.objectContaining({ surface: "TOK" }) }),
        expect.objectContaining({ binding: "NEARBY_LEXICAL_PROBE", sourceForm: noun.form,
          span: expect.objectContaining({ surface: "BISED", start: 3, end: 8 }) }),
      ],
      unresolvedComponents: [{ span: { surface: "IM", start: 8, end: 10, reductionIds: [] }, meaning: null }],
      wholeWordStatus: "UNRESOLVED",
      linkedActivityEvidence: {
        noun: expect.objectContaining({ senseId: noun.senses[0]!.senseId }),
        assertion: relation,
        verb: expect.objectContaining({ senseId: verb.senses[0]!.senseId }),
      },
    })));
    const replay = () => adaptAnalysisToTelemetryVM(result).motivationDiscoveryV0_2?.value?.albanianLexicalReading
      ?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning;
    expect(replay()?.partialInvestigations).toEqual(rows);
    expect(replay()?.partialInvestigations).toEqual(rows);

    const altered = JSON.parse(JSON.stringify(rows));
    altered[0].linkedActivityEvidence.verb.locator = "invented";
    reading.result.integratedFunctionalReasoning.partialInvestigations = altered;
    expect(replay()?.partialInvestigations).toEqual([rows[1]]);
    reading.result.integratedFunctionalReasoning.partialInvestigations = rows;
    expect(replay()?.partialInvestigations).toEqual(rows);

    reading.linkedActivityEvidence.assertion = { ...relation, form: "invented" };
    expect(replay()?.partialInvestigations).toBeUndefined();
  });

  it.each(["missing", "reversed", "invalid ownership", "unrelated action", "unidentified verb", "mismatched record"])(
    "preserves the legacy result with %s evidence", async (invalid) => {
      install(noun);
      const before = recursive(await analyze(target.toUpperCase()));
      const mismatched = { ...verb, sourceRecordId: noun.sourceRecordId };
      if (invalid === "reversed") install(noun, { ...verb, relatedForms: [{
        ...assertion, form: noun.form, entryLocator: `jsonl://word/${encodeURIComponent(noun.form)}`,
      }] });
      else if (invalid === "invalid ownership") install({
        ...noun, relatedForms: [{ ...assertion, sourceRelationAssertion: {
          ...assertion.sourceRelationAssertion, assertionScope: "SOURCE_SENSE",
          sourceSenseIdentityStatus: "VERIFIED", sourceSenseId: "invented", sourceSenseOrdinal: 0,
        } }],
      });
      else if (invalid === "unrelated action") install(derivedNoun, fact(verb.form, "verb", ["to swim"]));
      else if (invalid === "unidentified verb") install(derivedNoun, {
        ...verb, senses: [{ senseId: null, glosses: ["to converse"] }],
      });
      else if (invalid === "mismatched record") install(derivedNoun, mismatched);
      const after = recursive(await analyze(target.toUpperCase()));
      expect(after).toEqual(before);
    },
  );
});
