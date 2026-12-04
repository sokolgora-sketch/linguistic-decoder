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
