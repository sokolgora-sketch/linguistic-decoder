import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import { InstrumentPanel } from "@/ui/instrument/InstrumentPanel";
import { POST } from "@/app/api/analyze-v2/route";
import * as oewn from "@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1";
import * as english from "@/shared/openInstrument/englishKaikkiServerOnlyExactIndexProvider.v0_1";
import { projectNeutralInterpretationNodeV2 } from "@/shared/analyzeWordResult.v2.contract";
import {
  exactSourceReference, hasUnresolvedContributionBaseV0_1, buildRecursiveFunctionalEmbryoDiscoveryV0_1, buildIntegratedFunctionalReasoningV0_1, investigateRecursiveVoicesV0_1, MIXED_SOURCE_RECURSIVE_REASONING_POLICY,
} from "@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";

jest.mock("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1", () => {
  const original = jest.requireActual<typeof oewn>("@/shared/openInstrument/oewnAgentFramesServerOnly.v0_1");
  return { ...original, lookupOewnDefinitionComparisonsServerOnlyV0_1: jest.fn(original.lookupOewnDefinitionComparisonsServerOnlyV0_1) };
});

jest.mock("@/shared/openInstrument/englishKaikkiServerOnlyExactIndexProvider.v0_1", () => {
  const original = jest.requireActual<typeof english>("@/shared/openInstrument/englishKaikkiServerOnlyExactIndexProvider.v0_1");
  return {
    ...original,
    createEnglishKaikkiServerOnlyExactIndexProviderV0_1: jest.fn(async () => {
      const provider = await original.createEnglishKaikkiServerOnlyExactIndexProviderV0_1();
      return { ...provider, queryWithMetrics: jest.fn(provider.queryWithMetrics) };
    }),
  };
});

async function englishReads() {
  const factory = jest.mocked(english.createEnglishKaikkiServerOnlyExactIndexProviderV0_1);
  return jest.mocked((await factory.mock.results[0]!.value).queryWithMetrics);
}

const pinnedSource = process.env.OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH;
const pinnedTest = pinnedSource ? test : test.skip;

pinnedTest.each([
  ["KALTËROJ", "shkurt", "shkurtoj", "en-shkurtoj-sq-verb-tAEaGZNp"],
  ["SHKURTOJ", "kaltër", "kaltëroj", "en-kaltëroj-sq-verb-4cv6JxJB"],
])("retrieves independent native property corroboration for %s", async (word, base, expanded, senseId) => {
  const response = await POST(new Request("http://localhost/api/analyze-v2", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ word, language: "sq", alphabet: "albanian", mode: "strict", providerExecution: "disabled" }),
  }));
  expect(response.status).toBe(200);
  const body = await response.json();
  const recursive = body.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive.result.contributionInvestigations).toEqual(expect.arrayContaining([expect.objectContaining({
    unit: expect.objectContaining({ surface: "OJ", start: 6, end: 8 }),
    independentMeaning: null,
    contribution: "an action brings about the retained property in an affected entity",
    applicability: "CONTEXT_SUPPORTED",
    claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    supportingComparisons: expect.arrayContaining([expect.objectContaining({
      base: expect.objectContaining({ form: base, family: "Kaikki" }),
      expanded: expect.objectContaining({ form: expanded, senseId, family: "Kaikki" }),
    })]),
  })]));
  expect(recursive.input.familyComparisons.every(({ pairs }: { pairs: unknown[] }) => pairs.length <= 8)).toBe(true);
  const replay = buildRecursiveFunctionalEmbryoDiscoveryV0_1(recursive.input);
  expect(replay?.contributionInvestigations).toEqual(recursive.result.contributionInvestigations);
  expect(replay?.alternatives).toEqual(recursive.result.alternatives);
  if (word === "KALTËROJ") {
    expect(JSON.stringify(recursive.result.alternatives)).toContain("an affected entity comes to have the retained property");
  }
}, 40_000);

pinnedTest("uses continued comparison for an independent JE event reading", async () => {
  const response = await POST(new Request("http://localhost/api/analyze-v2", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ word: "DIJE", language: "sq", alphabet: "albanian", mode: "strict", providerExecution: "disabled" }),
  }));
  expect(response.status).toBe(200);
  const body = await response.json();
  const recursive = body.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive.result).toMatchObject({
    userDecisionPosture: "user_decides",
    automaticInterpretationSelection: "DISABLED",
    metrics: { sourceLimitsReached: true },
    contributionInvestigations: expect.arrayContaining([expect.objectContaining({
      unit: expect.objectContaining({ surface: "JE", start: 2, end: 4 }),
      independentMeaning: null,
      contribution: "an action is expressed as an event, process, or result",
      supportingComparisons: expect.arrayContaining([expect.objectContaining({
        base: expect.objectContaining({ form: "dynd" }),
        expanded: expect.objectContaining({ form: "dyndje", senseId: "en-dyndje-sq-noun-ycPB-xYS" }),
      })]),
    })]),
  });
});

async function analyzeNative(word: string) {
  const response = await POST(new Request("http://localhost/api/analyze-v2", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ word, language: "sq", alphabet: "albanian", mode: "strict", providerExecution: "disabled" }),
  }));
  expect(response.status).toBe(200);
  return response.json();
}

pinnedTest("renders the exact three-transition relocation chain after adapter replay and preserves legacy replay", async () => {
  const payload = await analyzeNative("ZHVENDOSJE");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading;
  const recursive = reading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive.result.metrics.searchDepth).toBe(3);
  const path = recursive.result.alternatives[0];
  expect(path.steps.map(({ from, to }: { from: { surface: string }; to: { surface: string } }) =>
    [from.surface, to.surface])).toEqual([
    ["VEND", "VENDOS"], ["VENDOS", "ZHVENDOS"], ["ZHVENDOS", "ZHVENDOSJE"],
  ]);
  const sense = (form: string, senseId: string) => expect.objectContaining({ form, senseId, family: "Kaikki" });
  expect(path.steps).toEqual([
    expect.objectContaining({
      from: expect.objectContaining({ start: 2, end: 6 }),
      to: expect.objectContaining({ start: 2, end: 8 }),
      baseSense: expect.objectContaining({ form: "vend", family: "Kaikki" }),
      expandedSense: sense("vendos", "en-vendos-sq-verb-InqiOfjf"),
      transformation: "a location or destination becomes a role in the action",
    }),
    expect.objectContaining({
      from: expect.objectContaining({ start: 2, end: 8 }),
      to: expect.objectContaining({ start: 0, end: 8 }),
      baseSense: sense("vendos", "en-vendos-sq-verb-InqiOfjf"),
      expandedSense: expect.objectContaining({ form: "zhvendos", family: "Kaikki" }),
      transformation: "a placement action develops into changing an existing location relationship",
      addedComponents: [expect.objectContaining({
        span: expect.objectContaining({ surface: "ZH", start: 0, end: 2 }),
        independentMeaning: null,
        sourceMeanings: [],
        contributionHypothesis: expect.stringContaining("changing placement"),
      })],
    }),
    expect.objectContaining({
      from: expect.objectContaining({ start: 0, end: 8 }),
      to: expect.objectContaining({ start: 0, end: 10 }),
      baseSense: expect.objectContaining({ form: "zhvendos", family: "Kaikki" }),
      expandedSense: expect.objectContaining({ form: "zhvendosje", family: "Kaikki" }),
      transformation: "an action is expressed as an event, process, or result",
    }),
  ]);
  expect(path.steps[1].expandedSense).toEqual(path.steps[2].baseSense);
  expect(path.unresolvedComponents).toContainEqual({
    span: path.steps[1].addedComponents[0].span, meaning: null,
  });
  const vm = adaptAnalysisToTelemetryVM(payload);
  const adapted = vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result;
  expect(adapted?.alternatives).toEqual(recursive.result.alternatives);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain("VEND → VENDOS → ZHVENDOS → ZHVENDOSJE");
  expect(html).toContain("changing an existing location relationship");
  expect(html).toContain("Independent meaning unresolved.");

  const legacyInput = { ...recursive.input };
  delete legacyInput.reasoningPolicy;
  const legacyResult = buildRecursiveFunctionalEmbryoDiscoveryV0_1(legacyInput)!;
  expect(legacyResult.metrics.searchDepth).toBe(2);
  expect(legacyResult.alternatives[0]?.steps.map(({ from }) => from.surface)).toEqual(["VEND", "ZHVENDOS"]);
  reading.recursiveFunctionalEmbryoDiscovery = { input: legacyInput, result: legacyResult };
  const legacy = adaptAnalysisToTelemetryVM(payload).motivationDiscoveryV0_2?.value?.albanianLexicalReading
    ?.recursiveFunctionalEmbryoDiscovery?.result;
  expect(legacy?.metrics.searchDepth).toBe(2);
  expect(legacy?.alternatives).toEqual(legacyResult.alternatives);
}, 40_000);

pinnedTest.each(["LAGËSHTI", "PAZGJIDHSHMËRI"])("does not create a three-step chain from overlap or absent carriers in %s", async (word) => {
  const payload = await analyzeNative(word);
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive.result.metrics.searchDepth).toBe(3);
  expect(recursive.result.alternatives.some(({ steps }: { steps: unknown[] }) => steps.length === 3)).toBe(false);
  if (word === "LAGËSHTI") {
    expect(JSON.stringify(recursive.result.alternatives)).toContain("a quality is expressed as a state, condition, or property");
  } else {
    expect(recursive.input.sourceSenses.some(({ form }: { form: string }) => /^pazgjidh(?:shm)?$/iu.test(form))).toBe(false);
  }
}, 40_000);

pinnedTest("investigates absence of solvability without inventing a carrier sense", async () => {
  const payload = await analyzeNative("PAZGJIDHSHMËRI");
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const integrated = recursive.result.integratedFunctionalReasoning;
  expect(integrated).toMatchObject({
    status: "SUPPORTED", userDecisionPosture: "user_decides",
    interpretationDecisionPolicy: { multipleInterpretationsMayCoexist: true, automaticInterpretationSelection: "DISABLED" },
  });
  const rows = integrated.partialInvestigations as NonNullable<
    NonNullable<ReturnType<typeof buildRecursiveFunctionalEmbryoDiscoveryV0_1>>["integratedFunctionalReasoning"]
  >["partialInvestigations"];
  const solving = rows?.find(({ components }) => components.some(({ sourceReference }) =>
    sourceReference?.senseId === "en-zgjidh-sq-verb-Elwm3xxd"));
  expect(solving).toMatchObject({
    operation: "ABSENCE_OF_POSSIBLE_ACTION",
    wholeWordStatus: "UNRESOLVED",
    interaction: expect.stringContaining("whether it can be done"),
    changedState: "The resulting condition is that the entity cannot undergo the action.",
    relatedPossibilityEvidence: {
      derivedForm: { form: "zgjidhshëm" },
      citedForm: "pazgjidhshëm",
      citations: [
        { senseId: "en-pazgjidhshmëri-sq-noun-89gOu3DN" },
        { senseId: "en-pazgjidhshmëri-sq-noun-KY9ZaDw0" },
      ],
      affix: { form: "-shëm", senseId: "en--shëm-sq-suffix-Nlpd74Zi" },
    },
    unresolvedComponents: [{ span: { surface: "SHM", start: 8, end: 11 }, meaning: null }],
    writtenVoices: [
      { voice: "A", position: 1 }, { voice: "I", position: 5 }, { voice: "Ë", position: 11 }, { voice: "I", position: 13 },
    ],
  });
  expect(solving?.components.map(({ span }) => [span.surface, span.start, span.end]))
    .toEqual([["PA", 0, 2], ["ZGJIDH", 2, 8], ["ËRI", 11, 14]]);
  expect(rows?.some(({ components }) => components.some(({ sourceReference }) =>
    sourceReference?.senseId === "en-zgjidh-sq-verb-opvOmxaF"))).toBe(true);

  const vm = adaptAnalysisToTelemetryVM(payload);
  const reading = vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery;
  expect(reading?.result.integratedFunctionalReasoning?.partialInvestigations).toEqual(rows);
  expect(adaptAnalysisToTelemetryVM(payload).motivationDiscoveryV0_2?.value?.albanianLexicalReading
    ?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning).toEqual(reading?.result.integratedFunctionalReasoning);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain("The resulting condition is that the entity cannot undergo the action.");
  expect(html).toContain("The affix “-shëm” supports possibility");
  expect(html).toContain("Unresolved spans: “SHM” [8, 11)");

  const altered = JSON.parse(JSON.stringify(integrated));
  const alteredSolving = altered.partialInvestigations.find((row: { interaction: string }) => row.interaction === solving?.interaction);
  alteredSolving.relatedPossibilityEvidence.affix.senseId = "invented-sense";
  recursive.result.integratedFunctionalReasoning = altered;
  const checked = () => adaptAnalysisToTelemetryVM(payload).motivationDiscoveryV0_2?.value
    ?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning;
  expect(checked()?.partialInvestigations).toEqual(rows?.filter((row) => row !== solving));

  delete altered.partialInvestigations;
  altered.status = "NULL";
  const legacy = checked();
  expect(legacy?.status).toBe("NULL");
  expect(legacy?.partialInvestigations).toBeUndefined();
}, 40_000);

pinnedTest.each([
  ["PABESUESHËM", "BESUE", 7, "pabesueshëm", "en-pabesueshëm-sq-adj-bTlu0HnC", "besoj", "en-besoj-sq-verb-HnCONkz-", "to believe"],
  ["PAHARRUESHËM", "HARRUE", 8, "harrueshëm", "en-harrueshëm-sq-adj-PugFx2JG", "harroj", "en-harroj-sq-verb-~ymuMxGs", "to forget"],
])("investigates a source-linked action without binding the written carrier in %s", async (
  word, carrier, end, owner, ownerSense, verb, verbSense, gloss,
) => {
  const payload = await analyzeNative(word);
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const integrated = recursive.result.integratedFunctionalReasoning;
  const rows = integrated.partialInvestigations;
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    operation: "ABSENCE_OF_POSSIBLE_ACTION",
    wholeWordStatus: "UNRESOLVED",
    changedState: null,
    interaction: expect.stringContaining(`The related action “${gloss}”`),
    components: [
      { span: { surface: "PA", start: 0, end: 2 }, binding: "EXACT_WRITTEN_FORM" },
      { span: { surface: "SHËM", start: end }, binding: "EXACT_WRITTEN_FORM" },
    ],
    unresolvedComponents: [{ span: { surface: carrier, start: 2, end }, meaning: null }],
    relatedActionEvidence: {
      binding: "NEARBY_LEXICAL_PROBE",
      owner: { form: owner, senseId: ownerSense },
      assertion: { form: verb, sourceRelationAssertion: { sourceSenseId: ownerSense, sourceSenseIdentityStatus: "VERIFIED" } },
      verb: { form: verb, senseId: verbSense, gloss },
    },
  });
  if (word === "PABESUESHËM") {
    expect(recursive.input.sourceSenses).toEqual(expect.arrayContaining([
      expect.objectContaining({ form: "besueshëm", gloss: "trustworthy, reliable" }),
      expect.objectContaining({ form: "pabesueshëm", gloss: "unbelievable, implausible" }),
    ]));
  }
  expect(rows[0].interaction).toContain("Absolute inability remains unresolved.");
  const replay = () => adaptAnalysisToTelemetryVM(payload).motivationDiscoveryV0_2?.value
    ?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning;
  expect(replay()?.partialInvestigations).toEqual(rows);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain(`Nearby action: “${verb}”`);
  expect(html).toContain(ownerSense);
  expect(html).toContain(`Unresolved spans: “${carrier}” [2, ${end})`);

  const altered = JSON.parse(JSON.stringify(integrated));
  altered.partialInvestigations[0].relatedActionEvidence.verb.senseId = "invented-sense";
  recursive.result.integratedFunctionalReasoning = altered;
  expect(replay()).toMatchObject({ status: "NULL" });
  expect(replay()?.partialInvestigations).toBeUndefined();

  altered.partialInvestigations = JSON.parse(JSON.stringify(rows));
  const row = altered.partialInvestigations[0];
  row.components.splice(1, 0, {
    ...row.components[0], role: "action", sourceReference: row.relatedActionEvidence.verb,
    span: { surface: carrier, start: 2, end, reductionIds: [] },
  });
  expect(replay()?.partialInvestigations).toBeUndefined();
}, 40_000);

