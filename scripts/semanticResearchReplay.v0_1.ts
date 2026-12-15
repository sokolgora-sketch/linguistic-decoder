import { createHash } from "node:crypto";
import { z } from "zod";
import { tryParseJsonV0_2 } from "../src/shared/orchestrator/proposalParse.v0.2";
import { buildAutomaticFunctionalProposalContextV0_1 } from "../src/shared/orchestrator/automaticFunctionalCandidateProposal.v0.1";
import { verifySubscriptionResearchCandidatesV0_1 } from "../src/shared/verifier/verifyAutomaticFunctionalProposal.v0.1";

const sha256 = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const utterance = z.string().min(1);
const candidate = z.object({
  language: utterance,
  candidateExpression: utterance,
  embryos: z.array(z.object({ form: utterance, gloss: utterance }).strict()),
  semanticBridge: utterance,
  requiredTransforms: z.array(z.string()),
  functionalExplanation: utterance,
}).strict();
const envelope = z.object({ word: utterance, candidates: z.array(candidate) }).strict();
const span = z.object({ form: utterance, start: z.number().int().nonnegative(), end: z.number().int().positive() });
const unit = z.object({
  sourceId: utterance,
  spans: z.array(span),
  senses: z.array(z.object({ sourceSenseId: utterance.nullable() })).optional(),
  synsetId: utterance.optional(),
});
const context = z.object({
  surfaceVowelPath: z.array(z.enum(["A", "E", "I", "O", "U", "Y", "Ë"])),
  functionalVowelPath: z.array(z.enum(["A", "E", "I", "O", "U", "Y", "Ë"])),
  permittedTransforms: z.array(z.string()),
  explicitFunctionalNormalization: z.boolean(),
  modernFunctionalAuthorityPresent: z.boolean(),
});
const request = z.object({
  word: utterance,
  mode: z.enum(["open", "strict"]),
  taskInstructions: utterance,
  deterministicContext: context,
  componentEvidencePacket: z.object({ candidateUnits: z.array(unit) }),
});
const contractSchema = z.object({
  developerPrompt: utterance,
  taskInstructions: utterance,
  responseFormat: z.object({ json_schema: z.object({
    name: z.literal("open_instrument_functional_proposal_v0_1"), strict: z.literal(true),
  }) }),
});
const analysisSchema = z.object({ word: utterance, candidates: z.array(z.unknown()) }).passthrough();

type Artifact = { bytes: Buffer; expectedSha256: string };
type Input = {
  packet: Artifact;
  contract: Artifact;
  reply: Artifact;
  baseline: Artifact;
  expectedPayloadSha256: string;
  word: string;
  // Optional transcript metadata supplied by the caller. It does not attest to model identity.
  recordedModel?: string;
};

function readBoundArtifact(label: string, artifact: Artifact, maxBytes: number) {
  if (artifact.bytes.length > maxBytes) throw Error(label + "_SIZE_LIMIT");
  const hash = sha256(artifact.bytes);
  if (hash !== artifact.expectedSha256) throw Error(label + "_IDENTITY_MISMATCH");
  return hash;
}

