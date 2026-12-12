import { functionalFamilyEvidenceSchemaV0_1 } from "./automaticFunctionalExploration.contract.v0_1";
import { createHash } from "node:crypto";
import { z } from "zod";
import { INTERPRETATION_DECISION_POLICY_V0_1 } from "../openInstrument/interpretationDecisionPolicy.v0_1";
import { isSevenVoiceKey } from "../sevenVoiceOrderedViews.v0.1";

export const AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1 =
  "open-instrument.automatic-functional-partial-investigation.v0_1";

const text = (limit: number) => z.string().max(limit).refine((value) => value.trim().length > 0);
const word = text(128);
const language = text(64);
const digest = z.string().regex(/^[0-9a-f]{64}$/u);
const ref = text(128);

// Offsets are half-open Unicode code-point positions in the exact input.
const span = z.object({
  surface: word,
  start: z.number().int().nonnegative(),
  end: z.number().int().positive(),
}).strict();

const evidenceRow = z.object({
  ref,
  span,
  lexicalForm: word,
  binding: z.enum(["EXACT_WRITTEN_FORM", "NEARBY_LEXICAL_PROBE"]),
  source: z.object({
    family: text(128),
    snapshotSha256: digest.nullable(),
    recordId: text(512),
    senseId: text(256).nullable(),
    senseOrdinal: z.number().int().nonnegative().optional(),
    locator: text(512).nullable(),
    citationId: text(256).optional(),
    status: z.enum(["reviewed_accepted", "SOURCE_REPORTED"]),
    standaloneMeaning: text(1200),
  }).strict(),
}).strict();

const evidencePacket = z.object({
  word,
  language,
  components: z.array(evidenceRow).max(64),
  familyEvidence: z.array(functionalFamilyEvidenceSchemaV0_1).min(1).max(12).optional(),
}).strict();

const MAX_ALTERNATIVES = 24;
const proposalEnvelope = z.object({
  schemaVersion: z.literal(AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1),
  word,
  language,
  evidenceSha256: digest,
  alternatives: z.array(z.unknown()).max(MAX_ALTERNATIVES),
}).strict();

const alternative = z.object({
  components: z.array(z.object({
    span,
    evidenceRef: ref.optional(),
    hypothesizedFunction: text(600).nullable(),
  }).strict()).min(1).max(16),
  familyEvidenceRefs: z.array(ref).max(12).optional(),
  interaction: text(1000),
  affectedEntities: z.array(z.object({
    role: text(128),
    entity: text(400).nullable(),
  }).strict()).max(12),
  changedState: text(600).nullable(),
}).strict();

export type AutomaticFunctionalPartialEvidenceV0_1 = z.infer<typeof evidencePacket>;

type WrittenSpan = z.infer<typeof span>;
type BoundComponent = {
  span: WrittenSpan;
  hypothesizedFunction: string | null;
  evidence: z.infer<typeof evidenceRow> | null;
};

const mark = /^\p{M}$/u;

function matchesProperSpan(letters: string[], { start, end, surface }: WrittenSpan) {
  return start < end && end <= letters.length && end - start < letters.length &&
    !mark.test(letters[start] ?? "") && !mark.test(letters[end] ?? "") &&
    letters.slice(start, end).join("") === surface;
}

function compareText(a: string, b: string) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function prepareEvidence(input: unknown) {
  const parsed = evidencePacket.safeParse(input);
  if (!parsed.success) return null;
  const letters = [...parsed.data.word];
  const components = [...parsed.data.components].sort((a, b) => compareText(a.ref, b.ref));
  const byRef = new Map<string, z.infer<typeof evidenceRow>>();
  for (const row of components) {
    if (byRef.has(row.ref) || !matchesProperSpan(letters, row.span)) return null;
    if (row.binding === "EXACT_WRITTEN_FORM" &&
      row.lexicalForm.toLocaleLowerCase("sq-AL").normalize("NFC") !==
        row.span.surface.toLocaleLowerCase("sq-AL").normalize("NFC")) return null;
    byRef.set(row.ref, row);
  }
  const family = new Map<string, z.infer<typeof functionalFamilyEvidenceSchemaV0_1>>();
  for (const row of [...(parsed.data.familyEvidence ?? [])].sort((a, b) => compareText(a.ref, b.ref))) {
    if (byRef.has(row.ref) || family.has(row.ref)) return null;
    family.set(row.ref, row);
  }
  const sha256 = createHash("sha256").update(JSON.stringify({
    schemaVersion: AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1,
    ...parsed.data,
    components,
    ...(family.size ? { familyEvidence: [...family.values()] } : {}),
  })).digest("hex");
  return { word: parsed.data.word, language: parsed.data.language, letters, byRef, family, sha256 };
}