pinnedTest("leaves PASHPJEGUESHËM unresolved without a verified outgoing sense relation", async () => {
  const payload = await analyzeNative("PASHPJEGUESHËM");
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive.result.integratedFunctionalReasoning).toMatchObject({ status: "NULL" });
  expect(recursive.result.integratedFunctionalReasoning.partialInvestigations).toBeUndefined();
}, 40_000);

const comparativePinnedTest = pinnedSource && process.env.OPEN_INSTRUMENT_OEWN_2025_ARCHIVE_PATH ? test : test.skip;

comparativePinnedTest.each([
  ["LINDJE", "en-lind-sq-verb-EV6qaD57", "en-lindje-sq-noun-96GGEfQu", "birth%1:11:00::", "07334902-n", "the event of being born"],
  ["HUMBJE", "en-humb-sq-verb-qI9qPkT7", "en-humbje-sq-noun-LqccGBMa", "loss%1:04:00::", "00068346-n", "the act of losing someone or something"],
])("renders the sense-bound comparative event in %s", async (word, base, noun, senseId, synset, definition) => {
  const payload = await analyzeNative(word);
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  type Step = NonNullable<ReturnType<typeof buildRecursiveFunctionalEmbryoDiscoveryV0_1>>["alternatives"][number]["steps"][number];
  const steps: Step[] = recursive.result.alternatives.flatMap(({ steps }: { steps: Step[] }) => steps);
  const witnessSteps = steps.filter((step) => step.sourceReferences.some(({ family }) => family === "OEWN"));
  expect(witnessSteps).toEqual([expect.objectContaining({
    baseSense: expect.objectContaining({ senseId: base }),
    expandedSense: expect.objectContaining({ senseId: noun }),
    sourceReferences: expect.arrayContaining([expect.objectContaining({
      family: "OEWN", senseId, recordId: synset, locator: `oewn:2025:${synset}#${senseId}`, gloss: definition,
    })]),
    addedComponents: [expect.objectContaining({
      span: expect.objectContaining({ surface: "JE", start: 4, end: 6 }),
      independentMeaning: null, sourceMeanings: [],
    })],
  })]);
  if (word === "LINDJE") {
    expect(steps.some((step) => step.baseSense.senseId === "en-lind-sq-verb-FyxeS7KM" &&
      step.senseRelationshipStatus === "SUPPORTED_EXPLORATORY")).toBe(true);
    expect(recursive.input.sourceSenses).toEqual(expect.arrayContaining([expect.objectContaining({
      senseId: "en-lindje-sq-noun-a9smKwIB", gloss: "east",
    })]));
  } else {
    expect(steps.some((step) => step.baseSense.senseId === "en-humb-sq-verb-fXKU~DAZ" &&
      step.senseRelationshipStatus === "UNRESOLVED")).toBe(true);
  }

  const vm = adaptAnalysisToTelemetryVM(payload);
  const adapted = vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery;
  expect(adapted?.result.alternatives).toEqual(recursive.result.alternatives);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain(definition);
  expect(html).toContain("Comparative definition");
  expect(html).toContain("Independent meaning unresolved.");
  expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(recursive.input)?.alternatives).toEqual(adapted?.result.alternatives);

  const altered = JSON.parse(JSON.stringify(payload));
  const tampered = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const changed = tampered.result.alternatives.flatMap(({ steps }: { steps: Step[] }) => steps)
    .find((step: Step) => step.sourceReferences.some((ref) => ref.senseId === senseId));
  changed.sourceReferences.find((ref: { senseId: string }) => ref.senseId === senseId).locator = "invented";
  const checked = adaptAnalysisToTelemetryVM(altered).motivationDiscoveryV0_2?.value?.albanianLexicalReading;
  expect(checked?.recursiveFunctionalEmbryoDiscovery?.result.alternatives).toBeUndefined();
}, 40_000);

comparativePinnedTest.each(["HAPJE", "ZGJIDHJE"])("does not promote an aperture or a resulting answer into an event in %s", async (word) => {
  const payload = await analyzeNative(word);
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const steps = recursive.result.alternatives.flatMap(({ steps }: { steps: unknown[] }) => steps);
  expect(steps.some(({ sourceReferences }: { sourceReferences: { family: string }[] }) =>
    sourceReferences.some(({ family }) => family === "OEWN"))).toBe(false);
  expect(steps).toEqual(expect.arrayContaining([expect.objectContaining({
    transformation: "an action is expressed as an event, process, or result",
    expandedSense: expect.objectContaining({ gloss: word === "HAPJE" ? "opening" : "solution" }),
  })]));
  if (word === "HAPJE") {
    const competing = steps.filter(({ expandedSense, baseSense }: { expandedSense: { gloss: string }; baseSense: { gloss: string } }) =>
      expandedSense.gloss === "vent" || baseSense.gloss.includes("sun"));
    expect(competing.length).toBeGreaterThan(0);
    expect(competing.every(({ senseRelationshipStatus }: { senseRelationshipStatus: string }) =>
      senseRelationshipStatus === "UNRESOLVED")).toBe(true);
  }
}, 40_000);

comparativePinnedTest.each([
  ["LIDHJE", "en-lidh-sq-verb-brKn01~j", "en-lidhje-sq-noun-s42dFow6", "connection%1:26:00::", "14442568-n",
    "an action may leave an entity or relationship in the compared condition", "the state of being connected", 4],
  ["ZGJEDHJE", "en-zgjedh-sq-verb-icCivRd5", "en-zgjedhje-sq-noun-1Z2-ma9O", "choice%1:09:00::", "05798247-n",
    "the noun may name the entity affected by the action", "the person or thing chosen or selected", 6],
])("renders the exact passive result comparison for %s", async (word, verb, noun, witnessId, recordId, transformation, definition, start) => {
  const payload = await analyzeNative(word);
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  type Step = NonNullable<ReturnType<typeof buildRecursiveFunctionalEmbryoDiscoveryV0_1>>["alternatives"][number]["steps"][number];
  const allSteps: Step[] = reading.result.alternatives.flatMap(({ steps }: { steps: Step[] }) => steps);
  const resultSteps = allSteps.filter(({ transformation: name }) => name === transformation);
  expect(resultSteps).toEqual([expect.objectContaining({
    baseSense: expect.objectContaining({ senseId: verb }),
    expandedSense: expect.objectContaining({ senseId: noun }),
    sourceReferences: expect.arrayContaining([expect.objectContaining({
      family: "OEWN", senseId: witnessId, recordId, locator: `oewn:2025:${recordId}#${witnessId}`, gloss: definition,
    })]),
    addedComponents: [expect.objectContaining({
      span: expect.objectContaining({ surface: "JE", start, end: start + 2 }),
      independentMeaning: null, sourceMeanings: [],
    })],
  })]);
  const step = resultSteps[0]!;
  expect(allSteps.some(({ expandedSense, senseRelationshipStatus }) =>
    expandedSense.gloss === (word === "LIDHJE" ? "league" : "election") && senseRelationshipStatus === "UNRESOLVED")).toBe(true);
  if (word === "LIDHJE") {
    expect(step.comparativeGrammarEvidence).toBeUndefined();
    expect(allSteps.some(({ baseSense, senseRelationshipStatus }) =>
      baseSense.gloss === "to relate" && senseRelationshipStatus === "UNRESOLVED")).toBe(true);
  } else {
    expect(step.comparativeGrammarEvidence).toEqual({
      family: "OEWN", lemma: "choose", form: "chosen", formOrdinal: 1,
      locator: "oewn:2025:entries-c.json#/choose/v/form/1",
    });
    expect(reading.input.passiveResultMorphology).toEqual(step.comparativeGrammarEvidence);
  }

  const vm = adaptAnalysisToTelemetryVM(payload);
  expect(vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery
    ?.result.alternatives).toEqual(reading.result.alternatives);
  expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(reading.input)?.alternatives).toEqual(reading.result.alternatives);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain("Comparative definition");
  expect(html).toContain(definition);
  expect(html).toContain("Independent meaning unresolved.");
  if (word === "ZGJEDHJE") expect(html).toContain("entries-c.json#/choose/v/form/1");

  const altered = JSON.parse(JSON.stringify(payload));
  const rebound = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const alteredStep = rebound.result.alternatives.flatMap(({ steps }: { steps: Step[] }) => steps)
    .find((entry: Step) => entry.transformation === transformation);
  if (word === "ZGJEDHJE") alteredStep.comparativeGrammarEvidence.form = "chose";
  else alteredStep.sourceReferences.find((entry: { senseId: string }) => entry.senseId === witnessId).locator = "invented";
  expect(adaptAnalysisToTelemetryVM(altered).motivationDiscoveryV0_2?.value?.albanianLexicalReading
    ?.recursiveFunctionalEmbryoDiscovery?.result.alternatives).toBeUndefined();
}, 40_000);

pinnedTest("renders separate linked conversation hypotheses and retains the written gap in BASHKËBISEDIM", async () => {
  const payload = await analyzeNative("BASHKËBISEDIM");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const partials = reading.result.integratedFunctionalReasoning.partialInvestigations;
  const rows = partials.filter(({ operation }: { operation: string }) => operation === "JOINT_PARTICIPATION");
  expect(rows).toHaveLength(2);
  expect(rows).toEqual(expect.arrayContaining([
    expect.objectContaining({
      interaction: "Participants may converse together and coordinate their contributions to the activity.",
    }),
    expect.objectContaining({
      interaction: "Participants may converse at the same time. Their activities can remain independent.",
    }),
  ]));
  for (const row of rows) {
    expect(row).toMatchObject({
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      wholeWordStatus: "UNRESOLVED",
      changedState: null,
      components: [
        { span: { surface: "BASHKË", start: 0, end: 6 }, binding: "EXACT_WRITTEN_FORM" },
        { span: { surface: "BISED", start: 6, end: 11 }, sourceForm: "bisedë", binding: "NEARBY_LEXICAL_PROBE" },
      ],
      unresolvedComponents: [{ span: { surface: "IM", start: 11, end: 13 }, meaning: null }],
      linkedActivityEvidence: {
        noun: { form: "bisedë", senseId: "en-bisedë-sq-noun-izTbwsBe" },
        assertion: {
          form: "bisedoj", relation: "SOURCE_DERIVED_FORM",
          sourceRelationAssertion: { assertionScope: "SOURCE_RECORD", sourceSenseId: null },
        },
        verb: { form: "bisedoj", senseId: "en-bisedoj-sq-verb-UQfd2DO0", gloss: "to talk, to converse" },
      },
    });
  }
  const vm = adaptAnalysisToTelemetryVM(payload);
  expect(vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery
    ?.result.integratedFunctionalReasoning?.partialInvestigations).toEqual(partials);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain("record-level (sense alignment unresolved)");
  expect(html).toContain("en-bisedoj-sq-verb-UQfd2DO0");
  expect(html).toContain("Unresolved spans: “IM” [11, 13)");
  reading.relationalPointerEvidence = { actions: "malformed" };
  expect(integratedReplay(payload)?.partialInvestigations).toEqual(partials);
}, 40_000);

comparativePinnedTest("binds reciprocal speech exchange from linked component senses and replays the Instrument reading", async () => {
  const payload = await analyzeNative("BASHKËBISEDIM");
  expect(payload.automaticFunctionalProposalV0_1.status).toBe("skipped_disabled");
  const recursive = (value: typeof payload) =>
    value.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const reading = recursive(payload);
  const partials = reading.result.integratedFunctionalReasoning.partialInvestigations;
  const reciprocal = (rows: { operation: string }[]) => rows.filter(({ operation }) => operation === "RECIPROCAL_EXCHANGE");
  expect(reciprocal(partials)).toEqual([expect.objectContaining({
    reciprocalExchange: {
      comparedAction: expect.objectContaining({ senseId: "converse%2:32:00::", locator: "oewn:2025:00966726-v#converse%2:32:00::" }),
      exchange: expect.objectContaining({ senseId: "conversation%1:10:00::", locator: "oewn:2025:07148409-n#conversation%1:10:00::" }),
      medium: "speech", content: "views or ideas or information",
      possibleDirections: [{ from: "A", to: "B" }, { from: "B", to: "A" }],
      participantIdentities: null, order: null, senseAlignment: null,
    },
    linkedActivityEvidence: expect.objectContaining({
      verb: expect.objectContaining({ senseId: "en-bisedoj-sq-verb-UQfd2DO0" }),
    }),
    components: [
      expect.objectContaining({ span: { surface: "BASHKË", start: 0, end: 6, reductionIds: [] },
        binding: "EXACT_WRITTEN_FORM", sourceReference: expect.objectContaining({ senseId: "en-bashkë-sq-adv-DCRzTXv1" }) }),
      expect.objectContaining({ span: { surface: "BISED", start: 6, end: 11, reductionIds: [] },
        binding: "NEARBY_LEXICAL_PROBE", sourceForm: "bisedë" }),
    ],
    unresolvedComponents: [{ span: { surface: "IM", start: 11, end: 13, reductionIds: [] }, meaning: null }],
    writtenVoices: [{ voice: "A", position: 1 }, { voice: "Ë", position: 5 },
      { voice: "I", position: 7 }, { voice: "E", position: 9 }, { voice: "I", position: 11 }],
    changedState: null, claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS", wholeWordStatus: "UNRESOLVED",
  })]);
  expect(reading.result.wholeWordSenses.map(({ gloss }: { gloss: string }) => gloss)).toEqual(expect.arrayContaining([
    "gerund of bashkëbisedoj", "colloquy; conference", "final oral examination",
  ]));
  expect(integratedReplay(payload)).toMatchObject({
    userDecisionPosture: "user_decides", automaticInterpretationSelection: "DISABLED",
    interpretationDecisionPolicy: { multipleInterpretationsMayCoexist: true, interpretationDecisionAuthority: "USER_DECIDES" },
    partialInvestigations: partials,
  });
  expect(integratedReplay(await analyzeNative("BASHKËBISEDIM"))?.partialInvestigations).toEqual(partials);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain("participants can exchange views or ideas or information through speech");
  expect(html).toContain("Who contributes or responds, and in what order, remains unresolved");
  expect(html).toContain("oewn:2025:07148409-n#conversation%1:10:00::");
  expect(html).toContain("Unresolved spans: “IM” [11, 13)");

  const legacy = partials.filter(({ operation }: { operation: string }) => operation === "JOINT_PARTICIPATION");
  const rejectionControls = [
    (row: typeof reading) => { delete row.input.reciprocalActivityEvidence; },
    (row: typeof reading) => { row.input.reciprocalActivityEvidence.action.senseId += "-another-sense"; },
    (row: typeof reading) => { row.input.reciprocalActivityEvidence.comparedAction.gloss = "carry on a monologue"; },
    (row: typeof reading) => { row.input.reciprocalActivityEvidence.exchange.gloss = "an informal speech"; },
    (row: typeof reading) => {
      row.result.integratedFunctionalReasoning.partialInvestigations
        .find(({ operation }: { operation: string }) => operation === "RECIPROCAL_EXCHANGE").reciprocalExchange.exchange.locator = "altered";
    },
  ];
  for (const mutate of rejectionControls) {
    const altered = JSON.parse(JSON.stringify(payload));
    mutate(recursive(altered));
    expect(integratedReplay(altered)?.partialInvestigations).toEqual(legacy);
  }

  const temporalOnly = JSON.parse(JSON.stringify(payload));
  const temporalReading = recursive(temporalOnly);
  for (const record of temporalReading.partialComponentRecords) {
    if (record.form === "bashkë") for (const sense of record.senses) {
      // Preserve the ordinal of the simultaneous sense.
      if (sense.glosses.includes("together")) sense.glosses = ["at a shared place"];
    }
  }
  expect(integratedReplay(temporalOnly)?.partialInvestigations).toEqual([
    expect.objectContaining({ interaction: "Participants may converse at the same time. Their activities can remain independent." }),
  ]);
}, 40_000);