// Use only from offline research tooling. The caller supplies independently retained digest pins.
export function importSemanticResearchReplyV0_1(input: Input) {
  const identities = {
    packet: readBoundArtifact("PACKET", input.packet, 512 * 1024),
    contract: readBoundArtifact("CONTRACT", input.contract, 32 * 1024),
    reply: readBoundArtifact("REPLY", input.reply, 64 * 1024),
    baseline: readBoundArtifact("BASELINE", input.baseline, 8 * 1024 * 1024),
  };
  const contract = contractSchema.parse(JSON.parse(input.contract.bytes.toString("utf8")));
  const markdown = input.packet.bytes.toString("utf8");
  const fence = String.fromCharCode(96).repeat(3);
  if (!markdown.includes(fence + "text\n" + contract.developerPrompt + "\n" + fence)) {
    throw Error("PACKET_PROMPT_MISMATCH");
  }
  const payloads = [...markdown.matchAll(new RegExp("^" + fence + "json\\n([\\s\\S]*?)\\n" + fence + "$", "gm"))]
    .map((match) => match[1]).filter((payload) => sha256(Buffer.from(payload)) === input.expectedPayloadSha256);
  if (payloads.length !== 1) throw Error("PACKET_PAYLOAD_IDENTITY_MISMATCH");
  const payload = request.parse(JSON.parse(payloads[0]));
  const replyText = input.reply.bytes.toString("utf8");
  // The retained output contract requires plain JSON. The API parser also accepts fenced prose.
  const strictJson: unknown = JSON.parse(replyText);
  const reply = envelope.parse(tryParseJsonV0_2(replyText) ?? strictJson);
  if (reply.candidates.length > 8) throw Error("REPLY_CANDIDATE_LIMIT");
  const baseline = analysisSchema.parse(JSON.parse(input.baseline.bytes.toString("utf8")));
  if ([payload.word, reply.word, baseline.word].some((word) => word !== input.word)) throw Error("EXACT_TARGET_MISMATCH");
  if (payload.taskInstructions !== contract.taskInstructions || baseline.mode !== payload.mode) {
    throw Error("PACKET_CONTEXT_MISMATCH");
  }
  const actualContext = buildAutomaticFunctionalProposalContextV0_1(baseline);
  for (const key of Object.keys(payload.deterministicContext) as (keyof typeof payload.deterministicContext)[]) {
    if (JSON.stringify(payload.deterministicContext[key]) !== JSON.stringify(actualContext[key])) {
      throw Error("PACKET_CONTEXT_MISMATCH");
    }
  }

  const points = [...input.word];
  const unitsByReference = new Map<string, (typeof unit._type)[]>();
  for (const row of payload.componentEvidencePacket.candidateUnits) {
    for (const written of row.spans) {
      if (written.end <= written.start || written.end > points.length ||
        points.slice(written.start, written.end).join("") !== written.form) throw Error("PACKET_SPAN_MISMATCH");
    }
    for (const ref of [row.sourceId, row.synsetId, ...(row.senses ?? []).map((sense) => sense.sourceSenseId)]) {
      if (!ref) continue;
      unitsByReference.set(ref, [...(unitsByReference.get(ref) ?? []), row]);
    }
  }

  const bindings = reply.candidates.map((row) => {
    const claimed = [...row.semanticBridge.matchAll(/([\p{Lu}\p{M}]+) \[(\d+),(\d+)\)/gu)].map((match) => ({
      form: match[1], start: Number(match[2]), end: Number(match[3]),
    }));
    const components = row.embryos.map((embryo) => claimed.filter((item) => item.form === embryo.form));
    const spanKey = (item: z.infer<typeof span>) => JSON.stringify([item.form, item.start, item.end]);
    const prose = [row.semanticBridge, row.functionalExplanation, ...row.embryos.map((embryo) => embryo.gloss)].join("\n");
    const citations = [...new Set(prose.match(/albanet-omw-sq-v0\.1:\d{8}-[nvars]:lemma=(?:%[0-9A-Fa-f]{2}|[\p{L}\p{M}'’-])+|kaikki-albanian-jsonl:(?:word=[^:\s)]+:ordinal=\d+)|en-[\p{L}\p{M}'’.~-]+-sq-[a-z]+-[A-Za-z0-9~_-]+/gu) ?? [])];
    const witnesses = citations.flatMap((citation) => (unitsByReference.get(citation) ?? []).flatMap((entry) => entry.spans));
    const bound = components.flat().sort((a, b) => a.start - b.start);
    const spansValid = claimed.every(({ form, start, end }) => start < end && end <= points.length &&
        points.slice(start, end).join("") === form) &&
      components.every((matches) => matches.length === 1) &&
      bound.every((item, index) => (!index || bound[index - 1].end <= item.start) &&
        witnesses.some((witness) => spanKey(item) === spanKey(witness)));
    const referencesValid = citations.length > 0 && citations.every((id) => unitsByReference.has(id));
    return { citations, claimed, bound, checks: [
      { id: "EXACT_PACKET_COMPONENT_SPANS", pass: spansValid, detail: "Written component intervals must be exact, non-overlapping and supported by cited packet evidence." },
      { id: "EXACT_PACKET_SOURCE_REFERENCES", pass: referencesValid, detail: "Explicit source identifiers must belong to this word's pinned packet." },
    ] };
  });
  const verification = verifySubscriptionResearchCandidatesV0_1(baseline, reply, bindings.map((binding) => binding.checks));
  const provenance = {
    origin: "subscription_research",
    authority: "exploratory_unreviewed",
    directProviderExecution: false,
    independentlyVerifiedModel: null,
    recordedModel: input.recordedModel ?? null,
    packetPayloadSha256: input.expectedPayloadSha256,
    developerPromptSha256: sha256(Buffer.from(contract.developerPrompt)),
    schema: contract.responseFormat.json_schema.name,
    word: input.word,
    identities,
  } as const;
  const candidates = verification.promotedCandidates.map((projected) => {
    const index = z.object({ proposalIndex: z.number() }).parse(projected.proposalVerificationV0_1).proposalIndex;
    const original = reply.candidates[index];
    const { citations, bound, claimed } = bindings[index];
    return {
      ...projected,
      semanticBridge: original.semanticBridge,
      functionalStatement: "Subscription research · exploratory. " + original.functionalExplanation,
      researchProvenance: { ...provenance, language: original.language, citations, bound, claimed },
    };
  });
  return {
    status: reply.candidates.length === 0 ? "ABSTAINED" : candidates.length ? "IMPORTED_PROPOSED" : "REJECTED",
    provenance,
    supplied: reply.candidates.length,
    baseline,
    verification,
    candidates,
  };
}


/** Renders the native Instrument once and reuses its Proposed card for each research alternative. */
export async function renderSemanticResearchReplayV0_1(result: ReturnType<typeof importSemanticResearchReplyV0_1>) {
  const [{ createElement }, { renderToStaticMarkup }, { adaptAnalysisToTelemetryVM },
    { InstrumentPanel }, { EmbryoExpansionContextCardV0_1 }] = await Promise.all([
    import("react"),
    import("react-dom/server"),
    import("../src/ui/instrument/contractAdapter"),
    import("../src/ui/instrument/InstrumentPanel"),
    import("../src/ui/instrument/sections/EmbryoExpansionContextCard.v0_1"),
  ]);
  const vm = adaptAnalysisToTelemetryVM(result.baseline);
  const native = renderToStaticMarkup(createElement(InstrumentPanel, { vm }));
  const cards = result.candidates.map((candidate) => {
    const proposed = adaptAnalysisToTelemetryVM({ ...result.baseline, candidates: [candidate] });
    return renderToStaticMarkup(createElement("section", null,
      createElement(EmbryoExpansionContextCardV0_1, { vm: proposed }),
      createElement("details", { style: { overflowWrap: "anywhere" } },
        createElement("summary", null, "Proposal reasoning and source references"),
        createElement("p", null, String(candidate.semanticBridge)),
      ),
    ));
  });
  return { native, cards };
}
