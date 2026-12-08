/** @jest-environment node */
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { POST } from "@/app/api/analyze-v2/route";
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
  const rows = instrumentRows(body);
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
  expect(instrumentRows(JSON.parse(JSON.stringify(body)))).toEqual(rows);
  expect(renderToStaticMarkup(createElement(InstrumentPanel, { vm: adaptAnalysisToTelemetryVM(body) })))
    .toContain("Comparative evidence for the expansion’s instrument role");
  const altered = JSON.parse(JSON.stringify(body));
  const supplied = altered.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery
    .result.integratedFunctionalReasoning.partialInvestigations.find(({ operation }: { operation: string }) =>
      operation === "EXPANSION_INSTRUMENT");
  supplied.expansionInstrument.comparison.senseId += "-altered";
  expect(instrumentRows(altered)).toHaveLength(0);
}, 40_000);

pinned.each(["ÇELIK", "KREHJE", "THELLOJ"])("abstains from an instrument role for %s", async (word) => {
  expect(instrumentRows(await analyze(word))).toHaveLength(0);
}, 40_000);

test.each(["A person who opens a lock.", "The act of opening a lock.", "A lock opened by a key."])(
  "does not treat an actor, event or affected entity as an explicitly intended tool: %s",
  (gloss) => expect(expansionInstrumentPurposeV0_1(gloss)).toBeNull(),
);