comparativePinnedTest("reuses structured action knowledge across independent word families and accepts a data-only operation", async () => {
  const examples = [
    ["VJEDHJE", "VJEDH", "JE", "taking-control-without-consent", "en-vjedh-sq-verb-6exYWwd2", "steal%2:40:00::", "under the taker’s control"],
    ["GRABITËS", "GRABIT", "ËS", "taking-control-without-consent", "en-grabit-sq-verb-HRai20vm", "steal%2:40:00::", "under the taker’s control"],
    ["HUMBJE", "HUMB", "JE", "losing-access-by-misplacement", "en-humb-sq-verb-qI9qPkT7", "misplace%2:35:01::", "out of the person’s practical reach"],
  ] as const;
  for (const [word, base, gap, record, senseId, witnessId, result] of examples) {
    const payload = await analyzeNative(word);
    const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
    const integrated = integratedReplay(payload);
    const partials = integrated?.partialInvestigations ?? [];
    expect(payload.automaticFunctionalProposalV0_1.status).toBe("skipped_disabled");
    expect(partials).toEqual(recursive.result.integratedFunctionalReasoning.partialInvestigations);
    expect(integrated?.interpretationDecisionPolicy).toMatchObject({
      multipleInterpretationsMayCoexist: true, interpretationDecisionAuthority: "USER_DECIDES",
    });
    const rows = partials.filter(({ operation }) => operation === "STRUCTURED_ACTION_KNOWLEDGE");
    expect(rows).toEqual([expect.objectContaining({
      knowledgeRecordId: record, relationshipIds: ["change-access"], wholeWordStatus: "UNRESOLVED",
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS", changedState: expect.stringContaining(result),
      components: [expect.objectContaining({
        span: expect.objectContaining({ surface: base, start: 0, end: base.length }),
        sourceReference: expect.objectContaining({ senseId }), binding: "EXACT_WRITTEN_FORM",
      })],
      unresolvedComponents: [expect.objectContaining({
        span: expect.objectContaining({ surface: gap, start: base.length, end: word.length }), meaning: null,
      })],
      actionKnowledgeWitness: expect.objectContaining({ senseId: witnessId }),
    })]);
    const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
    expect(html).toContain(result);
    expect(html).toContain(witnessId);
    if (word !== "HUMBJE") continue;
    const legacy = partials.filter(({ operation }) => operation !== "STRUCTURED_ACTION_KNOWLEDGE");
    const reject = [
      (value: typeof recursive) => { value.input.retainedActionKnowledge = undefined; },
      (value: typeof recursive) => { value.input.retainedActionKnowledge[0].record.assumption = "the catalog changed"; },
      (value: typeof recursive) => { value.input.retainedActionKnowledge[0].witness.gloss = "make a commercial loss"; },
      (value: typeof recursive) => {
        value.result.integratedFunctionalReasoning.partialInvestigations[0].actionKnowledgeWitness.locator = "altered";
      },
    ];
    for (const mutate of reject) {
      const altered = JSON.parse(JSON.stringify(payload));
      mutate(altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery);
      expect(integratedReplay(altered)?.partialInvestigations ?? []).toEqual(legacy);
    }
    expect(integratedReplay(await analyzeNative(word))?.partialInvestigations).toEqual(partials);
  }
}, 40_000);

pinnedTest("binds independent written roles before comparing the whole word and replays the scoped evidence", async () => {
  const payload = await analyzeNative("UDHËKRYQ");
  expect(payload.automaticFunctionalProposalV0_1.status).toBe("skipped_disabled");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const bindings = (result: ReturnType<typeof integratedReplay>) =>
    result?.partialInvestigations?.filter(({ operation }) => operation === "STRUCTURED_WRITTEN_ROLE_BINDING") ?? [];
  const before = integratedReplay(payload);
  const [crossing] = bindings(before);
  expect(bindings(before)).toHaveLength(1);
  expect(crossing).toMatchObject({
    knowledgeRecordId: "path-crossing-configuration", wholeWordStatus: "UNRESOLVED",
    claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS", changedState: expect.stringContaining("junction"),
    components: [
      { span: { surface: "UDHË", start: 0, end: 4 }, binding: "EXACT_WRITTEN_FORM",
        sourceReference: { senseId: "en-udhë-sq-noun-uw2xdFi4" } },
      { span: { surface: "KRYQ", start: 4, end: 8 }, binding: "EXACT_WRITTEN_FORM",
        sourceReference: { senseId: "en-kryq-sq-noun-s5hpUrFF" } },
    ],
    roleBindingStatus: "COMPATIBLE",
    roleBindingComparisons: [expect.objectContaining({
      target: expect.objectContaining({ gloss: "intersection" }), alignment: "UNRESOLVED",
    })],
  });
  expect(integratedReplay(await analyzeNative("UDHËKRYQ"))).toEqual(before);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain("meet another path at a crossing");
  expect(html).toContain("Whole-word comparison after role binding");

  const noTarget = { ...reading.input, sourceSenses: reading.input.sourceSenses.filter(
    ({ form }: { form: string }) => form !== "udhëkryq",
  ) };
  expect(bindings(buildIntegratedFunctionalReasoningV0_1(noTarget, reading.result, {})))
    .toEqual([{ ...crossing, roleBindingComparisons: [] }]);

  const incompatible = { ...reading.input, sourceSenses: reading.input.sourceSenses.map(
    (sense: { form: string; gloss: string }) => sense.form === "kryq" ? { ...sense, gloss: "religious emblem" } : sense,
  ) };
  expect(bindings(buildIntegratedFunctionalReasoningV0_1(incompatible, reading.result, {}))).toEqual([]);
  const altered = JSON.parse(JSON.stringify(payload));
  const optional = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  optional.input.retainedWrittenRoleKnowledge[0].assumption = "an altered condition";
  expect(bindings(integratedReplay(altered))).toEqual([]);
  const alteredResult = JSON.parse(JSON.stringify(payload));
  const row = alteredResult.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
    .result.integratedFunctionalReasoning.partialInvestigations.find(({ operation }: { operation: string }) =>
      operation === "STRUCTURED_WRITTEN_ROLE_BINDING");
  row.components[1].sourceReference.senseId = "altered";
  expect(bindings(integratedReplay(alteredResult))).toEqual([]);
}, 40_000);

pinnedTest("retains the independently discovered component and local gap in a data-only role operation", async () => {
  const payload = await analyzeNative("DITËLINDJE");
  const rows = integratedReplay(payload)?.partialInvestigations ?? [];
  expect(rows).toEqual(expect.arrayContaining([expect.objectContaining({
    operation: "STRUCTURED_WRITTEN_ROLE_BINDING", knowledgeRecordId: "date-anchored-by-event",
    components: [
      expect.objectContaining({ span: expect.objectContaining({ surface: "DITË" }) }),
      expect.objectContaining({ span: expect.objectContaining({ surface: "LINDJE" }) }),
    ],
    wholeWordStatus: "UNRESOLVED",
  })]));
}, 40_000);

comparativePinnedTest("keeps incidental overlap outside structured action knowledge", async () => {
  const payload = await analyzeNative("THELLOJ");
  const rows = integratedReplay(payload)?.partialInvestigations ?? [];
  expect(rows.some(({ operation }) => operation === "STRUCTURED_ACTION_KNOWLEDGE")).toBe(false);
}, 40_000);

comparativePinnedTest("supports joint work through the source-owned expansion and leaves IM unresolved", async () => {
  const payload = await analyzeNative("BASHKËPUNIM");
  const replay = integratedReplay(payload);
  const rows = replay?.partialInvestigations ?? [];
  expect(rows.map(({ operation }) => operation)).toEqual(["JOINT_PARTICIPATION", "JOINT_PARTICIPATION"]);
  expect(rows).toEqual(expect.arrayContaining([expect.objectContaining({
    interaction: expect.stringContaining("Participants may work together as part of the same activity"),
    changedState: null,
    linkedActivityEvidence: expect.objectContaining({
      noun: expect.objectContaining({ form: "punë", senseId: "en-punë-sq-noun-A9IRBUBQ" }),
      verb: expect.objectContaining({ form: "punoj" }),
      expansion: expect.objectContaining({ form: "punim" }),
    }),
    unresolvedComponents: [expect.objectContaining({ span: expect.objectContaining({ surface: "IM" }), meaning: null })],
  })]));
  const altered = JSON.parse(JSON.stringify(payload));
  const linked = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery.linkedActivityEvidence;
  linked.expansion.sourceRelationAssertion.sourceSenseId = "unrelated-sense";
  expect(integratedReplay(altered)?.partialInvestigations?.some(({ interaction }) =>
    interaction.includes("work together as part of the same activity"))).toBeFalsy();
}, 40_000);

pinnedTest("investigates attachment from a form pointer while keeping the joint-activity lane separate", async () => {
  const payload = await analyzeNative("BASHKËNGJIS");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(reading.partialComponentRecords).toEqual(expect.arrayContaining([expect.objectContaining({
    form: "ngjis", senses: [{ senseId: "en-ngjis-sq-verb-MNmruvW8", glosses: ["alternative form of ngjit"] }],
  })]));
  expect(reading.linkedActivityEvidence).toBeUndefined();
  const rows = reading.result.integratedFunctionalReasoning.partialInvestigations;
  expect(rows).toEqual([expect.objectContaining({
    operation: "SOURCE_LINKED_RELATIONAL_ACTION",
    interaction: "The action “to stick, glue, adhere” may bring affected entities together in an attachment relationship.",
    changedState: "The affected entities may be attached to one another.",
    wholeWordStatus: "UNRESOLVED",
    claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    components: [expect.objectContaining({
      binding: "EXACT_WRITTEN_FORM", sourceForm: "bashkë",
      sourceReference: expect.objectContaining({ senseId: "en-bashkë-sq-adv-DCRzTXv1" }),
    })],
    unresolvedComponents: [{ span: { surface: "NGJIS", start: 6, end: 11, reductionIds: [] }, meaning: null }],
    relationalPointerEvidence: expect.objectContaining({
      owner: expect.objectContaining({ senseId: "en-ngjis-sq-verb-MNmruvW8" }),
      action: expect.objectContaining({ form: "ngjit", senseId: "en-ngjit-sq-verb-~XJQOpnT" }),
      target: expect.objectContaining({ senseId: "en-bashkëngjis-sq-verb-t3EN0ky9" }),
      comparison: expect.objectContaining({ senseId: "attach%2:35:01::" }),
    }),
  })]);
  expect(reading.input.sourceSenses).toEqual(expect.arrayContaining([
    expect.objectContaining({ form: "ngjis", senseId: "00155143-v" }),
    expect.objectContaining({ form: "bashkëngjis", senseId: "en-bashkëngjis-sq-verb-4zH1r-tT" }),
  ]));
  const vm = adaptAnalysisToTelemetryVM(payload);
  expect(vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery
    ?.result.integratedFunctionalReasoning?.partialInvestigations).toEqual(rows);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain("The affected entities may be attached to one another.");
  expect(html).toContain("en-ngjit-sq-verb-~XJQOpnT");
}, 40_000);

const integratedReplay = (payload: Awaited<ReturnType<typeof analyzeNative>>) =>
  adaptAnalysisToTelemetryVM(payload).motivationDiscoveryV0_2?.value?.albanianLexicalReading
    ?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning;

