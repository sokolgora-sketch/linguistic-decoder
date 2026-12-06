import { z } from "zod";
import { isInterpretationDecisionPolicyV0_1 } from "../openInstrument/interpretationDecisionPolicy.v0_1";
import { isSevenVoiceKey } from "../sevenVoiceOrderedViews.v0.1";

const span = z.object({
  surface: z.string().min(1).max(128),
  start: z.number().int().nonnegative(),
  end: z.number().int().positive(),
}).strict();

const source = z.object({
  family: z.string().min(1).max(128),
  snapshotSha256: z.string().regex(/^[a-f0-9]{64}$/u).nullable(),
  recordId: z.string().min(1).max(512),
  senseId: z.string().max(256).nullable(),
  senseOrdinal: z.number().int().nonnegative().optional(),
  locator: z.string().max(512).nullable(),
  citationId: z.string().max(256).optional(),
  status: z.enum(["SOURCE_REPORTED", "reviewed_accepted"]),
  standaloneMeaning: z.string().min(1).max(1200),
}).strict();

// Family evidence has a source owner but deliberately has no written span.
export const functionalFamilyEvidenceSchemaV0_1 = z.object({
  ref: z.string().regex(/^family-[1-9][0-9]*$/u),
  lexicalForm: z.string().min(1).max(128),
  source: source.extend({ senseId: z.string().min(1).max(256), status: z.literal("SOURCE_REPORTED") }),
  ownerRecordId: z.string().min(1).max(512),
  nominationSha256: z.string().regex(/^[a-f0-9]{64}$/u),
}).strict();

export const automaticFunctionalExplorationResultSchemaV0_1 = z.object({
  schemaVersion: z.literal("open-instrument.automatic-functional-partial-investigation.v0_1"),
  word: z.string().min(1).max(128),
  language: z.literal("sq"),
  evidenceSha256: z.string().regex(/^[a-f0-9]{64}$/u),
  origin: z.literal("AI_GENERATED"),
  claimStatus: z.literal("EXPLORATORY_FUNCTIONAL_HYPOTHESIS"),
  wholeWordStatus: z.literal("UNRESOLVED"),
  writtenVoices: z.array(z.object({
    voice: z.string().refine(isSevenVoiceKey),
    position: z.number().int().nonnegative(),
  }).strict()).max(128),
  alternatives: z.array(z.object({
    components: z.array(z.object({
      span,
      hypothesizedFunction: z.string().min(1).max(600).nullable(),
      evidence: z.object({
        ref: z.string().min(1).max(128),
        span,
        lexicalForm: z.string().min(1).max(128),
        binding: z.enum(["EXACT_WRITTEN_FORM", "NEARBY_LEXICAL_PROBE"]),
        source,
      }).strict().nullable(),
    }).strict()).min(1).max(16),
    unresolvedComponents: z.array(z.object({ span, meaning: z.null() }).strict()).max(33),
    familyEvidence: z.array(functionalFamilyEvidenceSchemaV0_1).min(1).max(12).optional(),
    interaction: z.string().min(1).max(1000),
    affectedEntities: z.array(z.object({
      role: z.string().min(1).max(128),
      entity: z.string().min(1).max(400).nullable(),
    }).strict()).max(12),
    changedState: z.string().min(1).max(600).nullable(),
  }).strict()).min(1).max(24),
  // V2 carries the decision policy in its neutral contract.
  noSingleWinner: z.literal(true).optional(),
  userDecisionPosture: z.literal("user_decides"),
  interpretationDecisionPolicy: z.custom(isInterpretationDecisionPolicyV0_1),
  evidenceLimitsReached: z.boolean(),
}).strict().superRefine((result, ctx) => {
  const letters = [...result.word];
  const validSpan = ({ start, end, surface }: z.infer<typeof span>) =>
    start < end && end <= letters.length && letters.slice(start, end).join("") === surface;
  for (const alternative of result.alternatives) {
    let end = 0;
    for (const component of alternative.components) {
      const written = component.span;
      const bound = component.evidence?.span;
      if (!validSpan(written) || written.start < end || written.end - written.start === letters.length ||
          (bound && (bound.start !== written.start || bound.end !== written.end || bound.surface !== written.surface))) {
        ctx.addIssue({ code: "custom", message: "Invalid written component binding" });
        return;
      }
      end = written.end;
    }
    if (!alternative.components.some(({ hypothesizedFunction }) => hypothesizedFunction?.trim()) ||
        !alternative.unresolvedComponents.every(({ span: unresolved }) => validSpan(unresolved))) {
      ctx.addIssue({ code: "custom", message: "Invalid partial investigation" });
      return;
    }
  }
});

export type AutomaticFunctionalExplorationResultV0_1 = z.infer<typeof automaticFunctionalExplorationResultSchemaV0_1>;