/** Compute the identity on the trusted side before the proposal is produced. */
export function identifyAutomaticFunctionalPartialEvidenceV0_1(evidence: unknown): string | null {
  return prepareEvidence(evidence)?.sha256 ?? null;
}

function writtenVoices(letters: string[]) {
  return letters.flatMap((letter, position) => {
    if (mark.test(letter)) return [];
    let end = position + 1;
    while (end < letters.length && mark.test(letters[end]!)) end++;
    const voice = letters.slice(position, end).join("").normalize("NFC").toLocaleUpperCase("sq-AL");
    return isSevenVoiceKey(voice) ? [{ voice, position }] : [];
  });
}

function validateAlternative(input: unknown, evidence: NonNullable<ReturnType<typeof prepareEvidence>>) {
  const parsed = alternative.safeParse(input);
  if (!parsed.success) return { reason: "INVALID_ALTERNATIVE" } as const;
  const { components, familyEvidenceRefs = [], ...hypothesis } = parsed.data;
  const familyEvidence = [...new Set(familyEvidenceRefs)].sort(compareText).flatMap((id) => {
    const entry = evidence.family.get(id);
    return entry ? [entry] : [];
  });
  if (familyEvidence.length !== familyEvidenceRefs.length) return { reason: "INVALID_FAMILY_REFERENCE" } as const;
  const bound: BoundComponent[] = [];
  const unresolvedComponents: Array<{ span: WrittenSpan; meaning: null }> = [];
  const addGap = (start: number, end: number) => {
    if (start < end) {
      unresolvedComponents.push({ span: { start, end, surface: evidence.letters.slice(start, end).join("") }, meaning: null });
    }
  };

  let cursor = 0;
  for (const component of components.sort((a, b) => a.span.start - b.span.start)) {
    const { span, hypothesizedFunction, evidenceRef } = component;
    if (!matchesProperSpan(evidence.letters, span) || span.start < cursor) {
      return { reason: "INVALID_COMPONENT_SPAN" } as const;
    }
    const row = evidenceRef === undefined ? null : evidence.byRef.get(evidenceRef);
    if (evidenceRef !== undefined &&
      (!row || row.span.start !== span.start || row.span.end !== span.end || row.span.surface !== span.surface)) {
      return { reason: "INVALID_EVIDENCE_REFERENCE" } as const;
    }
    addGap(cursor, span.start);
    if (hypothesizedFunction === null) unresolvedComponents.push({ span, meaning: null });
    bound.push({ span, hypothesizedFunction, evidence: row ?? null });
    cursor = span.end;
  }
  if (!bound.some(({ hypothesizedFunction }) => hypothesizedFunction !== null)) {
    return { reason: "NO_COMPONENT_HYPOTHESIS" } as const;
  }
  addGap(cursor, evidence.letters.length);
  return { row: { ...hypothesis, components: bound, unresolvedComponents,
    ...(familyEvidence.length ? { familyEvidence } : {}) } } as const;
}

/**
 * Validate structure and replay bindings against a trusted retained packet.
 * Generated prose remains a hypothesis even when its evidence binding is exact.
 */
export function validateAutomaticFunctionalPartialInvestigationV0_1(
  proposal: unknown,
  retainedEvidence: unknown,
) {
  const evidence = prepareEvidence(retainedEvidence);
  if (!evidence) return { status: "INVALID_EVIDENCE", result: null } as const;
  const parsed = proposalEnvelope.safeParse(proposal);
  if (!parsed.success) return { status: "INVALID_PROPOSAL", result: null } as const;
  const { word, language, evidenceSha256, alternatives } = parsed.data;
  if (word !== evidence.word || language !== evidence.language || evidenceSha256 !== evidence.sha256) {
    return { status: "EVIDENCE_MISMATCH", result: null } as const;
  }

  const rows = alternatives.map((row) => validateAlternative(row, evidence));
  const accepted = rows.flatMap((entry) => entry.row ? [[JSON.stringify(entry.row), entry.row] as const] : []);
  const rejectedRows = rows.flatMap((entry, index) => entry.reason ? [{ index, reason: entry.reason }] : []);
  const retained = [...new Map(accepted)].sort(([a], [b]) => compareText(a, b)).map(([, row]) => row);
  return {
    status: retained.length ? "RETAINED" : "NO_VALID_ALTERNATIVES",
    rejectedRows,
    result: retained.length ? {
      schemaVersion: AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1,
      word,
      language,
      evidenceSha256,
      origin: "AI_GENERATED",
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      wholeWordStatus: "UNRESOLVED",
      writtenVoices: writtenVoices(evidence.letters),
      alternatives: retained,
      noSingleWinner: true,
      userDecisionPosture: "user_decides",
      interpretationDecisionPolicy: INTERPRETATION_DECISION_POLICY_V0_1,
    } : null,
  } as const;
}