pinnedTest("HUNDË compares a possible shape without resolving the expansion or transferring tapering", async () => {
  const payload = await analyzeNative("HUNDË");
  const reads = await englishReads();
  expect(reads.mock.calls.filter(([word]) => word === "foot rests" || word === "foot rest"))
    .toEqual([["foot rests"], ["foot rest"]]);
  expect(english.createEnglishKaikkiServerOnlyExactIndexProviderV0_1).toHaveBeenCalledTimes(1);
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading;
  const recursive = reading.recursiveFunctionalEmbryoDiscovery;
  const integrated = recursive.result.integratedFunctionalReasoning;
  expect(payload.automaticFunctionalProposalV0_1.status).toBe("skipped_disabled");
  expect(recursive.result.alternatives).toHaveLength(12);
  expect(integrated).toMatchObject({ status: "SUPPORTED", connections: [], smallerUnitInvestigations: [] });
  expect(integrated.partialInvestigations).toHaveLength(1);
  const row = integrated.partialInvestigations[0];
  const definition = "one of two stout poles with foot rests in the middle; used for walking high above the ground";
  const comparison = {
    family: "OEWN", form: "stilt", partOfSpeech: "noun", recordId: "04327075-n",
    locator: "oewn:2025:04327075-n#stilt%1:06:00::", senseId: "stilt%1:06:00::",
    senseOrdinal: 1, glossOrdinal: 0, gloss: definition,
  };
  const base = {
    senseId: "en-hu-sq-noun-FYwW4URC", senseOrdinal: 2, glossOrdinal: 0, gloss: "pole, stilt",
    recordId: "kaikki-albanian-jsonl:word=hu:ordinal=0", locator: "jsonl://word/hu/match/0",
  };
  const target = {
    senseId: "en-hundë-sq-noun-UxMEKJY3", senseOrdinal: 1, glossOrdinal: 0,
    gloss: "tapered protrusion; ship's prow, promontory",
    recordId: "kaikki-albanian-jsonl:word=hund%C3%AB:ordinal=0", locator: "jsonl://word/hund%C3%AB/match/0",
  };
  const evidence = recursive.input.propertyComparisons;
  expect(evidence).toHaveLength(1);
  expect(evidence[0]).toMatchObject({
    base, span: { surface: "HU", start: 0, end: 2 },
    archiveSha256: "7d749f6e2c39e6970e4997839dcf6e42fd281f3c2fae0171d2192bae8cfa4b51",
    lookups: [{ lemma: "pole", capped: true }, { lemma: "stilt", capped: false }],
  });
  const [pole, stilt] = evidence[0].lookups;
  expect(pole.senses).toHaveLength(8);
  expect(stilt.senses).toHaveLength(4);
  expect(stilt.senses[1]).toEqual(comparison);
  expect(stilt.senses[0].senseId).toBe("stilt%1:06:01::");
  const features = evidence[0].referenceFeatures;
  expect(features).toHaveLength(1);
  const feature = features[0];
  expect(feature).toMatchObject({
    comparison, phrase: { text: "foot rests", start: 28, end: 38 },
    surface: [{
      word: "foot rests", recordOrdinal: 673649,
      recordSha256: "b6850930fd9aa9ef5e0f2248be7ed9a6a64c29a78f7a8e8424f2cd60ab1f9b86",
      senses: [{ sourceSenseId: "en-foot_rests-en-noun-25WN81sU", glosses: ["plural of foot rest"], tags: ["form-of", "plural"] }],
    }],
    lemma: [{
      word: "foot rest", recordOrdinal: 474787,
      recordSha256: "f2066cce49e83d73539c6c59914be965b1a43cfe4c0d211fd696e4eae6fbeb29",
      senses: [
        { sourceSenseId: "en-foot_rest-en-noun-O8aPA1lQ",
          glosses: ["A horizontal bar fixed on the bottom of a chair to provide support for the feet."] },
        { sourceSenseId: "en-foot_rest-en-noun-2D1emENv", glosses: ["A support on which to rest the feet."] },
      ],
    }],
  });
  expect(row.sharedProperty.grounding.feature).toEqual({
    ...feature, support: {
      sense: feature.lemma[0].senses[1], locator: feature.lemma[0].entryLocator,
      role: { action: "rest the feet", use: "walking high above the ground" },
    },
  });
  expect(row).toMatchObject({
    operation: "SHARED_FUNCTIONAL_PROPERTY", claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    changedState: null, wholeWordStatus: "UNRESOLVED",
    components: [{ sourceReference: base, span: { surface: "HU", start: 0, end: 2 } }],
    unresolvedComponents: [{ span: { surface: "NDË", start: 2, end: 5 }, meaning: null }],
    sharedProperty: {
      target, targetSpan: { surface: "HUNDË", start: 0, end: 5 }, propertyClause: "tapered protrusion",
      annotation: { text: "(“take, pole”) (modern hu)", reference: target.locator + "#etymology_text" },
      comparison: { expansion: "Norwegian skut (“projection, overhang”)", reference: target.locator + "#etymology_templates[3]" },
      grounding: {
        comparison, archiveSha256: evidence[0].archiveSha256, lookupCapped: false,
        object: { text: "stout poles", start: 11, end: 22 },
        referencePoint: { text: "foot rests", start: 28, end: 38 },
        location: { text: "in the middle", start: 39, end: 52 },
        inference: "EXTENSION_BEYOND_INTERMEDIATE_POINT",
      },
    },
  });
  expect(row.components[0].contributionHypothesis).not.toMatch(/taper|skut/u);
  expect(recursive.result.alternatives).toContainEqual(expect.objectContaining({
    status: "PARTIAL_CHAIN", steps: [expect.objectContaining({
      baseSense: expect.objectContaining(base), expandedSense: expect.objectContaining(target),
      senseRelationshipStatus: "UNRESOLVED", addedComponents: [expect.objectContaining({
        sourceMeanings: [expect.objectContaining({ senseId: "en-ndë-sq-prep-WClnU00P", gloss: "in" })],
        contributionHypothesis: null, independentMeaning: null,
      })],
    })],
  }));
  expect(integratedReplay(payload)).toEqual(integrated);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain(definition);
  expect(html).toContain(comparison.locator);
  expect(html).toContain(feature.lemma[0].entryLocator);
  expect(html).toContain("A support on which to rest the feet.");
  expect(html).toContain("Could extension beyond the foot rests help explain");
  expect(html).toContain("On this reading, the pole extends beyond the foot rests.");
  expect(html).toContain("“tapered” is reported only for HUNDË");
  expect(html).toContain("Unresolved spans: “NDË” [2, 5)");
  expect(html).toContain(base.senseId);
  expect(html).toContain(target.senseId);

  const altered = (change: (value: typeof reading, partial: typeof row) => void) => {
    const copy = JSON.parse(JSON.stringify(payload));
    const value = copy.motivationDiscoveryV0_2.albanianLexicalReading;
    change(value, value.recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning.partialInvestigations[0]);
    const replay = adaptAnalysisToTelemetryVM(copy).motivationDiscoveryV0_2?.value?.albanianLexicalReading
      ?.recursiveFunctionalEmbryoDiscovery?.result;
    expect(replay?.alternatives).toEqual(recursive.result.alternatives);
    expect(replay?.integratedFunctionalReasoning).toMatchObject({ status: "NULL", connections: [], smallerUnitInvestigations: [] });
    expect(replay?.integratedFunctionalReasoning?.partialInvestigations).toBeUndefined();
  };
  for (const ordinal of [0, 2]) altered((value, partial) => {
    partial.sharedProperty.target = value.recursiveFunctionalEmbryoDiscovery.input.sourceSenses[ordinal];
  });
  for (const ordinal of [4, 5, 7]) altered((value, partial) => {
    partial.components[0].sourceReference = value.recursiveFunctionalEmbryoDiscovery.input.sourceSenses[ordinal];
  });
  altered((_, partial) => { partial.components[0].span.end = 3; });
  altered((_, partial) => { partial.sharedProperty.propertyClause = "protrusion"; });
  for (const change of [
    (item: typeof feature) => { item.lemma[0].senses.pop(); },
    (item: typeof feature) => { item.surface = []; },
    (item: typeof feature) => { delete item.lemma; },
    (item: typeof feature) => { item.surface[0].senses[0].tags = ["plural"]; },
    (item: typeof feature) => { item.surface[0].senses[0].glosses = ["plural of rest"]; },
    (item: typeof feature) => { item.lemma[0].word = "rest"; },
    (item: typeof feature) => { item.lemma[0].senses[1].senseId = "other"; },
    (item: typeof feature) => { item.lemma[0].recordSha256 = "0".repeat(64); },
    (item: typeof feature) => { item.comparison.senseId = "other"; },
    (item: typeof feature) => { item.phrase.start++; },
  ]) altered((value) => { change(value.recursiveFunctionalEmbryoDiscovery.input.propertyComparisons[0].referenceFeatures[0]); });
  altered((value) => { delete value.recursiveFunctionalEmbryoDiscovery.input.propertyComparisons[0].referenceFeatures; });
  altered((_, partial) => { partial.sharedProperty.grounding.feature.support.sense = feature.lemma[0].senses[0]; });
  altered((value, partial) => {
    const supplied = value.recursiveFunctionalEmbryoDiscovery.input.propertyComparisons[0].referenceFeatures[0];
    const chair = supplied.lemma[0].senses[0];
    supplied.lemma[0].senses = [chair];
    partial.sharedProperty.grounding.feature = { ...supplied, support: {
      ...partial.sharedProperty.grounding.feature.support, sense: chair,
    } };
    partial.interaction = partial.interaction.replace("A support on which to rest the feet.", chair.glosses[0]);
  });
  altered((_, partial) => { partial.sharedProperty.grounding.location.end--; });
  altered((_, partial) => { partial.sharedProperty.grounding.comparison.locator = "unowned"; });
  altered((value) => { delete value.recursiveFunctionalEmbryoDiscovery.input.propertyComparisons; });
  for (const change of [
    (bundle: typeof evidence[0]) => { bundle.archiveSha256 = "wrong"; },
    (bundle: typeof evidence[0]) => { bundle.lookups[1].senses[1].senseId = "stilt%1:06:01::"; },
    (bundle: typeof evidence[0]) => { bundle.lookups[1].senses[1].gloss = "a long pole"; },
    (bundle: typeof evidence[0]) => { bundle.lookups[1].senses[1].locator = "changed"; },
    (bundle: typeof evidence[0]) => { bundle.lookups[1].capped = true; },
    (bundle: typeof evidence[0]) => { bundle.lookups[1].senses = []; },
  ]) altered((value) => { change(value.recursiveFunctionalEmbryoDiscovery.input.propertyComparisons[0]); });
  altered((value, partial) => {
    const bundle = value.recursiveFunctionalEmbryoDiscovery.input.propertyComparisons[0];
    bundle.lookups[1].senses[1].gloss = "a long pole without a foot rest";
    partial.sharedProperty.grounding.comparison.gloss = bundle.lookups[1].senses[1].gloss;
    partial.interaction = partial.interaction.replace(definition, bundle.lookups[1].senses[1].gloss);
  });
  altered((_, partial) => { delete partial.sharedProperty.comparison; });
  altered((_, partial) => { partial.sharedProperty.annotation.reference = "unowned"; });
  altered((_, partial) => { partial.sharedProperty.relations[0].sourceLocator = "unowned"; });
  altered((value, partial) => {
    const history = value.wholeWordContext.entries[0].etymology;
    history.text = history.text.replace("take, pole", "stake");
    partial.sharedProperty.annotation.text = "(“stake”) (modern hu)";
    partial.components[0].sourceReference = value.recursiveFunctionalEmbryoDiscovery.input.sourceSenses[5];
    partial.components[0].sourceMeaning = "stake, picket";
    partial.interaction = partial.interaction.replace("pole or stilt", "stake or picket");
  });
  altered((value) => {
    const legacy = value.recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning;
    delete legacy.partialInvestigations;
    delete value.recursiveFunctionalEmbryoDiscovery.input.propertyComparisons;
    legacy.status = "NULL";
  });

  const control = await analyzeNative("NDARJE");
  const expected = integratedReplay(control);
  expect(expected?.connections).toHaveLength(3);
  control.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
    .result.integratedFunctionalReasoning.partialInvestigations.push(row);
  expect(integratedReplay(control)).toEqual(expected);
}, 40_000);

pinnedTest("unavailable English reference evidence removes only the dependent investigation", async () => {
  const reads = await englishReads();
  const original = reads.getMockImplementation()!;
  reads.mockImplementation((word) => word === "foot rests"
    ? Promise.reject(new Error("Reference lookup unavailable")) : original(word));
  try {
    const payload = await analyzeNative("HUNDË");
    const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
    expect(recursive.input.propertyComparisons[0].referenceFeatures).toBeUndefined();
    expect(recursive.result.alternatives).toHaveLength(12);
    expect(integratedReplay(payload)).toMatchObject({ status: "NULL" });
    expect(integratedReplay(payload)?.partialInvestigations).toBeUndefined();
  } finally {
    reads.mockImplementation(original);
  }
}, 40_000);

pinnedTest("unavailable comparative definitions leave the ordinary HUNDË discovery intact", async () => {
  const lookup = jest.mocked(oewn.lookupOewnDefinitionComparisonsServerOnlyV0_1);
  const original = lookup.getMockImplementation()!;
  lookup.mockClear();
  lookup.mockImplementation((lemmas, ...args) => lemmas.includes("pole") || lemmas.includes("stilt")
    ? Promise.resolve({ senses: [], capped: false }) : original(lemmas, ...args));
  try {
    const payload = await analyzeNative("HUNDË");
    const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
    expect(lookup.mock.calls.filter(([lemmas]) => lemmas.includes("pole") || lemmas.includes("stilt"))
      .map(([lemmas]) => lemmas)).toEqual([["pole"], ["stilt"]]);
    expect(recursive.input.propertyComparisons).toBeUndefined();
    expect(recursive.result.alternatives).toHaveLength(12);
    expect(integratedReplay(payload)).toMatchObject({ status: "NULL" });
    expect(integratedReplay(payload)?.partialInvestigations).toBeUndefined();
  } finally {
    lookup.mockImplementation(original);
  }
}, 40_000);

