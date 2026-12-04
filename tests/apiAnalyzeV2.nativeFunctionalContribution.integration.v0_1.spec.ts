import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import { InstrumentPanel } from "@/ui/instrument/InstrumentPanel";
import { POST } from "@/app/api/analyze-v2/route";
import { buildRecursiveFunctionalEmbryoDiscoveryV0_1 } from "@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";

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
