import { createHash } from "node:crypto";
import { importSemanticResearchReplyV0_1 } from "../scripts/semanticResearchReplay.v0_1";
import {
  verifySubscriptionResearchCandidatesV0_1,
  type AutomaticFunctionalProposalVerificationCheckV0_1,
} from "../src/shared/verifier/verifyAutomaticFunctionalProposal.v0.1";

const digest = (value: Buffer) => createHash("sha256").update(value).digest("hex");
const artifact = (value: string) => {
  const bytes = Buffer.from(value);
  return { bytes, expectedSha256: digest(bytes) };
};
const word = "MIRË";
const candidate = {
  language: "sq",
  candidateExpression: "MIRË",
  embryos: [{ form: "MIRË", gloss: "good" }],
  semanticBridge: "MIRË [0,4) has an eligible witness (en-mirë-sq-adj-test).",
  requiredTransforms: [],
  functionalExplanation: "Exploratory property reading.",
};

function input(rows = [candidate]) {
  const payload = JSON.stringify({
    word,
    mode: "strict",
    taskInstructions: "Use the evidence.",
    deterministicContext: {
      surfaceVowelPath: ["I", "Ë"],
      functionalVowelPath: [],
      permittedTransforms: [],
      explicitFunctionalNormalization: false,
      modernFunctionalAuthorityPresent: false,
    },
    componentEvidencePacket: {
      candidateUnits: [{
        sourceId: "kaikki-albanian-jsonl:word=mir%C3%AB:ordinal=0",
        spans: [{ form: word, start: 0, end: 4 }],
        senses: [{ sourceSenseId: "en-mirë-sq-adj-test" }],
      }],
    },
  });
  const fence = String.fromCharCode(96).repeat(3);
  const block = (kind: string, text: string) => fence + kind + "\n" + text + "\n" + fence + "\n";
  return {
    packet: artifact(block("text", "Propose.") + block("json", payload)),
    contract: artifact(JSON.stringify({
      developerPrompt: "Propose.",
      taskInstructions: "Use the evidence.",
      responseFormat: { json_schema: { name: "open_instrument_functional_proposal_v0_1", strict: true } },
    })),
    expectedPayloadSha256: digest(Buffer.from(payload)),
    reply: artifact(JSON.stringify({ word, candidates: rows })),
    baseline: artifact(JSON.stringify({
      word, mode: "strict", candidates: [{ id: "native" }],
      evidence: { surfaceVowelsRaw: ["I", "Ë"] },
    })),
    word,
  };
}

test("retains different meanings for the same expression as unreviewed subscription proposals", () => {
  const request = input([candidate, { ...candidate, functionalExplanation: "Different conditional contribution." }]);
  const result = importSemanticResearchReplyV0_1(request);
  expect(result.status).toBe("IMPORTED_PROPOSED");
  expect(result.candidates).toHaveLength(2);
  expect(result.candidates[0]).toMatchObject({
    researchProvenance: { origin: "subscription_research", directProviderExecution: false, independentlyVerifiedModel: null },
  });
  expect(result.baseline.candidates).toEqual([{ id: "native" }]);
  expect(importSemanticResearchReplyV0_1(request)).toEqual(result);
});

test("fails closed on changed bytes, the wrong target, and malformed or extra-field replies", () => {
  const request = input();
  expect(() => importSemanticResearchReplyV0_1({
    ...request, packet: { ...request.packet, bytes: Buffer.from("changed") },
  })).toThrow("PACKET_IDENTITY_MISMATCH");
  expect(() => importSemanticResearchReplyV0_1({
    ...request, reply: { ...request.reply, bytes: Buffer.from("{}") },
  })).toThrow("REPLY_IDENTITY_MISMATCH");
  expect(() => importSemanticResearchReplyV0_1({ ...request, word: "MIRËS" })).toThrow("EXACT_TARGET_MISMATCH");
  expect(() => importSemanticResearchReplyV0_1({ ...request, reply: artifact("{") })).toThrow(SyntaxError);
  expect(() => importSemanticResearchReplyV0_1({ ...request, reply: artifact(JSON.stringify({
    word, candidates: [], provider: "openai_compat",
  })) })).toThrow();
});

test("preserves an independent valid alternative when evidence or production bounds fail", () => {
  const result = importSemanticResearchReplyV0_1(input([
    { ...candidate, semanticBridge: candidate.semanticBridge.replace("-test", "-missing") },
    { ...candidate, semanticBridge: candidate.semanticBridge + "x".repeat(1000) },
    { ...candidate, semanticBridge: candidate.semanticBridge.replace("[0,4)", "[1,4)") },
    candidate,
  ]));
  expect(result.candidates).toHaveLength(1);
  expect(result.verification.results.map((row) => row.classification)).toEqual([
    "rejected", "rejected", "rejected", "Proposed",
  ]);
  expect(result.verification.results[0].checks).toContainEqual(expect.objectContaining({
    id: "EXACT_PACKET_SOURCE_REFERENCES", pass: false,
  }));
  expect(result.verification.results[1].checks.some((check) => !check.pass && /bound/i.test(check.detail))).toBe(true);
  expect(result.verification.results[2].checks).toContainEqual(expect.objectContaining({
    id: "EXACT_PACKET_COMPONENT_SPANS", pass: false,
  }));
  expect(importSemanticResearchReplyV0_1(input([])).status).toBe("ABSTAINED");
});

const spanCheck = { id: "EXACT_PACKET_COMPONENT_SPANS", pass: true, detail: "Exact written components" };
const referenceCheck = { id: "EXACT_PACKET_SOURCE_REFERENCES", pass: true, detail: "Exact source references" };

const incompleteEvidence: Array<[string, AutomaticFunctionalProposalVerificationCheckV0_1[][]]> = [
  ["missing candidate checks", []],
  ["empty candidate checks", [[]]],
  ["missing span check", [[referenceCheck]]],
  ["missing reference check", [[spanCheck]]],
  ["failed span check", [[{ ...spanCheck, pass: false }, referenceCheck]]],
  ["failed reference check", [[spanCheck, { ...referenceCheck, pass: false }]]],
  ["duplicate span check", [[spanCheck, spanCheck, referenceCheck]]],
];

test.each(incompleteEvidence)("rejects research proposals with %s", (_description, checks) => {
  const { baseline } = importSemanticResearchReplyV0_1(input());
  const result = verifySubscriptionResearchCandidatesV0_1(baseline, { word, candidates: [candidate] }, checks);
  expect(result.results[0].classification).toBe("rejected");
  expect(result.promotedCandidates).toEqual([]);
  expect(result.results[0].checks).toEqual(expect.arrayContaining([
    expect.objectContaining({ id: expect.stringMatching(/^RESEARCH_PACKET_CHECK/), pass: false }),
  ]));
});