pinnedTest("composes the target-annotated predicate and possible object in DONDERMJËS", async () => {
  const payload = await analyzeNative("DONDERMJËS");
  expect(payload.automaticFunctionalProposalV0_1.status).toBe("skipped_disabled");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading;
  const recursive = reading.recursiveFunctionalEmbryoDiscovery;
  const integrated = recursive.result.integratedFunctionalReasoning;
  const owner = "kaikki-albanian-jsonl:word=dondermj%C3%ABs:ordinal=0";
  const evidenceReference = "jsonl://word/dondermj%C3%ABs/match/0#etymology_templates[1]";
  expect(reading.wholeWordContext.entries[0].etymology.templates[1]).toMatchObject({
    name: "af", args: { "2": "dua", alt1: "do", "3": "nder", t1: "to love", t2: "honour" },
  });
  expect(integrated.connections).toHaveLength(1);
  expect(integrated.connections[0]).toMatchObject({
    operation: "PREDICATE_ARGUMENT_COMPOSITION", claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    functionalBridgeStatus: "UNRESOLVED", changedState: null, action: "to love", interaction: "to love honour",
    target: { recordId: owner, senseId: "en-dondermjës-sq-adj-TGjaggaQ", gloss: "prideful" },
    components: [
      { span: { surface: "DO", start: 0, end: 2 }, evidenceReference, contributionHypothesis: "to love",
        sourceReference: { senseId: "en-do-sq-verb-leRrbL3A" } },
      { span: { surface: "NDER", start: 2, end: 6 }, evidenceReference, role: "possible object",
        sourceReference: { senseId: "en-nder-sq-noun-qOD-FA7Y", gloss: "honour" } },
    ],
  });
  expect(integrated.smallerUnitInvestigations).toHaveLength(2);
  expect(recursive.result.alternatives).toEqual(expect.arrayContaining([expect.objectContaining({
    status: "PARTIAL_CHAIN", steps: [expect.objectContaining({ from: expect.objectContaining({ surface: "DO" }),
      to: expect.objectContaining({ surface: "DON" }) })],
  })]));
  expect(integratedReplay(payload)).toEqual(integrated);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain("Together they may express “to love honour”");
  expect(html).toContain("a possible motivation for the “prideful” reading");
  expect(html).toContain("The actor remains unresolved.");
  expect(html).toContain("MJ and ËS remain unresolved");

  const altered = (mutate: (value: typeof reading) => void) => {
    const copy = JSON.parse(JSON.stringify(payload));
    mutate(copy.motivationDiscoveryV0_2.albanianLexicalReading);
    const replayed = adaptAnalysisToTelemetryVM(copy).motivationDiscoveryV0_2?.value?.albanianLexicalReading;
    expect(replayed?.recursiveFunctionalEmbryoDiscovery?.result.alternatives).toEqual(recursive.result.alternatives);
    expect(replayed?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning).toMatchObject({
      connections: [], smallerUnitInvestigations: [], status: "NULL",
    });
    return replayed;
  };
  for (const change of [
    (row: typeof integrated.connections[0]) => { row.interaction = "invented"; },
    (row: typeof integrated.connections[0]) => { row.components[1].role = "established object"; },
    (row: typeof integrated.connections[0]) => { row.components[0].evidenceReference = "other record"; },
    (row: typeof integrated.connections[0]) => { row.components[0].span = { surface: "DON", start: 0, end: 3 }; },
  ]) {
    expect(altered((value) => change(value.recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning.connections[0]))
      ?.wholeWordContext).toEqual(reading.wholeWordContext);
  }
  for (const [index, gloss] of [[0, "some"], [1, "favour"]] as const) {
    altered((value) => {
      const discovery = value.recursiveFunctionalEmbryoDiscovery;
      const replacement = discovery.input.sourceSenses.find((source: { gloss: string }) => source.gloss === gloss);
      const result = discovery.result.integratedFunctionalReasoning;
      for (const row of [result.connections[0].components[index], result.smallerUnitInvestigations[index]]) {
        row.sourceReference = exactSourceReference(replacement);
        row.sourceMeaning = gloss;
      }
    });
  }
  altered((value) => { delete value.wholeWordContext; });
  altered((value) => {
    // Coordinated changes to the projection and result still conflict with
    // the retained target fact. Replay checks consistency, not source bytes.
    value.wholeWordContext.entries[0].etymology.templates[1].args.t2 = "favour";
    const result = value.recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning;
    result.connections[0].interaction = "to love favour";
    result.connections[0].components[1].sourceMeaning = "favour";
    result.smallerUnitInvestigations[1].sourceMeaning = "favour";
  });
  const legacy = JSON.parse(JSON.stringify(payload));
  const legacyReading = legacy.motivationDiscoveryV0_2.albanianLexicalReading;
  delete legacyReading.wholeWordContext;
  Object.assign(legacyReading.recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning, {
    status: "NULL", reasonCodes: ["NO_EXACT_OPERATION_TO_RECURSIVE_SENSE_CONNECTION"],
    connections: [], smallerUnitInvestigations: [],
  });
  expect(integratedReplay(legacy)).toEqual(legacyReading.recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning);

  const control = await analyzeNative("NDARJE");
  const original = adaptAnalysisToTelemetryVM(control).motivationDiscoveryV0_2?.value?.albanianLexicalReading;
  const baseline = original?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning;
  expect(baseline?.connections).toHaveLength(3);
  expect(baseline?.smallerUnitInvestigations).toHaveLength(1);
  expect(baseline?.partialInvestigations).toHaveLength(1);
  for (const operation of ["PREDICATE_ARGUMENT_COMPOSITION", "INVALID_OPERATION", undefined, "SEPARATIVE_EVENT_TO_STATE"]) {
    for (const includeUnits of [true, false]) {
      const copy = JSON.parse(JSON.stringify(control));
      const unrelated = copy.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
        .result.integratedFunctionalReasoning;
      const foreign = { ...integrated.connections[0] };
      if (operation === undefined) delete foreign.operation;
      else foreign.operation = operation;
      unrelated.connections.push(foreign);
      if (includeUnits) unrelated.smallerUnitInvestigations.push(...integrated.smallerUnitInvestigations);
      expect(adaptAnalysisToTelemetryVM(copy).motivationDiscoveryV0_2?.value?.albanianLexicalReading).toEqual(original);

      // The unchanged connection with both units is the positive control above.
      if (operation !== "PREDICATE_ARGUMENT_COMPOSITION" || !includeUnits) {
        altered((value) => {
          const result = value.recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning;
          result.connections[0] = foreign;
          if (!includeUnits) result.smallerUnitInvestigations = [];
        });
      }
    }
  }

  // One spoofed marker on a legacy connection cannot exempt it from the
  // existing exact comparison. The invalid legacy block must fail closed.
  const spoof = JSON.parse(JSON.stringify(control));
  const spoofed = spoof.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
    .result.integratedFunctionalReasoning;
  spoofed.connections[0].components[0].role = "possible object";
  const rejected = adaptAnalysisToTelemetryVM(spoof).motivationDiscoveryV0_2?.value?.albanianLexicalReading;
  expect(rejected?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning).toBeUndefined();
  expect(rejected?.recursiveFunctionalEmbryoDiscovery?.result.alternatives)
    .toEqual(original?.recursiveFunctionalEmbryoDiscovery?.result.alternatives);
  expect(rejected?.wholeWordContext).toEqual(original?.wholeWordContext);
}, 40_000);

const expansionRoles = (result: ReturnType<typeof integratedReplay>) =>
  result?.partialInvestigations?.filter(({ operation }) => operation === "EXPANSION_ACTION_ROLE") ?? [];
const pinnedExpansionRoleTest = process.env.OPEN_INSTRUMENT_ALBANET_SOURCE_PATH &&
  process.env.OPEN_INSTRUMENT_OEWN_2025_ARCHIVE_PATH ? pinnedTest : test.skip;

pinnedExpansionRoleTest("replays separate event and enabling-route roles with exact OEWN endpoints", async () => {
  const payload = await analyzeNative("DALJE");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const rows = expansionRoles(integratedReplay(payload));
  expect(rows.map(({ expansionActionRole }) => expansionActionRole?.role)).toEqual(["EVENT", "MEANS"]);
  for (const [i, field, endpoint] of [[0, "event", "exit%1:04:00::"], [1, "by_means_of", "exit%1:06:00::"]] as const) {
    expect(rows[i]).toMatchObject({
      changedState: null, wholeWordStatus: "UNRESOLVED",
      components: [{ span: { surface: "DAL", start: 0, end: 3 }, sourceReference: { senseId: "en-dal-sq-verb-j4pGJz4o" } }],
      unresolvedComponents: [{ span: { surface: "JE" }, meaning: null }],
      expansionActionRole: {
        relation: { field, ownerSenseId: "exit%2:38:00::", endpointSenseId: endpoint, ordinal: 0 },
        comparativeAction: { recordId: "02019450-v", senseId: "exit%2:38:00::" },
        comparison: { senseId: endpoint }, senseAlignment: null,
      },
    });
  }
  expect(expansionRoles(integratedReplay(await analyzeNative("DALJE")))).toEqual(rows);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain("This reading concerns what happens when the action occurs.");
  expect(html).toContain("The route permits that movement even if nobody exits.");
  expect(html).toContain("oewn:2025:02019450-v#exit%2:38:00::");

  type Input = Parameters<typeof buildIntegratedFunctionalReasoningV0_1>[0];
  const input: Input = reading.input;
  const recompute = (evidence: Input["expansionRoleEvidence"]) => expansionRoles(
    buildIntegratedFunctionalReasoningV0_1({ ...input, expansionRoleEvidence: evidence }, reading.result, {}),
  );
  const noComparison = recompute(undefined);
  expect(noComparison.map(({ expansionActionRole }) => expansionActionRole?.role)).toEqual(["EVENT", "MEANS"]);
  expect(noComparison.every(({ expansionActionRole }) => expansionActionRole?.relation === null)).toBe(true);
  const evidence = input.expansionRoleEvidence!;
  for (const altered of [{ ownerSenseId: "exit%2:33:00::" }, { endpointSenseId: "exit%1:04:00::" }]) {
    const relations = evidence.relations.map((relation) =>
      relation.field === "by_means_of" ? { ...relation, ...altered } : relation);
    expect(recompute({ ...evidence, relations })[1]?.expansionActionRole?.relation).toBeNull();
    const replay = JSON.parse(JSON.stringify(payload));
    replay.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
      .input.expansionRoleEvidence.relations = relations;
    expect(expansionRoles(integratedReplay(replay))).toEqual([rows[0]]);
  }
}, 40_000);

pinnedExpansionRoleTest("expresses the written path as a means using one expansion sense", async () => {
  const payload = await analyzeNative("RRUGËDALJE");
  const rows = expansionRoles(integratedReplay(payload));
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    interaction: expect.stringContaining("“RRUGË” may supply the traversable route"),
    components: [
      expect.objectContaining({ span: expect.objectContaining({ surface: "RRUGË", start: 0, end: 5 }) }),
      expect.objectContaining({ span: expect.objectContaining({ surface: "DAL", start: 5, end: 8 }) }),
    ],
    expansionActionRole: { role: "MEANS", expansion: { form: "rrugëdalje", senseId: "03303965-n" },
      senseAlignment: null },
  });
  const controls = integratedReplay(await analyzeNative("NDARJE"));
  expect(expansionRoles(controls)).toEqual([]);
  expect(controls?.partialInvestigations).toEqual(expect.arrayContaining([
    expect.objectContaining({ operation: "SEPARATIVE_EVENT_TO_STATE" }),
  ]));
}, 40_000);

pinnedExpansionRoleTest("keeps the vent affordance separate from opening occurrence and causation", async () => {
  const payload = await analyzeNative("HAPJE");
  const result = integratedReplay(payload);
  const rows = expansionRoles(result);
  expect(rows.map(({ expansionActionRole }) => expansionActionRole?.role)).toEqual(["EVENT", "MEANS"]);
  expect(rows[0]).toMatchObject({
    expansionActionRole: {
      expansion: { senseId: "en-hapje-sq-noun-Kz~fBcTd" },
      comparison: null, comparativeAction: null, relation: null, senseAlignment: null,
    },
    changedState: null,
  });
  expect(rows[1]).toMatchObject({
    components: [{ span: { surface: "HAP", end: 3 }, sourceReference: { senseId: "en-hap-sq-verb-nJHqs-jy" } }],
    expansionActionRole: {
      expansion: { senseId: "en-hapje-sq-noun-qn~4L0k1" },
      comparison: { senseId: "vent%1:06:00::" }, comparativeAction: null, relation: null, senseAlignment: null,
    },
    changedState: null,
    unresolvedComponents: [{ span: { surface: "JE" }, meaning: null }],
  });
  expect(result?.partialInvestigations).toEqual(expect.arrayContaining([
    expect.objectContaining({ operation: "ACQUIRED_CAUSAL_ROLE" }),
  ]));
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain("relevant to the retained action “to open”");
  expect(html).toContain("The passage may exist without anything passing through it.");
  expect(html).toContain("oewn:2025:04533536-n#vent%1:06:00::");
  expect(expansionRoles(integratedReplay(await analyzeNative("HAPJE")))).toEqual(rows);

  type Input = Parameters<typeof buildIntegratedFunctionalReasoningV0_1>[0];
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const input: Input = reading.input;
  const recompute = (sourceSenses: Input["sourceSenses"]) => expansionRoles(
    buildIntegratedFunctionalReasoningV0_1({ ...input, sourceSenses }, reading.result, {}),
  );
  const unrelatedState = input.sourceSenses.map((sense) =>
    sense.senseId === "00383390-n" ? { ...sense, gloss: "të bëhesh i ftohtë" } : sense);
  expect(recompute(unrelatedState)).toEqual(rows);
  const withoutActionLink = unrelatedState.map((sense) => sense.form === "hap" || sense.form === "hapje"
    ? { ...sense, relatedForms: [] } : sense);
  expect(recompute(withoutActionLink).map(({ expansionActionRole }) => expansionActionRole?.role)).toEqual(["MEANS"]);

  // Synthetic non-opening sense pair with the same independent passage affordance.
  const nonOpening = input.sourceSenses.map((sense) => {
    if (sense.senseId === "en-hap-sq-verb-nJHqs-jy") {
      return { ...sense, senseId: "fixture-cut-action", gloss: "to cut" };
    }
    if (sense.senseId === "en-hapje-sq-noun-Kz~fBcTd") {
      return { ...sense, senseId: "fixture-cutting-event", gloss: "cutting" };
    }
    return sense;
  });
  const means = recompute(nonOpening).find(({ expansionActionRole }) => expansionActionRole?.role === "MEANS");
  expect(means).toMatchObject({
    components: [{ sourceReference: { senseId: "fixture-cut-action", gloss: "to cut" } }],
    interaction: expect.stringContaining("relevant to the retained action “to cut”"),
    expansionActionRole: { comparison: { senseId: "vent%1:06:00::" }, senseAlignment: null },
    changedState: null,
  });
  expect(means?.interaction).not.toMatch(/opening action|affected entity/u);
}, 40_000);

const generatedContinuation = (result: ReturnType<typeof integratedReplay>) =>
  result?.partialInvestigations?.filter(({ knowledgeRecordId }) => knowledgeRecordId === "generated-condition-continuation") ?? [];

const pinnedAlbaNetTest = process.env.OPEN_INSTRUMENT_ALBANET_SOURCE_PATH ? pinnedTest : test.skip;
pinnedAlbaNetTest("binds an adjective to a source condition slot and replays the conditional continuity", async () => {
  const payload = await analyzeNative("MIRËMBAJTJE");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const rows = generatedContinuation(integratedReplay(payload));
  expect(rows).toEqual([expect.objectContaining({
    roleBindingStatus: "UNKNOWN",
    relationshipIds: ["retain-condition-through-action"],
    wholeWordStatus: "UNRESOLVED",
    changedState: null,
    components: [
      expect.objectContaining({
        span: { surface: "MIRË", start: 0, end: 4, reductionIds: [] },
        sourceReference: expect.objectContaining({ senseId: "en-mirë-sq-adj-dw5gdiTW", gloss: "good" }),
        contributionHypothesis: expect.stringContaining("en-mirë-sq-adv-p3Irdl0V"),
      }),
      expect.objectContaining({
        span: { surface: "MBAJ", start: 4, end: 8, reductionIds: [] },
        sourceReference: expect.objectContaining({ senseId: "02681795-v", family: "AlbaNet" }),
        contributionHypothesis: expect.stringContaining("jsonl://word/mbaj/match/0 · derived[1]"),
      }),
    ],
    unresolvedComponents: [{ span: { surface: "TJE", start: 8, end: 11, reductionIds: [] }, meaning: null }],
  })]);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain("The same entity may remain in the same condition throughout the action and afterward.");
  expect(html).toContain("A separate manner hypothesis is performing an activity");
  expect(html).toContain("en-mbajtje-sq-noun-jiIBJEAd");
  expect(generatedContinuation(integratedReplay(await analyzeNative("MIRËMBAJTJE")))).toEqual(rows);

  type Input = Parameters<typeof buildIntegratedFunctionalReasoningV0_1>[0];
  const input: Input = reading.input;
  const recompute = (sourceSenses: Input["sourceSenses"]) => generatedContinuation(
    buildIntegratedFunctionalReasoningV0_1({ ...input, sourceSenses }, reading.result, {}),
  );
  expect(recompute(input.sourceSenses.filter(({ form }) => form !== "mirëmbajtje")))
    .toEqual([{ ...rows[0], roleBindingComparisons: [] }]);
  expect(recompute(input.sourceSenses.filter(({ senseId }) => senseId !== "en-mirë-sq-adj-dw5gdiTW"))).toEqual([]);
  for (const gloss of ["mbaj në pronësi", "e bëj më të mirë"]) {
    expect(recompute(input.sourceSenses.map((sense) =>
      sense.senseId === "02681795-v" ? { ...sense, gloss } : sense))).toEqual([]);
  }
  expect(recompute(input.sourceSenses.map((sense) => sense.form === "mbaj"
    ? { ...sense, relatedForms: sense.relatedForms.filter(({ form }) => form !== "mbajtje") } : sense))).toEqual([]);

  for (const altered of [{ senseId: "02684924-v" }, { gloss: "mbaj në pronësi" }]) {
    const replay = JSON.parse(JSON.stringify(payload));
    const supplied = replay.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
      .result.integratedFunctionalReasoning.partialInvestigations.find(
        ({ knowledgeRecordId }: { knowledgeRecordId: string }) => knowledgeRecordId === "generated-condition-continuation",
      );
    Object.assign(supplied.components[1].sourceReference, altered);
    expect(generatedContinuation(integratedReplay(replay))).toEqual([]);
  }
}, 40_000);

pinnedAlbaNetTest("keeps unsupported preservation and existing separative reasoning distinct", async () => {
  const preservation = integratedReplay(await analyzeNative("RUAJTJE"));
  expect(generatedContinuation(preservation)).toEqual([]);
  const separation = integratedReplay(await analyzeNative("NDARJE"));
  expect(generatedContinuation(separation)).toEqual([]);
  expect(separation?.partialInvestigations).toEqual(expect.arrayContaining([expect.objectContaining({
    operation: "SEPARATIVE_EVENT_TO_STATE", components: [expect.objectContaining({ span: expect.objectContaining({ surface: "DA" }) })],
  })]));
}, 40_000);

pinnedTest("renders spatial placement and rejects altered replay provenance while preserving the legacy result", async () => {
  const payload = await analyzeNative("NËNVIZOJ");
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const integrated = recursive.result.integratedFunctionalReasoning;
  const rows = integrated.partialInvestigations;
  expect(rows).toEqual([expect.objectContaining({
    operation: "SOURCE_LINKED_RELATIONAL_ACTION",
    interaction: "The action “to draw a line” is retained, with the line placed beneath the affected material.",
    changedState: "The line may lie beneath the affected material.",
    wholeWordStatus: "UNRESOLVED",
    components: [expect.objectContaining({
      span: { surface: "NËN", start: 0, end: 3, reductionIds: [] },
      sourceReference: expect.objectContaining({ senseId: "en-nën-sq-prep-12d0imA3" }),
    })],
    unresolvedComponents: [{ span: { surface: "VIZOJ", start: 3, end: 8, reductionIds: [] }, meaning: null }],
    relationalPointerEvidence: expect.objectContaining({
      owner: expect.objectContaining({ senseId: "en-vizoj-sq-verb-Gk8~teeL" }),
      action: expect.objectContaining({ form: "vijëzoj", senseId: "en-vijëzoj-sq-verb-NZj3Aka6" }),
      target: expect.objectContaining({ senseId: "en-nënvizoj-sq-verb-fjjRNV3d" }),
      comparison: expect.objectContaining({ senseId: "underline%2:32:03::", recordId: "01006280-v" }),
    }),
  })]);
  expect(recursive.input.sourceSenses).toEqual(expect.arrayContaining([
    expect.objectContaining({ senseId: "en-nënvizoj-sq-verb-n298aFye" }),
  ]));
  expect(integratedReplay(payload)?.partialInvestigations).toEqual(rows);
  const vm = adaptAnalysisToTelemetryVM(payload);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain("The line may lie beneath the affected material.");
  expect(html).toContain("oewn:2025:01006280-v#underline%2:32:03::");

  const proof = rows[0].relationalPointerEvidence;
  const approvedSense = proof.action.senseId;
  proof.action.senseId = "altered-sense";
  const altered = integratedReplay(payload);
  expect(altered?.partialInvestigations).toBeUndefined();
  expect(altered?.connections).toEqual(integrated.connections);
  proof.action.senseId = approvedSense;
  recursive.relationalPointerEvidence = { actions: "malformed" };
  const malformed = integratedReplay(payload);
  expect(malformed?.partialInvestigations).toBeUndefined();
  expect(malformed?.connections).toEqual(integrated.connections);
  expect(malformed).toMatchObject({ status: "NULL", userDecisionPosture: "user_decides" });
}, 40_000);

pinnedTest("does not promote the separate drowning pointer to flooding, sinking or overthrow", async () => {
  const payload = await analyzeNative("PËRMBYS");
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive.input.sourceSenses).toEqual(expect.arrayContaining([
    expect.objectContaining({
      senseId: "en-mbys-sq-verb-K05B2S1k",
      alternativeVerbAssertion: expect.objectContaining({ form: "mbyt" }),
    }),
  ]));
  expect(recursive.relationalPointerEvidence).toBeUndefined();
  expect(integratedReplay(payload)?.partialInvestigations).toBeUndefined();
}, 40_000);

pinnedTest.each([
  ["GDHENDJE", "GDHEND", 6, "en-gdhend-sq-verb-OVweo9d5", "en-gdhendje-sq-noun-88OmRIMC",
    "removing material to create a shape", ["carving%1:06:00::", "carving%1:04:01::"]],
  ["MIHJE", "MIH", 3, "en-mih-sq-verb-MhVX3VNi", "en-mihje-sq-noun-LXeq1VpT",
    "molding", ["molding%1:06:02::"]],
] as const)("renders the local created product for %s with exact replay provenance", async (
  word, writtenBase, boundary, baseId, targetId, operation, witnesses,
) => {
  const payload = await analyzeNative(word);
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const label = "the expansion may name a product created through the action";
  const steps = recursive.result.alternatives.flatMap((alternative: {
    steps: Array<{ transformation: string }>;
  }) => alternative.steps).filter(({ transformation }: { transformation: string }) => transformation === label);
  expect(steps).toEqual([expect.objectContaining({
    from: expect.objectContaining({ surface: writtenBase, start: 0, end: boundary }),
    to: expect.objectContaining({ surface: word }),
    baseSense: expect.objectContaining({ senseId: baseId }),
    expandedSense: expect.objectContaining({ senseId: targetId }),
    addedComponents: [expect.objectContaining({
      span: expect.objectContaining({ surface: "JE" }), sourceMeanings: [], independentMeaning: null,
    })],
    explanation: expect.stringContaining(`The formation operation is ${operation}`),
  })]);
  expect(steps[0].sourceReferences.map(({ senseId }: { senseId: string }) => senseId))
    .toEqual([baseId, targetId, ...witnesses]);
  expect(recursive.result.alternatives.filter(({ status }: { status: string }) => status === "COMPLETE_CHAIN")
    .flatMap(({ steps }: { steps: Array<{ transformation: string }> }) => steps)
    .some(({ transformation }: { transformation: string }) => transformation === label)).toBe(false);
  expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(recursive.input)?.alternatives).toEqual(recursive.result.alternatives);
  const vm = adaptAnalysisToTelemetryVM(payload);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain("may name the resulting sculpture");
  for (const witness of witnesses) expect(html).toContain(witness);
  steps[0].sourceReferences.at(-1).senseId = "altered";
  const altered = adaptAnalysisToTelemetryVM(payload).motivationDiscoveryV0_2?.value?.albanianLexicalReading
    ?.recursiveFunctionalEmbryoDiscovery?.result.alternatives ?? [];
  expect(altered.flatMap(({ steps }) => steps).some(({ transformation }) => transformation === label)).toBe(false);
}, 40_000);

pinnedTest.each(["SHOSHË", "RRËNOJË", "DJEGJE"])("keeps %s outside the created-product comparison", async (word) => {
  const payload = await analyzeNative(word);
  const result = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery?.result;
  expect(result).toBeDefined();
  expect(JSON.stringify(result)).not.toContain("the expansion may name a product created through the action");
}, 40_000);

const mixedPinnedTest = process.env.OPEN_INSTRUMENT_ALBANET_SOURCE_PATH && pinnedSource &&
  process.env.OPEN_INSTRUMENT_OEWN_2025_ARCHIVE_PATH ? test : test.skip;

mixedPinnedTest.each([
  ["ZHVENDOSJE", "VEND → VENDOS → ZHVENDOS → ZHVENDOSJE"],
  ["LIDHJE", "connection%1:26:00::"],
])("retains and renders the original supported relationship for mixed-source %s", async (word, marker) => {
  const payload = await analyzeNative(word);
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive.input.reasoningPolicy).toBe(MIXED_SOURCE_RECURSIVE_REASONING_POLICY);
  expect(recursive.input.sourceSenses).toEqual(expect.arrayContaining([expect.objectContaining({ family: "AlbaNet" })]));
  expect(recursive.result.metrics.sensePairsCompared).toBeLessThanOrEqual(640);
  expect(recursive.result.alternatives.length).toBeLessThanOrEqual(12);
  expect(recursive.result).toMatchObject({
    userDecisionPosture: "user_decides", automaticInterpretationSelection: "DISABLED",
  });

  const vm = adaptAnalysisToTelemetryVM(payload);
  const replay = vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result;
  expect(replay?.alternatives).toEqual(recursive.result.alternatives);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain(marker);
  if (word === "LIDHJE") {
    const steps = replay!.alternatives.flatMap(({ steps }) => steps);
    expect(steps).toEqual(expect.arrayContaining([expect.objectContaining({
      transformation: "an action may leave an entity or relationship in the compared condition",
      sourceReferences: expect.arrayContaining([expect.objectContaining({ senseId: "connection%1:26:00::" })]),
      addedComponents: [expect.objectContaining({
        span: expect.objectContaining({ surface: "JE" }), independentMeaning: null, sourceMeanings: [],
      })],
    })]));
    expect(steps.some((step) => step.senseRelationshipStatus === "SUPPORTED_EXPLORATORY" &&
      step.sourceReferences.some(({ family }) => family === "AlbaNet"))).toBe(true);
  }
}, 40_000);

comparativePinnedTest.each([
  ["FJALËKALIM", "information-for-recognition", ["FJALË"], "acceptance by the system.", "password%1:10:00::"],
  ["KRYEQYTET", "city-as-seat-of-government", ["KRYE", "QYTET"],
    "the city has a contextual role as a seat of government.", "capital%1:15:00::"],
])("binds and renders the source-checked functional knowledge for %s", async (word, id, spans, result, senseId) => {
  const payload = await analyzeNative(word);
  const integrated = integratedReplay(payload);
  const row = integrated?.partialInvestigations?.find(({ knowledgeRecordId }) => knowledgeRecordId === id);
  expect(row?.components.map(({ span }) => span.surface)).toEqual(spans);
  expect(row).toMatchObject({
    changedState: `Conditional result: ${result}`,
    contextualConsequence: { child: { senseId } },
    wholeWordStatus: "UNRESOLVED",
  });
  expect(row?.interaction).toMatch(/^If /u);
  if (word === "FJALËKALIM") {
    expect(row?.unresolvedComponents).toEqual([expect.objectContaining({
      span: expect.objectContaining({ surface: "KALIM" }), meaning: null,
    })]);
  }
  const vm = adaptAnalysisToTelemetryVM(payload);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain(`Functional knowledge record ${id}`);
  expect(html).toContain(result);

  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  recursive.input.contextualConsequences = recursive.input.contextualConsequences.filter(
    ({ child }: { child: { senseId: string } }) => child.senseId !== senseId,
  );
  const altered = integratedReplay(payload);
  expect(altered?.partialInvestigations?.some(({ knowledgeRecordId }) => knowledgeRecordId === id)).not.toBe(true);
}, 40_000);

comparativePinnedTest("keeps incidental THELLOJ spelling outside data-driven functional knowledge", async () => {
  const payload = await analyzeNative("THELLOJ");
  expect(integratedReplay(payload)?.partialInvestigations?.some(({ knowledgeRecordId }) => !!knowledgeRecordId)).not.toBe(true);
}, 40_000);

comparativePinnedTest.each([
  ["FJALËKALIM", "recognition-and-acceptance", ["recognize-claimant", "accept-recognized-claimant"], "the claimant is accepted."],
  ["KRYEQYTET", "administrative-location-and-seat", ["locate-government-functions", "use-location-as-seat"], "the city is serving as a seat of government."],
])("composes and replays two knowledge relationships for %s", async (word, id, ids, finalState) => {
  const payload = await analyzeNative(word);
  const reasoning = integratedReplay(payload);
  const row = reasoning?.partialInvestigations?.find(({ knowledgeRecordId }) => knowledgeRecordId === id);
  expect(row?.relationshipIds).toEqual(ids);
  expect(row?.changedState).toBe(`Conditional result: ${finalState}`);
  expect(row?.interaction).toContain("; then ");
  const vm = adaptAnalysisToTelemetryVM(payload);
  expect(renderToStaticMarkup(createElement(InstrumentPanel, { vm }))).toContain(finalState);

  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  if (word === "KRYEQYTET") {
    const sourceSenses = recursive.input.sourceSenses.filter(({ form }: { form: string }) => form !== "kryeqytet");
    const withoutTarget = { ...recursive.input, sourceSenses };
    const partial = buildIntegratedFunctionalReasoningV0_1(withoutTarget, recursive.result, {});
    expect(partial.partialInvestigations?.some(({ knowledgeRecordId }) => knowledgeRecordId === id)).toBe(true);
  }
  recursive.input.retainedFunctionalKnowledge[0].record.assumption = "changed after original inference";
  expect(integratedReplay(payload)?.partialInvestigations?.some(({ knowledgeRecordId }) => knowledgeRecordId === id))
    .not.toBe(true);
}, 40_000);

comparativePinnedTest.each([
  ["HAPJE", "HAP", "01348685-v", "01349486-v", "doors", "open"],
  ["DERDHJE", "DERDH", "02073479-v", "02070867-v", "water", null],
])("retains an acquired causal role without inventing an initial state for %s", async (
  word, action, cause, consequence, participant, state,
) => {
  const body = await analyzeNative(word);
  expect(body.automaticFunctionalProposalV0_1.status).toBe("skipped_disabled");
  const getPartials = (value: typeof body) => adaptAnalysisToTelemetryVM(value)
    .motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result
    ?.integratedFunctionalReasoning?.partialInvestigations ?? [];
  const rows = getPartials(body).filter((item) => item.operation === "ACQUIRED_CAUSAL_ROLE");
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    wholeWordStatus: "UNRESOLVED",
    claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    components: [{ span: { surface: action }, binding: "EXACT_WRITTEN_FORM" }],
    unresolvedComponents: [{ span: { surface: "JE" }, meaning: null }],
    acquiredCausalRole: {
      cause: { synset: cause }, consequence: { synset: consequence },
      exampleParticipant: participant, participantIdentity: null, initialState: null, resultingState: state,
    },
    changedState: state ? expect.stringContaining(state) : null,
  });
  expect(JSON.stringify(getPartials(JSON.parse(JSON.stringify(body))))).toBe(JSON.stringify(getPartials(body)));
  const vm = adaptAnalysisToTelemetryVM(body);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain("OEWN causal relationship and affected role");
  expect(html).toContain("Albanian applicability remains conditional");

  const altered = JSON.parse(JSON.stringify(body));
  const recursive = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  for (const evidence of recursive.input.acquiredCausalEvidence) {
    evidence.consequence.example = evidence.consequence.example.replace(new RegExp(participant, "iu"), "windows");
  }
  expect(getPartials(altered).some(({ operation }) => operation === "ACQUIRED_CAUSAL_ROLE")).toBe(false);
  const alteredResult = JSON.parse(JSON.stringify(body));
  const partials = alteredResult.motivationDiscoveryV0_2.albanianLexicalReading
    .recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning.partialInvestigations;
  partials.find((item: { operation: string }) => item.operation === "ACQUIRED_CAUSAL_ROLE")
    .acquiredCausalRole.consequence.synset = "00000000-v";
  expect(getPartials(alteredResult).some(({ operation }) => operation === "ACQUIRED_CAUSAL_ROLE")).toBe(false);
}, 40_000);

const mixedPinned = pinnedSource && process.env.OPEN_INSTRUMENT_ALBANET_SOURCE_PATH ? test : test.skip;

mixedPinned("keeps a noun context and a native adjective context independently inspectable for the same unit", async () => {
  const body = await analyzeNative("SHESHOJ");
  const { input, result } = body.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const rows = result.contributionInvestigations;
  const adjective = rows.find((row: { observedTargetContrast?: { expanded: { senseId: string } }; baseMeaning: { partOfSpeech: string } }) =>
    row.baseMeaning.partOfSpeech === "adj" && row.observedTargetContrast?.expanded.senseId === "00463778-v");
  expect(adjective).toMatchObject({
    unit: { surface: "OJ" },
    independentMeaning: null,
    baseMeaning: { senseId: "en-shesh-sq-adj-HGvkzwIb" },
    applicability: "CONTEXT_SUPPORTED",
    observedTargetContrast: { functionalChange: "a native Albanian action brings about a property change" },
    supportingComparisons: expect.arrayContaining([
      expect.objectContaining({ expanded: expect.objectContaining({ form: "shkurtoj" }) }),
      expect.objectContaining({ expanded: expect.objectContaining({ form: "kaltëroj" }) }),
    ]),
  });
  expect(rows).toEqual(expect.arrayContaining([expect.objectContaining({
    unit: expect.objectContaining({ surface: "OJ" }),
    baseMeaning: expect.objectContaining({ partOfSpeech: "noun" }),
    contribution: "a location or destination becomes a role in the action",
  })]));
  expect(rows).toEqual(expect.arrayContaining([expect.objectContaining({
    contribution: "an affected entity comes to have the retained property",
    applicability: "SPECULATIVE_ANALOGY",
  })]));
  expect(input.familyComparisons.every(({ pairs }: { pairs: unknown[] }) => pairs.length <= 8)).toBe(true);
  expect(hasUnresolvedContributionBaseV0_1(input, adjective.base, adjective.unit, [adjective])).toBe(true);
  expect(hasUnresolvedContributionBaseV0_1({ ...input, sourceSenses: [
    ...input.sourceSenses.filter(({ senseId }: { senseId: string }) => senseId === adjective.baseMeaning.senseId),
  ] }, adjective.base, adjective.unit, [adjective])).toBe(false);
  expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(JSON.parse(JSON.stringify(input)))?.contributionInvestigations).toEqual(rows);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(body) }));
  expect(html).toContain("OJ · Possible functional contribution");
  expect(html).toContain("a location or destination becomes a role in the action");
}, 40_000);


pinnedTest.each([
  ["DUARTROKAS", "en-trokas-sq-verb-GfXuXMMN", 1, "object", "duart", "DUAR", "TROKAS"],
  ["FRYMËMARRJE", "en-marr-sq-verb-kNHgQg1c", 4, "noun complement", "frymë", "FRYMË", "MARR"],
])("replays and renders sense-owned native usage for %s", async (
  word, senseId, exampleOrdinal, role, usedForm, noun, verb,
) => {
  const body = await analyzeNative(word);
  expect(body.automaticFunctionalProposalV0_1.status).toBe("skipped_disabled");
  const discovery = body.motivationDiscoveryV0_2.albanianLexicalReading.generalizedFunctionalDiscovery;
  expect(discovery.input.nativeUsage).toEqual([expect.objectContaining({
    action: expect.objectContaining({ senseId }),
    usedNoun: expect.objectContaining({ form: usedForm }),
    exampleOrdinal, role,
  })]);
  const vm = adaptAnalysisToTelemetryVM(body);
  const replay = vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.generalizedFunctionalDiscovery?.result;
  expect(replay).toEqual(discovery.result);
  expect(replay?.alternatives).toEqual(expect.arrayContaining([expect.objectContaining({
    feature: "native usage",
    spans: [expect.objectContaining({ surface: noun }), expect.objectContaining({ surface: verb })],
    nativeUsage: expect.objectContaining({ exampleOrdinal, role }),
  })]));
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain(role === "object" ? "the grammatical object" : "the noun complement");
  const projected = JSON.stringify(discovery);
  expect(projected.includes("trokas duart")).toBe(false);
  expect(projected.includes("marr frymë")).toBe(false);
  // The phrase already occurs in a separate, source-reported derived-form
  // field. The raw example and its annotations must stay server-side.
  expect(JSON.stringify(body).includes('literally “to take breath”')).toBe(false);

  if (word === "DUARTROKAS") {
    expect(discovery.input.components).toEqual(expect.arrayContaining([expect.objectContaining({ form: "duart" })]));
    expect(replay?.alternatives.map(({ feature }) => feature)).toEqual(expect.arrayContaining([
      "mutual impact", "impact against another surface", "native usage",
    ]));
  } else {
    expect(discovery.input.nativeUsageSenses).toEqual(expect.arrayContaining([
      expect.objectContaining({ form: "marr", senseId }),
    ]));
    expect(html).toContain("remains unresolved in this investigation");
  }
  const alternative = discovery.result.alternatives.find((row: { nativeUsage?: unknown }) => row.nativeUsage);
  alternative.nativeUsage.exampleOrdinal = 7;
  expect(adaptAnalysisToTelemetryVM(body).motivationDiscoveryV0_2?.value?.albanianLexicalReading
    ?.generalizedFunctionalDiscovery).toBeUndefined();
}, 40_000);

pinnedTest("uses sense-owned quantity evidence while retaining plausible unresolved roles", async () => {
  const payload = await analyzeNative("SHUMËNGJYRËSH");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const bindings = (result: ReturnType<typeof integratedReplay>) =>
    result?.partialInvestigations?.filter(({ operation }) => operation === "STRUCTURED_WRITTEN_ROLE_BINDING") ?? [];
  const rows = bindings(integratedReplay(payload));
  expect(rows).toEqual(expect.arrayContaining([
    expect.objectContaining({
      roleBindingStatus: "COMPATIBLE", changedState: expect.stringContaining("several instances of “color”"),
      components: expect.arrayContaining([expect.objectContaining({
        sourceMeaning: "color", contributionHypothesis: "Role evidence from this source sense: Colors.",
      })]),
    }),
    expect.objectContaining({
      roleBindingStatus: "UNKNOWN",
      interaction: expect.stringContaining("the “complexion” sense fills the counted domain role"),
      changedState: expect.stringContaining("Conditional relation:"),
      relationshipIds: ["bind-result"],
      components: expect.arrayContaining([expect.objectContaining({ sourceMeaning: "complexion" })]),
    }),
  ]));
  expect(bindings(integratedReplay(await analyzeNative("SHUMËNGJYRËSH")))).toEqual(rows);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain("Functional alignment remains unresolved");
  expect(html).toContain("Applicability of the assumed roles remains unresolved.");
  expect(html).toContain("Conditional relation:");

  type Input = Parameters<typeof buildIntegratedFunctionalReasoningV0_1>[0];
  const check = (sourceSenses: Input["sourceSenses"]) =>
    bindings(buildIntegratedFunctionalReasoningV0_1({ ...reading.input, sourceSenses }, reading.result, {}));
  const sourceSenses: Input["sourceSenses"] = reading.input.sourceSenses;
  const withConflict = sourceSenses.map((sense) => sense.form === "ngjyrë" && sense.gloss === "color"
    ? { ...sense, writtenRoleSourceFeatures: { tags: ["uncountable" as const], topics: [] } } : sense);
  const conflictRows = check(withConflict);
  expect(conflictRows).toHaveLength(rows.length - 1);
  expect(conflictRows.every(({ components }) => components[1]?.sourceMeaning !== "color")).toBe(true);
  expect(withConflict.find((sense) => sense.gloss === "color")?.senseId).toBe("en-ngjyrë-sq-noun-dChNncvM");

  const altered = JSON.parse(JSON.stringify(payload));
  altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery.input.sourceSenses = withConflict;
  expect(bindings(integratedReplay(altered)).filter(({ roleBindingStatus }) =>
    roleBindingStatus === "COMPATIBLE")).toEqual([]);

  const overlappingTarget = check(sourceSenses.map((sense) => sense.form === "shumëngjyrësh"
    ? { ...sense, gloss: "using color in a metaphor" } : sense));
  expect(overlappingTarget[0]?.interaction).toBe(rows[0]?.interaction);
  expect(overlappingTarget[0]?.roleBindingComparisons?.[0]).toMatchObject({
    target: { gloss: "using color in a metaphor" }, alignment: "UNRESOLVED",
  });
}, 40_000);

pinnedTest("composes a conditional offer without promoting offered-resource eligibility", async () => {
  const payload = await analyzeNative("PUNËDHËNËS");
  const binding = (result: ReturnType<typeof integratedReplay>) => result?.partialInvestigations?.find(
    ({ operation }) => operation === "STRUCTURED_WRITTEN_ROLE_BINDING",
  );
  const offer = binding(integratedReplay(payload));
  expect(offer).toMatchObject({
    roleBindingStatus: "UNKNOWN", wholeWordStatus: "UNRESOLVED", relationshipIds: ["bind-result"],
    interaction: expect.stringContaining("the “work; labour; job” sense fills the offered resource role"),
    changedState: expect.stringContaining("Conditional relation: the offeror may be related to a potential recipient"),
    components: expect.arrayContaining([expect.objectContaining({ sourceMeaning: "work; labour; job" })]),
    roleBindingComparisons: expect.arrayContaining([expect.objectContaining({
      target: expect.objectContaining({ gloss: "employer" }), alignment: "UNRESOLVED",
    })]),
  });
  expect(offer?.interaction).toContain("Acceptance, payment and the actual transfer");
  expect(binding(integratedReplay(await analyzeNative("PUNËDHËNËS")))).toEqual(offer);

  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const withoutTarget = {
    ...recursive.input,
    sourceSenses: recursive.input.sourceSenses.filter(({ form }: { form: string }) => form !== "punëdhënës"),
  };
  expect(binding(buildIntegratedFunctionalReasoningV0_1(withoutTarget, recursive.result, {})))
    .toEqual({ ...offer, roleBindingComparisons: [] });

  const altered = JSON.parse(JSON.stringify(payload));
  const alteredRow = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
    .result.integratedFunctionalReasoning.partialInvestigations.find(
      ({ operation }: { operation: string }) => operation === "STRUCTURED_WRITTEN_ROLE_BINDING",
    );
  alteredRow.roleBindingStatus = "COMPATIBLE";
  expect(binding(integratedReplay(altered))).toBeUndefined();
}, 40_000);

pinnedTest("distinguishes an exposed inflection pointer from an unresolved countable-object reading", async () => {
  const payload = await analyzeNative("SHUMËGJUHËSH");
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(recursive.input.sourceSenses).toEqual(expect.arrayContaining([
    expect.objectContaining({
      gloss: "indefinite ablative plural of gjuhë", writtenRoleSourceFeatures: expect.objectContaining({
        tags: expect.arrayContaining(["form-of"]),
      }),
    }),
  ]));
  const rows = integratedReplay(payload)?.partialInvestigations?.filter(
    ({ operation }) => operation === "STRUCTURED_WRITTEN_ROLE_BINDING",
  ) ?? [];
  expect(rows.flatMap(({ components }) => components.map(({ sourceMeaning }) => sourceMeaning)))
    .not.toContain("indefinite ablative plural of gjuhë");
  expect(rows).toEqual(expect.arrayContaining([expect.objectContaining({
    roleBindingStatus: "UNKNOWN", changedState: expect.stringContaining("Conditional relation:"),
    components: expect.arrayContaining([expect.objectContaining({ sourceMeaning: "bell clapper, clanger, tongue" })]),
  })]));
}, 40_000);

pinnedTest("rejects the source-marked uncountable activity before conditional composition", async () => {
  const payload = await analyzeNative("SHUMËNOT");
  const recursive = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const swimming = "en-not-sq-noun-fdYzrlK8";
  expect(recursive.input.sourceSenses).toEqual(expect.arrayContaining([expect.objectContaining({
    senseId: swimming, writtenRoleSourceFeatures: expect.objectContaining({ tags: ["uncountable"] }),
  })]));
  const bindings = integratedReplay(payload)?.partialInvestigations?.filter(
    ({ operation }) => operation === "STRUCTURED_WRITTEN_ROLE_BINDING",
  ) ?? [];
  expect(bindings.length).toBeGreaterThan(0);
  expect(bindings.flatMap(({ components }) => components.map(({ sourceReference }) => sourceReference?.senseId)))
    .not.toContain(swimming);
}, 40_000);

pinnedTest("compares both roles with an owned derivative descriptor after composition even without a whole-word sense", async () => {
  const payload = await analyzeNative("MITËDHËNËS");
  const reading = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(reading.result.wholeWordSenses).toEqual([]);
  const roleRows = (result: ReturnType<typeof integratedReplay>) =>
    result?.partialInvestigations?.filter(({ operation }) => operation === "STRUCTURED_WRITTEN_ROLE_BINDING") ?? [];
  const rows = roleRows(integratedReplay(payload));
  const shoot = rows.find(({ components }) => components[0]?.sourceMeaning === "shoot");
  const bribe = rows.find(({ components }) => components[0]?.sourceMeaning === "bribe");
  expect(rows).toHaveLength(2);
  expect(shoot).toMatchObject({ roleBindingStatus: "UNKNOWN", wholeWordStatus: "UNRESOLVED" });
  expect(shoot?.derivativeRoleComparison).toBeUndefined();
  expect(bribe).toMatchObject({
    roleBindingStatus: "UNKNOWN", wholeWordStatus: "UNRESOLVED", roleBindingComparisons: [],
    derivativeRoleComparison: {
      ownerRecordId: "kaikki-albanian-jsonl:word=dh%C3%ABn%C3%ABs:ordinal=1",
      ownerLocator: "jsonl://word/dh%C3%ABn%C3%ABs/match/1",
      assertion: {
        form: "mitëdhënës", relation: "SOURCE_DERIVED_FORM", sourceRelationAssertion: {
          assertionScope: "SOURCE_RECORD", sourceAssertionOrdinal: 1,
          sourceSenseId: null, sourceSenseOrdinal: null, sourceSenseIdentityStatus: "NOT_APPLICABLE",
        },
      },
      components: [
        { senseId: "en-mitë-sq-noun-~OBzJODn" }, { senseId: "en-dhënës-sq-noun-gf6FLXa~" },
      ],
    },
  });
  expect(reading.input.derivativeRoleComparisons).toEqual([bribe?.derivativeRoleComparison]);
  expect(JSON.stringify(payload)).not.toContain("bribe giver");
  expect(roleRows(integratedReplay(await analyzeNative("MITËDHËNËS")))).toEqual(rows);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(payload) }));
  expect(html).toContain("derivative descriptor provisionally supports both roles");
  expect(html).toContain("shoot");
  expect(html).toContain("Contextual applicability and whole-word alignment remain unresolved.");

  type Input = Parameters<typeof buildIntegratedFunctionalReasoningV0_1>[0];
  const base: Input = reading.input;
  const noWitness = { ...base, derivativeRoleComparisons: undefined };
  const compare = (descriptor: string, input = noWitness) => roleRows(
    buildIntegratedFunctionalReasoningV0_1(input, reading.result, { readDerivativeDescriptor: () => descriptor }),
  );
  const unchanged = rows.map(({ derivativeRoleComparison: witness, ...row }) => {
    void witness;
    return row;
  });
  expect(compare("bribe giver")).toEqual(rows);
  for (const descriptor of ["bribe", "giver", "giver bribe", "bribe maker", "ordinary bribe giver"]) {
    expect(compare(descriptor)).toEqual(unchanged);
  }
  const replaceAssertion = (
    transform: (relation: Input["sourceSenses"][number]["relatedForms"][number]) =>
      Input["sourceSenses"][number]["relatedForms"][number],
  ) => ({
    ...noWitness,
    sourceSenses: noWitness.sourceSenses.map((sense) => ({
      ...sense, relatedForms: sense.relatedForms.map((relation) =>
        relation.form === "mitëdhënës" ? transform(relation) : relation),
    })),
  });
  expect(compare("bribe giver", replaceAssertion((relation) => ({
    ...relation, form: "punëdhënës", entryLocator: "jsonl://word/pun%C3%ABdh%C3%ABn%C3%ABs",
  })))).toEqual(unchanged);
  expect(compare("bribe giver", replaceAssertion((relation) => ({
    ...relation, sourceRelationAssertion: { ...relation.sourceRelationAssertion, sourceSenseId: "altered" },
  })))).toEqual(unchanged);

  for (const change of ["owner", "ordinal", "target"] as const) {
    const altered = JSON.parse(JSON.stringify(payload));
    const [retained] = altered.motivationDiscoveryV0_2.albanianLexicalReading
      .recursiveFunctionalEmbryoDiscovery.input.derivativeRoleComparisons;
    if (change === "owner") retained.ownerRecordId = "altered";
    if (change === "ordinal") retained.assertion.sourceRelationAssertion.sourceAssertionOrdinal = 0;
    if (change === "target") retained.assertion.form = "punëdhënës";
    expect(roleRows(integratedReplay(altered))).toEqual([shoot]);
  }
}, 40_000);

pinnedTest("binds native activity-family alternatives to exact senses and rejects invalid replay rows locally", async () => {
  const body = await analyzeNative("CUNGIM");
  const recursive = body.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  const findings = (value: typeof body) => adaptAnalysisToTelemetryVM(value)
    .motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result;
  const observed = findings(body);
  const partials = observed?.integratedFunctionalReasoning?.partialInvestigations ?? [];
  expect(partials).toHaveLength(2);
  expect(observed?.alternatives).toHaveLength(12);
  expect(findings(JSON.parse(JSON.stringify(body)))).toEqual(observed);
  expect(partials).toEqual([
    expect.objectContaining({
      changedState: "The affected thing may become a stump.",
      unresolvedComponents: [{ span: { surface: "CUNG", start: 0, end: 4, reductionIds: [] }, meaning: null }],
      activityFamily: {
        target: expect.objectContaining({
          recordId: "kaikki-albanian-jsonl:word=cungim:ordinal=0", locator: "jsonl://word/cungim/match/0",
          senseId: "en-cungim-sq-noun-o1eyEwKL", glossOrdinal: 0,
        }),
        action: expect.objectContaining({
          form: "cungoj", senseId: "en-cungoj-sq-verb-ieBLbhRt", locator: "jsonl://word/cungoj/match/0",
        }),
        affix: expect.objectContaining({ form: "-im", senseId: "en--im-sq-article-ObUUJaF~" }),
        templateOrdinal: 0, actionClause: "to turn something into a stump",
        namedProcess: "turning something into a stump",
      },
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    }),
    expect.objectContaining({
      changedState: null,
      activityFamily: expect.objectContaining({
        target: expect.objectContaining({ senseId: "en-cungim-sq-noun-ufiSxSlo" }),
        action: expect.objectContaining({ senseId: "en-cungoj-sq-verb-A8D1sO4S" }),
      }),
    }),
  ]);
  expect(recursive.input.sourceSenses.some(({ form }: { form: string }) => form === "cungoj")).toBe(false);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(body) }));
  expect(html).toContain("The affected thing may become a stump.");
  expect(html).toContain("Lexical evidence for the activity family");
  expect(html).toContain("Exact written affix");

  const checkLocalRejection = (mutate: (copy: typeof recursive) => void) => {
    const changed = JSON.parse(JSON.stringify(body));
    mutate(changed.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery);
    const actual = findings(changed);
    expect(actual?.alternatives).toEqual(observed?.alternatives);
    expect(actual?.integratedFunctionalReasoning?.partialInvestigations).toEqual([partials[1]]);
  };
  checkLocalRejection(({ result }) => {
    result.integratedFunctionalReasoning.partialInvestigations[0].activityFamily.target.senseId =
      "en-cungim-sq-noun-ufiSxSlo";
  });
  checkLocalRejection(({ input }) => {
    const nomination = input.activityFamilyNominations[0];
    nomination.actions = nomination.actions.filter(({ senseId }: { senseId: string }) =>
      senseId !== "en-cungoj-sq-verb-ieBLbhRt");
  });
  checkLocalRejection(({ result }) => {
    result.integratedFunctionalReasoning.partialInvestigations[0].changedState = "The affected thing may vanish.";
  });

  const invalidShortForm = JSON.parse(JSON.stringify(body));
  invalidShortForm.motivationDiscoveryV0_2.albanianLexicalReading
    .recursiveFunctionalEmbryoDiscovery.input.shortFormEvidence = { nomination: "invalid" };
  expect(findings(invalidShortForm)).toEqual(observed);

  const stump = "en-cungoj-sq-verb-ieBLbhRt";
  const amputating = "en-cungoj-sq-verb-A8D1sO4S";
  for (const { incomplete, retained } of [
    { incomplete: [stump], retained: [partials[1]] },
    { incomplete: [amputating], retained: [partials[0]] },
    { incomplete: [stump, amputating], retained: [] },
  ]) {
    const changed = JSON.parse(JSON.stringify(body));
    const nominations = changed.motivationDiscoveryV0_2.albanianLexicalReading
      .recursiveFunctionalEmbryoDiscovery.input.activityFamilyNominations;
    const matched = new Set<string>();
    for (const { actions } of nominations) {
      for (const action of actions) {
        if (!incomplete.includes(action.senseId)) continue;
        matched.add(action.senseId);
        delete action.gloss;
      }
    }
    expect(matched).toEqual(new Set(incomplete));
    const actual = findings(changed);
    expect(actual?.alternatives).toEqual(observed?.alternatives);
    expect(actual?.integratedFunctionalReasoning?.partialInvestigations ?? []).toEqual(retained);
    expect(findings(JSON.parse(JSON.stringify(changed)))).toEqual(actual);
  }
}, 40_000);

pinnedTest("carries native activity-family growth through a recursive Null into Instrument", async () => {
  const body = await analyzeNative("XHUFKIM");
  const vm = adaptAnalysisToTelemetryVM(body);
  const result = vm.motivationDiscoveryV0_2?.value?.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result;
  expect(result?.status).toBe("NULL");
  expect(result?.integratedFunctionalReasoning?.partialInvestigations).toEqual([expect.objectContaining({
    changedState: "Cornsilk may develop in corn plants.",
    unresolvedComponents: [{ span: { surface: "XHUFK", start: 0, end: 5, reductionIds: [] }, meaning: null }],
    activityFamily: expect.objectContaining({
      target: expect.objectContaining({ senseId: "en-xhufkim-sq-noun-LbxXhPVu" }),
      action: expect.objectContaining({ form: "xhufkon", senseId: "en-xhufkon-sq-verb-YGfMzF-2" }),
      actionClause: "to grow cornsilk", namedProcess: "growing cornsilk (in corn plants)",
    }),
  })]);
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain("Cornsilk may develop in corn plants.");
  expect(html).toContain("en-xhufkon-sq-verb-YGfMzF-2");
}, 40_000);

pinnedTest.each([
  {
    word: "ALLE", base: "ALL", start: 0, end: 3, added: "E", addedStart: 3, addedEnd: 4,
    baseId: "en-all-sq-adj-0xG06cye", baseLocator: "jsonl://word/all/match/0", baseOrdinal: 0,
    targetId: "en-alle-sq-noun-N2my9GxE", targetLocator: "jsonl://word/alle/match/0",
    siblingId: "en-alle-sq-noun-9RYfXK6O", senseCount: 2,
    explanation: "The reported color quality can be retained as the named property",
    witness: null,
  },
  {
    word: "SHUL", base: "UL", start: 2, end: 4, added: "SH", addedStart: 0, addedEnd: 2,
    baseId: "en-ul-sq-verb-lLFOvimL", baseLocator: "jsonl://word/ul/match/0", baseOrdinal: 2,
    targetId: "en-shul-sq-adv-gA1MULNj", targetLocator: "jsonl://word/shul/match/1",
    siblingId: "en-shul-sq-noun-NORUpu~i", senseCount: 7,
    explanation: "The expansion may describe the resulting crooked orientation.",
    witness: "bend%2:35:00::",
  },
])("renders and replays the exact source-owned short-form relationship for $word", async ({
  word, base, start, end, added, addedStart, addedEnd, baseId, baseLocator, baseOrdinal,
  targetId, targetLocator, siblingId, senseCount, explanation, witness,
}) => {
  const payload = await analyzeNative(word);
  expect(payload.automaticFunctionalProposalV0_1.status).toBe("skipped_disabled");
  const server = payload.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  expect(server.result.metrics).toMatchObject({ structuralSpans: 3, candidateEdges: 1 });
  const alternatives = server.result.alternatives;
  expect(alternatives).toEqual([expect.objectContaining({
    status: "PARTIAL_CHAIN",
    explanation: expect.stringContaining(explanation),
    wholeWordSenses: [expect.objectContaining({ senseId: targetId })],
    unresolvedComponents: [{ span: { surface: added, start: addedStart, end: addedEnd, reductionIds: [] }, meaning: null }],
    steps: [expect.objectContaining({
      from: { surface: base, start, end, reductionIds: [] },
      to: { surface: word, start: 0, end: 4, reductionIds: [] },
      baseSense: expect.objectContaining({ senseId: baseId, locator: baseLocator, senseOrdinal: baseOrdinal, glossOrdinal: 0 }),
      expandedSense: expect.objectContaining({ senseId: targetId, locator: targetLocator, senseOrdinal: 0, glossOrdinal: 0 }),
      ...(witness ? { sourceReferences: expect.arrayContaining([
        expect.objectContaining({ senseId: witness, recordId: "01282617-v" }),
      ]) } : {}),
    })],
  })]);
  expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(server.input)?.alternatives).toEqual(alternatives);

  const vm = adaptAnalysisToTelemetryVM(payload);
  const read = (value: typeof vm) => value.motivationDiscoveryV0_2?.value?.albanianLexicalReading;
  const reading = read(vm);
  expect(reading?.recursiveFunctionalEmbryoDiscovery?.result.alternatives).toEqual(alternatives);
  expect(read(adaptAnalysisToTelemetryVM(JSON.parse(JSON.stringify(payload))))).toEqual(reading);
  expect(server.result.wholeWordSenses).toHaveLength(senseCount);
  expect(server.result.wholeWordSenses).toEqual(expect.arrayContaining([expect.objectContaining({ senseId: siblingId })]));
  const html = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  expect(html).toContain(explanation);
  expect(html).toContain(siblingId);
  if (witness) expect(html).toContain(witness);

  const ordinaryInput = { ...server.input };
  delete ordinaryInput.shortFormEvidence;
  const ordinaryCore = buildRecursiveFunctionalEmbryoDiscoveryV0_1(ordinaryInput)!;
  expect(ordinaryCore).toMatchObject({ status: "NULL", alternatives: [], metrics: { candidateEdges: 0 } });
  const ordinaryVoices = investigateRecursiveVoicesV0_1(ordinaryInput, ordinaryCore, server.voiceEvidence);
  expect(ordinaryVoices.investigations).toEqual([]);
  expect(server.result.voiceInvestigations.length).toBeGreaterThan(0);
  const ordinaryIntegrated = buildIntegratedFunctionalReasoningV0_1(ordinaryInput, ordinaryCore, {});
  const expectedOrdinary = projectNeutralInterpretationNodeV2({
    ...ordinaryCore, voiceInvestigations: ordinaryVoices.investigations,
    voiceInvestigationsTruncated: ordinaryVoices.truncated, integratedFunctionalReasoning: ordinaryIntegrated,
  });

  for (const change of ["omitted", "malformed", "locator", "reordered components", "span", "sibling", "derivation"]) {
    const copy = JSON.parse(JSON.stringify(payload));
    const discovery = copy.motivationDiscoveryV0_2;
    const recursive = discovery.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
    const { nomination } = recursive.input.shortFormEvidence;
    if (change === "omitted") delete recursive.input.shortFormEvidence;
    if (change === "malformed") nomination.templateOrdinal = "bad";
    if (change === "locator") nomination.locator = targetLocator.replace(/.$/u, "9");
    if (change === "reordered components") nomination.components.reverse();
    if (change === "span") recursive.input.shortFormEvidence.spans[1].end -= 1;
    if (change === "sibling") recursive.result.alternatives[0].steps[0].expandedSense.senseId = siblingId;
    if (change === "derivation") recursive.result.alternatives[0].explanation = "An unsupported functional explanation.";
    const replayed = read(adaptAnalysisToTelemetryVM(copy));
    expect(replayed?.recursiveFunctionalEmbryoDiscovery?.result.alternatives).toEqual([]);
    expect(replayed?.recursiveFunctionalEmbryoDiscovery?.result.wholeWordSenses).toEqual(server.result.wholeWordSenses);
    expect(replayed?.wholeWordContext?.senses).toHaveLength(senseCount);
    expect(replayed?.wholeWordContext).toEqual(reading?.wholeWordContext);
    expect(replayed?.recursiveFunctionalEmbryoDiscovery?.result).toEqual(expectedOrdinary);
    expect(read(adaptAnalysisToTelemetryVM(JSON.parse(JSON.stringify(copy))))).toEqual(replayed);
    if (change === "omitted" || change === "malformed") {
      const recoveredHtml = renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(copy) }));
      expect(recoveredHtml).not.toContain(explanation);
      expect(recoveredHtml).toContain(siblingId);
    }
  }

  const inconsistent = JSON.parse(JSON.stringify(payload));
  const inconsistentCore = inconsistent.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery;
  delete inconsistentCore.input.shortFormEvidence;
  inconsistentCore.result.inputForm = "OTHER";
  expect(read(adaptAnalysisToTelemetryVM(inconsistent))?.recursiveFunctionalEmbryoDiscovery).toBeUndefined();
}, 40_000);
