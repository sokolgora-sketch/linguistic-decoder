import type { AlbanianWholeWordContextV0_1 } from "./albanianWholeWordContext.v0_1";
import { extractAlbanianInstrumentPurposeV0_1 } from "./albanianAgentiveDefinitionAnalyzer.v0_1";
import { expansionInstrumentComparisonSchemaV0_1, matchExpansionInstrumentV0_1, type ExpansionInstrumentComparisonV0_1 } from "./expansionInstrumentEvidence.v0_1";
import { acquiredCausalEvidenceSchemaV0_1, bindAcquiredCausalRoleV0_1 } from "./acquiredFunctionalRelationship.v0_1";
import structuredKnowledgeData from "./functionalRelationshipKnowledge.v0_2.json";
import functionalKnowledgeData from "./functionalRelationshipKnowledge.v0_1.json";
import { analyzeStructuralInputV0_2 } from "../structuralHypothesisDiscovery.v0_2";
import { getSevenVoiceDoctrineFunctionalProfileV0_1, type DoctrineFunctionalProfileDatumV0_1 } from "./doctrineFunctionalProfile.v0_1";
import { isSevenVoiceKey, type SevenVoiceKey } from "../sevenVoiceOrderedViews.v0.1";
import { z } from "zod";
import { INTERPRETATION_DECISION_POLICY_V0_1 } from "./interpretationDecisionPolicy.v0_1";
import {
  ALBANET_SOURCE_FAMILY_ID_V0_1,
  ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1,
} from "./albanetSourceIdentity.v0_1";
import {
  buildGeneralizedFunctionalDiscoveryV0_1,
  generalizedDiscoveryInputSchemaV0_1, generalizedComparisonLemmasV0_1, generalizedSourceSenseSchemaV0_1,
  planGeneralizedFunctionalDiscoveryV0_1, type GeneralizedSourceSenseV0_1,
} from "./generalizedFunctionalDiscovery.v0_1";
import {
  buildIndependentFunctionalCompositionV0_1,
  independentCompositionInputSchemaV0_1,
  investigateLocalJointActivityV0_1,
} from "./independentFunctionalComposition.v0_1";
import {
  buildNativeDomainToAgentV0_1,
  nativeDomainToAgentReadingSchemaV0_1,
  nativeDomainToAgentSourceDerivedInputSchemaV0_1,
} from "./albanianNativeDomainToAgent.v0_1";
import {
  buildNativeCognitiveStateToContentV0_1,
  nativeCognitiveStateToContentReadingSchemaV0_1,
  nativeCognitiveStateToContentSourceInputSchemaV0_1,
} from "./nativeCognitiveStateToContent.v0_1";
import {
  buildNativeSeparativeEventToStateV0_1,
  nativeSeparativeEventToStateInputSchemaV0_1,
  nativeSeparativeEventToStateReadingSchemaV0_1,
  reviewedSeparativeEmbryosV0_1,
} from "./nativeSeparativeEventToState.v0_1";
import { matchDomainToAgentFramesV0_1, oewnAgentFrameSchemaV0_1, NATIVE_AGENT_OEWN_SHA256_V0_1,
  type OewnAgentFrameV0_1 } from "./albanianNativeDomainToAgent.v0_1";

const MAX_RECURSIVE_FORMS_V0_1 = 64;
const MAX_RECURSIVE_SPANS_V0_1 = 96;
const MAX_RECURSIVE_SOURCE_SENSES_V0_1 = 384;
const MAX_RECURSIVE_SENSES_PER_FORM_V0_1 = 24;
const MAX_RECURSIVE_EDGES_V0_1 = 4096;
const MAX_RECURSIVE_SENSE_PAIRS_V0_1 = 640;
const MAX_RECURSIVE_ALTERNATIVES_V0_1 = 12;
const MAX_THREE_STEP_ALTERNATIVES = 6;
const MAX_THREE_STEP_JOIN_CANDIDATES = 640;
export const THREE_STEP_RECURSIVE_REASONING_POLICY = "BOUNDED_THREE_TRANSITIONS" as const;
export const MIXED_SOURCE_RECURSIVE_REASONING_POLICY = "BOUNDED_MIXED_SOURCE_RETENTION" as const;
export const MAX_RECURSIVE_RELATED_FORMS_V0_1 = 24;
const MAX_SOURCE_GLOSS_LENGTH_V0_1 = 1200;
const MAX_COMPARISON_SENSES = 4;
export const MAX_RECURSIVE_CONTRIBUTION_UNITS_V0_1 = 3;
export const MAX_RECURSIVE_FAMILY_PAIRS_V0_1 = 8;

const text = z.string().min(1).max(MAX_SOURCE_GLOSS_LENGTH_V0_1);
const sourceRelationAssertionSchema = z.object({
  assertionScope: z.enum(["SOURCE_RECORD", "SOURCE_SENSE", "UNKNOWN_OR_NULL"]),
  sourceSenseId: z.string().max(240).nullable(),
  sourceSenseOrdinal: z.number().int().nonnegative().max(1000).nullable(),
  sourceSenseIdentityStatus: z.enum(["VERIFIED", "UNKNOWN_OR_NULL", "NOT_APPLICABLE"]),
  sourceAssertionOrdinal: z.number().int().nonnegative().max(10000).nullable(),
  reasonCodes: z.array(z.string().max(120)).max(24),
}).strict();
export const recursiveRelatedFormSchemaV0_1 = z.object({
  form: z.string().min(1).max(80),
  relation: z.enum(["SOURCE_RELATED_FORM", "SOURCE_DERIVED_FORM"]),
  entryLocator: z.string().min(1).max(640),
  sourceRelationAssertion: sourceRelationAssertionSchema,
}).strict();
const alternativeVerbAssertionSchema = recursiveRelatedFormSchemaV0_1.extend({
  relation: z.literal("SOURCE_ALTERNATIVE_FORM"),
});
const sourceReferenceSchema = z.object({
  family: z.enum(["Kaikki", "AlbaNet", "OEWN"]),
  form: z.string().min(1).max(80),
  partOfSpeech: z.string().max(32).nullable(),
  recordId: z.string().min(1).max(240),
  locator: z.string().min(1).max(640),
  senseId: z.string().max(240).nullable(),
  senseOrdinal: z.number().int().nonnegative().max(1000),
  glossOrdinal: z.number().int().nonnegative().max(1000),
  gloss: text,
  synonyms: z.array(z.string().min(1).max(240)).max(24),
  relatedForms: z.array(recursiveRelatedFormSchemaV0_1).max(MAX_RECURSIVE_RELATED_FORMS_V0_1),
  participleOf: z.string().regex(/^\p{L}{2,24}$/u).optional().catch(undefined),
  alternativeVerbAssertion: alternativeVerbAssertionSchema.optional().catch(undefined),
  writtenRoleSourceFeatures: z.object({
    tags: z.array(z.enum(["countable", "uncountable", "plural-only", "form-of", "alt-of"])).max(5),
    topics: z.array(z.string().min(1).max(120)).max(8),
  }).strict().optional(),
}).strict();

const linkedActivityEvidenceSchema = z.object({
  noun: sourceReferenceSchema,
  assertion: recursiveRelatedFormSchemaV0_1,
  verb: sourceReferenceSchema,
  expansion: recursiveRelatedFormSchemaV0_1.optional(),
}).strict();

export type LinkedActivityEvidenceV0_1 = z.infer<typeof linkedActivityEvidenceSchema>;

const reciprocalActivityEvidenceSchema = z.object({
  action: generalizedSourceSenseSchemaV0_1,
  comparedAction: generalizedSourceSenseSchemaV0_1,
  exchange: generalizedSourceSenseSchemaV0_1,
}).strict();

const relationalPointerEvidenceSchema = z.object({
  actions: z.array(sourceReferenceSchema).min(1).max(MAX_RECURSIVE_SENSES_PER_FORM_V0_1),
  comparisons: z.array(sourceReferenceSchema).min(1).max(16),
}).strict();
export type RelationalPointerEvidenceV0_1 = z.infer<typeof relationalPointerEvidenceSchema>;

const spanSchema = z.object({
  surface: z.string().min(1).max(80),
  start: z.number().int().nonnegative().max(80),
  end: z.number().int().positive().max(80),
  reductionIds: z.array(z.string().min(1).max(120)).max(12),
}).strict();

const comparisonPairSchema = z.object({
  base: z.array(sourceReferenceSchema).min(1).max(MAX_COMPARISON_SENSES),
  expanded: z.array(sourceReferenceSchema).min(1).max(MAX_COMPARISON_SENSES),
}).strict();

const familyComparisonSchema = z.object({
  unit: spanSchema,
  pairs: z.array(comparisonPairSchema).max(MAX_RECURSIVE_FAMILY_PAIRS_V0_1),
}).strict();

const passiveMorphologySchema = z.object({
  family: z.literal("OEWN"),
  lemma: z.string().regex(/^[a-z]{2,32}$/u),
  form: z.string().regex(/^[a-z]{2,30}en$/u),
  formOrdinal: z.number().int().min(0).max(7),
  locator: z.string().max(96),
}).strict().refine(({ lemma, form, formOrdinal, locator }) =>
  lemma !== form && locator === `oewn:2025:entries-${lemma[0]}.json#/${lemma}/v/form/${formOrdinal}`);

type PassiveMorphology = z.infer<typeof passiveMorphologySchema>;

const contextualConsequenceSchema = z.object({
  child: generalizedSourceSenseSchemaV0_1,
  parent: z.object({
    recordId: z.string().regex(/^\d{8}-n$/u),
    form: z.string().min(1).max(80),
    locator: z.string().max(160),
    gloss: text,
  }).strict().optional(),
}).strict().refine(({ child, parent }) => child.family === "OEWN" && child.partOfSpeech === "noun" &&
  validReference(child) && (!parent || (parent.recordId !== child.recordId &&
  parent.locator === `oewn:2025:${child.recordId}#hypernym/${parent.recordId}`)));

const relationshipRecordSchema = z.object({
  id: z.string().min(1).max(100),
  status: z.literal("EXPLORATORY_FUNCTIONAL_HYPOTHESIS"),
  targetGloss: text,
  comparison: z.object({
    lemma: z.string().min(1).max(80), senseId: z.string().min(1).max(100),
    recordId: z.string().regex(/^\d{8}-n$/u), gloss: text,
    parentRecordId: z.string().regex(/^\d{8}-n$/u).optional(),
    parentGloss: text.optional(),
  }).strict().refine(({ parentRecordId, parentGloss }) => Boolean(parentRecordId) === Boolean(parentGloss)),
  components: z.array(z.object({
    side: z.enum(["prefix", "suffix"]), gloss: text, role: text, contribution: text,
  }).strict()).min(1).max(2).refine((rows) => new Set(rows.map(({ side }) => side)).size === rows.length),
  assumption: text,
  interaction: text,
  changedState: text,
}).strict();

function uniqueKnowledge<T extends { id: string }>(rows: readonly unknown[], schema: z.ZodType<T>) {
  const records = new Map<string, T>();
  const duplicates = new Set<string>();
  for (const candidate of rows) {
    const parsed = schema.safeParse(candidate);
    if (!parsed.success) continue;
    if (records.has(parsed.data.id)) duplicates.add(parsed.data.id);
    records.set(parsed.data.id, parsed.data);
  }
  for (const duplicate of duplicates) records.delete(duplicate);
  return records;
}

const functionalKnowledge = uniqueKnowledge(functionalKnowledgeData, relationshipRecordSchema);
const knowledgeByGloss = new Map<string, z.infer<typeof relationshipRecordSchema>[]>();
for (const record of functionalKnowledge.values()) {
  const rows = knowledgeByGloss.get(record.targetGloss) ?? [];
  rows.push(record);
  knowledgeByGloss.set(record.targetGloss, rows);
}

const knowledgeState = z.object({ entity: text, state: text }).strict();
const writtenRoleFeatureSchema = z.object({
  field: z.enum(["tags", "topics"]),
  value: z.string().min(1).max(120),
}).strict();
const writtenRoleSchema = z.object({
  name: text,
  partOfSpeech: z.string().min(1).max(32),
  glosses: z.array(text).min(1).max(16).optional(),
  semanticEvidence: z.object({
    supports: z.array(writtenRoleFeatureSchema).max(8),
    conflicts: z.array(writtenRoleFeatureSchema).max(8),
  }).strict().optional(),
}).strict();
const structuredRecordSchema = z.object({
  id: z.string().min(1).max(100),
  version: z.literal("v0_2"),
  groundingId: z.string().min(1).max(100),
  status: z.literal("EXPLORATORY_FUNCTIONAL_HYPOTHESIS"),
  concept: text,
  participants: z.array(z.object({ id: text, label: text }).strict()).min(1).max(4),
  assumption: text,
  initial: knowledgeState,
  roleBinding: z.object({ left: writtenRoleSchema, right: writtenRoleSchema }).strict().optional(),
  application: z.object({
    condition: text,
    witness: generalizedSourceSenseSchemaV0_1.pick({
      form: true, recordId: true, locator: true, senseId: true, gloss: true,
    }),
  }).strict().optional(),
  relationships: z.array(z.object({
    id: text, actor: text, action: text, requires: knowledgeState, yields: knowledgeState,
  }).strict()).min(1).max(6),
  unresolved: text,
}).strict().refine(({ participants, initial, relationships, application, groundingId }) => {
  if (application && application.witness.senseId !== groundingId) return false;
  const ids = new Set(participants.map(({ id }) => id));
  return ids.size === participants.length && ids.has(initial.entity) &&
    new Set(relationships.map(({ id }) => id)).size === relationships.length &&
    relationships.every((edge) => ids.has(edge.actor) && ids.has(edge.requires.entity) && ids.has(edge.yields.entity));
});

const structuredKnowledge = uniqueKnowledge(structuredKnowledgeData, structuredRecordSchema);
const structuredByPrefix = new Map<string, z.infer<typeof structuredRecordSchema>[]>();
for (const record of structuredKnowledge.values()) {
  const anchor = functionalKnowledge.get(record.groundingId)?.components.find(({ side }) => side === "prefix");
  if (!anchor) continue;
  const key = anchor.gloss.trim().toLowerCase();
  const rows = structuredByPrefix.get(key) ?? [];
  rows.push(record);
  structuredByPrefix.set(key, rows);
}

const structuredByActionLemma = new Map<string, z.infer<typeof structuredRecordSchema>[]>();
for (const record of structuredKnowledge.values()) {
  const lemma = record.application?.witness.form;
  if (!lemma) continue;
  const rows = structuredByActionLemma.get(lemma) ?? [];
  rows.push(record);
  structuredByActionLemma.set(lemma, rows);
}
const MAX_WRITTEN_ROLE_RECORDS = 4;
const MAX_WRITTEN_ROLE_ROWS = 8;
const derivativeRoleComponentSchema = sourceReferenceSchema.omit({
  synonyms: true, relatedForms: true, participleOf: true, alternativeVerbAssertion: true, writtenRoleSourceFeatures: true,
});
const derivativeRoleComparisonSchema = z.object({
  ownerRecordId: text,
  ownerLocator: text,
  assertion: recursiveRelatedFormSchemaV0_1,
  components: z.tuple([derivativeRoleComponentSchema, derivativeRoleComponentSchema]),
}).strict();
type DerivativeRoleComparison = z.infer<typeof derivativeRoleComparisonSchema>;
// Apply the raw evidence caps before discarding incomplete sibling references.
const activityFamilyReferencesSchema = z.array(derivativeRoleComponentSchema.optional().catch(undefined)).min(1).max(8)
  .transform((references) => references.filter((reference) => reference !== undefined))
  .refine((references) => references.length > 0);
const activityFamilyNominationSchema = z.object({
  ownerRecordId: z.string().min(1).max(240),
  templateOrdinal: z.number().int().min(0).max(5),
  actions: activityFamilyReferencesSchema,
  affixes: activityFamilyReferencesSchema,
}).strict();
export type ActivityFamilyNominationV0_1 = z.infer<typeof activityFamilyNominationSchema>;

const purposeTextSpanSchema = z.object({
  text, start: z.number().int().nonnegative(), end: z.number().int().positive(),
}).strict();
const purposeObjectNominationSchema = z.object({
  noun: derivativeRoleComponentSchema,
  predicate: text,
  purposeSpan: purposeTextSpanSchema,
  objectSpan: purposeTextSpanSchema,
}).strict();
const instrumentPurposeObjectEvidenceSchema = purposeObjectNominationSchema.extend({
  inflectedNoun: derivativeRoleComponentSchema,
  inflection: z.object({
    relation: z.literal("INFLECTED_FORM_OF"),
    form: z.string().regex(/^\p{L}[\p{L}\p{M}]{0,23}$/u),
    sourceOrdinal: z.number().int().nonnegative(),
  }).strict(),
  lemma: derivativeRoleComponentSchema,
}).strict();
type InstrumentPurposeObjectEvidence = z.infer<typeof instrumentPurposeObjectEvidenceSchema>;

type ReadDerivativeDescriptor = (assertion: z.infer<typeof recursiveRelatedFormSchemaV0_1>) => string | undefined;
const writtenRoleKnowledge = [...structuredKnowledge.values()].filter(({ roleBinding }) => roleBinding);
const MAX_ACTION_KNOWLEDGE = 2;
const retainedActionKnowledgeSchema = z.object({
  record: structuredRecordSchema,
  witness: generalizedSourceSenseSchemaV0_1,
}).strict();

const retainedKnowledgeSchema = z.object({
  record: structuredRecordSchema,
  grounding: relationshipRecordSchema,
}).strict();
type RetainedKnowledge = z.infer<typeof retainedKnowledgeSchema>;


export type ContextualConsequenceV0_1 = z.infer<typeof contextualConsequenceSchema>;

const expansionRoleRelationSchema = z.object({
  field: z.enum(["event", "by_means_of"]),
  ownerSenseId: z.string().min(1).max(240),
  endpointSenseId: z.string().min(1).max(240),
  ordinal: z.number().int().min(0).max(7),
}).strict();
export type ExpansionRoleRelationV0_1 = z.infer<typeof expansionRoleRelationSchema>;
const expansionRoleEvidenceSchema = z.object({
  senses: z.array(generalizedSourceSenseSchemaV0_1).max(16),
  relations: z.array(expansionRoleRelationSchema).max(16),
}).strict();

const comparativeToolCitationSchema = z.object({
  ownerRecordId: z.string().min(1).max(240),
  ownerLocator: z.string().min(1).max(640),
  templateOrdinal: z.number().int().min(0).max(63),
  form: z.string().regex(/^\p{L}{2,24}$/u),
  lemma: z.string().regex(/^[a-z]+(?:[ -][a-z]+){0,2}$/u),
}).strict();
const comparativeToolEvidenceSchema = z.object({
  citation: comparativeToolCitationSchema,
  comparison: generalizedSourceSenseSchemaV0_1,
}).strict();

const shortFormNominationSchema = z.object({
  recordId: z.string().min(1).max(240),
  locator: z.string().min(1).max(640),
  templateOrdinal: z.number().int().min(0).max(24),
  components: z.tuple([z.string().min(1).max(5), z.string().min(1).max(5)]),
}).strict();
type ShortFormNomination = z.infer<typeof shortFormNominationSchema>;


const shortFormEvidenceSchema = z.object({
  nomination: shortFormNominationSchema,
  spans: z.array(spanSchema).length(3),
  baseSenses: z.array(sourceReferenceSchema).min(1).max(MAX_RECURSIVE_SENSES_PER_FORM_V0_1),
  comparisons: z.array(sourceReferenceSchema).max(16),
}).strict();

// Keep comparative readings outside the pool of written senses. Each nominated
// base has two complete gloss alternatives and at most eight readings per lookup.
// Keep the exact English records, including competing senses and raw qualifiers.
const featureSenseSchema = z.object({
  senseOrdinal: z.number().int().positive().max(16),
  sourceSenseId: z.string().min(1).max(240),
  senseId: z.string().min(1).max(640),
  glosses: z.array(text).min(1).max(8),
  raw_glosses: z.array(text).max(8).optional(),
  tags: z.array(text).max(16).optional(),
  raw_tags: z.array(text).max(16).optional(),
}).strict();
const featureRecordSchema = z.object({
  sourceFamilyId: z.literal("open-instrument.wiktionary-kaikki-english-lexical-sense.v0_1"),
  snapshotId: z.literal("open-instrument.wiktionary-kaikki-english-lexical-sense.snapshot.2026-10-03.v0_1"),
  recordOrdinal: z.number().int().nonnegative(),
  recordSha256: z.string().regex(/^[0-9a-f]{64}$/u),
  sourceRecordId: z.string().max(320),
  entryLocator: z.string().max(180),
  word: text, queryForm: text, lang: z.literal("English"), lang_code: z.literal("en"), pos: z.literal("noun"),
  senses: z.array(featureSenseSchema).min(1).max(16),
}).strict();
const featureRecordsSchema = z.array(featureRecordSchema).min(1).max(4);

export function projectReferenceFeatureRecordsV0_1(rows: readonly unknown[]) {
  const parsed = featureRecordsSchema.safeParse(rows);
  return parsed.success ? parsed.data : [];
}

const referenceFeatureSchema = z.object({
  comparison: generalizedSourceSenseSchemaV0_1,
  phrase: z.object({ text, start: z.number().int().nonnegative(), end: z.number().int().positive() }).strict(),
  surface: featureRecordsSchema,
  lemma: featureRecordsSchema.optional(),
}).strict();
type ReferenceFeature = z.infer<typeof referenceFeatureSchema>;

const propertyComparisonsSchema = z.array(z.object({
  referenceFeatures: z.array(referenceFeatureSchema).max(16).optional().catch(undefined),
  base: generalizedSourceSenseSchemaV0_1,
  span: spanSchema,
  archiveSha256: z.literal(NATIVE_AGENT_OEWN_SHA256_V0_1),
  lookups: z.array(z.object({
    lemma: z.string().regex(/^[a-z]{2,32}$/u),
    capped: z.boolean(),
    senses: z.array(generalizedSourceSenseSchemaV0_1).max(8),
  }).strict()).length(2),
}).strict()).max(2);

export const recursiveFunctionalEmbryoDiscoveryLocalInputSchemaV0_1 = z.object({
  propertyComparisons: propertyComparisonsSchema.optional().catch(undefined),
  shortFormEvidence: shortFormEvidenceSchema.optional().catch(undefined),
  word: z.string().min(2).max(24),
  spans: z.array(spanSchema).min(1).max(MAX_RECURSIVE_SPANS_V0_1),
  sourceSenses: z.array(sourceReferenceSchema).max(MAX_RECURSIVE_SOURCE_SENSES_V0_1),
  sourceLimitsReached: z.boolean(),
  reasoningPolicy: z.enum([THREE_STEP_RECURSIVE_REASONING_POLICY, MIXED_SOURCE_RECURSIVE_REASONING_POLICY]).optional(),
  nativeAlbanianPropertyTransformation: z.literal(true).optional(),
  contextualContributionApplicability: z.literal(true).optional(),
  relatedPropertyActions: z.array(sourceReferenceSchema).max(12).optional().catch(undefined),
  passiveResultMorphology: passiveMorphologySchema.optional().catch(undefined),
  contextualConsequences: z.array(contextualConsequenceSchema).max(16).optional().catch(undefined),
  expansionRoleEvidence: expansionRoleEvidenceSchema.optional().catch(undefined),
  linkedFamilySenses: z.array(sourceReferenceSchema).max(24).optional().catch(undefined),
  reciprocalActivityEvidence: reciprocalActivityEvidenceSchema.optional().catch(undefined),
  expansionInstrumentComparisons: z.array(expansionInstrumentComparisonSchemaV0_1).max(16).optional().catch(undefined),
  activityFamilyNominations: z.array(activityFamilyNominationSchema.optional().catch(undefined)).max(6)
    .transform((nominations) => nominations.filter((nomination) => nomination !== undefined))
    .optional().catch(undefined),
  instrumentPurposeObjectEvidence: instrumentPurposeObjectEvidenceSchema.optional().catch(undefined),
  comparativeToolEvidence: comparativeToolEvidenceSchema.optional().catch(undefined),
  acquiredCausalEvidence: z.array(acquiredCausalEvidenceSchemaV0_1).max(4).optional().catch(undefined),
  mappedCausalEvidence: z.array(acquiredCausalEvidenceSchemaV0_1).max(8).optional().catch(undefined),
  retainedFunctionalKnowledge: z.array(retainedKnowledgeSchema).max(4).optional().catch(undefined),
  retainedActionKnowledge: z.array(retainedActionKnowledgeSchema).max(MAX_ACTION_KNOWLEDGE).optional().catch(undefined),
  retainedWrittenRoleKnowledge: z.array(structuredRecordSchema).max(MAX_WRITTEN_ROLE_RECORDS).optional().catch(undefined),
  derivativeRoleComparisons: z.array(derivativeRoleComparisonSchema).max(MAX_WRITTEN_ROLE_ROWS).optional().catch(undefined),
}).strict();
export const recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1 =
  recursiveFunctionalEmbryoDiscoveryLocalInputSchemaV0_1.extend({
    familyComparisons: z.array(familyComparisonSchema).max(MAX_RECURSIVE_CONTRIBUTION_UNITS_V0_1).optional(),
    agentFrames: z.array(oewnAgentFrameSchemaV0_1).max(64).optional(),
  });

export type RecursiveFunctionalSourceSenseV0_1 = z.infer<typeof sourceReferenceSchema>;
export type RecursiveFunctionalSpanV0_1 = z.infer<typeof spanSchema>;
export type RecursiveFunctionalEmbryoDiscoveryInputV0_1 =
  z.infer<typeof recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1>;

export type RecursiveFunctionalSourceReferenceV0_1 = Readonly<{
  family: "Kaikki" | "AlbaNet" | "OEWN";
  form: string;
  partOfSpeech: string | null;
  recordId: string;
  locator: string;
  senseId: string | null;
  senseOrdinal: number;
  glossOrdinal: number;
  gloss: string;
}>;

type FunctionalContrast = Readonly<{
  base: RecursiveFunctionalSourceReferenceV0_1;
  expanded: RecursiveFunctionalSourceReferenceV0_1;
  retainedMeaning: readonly string[];
  functionalChange: string | null;
  agentFrames?: readonly OewnAgentFrameV0_1[];
}>;

type ContributionInvestigation = Readonly<{
  unit: RecursiveFunctionalSpanV0_1;
  base: RecursiveFunctionalSpanV0_1;
  baseMeaning: RecursiveFunctionalSourceReferenceV0_1;
  independentMeaning: null;
  contribution: string;
  applicability: "CONTEXT_SUPPORTED" | "SPECULATIVE_ANALOGY";
  explanation: string;
  observedTargetContrast: FunctionalContrast | null;
  supportingComparisons: readonly FunctionalContrast[];
  competingComparisons: readonly FunctionalContrast[];
  targetComparisons: readonly Readonly<{
    sense: RecursiveFunctionalSourceReferenceV0_1;
    compatibility: "COMPATIBLE" | "CONFLICTING" | "UNRESOLVED";
  }>[];
  claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS";
}>;

export type RecursiveFunctionalSourceRelationEvidenceV0_1 = Readonly<{
  family: "Kaikki";
  sourceForm: string;
  targetForm: string;
  relation: "SOURCE_RELATED_FORM" | "SOURCE_DERIVED_FORM";
  assertionScope: "SOURCE_RECORD" | "SOURCE_SENSE";
  sourceRecordId: string;
  sourceLocator: string;
  targetLocator: string;
  sourceSenseId: string | null;
  sourceSenseOrdinal: number | null;
  sourceAssertionOrdinal: number;
}>;

export type RecursiveFunctionalEmbryoStepV0_1 = Readonly<{
  from: RecursiveFunctionalSpanV0_1;
  to: RecursiveFunctionalSpanV0_1;
  transformation: string;
  explanation: string;
  baseSense: RecursiveFunctionalSourceReferenceV0_1;
  expandedSense: RecursiveFunctionalSourceReferenceV0_1;
  addedComponents: readonly Readonly<{
    span: RecursiveFunctionalSpanV0_1;
    sourceMeanings: readonly RecursiveFunctionalSourceReferenceV0_1[];
    sourceMeaningMatch: "EXACT_FORM" | "RELATED_AFFIX_FORM" | "UNKNOWN_OR_NULL";
    contributionHypothesis: string | null;
    independentMeaning: string | null;
  }>[];
  sourceReferences: readonly RecursiveFunctionalSourceReferenceV0_1[];
  sourceRelationEvidence: readonly RecursiveFunctionalSourceRelationEvidenceV0_1[];
  comparativeGrammarEvidence?: PassiveMorphology;
  senseRelationshipStatus: "SUPPORTED_EXPLORATORY" | "UNRESOLVED";
  claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS";
}>;

export type RecursiveFunctionalEmbryoAlternativeV0_1 = Readonly<{
  status: "COMPLETE_CHAIN" | "PARTIAL_CHAIN";
  claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS";
  steps: readonly RecursiveFunctionalEmbryoStepV0_1[];
  wholeWordSenses: readonly RecursiveFunctionalSourceReferenceV0_1[];
  explanation: string;
  unresolvedTransitions: readonly Readonly<{
    from: RecursiveFunctionalSpanV0_1;
    to: RecursiveFunctionalSpanV0_1;
    reason: string;
  }>[];
  unresolvedComponents: readonly Readonly<{
    span: RecursiveFunctionalSpanV0_1;
    meaning: null;
  }>[];
}>;

export type IntegratedFunctionalEvidenceOperationV0_1 =
  | "PREDICATE_ARGUMENT_COMPOSITION"
  | "DOMAIN_TO_AGENT_ROLE"
  | "COGNITIVE_STATE_TO_CONTENT"
  | "JOINT_PARTICIPATION"
  | "SEPARATIVE_EVENT_TO_STATE"
  | "GENERALIZED_FUNCTIONAL_DISCOVERY";

export type IntegratedFunctionalSmallerUnitV0_1 = Readonly<{
  span: RecursiveFunctionalSpanV0_1;
  role: string;
  sourceForm: string | null;
  sourceMeaning: string | null;
  sourceReference: RecursiveFunctionalSourceReferenceV0_1 | null;
  evidenceReference?: string | null;
  contributionHypothesis: string | null;
  evidenceScope: "SOURCE_REPORTED_COMPONENT" | "FUNCTIONAL_INFERENCE" | "CONTEXTUAL_VOICE_HYPOTHESIS";
  minimality: "SMALLER_THAN_WHOLE_WORD; MINIMALITY_UNRESOLVED";
  alternatives: readonly string[];
}>;

export type IntegratedFunctionalConnectionV0_1 = Readonly<{
  operation: IntegratedFunctionalEvidenceOperationV0_1;
  functionalBridgeStatus: "COMPATIBLE" | "UNRESOLVED";
  target: RecursiveFunctionalSourceReferenceV0_1;
  components: readonly Readonly<{
    span: RecursiveFunctionalSpanV0_1;
    role: string;
    sourceForm: string;
    sourceMeaning: string | null;
    sourceReference: RecursiveFunctionalSourceReferenceV0_1 | null;
    evidenceReference: string | null;
    contributionHypothesis: string | null;
  }>[];
  action: string | null;
  interaction: string | null;
  changedState: string | null;
  operationExplanation: string;
  recursiveRelationship: "STEP_AND_TARGET_SENSE_CONNECTED" | "TARGET_SENSE_SHARED" | "NO_RECURSIVE_TARGET_MATCH";
  recursiveExplanations: readonly string[];
  voiceHypotheses: readonly Readonly<{
    voice: SevenVoiceKey;
    sourcePosition: number;
    explanation: string;
  }>[];
  explanation: string;
  alternatives: readonly string[];
  claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS";
}>;

export type IntegratedFunctionalPartialInvestigationV0_1 = Readonly<{
  operation: "SEPARATIVE_EVENT_TO_STATE" | "JOINT_PARTICIPATION" | "ABSENCE_OF_POSSIBLE_ACTION" |
    "SOURCE_LINKED_RELATIONAL_ACTION" | "COMPARATIVE_CONTEXTUAL_CONSEQUENCE" | "ACQUIRED_CAUSAL_ROLE" |
    "EXPANSION_INSTRUMENT" | "RECIPROCAL_EXCHANGE" | "STRUCTURED_ACTION_KNOWLEDGE" | "STRUCTURED_WRITTEN_ROLE_BINDING" |
    "EXPANSION_ACTION_ROLE" | "SHARED_FUNCTIONAL_PROPERTY";
  sharedProperty?: Readonly<{
    target: RecursiveFunctionalSourceReferenceV0_1;
    targetSpan: RecursiveFunctionalSpanV0_1;
    propertyClause: string;
    annotation: Readonly<{ text: string; reference: string }>;
    comparison: Readonly<{
      index: number;
      expansion: string;
      link: Readonly<{ sourceForm: string; reference: string }>;
      reference: string;
    }>;
    grounding: Readonly<{
      comparison: GeneralizedSourceSenseV0_1;
      archiveSha256: string;
      lookupCapped: boolean;
      object: Readonly<{ text: string; start: number; end: number }>;
      referencePoint: Readonly<{ text: string; start: number; end: number }>;
      location: Readonly<{ text: string; start: number; end: number }>;
      inference: "EXTENSION_BEYOND_INTERMEDIATE_POINT";
      feature: NonNullable<ReturnType<typeof bindReferenceFeature>>;
    }>;
    relations: readonly RecursiveFunctionalSourceRelationEvidenceV0_1[];
  }>;
  expansionActionRole?: Readonly<{
    role: "EVENT" | "MEANS";
    expansion: RecursiveFunctionalSourceReferenceV0_1;
    comparison: RecursiveFunctionalSourceReferenceV0_1 | null;
    comparativeAction: RecursiveFunctionalSourceReferenceV0_1 | null;
    relation: ExpansionRoleRelationV0_1 | null;
    senseAlignment: null;
  }>;
  roleBindingStatus?: "COMPATIBLE" | "UNKNOWN";
  derivativeRoleComparison?: DerivativeRoleComparison;
  roleBindingComparisons?: readonly Readonly<{
    target: RecursiveFunctionalSourceReferenceV0_1;
    alignment: "UNRESOLVED";
    lexicalRelations: readonly Readonly<{
      component: RecursiveFunctionalSourceReferenceV0_1;
      owner: "COMPONENT" | "TARGET";
      assertion: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number];
    }>[];
  }>[];
  actionKnowledgeWitness?: GeneralizedSourceSenseV0_1;
  reciprocalExchange?: NonNullable<ReturnType<typeof investigateReciprocalExchange>>;
  relatedPropertyBridge?: Readonly<{
    action: RecursiveFunctionalSourceReferenceV0_1;
    target: RecursiveFunctionalSourceReferenceV0_1;
    assertion: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number];
    senseAlignment: null;
    participantContinuity: null;
  }>;
  activityFamily?: Readonly<{
    target: RecursiveFunctionalSourceReferenceV0_1;
    action: RecursiveFunctionalSourceReferenceV0_1;
    affix: RecursiveFunctionalSourceReferenceV0_1;
    templateOrdinal: number;
    actionClause: string;
    namedProcess: string;
  }>;
  instrumentPurposeParticipant?: InstrumentPurposeObjectEvidence;
  nativeInstrumentPurpose?: Readonly<{
    noun: RecursiveFunctionalSourceReferenceV0_1;
    purpose: NonNullable<ReturnType<typeof extractAlbanianInstrumentPurposeV0_1>>;
    inflection: RecursiveFunctionalSourceReferenceV0_1;
    actions: readonly RecursiveFunctionalSourceReferenceV0_1[];
    relation: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number];
  }>;
  expansionInstrument?: Readonly<{
    noun: RecursiveFunctionalSourceReferenceV0_1;
    comparison: ExpansionInstrumentComparisonV0_1;
    actionComparison?: ExpansionInstrumentComparisonV0_1;
    relation: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number];
  }>;
  acquiredCausalRole?: NonNullable<ReturnType<typeof bindAcquiredCausalRoleV0_1>>;
  mappedCausalAnchor?: Readonly<{
    ownerRecordId: string;
    ownerLocator: string;
    assertion: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number];
  }>;
  contextualConsequence?: ContextualConsequenceV0_1;
  knowledgeRecordId?: string;
  relationshipIds?: readonly string[];
  relationalPointerEvidence?: Readonly<{
    writtenAction: RecursiveFunctionalSpanV0_1;
    expansion: RecursiveFunctionalSpanV0_1;
    owner: RecursiveFunctionalSourceReferenceV0_1;
    assertion: z.infer<typeof alternativeVerbAssertionSchema>;
    action: RecursiveFunctionalSourceReferenceV0_1;
    target: RecursiveFunctionalSourceReferenceV0_1;
    comparison: RecursiveFunctionalSourceReferenceV0_1;
  }>;
  linkedActivityEvidence?: Readonly<{
    noun: RecursiveFunctionalSourceReferenceV0_1;
    assertion: LinkedActivityEvidenceV0_1["assertion"];
    verb: RecursiveFunctionalSourceReferenceV0_1;
    expansion?: LinkedActivityEvidenceV0_1["expansion"];
  }>;
  relatedActionEvidence?: Readonly<{
    binding: "NEARBY_LEXICAL_PROBE";
    owner: RecursiveFunctionalSourceReferenceV0_1;
    assertion: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number];
    verb: RecursiveFunctionalSourceReferenceV0_1;
  }>;
  relatedPossibilityEvidence?: Readonly<{
    derivedForm: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number];
    citedForm: string;
    citations: readonly RecursiveFunctionalSourceReferenceV0_1[];
    affix: RecursiveFunctionalSourceReferenceV0_1;
  }>;
  components: readonly (IntegratedComponentDraftV0_1 & Readonly<{
    sourceStatus: "reviewed_accepted" | "SOURCE_REPORTED";
    binding: "EXACT_WRITTEN_FORM" | "NEARBY_LEXICAL_PROBE" | "CITED_COMPARATIVE_FORM";
  }>)[];
  writtenVoices: readonly Readonly<{ voice: SevenVoiceKey; position: number }>[];
  unresolvedComponents: RecursiveFunctionalEmbryoAlternativeV0_1["unresolvedComponents"];
  interaction: string;
  changedState: string | null;
  wholeWordStatus: "UNRESOLVED";
  claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS";
}>;

export type IntegratedFunctionalReasoningV0_1 = Readonly<{
  schemaVersion: "open-instrument.integrated-functional-reasoning.v0_1";
  inputForm: string;
  status: "SUPPORTED" | "NULL";
  connections: readonly IntegratedFunctionalConnectionV0_1[];
  smallerUnitInvestigations: readonly IntegratedFunctionalSmallerUnitV0_1[];
  partialInvestigations?: readonly IntegratedFunctionalPartialInvestigationV0_1[];
  noSingleWinner: true;
  userDecisionPosture: "user_decides";
  interpretationDecisionPolicy: typeof INTERPRETATION_DECISION_POLICY_V0_1;
  automaticInterpretationSelection: "DISABLED";
  reasonCodes: readonly string[];
}>;

export type RecursiveFunctionalEmbryoDiscoveryV0_1 = Readonly<{
  schemaVersion: "open-instrument.recursive-functional-embryo-discovery.v0_1";
  inputForm: string;
  status: "SUPPORTED" | "NULL";
  alternatives: readonly RecursiveFunctionalEmbryoAlternativeV0_1[];
  wholeWordSenses: readonly RecursiveFunctionalSourceReferenceV0_1[];
  contributionInvestigations?: readonly ContributionInvestigation[];
  voiceInvestigations?: readonly ContextualVoiceInvestigationV0_1[];
  voiceInvestigationsTruncated?: boolean;
  integratedFunctionalReasoning?: IntegratedFunctionalReasoningV0_1;
  metrics: Readonly<{
    structuralSpans: number;
    candidateEdges: number;
    sensePairsCompared: number;
    sourceSenseCount: number;
    sourceLimitsReached: boolean;
    searchDepth: 2 | 3;
  }>;
  noSingleWinner: true;
  userDecisionPosture: "user_decides";
  automaticInterpretationSelection: "DISABLED";
  reasonCodes: readonly string[];
}>;

type PlannedEdgeV0_1 = Readonly<{
  base: RecursiveFunctionalSpanV0_1;
  expanded: RecursiveFunctionalSpanV0_1;
}>;

export type RecursiveFunctionalEmbryoPlanV0_1 = Readonly<{
  spans: readonly RecursiveFunctionalSpanV0_1[];
  lookupForms: readonly string[];
  edges: readonly PlannedEdgeV0_1[];
  capped: boolean;
}>;

const normalized = (value: string) => value.normalize("NFC").trim().toLocaleLowerCase("sq-AL");
const spanKey = (span: Readonly<{ start: number; end: number }>) => span.start + ":" + span.end;

function shortFormPlan(word: string, nomination: ShortFormNomination): RecursiveFunctionalEmbryoPlanV0_1 | null {
  const points = Array.from(word);
  if (points.length !== 4 || !/^\p{Script=Latin}{4}$/u.test(word) ||
    word !== word.normalize("NFC")) return null;
  const structural = analyzeStructuralInputV0_2(word);
  const graphemes = structural.inputGraphemes;
  if (structural.analysisStatus !== "analyzed" || graphemes.length !== 3 ||
    graphemes[2]?.sourceSpan.end !== points.length) return null;
  const [left, right] = nomination.components;
  if (!/^\p{L}+-?$/u.test(left) || !/^-?\p{L}+$/u.test(right) ||
    !validKaikkiRecordReference(normalized(word), nomination.recordId, nomination.locator)) return null;
  const leftBody = left.replace(/-$/u, "");
  const rightBody = right.replace(/^-/u, "");
  const cut = Array.from(leftBody).length;
  const after = points.slice(cut).join("");
  const before = points.slice(0, cut).join("");
  if (normalized(leftBody) !== normalized(before) || normalized(rightBody) !== normalized(after)) return null;
  const boundary = graphemes.findIndex(({ sourceSpan }) => sourceSpan.end === cut);
  if (boundary !== 0 && boundary !== 1) return null;
  const prefix = { surface: before, start: 0, end: cut, reductionIds: [] };
  const suffix = { surface: after, start: cut, end: points.length, reductionIds: [] };
  const root = { surface: word, start: 0, end: points.length, reductionIds: [] };
  const base = boundary === 1 ? prefix : suffix;
  const baseReference = boundary === 1 ? left : right;
  if (baseReference.includes("-")) return null;
  return { spans: [root, prefix, suffix], edges: [{ base, expanded: root }], lookupForms: [normalized(base.surface)], capped: false };
}

const shortFormFactSchema = z.object({
  form: z.string().max(24),
  sourceRecordId: z.string(),
  entryLocator: z.string(),
  etymologyText: z.string().max(400),
  etymologyTemplates: z.array(z.object({
    name: z.string(), args: z.record(z.string()), expansion: z.string(),
  })).max(24),
  etymologyLinks: z.array(z.object({ sourceForm: z.string(), reference: z.string() })).max(2),
});

/** Reuse projected source arguments and exact link identities, with a narrower claim than the component reader. */
export function nominateSourceLinkedShortFormV0_1(word: string, facts: readonly unknown[]) {
  if (Array.from(word).length !== 4 || analyzeStructuralInputV0_2(word).inputGraphemes.length !== 3) return undefined;
  const nominations: ShortFormNomination[] = [];
  for (const fact of facts) {
    const parsed = shortFormFactSchema.safeParse(fact);
    if (!parsed.success) continue;
    const { form, sourceRecordId, entryLocator, etymologyText, etymologyTemplates, etymologyLinks } = parsed.data;
    if (form !== normalized(word)) continue;
    const assertions = etymologyTemplates.map((template, ordinal) => ({ template, ordinal })).filter(({ template }) =>
      !(template.name === "etymid" && template.expansion === "" && template.args["1"] === "sq"));
    if (assertions.length !== 1) continue;
    const { template, ordinal } = assertions[0]!;
    const { args, expansion, name } = template;
    if (!["af", "suffix", "prefix", "compound"].includes(name) || args["1"] !== "sq" ||
      Object.keys(args).some((key) => !["1", "2", "3", "4", "t1", "t2"].includes(key)) ||
      (args["4"] !== undefined && args["4"] !== "") || !args["2"] || !args["3"]) continue;
    const components: [string, string] = [args["2"], args["3"]];
    const expected = components.map((component, index) => {
      const annotation = args["t" + (index + 1)];
      return annotation ? `${component} (“${annotation}”)` : component;
    }).join(" + ");
    if (expansion !== expected || etymologyText !== "From " + expected + "." ||
      etymologyLinks.length !== 2 || components.some((component, index) =>
        etymologyLinks[index]?.sourceForm !== component ||
        etymologyLinks[index]?.reference !== component + "#Albanian")) continue;
    const nomination = shortFormNominationSchema.safeParse({
      recordId: sourceRecordId, locator: entryLocator, templateOrdinal: ordinal, components,
    });
    if (nomination.success && shortFormPlan(word, nomination.data)) nominations.push(nomination.data);
  }
  return nominations.length === 1 ? nominations[0] : undefined;
}

export function planRecursiveFunctionalEmbryoDiscoveryV0_1(
  word: string,
  nomination?: ShortFormNomination,
): RecursiveFunctionalEmbryoPlanV0_1 | null {
  const generalized = planGeneralizedFunctionalDiscoveryV0_1(word);
  if (!generalized) {
    const points = [...word.normalize("NFC")];
    if (points.length < 2 || points.length > 6 || !/^\p{Script=Latin}+$/u.test(word)) return null;
    const structure = analyzeStructuralInputV0_2(word);
    if (structure.analysisStatus !== "analyzed" || structure.inputGraphemes.length > 3) return null;
    if (nomination) return shortFormPlan(word, nomination);
    return { spans: [{ surface: points.join(""), start: 0, end: points.length, reductionIds: [] }],
      lookupForms: [normalized(word)], edges: [], capped: false };
  }
  const byPosition = new Map<string, RecursiveFunctionalSpanV0_1>();
  const componentRanges = new Map<string, Readonly<{ start: number; end: number }>>();
  const addSpan = (candidate: Readonly<{
    surface: string;
    start: number;
    end: number;
    reductionIds?: readonly string[];
  }>) => {
    const key = candidate.start + ":" + candidate.end;
    const prior = byPosition.get(key);
    const reductionIds = [...new Set([...(prior?.reductionIds ?? []), ...(candidate.reductionIds ?? [])])].sort();
    byPosition.set(key, {
      surface: candidate.surface,
      start: candidate.start,
      end: candidate.end,
      reductionIds,
    });
  };
  const points = Array.from(word.normalize("NFC"));
  addSpan({ surface: word, start: 0, end: points.length });
  for (const split of generalized.splits) {
    for (const part of split) {
      addSpan(part.span);
      componentRanges.set(part.span.start + ":" + part.span.end, part.span);
      for (const smaller of part.smaller) addSpan(smaller);
    }
  }
  componentRanges.set("0:" + points.length, { start: 0, end: points.length });
  const primarySpans = [...byPosition.values()]
    .sort((a, b) => a.start - b.start || b.end - a.end || a.surface.localeCompare(b.surface));
  const primaryKeys = new Set(primarySpans.map((span) => span.start + ":" + span.end));
  const nestedSpans = new Map<string, RecursiveFunctionalSpanV0_1>();
  for (const range of componentRanges.values()) {
    const boundaries = generalized.boundaries.filter((point) => point >= range.start && point <= range.end);
    for (const start of boundaries) {
      for (const end of boundaries) {
        if (end - start < 2) continue;
        if (start === range.start && end === range.end) continue;
        const key = start + ":" + end;
        if (primaryKeys.has(key) || nestedSpans.has(key)) continue;
        nestedSpans.set(key, {
          surface: points.slice(start, end).join(""), start, end, reductionIds: [],
        });
      }
    }
  }
  const nested = [...nestedSpans.values()].sort((a, b) =>
    (b.end - b.start) - (a.end - a.start) || a.start - b.start || a.end - b.end);
  const allSpans = [...primarySpans, ...nested];
  const spans = allSpans.slice(0, MAX_RECURSIVE_SPANS_V0_1);
  const wordLength = points.length;
  const affixAliases = [...new Set(spans
    .filter((span) => span.end === wordLength && span.start > 0 &&
      Array.from(span.surface).length >= 2 && Array.from(span.surface).length <= 6)
    .sort((a, b) => Array.from(b.surface).length - Array.from(a.surface).length || a.start - b.start)
    .map(({ surface }) => "-" + normalized(surface)))].slice(0, 8);
  const primaryForms = [...new Set(spans.slice(0, primarySpans.length).map(({ surface }) => normalized(surface)))];
  const nestedForms = [...new Set(spans.slice(primarySpans.length).map(({ surface }) => normalized(surface)))];
  const reservedPrimaryForms = primaryForms.slice(0, MAX_RECURSIVE_FORMS_V0_1 - affixAliases.length);
  const lookupForms = [...new Set([
    ...reservedPrimaryForms,
    ...affixAliases,
    ...primaryForms.slice(reservedPrimaryForms.length),
    ...nestedForms,
  ])];
  const edges = spans.flatMap((base) => spans.flatMap((expanded) => {
    const baseLength = base.end - base.start;
    const expandedLength = expanded.end - expanded.start;
    if (baseLength < 2 || expandedLength <= baseLength ||
      base.start < expanded.start || base.end > expanded.end) return [];
    const expected = points.slice(expanded.start, expanded.end).join("");
    const baseText = points.slice(base.start, base.end).join("");
    if (normalized(expected) !== normalized(expanded.surface) || normalized(baseText) !== normalized(base.surface)) return [];
    return [{ base, expanded }];
  })).sort((a, b) =>
    ((a.expanded.end - a.expanded.start) - (a.base.end - a.base.start)) -
      ((b.expanded.end - b.expanded.start) - (b.base.end - b.base.start)) ||
    (a.expanded.end - a.expanded.start) - (b.expanded.end - b.expanded.start) ||
    a.base.start - b.base.start || a.base.end - b.base.end,
  );
  const capped = lookupForms.length > MAX_RECURSIVE_FORMS_V0_1 ||
    allSpans.length > MAX_RECURSIVE_SPANS_V0_1 || edges.length > MAX_RECURSIVE_EDGES_V0_1;
  return {
    spans,
    lookupForms: lookupForms.slice(0, MAX_RECURSIVE_FORMS_V0_1),
    edges: edges.slice(0, MAX_RECURSIVE_EDGES_V0_1),
    capped,
  };
}

function sourceSenseKey(source: RecursiveFunctionalSourceReferenceV0_1) {
  return [
    source.family, source.recordId, source.locator, source.form, source.senseId,
    source.senseOrdinal, source.glossOrdinal,
  ].join("|");
}

function sameSourceSense(
  left: RecursiveFunctionalSourceSenseV0_1,
  right: RecursiveFunctionalSourceSenseV0_1,
) {
  return sourceSenseKey(left) === sourceSenseKey(right);
}

export function relatedAssertionIsWellFormed(
  source: RecursiveFunctionalSourceSenseV0_1,
  related: Omit<RecursiveFunctionalSourceSenseV0_1["relatedForms"][number], "relation">,
) {
  if (source.family !== "Kaikki" || related.entryLocator !== "jsonl://word/" + encodeURIComponent(related.form)) return false;
  const assertion = related.sourceRelationAssertion;
  if (assertion.assertionScope === "SOURCE_RECORD") {
    return assertion.sourceSenseId === null && assertion.sourceSenseOrdinal === null &&
      assertion.sourceSenseIdentityStatus === "NOT_APPLICABLE" &&
      assertion.sourceAssertionOrdinal !== null;
  }
  if (assertion.assertionScope === "SOURCE_SENSE") {
    return (assertion.sourceSenseIdentityStatus === "VERIFIED"
      ? assertion.sourceSenseId !== null
      : assertion.sourceSenseIdentityStatus === "UNKNOWN_OR_NULL") &&
      assertion.sourceSenseId === source.senseId &&
      assertion.sourceSenseOrdinal === source.senseOrdinal &&
      assertion.sourceAssertionOrdinal !== null;
  }
  return assertion.sourceSenseIdentityStatus === "UNKNOWN_OR_NULL" &&
    assertion.sourceSenseId === null && assertion.sourceSenseOrdinal === null;
}

function linkedActivityAction(nounGloss: string, verbGloss: string): string | undefined {
  const noun = nounGloss.trim().toLowerCase();
  const ending = ["ation", "ition", "ion", "ment", "ing"].find((suffix) => noun.endsWith(suffix));
  const stem = ending ? noun.slice(0, -ending.length) : "";
  // The relation nominates the verb, while an overt action nominalization
  // corroborates the selected sense. Neither witness is sufficient alone.
  if (!/^[a-z]{4,}$/u.test(stem) || /\b(?:not|never|without|only|figuratively|form of)\b/iu.test(verbGloss)) return undefined;
  const clauses = verbGloss.trim().toLowerCase().split(/,\s*/u);
  if (!clauses[0]?.startsWith("to ")) return undefined;
  return clauses.map((clause) => clause.replace(/^to /u, ""))
    .find((clause) => /^[a-z]{4,}$/u.test(clause) && (clause === stem || clause === stem + "e"));
}

export function validatedLinkedActivityV0_1(value: unknown) {
  const parsed = linkedActivityEvidenceSchema.safeParse(value);
  if (!parsed.success) return null;
  const { noun, verb, assertion, expansion } = parsed.data;
  if (noun.family !== "Kaikki" || verb.family !== "Kaikki" || noun.partOfSpeech !== "noun" || verb.partOfSpeech !== "verb" ||
      !noun.senseId || !verb.senseId || !validReference(noun) || !validReference(verb) ||
      assertion.relation !== "SOURCE_DERIVED_FORM" || !relatedAssertionIsWellFormed(noun, assertion) ||
      (assertion.sourceRelationAssertion.assertionScope !== "SOURCE_RECORD" &&
        assertion.sourceRelationAssertion.sourceSenseIdentityStatus !== "VERIFIED") ||
      !noun.relatedForms.some((relation) => JSON.stringify(relation) === JSON.stringify(assertion)) ||
      normalized(assertion.form) !== normalized(verb.form) || normalized(noun.form) === normalized(verb.form)) return null;
  if (expansion && (expansion.relation !== "SOURCE_DERIVED_FORM" ||
    expansion.sourceRelationAssertion.assertionScope !== "SOURCE_SENSE" ||
    expansion.sourceRelationAssertion.sourceSenseIdentityStatus !== "VERIFIED" ||
    !relatedAssertionIsWellFormed(noun, expansion) ||
    !noun.relatedForms.some((relation) => sameIntegratedStructure(relation, expansion)) ||
    normalized(expansion.form) === normalized(verb.form))) return null;
  const bareAction = /^to ([a-z]{3,})$/u.exec(normalized(verb.gloss))?.[1];
  const sameActivity = expansion && bareAction &&
    normalized(noun.gloss).split(/[,;]/u).some((term) => term.trim() === bareAction);
  const action = linkedActivityAction(noun.gloss, verb.gloss) ?? (sameActivity ? bareAction : undefined);
  return action ? { noun, verb, assertion, action, expansion } : null;
}

function validKaikkiRecordReference(form: string, recordId: string, locator: string) {
  const quoted = encodeURIComponent(form);
  const prefix = "kaikki-albanian-jsonl:word=" + quoted + ":ordinal=";
  const ordinal = recordId.slice(prefix.length);
  return recordId.startsWith(prefix) && /^(0|[1-9]\d*)$/u.test(ordinal) &&
    locator === "jsonl://word/" + quoted + "/match/" + ordinal;
}

function validReference(source: RecursiveFunctionalSourceReferenceV0_1) {
  const quoted = encodeURIComponent(source.form);
  if (source.family === "Kaikki") return validKaikkiRecordReference(source.form, source.recordId, source.locator);
  if (source.family === "AlbaNet") {
    return source.senseId !== null && /^\d{8}-[nvars]$/u.test(source.senseId) &&
      source.recordId === ALBANET_SOURCE_FAMILY_ID_V0_1 + ":" + source.senseId + ":lemma=" + quoted &&
      source.locator === ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1 +
        "#synset=" + source.senseId + ";lemma=" + quoted;
  }
  if (source.partOfSpeech !== "noun" && source.partOfSpeech !== "verb") return false;
  if (source.senseId === null) return false;
  const pos = source.partOfSpeech === "noun" ? "1" : "2";
  const suffix = source.partOfSpeech === "noun" ? "n" : "v";
  return source.senseId.startsWith(source.form.replace(/[ -]/gu, "_") + "%" + pos + ":") &&
    new RegExp("^\\d{8}-" + suffix + "$", "u").test(source.recordId) &&
    source.locator === "oewn:2025:" + source.recordId + "#" + source.senseId;
}

const stopWords = new Set([
  "a", "an", "and", "as", "at", "be", "being", "by", "for", "from", "in",
  "into", "is", "it", "of", "on", "or", "the", "their", "them", "to", "with",
  // Grammatical words shared by unrelated AlbaNet definitions.
  "apo", "ca", "çdo", "dhe", "duke", "e", "është", "etj", "i", "iu", "ka", "ku", "me",
  "më", "mos", "nga", "në", "një", "ose", "pa", "për", "prej", "që", "se",
  "së", "si", "ta", "te", "të", "u", "veç", "diçka", "diçkaje", "dikush", "kur", "por", "edhe", "çfarë", "cilë", "cila", "cilën", "cili", "cilin",
  "only", "just", "merely",
]);

function stemToken(token: string) {
  const lower = token.toLocaleLowerCase("en");
  if (lower.endsWith("ies") && lower.length > 5) return stemToken(lower.slice(0, -3) + "y");
  for (const ending of ["ization", "ational", "fulness", "iveness", "tion", "ment", "ness", "ing", "ity", "ed", "es", "s"]) {
    if (lower.length > ending.length + 3 && lower.endsWith(ending)) {
      const stem = lower.slice(0, -ending.length);
      return stem;
    }
  }
  if (lower.endsWith("y") && lower.length > 4) return lower.slice(0, -1) + "i";
  return lower;
}

function terms(value: string) {
  return (value.toLocaleLowerCase("en").match(/[\p{L}]+/gu) ?? [])
    .filter((token) => !stopWords.has(token))
    .flatMap((token) => {
      const stem = stemToken(token);
      const doubled = /([bcdfghjklmnpqrstvwxyz])\1$/u.test(stem) && /(?:ing|ed)$/u.test(token)
        ? stem.slice(0, -1)
        : null;
      return doubled ? [stem, doubled] : [stem];
    });
}

function hasTerm(textValue: string, candidates: readonly string[]) {
  const available = new Set(terms(textValue));
  return candidates.some((candidate) => available.has(stemToken(candidate)));
}

function overlaps(left: string, right: string) {
  const rightTerms = new Set(terms(right));
  return terms(left).some((term) => rightTerms.has(term));
}

const functionalFrameTerms = new Set([
  "act", "action", "event", "process", "practice", "result", "occurrence",
  "person", "people", "self", "oneself", "itself", "himself", "herself",
  "themselves", "performer",
  "veprim", "veprimtari", "proces", "gjendje", "lloji", "mënyrë", "mënyra", "njeri", "njeriu",
]);

function sharedFunctionalContent(left: string, right: string) {
  const rightTerms = new Set(terms(right));
  return [...new Set(terms(left).filter((term) => !functionalFrameTerms.has(term) && rightTerms.has(term)))];
}

function overlapsFunctionalContent(left: string, right: string) {
  return sharedFunctionalContent(left, right).length > 0;
}

function sourceContext(source: RecursiveFunctionalSourceSenseV0_1) {
  const words = [source.gloss, ...source.synonyms]
    // An inflection label describes grammatical form and supplies no lexical predicate.
    .filter((gloss) => !/^(?:(?:first|second|third)[ -]person|(?:inflection|plural|singular) of|(?:in)?definite [\p{L}/]+ (?:plural|singular) of)\b/iu.test(gloss))
    .join("; ");
  // Keep positive clauses and discard the local scope of a negative phrase.
  return words.replace(/(?:\b(?:not(?![ -]+(?:only|just|merely)\b)|never|no|without)\b|n['’]t\b)[^,.;:]*?(?=[,.;:]|\b(?:but|yet)\b|$)/giu, "");
}

function inflectionReferences(
  source: RecursiveFunctionalSourceSenseV0_1,
  all: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const lemma = /\bplural of ([\p{L}-]+)(?![\p{L}-])/iu.exec(source.gloss)?.[1];
  // Inflection records point to a lemma, not a sense. Keep its meanings
  // separate and cite only a sense that actually supports a comparison.
  return lemma ? meaningReferences(lemma, all)
    .filter((sense) => partOfSpeechClass(sense.partOfSpeech) === "noun") : [];
}

function meaningReferences(
  form: string,
  all: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  return all.filter((sense) => sense.family !== "OEWN" && normalized(sense.form) === normalized(form));
}

function componentMeanings(
  span: RecursiveFunctionalSpanV0_1,
  all: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const exact = meaningReferences(span.surface, all);
  if (exact.length) return { senses: exact, match: "EXACT_FORM" as const };
  const affix = meaningReferences("-" + span.surface, all);
  if (affix.length) return { senses: affix, match: "RELATED_AFFIX_FORM" as const };
  return { senses: [], match: "UNKNOWN_OR_NULL" as const };
}

function relationEvidenceForPair(
  base: RecursiveFunctionalSourceSenseV0_1,
  expanded: RecursiveFunctionalSourceSenseV0_1,
) {
  const found: RecursiveFunctionalSourceRelationEvidenceV0_1[] = [];
  const add = (owner: RecursiveFunctionalSourceSenseV0_1, target: RecursiveFunctionalSourceSenseV0_1) => {
    for (const related of owner.relatedForms) {
      if (normalized(related.form) !== normalized(target.form) || !relatedAssertionIsWellFormed(owner, related)) continue;
      const assertion = related.sourceRelationAssertion;
      if (assertion.assertionScope === "UNKNOWN_OR_NULL" ||
        assertion.sourceSenseIdentityStatus === "UNKNOWN_OR_NULL") continue;
      found.push({
        family: "Kaikki",
        sourceForm: owner.form,
        targetForm: related.form,
        relation: related.relation,
        assertionScope: assertion.assertionScope,
        sourceRecordId: owner.recordId,
        sourceLocator: owner.locator,
        targetLocator: related.entryLocator,
        sourceSenseId: assertion.assertionScope === "SOURCE_SENSE" ? assertion.sourceSenseId : null,
        sourceSenseOrdinal: assertion.assertionScope === "SOURCE_SENSE" ? assertion.sourceSenseOrdinal : null,
        sourceAssertionOrdinal: assertion.sourceAssertionOrdinal!,
      });
    }
  };
  add(base, expanded);
  add(expanded, base);
  return [...new Map(found.map((relation) => [JSON.stringify(relation), relation])).values()];
}

function relevantComponentSenses(
  senses: readonly RecursiveFunctionalSourceSenseV0_1[],
  base: RecursiveFunctionalSourceSenseV0_1,
  expanded: RecursiveFunctionalSourceSenseV0_1,
  transformation: TransformationV0_1,
) {
  if (senses.length <= 3) return senses;
  const context = [sourceContext(base), sourceContext(expanded), transformation.label,
    transformation.contribution ?? ""].join(" ");
  const ranked = senses.map((sense, index) => {
    const gloss = sourceContext(sense);
    const roleSense = transformation.supportingSenses.some((support) => sameSourceSense(sense, support));
    const stateSense = /quality|state|property/iu.test(transformation.label) &&
      /\b(?:state|condition|quality|being|ness|hood|ity)\b/iu.test(gloss);
    const score = Number(roleSense || stateSense) * 100 + Number(overlapsFunctionalContent(gloss, context)) * 10;
    return { sense, index, score };
  }).sort((a, b) => b.score - a.score || a.index - b.index);
  return ranked.slice(0, 3).sort((a, b) => a.index - b.index).map(({ sense }) => sense);
}

function refs(senses: readonly RecursiveFunctionalSourceSenseV0_1[]): RecursiveFunctionalSourceReferenceV0_1[] {
  return senses.map(({
    family, form, partOfSpeech, recordId, locator, senseId, senseOrdinal, glossOrdinal, gloss,
  }) => ({ family, form, partOfSpeech, recordId, locator, senseId, senseOrdinal, glossOrdinal, gloss }));
}

function identityIsUnique(senses: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  const keys = new Set<string>();
  for (const sense of senses) {
    if (!validReference(sense)) return false;
    if (sense.relatedForms.some((related) => !relatedAssertionIsWellFormed(sense, related))) return false;
    const key = sourceSenseKey(sense);
    if (keys.has(key)) return false;
    keys.add(key);
  }
  return true;
}

function addedSpans(
  points: readonly string[],
  base: RecursiveFunctionalSpanV0_1,
  expanded: RecursiveFunctionalSpanV0_1,
  allSpans: readonly RecursiveFunctionalSpanV0_1[],
) {
  const candidates = [
    { start: expanded.start, end: base.start },
    { start: base.end, end: expanded.end },
  ].filter(({ start, end }) => end > start);
  return candidates.map(({ start, end }) => {
    const exact = allSpans.find((span) => span.start === start && span.end === end);
    return exact ?? { surface: points.slice(start, end).join(""), start, end, reductionIds: [] };
  });
}

type TransformationV0_1 = Readonly<{
  label: string;
  contribution: string | null;
  supportingSenses: readonly RecursiveFunctionalSourceSenseV0_1[];
  relationEvidence: readonly RecursiveFunctionalSourceRelationEvidenceV0_1[];
  relationshipStatus: "SUPPORTED_EXPLORATORY" | "UNRESOLVED";
  comparativeGrammarEvidence?: PassiveMorphology;
  develop?: (base: string) => string;
  retainedProperty?: string;
  nativePropertyChange?: Readonly<{ caused: boolean; degree: boolean }>;
  contributionIsContextualOnly?: true;
  comparisonExplanation?: string;
  baseContext?: (meaning: string) => boolean;
  contextDescription?: string;
}>;

function partOfSpeechClass(value: string | null): "noun" | "verb" | "adj" | null {
  const pos = value?.toLocaleLowerCase("en");
  if (pos === "n" || pos === "noun") return "noun";
  if (pos === "v" || pos === "verb") return "verb";
  if (pos === "adj" || pos === "adjective") return "adj";
  return null;
}

const locationContext = (meaning: string) => hasTerm(meaning,
  ["place", "location", "destination", "position", "site", "area", "point"]);
const releaseContext = (meaning: string) =>
  /\b(?:from|out of)\b[^.;]{0,100}\b(?:state|closed|folded|covered|shut|contained)\b/iu.test(meaning) ||
  /\b(?:open|unfold|unroll|release|free)\w*\b/iu.test(meaning);

const COMPARATIVE_ACTION_EVENT = "an independently reported action is expressed as the compared event";

function comparativeEventPredicate(gloss: string): string | undefined {
  return /^(?:the )?(?:act|action|event) of ([a-z]+(?: [a-z]+){0,9})\.?$/iu.exec(gloss.trim())?.[1]?.toLowerCase();
}

function comparableActionClauses(gloss: string): string[] {
  // Preserve qualifiers: an annotated or scoped gloss should not become a bare verb.
  if (/[()[\]]/u.test(gloss) || /\b(?:not|never|without|only|figuratively|form of)\b/iu.test(gloss)) return [];
  return gloss.toLowerCase().split(/[,;]/u).map((clause) => clause.trim())
    .filter((clause) => /^to [a-z]+(?: [a-z]+){0,9}$/u.test(clause));
}

function actionMatchesEventPredicate(action: string, predicate: string): boolean {
  const [, verb, tail = ""] = /^to ([a-z]+)( .+)?$/u.exec(action) ?? [];
  if (!verb) return false;
  const gerund = verb === "be" ? "being" :
    verb.endsWith("e") && !/(?:ee|oe|ye)$/u.test(verb) ? verb.slice(0, -1) + "ing" : verb + "ing";
  if (predicate === gerund + tail) return true;
  // An unspecified object in the witness need not appear in a bare verb gloss.
  // Specific objects, prepositions, passive voice and direction must agree.
  return verb !== "be" && !tail &&
    (predicate === gerund + " someone or something" || predicate === gerund + " something or someone");
}

export function planComparativeActionEventProbesV0_1(
  plan: RecursiveFunctionalEmbryoPlanV0_1,
  word: string,
  senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const length = [...word.normalize("NFC")].length;
  const baseForms = new Set(plan.edges.filter(({ expanded }) => expanded.start === 0 && expanded.end === length)
    .map(({ base }) => normalized(base.surface)));
  const verbs = senses.filter((sense) => sense.family === "Kaikki" && sense.senseId &&
    sense.partOfSpeech === "verb" && baseForms.has(normalized(sense.form)) &&
    comparableActionClauses(sense.gloss).length > 0);
  const pairs = new Map<string, string[]>();
  if (!verbs.length) return pairs;
  for (const sense of senses) {
    if (sense.family !== "Kaikki" || !sense.senseId || sense.partOfSpeech !== "noun" ||
        normalized(sense.form) !== normalized(word) || !/^[a-z]+$/iu.test(sense.gloss.trim())) continue;
    const lemma = sense.gloss.trim().toLowerCase();
    if (pairs.has(lemma)) continue;
    const clauses = verbs.filter((verb) => !overlapsFunctionalContent(sourceContext(verb), sourceContext(sense)))
      .flatMap((verb) => comparableActionClauses(verb.gloss));
    if (clauses.length) pairs.set(lemma, clauses);
    if (pairs.size === 2) break;
  }
  return pairs;
}

export function projectComparativeActionEventSensesV0_1(
  rows: readonly GeneralizedSourceSenseV0_1[],
  probes: ReadonlyMap<string, readonly string[]>,
): RecursiveFunctionalSourceSenseV0_1[] {
  const unique = new Map<string, RecursiveFunctionalSourceSenseV0_1>();
  for (const row of rows) {
    if (row.family !== "OEWN" || row.partOfSpeech !== "noun") continue;
    const predicate = comparativeEventPredicate(row.gloss);
    if (!predicate || !probes.get(row.form)?.some((clause) => actionMatchesEventPredicate(clause, predicate))) continue;
    const parsed = sourceReferenceSchema.safeParse({ ...row, synonyms: [], relatedForms: [] });
    if (parsed.success && validReference(parsed.data)) {
      const key = sourceSenseKey(parsed.data);
      if (!unique.has(key)) unique.set(key, parsed.data);
    }
  }
  return [...unique.values()].slice(0, 16);
}

const COMPARATIVE_PASSIVE_STATE = "an action may leave an entity or relationship in the compared condition";
const COMPARATIVE_PASSIVE_ENTITY = "the noun may name the entity affected by the action";

const SHORT_FORM_PROPERTY = "the expansion may name the retained quality as a specific property";
const COMPARATIVE_SHAPE_RESULT = "an action may leave an affected entity in the compared form or alignment";

const COMPARATIVE_CREATED_PRODUCT = "the expansion may name a product created through the action";

function isLocalComparativeTransformation(label: string) {
  return label === COMPARATIVE_ACTION_EVENT || label === COMPARATIVE_PASSIVE_STATE ||
    label === COMPARATIVE_PASSIVE_ENTITY || label === COMPARATIVE_CREATED_PRODUCT ||
    label === SHORT_FORM_PROPERTY || label === COMPARATIVE_SHAPE_RESULT;
}

function coordinatedBareLemmas(gloss: string, prefix: string): string[] {
  const fragments = gloss.trim().toLowerCase().split(/,\s*/u);
  if (!fragments[0]?.startsWith(prefix) || fragments.length > 6) return [];
  fragments[0] = fragments[0].slice(prefix.length);
  return fragments.every((fragment) => /^[a-z]{2,32}$/u.test(fragment) &&
    !/(?:ly|ing)$/u.test(fragment) && !/^(?:not|never|only|be|get)$/u.test(fragment)) ? fragments : [];
}

function productLemmas(base: RecursiveFunctionalSourceSenseV0_1, target: RecursiveFunctionalSourceSenseV0_1) {
  if (base.family !== "Kaikki" || !base.senseId || base.partOfSpeech !== "verb" ||
    target.family !== "Kaikki" || !target.senseId || target.partOfSpeech !== "noun") return [];
  const verbs = coordinatedBareLemmas(base.gloss, "to ");
  const nouns = target.gloss.trim().toLowerCase().split(/,\s*/u);
  if (nouns.length > 6 || !nouns.every((noun) => /^[a-z]{2,32}$/u.test(noun))) return [];
  return nouns.filter((noun) => noun.endsWith("ing") &&
    verbs.some((verb) => actionMatchesEventPredicate("to " + verb, noun)));
}

export function planComparativeCreatedProductProbesV0_1(
  plan: RecursiveFunctionalEmbryoPlanV0_1,
  word: string,
  senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const length = [...word.normalize("NFC")].length;
  const bases = new Set(plan.edges.filter(({ expanded }) => expanded.start === 0 && expanded.end === length)
    .map(({ base }) => normalized(base.surface)));
  const actions = senses.filter(({ family, partOfSpeech, senseId, form }) =>
    family === "Kaikki" && partOfSpeech === "verb" && !!senseId && bases.has(normalized(form)));
  const targets = meaningReferences(word, senses).filter(({ family, partOfSpeech, senseId }) =>
    family === "Kaikki" && partOfSpeech === "noun" && !!senseId);
  const lemmas = new Set<string>();
  for (const target of targets) for (const action of actions) {
    for (const lemma of productLemmas(action, target)) {
      lemmas.add(lemma);
      if (lemmas.size === 2) return [...lemmas];
    }
  }
  return [...lemmas];
}

function shapeFormationMethod(definition: string) {
  // Compare the operation and substrate, ignoring only the optional example
  // materials and the source's choice of "parts from" or "hard" qualifiers.
  const [, operation] = /^([a-z]+ing) (?:parts from )?(?:hard )?material(?: \([^()]+\))? (?:in order )?to create a (?:desired )?(?:pattern or )?shape$/u.exec(definition) ?? [];
  return operation ? operation + " material to create a shape" : undefined;
}

function createdProductWitness(
  product: RecursiveFunctionalSourceSenseV0_1,
  rows: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  if (product.family !== "OEWN" || product.partOfSpeech !== "noun" ||
      !product.senseId?.includes("%1:06:") || !validReference(product)) return null;
  const [, artifact, method] = /^(?:an? )?([a-z]+(?: [a-z]+){0,3}) (?:created|produced|made) by (.+)$/u.exec(
    product.gloss.trim().toLowerCase().replace(/\.$/u, ""),
  ) ?? [];
  if (!artifact || !method) return null;
  if (method === product.form) return { artifact, formation: method, senses: [product] };
  const formation = shapeFormationMethod(method);
  if (!formation) return null;
  const process = rows.find((row) => row.family === "OEWN" && row.partOfSpeech === "noun" &&
    row.form === product.form && row.recordId !== product.recordId && row.senseId?.includes("%1:04:") &&
    validReference(row) && formation === shapeFormationMethod(row.gloss.trim().toLowerCase().replace(/\.$/u, "")));
  return process ? { artifact, formation, senses: [product, process] } : null;
}

export function projectComparativeCreatedProductSensesV0_1(
  rows: readonly GeneralizedSourceSenseV0_1[],
  lemmas: readonly string[],
  existing: readonly RecursiveFunctionalSourceSenseV0_1[],
  capacity: number,
) {
  const candidates = rows.flatMap((row) => {
    if (row.family !== "OEWN" || row.partOfSpeech !== "noun" || !lemmas.includes(row.form)) return [];
    const parsed = sourceReferenceSchema.safeParse({ ...row, synonyms: [], relatedForms: [] });
    return parsed.success && validReference(parsed.data) ? [parsed.data] : [];
  });
  const known = new Set(existing.map(sourceSenseKey));
  const senses: RecursiveFunctionalSourceSenseV0_1[] = [];
  let capped = false;
  for (const row of candidates) {
    const witness = createdProductWitness(row, candidates);
    if (!witness) continue;
    const additions = witness.senses.filter((sense) => !known.has(sourceSenseKey(sense)));
    if (senses.length + additions.length > capacity) {
      capped = true;
      continue;
    }
    senses.push(...additions);
    for (const sense of additions) known.add(sourceSenseKey(sense));
  }
  return { senses, capped };
}

function inferComparativeCreatedProduct(
  base: RecursiveFunctionalSourceSenseV0_1,
  target: RecursiveFunctionalSourceSenseV0_1,
  rows: readonly RecursiveFunctionalSourceSenseV0_1[],
  relationEvidence: TransformationV0_1["relationEvidence"],
): TransformationV0_1 | null {
  const lemmas = productLemmas(base, target);
  for (const row of rows) {
    if (!lemmas.includes(row.form)) continue;
    const witness = createdProductWitness(row, rows);
    if (!witness) continue;
    return {
      label: COMPARATIVE_CREATED_PRODUCT,
      contribution: null,
      comparisonExplanation: `The formation operation is ${witness.formation}. “${target.form}” may name the resulting ${witness.artifact}.`,
      supportingSenses: witness.senses,
      relationEvidence,
      relationshipStatus: "SUPPORTED_EXPLORATORY",
      contributionIsContextualOnly: true,
    };
  }
  return null;
}

function passiveResultDefinition(gloss: string) {
  const text = gloss.trim().toLowerCase();
  const state = /^(?:the|a) (?:state|condition) of being ([a-z]+)\.?$/u.exec(text)?.[1];
  if (state) return { kind: "STATE" as const, forms: [state] };
  const entity = /^(?:the|a) (?:person or thing|person|thing|object|entity) (?:(?:that has been|that was) )?([a-z]+)(?: or ([a-z]+))?\.?$/u.exec(text);
  return entity ? { kind: "ENTITY" as const, forms: [entity[1]!, ...(entity[2] ? [entity[2]] : [])] } : null;
}

function passiveMatch(
  forms: readonly string[],
  lemmas: readonly string[],
  morphology?: PassiveMorphology,
): { grammar?: PassiveMorphology } | null {
  // Cover only ordinary unmodified stems. A passive frame must still attest
  // the shape in context. Do not treat the OEWN form list as tagged morphology.
  if (lemmas.some((lemma) => !lemma.endsWith("e") && forms.includes(lemma + "ed"))) return {};
  return morphology && lemmas.includes(morphology.lemma) && forms.includes(morphology.form)
    ? { grammar: morphology } : null;
}

export function planComparativePassiveResultProbesV0_1(
  plan: RecursiveFunctionalEmbryoPlanV0_1,
  word: string,
  senses: readonly RecursiveFunctionalSourceSenseV0_1[],
  eventLemmas: readonly string[],
) {
  const length = [...word.normalize("NFC")].length;
  const bases = new Set(plan.edges.filter(({ expanded }) => expanded.start === 0 && expanded.end === length)
    .map(({ base }) => normalized(base.surface)));
  const actions = [...new Set(senses.filter(({ family, senseId, partOfSpeech, form }) =>
    family === "Kaikki" && senseId && partOfSpeech === "verb" && bases.has(normalized(form)),
  ).flatMap(({ gloss }) => coordinatedBareLemmas(gloss, "to ")))];
  const lemmas = new Set(eventLemmas);
  const passiveLemmas = new Set<string>();
  if (actions.length) for (const sense of senses) {
    if (sense.family !== "Kaikki" || !sense.senseId || sense.partOfSpeech !== "noun" ||
        normalized(sense.form) !== normalized(word)) continue;
    for (const lemma of coordinatedBareLemmas(sense.gloss, "")) {
      if (!lemmas.has(lemma) && lemmas.size >= 2) continue;
      lemmas.add(lemma);
      passiveLemmas.add(lemma);
    }
  }
  return { lemmas: [...lemmas], passiveLemmas, actions };
}

export function planPassiveResultVerbLookupV0_1(
  rows: readonly GeneralizedSourceSenseV0_1[],
  plan: ReturnType<typeof planComparativePassiveResultProbesV0_1>,
): string | null {
  // Only a well-formed passive frame with an unresolved -en form may justify
  // the single extra lookup. The archive must link the token to the local lemma.
  const candidates = rows.flatMap((row) => {
    if (row.family !== "OEWN" || row.partOfSpeech !== "noun" || !plan.passiveLemmas.has(row.form)) return [];
    const frame = passiveResultDefinition(row.gloss);
    if (!frame || passiveMatch(frame.forms, plan.actions)) return [];
    return frame.forms.filter((form) => /en$/u.test(form));
  });
  return candidates.length ? plan.actions.find((lemma) =>
    candidates.some((form) => form !== lemma && form.slice(0, 2) === lemma.slice(0, 2))) ?? null : null;
}

export function projectComparativePassiveResultSensesV0_1(
  rows: readonly GeneralizedSourceSenseV0_1[],
  plan: ReturnType<typeof planComparativePassiveResultProbesV0_1>,
  verbForms: readonly unknown[],
) {
  const grammar = verbForms.flatMap((row) => {
    const parsed = passiveMorphologySchema.safeParse(row);
    return parsed.success ? [parsed.data] : [];
  });
  let morphology: PassiveMorphology | undefined;
  const unique = new Map<string, RecursiveFunctionalSourceSenseV0_1>();
  for (const row of rows) {
    if (row.family !== "OEWN" || row.partOfSpeech !== "noun" || !plan.passiveLemmas.has(row.form)) continue;
    const frame = passiveResultDefinition(row.gloss);
    if (!frame) continue;
    const proof = morphology ?? grammar.find((form) => frame.forms.includes(form.form) && plan.actions.includes(form.lemma));
    const match = passiveMatch(frame.forms, plan.actions, proof);
    if (!match) continue;
    const parsed = sourceReferenceSchema.safeParse({ ...row, synonyms: [], relatedForms: [] });
    if (!parsed.success || !validReference(parsed.data)) continue;
    const key = sourceSenseKey(parsed.data);
    if (!unique.has(key)) unique.set(key, parsed.data);
    morphology ??= match.grammar;
  }
  return { senses: [...unique.values()].slice(0, 16), morphology };
}

/**
 * Matches an exact Albanian result predicate. The adjective supplies the
 * property independently; neither the written ending nor a gloss translation
 * is used to supply the transition.
 */
const ALBANIAN_CAUSED_PROPERTY_CHANGE = "a native Albanian action brings about a property change";
const CAUSED_PROPERTY_CONTRIBUTION = "an action brings about the retained property in an affected entity";
const UNDERGONE_PROPERTY_CONTRIBUTION = "an affected entity comes to have the retained property";

function inferAlbanianPropertyTransformation(
  base: RecursiveFunctionalSourceSenseV0_1,
  expanded: RecursiveFunctionalSourceSenseV0_1,
  all: readonly RecursiveFunctionalSourceSenseV0_1[],
  relationEvidence: readonly RecursiveFunctionalSourceRelationEvidenceV0_1[],
): TransformationV0_1 | null {
  if (base.family !== "Kaikki" || base.partOfSpeech !== "adj" || !base.senseId ||
    expanded.family !== "AlbaNet" || expanded.partOfSpeech !== "verb" ||
    !validReference(base) || !validReference(expanded)) return null;
  // A result predicate can select an adjective over a noun homograph. It
  // does not distinguish multiple independently reported adjective senses.
  const adjectiveSenses = meaningReferences(base.form, all).filter((sense) =>
    sense.family === "Kaikki" && sense.partOfSpeech === "adj" && validReference(sense));
  if (adjectiveSenses.some((sense) => sense.recordId !== base.recordId ||
    sense.senseId !== base.senseId || sense.senseOrdinal !== base.senseOrdinal || sense.glossOrdinal !== base.glossOrdinal)) return null;

  const definition = normalized(expanded.gloss);
  if (/\b(?:nuk|mos|jo|por)\b/iu.test(definition)) return null;
  const frames = definition.split(/[,;]/u).flatMap<{ caused: boolean; degree: boolean; affected?: string }>((clause) => {
    const phrase = clause.trim().replace(/[.!?]$/u, "");
    const caused = /^(?:e bëj|i bëj) (më )?(?:(?:të|i|e) (\p{L}+)(?: (diçka|dikë))?|(\p{L}+) (diçka|dikë))$/u.exec(phrase);
    if (caused && (caused[2] ?? caused[4]) === normalized(base.form)) {
      return [{ caused: true, degree: Boolean(caused[1]), affected: caused[3] ?? caused[5] }];
    }
    const undergone = /^bëhet (më )?(?:i|e) (\p{L}+)$/u.exec(phrase);
    return undergone?.[2] === normalized(base.form)
      ? [{ caused: false, degree: Boolean(undergone[1]), affected: undefined }] : [];
  });
  const frame = frames[0];
  if (!frame || frames.some((other) => other.caused !== frame.caused || other.degree !== frame.degree)) return null;
  const result = frame.degree ? `increases the degree of “${base.gloss}”` : `comes to have the property “${base.gloss}”`;
  const affected = frame.affected === "dikë" ? "a person" : frame.affected === "diçka" ? "something" : "an entity";
  return {
    label: frame.caused ? ALBANIAN_CAUSED_PROPERTY_CHANGE :
      "an entity undergoes a native Albanian property change",
    contribution: null,
    nativePropertyChange: frame,
    contributionIsContextualOnly: true,
    supportingSenses: [],
    relationEvidence,
    relationshipStatus: "SUPPORTED_EXPLORATORY",
    comparisonExplanation: frame.caused
      ? `The smaller form supplies the property. The expansion adds an action directed at ${affected} so that it ${result}. The acting participant and initial condition remain unresolved.`
      : `The smaller form supplies the property. In the expansion, the entity itself ${result}. Its identity and initial condition remain unresolved.`,
  };
}

function independentlyAttestedShortBase(sense: RecursiveFunctionalSourceSenseV0_1) {
  return sense.family === "Kaikki" && !!sense.senseId && validReference(sense) &&
    (sense.partOfSpeech === "adj" || sense.partOfSpeech === "verb") &&
    !sense.alternativeVerbAssertion && !/\bform of\b/iu.test(sense.gloss);
}

function shapeActionLemmas(base: RecursiveFunctionalSourceSenseV0_1) {
  if (base.partOfSpeech !== "verb" || !independentlyAttestedShortBase(base)) return [];
  return comparableActionClauses(base.gloss).flatMap((clause) => {
    // Probe explicit deformation predicates. The resulting form must still
    // be licensed separately by a transitive comparative definition.
    const lemma = /^to (bend|curve|warp|twist|distort|deform)$/u.exec(clause)?.[1];
    return lemma ? [lemma] : [];
  });
}

function shapeResultDescriptors(target: RecursiveFunctionalSourceSenseV0_1) {
  if (target.family !== "Kaikki" || !target.senseId || !["adv", "adj"].includes(target.partOfSpeech ?? "")) return [];
  const terms = normalized(target.gloss).split(/,\s*/u);
  return terms.every((term) => /^[a-z]+(?:-[a-z]+)?$/u.test(term)) ? terms : [];
}

export function planShortFormShapeProbeV0_1(
  nomination: ShortFormNomination,
  baseForm: string,
  senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  if (!senses.some((sense) => sense.recordId === nomination.recordId && sense.locator === nomination.locator &&
    shapeResultDescriptors(sense).length)) return undefined;
  return senses.filter((sense) => normalized(sense.form) === normalized(baseForm)).flatMap(shapeActionLemmas)[0];
}

function inferShortFormTransformation(
  base: RecursiveFunctionalSourceSenseV0_1,
  target: RecursiveFunctionalSourceSenseV0_1,
  rows: readonly RecursiveFunctionalSourceSenseV0_1[],
  relationEvidence: TransformationV0_1["relationEvidence"],
) : TransformationV0_1 | null {
  if (!independentlyAttestedShortBase(base)) return null;
  if (base.partOfSpeech === "adj" && target.partOfSpeech === "noun" &&
    /\b(?:colou?r|hue)\b/iu.test(base.gloss) &&
    /^(?:[a-z]+ ){0,3}(?:colou?r|hue)$/iu.test(target.gloss) &&
    !/\b(?:with|of|having|bearing|animal)\b/iu.test(target.gloss)) {
    const existing = inferTransformation(base, target, [], rows, relationEvidence, true);
    if (existing?.relationshipStatus !== "SUPPORTED_EXPLORATORY") return null;
    return {
      ...existing, label: SHORT_FORM_PROPERTY, contribution: null, contributionIsContextualOnly: true,
      comparisonExplanation: `The reported color quality can be retained as the named property “${target.gloss}”.`,
    };
  }
  const descriptors = shapeResultDescriptors(target);
  const lemmas = shapeActionLemmas(base);
  for (const witness of rows) {
    if (witness.family !== "OEWN" || witness.partOfSpeech !== "verb" || !lemmas.includes(witness.form) ||
      !validReference(witness)) continue;
    const [, first, second] = /^cause (?:\((?:an?|the) (?:object|entity|thing)\)|(?:an?|the) (?:object|entity|thing)) to assume (?:an?|the) ([a-z]+)(?: or ([a-z]+))? (?:form|shape|alignment)\.?$/u.exec(normalized(witness.gloss)) ?? [];
    const descriptor = descriptors.find((term) => term === first || term === second);
    if (descriptor) return {
      label: COMPARATIVE_SHAPE_RESULT, contribution: null, supportingSenses: [witness],
      relationEvidence, relationshipStatus: "SUPPORTED_EXPLORATORY", contributionIsContextualOnly: true,
      comparisonExplanation: `The action “to ${witness.form}” can change form or alignment. The expansion may describe the resulting ${descriptor} orientation.`,
    };
  }
  return null;
}

function inferTransformation(
  base: RecursiveFunctionalSourceSenseV0_1,
  expanded: RecursiveFunctionalSourceSenseV0_1,
  added: readonly RecursiveFunctionalSourceSenseV0_1[],
  all: readonly RecursiveFunctionalSourceSenseV0_1[],
  relationEvidence: readonly RecursiveFunctionalSourceRelationEvidenceV0_1[],
  expandsToWholeWord: boolean,
  allowPlacementChange = false,
  passiveMorphology?: PassiveMorphology,
) : TransformationV0_1 | null {
  const baseText = sourceContext(base);
  const expandedText = sourceContext(expanded);
  const basePos = partOfSpeechClass(base.partOfSpeech);
  const expandedPos = partOfSpeechClass(expanded.partOfSpeech);
  const contentOverlap = overlapsFunctionalContent(baseText, expandedText);
  const evidence = (label: string, contribution: string | null,
    relationshipStatus: TransformationV0_1["relationshipStatus"] = "SUPPORTED_EXPLORATORY",
    supportingSenses: readonly RecursiveFunctionalSourceSenseV0_1[] = [],
  ): TransformationV0_1 => ({ label, contribution, supportingSenses, relationEvidence, relationshipStatus });
  const selfDirected = /\b(?:self[- ]?directed|oneself|itself|himself|herself|themselves|suicid\w*)\b/iu;
  const lethalAction = /\b(?:kill|murder)\w*\b/iu;
  if (expandsToWholeWord && selfDirected.test(expandedText) && lethalAction.test(baseText) &&
    (lethalAction.test(expandedText) || /\bsuicid\w*\b/iu.test(expandedText)) &&
    (basePos === "verb" || basePos === "noun")) {
    return evidence("the existing action or event is directed toward its performer",
      "the added written component may redirect the action toward its performer");
  }

  const relatedPointer = relationEvidence.length > 0;
  if (basePos === "verb" && expandedPos === "noun" && contentOverlap) {
    return {
      ...evidence("an action is expressed as an event, process, or result",
        "the added component may help express the action as this event or result"),
      develop: (meaning) => `an event, process, or result of the action “${meaning}”`,
    };
  }

  if (expandsToWholeWord && base.family === "Kaikki" && expanded.family === "Kaikki" &&
      base.senseId && expanded.senseId && basePos === "verb" && expandedPos === "noun") {
    const clauses = comparableActionClauses(base.gloss);
    const witness = all.find((sense) => {
      if (sense.family !== "OEWN" || sense.partOfSpeech !== "noun" ||
          sense.form !== expanded.gloss.trim().toLowerCase() || !validReference(sense)) return false;
      const predicate = comparativeEventPredicate(sense.gloss);
      return !!predicate && clauses.some((clause) => actionMatchesEventPredicate(clause, predicate));
    });
    if (witness) return {
      ...evidence(COMPARATIVE_ACTION_EVENT,
        "the expansion may name the event of this action in context",
        "SUPPORTED_EXPLORATORY", [witness]),
      contributionIsContextualOnly: true,
    };
    const active = coordinatedBareLemmas(base.gloss, "to ");
    const nouns = coordinatedBareLemmas(expanded.gloss, "");
    for (const candidate of all) {
      if (candidate.family !== "OEWN" || candidate.partOfSpeech !== "noun" ||
          !nouns.includes(candidate.form) || !validReference(candidate)) continue;
      const frame = passiveResultDefinition(candidate.gloss);
      const match = frame && passiveMatch(frame.forms, active, passiveMorphology);
      if (!frame || !match) continue;
      const isState = frame.kind === "STATE";
      return {
        ...evidence(isState ? COMPARATIVE_PASSIVE_STATE : COMPARATIVE_PASSIVE_ENTITY,
          isState ? "the expansion may describe the condition associated with the action" :
            "the expansion may refer to the entity in the affected role",
          "SUPPORTED_EXPLORATORY", [candidate]),
        contributionIsContextualOnly: true,
        ...(match.grammar ? { comparativeGrammarEvidence: match.grammar } : {}),
      };
    }
  }

  if (basePos === "adj" && expandedPos === "verb" &&
    !/\b(?:not|never|no|without)\b/iu.test(expanded.gloss)) {
    const clauses = (gloss: string) => gloss.toLocaleLowerCase("en").split(/[,;]/u).map((clause) => clause.trim());
    const properties = new Set(clauses(base.gloss).filter((clause) => /^\p{L}+(?:[ -]\p{L}+)*$/u.test(clause)));
    // Require a result predicate from the expansion and the same independently
    // reported property from the base. Overlap anywhere in the gloss is insufficient.
    const frames = new Map<string, string>(clauses(expanded.gloss).flatMap((clause) => {
      const [, operation, result] = /^(?:to )?(make|become) (.+)$/u.exec(clause) ?? [];
      if (!operation || !result) return [];
      if (properties.has(result)) return [[operation, result]];
      const baseProperty = result.slice(0, -2);
      return operation === "make" && /^[a-z]{4,}er$/u.test(result) && properties.has(baseProperty)
        ? [[operation, baseProperty]] : [];
    }));
    const made = frames.get("make");
    const acquired = frames.get("become");
    if (made && !acquired) return {
      ...evidence(CAUSED_PROPERTY_CONTRIBUTION,
        "the expansion may add an action that makes an affected entity take on or increase the base property"),
      retainedProperty: made,
      develop: (meaning) => `an action that brings about the property “${meaning}” in an affected entity`,
    };
    if (acquired && !made) return {
      ...evidence(UNDERGONE_PROPERTY_CONTRIBUTION,
        "the expansion may add a change into the base property"),
      retainedProperty: acquired,
      develop: (meaning) => `a change in which an affected entity becomes “${meaning}”`,
    };
  }

  if (allowPlacementChange && basePos === "verb" && expandedPos === "verb") {
    const clauses = (gloss: string) => gloss.toLocaleLowerCase("en").split(/[,;]/u).map((clause) => clause.trim());
    const placement = /^(?:to )?(?:place|position)(?: (?:something|someone|an object)(?: (?:in|on|at|into) .+)?)?$/u;
    const relocation = /^(?:to )?(?:(?:relocate|displace)(?: (?:something|someone|an object))?|move (?:something|someone|an object) from .+ to .+)$/u;
    if (clauses(base.gloss).some((clause) => placement.test(clause)) &&
      clauses(expanded.gloss).some((clause) => relocation.test(clause))) {
      return {
        ...evidence("a placement action develops into changing an existing location relationship",
          "the added span may shift the action from establishing placement to changing placement"),
        contributionIsContextualOnly: true,
      };
    }
  }

  const locationBase = basePos === "noun" && locationContext(baseText);
  const locationFrame = /\b(?:put|place|position|move|bring|locate)\w*\b/iu.test(expandedText);
  if (locationBase && expandedPos === "verb" && (locationFrame || contentOverlap)) {
    return {
      ...evidence("a location or destination becomes a role in the action",
        "the added component may develop an action that places or relates something to the retained location"),
      develop: (meaning) => `an action that puts something in, or relates it to, the location “${meaning}”`,
      baseContext: locationContext,
      contextDescription: "a place or destination can take a role in the action",
    };
  }

  const affiliationFrame = /\b(?:related to|relating to|pertaining to|belonging to|associated with)\b/iu.test(expandedText);
  if (basePos === "noun" && expandedPos === "adj" &&
    affiliationFrame && contentOverlap) {
    return {
      ...evidence("an entity is expanded into affiliation with its domain",
        "the added component may express relation to the retained domain"),
      develop: (meaning) => `a quality or affiliation defined by its relation to “${meaning}”`,
    };
  }

  const leadershipRole = /\b(?:leader|chief|mayor|principal|manager|head of|(?:most )?important person)\b/iu;
  const leaderSense = added.find((sense) => leadershipRole.test(sourceContext(sense)));
  if (basePos === "adj" && expandedPos === "noun" &&
    leaderSense && leadershipRole.test(expandedText) && contentOverlap) {
    return evidence("a leadership role is specified within the retained domain",
      "the added component may specify leadership within the retained domain",
      "SUPPORTED_EXPLORATORY", [leaderSense]);
  }

  const releaseFrame = releaseContext(baseText);
  const extentFrame = /\b(?:across|throughout|over|wide|wider|expanse|area|distribut|spread|extend)\w*\b/iu.test(expandedText);
  if (basePos === "verb" && expandedPos === "verb" &&
    releaseFrame && extentFrame) {
    return {
      ...evidence("an initial action develops into extension across a wider extent",
        "the added component may broaden the action's scope in this context"),
      develop: (meaning) => `the action “${meaning}” applied across a wider area or to more of its domain`,
      baseContext: releaseContext,
      contextDescription: "an opening or release can extend across a wider area",
    };
  }

  const stateFrame = /\b(?:state of being|condition|quality|abstract state)\b/iu;
  const suffixMeaning = added.find((sense) => stateFrame.test(sourceContext(sense)));
  if (basePos === "adj" && expandedPos === "noun" &&
    (contentOverlap || stateFrame.test(expandedText))) {
    return {
      ...evidence("a quality is expressed as a state, condition, or property",
        "the added component may express the retained quality as a state or property",
        "SUPPORTED_EXPLORATORY", suffixMeaning ? [suffixMeaning] : []),
      develop: (meaning) => `the state or property of being “${meaning}”`,
    };
  }

  const nounAdditions = added.filter((sense) => partOfSpeechClass(sense.partOfSpeech) === "noun");
  if (basePos === "verb" && expandedPos === "verb" && contentOverlap) {
    const meansPhrases = [...expandedText.matchAll(/\b(?:by|with|using|through)\s+([^,.;:]+)/giu)]
      .map(([, phrase]) => phrase ?? "");
    // Bind the means construction to a compatible noun sense in this target
    // sense. A preposition or an unrelated noun elsewhere is insufficient.
    for (const component of nounAdditions) {
      const evidenceSense = [component, ...inflectionReferences(component, all)].find((sense) =>
        meansPhrases.some((phrase) => overlapsFunctionalContent(sourceContext(sense), phrase)));
      if (evidenceSense) {
        return evidence("an added entity specifies a participant, body part, or means of the action",
          "the added component may specify what participates in or enables the action",
          "SUPPORTED_EXPLORATORY", [component, evidenceSense]);
      }
    }
  }

  const sameFunction = contentOverlap && ((basePos !== null && basePos === expandedPos) || relatedPointer);
  if (sameFunction) {
    return evidence("a functional contribution is retained across the expansion", null);
  }
  if (basePos === "verb" && expandedPos === "verb" &&
    added.some((sense) => partOfSpeechClass(sense.partOfSpeech) === "noun")) {
    return evidence(
      "the expanded form remains an action and a noun component could add a participant or means, while that role remains unresolved",
      "the added noun may specify a participant or means in performing the expanded action",
      "UNRESOLVED",
    );
  }
  if (relatedPointer) return evidence(
    "a source-linked form has a distinct meaning whose functional transition remains unresolved",
    null,
    "UNRESOLVED",
  );
  return null;
}

function explanationFor(
  baseSpan: RecursiveFunctionalSpanV0_1,
  expandedSpan: RecursiveFunctionalSpanV0_1,
  base: RecursiveFunctionalSourceSenseV0_1,
  expanded: RecursiveFunctionalSourceSenseV0_1,
  additions: readonly Readonly<{
    span: RecursiveFunctionalSpanV0_1;
    senses: readonly RecursiveFunctionalSourceSenseV0_1[];
    sourceMeaningMatch: "EXACT_FORM" | "RELATED_AFFIX_FORM" | "UNKNOWN_OR_NULL";
    contributionHypothesis: string | null;
  }>[],
  transformation: string,
  relationEvidence: readonly RecursiveFunctionalSourceRelationEvidenceV0_1[],
  relationshipStatus: "SUPPORTED_EXPLORATORY" | "UNRESOLVED",
  contextualOnly = false,
) {
  const addition = additions.map(({ span, senses, sourceMeaningMatch, contributionHypothesis }) => {
    if (senses.length === 0) {
      if (contextualOnly && contributionHypothesis) {
        return "The added written span “" + span.surface + "” has no independently established lexical meaning in this context. " +
          "Possible contribution · inferred: " + contributionHypothesis;
      }
      return "The added written span “" + span.surface + "” has no retrieved source meaning here, " +
        "so its contribution remains unresolved";
    }
    const meaning = senses.slice(0, 2).map(({ gloss }) => "“" + gloss + "”").join(" or ");
    const sourceLabel = sourceMeaningMatch === "RELATED_AFFIX_FORM"
      ? "A related affix entry for “" + senses[0]!.form + "” reports " + meaning +
        "; it is comparative evidence, not an exact lemma match for the written span “" + span.surface + "”"
      : "An exact spelling entry for “" + span.surface + "” reports " + meaning +
        "; this does not by itself establish the entry's function as a component here";
    return sourceLabel + (contributionHypothesis
      ? ". Possible contribution · inferred: " + contributionHypothesis
      : "; its contribution to this relation remains unresolved");
  }).join(". ");
  const relation = relationEvidence.length ? " The source also reports " +
    relationEvidence.map(({ relation: kind, assertionScope }) => assertionScope === "SOURCE_SENSE"
      ? "a sense-level " + kind.toLocaleLowerCase("en").replaceAll("_", " ") +
        " pointer attached to the identified source sense; target-sense compatibility is compared separately"
      : "a record-level " + kind.toLocaleLowerCase("en").replaceAll("_", " ") +
        " pointer that does not itself bind the two senses").join(" and ") + "."
    : "";
  const certainty = relationshipStatus === "UNRESOLVED"
    ? " This is retained as an unresolved local comparison, not a supported complete transition."
    : "";
  return "“" + baseSpan.surface + "” has the source sense “" + base.gloss +
    "”. “" + expandedSpan.surface + "” has the source sense “" + expanded.gloss +
    "”. Together they suggest that " + transformation + "." +
    relation + certainty + (addition ? " " + addition + "." : "");
}

function sourceSensePairKey(base: RecursiveFunctionalSourceReferenceV0_1, expanded: RecursiveFunctionalSourceReferenceV0_1) {
  return sourceSenseKey(base) + "->" + sourceSenseKey(expanded);
}

function senseRestrictionTerms(gloss: string) {
  const restrictions = [
    ...[...gloss.matchAll(/\((?:an?|the)\s+([^)]{1,120})\)/giu)].map(([, restriction]) => restriction ?? ""),
    ...[...gloss.matchAll(/\(of\s+(?:the\s+)?([^)]{1,120})\)/giu)].map(([, restriction]) => restriction ?? ""),
  ];
  return restrictions.flatMap((restriction) => terms(restriction)).filter((term) => term.length > 2);
}

function senseRestrictionMatches(intermediate: RecursiveFunctionalSourceReferenceV0_1,
  whole: RecursiveFunctionalSourceReferenceV0_1) {
  const restrictions = senseRestrictionTerms(intermediate.gloss);
  const wholeTerms = new Set(terms(whole.gloss));
  return restrictions.every((term) => wholeTerms.has(term));
}

export function planRecursiveContributionUnitsV0_1(
  word: string,
  spans: readonly RecursiveFunctionalSpanV0_1[],
  senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const plan = planGeneralizedFunctionalDiscoveryV0_1(word);
  const end = Array.from(word.normalize("NFC")).length;
  const targetSenses = meaningReferences(word, senses);
  return (plan?.splits ?? []).flatMap(([left, right]) => [[left.span, right.span], [right.span, left.span]] as const)
    .flatMap(([candidate, unit]) => {
      const base = spans.find((span) => spanKey(span) === spanKey(candidate));
      const canonicalUnit = spans.find((span) => spanKey(span) === spanKey(unit));
      if (!base || !canonicalUnit || unit.end - unit.start > 6 || base.end - base.start < 2) return [];
      const baseSenses = meaningReferences(base.surface, senses).filter((sense) =>
        partOfSpeechClass(sense.partOfSpeech) !== null && terms(sourceContext(sense)).length > 0);
      if (!baseSenses.length) return [];
      const direct = baseSenses.some((sense) => targetSenses.some((target) =>
        inferTransformation(sense, target, [], [], [], true)?.develop !== undefined));
      return [{ base, unit: canonicalUnit, position: unit.end === end ? "suffix" as const : "prefix" as const,
        score: Number(direct) * 100 + base.end - base.start }];
    }).sort((a, b) => b.score - a.score || a.unit.start - b.unit.start)
    .slice(0, MAX_RECURSIVE_CONTRIBUTION_UNITS_V0_1);
}

function areRelatedFamilies(left: readonly RecursiveFunctionalSourceSenseV0_1[], right: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  return left.some((a) => right.some((b) => {
    const x = normalized(a.form);
    const y = normalized(b.form);
    if (x.startsWith(y) || x.endsWith(y) || y.startsWith(x) || y.endsWith(x)) return true;
    return relationEvidenceForPair(a, b).length > 0;
  }));
}

function contrastFor(base: RecursiveFunctionalSourceSenseV0_1, expanded: RecursiveFunctionalSourceSenseV0_1,
  frames: readonly OewnAgentFrameV0_1[]) {
  const relationEvidence = relationEvidenceForPair(base, expanded);
  const matches = partOfSpeechClass(expanded.partOfSpeech) === "noun" && partOfSpeechClass(base.partOfSpeech) !== null
    ? matchDomainToAgentFramesV0_1([sourceContext(base)], [expanded.gloss], frames)
      .map(({ matchedTerms, ...frame }) => ({
        // Role words in the definition do not identify the domain of that role.
        terms: terms(matchedTerms.join(" ")).filter((term) => !functionalFrameTerms.has(term) && term !== "head"),
        frame,
      }))
      .filter(({ terms }) => terms.length > 0)
    : [];
  const transformation: TransformationV0_1 | null = matches.length ? {
    label: "the base supplies the domain or activity of a human role",
    contribution: "the added span may express a person associated with the base domain or activity",
    supportingSenses: [], relationEvidence, relationshipStatus: "SUPPORTED_EXPLORATORY",
    develop: (meaning) => `a person whose activity or domain is connected to “${meaning}”`,
    contextDescription: "the base supplies a domain or activity that a person can take part in",
  } : inferTransformation(base, expanded, [], [], relationEvidence, true);
  const retainedMeaning = matches.length ? [...new Set(matches.flatMap(({ terms }) => terms))] :
    transformation?.retainedProperty ? [transformation.retainedProperty] :
      sharedFunctionalContent(sourceContext(base), sourceContext(expanded));
  const contrast: FunctionalContrast = {
    base: refs([base])[0]!, expanded: refs([expanded])[0]!, retainedMeaning,
    functionalChange: transformation?.contribution ? transformation.label : null,
    ...(matches.length ? { agentFrames: matches.map(({ frame }) => frame) } : {}),
  };
  return { contrast, transformation };
}

export function hasUnresolvedContributionBaseV0_1(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  base: RecursiveFunctionalSpanV0_1,
  unit: RecursiveFunctionalSpanV0_1,
  existing: readonly ContributionInvestigation[],
) {
  const supported = new Set(existing.filter((candidate) =>
    spanKey(candidate.unit) === spanKey(unit) && candidate.observedTargetContrast !== null)
    .map(({ baseMeaning }) => sourceSenseKey(baseMeaning)));
  return meaningReferences(base.surface, input.sourceSenses).some((sense) =>
    partOfSpeechClass(sense.partOfSpeech) !== null && terms(sourceContext(sense)).length > 0 &&
    !supported.has(sourceSenseKey(sense)));
}

function targetContributionContrast(
  base: RecursiveFunctionalSourceSenseV0_1,
  expanded: RecursiveFunctionalSourceSenseV0_1,
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  frames: readonly OewnAgentFrameV0_1[],
): ReturnType<typeof contrastFor> {
  if (input.contextualContributionApplicability && input.nativeAlbanianPropertyTransformation) {
    const native = inferAlbanianPropertyTransformation(base, expanded, input.sourceSenses, []);
    const change = native?.nativePropertyChange;
    if (native && change) return {
      transformation: { ...native, label: change.caused ? CAUSED_PROPERTY_CONTRIBUTION : UNDERGONE_PROPERTY_CONTRIBUTION },
      contrast: {
        base: exactSourceReference(base), expanded: exactSourceReference(expanded), retainedMeaning: [base.gloss],
        functionalChange: change.degree ? native.label + " in degree" : native.label,
      },
    };
  }
  return contrastFor(base, expanded, frames);
}

export function investigateContributions(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  const investigations: ContributionInvestigation[] = [];
  const frames = input.agentFrames ?? [];
  if (new Set(frames.map(({ senseId }) => senseId)).size !== frames.length || frames.some(({ senseId, synsetId, lemma, definition }) =>
    !/^\d{8}-n$/u.test(synsetId) || !senseId.startsWith(`${lemma.replaceAll(" ", "_")}%1:18:`) || definition.length > 1200)) return null;
  const planned = planRecursiveContributionUnitsV0_1(input.word, input.spans, input.sourceSenses);
  const whole = meaningReferences(input.word, input.sourceSenses);
  const seenUnits = new Set<string>();
  const knownSenses = new Map<string, RecursiveFunctionalSourceSenseV0_1>(
    input.sourceSenses.map((sense) => [sourceSenseKey(sense), sense]),
  );
  for (const group of input.familyComparisons ?? []) {
    const target = planned.find(({ unit }) => JSON.stringify(unit) === JSON.stringify(group.unit));
    const unitKey = spanKey(group.unit);
    if (!target || seenUnits.has(unitKey)) return null;
    seenUnits.add(unitKey);
    const bases = meaningReferences(target.base.surface, input.sourceSenses);
    const comparisons = [];
    const pairKeys = new Set<string>();
    for (const pair of group.pairs) {
      const base = normalized(pair.base[0]!.form);
      const expanded = normalized(pair.expanded[0]!.form);
      const unit = normalized(group.unit.surface);
      const position = target.position;
      const boundary = Array.from(position === "prefix" ? unit : base).length;
      const expandedPlan = planGeneralizedFunctionalDiscoveryV0_1(expanded);
      const all = [...pair.base, ...pair.expanded];
      if (expanded !== (position === "prefix" ? unit + base : base + unit) ||
        expanded === normalized(input.word) || !expandedPlan?.boundaries.includes(boundary) ||
        pair.base.some((sense) => normalized(sense.form) !== base) ||
        pair.expanded.some((sense) => normalized(sense.form) !== expanded) ||
        !identityIsUnique(all) || pairKeys.has(expanded)) return null;
      for (const sense of all) {
        const key = sourceSenseKey(sense);
        const known = knownSenses.get(key);
        if (known && (known.gloss !== sense.gloss || known.partOfSpeech !== sense.partOfSpeech ||
          JSON.stringify(known.synonyms) !== JSON.stringify(sense.synonyms) ||
          JSON.stringify(known.relatedForms) !== JSON.stringify(sense.relatedForms))) return null;
        knownSenses.set(key, sense);
      }
      pairKeys.add(expanded);
      if (areRelatedFamilies(pair.base, bases) || areRelatedFamilies(pair.expanded, whole)) continue;
      comparisons.push({
        pair,
        observations: pair.base.flatMap((from) => pair.expanded.map((to) => contrastFor(from, to, frames))),
      });
    }
    for (const base of bases) {
      const pos = partOfSpeechClass(base.partOfSpeech);
      if (!pos || !terms(sourceContext(base)).length) continue;
      const effects = new Map<string, TransformationV0_1>();
      for (const { observations } of comparisons) for (const { contrast, transformation } of observations) {
        if (transformation?.develop && contrast.retainedMeaning.length && partOfSpeechClass(contrast.base.partOfSpeech) === pos) {
          effects.set(transformation.label, transformation);
        }
      }
      for (const [effect, application] of effects) {
        const develop = application.develop!;
        const supporting: typeof comparisons = [];
        const supportingComparisons: FunctionalContrast[] = [];
        const competingComparisons: FunctionalContrast[] = [];
        for (const comparison of comparisons) {
          const relevant = comparison.observations.filter(({ contrast }) => partOfSpeechClass(contrast.base.partOfSpeech) === pos);
          const matches = relevant.filter(({ contrast, transformation }) =>
            transformation?.label === effect && contrast.retainedMeaning.length > 0);
          const match = [...matches].sort((a, b) => b.contrast.retainedMeaning.length - a.contrast.retainedMeaning.length)[0];
          if (match && !supporting.some(({ pair }) => areRelatedFamilies(pair.base, comparison.pair.base) ||
            areRelatedFamilies(pair.expanded, comparison.pair.expanded))) {
            supporting.push(comparison);
            supportingComparisons.push(match.contrast);
          }
          const competing = relevant.find(({ contrast }) => contrast.functionalChange !== null && contrast.functionalChange !== effect);
          if (competing) competingComparisons.push(competing.contrast);
        }
        if (!supportingComparisons.length) continue;
        const sample = supportingComparisons[0]!;
        const targetObservations = whole.map((sense) => targetContributionContrast(base, sense, input, frames));
        const contextFits = application.baseContext?.(sourceContext(base));
        const isCompatible = ({ transformation, contrast }: ReturnType<typeof contrastFor>) =>
          contextFits !== false && transformation?.label === effect && contrast.retainedMeaning.length > 0;
        const observed = targetObservations.find(isCompatible);
        const applicability = observed || contextFits === true ? "CONTEXT_SUPPORTED" : "SPECULATIVE_ANALOGY";
        const expectedPos = partOfSpeechClass(sample.expanded.partOfSpeech);
        const possibleDevelopment = contextFits === false
          ? `The written span “${group.unit.surface}” suggests a more tentative analogy for “${input.word}”: ${application.contextDescription}. The base sense does not establish that context here.`
          : `The written span “${group.unit.surface}” may help express “${input.word}” as ${develop(base.gloss)}.`;
        investigations.push({
          unit: group.unit,
          base: target.base,
          baseMeaning: refs([base])[0]!,
          independentMeaning: null,
          contribution: effect,
          applicability,
          explanation: `A source meaning for “${target.base.surface}” is “${base.gloss}”. In “${sample.base.form}” → “${sample.expanded.form}”, the paired meanings retain “${sample.retainedMeaning.join(" / ")}”. ${possibleDevelopment}`,
          observedTargetContrast: observed?.contrast ?? null,
          supportingComparisons: supportingComparisons.slice(0, 3),
          competingComparisons: competingComparisons.slice(0, 3),
          targetComparisons: targetObservations.map((observation) => ({
            sense: observation.contrast.expanded,
            compatibility: isCompatible(observation) ? "COMPATIBLE" :
              (observation.transformation?.develop && observation.transformation.label !== effect) ||
                (expectedPos && partOfSpeechClass(observation.contrast.expanded.partOfSpeech) &&
                  partOfSpeechClass(observation.contrast.expanded.partOfSpeech) !== expectedPos) ? "CONFLICTING" : "UNRESOLVED",
          })),
          claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        });
      }
    }
  }
  const ranked = investigations.sort((a, b) => b.supportingComparisons.length - a.supportingComparisons.length ||
    Number(b.observedTargetContrast !== null) - Number(a.observedTargetContrast !== null));
  if (!input.contextualContributionApplicability) return ranked.slice(0, 6);

  // Retain a representative of each material context before repeated senses
  // of the same part of speech and operation consume the display budget.
  const representedContexts = new Set<string>();
  const supportedFirst = [...ranked].sort((a, b) =>
    Number(b.applicability === "CONTEXT_SUPPORTED") - Number(a.applicability === "CONTEXT_SUPPORTED"));
  const representatives = supportedFirst.filter((row) => {
    const key = JSON.stringify([spanKey(row.unit), partOfSpeechClass(row.baseMeaning.partOfSpeech), row.contribution]);
    if (representedContexts.has(key)) return false;
    representedContexts.add(key);
    return true;
  });
  return [...new Set([...representatives, ...ranked])].slice(0, 6);
}

type SensePair = readonly [RecursiveFunctionalSourceSenseV0_1, RecursiveFunctionalSourceSenseV0_1];

function* sensePairs(
  bases: readonly RecursiveFunctionalSourceSenseV0_1[],
  expansions: readonly RecursiveFunctionalSourceSenseV0_1[],
): Generator<SensePair> {
  for (const base of bases) for (const expansion of expansions) yield [base, expansion];
}

function* roundRobin<T>(iterators: readonly Iterator<T>[]): Generator<T> {
  let active = iterators;
  while (active.length) {
    const next: Iterator<T>[] = [];
    for (const iterator of active) {
      const entry = iterator.next();
      if (!entry.done) {
        next.push(iterator);
        yield entry.value;
      }
    }
    active = next;
  }
}

function groupSensesByFamily(senses: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  const groups = new Map<string, RecursiveFunctionalSourceSenseV0_1[]>();
  for (const sense of senses) {
    const group = groups.get(sense.family) ?? [];
    group.push(sense);
    groups.set(sense.family, group);
  }
  return [...groups.values()];
}

export function buildRecursiveFunctionalEmbryoDiscoveryV0_1(
  value: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
): RecursiveFunctionalEmbryoDiscoveryV0_1 | null {
  if (!value || typeof value !== "object") return null;
  const { familyComparisons, agentFrames, ...local } = value;
  const parsed = recursiveFunctionalEmbryoDiscoveryLocalInputSchemaV0_1.safeParse(local);
  if (!parsed.success) return null;
  const input = parsed.data;
  const ordinaryPlan = planRecursiveFunctionalEmbryoDiscoveryV0_1(input.word);
  if (!ordinaryPlan || JSON.stringify(ordinaryPlan.spans) !== JSON.stringify(input.spans) ||
    !identityIsUnique(input.sourceSenses)) return null;
  const evidence = input.shortFormEvidence;
  const candidatePlan = evidence && ordinaryPlan.edges.length === 0
    ? shortFormPlan(input.word, evidence.nomination) : null;
  const baseForm = candidatePlan?.lookupForms[0];
  const probe = evidence?.comparisons.length && baseForm
    ? planShortFormShapeProbeV0_1(evidence.nomination, baseForm, [...input.sourceSenses, ...evidence.baseSenses])
    : undefined;
  const shortForm = evidence && candidatePlan &&
    JSON.stringify(evidence.spans) === JSON.stringify(candidatePlan.spans) &&
    input.sourceSenses.some((sense) => sense.family === "Kaikki" &&
      sense.recordId === evidence.nomination.recordId && sense.locator === evidence.nomination.locator &&
      sense.form === normalized(input.word) && sense.senseId) &&
    evidence.baseSenses.every((sense) => sense.family === "Kaikki" && sense.form === baseForm) &&
    evidence.baseSenses.some(independentlyAttestedShortBase) &&
    evidence.comparisons.every((sense) => sense.family === "OEWN" && sense.form === probe && sense.partOfSpeech === "verb") &&
    input.sourceSenses.length + evidence.baseSenses.length + evidence.comparisons.length <= MAX_RECURSIVE_SOURCE_SENSES_V0_1 &&
    identityIsUnique([...input.sourceSenses, ...evidence.baseSenses, ...evidence.comparisons])
    ? { plan: candidatePlan, ...evidence } : undefined;
  const plan = shortForm?.plan ?? ordinaryPlan;
  const perFormCounts = new Map<string, number>();
  for (const sense of input.sourceSenses) {
    const key = sense.family + "|" + normalized(sense.form);
    const count = (perFormCounts.get(key) ?? 0) + 1;
    if (count > MAX_RECURSIVE_SENSES_PER_FORM_V0_1) return null;
    perFormCounts.set(key, count);
  }
  const comparisonInput = familyComparisons === undefined ? null :
    recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1.safeParse({ ...input, familyComparisons, agentFrames });
  const contributionInvestigations = comparisonInput?.success ? investigateContributions(comparisonInput.data) ?? [] : [];

  const mixedSourceRetention = input.reasoningPolicy === MIXED_SOURCE_RECURSIVE_REASONING_POLICY;
  const threeStep = mixedSourceRetention || input.reasoningPolicy === THREE_STEP_RECURSIVE_REASONING_POLICY;
  const allSenses = input.sourceSenses;
  let sensePairsCompared = 0;
  const edgeSteps: RecursiveFunctionalEmbryoStepV0_1[] = [];
  const edgeStepKeys = new Set<string>();
  let searchCapped = plan.capped;
  const points = Array.from(input.word.normalize("NFC"));
  const rootEnd = points.length;
  const prioritizedEdges = plan.edges.map((edge) => {
    const baseSenses = meaningReferences(edge.base.surface, shortForm?.baseSenses ?? allSenses);
    const expandedSenses = meaningReferences(edge.expanded.surface, allSenses).filter((sense) => !shortForm ||
      (sense.recordId === shortForm.nomination.recordId && sense.locator === shortForm.nomination.locator && sense.senseId));
    const reachesWholeWord = edge.expanded.start === 0 && edge.expanded.end === rootEnd;
    return { edge, baseSenses, expandedSenses, score: Number(baseSenses.length > 0 && expandedSenses.length > 0) * 1000 +
      Number(reachesWholeWord) * 500 + Number(edge.base.reductionIds.length > 0) * 40 +
      Number(edge.expanded.reductionIds.length > 0) * 20 +
      (edge.base.end - edge.base.start) };
  }).sort((a, b) => b.score - a.score ||
    (a.edge.expanded.end - a.edge.expanded.start) - (b.edge.expanded.end - b.edge.expanded.start) ||
    a.edge.base.start - b.edge.base.start || a.edge.base.end - b.edge.base.end,
  );
  const pairCount = prioritizedEdges.reduce((sum, edge) => sum + edge.baseSenses.length * edge.expandedSenses.length, 0);
  // Spend the same budget across edges and source pairings instead of exhausting
  // the Cartesian product of earlier edges before visiting a later transition.
  const scheduledPairs = new Map<number, SensePair[]>();
  const rebalance = mixedSourceRetention && pairCount > MAX_RECURSIVE_SENSE_PAIRS_V0_1;
  if (rebalance) {
    const edgeIterators = prioritizedEdges.flatMap(({ baseSenses, expandedSenses }, index) => {
      if (!baseSenses.length || !expandedSenses.length) return [];
      const families = groupSensesByFamily(baseSenses).flatMap((bases) =>
        groupSensesByFamily(expandedSenses).map((expansions) => sensePairs(bases, expansions)));
      return [(function* () {
        for (const pair of roundRobin(families)) yield { index, pair };
      })()];
    });
    let scheduledCount = 0;
    for (const { index, pair } of roundRobin(edgeIterators)) {
      const pairs = scheduledPairs.get(index) ?? [];
      pairs.push(pair);
      scheduledPairs.set(index, pairs);
      if (++scheduledCount === MAX_RECURSIVE_SENSE_PAIRS_V0_1) break;
    }
    searchCapped = true;
  }
  for (const [index, { edge, baseSenses, expandedSenses }] of prioritizedEdges.entries()) {
    const additions = addedSpans(points, edge.base, edge.expanded, plan.spans);
    const addedComponents = additions.map((span) => componentMeanings(span, allSenses));
    const addedSenses = addedComponents.map(({ senses }) => senses);
    const pairs = rebalance ? scheduledPairs.get(index) ?? [] : sensePairs(baseSenses, expandedSenses);
    for (const [base, expanded] of pairs) {
      if (sensePairsCompared >= MAX_RECURSIVE_SENSE_PAIRS_V0_1) {
        searchCapped = true;
        break;
      }
      sensePairsCompared++;
      const relationEvidence = relationEvidenceForPair(base, expanded);
      const expandsToWholeWord = edge.expanded.start === 0 && edge.expanded.end === rootEnd;
      const nativeProperty = input.nativeAlbanianPropertyTransformation && expandsToWholeWord
        ? inferAlbanianPropertyTransformation(base, expanded, allSenses, relationEvidence) : null;
      const legacy = shortForm ? inferShortFormTransformation(base, expanded, shortForm.comparisons, relationEvidence)
        : nativeProperty ?? inferTransformation(base, expanded, addedSenses.flat(),
        allSenses, relationEvidence, expandsToWholeWord, threeStep && additions.length === 1, input.passiveResultMorphology);
      const product = !shortForm && expandsToWholeWord ? inferComparativeCreatedProduct(base, expanded, allSenses, relationEvidence) : null;
      for (const transformation of [legacy, product]) {
        if (!transformation) continue;
        const displayedAddedSenses = addedSenses.map((senses) => transformation.contributionIsContextualOnly
          ? [] : relevantComponentSenses(senses, base, expanded, transformation));
        const addedMeaningMatch = (index: number) => transformation.contributionIsContextualOnly
          ? "UNKNOWN_OR_NULL" as const : addedComponents[index]?.match ?? "UNKNOWN_OR_NULL";
        const supportedIndex = addedSenses.findIndex((senses) =>
          senses.some((sense) => transformation.supportingSenses.some((support) => sameSourceSense(sense, support))));
        const contributionIndex = supportedIndex >= 0 ? supportedIndex : additions.length === 1
          ? 0
          : transformation.label.includes("directed toward its performer")
            ? additions.findIndex((span, index) => span.start < edge.base.start &&
              (addedComponents[index]?.match ?? "UNKNOWN_OR_NULL") !== "EXACT_FORM")
            : -1;
        const componentContributions = displayedAddedSenses.map((_, index) =>
          index === contributionIndex ? transformation.contribution : null);
        const stepKey = sourceSensePairKey(base, expanded) + "|" + edge.base.start + ":" + edge.expanded.end +
          "|" + spanKey(edge.base) + "|" + spanKey(edge.expanded) + "|" + transformation.label;
        if (edgeStepKeys.has(stepKey)) continue;
        edgeStepKeys.add(stepKey);
        const addedComponentResults = additions.map((span, index) => {
          const senses = displayedAddedSenses[index] ?? [];
          return {
            span,
            sourceMeanings: refs(senses),
            sourceMeaningMatch: addedMeaningMatch(index),
            contributionHypothesis: componentContributions[index] ?? null,
            independentMeaning: null,
          };
        });
        const used = [...new Map([
          base, expanded, ...displayedAddedSenses.flat(), ...transformation.supportingSenses,
        ].map((sense) => [sourceSenseKey(sense), sense] as const)).values()];
        edgeSteps.push({
          from: edge.base,
          to: edge.expanded,
          transformation: transformation.label,
          explanation: explanationFor(edge.base, edge.expanded, base, expanded,
            additions.map((span, index) => ({
              span, senses: displayedAddedSenses[index] ?? [],
              sourceMeaningMatch: addedMeaningMatch(index),
              contributionHypothesis: componentContributions[index] ?? null,
            })), transformation.label, relationEvidence, transformation.relationshipStatus, transformation.contributionIsContextualOnly) +
            (transformation.comparisonExplanation ? " " + transformation.comparisonExplanation : ""),
          baseSense: refs([base])[0]!,
          expandedSense: refs([expanded])[0]!,
          addedComponents: addedComponentResults,
          sourceReferences: refs(used),
          sourceRelationEvidence: transformation.relationEvidence,
          ...(transformation.comparativeGrammarEvidence ? { comparativeGrammarEvidence: transformation.comparativeGrammarEvidence } : {}),
          senseRelationshipStatus: transformation.relationshipStatus,
          claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        });
      }
    }
  }

  const rootSpan = input.spans.find(({ start, end }) => start === 0 &&
    end === Array.from(input.word.normalize("NFC")).length);
  if (!rootSpan) return null;
  const wholeWordSenses = meaningReferences(rootSpan.surface, allSenses);
  const isSpecific = (step: RecursiveFunctionalEmbryoStepV0_1) =>
    step.senseRelationshipStatus === "SUPPORTED_EXPLORATORY" &&
    step.transformation !== "a functional contribution is retained across the expansion";
  const orderedSteps = [...edgeSteps].sort((a, b) => Number(isSpecific(b)) - Number(isSpecific(a)));
  const completeKeys = new Set<string>();
  const alternatives: RecursiveFunctionalEmbryoAlternativeV0_1[] = [];
  // Keep comparative event readings local to this exact pair. They do not
  // compete with existing complete chains or supply evidence for onward joins.
  const firstSteps = orderedSteps.filter((step) => step.senseRelationshipStatus === "SUPPORTED_EXPLORATORY" &&
    !isLocalComparativeTransformation(step.transformation));
  const lastSteps = firstSteps.filter(({ to }) => to.start === rootSpan.start && to.end === rootSpan.end);
  const canJoin = (first: RecursiveFunctionalEmbryoStepV0_1, second: RecursiveFunctionalEmbryoStepV0_1) =>
    spanKey(first.to) === spanKey(second.from) &&
    normalized(first.to.surface) === normalized(second.from.surface) &&
    sourceSenseKey(first.expandedSense) === sourceSenseKey(second.baseSense) &&
    senseRestrictionMatches(first.expandedSense, second.expandedSense);
  const addComplete = (steps: RecursiveFunctionalEmbryoStepV0_1[]) => {
    const target = steps[steps.length - 1]!.expandedSense;
    alternatives.push({
      status: "COMPLETE_CHAIN",
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      steps,
      wholeWordSenses: [target],
      explanation: steps.map(({ explanation }) => explanation).join(" ") +
        " Together these source-meaning contrasts provide an exploratory chain for “" +
        input.word + "”. The bound whole-word source sense is “" + target.gloss + "”." +
        " The functional relationship is generated reasoning, not source-reported morphology.",
      unresolvedTransitions: [],
      unresolvedComponents: steps.flatMap((step) => step.addedComponents)
        .filter(({ sourceMeaningMatch }) => sourceMeaningMatch !== "EXACT_FORM")
        .map(({ span }) => ({ span, meaning: null })),
    });
  };
  if (threeStep) {
    const endpointKey = (span: RecursiveFunctionalSpanV0_1, sense: RecursiveFunctionalSourceReferenceV0_1) =>
      spanKey(span) + "|" + sourceSenseKey(sense);
    const byArrival = new Map<string, RecursiveFunctionalEmbryoStepV0_1[]>();
    for (const step of firstSteps) {
      const key = endpointKey(step.to, step.expandedSense);
      const arrivals = byArrival.get(key) ?? [];
      arrivals.push(step);
      byArrival.set(key, arrivals);
    }
    const incoming = (step: RecursiveFunctionalEmbryoStepV0_1) =>
      byArrival.get(endpointKey(step.from, step.baseSense)) ?? [];
    const candidates: RecursiveFunctionalEmbryoStepV0_1[][] = [];
    let examined = 0;
    threeStepSearch: for (const last of lastSteps) for (const middle of incoming(last)) {
      if (examined >= MAX_THREE_STEP_JOIN_CANDIDATES) {
        searchCapped = true;
        break threeStepSearch;
      }
      examined++;
      if (!canJoin(middle, last)) continue;
      for (const first of incoming(middle)) {
        if (examined >= MAX_THREE_STEP_JOIN_CANDIDATES) {
          searchCapped = true;
          break threeStepSearch;
        }
        examined++;
        const steps = [first, middle, last];
        if (!canJoin(first, middle) || steps.filter(isSpecific).length < 2) continue;
        const key = JSON.stringify(steps.map((step) =>
          [spanKey(step.from), spanKey(step.to), sourceSensePairKey(step.baseSense, step.expandedSense), step.transformation]));
        if (completeKeys.has(key)) continue;
        completeKeys.add(key);
        candidates.push(steps);
      }
    }
    candidates.sort((a, b) => b.filter(isSpecific).length - a.filter(isSpecific).length);
    if (candidates.length > MAX_THREE_STEP_ALTERNATIVES) searchCapped = true;
    candidates.slice(0, MAX_THREE_STEP_ALTERNATIVES).forEach(addComplete);
  }
  const completeLimit = alternatives.length ? MAX_RECURSIVE_ALTERNATIVES_V0_1 - 1 : MAX_RECURSIVE_ALTERNATIVES_V0_1;
  completeSearch: for (const specificity of [2, 1, 0]) {
    for (const first of firstSteps) for (const second of lastSteps) {
      if (Number(isSpecific(first)) + Number(isSpecific(second)) !== specificity || !canJoin(first, second)) continue;
      const key = sourceSensePairKey(first.baseSense, first.expandedSense) + "->" +
        sourceSensePairKey(second.baseSense, second.expandedSense) + "|" + spanKey(first.from) + ":" + spanKey(second.to);
      if (completeKeys.has(key)) continue;
      if (alternatives.length >= completeLimit) {
        searchCapped = true;
        break completeSearch;
      }
      completeKeys.add(key);
      addComplete([first, second]);
    }
  }
  const usedStepKeys = new Set(alternatives.flatMap(({ steps }) => steps.map((step) =>
    sourceSensePairKey(step.baseSense,
      step.expandedSense) + "|" + spanKey(step.from) + "|" + spanKey(step.to),
  )));
  const chainIntermediates = new Set(alternatives.flatMap(({ steps }) => steps.slice(0, -1).map((step) => spanKey(step.to))));
  const partialScore = (step: RecursiveFunctionalEmbryoStepV0_1) =>
    Number(chainIntermediates.has(spanKey(step.from)) || chainIntermediates.has(spanKey(step.to))) * 4 +
    Number(isSpecific(step)) * 2 +
    Number(step.baseSense.family === step.expandedSense.family);
  const partialPriority = (step: RecursiveFunctionalEmbryoStepV0_1) =>
    isLocalComparativeTransformation(step.transformation) ? 1 :
      step.senseRelationshipStatus === "SUPPORTED_EXPLORATORY" ? 2 : 0;
  const hasLocalComparative = edgeSteps.some((step) => isLocalComparativeTransformation(step.transformation));
  const orderedPartials = [...orderedSteps].sort((a, b) =>
    (hasLocalComparative ? partialPriority(b) - partialPriority(a) : 0) || partialScore(b) - partialScore(a));
  const eligiblePartials = orderedPartials.filter((step) => {
    const key = sourceSensePairKey(step.baseSense,
      step.expandedSense) + "|" + spanKey(step.from) + "|" + spanKey(step.to);
    const product = step.transformation === COMPARATIVE_CREATED_PRODUCT;
    const partialKey = product ? key + "|" + COMPARATIVE_CREATED_PRODUCT : key;
    if (usedStepKeys.has(partialKey)) return false;
    if (product) usedStepKeys.add(partialKey);
    return true;
  });
  // Under crowding, keep a representative of each supported transformation
  // before spending another slot on the same relationship. Keep exact senses.
  const distinctPartials = new Set<RecursiveFunctionalEmbryoStepV0_1>();
  if (mixedSourceRetention && eligiblePartials.length > MAX_RECURSIVE_ALTERNATIVES_V0_1 - alternatives.length) {
    const represented = new Set(alternatives.flatMap(({ steps }) => steps.map(({ transformation }) => transformation)));
    for (const step of eligiblePartials) {
      if (step.senseRelationshipStatus !== "SUPPORTED_EXPLORATORY" || !step.transformation ||
        represented.has(step.transformation)) continue;
      represented.add(step.transformation);
      distinctPartials.add(step);
    }
  }
  const selectedPartials = [...distinctPartials, ...eligiblePartials.filter((step) => !distinctPartials.has(step))];
  for (const step of selectedPartials) {
    const reachesWholeWord = step.to.start === rootSpan.start && step.to.end === rootSpan.end;
    const unresolvedTransitions = reachesWholeWord ? [] : [{
      from: step.to,
      to: rootSpan,
      reason: wholeWordSenses.length === 0
        ? "No whole-word source sense is available to compare with this intermediate sense."
        : threeStep ? "No compatible onward transition was established for this exact intermediate source sense."
          : "No compatible second transition was established for this exact intermediate source sense.",
    }];
    if (alternatives.length >= MAX_RECURSIVE_ALTERNATIVES_V0_1) {
      searchCapped = true;
      break;
    }
    alternatives.push({
      status: "PARTIAL_CHAIN",
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      steps: [step],
      wholeWordSenses: reachesWholeWord
        ? [step.expandedSense]
        : refs(wholeWordSenses),
      explanation: step.explanation + (unresolvedTransitions.length
        ? " The next transition to “" + input.word + "” remains unresolved."
        : " This local transition is useful, while the preceding expansion remains unresolved."),
      unresolvedTransitions,
      unresolvedComponents: step.addedComponents.filter(({ sourceMeaningMatch }) =>
        sourceMeaningMatch !== "EXACT_FORM")
        .map(({ span }) => ({ span, meaning: null })),
    });
  }
  const sorted = alternatives.sort((a, b) =>
    Number(b.status === "COMPLETE_CHAIN") - Number(a.status === "COMPLETE_CHAIN") ||
    b.steps.filter(isSpecific).length - a.steps.filter(isSpecific).length ||
    (threeStep ? b.steps.length - a.steps.length : 0) ||
    a.steps[0]!.from.start - b.steps[0]!.from.start ||
    a.steps[0]!.from.end - b.steps[0]!.from.end ||
    a.steps.map(({ baseSense }) => baseSense.recordId + ":" + baseSense.senseOrdinal + ":" + baseSense.glossOrdinal).join("|")
      .localeCompare(b.steps.map(({ baseSense }) => baseSense.recordId + ":" + baseSense.senseOrdinal + ":" + baseSense.glossOrdinal).join("|")),
  ).slice(0, MAX_RECURSIVE_ALTERNATIVES_V0_1);
  const supported = sorted.length > 0 || contributionInvestigations.length > 0;
  return {
    schemaVersion: "open-instrument.recursive-functional-embryo-discovery.v0_1",
    inputForm: input.word,
    status: supported ? "SUPPORTED" : "NULL",
    alternatives: sorted,
    wholeWordSenses: refs(wholeWordSenses),
    ...(contributionInvestigations.length ? { contributionInvestigations } : {}),
    metrics: {
      structuralSpans: plan.spans.length,
      candidateEdges: plan.edges.length,
      sensePairsCompared,
      sourceSenseCount: allSenses.length + (shortForm ? shortForm.baseSenses.length + shortForm.comparisons.length : 0),
      sourceLimitsReached: input.sourceLimitsReached || searchCapped,
      searchDepth: threeStep ? 3 : 2,
    },
    noSingleWinner: true,
    userDecisionPosture: "user_decides",
    automaticInterpretationSelection: "DISABLED",
    reasonCodes: supported ? [] : [input.sourceSenses.length
      ? "NO_SUPPORTED_RECURSIVE_FUNCTIONAL_TRANSITION"
      : "RECURSIVE_SOURCE_MEANINGS_UNAVAILABLE"],
  };
}


export const recursiveVoiceEvidenceSchemaV0_1 = z.array(z.object({
  sourceRecordId: z.string().min(1).max(240), soundIndex: z.number().int().nonnegative(),
  rawIpa: z.string().max(1200).nullable(), status: z.enum(["SUPPORTED", "NULL"]),
  voicePath: z.array(z.enum(["A", "E", "I", "O", "U", "Y", "Ë"])).max(80),
  reasonCodes: z.array(z.string().max(240)).max(24),
}).strict()).max(24);
export type RecursiveVoiceEvidenceV0_1 = z.infer<typeof recursiveVoiceEvidenceSchemaV0_1>;
export type ContextualVoicePronunciationReferenceV0_1 = Readonly<{
  evidenceIndex: number;
  formRole: "BASE" | "EXPANDED" | "COMPONENT";
  form: string;
}>;
export type ContextualVoiceComparisonV0_1 = Readonly<{
  classification: "SUPPORTING" | "COMPETING";
  scopes: readonly ("WHOLE_COMPONENT" | "FUNCTIONAL_DEVELOPMENT" | "INDIVIDUAL_VOICE_CONTEXT" | "CONTRASTING_OR_UNRESOLVED")[];
  base: string;
  expanded: string;
  change: string | null;
  voiceContext: Readonly<{
    relation: "ADDED" | "RETAINED";
    targetNeighbors: readonly [string | null, string | null];
    comparisonNeighbors: readonly [string | null, string | null];
  }> | null;
}>;
export type ContextualVoiceInvestigationV0_1 = Readonly<{
  event: Readonly<{ eventId: string; voice: SevenVoiceKey; sourcePosition: number }>;
  relation: "ADDED" | "RETAINED";
  base: RecursiveFunctionalSpanV0_1;
  expanded: RecursiveFunctionalSpanV0_1;
  component: RecursiveFunctionalSpanV0_1 | null;
  neighboringText: string;
  baseMeaning: string;
  wholeMeaning: string | null;
  componentContribution: string | null;
  property: DoctrineFunctionalProfileDatumV0_1 | null;
  explanation: string;
  alternatives: readonly string[];
  comparisons: readonly ContextualVoiceComparisonV0_1[];
  sourceReferences: readonly RecursiveFunctionalSourceReferenceV0_1[];
  pronunciationEvidenceRefs: readonly ContextualVoicePronunciationReferenceV0_1[];
  individualContribution: "CONTEXTUAL_HYPOTHESIS" | "UNKNOWN_OR_NULL";
  claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS";
}>;

export type ContextualVoiceInvestigationResultV0_1 = Readonly<{
  investigations: readonly ContextualVoiceInvestigationV0_1[];
  truncated: boolean;
}>;

type ContextualVoiceContextV0_1 = Readonly<{
  base: RecursiveFunctionalSpanV0_1;
  expanded: RecursiveFunctionalSpanV0_1;
  baseSense: RecursiveFunctionalSourceReferenceV0_1;
  target: RecursiveFunctionalSourceReferenceV0_1 | null;
  component: RecursiveFunctionalSpanV0_1 | null;
  contribution: string | null;
  change: string | null;
  comparisons: readonly Readonly<{
    classification: "SUPPORTING" | "COMPETING";
    contrast: FunctionalContrast;
  }>[];
}>;

function normalizedWrittenPoints(value: string) {
  return Array.from(normalized(value));
}

function insertedRange(base: string, expanded: string) {
  const basePoints = normalizedWrittenPoints(base);
  const expandedPoints = normalizedWrittenPoints(expanded);
  if (expandedPoints.length <= basePoints.length) return null;
  let prefix = 0;
  while (prefix < basePoints.length && basePoints[prefix] === expandedPoints[prefix]) prefix++;
  let suffix = 0;
  while (suffix < basePoints.length - prefix && suffix < expandedPoints.length - prefix &&
    basePoints[basePoints.length - 1 - suffix] === expandedPoints[expandedPoints.length - 1 - suffix]) suffix++;
  if (prefix + suffix !== basePoints.length) return null;
  return {
    insertedStart: prefix,
    insertedEnd: expandedPoints.length - suffix,
    baseSuffixStart: basePoints.length - suffix,
    delta: expandedPoints.length - basePoints.length,
    baseLength: basePoints.length,
  };
}

function neighborsAt(points: readonly string[], position: number): readonly [string | null, string | null] {
  return [points[position - 1] ?? null, points[position + 1] ?? null];
}

function unchangedBasePosition(position: number, range: NonNullable<ReturnType<typeof insertedRange>>) {
  if (position < range.insertedStart) return position;
  if (position >= range.insertedEnd) return position - range.delta;
  return null;
}

function exactWrittenForm(sourceForm: string, surface: string) {
  return normalized(sourceForm) === normalized(surface) || normalized(sourceForm) === "-" + normalized(surface);
}

function sourceRecordIdentityKey(source: RecursiveFunctionalSourceReferenceV0_1) {
  return JSON.stringify([source.family, source.form, source.recordId, source.locator]);
}

function fullSourceSenseIdentity(source: RecursiveFunctionalSourceReferenceV0_1) {
  return [source.family, source.form, source.partOfSpeech, source.recordId, source.locator,
    source.senseId, source.senseOrdinal, source.glossOrdinal, source.gloss] as const;
}

function compactVoiceSourceReferences(sources: readonly RecursiveFunctionalSourceReferenceV0_1[]) {
  const unique = new Map<string, RecursiveFunctionalSourceReferenceV0_1>();
  for (const source of sources) {
    const reference: RecursiveFunctionalSourceReferenceV0_1 = {
      family: source.family,
      form: source.form,
      partOfSpeech: source.partOfSpeech,
      recordId: source.recordId,
      locator: source.locator,
      senseId: source.senseId,
      senseOrdinal: source.senseOrdinal,
      glossOrdinal: source.glossOrdinal,
      gloss: source.gloss,
    };
    const identity = JSON.stringify(fullSourceSenseIdentity(reference));
    if (!unique.has(identity)) unique.set(identity, reference);
  }
  return [...unique.values()];
}

function comparisonVoiceContext(
  voice: SevenVoiceKey,
  relation: "ADDED" | "RETAINED",
  comparison: FunctionalContrast,
  targetRange: ReturnType<typeof insertedRange>,
  targetPosition: number,
  targetNeighbors: readonly [string | null, string | null],
) {
  const comparisonRange = insertedRange(comparison.base.form, comparison.expanded.form);
  if (!targetRange || !comparisonRange) return null;
  const comparisonBase = analyzeStructuralInputV0_2(comparison.base.form);
  const comparisonExpanded = analyzeStructuralInputV0_2(comparison.expanded.form);
  if (comparisonBase.inputVoiceSequenceStatus !== "complete" || comparisonExpanded.inputVoiceSequenceStatus !== "complete") return null;
  const comparisonPoints = normalizedWrittenPoints(comparison.expanded.form);
  if (relation === "ADDED" &&
    (targetPosition < targetRange.insertedStart || targetPosition >= targetRange.insertedEnd)) return null;
  if (relation === "RETAINED") {
    const basePosition = unchangedBasePosition(targetPosition, targetRange);
    if (basePosition === null || basePosition < 0 || basePosition >= targetRange.baseLength) return null;
  }
  const comparisonEvent = comparisonExpanded.inputVoiceEvents.find((candidate) => {
    if (candidate.voice !== voice ||
      JSON.stringify(neighborsAt(comparisonPoints, candidate.sourcePosition)) !== JSON.stringify(targetNeighbors)) return false;
    if (relation === "ADDED") {
      return candidate.sourcePosition >= comparisonRange.insertedStart && candidate.sourcePosition < comparisonRange.insertedEnd;
    }
    const basePosition = unchangedBasePosition(candidate.sourcePosition, comparisonRange);
    return basePosition !== null && comparisonBase.inputVoiceEvents.some(({ voice: baseVoice, sourcePosition }) =>
      baseVoice === voice && sourcePosition === basePosition);
  });
  if (!comparisonEvent) return null;
  return {
    relation,
    targetNeighbors,
    comparisonNeighbors: neighborsAt(comparisonPoints, comparisonEvent.sourcePosition),
  } as const;
}

/** Contextual comparison of existing functional results; no new source lookups or operator registry. */
export function investigateRecursiveVoicesV0_1(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  result: RecursiveFunctionalEmbryoDiscoveryV0_1,
  evidence: RecursiveVoiceEvidenceV0_1 = [],
): ContextualVoiceInvestigationResultV0_1 {
  const structure = analyzeStructuralInputV0_2(input.word);
  if (structure.inputVoiceSequenceStatus !== "complete") return { investigations: [], truncated: false };
  const parsedEvidence = recursiveVoiceEvidenceSchemaV0_1.safeParse(evidence);
  const pronunciation = parsedEvidence.success ? parsedEvidence.data : [];
  const points = normalizedWrittenPoints(input.word);
  const contexts: ContextualVoiceContextV0_1[] = [
    ...(result.contributionInvestigations ?? []).map((c) => ({
      base: c.base, expanded: { surface: input.word, start: 0, end: points.length, reductionIds: [] },
      baseSense: c.baseMeaning,
      target: c.observedTargetContrast?.expanded ?? null,
      component: c.unit, contribution: c.contribution,
      change: c.observedTargetContrast?.functionalChange ?? null,
      comparisons: [
        ...c.supportingComparisons.map((contrast) => ({ classification: "SUPPORTING" as const, contrast })),
        ...c.competingComparisons.map((contrast) => ({ classification: "COMPETING" as const, contrast })),
      ],
    })),
    ...result.alternatives.flatMap((a) => a.steps.map((step) => ({
      base: step.from, expanded: step.to, baseSense: step.baseSense, target: step.expandedSense,
      component: step.addedComponents.length === 1 ? step.addedComponents[0]!.span : null,
      contribution: step.addedComponents.length === 1 ? step.addedComponents[0]!.contributionHypothesis : null,
      change: step.senseRelationshipStatus === "SUPPORTED_EXPLORATORY" ? step.transformation : null,
      comparisons: [],
    }))),
  ];
  // Investigate source-sense pairs even when the earlier transition classifier left the relation open.
  // These are candidates, never a reconstructed source-derived-form assertion.
  for (const { base, unit } of planRecursiveContributionUnitsV0_1(input.word, input.spans, input.sourceSenses)) {
    for (const baseSense of meaningReferences(base.surface, input.sourceSenses)) {
      for (const target of meaningReferences(input.word, input.sourceSenses)) {
        contexts.push({ base, expanded: { surface: input.word, start: 0, end: points.length, reductionIds: [] },
          baseSense, target, component: unit, contribution: null, change: null, comparisons: [] });
      }
    }
  }
  const output: ContextualVoiceInvestigationV0_1[] = [];
  const seen = new Set<string>();
  const contextLimitReached = contexts.length > 128;
  const evidenceSources = pronunciation.map((row) => {
    const identities = new Map<string, RecursiveFunctionalSourceReferenceV0_1>();
    for (const source of input.sourceSenses) {
      if (source.recordId === row.sourceRecordId) identities.set(sourceRecordIdentityKey(source), source);
    }
    return identities.size === 1 ? [...identities.values()][0]! : null;
  });
  for (const context of contexts.slice(0, 128)) {
    for (const event of structure.inputVoiceEvents.filter(({ sourcePosition: p }) => p >= context.expanded.start && p < context.expanded.end)) {
      const retained = event.sourcePosition >= context.base.start && event.sourcePosition < context.base.end;
      const profile = getSevenVoiceDoctrineFunctionalProfileV0_1(event.voice);
      if (!profile) continue;
      // Match independently reported base/target content, never the doctrine text we generate.
      const positiveText = (source: RecursiveFunctionalSourceReferenceV0_1 | null) => source ?
        sourceContext({ ...source, synonyms: [], relatedForms: [] }) : "";
      const baseText = positiveText(context.baseSense);
      const targetText = positiveText(context.target);
      const semanticMatch = (property: DoctrineFunctionalProfileDatumV0_1, textValue: string) =>
        terms(property.id.replaceAll("_", " ")).some((term) => term.length >= 4 &&
          terms(textValue).some((word) => word.length >= 4 && (term.startsWith(word) || word.startsWith(term))));
      const properties = profile.functionalProperties.filter((property) =>
        retained ? semanticMatch(property, baseText) && semanticMatch(property, targetText) :
          semanticMatch(property, targetText) && !semanticMatch(property, baseText));
      // A source-aligned change of grammatical/function expression is a contextual transformation,
      // not evidence that this vowel caused the whole component's contribution.
      const sharedProperty = structure.inputVoiceEvents.some((other) => other.sourcePosition >= context.base.start && other.sourcePosition < context.base.end &&
        getSevenVoiceDoctrineFunctionalProfileV0_1(other.voice)?.functionalProperties.some((property) => semanticMatch(property, baseText) && semanticMatch(property, targetText)));
      const changedExpression = !retained && (context.change || sharedProperty) && context.target &&
        context.baseSense.partOfSpeech !== context.target.partOfSpeech &&
        (context.contribution !== null || sharedProperty);
      if (changedExpression) {
        const transformation = profile.functionalProperties.find(({ id }) => id === "transformation");
        if (transformation && !properties.includes(transformation)) properties.push(transformation);
      }
      const relation = retained ? "RETAINED" as const : "ADDED" as const;
      const targetRange = insertedRange(context.base.surface, context.expanded.surface);
      const eventPosition = event.sourcePosition - context.expanded.start;
      const targetNeighbors = neighborsAt(points, event.sourcePosition);
      const comparisons: ContextualVoiceComparisonV0_1[] = context.comparisons.slice(0, 8).map(({ classification, contrast }) => {
        const voiceContext = comparisonVoiceContext(event.voice, relation, contrast, targetRange, eventPosition, targetNeighbors);
        const scopes: ContextualVoiceComparisonV0_1["scopes"][number][] = [];
        if (classification === "COMPETING") scopes.push("CONTRASTING_OR_UNRESOLVED");
        else scopes.push(contrast.functionalChange ? "FUNCTIONAL_DEVELOPMENT" : "WHOLE_COMPONENT");
        if (voiceContext) scopes.push("INDIVIDUAL_VOICE_CONTEXT");
        return { classification, scopes, base: contrast.base.form, expanded: contrast.expanded.form,
          change: contrast.functionalChange, voiceContext };
      });
      const alignedSupport = comparisons.find(({ classification, voiceContext }) => classification === "SUPPORTING" && voiceContext);
      const broadSupport = comparisons.find(({ classification }) => classification === "SUPPORTING");
      const competing = comparisons.find(({ classification }) => classification === "COMPETING");
      const comparisonSummary = [
        alignedSupport?.voiceContext
          ? "A supporting comparison, “" + alignedSupport.base + "” → “" + alignedSupport.expanded +
            "”, places the same " + event.voice + " event beside the same neighboring written letters. " +
            "This makes the event relevant for comparison, not an individual cause of the functional change."
          : broadSupport
            ? "Supporting comparisons inform the wider component's functional development, but none aligns this " +
              event.voice + " event closely enough to inform its individual contribution."
            : null,
        competing
          ? "A competing comparison, “" + competing.base + "” → “" + competing.expanded +
            "”, presents another development and remains unresolved alongside this hypothesis."
          : null,
      ].filter((value): value is string => value !== null).join(" ");
      const eventLabel = event.voice + "@" + event.sourcePosition;
      const whole = context.target?.gloss ?? null;
      const componentSources = context.component
        ? meaningReferences(context.component.surface, input.sourceSenses).filter(({ form }) => exactWrittenForm(form, context.component!.surface))
        : [];
      const pronunciationEvidenceRefs: ContextualVoicePronunciationReferenceV0_1[] = [];
      const bindSources = [
        ...(exactWrittenForm(context.baseSense.form, context.base.surface)
          ? [{ source: context.baseSense, formRole: "BASE" as const }] : []),
        ...(context.target && exactWrittenForm(context.target.form, context.expanded.surface)
          ? [{ source: context.target, formRole: "EXPANDED" as const }] : []),
        ...componentSources.map((source) => ({ source, formRole: "COMPONENT" as const })),
      ];
      for (let evidenceIndex = 0; evidenceIndex < evidenceSources.length; evidenceIndex++) {
        const source = evidenceSources[evidenceIndex];
        if (!source) continue;
        for (const binding of bindSources) {
          if (sourceRecordIdentityKey(source) !== sourceRecordIdentityKey(binding.source)) continue;
          const reference = { evidenceIndex, formRole: binding.formRole, form: source.form };
          if (!pronunciationEvidenceRefs.some((prior) => prior.evidenceIndex === reference.evidenceIndex &&
            prior.formRole === reference.formRole && prior.form === reference.form)) pronunciationEvidenceRefs.push(reference);
        }
      }
      for (const property of properties.length ? properties : [null]) {
        const relationText = retained ? "is retained" : "is introduced";
        const componentText = context.component ? " with “" + context.component.surface + "”" : "";
        const explanation = property
          ? eventLabel + " " + relationText + componentText + " as “" + context.base.surface + "” (“" +
            context.baseSense.gloss + "”) develops into “" + context.expanded.surface + "”" +
            (whole ? " (“" + whole + "”)" : "") + ". " +
            (retained
              ? "Its doctrine property “" + property.id.replaceAll("_", " ") +
                "” offers a possible continuity reading: this function remains available while the larger expression develops."
              : "Its doctrine property “" + property.id.replaceAll("_", " ") +
                "” offers a possible contextual reading of this functional change" +
                (context.change && context.contribution ? ": " + context.contribution :
                  ": the retained base function can be expressed in a different form, while the specific transition remains open") + ".") +
            " The component and its other letters remain part of the explanation; the Voice's individual responsibility is unresolved." +
            (comparisonSummary ? " " + comparisonSummary : "")
          : eventLabel + " " + relationText + componentText + " in “" + context.base.surface + "” → “" +
            context.expanded.surface + "”. " +
            (context.change ?? (context.contribution
              ? "The component analogy proposes: " + context.contribution + "; the target transition remains unresolved"
              : "The relationship remains open for investigation")) +
            ". This comparison does not yet distinguish an individual " + event.voice + " contribution." +
            (comparisonSummary ? " " + comparisonSummary : "");
        const investigation: ContextualVoiceInvestigationV0_1 = {
          event: { eventId: event.eventId, voice: event.voice, sourcePosition: event.sourcePosition },
          relation, base: context.base, expanded: context.expanded, component: context.component,
          neighboringText: points.slice(Math.max(0, event.sourcePosition - 2), event.sourcePosition + 3).join(""),
          baseMeaning: context.baseSense.gloss, wholeMeaning: whole, componentContribution: context.contribution,
          property, explanation,
          alternatives: ["The whole component and its consonantal context may carry this development without a separable Voice function.",
            ...(context.change ? [] : ["The target transition is unresolved; analogy does not establish the target function."])],
          comparisons, sourceReferences: compactVoiceSourceReferences([
            context.baseSense, ...(context.target ? [context.target] : []), ...componentSources,
            ...context.comparisons.slice(0, 8).flatMap(({ contrast }) => [contrast.base, contrast.expanded]),
          ]),
          pronunciationEvidenceRefs,
          individualContribution: property ? "CONTEXTUAL_HYPOTHESIS" : "UNKNOWN_OR_NULL",
          claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        };
        const identity = JSON.stringify({
          spans: [
            [investigation.base.surface, investigation.base.start, investigation.base.end, investigation.base.reductionIds],
            [investigation.expanded.surface, investigation.expanded.start, investigation.expanded.end, investigation.expanded.reductionIds],
            investigation.component ? [investigation.component.surface, investigation.component.start,
              investigation.component.end, investigation.component.reductionIds] : null,
          ],
          baseSense: fullSourceSenseIdentity(context.baseSense),
          targetSense: context.target ? fullSourceSenseIdentity(context.target) : null,
          event: [investigation.event.eventId, investigation.event.voice, investigation.event.sourcePosition],
          relation: investigation.relation,
          contribution: investigation.componentContribution,
          property: investigation.property,
          comparisons: investigation.comparisons,
          sourceReferences: investigation.sourceReferences.map(fullSourceSenseIdentity),
          pronunciationEvidenceRefs: investigation.pronunciationEvidenceRefs,
          explanation: investigation.explanation,
        });
        if (seen.has(identity)) continue;
        seen.add(identity);
        output.push(investigation);
      }
    }
  }
  const sorted = output.sort((a, b) => {
    const propertyOrder = Number(b.property !== null) - Number(a.property !== null);
    if (propertyOrder) return propertyOrder;
    const left = JSON.stringify(a);
    const right = JSON.stringify(b);
    return left < right ? -1 : left > right ? 1 : 0;
  });
  return { investigations: sorted.slice(0, 48), truncated: contextLimitReached || sorted.length > 48 };
}

type IntegratedOperationBundleV0_1 = Readonly<{
  wholeWordContext?: AlbanianWholeWordContextV0_1;
  readDerivativeDescriptor?: ReadDerivativeDescriptor;
  predicateFrames?: readonly GeneralizedSourceSenseV0_1[];
  generalized?: unknown;
  independentComposition?: unknown;
  independentCompositionInput?: unknown;
  partialComponentRecords?: unknown;
  linkedActivityEvidence?: unknown;
  relationalPointerEvidence?: unknown;
  nativeDomainToAgent?: unknown;
  nativeDomainToAgentSourceDerivedInput?: unknown;
  nativeDomainToAgentComponentReading?: unknown;
  nativeCognitiveStateToContent?: unknown;
  nativeCognitiveStateToContentSourceInput?: unknown;
  nativeSeparativeEventToState?: unknown;
  nativeSeparativeEventToStateInput?: unknown;
}>;

type IntegratedComponentDraftV0_1 = Readonly<{
  span: RecursiveFunctionalSpanV0_1;
  role: string;
  sourceForm: string;
  sourceReference: RecursiveFunctionalSourceReferenceV0_1 | null;
  sourceMeaning: string | null;
  evidenceReference: string | null;
  contributionHypothesis: string | null;
}>;

type IntegratedConnectionDraftV0_1 = Readonly<{
  operation: IntegratedFunctionalEvidenceOperationV0_1;
  functionalBridgeStatus: "COMPATIBLE" | "UNRESOLVED";
  target: RecursiveFunctionalSourceReferenceV0_1;
  components: readonly IntegratedComponentDraftV0_1[];
  action: string | null;
  interaction: string | null;
  changedState: string | null;
  operationExplanation: string;
  alternatives: readonly string[];
  agentFrameIdentities?: readonly string[];
  requiredComponentRoles?: readonly string[];
  boundComponentRoles?: readonly string[];
  unboundComponentRoles?: readonly string[];
}>;

export const exactSourceReference = (source: RecursiveFunctionalSourceSenseV0_1): RecursiveFunctionalSourceReferenceV0_1 => ({
  family: source.family,
  form: source.form,
  partOfSpeech: source.partOfSpeech,
  recordId: source.recordId,
  locator: source.locator,
  senseId: source.senseId,
  senseOrdinal: source.senseOrdinal,
  glossOrdinal: source.glossOrdinal,
  gloss: source.gloss,
});

const sourceIdentity = (source: RecursiveFunctionalSourceReferenceV0_1) => JSON.stringify([
  source.family, source.form, source.partOfSpeech, source.recordId, source.locator,
  source.senseId, source.senseOrdinal, source.glossOrdinal, source.gloss,
]);

function operationSenseMatches(
  source: RecursiveFunctionalSourceSenseV0_1,
  record: Readonly<{ form: string; sourceRecordId: string; entryLocator: string; senseId: string | null }>,
  gloss: string,
) {
  return source.family === "Kaikki" && source.form === record.form &&
    source.recordId === record.sourceRecordId && source.locator === record.entryLocator &&
    source.senseId === record.senseId && source.gloss === gloss;
}

function uniqueOperationSense(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  record: Readonly<{ form: string; sourceRecordId: string; entryLocator: string; senseId: string | null }>,
  gloss: string,
) {
  const matches = input.sourceSenses.filter((source) => operationSenseMatches(source, record, gloss));
  return matches.length === 1 ? exactSourceReference(matches[0]!) : null;
}

function uniqueIndexedOperationSense(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  record: Readonly<{ form: string; sourceRecordId: string; entryLocator: string }>,
  senseId: string | null,
  senseOrdinal: number,
  glossOrdinal: number,
  gloss: string,
) {
  const matches = input.sourceSenses.filter((source) => source.family === "Kaikki" &&
    source.form === record.form && source.recordId === record.sourceRecordId &&
    source.locator === record.entryLocator && source.senseId === senseId &&
    source.senseOrdinal === senseOrdinal && source.glossOrdinal === glossOrdinal && source.gloss === gloss);
  return matches.length === 1 ? exactSourceReference(matches[0]!) : null;
}

function sourceSpan(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1, surface: string) {
  const points = Array.from(input.word.normalize("NFC"));
  const matches = input.spans.filter((span) =>
    normalized(span.surface) === normalized(surface) &&
    points.slice(span.start, span.end).join("") === span.surface.normalize("NFC"),
  );
  return matches.length === 1 ? matches[0]! : null;
}

function operationFrameIdentity(frame: Readonly<{ senseId: string; lemma: string; synsetId: string; definition: string }>) {
  return JSON.stringify([frame.senseId, frame.lemma, frame.synsetId, frame.definition]);
}

function stableValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stableValue);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).filter(([, member]) => member !== undefined)
      .sort(([left], [right]) => left.localeCompare(right, "en"))
      .map(([key, member]) => [key, stableValue(member)]));
  }
  return value;
}

function sameIntegratedStructure(left: unknown, right: unknown) {
  return JSON.stringify(stableValue(left)) === JSON.stringify(stableValue(right));
}

// Probe definitions only for an already observed verb-to-verb expansion with a
// complementary noun. Both the lookup and client replay use the same steps.
function predicateSteps(recursive: RecursiveFunctionalEmbryoDiscoveryV0_1) {
  return recursive.alternatives.flatMap(({ steps }) => steps.filter((step) =>
    step.to.surface === recursive.inputForm && step.baseSense.family === "Kaikki" &&
    step.expandedSense.family === "Kaikki" && step.baseSense.partOfSpeech === "verb" &&
    step.expandedSense.partOfSpeech === "verb" && step.addedComponents.length === 1 &&
    step.addedComponents[0]?.sourceMeanings.some((s) => s.family === "Kaikki" && s.partOfSpeech === "noun"),
  ));
}

export function predicateComparisonLemmasV0_1(recursive: RecursiveFunctionalEmbryoDiscoveryV0_1) {
  return [...new Set(predicateSteps(recursive).flatMap((s) => generalizedComparisonLemmasV0_1(s.expandedSense.gloss)))].slice(0, 4);
}

export const predicateFramesSchemaV0_1 = z.array(generalizedSourceSenseSchemaV0_1).max(32)
  .refine((rows) => rows.every((s) => s.family === "OEWN" && s.partOfSpeech === "verb" &&
    validReference(s)) &&
    new Set(rows.map(sourceIdentity)).size === rows.length);

// A comparison definition can distinguish what an action acts on or uses.
// Bind the initial affirmative clause only: a second disjunct may describe
// an entirely different way to perform the same whole-word action.
// A target's annotations can narrow the lexical readings without asserting
// that the second unit is the grammatical object of the first.
function annotatedPredicateMatches(gloss: string, annotation: string, lemma: string, isAlternative: boolean) {
  if (!/^to [a-z]+$/u.test(annotation)) return false;
  if (!isAlternative) {
    // Compare complete alternatives. A restriction belongs to its gloss,
    // including any commas or semicolons inside the parentheses.
    let depth = 0;
    let start = 0;
    const alternatives: string[] = [];
    for (let index = 0; index < gloss.length; index++) {
      const character = gloss[index];
      if (character === "(") depth++;
      if (character === ")") depth--;
      if (depth < 0) return false;
      if (depth === 0 && (character === "," || character === ";")) {
        alternatives.push(gloss.slice(start, index));
        start = index + 1;
      }
    }
    if (depth !== 0) return false;
    alternatives.push(gloss.slice(start));
    return alternatives.some((part) =>
      part.trim().toLowerCase().replace(/^to /u, "") === annotation.slice(3));
  }
  const [inflection, ...readings] = gloss.split(";");
  if (!inflection?.endsWith(" of " + lemma) || readings.length !== 1) return false;
  // Only explicit alternatives of the inflected verb count, not words in
  // the grammatical description or incidental mentions in examples.
  const clauses = readings[0]!.trim().split(/,\s*/u);
  const verb = annotation.slice(3);
  return clauses.every((clause) => {
    const match = /^“[a-z/]+ ([a-z]+(?:\/[a-z]+)*)”$/u.exec(clause);
    return match?.[1]?.split("/").some((form) => form === verb || form === verb + "s");
  });
}

function annotatedPredicateComposition(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  context: AlbanianWholeWordContextV0_1 | undefined,
): IntegratedConnectionDraftV0_1 | undefined {
  if (!context || context.inputForm !== input.word || context.entries.length !== 1) return;
  const owner = context.entries[0]!;
  const history = owner.etymology;
  if (!history || normalized(owner.headword) !== normalized(input.word) ||
    !validKaikkiRecordReference(owner.headword, owner.recordId, owner.locator)) return;
  const targets = context.senses.map(({ evidence }) => evidence).filter((sense) =>
    sense.family === "Kaikki" && sense.recordId === owner.recordId);
  if (targets.length !== 1) return;
  const sense = targets[0]!;
  if (!sense.senseId || sense.definitions.length !== 1 || sense.partOfSpeech !== owner.partOfSpeech) return;
  const target = uniqueIndexedOperationSense(input, {
    form: owner.headword, sourceRecordId: owner.recordId, entryLocator: owner.locator,
  }, sense.senseId, sense.senseOrdinal, 0, sense.definitions[0]!);
  if (!target || target.partOfSpeech !== owner.partOfSpeech || sense.form !== owner.headword ||
    sense.locator !== owner.locator) return;

  const templates = history.templates.filter(({ name }) => name === "af");
  if (templates.length !== 1) return;
  const template = templates[0]!;
  const { args } = template;
  const lemma = args["2"];
  const written = args.alt1 ?? lemma;
  const noun = args["3"];
  const suffix = args["4"];
  const action = args.t1;
  const object = args.t2;
  if (args["1"] !== "sq" || !lemma || !written || !noun || !action || !object ||
    Object.keys(args).some((key) => !["1", "2", "3", "4", "alt1", "t1", "t2"].includes(key)) ||
    (suffix !== undefined && !/^-[\p{L}\p{M}]+$/u.test(suffix))) return;
  const expansion = written + " (“" + action + "”) + " + noun + " (“" + object + "”)" +
    (suffix ? " + " + suffix : "");
  if (template.expansion !== expansion || !history.text?.includes("From " + expansion + ".")) return;
  const linked = (form: string, base: string) => {
    const links = history.links.filter((link) => link.sourceForm === form);
    return links.length === 1 && links[0]!.reference === base + "#Albanian";
  };
  if (!linked(written, lemma) || !linked(noun, noun) || (suffix && !linked(suffix, suffix))) return;

  const predicateSpan = sourceSpan(input, written);
  const nounSpan = sourceSpan(input, noun);
  if (!predicateSpan || !nounSpan || predicateSpan.start !== 0 ||
    predicateSpan.end !== nounSpan.start || nounSpan.end <= nounSpan.start) return;
  const points = Array.from(input.word.normalize("NFC"));
  const ending = suffix ? sourceSpan(input, suffix.slice(1)) : null;
  if (suffix && (!ending || ending.start < nounSpan.end || ending.end !== points.length)) return;
  const gap = points.slice(nounSpan.end, ending?.start ?? points.length).join("");
  const unresolved = [gap, ending?.surface].filter(Boolean);

  const sources = input.sourceSenses.filter((source) =>
    source.family === "Kaikki" && source.senseId && validReference(source));
  const predicates = sources.filter((source) => source.form === written && source.partOfSpeech === "verb" &&
    annotatedPredicateMatches(source.gloss, action, lemma, written !== lemma));
  const nouns = sources.filter((source) => source.form === noun && source.partOfSpeech === "noun" &&
    source.gloss === object);
  if (predicates.length !== 1 || nouns.length !== 1) return;
  const predicate = predicates[0]!;
  const argument = nouns[0]!;
  const evidenceReference = owner.locator + "#etymology_templates[" + history.templates.indexOf(template) + "]";
  const interaction = action + " " + object;
  const explanation = predicateSpan.surface + " can mean “" + action + "” and " + nounSpan.surface +
    " means “" + object + ".” Together they may express “" + interaction + "”, a possible motivation for the “" +
    target.gloss + "” reading of " + input.word + ". “" + object + "” is a possible object of the action. " +
    "The actor remains unresolved." + (unresolved.length ?
      " The contributions of " + unresolved.join(" and ") + " remain unresolved." : "");
  return {
    operation: "PREDICATE_ARGUMENT_COMPOSITION", functionalBridgeStatus: "UNRESOLVED", target,
    components: [
      { span: predicateSpan, role: "annotated predicate", sourceForm: predicate.form,
        sourceMeaning: predicate.gloss, sourceReference: exactSourceReference(predicate),
        contributionHypothesis: action, evidenceReference },
      { span: nounSpan, role: "possible object", sourceForm: argument.form,
        sourceMeaning: argument.gloss, sourceReference: exactSourceReference(argument),
        contributionHypothesis: "may be what the predicate concerns", evidenceReference },
    ],
    action, interaction, changedState: null, operationExplanation: explanation,
    alternatives: ["Kaikki reports the component meanings in “" + expansion + "” (" + evidenceReference +
      "). Their functional interaction is an exploratory hypothesis."],
  };
}

function predicateCompositions(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  recursive: RecursiveFunctionalEmbryoDiscoveryV0_1, frames: readonly GeneralizedSourceSenseV0_1[]) {
  const drafts: IntegratedConnectionDraftV0_1[] = [];
  for (const step of predicateSteps(recursive)) {
    const noun = step.addedComponents[0]!;
    const targets = generalizedComparisonLemmasV0_1(step.expandedSense.gloss);
    const verbs = generalizedComparisonLemmasV0_1(step.baseSense.gloss);
    for (const frame of frames.filter((f) => targets.includes(f.form))) {
      const clause = frame.gloss.split(/[,;.]|\s+(?:or|and|but|to)\s+/iu, 1)[0]!.trim();
      const match = /^([a-z]+)\s+(?:(with|using)\s+)?(?:(?:one['’]s|the|a|an|some)\s+)?([a-z]+)$/iu.exec(clause);
      if (!match || !verbs.includes(match[1]!.toLowerCase())) continue;
      const role = match[2] ? "means used in the action" : "object of the action";
      for (const written of noun.sourceMeanings) {
        if (written.family !== "Kaikki" || written.partOfSpeech !== "noun" ||
          normalized(written.form) !== normalized(noun.span.surface)) continue;
        const row = input.sourceSenses.find((s) => sourceIdentity(s) === sourceIdentity(written));
        if (!row) continue;
        for (const meaning of [row, ...inflectionReferences(row, input.sourceSenses)]) {
          if (meaning.family !== "Kaikki" || !meaning.gloss.split(/[,;]/u).some((g) =>
            stemToken(g.trim().replace(/^(?:a|an|the) /iu, "")) === stemToken(match[3]!))) continue;
          const inflection = meaning === row ? "" : ` via “${row.form}” (“${row.gloss}” · ${row.locator})`;
          const explanation = `In “${input.word}”, “${step.from.surface}” supplies the action “${match[1]}”. “${noun.span.surface}” supplies its ${role === "object of the action" ? "object" : "means"}, “${meaning.gloss}”${inflection}. Together they specify “${clause}”, one way to realize the target sense “${step.expandedSense.gloss}”.`;
          drafts.push({
            operation: "PREDICATE_ARGUMENT_COMPOSITION", target: step.expandedSense, functionalBridgeStatus: "COMPATIBLE",
            components: [
              { span: step.from, role: "action", sourceForm: step.baseSense.form, sourceReference: step.baseSense,
                sourceMeaning: step.baseSense.gloss, contributionHypothesis: match[1]!, evidenceReference: frame.locator },
              { span: noun.span, role, sourceForm: meaning.form, sourceReference: exactSourceReference(meaning),
                sourceMeaning: meaning.gloss, contributionHypothesis: clause, evidenceReference: frame.locator },
            ],
            action: match[1]!, interaction: clause, changedState: null, operationExplanation: explanation,
            alternatives: [`OEWN comparison “${frame.form}”: “${frame.gloss}” (${frame.locator}).`],
          });
        }
      }
    }
  }
  return drafts;
}

function possibilityAffix(source: RecursiveFunctionalSourceSenseV0_1) {
  return source.partOfSpeech === "suffix" && source.form.startsWith("-") &&
    !/\b(?:not|never|unable|incapable)\b/iu.test(source.gloss) &&
    /\b(?:comparable|equivalent) to -able\b|\b(?:able|capable) to be\b/iu.test(source.gloss);
}

function isPossibilityAction({ partOfSpeech, gloss }: RecursiveFunctionalSourceSenseV0_1) {
  return partOfSpeech === "verb" && /^to [a-z]/iu.test(gloss) && !/\b(?:not|without|form of)\b/iu.test(gloss);
}

// A source link nominates the verb. An explicit ability gloss on its owner
// corroborates the verb sense, conservatively excluding unrelated homographs.
function abilityGlossSupportsAction(ownerGloss: string, actionGloss: string, negativeOwner: boolean) {
  const action = /^to ([a-z]+)$/iu.exec(actionGloss.trim())?.[1]?.toLowerCase();
  if (!action) return false;
  const pattern = negativeOwner ? /^un([a-z]+)(?:able|ible)$/u : /^([a-z]+)(?:able|ible)$/u;
  return ownerGloss.toLowerCase().split(/[,;]/u).some((gloss) => {
    const stem = pattern.exec(gloss.trim())?.[1];
    return !!stem && stem.length >= 3 && (
      stem === action || stem + "e" === action || stem.replace(/([b-df-hj-np-tv-z])\1$/u, "$1") === action
    );
  });
}

type PossibilityCandidate = Readonly<{
  modifierSpan: RecursiveFunctionalSpanV0_1;
  absence: RecursiveFunctionalSourceSenseV0_1;
  actionSpan: RecursiveFunctionalSpanV0_1;
  action: RecursiveFunctionalSourceSenseV0_1;
  linkedAction?: Readonly<{
    owner: RecursiveFunctionalSourceSenseV0_1;
    assertion: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number];
  }>;
  affixSpan?: RecursiveFunctionalSpanV0_1;
  affix?: RecursiveFunctionalSourceSenseV0_1;
  related?: Readonly<{
    affixForm: string;
    derivedForm: RecursiveFunctionalSourceSenseV0_1["relatedForms"][number];
    citedForm: string;
    citations: readonly RecursiveFunctionalSourceSenseV0_1[];
    conditionSpan: RecursiveFunctionalSpanV0_1;
    condition: RecursiveFunctionalSourceSenseV0_1;
  }>;
}>;

function possibilityCandidates(
  word: string,
  spans: readonly RecursiveFunctionalSpanV0_1[],
  sourceSenses: readonly RecursiveFunctionalSourceSenseV0_1[],
  actionLookupForms = new Set<string>(),
) {
  const whole = normalized(word);
  const length = [...word.normalize("NFC")].length;
  const senses = sourceSenses.filter((source) => source.family === "Kaikki" && source.senseId);
  if (!identityIsUnique(senses)) return [];
  const exact = (span: RecursiveFunctionalSpanV0_1) => senses.filter(({ form }) => exactWrittenForm(form, span.surface));
  const isAbsence = ({ partOfSpeech, gloss }: RecursiveFunctionalSourceSenseV0_1) =>
    (partOfSpeech === "prep" && /^without(?:, minus)?$/iu.test(gloss)) ||
    (partOfSpeech === "prefix" && /^a negating prefix\b/iu.test(gloss));
  const modifierSpan = spans.find((span) => span.start === 0 && span.end < length && exact(span).some(isAbsence));
  if (!modifierSpan) return [];
  const absence = exact(modifierSpan).find(isAbsence)!;
  return spans.filter((span) => span.start === modifierSpan.end && span.end < length).flatMap<PossibilityCandidate>((actionSpan) => {
    const exactActions = exact(actionSpan).filter(isPossibilityAction);
    const endSpans = spans.filter((span) => span.start >= actionSpan.end && span.end === length);
    const affixSpan = endSpans.find((span) => span.start === actionSpan.end && exact(span).some(possibilityAffix));
    if (!exactActions.length) {
      if (!affixSpan || exact(actionSpan).some(({ partOfSpeech }) => partOfSpeech === "verb")) return [];
      const affix = exact(affixSpan).find(possibilityAffix)!;
      const embedded = spans.find((span) => span.start === actionSpan.start && span.end === length);
      const owners = senses.filter((sense) => /^(?:adj|adjective)$/u.test(sense.partOfSpeech ?? "") &&
        (normalized(sense.form) === whole || (embedded && normalized(sense.form) === normalized(embedded.surface))));
      return owners.flatMap((owner) => owner.relatedForms.flatMap((assertion) => {
        const identity = assertion.sourceRelationAssertion;
        if (assertion.relation !== "SOURCE_RELATED_FORM" || identity.assertionScope !== "SOURCE_SENSE" ||
            identity.sourceSenseIdentityStatus !== "VERIFIED" || !relatedAssertionIsWellFormed(owner, assertion)) return [];
        const form = normalized(assertion.form);
        if (!/^\p{L}{2,24}$/u.test(form) || form === whole || form === normalized(actionSpan.surface) ||
            (!actionLookupForms.has(form) && actionLookupForms.size >= 4)) return [];
        actionLookupForms.add(form);
        return senses.filter((sense) => normalized(sense.form) === form && isPossibilityAction(sense) &&
          abilityGlossSupportsAction(owner.gloss, sense.gloss, normalized(owner.form) === whole)).map((action) => ({
          modifierSpan, absence, actionSpan, action, affixSpan, affix, linkedAction: { owner, assertion },
        }));
      }));
    }
    const isCondition = ({ partOfSpeech, gloss }: RecursiveFunctionalSourceSenseV0_1) =>
      partOfSpeech === "suffix" && /\bforming nouns denoting the (?:state|condition)\b/iu.test(gloss);
    const conditionSpan = endSpans.find((span) => span.start > actionSpan.end && exact(span).some(isCondition));
    const condition = conditionSpan && exact(conditionSpan).find(isCondition);
    return exactActions.flatMap<PossibilityCandidate>((action) => {
      const common = { modifierSpan, absence, actionSpan, action };
      if (affixSpan) return [{ ...common, affixSpan, affix: exact(affixSpan).find(possibilityAffix), related: undefined }];
      if (!conditionSpan || !condition) return [];
      // The target may identify a cited form. The action record must independently
      // list the corresponding derivative, and the affix must supply its own function.
      return action.relatedForms.flatMap((derivedForm) => {
        const derived = normalized(derivedForm.form);
        const base = normalized(action.form);
        if (derivedForm.relation !== "SOURCE_DERIVED_FORM" ||
            (derivedForm.sourceRelationAssertion.assertionScope !== "SOURCE_RECORD" &&
              derivedForm.sourceRelationAssertion.sourceSenseIdentityStatus !== "VERIFIED") ||
            !derived.startsWith(base)) return [];
        const suffix = derived.slice(base.length);
        if (!/^\p{L}{2,6}$/u.test(suffix)) return [];
        const citedForm = normalized(modifierSpan.surface) + derived;
        const citations = senses.filter(({ form, partOfSpeech, gloss }) =>
          normalized(form) === whole && partOfSpeech === "noun" &&
          normalized(gloss) === `abstract noun of ${citedForm}`).slice(0, 4);
        if (!citations.length) return [];
        const affixForm = "-" + suffix;
        return [{ ...common, affixSpan: undefined, affix: senses.find((sense) =>
          normalized(sense.form) === affixForm && possibilityAffix(sense)),
        related: { affixForm, derivedForm, citedForm, citations, conditionSpan, condition } }];
      });
    });
  }).slice(0, 12);
}

export function planRelatedPossibilityAffixesV0_1(
  word: string,
  spans: readonly RecursiveFunctionalSpanV0_1[],
  senses: readonly RecursiveFunctionalSourceSenseV0_1[],
): string[] {
  return [...new Set(possibilityCandidates(word, spans, senses).flatMap(({ related }) =>
    related ? [related.affixForm] : []))].sort().slice(0, 4);
}

export function planRelatedPossibilityActionsV0_1(
  word: string,
  spans: readonly RecursiveFunctionalSpanV0_1[],
  senses: readonly RecursiveFunctionalSourceSenseV0_1[],
): string[] {
  const forms = new Set<string>();
  possibilityCandidates(word, spans, senses, forms);
  return [...forms];
}

const spatialRelations = new Map([
  ["above", "above"], ["over", "above"], ["below", "beneath"],
  ["beneath", "beneath"], ["under", "beneath"], ["underneath", "beneath"],
]);

function pointerMatchesOwner(owner: RecursiveFunctionalSourceSenseV0_1) {
  const assertion = owner.alternativeVerbAssertion;
  if (!assertion || owner.partOfSpeech !== "verb" || !owner.senseId ||
    !validReference(owner) || !relatedAssertionIsWellFormed(owner, assertion) ||
    assertion.sourceRelationAssertion.assertionScope !== "SOURCE_SENSE" ||
    assertion.sourceRelationAssertion.sourceSenseIdentityStatus !== "VERIFIED" ||
    assertion.sourceRelationAssertion.sourceAssertionOrdinal !== 0) return false;
  const cited = /^alternative form of (\p{L}+)(?: \([^)]+\))?\.?$/u.exec(normalized(owner.gloss))?.[1];
  return cited === normalized(assertion.form) && cited !== normalized(owner.form) &&
    /^\p{L}{2,24}$/u.test(assertion.form);
}

export function planRelationalPointerV0_1(
  plan: RecursiveFunctionalEmbryoPlanV0_1,
  word: string,
  senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const points = Array.from(word.normalize("NFC"));
  const targets = meaningReferences(word, senses).flatMap((target) => {
    if (target.family !== "Kaikki" || target.partOfSpeech !== "verb" || !target.senseId || !validReference(target)) return [];
    const lemmas = coordinatedBareLemmas(target.gloss, "to ");
    return lemmas.length === 1 ? [{ target, lemma: lemmas[0]! }] : [];
  });
  const pointerOwners = senses.filter(pointerMatchesOwner);
  if (!targets.length || !pointerOwners.length) return null;
  for (const edge of plan.edges) {
    if (edge.expanded.start !== 0 || edge.expanded.end !== points.length) continue;
    const owners = pointerOwners.filter(({ form }) => normalized(form) === normalized(edge.base.surface));
    if (owners.length !== 1 || !owners[0]?.alternativeVerbAssertion) continue;
    if (normalized(owners[0].alternativeVerbAssertion.form) === normalized(word)) continue;
    const additions = addedSpans(points, edge.base, edge.expanded, plan.spans);
    const [added] = additions;
    if (additions.length !== 1 || !added || !plan.spans.some((span) => spanKey(span) === spanKey(added))) continue;
    const modifiers = meaningReferences(added.surface, senses).filter((sense) =>
      sense.family === "Kaikki" && !!sense.senseId && validReference(sense) &&
      (sense.partOfSpeech === "adv" && normalized(sense.gloss) === "together" ||
        sense.partOfSpeech === "prep" && spatialRelations.has(normalized(sense.gloss))));
    if (!modifiers.length) continue;
    return {
      edge, added, modifiers, targets, owner: owners[0], assertion: owners[0].alternativeVerbAssertion,
      lemmas: [...new Set(targets.map(({ lemma }) => lemma))],
    };
  }
  return null;
}

function relationalActionComparison(
  action: RecursiveFunctionalSourceSenseV0_1,
  modifier: RecursiveFunctionalSourceSenseV0_1,
  comparison: RecursiveFunctionalSourceSenseV0_1,
) {
  const definition = comparison.gloss.trim().toLowerCase().replace(/\.$/u, "");
  if (modifier.partOfSpeech === "adv") {
    const predicates = coordinatedBareLemmas(action.gloss, "to ");
    // Require an explicitly attested contact action, an exact conjunction sense, and a causal result witness.
    const contact = predicates.some((predicate) => /^(?:glue|fasten)$/u.test(predicate)) ||
      predicates.filter((predicate) => /^(?:adhere|stick|bond|join|attach|connect)$/u.test(predicate)).length >= 2;
    const result = /^cause to be (attached|joined|connected|fastened|bonded)$/u.exec(definition)?.[1];
    if (contact && result) return {
      contribution: "The added component can relate the affected entities as together.",
      interaction: `The action “${action.gloss}” may bring affected entities together in an attachment relationship.`,
      changedState: `The affected entities may be ${result} to one another.`,
    };
    return null;
  }
  const spatial = spatialRelations.get(normalized(modifier.gloss));
  const [, verb, article, object] = /^to ([a-z]+) (a|an) ([a-z]+)$/u.exec(action.gloss.trim().toLowerCase()) ?? [];
  // Match a retained action and object before the witnessed relative position, e.g. singular or plural marks.
  const [, witnessedVerb, witnessedArticle, witnessedObject, plural, direction] =
    /^([a-z]+) (a|an) ([a-z]+)(?: or ([a-z]+))? (above|over|below|beneath|under|underneath)(?: to [a-z ]+)?$/u.exec(definition) ?? [];
  if (!spatial || !object || verb !== witnessedVerb || article !== witnessedArticle || object !== witnessedObject ||
    (plural && plural !== object + "s") || !direction || spatialRelations.get(direction) !== spatial) return null;
  return {
    contribution: `The added component specifies a position ${spatial} the affected material.`,
    interaction: `The action “${action.gloss}” is retained, with the ${object} placed ${spatial} the affected material.`,
    changedState: `The ${object} may lie ${spatial} the affected material.`,
  };
}

function contextualNounSplits(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const points = [...word];
  if (word !== word.normalize("NFC")) return [];
  const bySide = (start: number, end: number) => {
    const surface = points.slice(start, end).join("");
    const span = spans.find((row) => row.start === start && row.end === end &&
      row.surface === surface && !row.reductionIds.length);
    return span ? meaningReferences(surface, senses).filter((sense) =>
      sense.family === "Kaikki" && sense.partOfSpeech === "noun" && !!sense.senseId && validReference(sense))
      .map((sense) => ({ span, sense })) : [];
  };
  return Array.from({ length: Math.max(0, points.length - 3) }, (_, i) => i + 2)
    .map((end) => ({ prefix: bySide(0, end), suffix: bySide(end, points.length) }))
    .filter(({ prefix, suffix }) => prefix.length && suffix.length);
}

function contextualKnowledgeCandidates(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const targetGlosses = new Set(meaningReferences(word, senses).filter((sense) =>
    sense.family === "Kaikki" && sense.partOfSpeech === "noun" && !!sense.senseId && validReference(sense))
    .flatMap((sense) => generalizedComparisonLemmasV0_1(sense.gloss)));
  const related = [...targetGlosses].flatMap((gloss) => knowledgeByGloss.get(gloss)?.slice(0, 4) ?? []).slice(0, 4);
  if (!related.length) return [];
  return contextualNounSplits(word, spans, senses).flatMap((split) => related.flatMap((knowledge) => {
    const candidates = knowledge.components.map((role) => split[role.side]
      .filter(({ sense }) => normalized(sense.gloss.trim()) === normalized(role.gloss.trim()))
      .map((entry) => ({ ...entry, role })));
    const first = candidates[0] ?? [];
    const second = candidates[1];
    const bindings = second ? first.flatMap((left) => second.map((right) => [left, right])) : first.map((row) => [row]);
    return bindings.map((bound) => ({ knowledge, bound: bound.sort((a, b) => a.span.start - b.span.start) }));
  }));
}

export function selectStructuredFunctionalKnowledgeV0_2(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const retained = new Map<string, RetainedKnowledge>();
  for (const split of contextualNounSplits(word, spans, senses)) for (const { sense } of split.prefix) {
    for (const record of (structuredByPrefix.get(sense.gloss.trim().toLowerCase()) ?? []).slice(0, 4)) {
      const grounding = functionalKnowledge.get(record.groundingId);
      if (grounding && grounding.components.every((role) => split[role.side].some(({ sense: candidate }) =>
        normalized(candidate.gloss.trim()) === normalized(role.gloss.trim())))) {
        retained.set(record.id, { record, grounding });
        if (retained.size === 4) return [...retained.values()];
      }
    }
  }
  return [...retained.values()];
}

export function selectStructuredActionKnowledgeV0_2(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const actions = senses.flatMap((sense) => {
    if (sense.family !== "Kaikki" || sense.partOfSpeech !== "verb" || !sense.senseId || !validReference(sense) ||
      !/^to [a-z]+(?: [a-z]+){0,2}(?:[,;] (?:to )?[a-z]+(?: [a-z]+){0,2})*\.?$/iu.test(sense.gloss)) return [];
    const records = generalizedComparisonLemmasV0_1(sense.gloss.replace(/\.$/u, ""))
      .flatMap((lemma) => structuredByActionLemma.get(lemma) ?? []);
    return records.length ? [{ sense, records }] : [];
  });
  if (!actions.length) return [];
  const exactSpans = new Set(spans.map(spanKey));
  const wordLength = [...word].length;
  const edges = planRecursiveFunctionalEmbryoDiscoveryV0_1(word)?.edges ?? [];
  const candidates = new Map<string, {
    record: z.infer<typeof structuredRecordSchema>;
    sense: RecursiveFunctionalSourceSenseV0_1;
    span: RecursiveFunctionalSpanV0_1;
  }>();
  for (const { base, expanded } of edges) {
    if (base.start !== 0 || expanded.start !== 0 || expanded.end !== wordLength || !exactSpans.has(spanKey(base))) continue;
    for (const { sense, records } of actions) {
      if (normalized(sense.form) !== normalized(base.surface)) continue;
      for (const record of records) {
        const key = JSON.stringify([record.id, spanKey(base), sourceIdentity(sense)]);
        candidates.set(key, { record, sense, span: base });
        if (candidates.size === MAX_ACTION_KNOWLEDGE) return [...candidates.values()];
      }
    }
  }
  return [...candidates.values()];
}

function actionKnowledgeWitnessMatches(
  record: z.infer<typeof structuredRecordSchema>, witness: GeneralizedSourceSenseV0_1,
) {
  const expected = record.application?.witness;
  return !!expected && witness.family === "OEWN" && witness.partOfSpeech === "verb" && validReference(witness) &&
    witness.form === expected.form && witness.recordId === expected.recordId && witness.locator === expected.locator &&
    witness.senseId === expected.senseId && witness.gloss === expected.gloss && witness.glossOrdinal === 0;
}

export function retainStructuredActionKnowledgeV0_2(
  nominations: ReturnType<typeof selectStructuredActionKnowledgeV0_2>,
  witnesses: readonly GeneralizedSourceSenseV0_1[],
) {
  const retained = new Map<string, z.infer<typeof retainedActionKnowledgeSchema>>();
  for (const { record } of nominations) {
    const witness = witnesses.find((candidate) => actionKnowledgeWitnessMatches(record, candidate));
    if (witness) retained.set(record.id, { record, witness });
  }
  return [...retained.values()];
}

function assessWrittenRole(
  role: z.infer<typeof writtenRoleSchema>, sense: RecursiveFunctionalSourceSenseV0_1,
): Readonly<{ status: "COMPATIBLE" | "UNKNOWN" | "CONFLICTING"; reason: string | null }> {
  if (sense.partOfSpeech !== role.partOfSpeech ||
    (role.glosses && !role.glosses.some((eligible) => normalized(eligible) === normalized(sense.gloss)))) {
    return { status: "CONFLICTING", reason: null };
  }
  const featureMatches = ({ field, value }: z.infer<typeof writtenRoleFeatureSchema>) =>
    sense.writtenRoleSourceFeatures?.[field].some((feature) => feature === value);
  const supports = role.semanticEvidence?.supports.find(featureMatches);
  const conflicts = role.semanticEvidence?.conflicts.find(featureMatches);
  if (conflicts && !supports) return { status: "CONFLICTING", reason: null };
  if (conflicts) return { status: "UNKNOWN", reason: "Source signals about this role are mixed." };
  if (supports) return {
    status: "COMPATIBLE",
    reason: "Role evidence from this source sense: " + supports.value + ".",
  };
  if (role.glosses && !role.semanticEvidence) return { status: "COMPATIBLE", reason: null };
  return { status: "UNKNOWN", reason: "Applicability to the " + role.name + " role remains unresolved." };
}

function nominateWrittenRoleBindings(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const points = [...word];
  const local = new Map<string, RecursiveFunctionalSourceSenseV0_1[]>();
  for (const sense of senses) {
    const key = normalized(sense.form);
    if (sense.family !== "Kaikki" || !sense.senseId || !validReference(sense) || key === normalized(word)) continue;
    const list = local.get(key) ?? [];
    list.push(sense);
    local.set(key, list);
  }
  const exact = spans.filter(({ surface, start, end }) =>
    start >= 0 && end > start && end <= points.length && end - start < points.length &&
    points.slice(start, end).join("") === surface);
  const matches = (span: RecursiveFunctionalSpanV0_1, role: z.infer<typeof writtenRoleSchema>) =>
    (local.get(normalized(span.surface)) ?? []).flatMap((sense) => {
      const tags = sense.writtenRoleSourceFeatures?.tags ?? [];
      if (tags.includes("form-of") || tags.includes("alt-of")) return [];
      if (!role.glosses && (sense.participleOf || sense.alternativeVerbAssertion ||
        /\b(?:inflection of|form of|synonym of)\b/iu.test(sense.gloss))) return [];
      const assessment = assessWrittenRole(role, sense);
      return assessment.status === "CONFLICTING" ? [] : [{
        span, sense, role: role.name, assessment,
        operand: role.glosses ? sense.gloss.split(/[,;]/u)[0]!.trim() : sense.gloss,
      }];
    });

  return writtenRoleKnowledge.flatMap((record) => {
    const roles = record.roleBinding!;
    const readings = exact.filter((span) => span.start === 0).flatMap((left) => {
      const actors = matches(left, roles.left);
      if (!actors.length) return [];
      return exact.filter((right) => right.start === left.end).flatMap((right) =>
        matches(right, roles.right).flatMap((other) => actors.map((actor) => [actor, other] as const)));
    });
    const distinct = new Map<string, typeof readings[number]>();
    const unresolvedCount = (pair: typeof readings[number]) =>
      pair.filter(({ assessment }) => assessment.status === "UNKNOWN").length;
    readings.sort((left, right) => unresolvedCount(left) - unresolvedCount(right));
    for (const pair of readings) {
      const key = JSON.stringify(pair.map(({ span, sense, assessment }) =>
        [spanKey(span), normalized(sense.gloss), assessment.status, assessment.reason]));
      if (!distinct.has(key)) distinct.set(key, pair);
      if (distinct.size === MAX_WRITTEN_ROLE_ROWS) break;
    }
    return distinct.size ? [{ record, bindings: [...distinct.values()] }] : [];
  }).slice(0, MAX_WRITTEN_ROLE_RECORDS);
}

export function selectWrittenRoleKnowledgeV0_2(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  return nominateWrittenRoleBindings(word, spans, senses).map(({ record }) => record);
}

export function composeFunctionalRelationshipsV0_2(value: unknown) {
  const parsed = structuredRecordSchema.safeParse(value);
  if (!parsed.success) return [];
  const { initial, relationships } = parsed.data;
  const paths: (typeof relationships)[] = [];
  const visit = (current: typeof initial, path: typeof relationships, visited: Set<string>) => {
    const compatible = relationships.filter((edge) => edge.requires.entity === current.entity &&
      edge.requires.state === current.state && !visited.has(JSON.stringify(edge.yields)));
    if (path.length === 3 || !compatible.length) {
      if (path.length) paths.push(path);
      return;
    }
    for (const edge of compatible) {
      visit(edge.yields, [...path, edge], new Set([...visited, JSON.stringify(edge.yields)]));
      if (paths.length >= 4) break;
    }
  };
  visit(initial, [], new Set([JSON.stringify(initial)]));
  return paths;
}

export function reciprocalActivityEventLemmaV0_1(candidate: GeneralizedSourceSenseV0_1) {
  if (candidate.family !== "OEWN" || candidate.partOfSpeech !== "verb" || !validReference(candidate)) return undefined;
  return /^carry on (?:a|an) ([a-z]+)$/iu.exec(candidate.gloss)?.[1];
}

function reciprocalExchangeContent(exchange: GeneralizedSourceSenseV0_1) {
  if (exchange.family !== "OEWN" || exchange.partOfSpeech !== "noun" || !validReference(exchange)) return undefined;
  const [, medium, content] = /^(?:the )?use of ([a-z]+) for (?:informal |formal )?exchange of ([a-z ]+?)(?: etc\.?)?$/iu
    .exec(exchange.gloss) ?? [];
  if (medium && content) return { medium, content };
  return undefined;
}

export function projectReciprocalActivityEvidenceV0_1(
  action: RecursiveFunctionalSourceSenseV0_1,
  comparedActions: readonly GeneralizedSourceSenseV0_1[],
  exchanges: readonly GeneralizedSourceSenseV0_1[],
) {
  const lemmas = generalizedComparisonLemmasV0_1(action.gloss).slice(0, 2);
  for (const comparedAction of comparedActions) {
    if (!lemmas.includes(comparedAction.form)) continue;
    const eventLemma = reciprocalActivityEventLemmaV0_1(comparedAction);
    if (!eventLemma) continue;
    const exchange = exchanges.find((candidate) => candidate.form === eventLemma && reciprocalExchangeContent(candidate));
    if (exchange) return { action: refs([action])[0]!, comparedAction, exchange };
  }
  return undefined;
}

function investigateReciprocalExchange(
  action: RecursiveFunctionalSourceSenseV0_1, value: unknown,
) {
  const parsed = reciprocalActivityEvidenceSchema.safeParse(value);
  if (!parsed.success || sourceIdentity(parsed.data.action) !== sourceIdentity(action)) return null;
  const { comparedAction, exchange } = parsed.data;
  if (!projectReciprocalActivityEvidenceV0_1(action, [comparedAction], [exchange])) return null;
  const content = reciprocalExchangeContent(exchange);
  if (!content) return null;

  // These states track the investigation. Neither direction requires an
  // actual turn, order, identity, or outcome in the activity itself.
  const evidenceState = (state: string) => ({ entity: "investigation", state });
  const paths = composeFunctionalRelationshipsV0_2({
    id: "reciprocal-participant-binding", version: "v0_2", groundingId: exchange.senseId,
    status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS", concept: "reciprocal exchange",
    participants: [
      { id: "A", label: "anonymous participant A" },
      { id: "B", label: "anonymous participant B" },
      { id: "investigation", label: "evidence status" },
    ],
    assumption: "The comparative exchange sense may apply to the independently reported action.",
    initial: evidenceState("distinct participants in a joint context"),
    relationships: [
      { id: "first-direction", actor: "A", action: "B",
        requires: evidenceState("distinct participants in a joint context"),
        yields: evidenceState("one direction represented") },
      { id: "reverse-direction", actor: "B", action: "A",
        requires: evidenceState("one direction represented"), yields: evidenceState("both directions possible") },
    ],
    unresolved: "Participant identities, order and resulting state remain unresolved.",
  });
  const path = paths[0];
  if (path?.length !== 2) return null;
  return {
    ...content, comparedAction, exchange,
    possibleDirections: path.map(({ actor, action: recipient }) => ({ from: actor, to: recipient })),
    participantIdentities: null, order: null, senseAlignment: null,
  };
}

export function planContextualConsequenceProbesV0_1(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  return [...new Set(contextualKnowledgeCandidates(word, spans, senses)
    .map(({ knowledge }) => knowledge.comparison.lemma))].slice(0, 2);
}

function acquiredCausalAnchors(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const letters = [...word];
  if (word !== word.normalize("NFC") || !meaningReferences(word, senses)
    .some((sense) => sense.family === "Kaikki" && sense.partOfSpeech === "noun" && validReference(sense))) return [];
  return spans.filter((span) => span.start === 0 && span.end < letters.length &&
    span.surface === letters.slice(0, span.end).join("") && !span.reductionIds.length)
    .flatMap((span) => meaningReferences(span.surface, senses).flatMap((sense) => {
      if (sense.family !== "Kaikki" || sense.partOfSpeech !== "verb" || !sense.senseId || !validReference(sense)) return [];
      // Lexical nomination only. A particle may select a narrower action
      // reading, so the acquired English relation never establishes identity.
      const lemma = /^to ([a-z]{2,32})(?: out)?(?:,|$)/u.exec(normalized(sense.gloss.trim()))?.[1];
      return lemma ? [{ span, sense, lemma }] : [];
    }));
}

export function planAcquiredCausalProbesV0_1(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  return [...new Set(acquiredCausalAnchors(word, spans, senses).map(({ lemma }) => lemma))].slice(0, 2);
}

function mappedCausalAnchors(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const letters = [...word];
  if (word !== word.normalize("NFC") || !meaningReferences(word, senses)
    .some((sense) => sense.family === "Kaikki" && sense.partOfSpeech === "noun" && validReference(sense))) return [];
  return spans.filter((span) => span.start === 0 && span.end < letters.length &&
    span.surface === letters.slice(0, span.end).join(""))
    .flatMap((span) => {
      const exact = meaningReferences(span.surface, senses).filter((sense) => sense.partOfSpeech === "verb" && validReference(sense));
      // The derivative nominates the written component. As a record-level
      // assertion it cannot select a Kaikki sense or establish equivalence.
      const derivation = exact.filter((sense) => sense.family === "Kaikki").flatMap((sense) =>
        sense.relatedForms.filter((relation) => relation.relation === "SOURCE_DERIVED_FORM" &&
          relation.sourceRelationAssertion?.assertionScope === "SOURCE_RECORD" && normalized(relation.form) === normalized(word) &&
          relatedAssertionIsWellFormed(sense, relation)).map((assertion) => ({
          ownerRecordId: sense.recordId, ownerLocator: sense.locator, assertion,
        })));
      const records = new Set(derivation.map(({ ownerRecordId }) => ownerRecordId));
      if (records.size !== 1 || !derivation[0]) return [];
      return exact.filter((sense) => sense.family === "AlbaNet" && sense.senseId)
        .map((sense) => ({ span, sense, derivation: derivation[0]! }));
    }).slice(0, 8);
}

export function planMappedCausalProbesV0_1(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  return [...new Set(mappedCausalAnchors(word, spans, senses).map(({ sense }) => sense.senseId!))].slice(0, 4);
}

function albanianInstrumentPurposeNouns(
  word: string, senses: readonly RecursiveFunctionalSourceSenseV0_1[],
  context?: AlbanianWholeWordContextV0_1,
) {
  if (word !== word.normalize("NFC")) return [];
  return meaningReferences(word, senses).flatMap((noun) => {
    if (noun.family !== "AlbaNet" || noun.partOfSpeech !== "noun" || !validReference(noun)) return [];
    // Only the server planner has shared context. Replay still recomputes from the exact gloss.
    const bound = context?.inputForm === word ? context.senses.find(({ evidence }) =>
      evidence.family === noun.family && evidence.recordId === noun.recordId && evidence.locator === noun.locator &&
      evidence.form === noun.form && evidence.partOfSpeech === noun.partOfSpeech && evidence.senseId === noun.senseId &&
      evidence.senseOrdinal === noun.senseOrdinal && evidence.definitions[noun.glossOrdinal] === noun.gloss)
      ?.definitionReadings[noun.glossOrdinal] : undefined;
    const purpose = bound ? bound.understanding.instrumentPurpose : extractAlbanianInstrumentPurposeV0_1(noun.gloss);
    return purpose ? [{ noun, purpose }] : [];
  }).slice(0, 4);
}

function albanianInstrumentPurposeAnchors(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
  context?: AlbanianWholeWordContextV0_1,
) {
  const nouns = albanianInstrumentPurposeNouns(word, senses, context);
  if (!nouns.length) return [];
  const points = [...word];
  return spans.filter((span) => span.start === 0 && span.end < points.length &&
    span.surface === points.slice(0, span.end).join(""))
    .flatMap((span) => {
      const actions = meaningReferences(span.surface, senses).filter((sense) =>
        sense.family === "Kaikki" && sense.partOfSpeech === "verb" && sense.senseId &&
        !sense.participleOf && !sense.alternativeVerbAssertion && validReference(sense));
      const relation = actions.flatMap((sense) => sense.relatedForms.filter((row) =>
        row.relation === "SOURCE_DERIVED_FORM" && normalized(row.form) === normalized(word) &&
        row.sourceRelationAssertion.assertionScope === "SOURCE_RECORD" &&
        relatedAssertionIsWellFormed(sense, row)))[0];
      return relation ? nouns.map(({ noun, purpose }) => ({ span, actions, relation, noun, purpose })) : [];
    }).slice(0, 4);
}

export function planAlbanianInstrumentPurposeFormsV0_1(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
  context?: AlbanianWholeWordContextV0_1,
) {
  return [...new Set(albanianInstrumentPurposeAnchors(word, spans, senses, context)
    .flatMap(({ purpose }) => purpose.purposes.map(({ predicate }) => normalized(predicate))))].slice(0, 4);
}

export function planAlbanianInstrumentPurposeObjectV0_1(
  word: string, senses: readonly RecursiveFunctionalSourceSenseV0_1[], context?: AlbanianWholeWordContextV0_1,
) {
  for (const { noun, purpose } of albanianInstrumentPurposeNouns(word, senses, context)) {
    const continuation = purpose.unresolvedContinuation;
    const continuationStart = continuation ? purpose.span.text.lastIndexOf(continuation) : purpose.span.text.length;
    const explicit = purpose.span.text.slice(0, continuationStart);
    for (const { predicate, object } of purpose.purposes) {
      // Only nominate a single exact noun form. Preserve the analyzer's
      // predicate ownership and exclude the unresolved continuation.
      if (!object || !/^\p{L}[\p{L}\p{M}]{0,23}$/u.test(object)) continue;
      const pattern = new RegExp(`\\bpër\\s+të\\s+(${predicate}\\s+${object})(?=\\s|$)`, "gu");
      const [match, duplicate] = explicit.matchAll(pattern);
      if (!match || duplicate) continue;
      const end = purpose.span.start + match.index + match[0].length;
      return {
        noun: exactSourceReference(noun), predicate,
        purposeSpan: { text: match[1]!, start: end - match[1]!.length, end },
        objectSpan: { text: object, start: end - object.length, end },
      };
    }
  }
  return null;
}

function bindInstrumentPurposeParticipant(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  const evidence = input.instrumentPurposeObjectEvidence;
  if (!evidence) return null;
  const nomination = planAlbanianInstrumentPurposeObjectV0_1(input.word, input.sourceSenses);
  const { noun, predicate, purposeSpan, objectSpan, inflectedNoun, inflection, lemma } = evidence;
  const sameSpan = (left: typeof objectSpan, right: typeof objectSpan) =>
    left.start === right.start && left.end === right.end && left.text === right.text;
  if (!nomination || sourceIdentity(nomination.noun) !== sourceIdentity(noun) ||
    nomination.predicate !== predicate || !sameSpan(nomination.purposeSpan, purposeSpan) ||
    !sameSpan(nomination.objectSpan, objectSpan)) return null;
  if (![inflectedNoun, lemma].every((source) => source.family === "Kaikki" &&
    source.partOfSpeech === "noun" && source.senseId && validReference(source)) ||
    inflectedNoun.form !== objectSpan.text || lemma.form !== inflection.form ||
    normalized(inflectedNoun.form) === normalized(lemma.form)) return null;
  return evidence;
}

function expansionInstrumentAnchors(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const points = [...word];
  if (word !== word.normalize("NFC")) return [];
  const nouns = meaningReferences(word, senses).flatMap((noun) => {
    if (noun.family !== "Kaikki" || noun.partOfSpeech !== "noun" || !noun.senseId || !validReference(noun)) return [];
    return noun.gloss.trim().toLowerCase().split(/,\s*/u).flatMap((instrument) =>
      /^[a-z]{2,32}$/u.test(instrument) ? [{ noun, instrument }] : []);
  }).slice(0, 8);
  if (!nouns.length) return [];
  return spans.filter((span) => span.start === 0 && span.end < points.length &&
    span.surface === points.slice(0, span.end).join(""))
    .flatMap((span) => meaningReferences(span.surface, senses).flatMap((sense) => {
      if (sense.family !== "Kaikki" || sense.partOfSpeech !== "verb" || !sense.senseId || !validReference(sense)) return [];
      const relation = sense.relatedForms.find((row) => row.relation === "SOURCE_DERIVED_FORM" &&
        normalized(row.form) === normalized(word) && relatedAssertionIsWellFormed(sense, row));
      const action = /^to ([a-z]{2,32})(?: up)?(?:,|$)/u.exec(normalized(sense.gloss))?.[1];
      return relation && action ? nouns.map(({ noun, instrument }) => ({ span, sense, noun, relation, action, instrument })) : [];
    })).slice(0, 8);
}

export function planExpansionInstrumentProbesV0_1(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  // Resolve the noun before looking for a comparative verb. The normal
  // request does no additional I/O unless a pinned English index exists.
  const anchors = expansionInstrumentAnchors(word, spans, senses);
  return [...new Set(anchors.flatMap(({ instrument, action }) => [instrument, action]))].slice(0, 2);
}

function relatedPropertyAnchors(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  if (word !== word.normalize("NFC")) return [];
  const points = [...word];
  const affectedSenses = meaningReferences(word, senses).flatMap((target) => {
    if (target.family !== "Kaikki" || target.partOfSpeech !== "verb" || !target.senseId ||
      target.participleOf || target.alternativeVerbAssertion || !validReference(target)) return [];
    // The target's independently reported predicate must express undergoing
    // the change. A shared token or an inflection link supplies no such role.
    const result = /^to (?:become|be becoming) ([a-z]+)$/u.exec(normalized(target.gloss))?.[1];
    return result ? [{ target, result }] : [];
  });
  return spans.filter(({ surface, start, end }) =>
    start === 0 && end < points.length && surface === points.slice(0, end).join(""))
    .flatMap((span) => {
      const properties = meaningReferences(span.surface, senses).filter((sense) =>
        sense.family === "Kaikki" && sense.partOfSpeech === "adj" && !!sense.senseId && validReference(sense));
      if (properties.length !== 1) return [];
      const [property] = properties;
      return affectedSenses.filter(({ result }) => result === normalized(property.gloss))
        .flatMap(({ target }) => target.relatedForms.flatMap((assertion) => {
          const form = normalized(assertion.form);
          const identity = assertion.sourceRelationAssertion;
          if (assertion.relation !== "SOURCE_RELATED_FORM" ||
            (identity.assertionScope !== "SOURCE_RECORD" && identity.sourceSenseIdentityStatus !== "VERIFIED") ||
            !relatedAssertionIsWellFormed(target, assertion) || form === normalized(word) ||
            form === normalized(property.form) || spans.some((written) => normalized(written.surface) === form)) return [];
          return [{ span, property, target, assertion }];
        }));
    }).slice(0, 8);
}

export function planRelatedPropertyActionsV0_1(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  return [...new Set(relatedPropertyAnchors(word, spans, senses)
    .map(({ assertion }) => normalized(assertion.form)))].slice(0, 4);
}

function matchDerivativeRoleComparison(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  components: readonly [RecursiveFunctionalSourceSenseV0_1, RecursiveFunctionalSourceSenseV0_1],
  readDescriptor?: ReadDerivativeDescriptor,
) {
  if (!readDescriptor && !input.derivativeRoleComparisons?.length) return undefined;
  // A complete ordered phrase must account for both independently reported
  // meanings. Shared words or substrings alone do not support the roles.
  const phrases = (sense: RecursiveFunctionalSourceSenseV0_1) => sense.gloss.split(/[,;]/u)
    .map(normalized).filter((part) => /^[\p{L}]+(?:[ -][\p{L}]+)*$/u.test(part)).slice(0, 8);
  for (const owner of components) {
    for (const assertion of owner.relatedForms) {
      if (assertion.relation !== "SOURCE_DERIVED_FORM" || normalized(assertion.form) !== normalized(input.word) ||
        !relatedAssertionIsWellFormed(owner, assertion) ||
        (assertion.sourceRelationAssertion.assertionScope !== "SOURCE_RECORD" &&
          assertion.sourceRelationAssertion.sourceSenseIdentityStatus !== "VERIFIED")) continue;
      const comparison: DerivativeRoleComparison = {
        ownerRecordId: owner.recordId, ownerLocator: owner.locator, assertion,
        components: [refs([components[0]])[0]!, refs([components[1]])[0]!],
      };
      if (readDescriptor) {
        const descriptor = readDescriptor(assertion);
        if (descriptor && descriptor.length <= 120 && phrases(components[0]).some((left) =>
          phrases(components[1]).some((right) => left + " " + right === normalized(descriptor)))) return comparison;
      } else if (input.derivativeRoleComparisons?.some((retained) => sameIntegratedStructure(retained, comparison))) {
        return comparison;
      }
    }
  }
  return undefined;
}

function expansionRoleAnchors(word: string, spans: readonly RecursiveFunctionalSpanV0_1[],
  senses: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  const end = [...word].length;
  return spans.filter((expanded) => expanded.end === end).flatMap((expanded) => {
    const nouns = meaningReferences(expanded.surface, senses).filter((sense) =>
      sense.partOfSpeech === "noun" && sense.senseId && validReference(sense));
    if (!nouns.length) return [];
    const actions = spans.filter((span) => span.start === expanded.start && span.end < expanded.end)
      .sort((left, right) => left.end - right.end)
      .flatMap((span) => meaningReferences(span.surface, senses).filter((sense) =>
        sense.family === "Kaikki" && sense.partOfSpeech === "verb" && sense.senseId && validReference(sense) &&
        !sense.participleOf && !sense.alternativeVerbAssertion && comparableActionClauses(sense.gloss).length)
        .map((action) => ({ span, action })));
    return actions.length ? [{ expanded, nouns, actions }] : [];
  });
}

function derivedActionDomainCandidates(word: string, spans: readonly RecursiveFunctionalSpanV0_1[],
  senses: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  const points = [...word];
  return spans.filter(({ start, end, surface }) => start === 0 && end < points.length &&
    points.slice(0, end).join("") === surface).flatMap((span) =>
    meaningReferences(span.surface, senses).filter((domain) => domain.family === "Kaikki" &&
      domain.partOfSpeech === "noun" && domain.senseId && validReference(domain)).flatMap((domain) =>
      meaningReferences(word, senses).flatMap((action) => {
        if (action.family !== "Kaikki" || action.partOfSpeech !== "verb" || !action.senseId || !validReference(action)) return [];
        const link = relationEvidenceForPair(domain, action).find((evidence) =>
          evidence.relation === "SOURCE_DERIVED_FORM" && evidence.assertionScope === "SOURCE_SENSE" &&
          evidence.sourceSenseId === domain.senseId && normalized(evidence.targetForm) === normalized(word));
        if (!link) return [];
        const active = /^to ([a-z]{3,})$/u.exec(normalized(action.gloss))?.[1];
        const passive = /^to be ([a-z]{3,})ed(?:;|$)/u.exec(normalized(action.gloss))?.[1];
        const lemma = active ?? passive;
        return lemma ? [{ span, domain, action, link, lemma, passive: Boolean(passive) }] : [];
      }))).slice(0, 8);
}

function investigateDerivedActionParticipants(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  return derivedActionDomainCandidates(input.word, input.spans, input.sourceSenses).flatMap((candidate) => {
    const { domain, lemma, passive } = candidate;
    const comparison = input.expansionRoleEvidence?.senses.find((sense) => {
      if (sense.family !== "OEWN" || sense.partOfSpeech !== "verb" || sense.form !== lemma || !validReference(sense)) return false;
      const activity = /^(?:engage or hire|hire) for ([a-z ]+)$/u.exec(normalized(sense.gloss))?.[1];
      return activity && normalized(domain.gloss).split(/[;,]/u).some((part) => part.trim() === activity);
    });
    if (!comparison) return [];
    const interaction = passive
      ? "The person receiving the work is the affected participant. A separate initiator may engage that person for work, but the initiator’s identity is unresolved."
      : "One participant may engage another person for work. The initiator engages the affected participant for a work role. Neither participant’s identity is established.";
    return [{ ...candidate, comparison, interaction }];
  }).slice(0, 2);
}

export function planExpansionActionRoleProbesV0_1(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const events = expansionRoleAnchors(word, spans, senses).flatMap(({ nouns }) =>
    nouns.filter((sense) => sense.family === "Kaikki" && /^[a-z]{2,32}$/iu.test(sense.gloss.trim()))
      .map((sense) => sense.gloss.trim().toLowerCase()));
  const actions = derivedActionDomainCandidates(word, spans, senses).map(({ lemma }) => lemma);
  return [...new Set([...events, ...actions])].slice(0, 2);
}

const passageAffordance = /^(?:an? )?(?:opening|hole|path|route|passage|door(?:way)?)\b.{0,30}\b(?:that (?:permits|allows)|for (?:the )?(?:escape|passage) of|where (?:you|one) (?:can|get))\b/iu;
const nativeRoute = /^(?:shteg|rrugë)\s.{0,70}\bmund të\s/iu;

function investigateExpansionActionRoles(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  type Reference = RecursiveFunctionalSourceReferenceV0_1;
  type Witness = NonNullable<IntegratedFunctionalPartialInvestigationV0_1["expansionActionRole"]>;
  const comparisons: readonly Reference[] = (input.expansionRoleEvidence?.senses ?? [])
    .filter((sense) => sense.family === "OEWN" && validReference(sense));
  const bySense = new Map(comparisons.map((sense) => [sense.senseId, sense]));
  if (bySense.size !== comparisons.length) return [];
  const relations = (input.expansionRoleEvidence?.relations ?? []).flatMap((relation) => {
    const owner = bySense.get(relation.ownerSenseId);
    const endpoint = bySense.get(relation.endpointSenseId);
    return owner?.partOfSpeech === "verb" && endpoint?.partOfSpeech === "noun"
      ? [{ relation, owner, endpoint }] : [];
  });
  const whole = meaningReferences(input.word, input.sourceSenses);
  const findings: { components: IntegratedFunctionalPartialInvestigationV0_1["components"];
    interaction: string; witness: Witness }[] = [];
  const bound = (span: RecursiveFunctionalSpanV0_1, sense: RecursiveFunctionalSourceSenseV0_1, role: string) => ({
    span, role, sourceForm: sense.form, sourceMeaning: sense.gloss, sourceReference: exactSourceReference(sense),
    sourceStatus: "SOURCE_REPORTED" as const, binding: "EXACT_WRITTEN_FORM" as const,
    evidenceReference: sense.locator, contributionHypothesis: null,
  });
  for (const { expanded, nouns, actions } of expansionRoleAnchors(input.word, input.spans, input.sourceSenses)) {
    for (const { span, action } of actions) {
      const clauses = comparableActionClauses(action.gloss);
      const outward = /\b(?:go|move|get) out\b/iu.test(action.gloss);
      const candidates = relations.filter(({ owner }) => clauses.includes("to " + owner.form) &&
        (!outward || /\b(?:go|move|get) out\b/iu.test(owner.gloss)));
      // Keep the role relation attached to the verb sense that owns it.
      const event = candidates.find(({ relation, endpoint }) => relation.field === "event" &&
        comparativeEventPredicate(endpoint.gloss));
      const means = candidates.find(({ relation, endpoint }) => relation.field === "by_means_of" &&
        passageAffordance.test(endpoint.gloss));
      const eventNoun = nouns.find((noun) => {
        if (noun.family !== "Kaikki" || !/^[a-z]+$/iu.test(noun.gloss.trim())) return false;
        const result = inferTransformation(action, noun, [], [], [], expanded.start === 0);
        return result?.label === COMPARATIVE_ACTION_EVENT ||
          result?.label === "an action is expressed as an event, process, or result";
      });
      if (!eventNoun && !event && !means) continue;
      const carrier = nouns.find((noun) => noun.family === "AlbaNet" && nativeRoute.test(noun.gloss));
      const nativeEvent = outward ? nouns.find((noun) => noun.family === "AlbaNet" &&
        /^veprimi\b.{0,60}\bjashtë(?!\p{L})/iu.test(noun.gloss)) : undefined;
      // A verified lexical link can nominate an occurrence for investigation.
      // It does not bind a separate state definition to the selected action.
      const linkedEvent = !outward && eventNoun && relationEvidenceForPair(action, eventNoun)
        .some(({ relation }) => relation === "SOURCE_DERIVED_FORM");
      const motionEvent = linkedEvent && clauses.some((clause) => clause === "to move") && nouns.find((noun) =>
        noun.family === "AlbaNet" &&
        /^veprimi i ndryshimit të pozicionit nga një vend në një tjetër$/u.test(normalized(noun.gloss)));
      const motion = outward ? " In the outward reading, the same mover goes from inside the place to outside it."
        : motionEvent ? " In the relocation sense, the same person or thing changes from one location to another. The event names that transition. It leaves the mover’s identity and any separate initiator unresolved." : "";
      if (expanded.start === 0 && eventNoun && (event || nativeEvent || linkedEvent) &&
          !findings.some(({ witness }) => witness.role === "EVENT")) {
        const expansion = nativeEvent ?? (motionEvent || eventNoun);
        findings.push({ components: [bound(span, action, "retained action")],
          interaction: `Event hypothesis: “${eventNoun.form}” may name an occurrence of “${action.gloss}”.${motion} This reading concerns what happens when the action occurs. Exact sense alignment remains unresolved.`,
          witness: { role: "EVENT", expansion: exactSourceReference(expansion), comparison: event?.endpoint ?? null,
            comparativeAction: event?.owner ?? null, relation: event?.relation ?? null, senseAlignment: null } });
      }
      if (findings.some(({ witness }) => witness.role === "MEANS")) continue;
      const route = carrier && outward ? carrier : undefined;
      const affordance = eventNoun && comparisons.find((sense) => sense.partOfSpeech === "noun" &&
        passageAffordance.test(sense.gloss) && nouns.some((noun) =>
          noun.family === "Kaikki" && normalized(noun.gloss) === sense.form && noun !== eventNoun));
      const lexicalMeans = affordance && nouns.find((noun) => noun.family === "Kaikki" && normalized(noun.gloss) === affordance.form);
      const roleNoun = route ?? lexicalMeans;
      if (!roleNoun) continue;
      const prefix = expanded.start === 0 ? undefined :
        input.spans.find((part) => part.start === 0 && part.end === expanded.start);
      const shared = prefix && whole.find((sense) => sense.family === roleNoun.family && sense.senseId === roleNoun.senseId);
      const routeComponent = prefix && shared && meaningReferences(prefix.surface, input.sourceSenses).find((sense) =>
        sense.family === "Kaikki" && sense.partOfSpeech === "noun" && validReference(sense) &&
        /^(?:path|route|road(?:, street)?)$/iu.test(sense.gloss));
      if (expanded.start !== 0 && (!routeComponent || !route || !prefix)) continue;
      const components = [bound(span, action, "retained action")];
      if (prefix && routeComponent) components.unshift(bound(prefix, routeComponent, "traversable means"));
      const interaction = route
        ? `Means hypothesis: ${routeComponent ? `“${prefix!.surface}” may supply the traversable route` : "A route may provide a way"} for the mover to go from inside the place to outside it. The route permits that movement even if nobody exits. The mover, place and exact sense alignment remain unresolved.`
        : `Means hypothesis: the source compares this noun with “${affordance!.gloss}”. If that passage is relevant to the retained action “${action.gloss}”, its possible role is to let something through. The passage may exist without anything passing through it. Exact action-sense alignment remains unresolved.`;
      findings.push({ components, interaction,
        witness: { role: "MEANS", expansion: exactSourceReference(shared ?? roleNoun),
          comparison: route ? means?.endpoint ?? null : affordance || null,
          comparativeAction: route ? means?.owner ?? null : null,
          relation: route ? means?.relation ?? null : null, senseAlignment: null } });
    }
    if (findings.length >= 2) break;
  }
  return findings;
}

function matchVoicePropertyChange(action: RecursiveFunctionalSourceSenseV0_1, undergoer: RecursiveFunctionalSourceSenseV0_1) {
  const matchesLink = (owner: RecursiveFunctionalSourceSenseV0_1, other: string) => owner.relatedForms.find((row) =>
    (row.relation === "SOURCE_RELATED_FORM" || row.relation === "SOURCE_DERIVED_FORM") &&
    normalized(row.form) === normalized(other) && relatedAssertionIsWellFormed(owner, row) &&
    (row.sourceRelationAssertion.assertionScope === "SOURCE_RECORD" ||
      row.sourceRelationAssertion.sourceSenseIdentityStatus === "VERIFIED"));
  const forward = matchesLink(action, undergoer.form);
  const link = forward ?? matchesLink(undergoer, action.form);
  if (!link) return;
  // A lexical link nominates the pair. Parse each sense's complete predicate
  // clauses independently and require an explicitly shared property slot.
  const caused = normalized(action.gloss).split(/;/u).flatMap((clause) => {
    const match = /^to make ([a-z]+(?:\(er\))?(?:, (?:make )?[a-z]+(?:\(er\))?)*)$/u.exec(clause.trim());
    return match?.[1]?.split(", ").map((term) => term.replace(/^make /u, "")) ?? [];
  });
  if (!caused.length) return;
  for (const clause of normalized(undergoer.gloss).split(/;/u)) {
    const change = /^to (become(?:\/(?:grow|get))*|be getting) ([a-z]+(?:\(er\))?(?:, [a-z]+(?:\(er\))?)*)(?: \((before [a-z ]+)\))?$/u.exec(clause.trim());
    if (!change) continue;
    const progressive = change[1] === "be getting";
    const properties = [...new Set(change[2]!.split(", ").filter((term) =>
      caused.includes(term) && (!progressive || term.endsWith("(er)"))))];
    if (properties.length) return {
      condition: properties.join(" or "), progressive, qualifier: change[3], link, owner: forward ? action : undergoer,
    };
  }
}

function investigateVoiceChangeConsequence(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  const points = [...input.word];
  const complete = meaningReferences(input.word, input.sourceSenses).filter((sense) =>
    sense.family === "Kaikki" && sense.partOfSpeech === "verb" && sense.senseId && validReference(sense));
  return input.spans.filter(({ start, end, surface }) => start === 0 && end < points.length &&
    points.slice(0, end).join("") === surface).flatMap((span) => {
    const affixSurface = points.slice(span.end).join("");
    const affix = meaningReferences("-" + affixSurface, input.sourceSenses).find((sense) =>
      sense.family === "Kaikki" && sense.partOfSpeech === "suffix" && sense.senseId && validReference(sense) &&
      normalized(sense.gloss) === "forms verbs in mediopassive voice from active voice");
    if (!affix) return [];
    return meaningReferences(span.surface, input.sourceSenses).flatMap((action) => {
      if (action.family !== "Kaikki" || action.partOfSpeech !== "verb" || !action.senseId || !validReference(action)) return [];
      const causal = /^to cause to (.+)$/u.exec(normalized(action.gloss))?.[1];
      const property = /^to make ([a-z]{3,})$/u.exec(normalized(action.gloss))?.[1];
      const linkedProperty = property && action.relatedForms.find((row) =>
        normalized(row.form) === normalized(input.word) && relatedAssertionIsWellFormed(action, row) &&
        (row.sourceRelationAssertion.assertionScope === "SOURCE_RECORD" ||
          row.sourceRelationAssertion.sourceSenseIdentityStatus === "VERIFIED"));
      return complete.flatMap((undergoer) => {
        // Compare entire predicates. Separate semicolon-delimited senses do
        // not inherit a property read from a neighboring clause.
        const qualitative = Boolean(linkedProperty && normalized(undergoer.gloss).split(/;/u)
          .some((clause) => clause.trim() === "to become " + property));
        const [, relative, qualifier] = causal && normalized(undergoer.gloss) === "to " + causal
          ? /(?:^|, )become ([a-z]+er|(?:more|less) [a-z]+)(?: \(also ([a-z ]+)\))?$/u.exec(causal) ?? []
          : [];
        const matched = !qualitative && !relative ? matchVoicePropertyChange(action, undergoer) : undefined;
        const condition = qualitative ? property : relative ?? matched?.condition;
        if (!condition) return [];
        const initial = { entity: "affected", state: "condition before the described change" };
        const paths = composeFunctionalRelationshipsV0_2({
          id: "caused-to-undergone-change", version: "v0_2", groundingId: action.senseId,
          status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS", concept: "undergoing a change",
          participants: [{ id: "affected", label: "Affected entity" }],
          assumption: "The matched change predicate is retained through the source-described voice contrast.",
          initial,
          relationships: [{ id: "undergo-change", actor: "affected", action: "undergo the change",
            requires: initial, yields: { entity: "affected", state: qualitative || matched ? condition : condition + " than before" } }],
          unresolved: "The affected entity’s identity and any external cause remain unresolved.",
        });
        const step = paths[0]?.[0];
        return step ? [{ span, action, undergoer, affix, qualifier, qualitative, matched, result: step.yields.state }] : [];
      });
    });
  }).slice(0, 2);
}

function investigateConditionContinuation(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  const length = [...input.word].length;
  const exactSenses = (form: string) => meaningReferences(form, input.sourceSenses)
    .filter((sense) => sense.senseId && validReference(sense));
  for (const expanded of input.spans) {
    if (expanded.start === 0 || expanded.end !== length) continue;
    const carrier = exactSenses(expanded.surface).find((sense) =>
      partOfSpeechClass(sense.partOfSpeech) === "noun" &&
      /^(?:keeping|maintenance|preservation|retention)$/iu.test(sense.gloss.trim()));
    if (!carrier) continue;
    const prefix = input.spans.find((span) => span.start === 0 && span.end === expanded.start);
    if (!prefix) continue;
    const modifiers = exactSenses(prefix.surface);
    const property = modifiers.find((sense) => partOfSpeechClass(sense.partOfSpeech) === "adj" &&
      /^[\p{L}-]+(?: [\p{L}-]+){0,2}$/u.test(sense.gloss) && !/\b(?:form|participle) of\b/iu.test(sense.gloss));
    if (!property) continue;
    for (const span of input.spans) {
      if (span.start !== expanded.start || span.end >= expanded.end) continue;
      const actions = exactSenses(span.surface).filter((sense) =>
        partOfSpeechClass(sense.partOfSpeech) === "verb" && !sense.participleOf && !sense.alternativeVerbAssertion);
      // The construction describes keeping an affected entity in an unspecified condition.
      // A possession, storage or improvement sense cannot supply that open condition.
      const action = actions.find((sense) => sense.family === "AlbaNet" &&
        /^(?:mbaj|mban|ruaj|ruan) n[eë] nj[eë] gjendje t[eë] caktuar(?:\s*,\s*pozicion ose aktivitet)?\.?$/iu.test(sense.gloss.trim()));
      if (!action) continue;
      const relation = actions.flatMap((owner) => relationEvidenceForPair(owner, carrier)).find((link) =>
        normalized(link.sourceForm) === normalized(action.form) &&
        normalized(link.targetForm) === normalized(carrier.form) &&
        link.relation === "SOURCE_DERIVED_FORM" && link.assertionScope === "SOURCE_RECORD");
      if (!relation) continue;

      const condition = `the condition described as “${property.gloss}”`;
      const initial = { entity: "affected_entity", state: `in ${condition} at entry` };
      // The hypothesis adds an interval claim to the entry condition. Both
      // assertions concern the same entity and property.
      const relationship = {
        id: "retain-condition-through-action",
        actor: "actor",
        action: `keep an affected entity in ${condition}`,
        requires: initial,
        yields: { entity: initial.entity, state: "in the same condition throughout the action and afterward" },
      };
      const record = {
        id: "generated-condition-continuation",
        version: "v0_2",
        groundingId: action.senseId,
        status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        concept: "condition continuation",
        participants: [{ id: relationship.actor, label: "An unspecified actor" },
          { id: initial.entity, label: "An affected entity" }],
        assumption: `the adjectival sense specifies the condition and the “${carrier.gloss}” expansion carries this action`,
        initial,
        relationships: [relationship],
        unresolved: "The actor, affected entity and alignment of the action and expanded senses remain unresolved.",
      };
      const step = composeFunctionalRelationshipsV0_2(record)[0]?.[0];
      if (!step) continue;
      const manner = modifiers.find((sense) => sense.partOfSpeech === "adv");
      return { prefix, property, span, action, carrier, manner, relation, record, step };
    }
  }
  return undefined;
}

function relationalReferenceCandidates(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  const points = [...word];
  const exact = spans.filter(({ surface, start, end }) =>
    start >= 0 && end > start && end <= points.length && end - start < points.length &&
    points.slice(start, end).join("") === surface);
  return exact.filter(({ start }) => start === 0).flatMap((left) => {
    const right = exact.find(({ start, end }) => start === left.end && end === points.length);
    if (!right) return [];
    const seen = new Set<string>();
    return meaningReferences(left.surface, senses).flatMap((sense) => {
      if (!sense.senseId || sense.partOfSpeech !== "prep" || !validReference(sense)) return [];
      const gloss = sense.gloss.trim().toLowerCase();
      // A spatially ambiguous preposition can supply an exploratory reading.
      // A temporal reference must be found independently of this lexical cue.
      if (!/^(?:before|after|out of; outside|outside|beyond)$/u.test(gloss)) return [];
      const relation: "before" | "after" | "outside" = gloss === "before" || gloss === "after" ? gloss : "outside";
      if (seen.has(relation)) return [];
      seen.add(relation);
      return [{ left, right, sense, relation }];
    });
  }).slice(0, 4);
}

function referenceNouns(span: RecursiveFunctionalSpanV0_1, senses: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  return meaningReferences(span.surface, senses).filter((sense) =>
    sense.partOfSpeech === "noun" && !!sense.senseId && validReference(sense));
}

function referenceInflectionLemma(sense: RecursiveFunctionalSourceSenseV0_1) {
  return sense.family === "Kaikki" &&
    /\b(?:dative|ablative|genitive)(?:\/[\p{L}]+)* singular of ([\p{L}-]+)$/iu.exec(sense.gloss)?.[1] || null;
}

/** Nominate only an independently recorded noun lemma for the complete written reference. */
export function planContextualReferenceFormsV0_1(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], senses: readonly RecursiveFunctionalSourceSenseV0_1[],
) {
  return relationalReferenceCandidates(word, spans, senses).flatMap(({ right, relation }) =>
    relation === "outside" ? [] : referenceNouns(right, senses).flatMap((sense) => {
      const lemma = referenceInflectionLemma(sense);
      return lemma && normalized(lemma) !== normalized(word) ? [normalized(lemma)] : [];
    })).slice(0, 2);
}

function referenceScope(
  sense: RecursiveFunctionalSourceSenseV0_1, relation: "before" | "after" | "outside",
) {
  const definition = sense.gloss.trim().toLocaleLowerCase("sq-AL");
  if (relation === "outside") {
    return /\b(?:boundary|limit|perimeter)\b/u.test(definition) ? "boundary" : null;
  }
  // Read the role from the definition, not the target's translation or the
  // reference noun's spelling. An account and an interval have different edges.
  if (/\b(?:account|record|description)\b/u.test(definition) && /\b(?:past|events)\b/u.test(definition) ||
      /\bpërshkrim\b/u.test(definition) && definition.includes("ndodhur") && definition.includes("shkuarën")) return "account";
  if (/^(?:day|daylight|night|hour|week|month|year|time interval|period of time)$/u.test(definition)) return "interval";
  if (/^(?:the )?(?:act|event|occurrence) of [\p{L} ]+$/u.test(definition)) return "event";
  return null;
}

function investigateContextualReference(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  return relationalReferenceCandidates(input.word, input.spans, input.sourceSenses).flatMap(({ left, right, sense, relation }) => {
    const anchors = referenceNouns(right, input.sourceSenses).flatMap((owner) => {
      const lemma = relation === "outside" ? null : referenceInflectionLemma(owner);
      const meanings = lemma ? meaningReferences(lemma, input.sourceSenses).filter((row) =>
        row.family === "Kaikki" && row.partOfSpeech === "noun" && !!row.senseId && validReference(row)) : [owner];
      return meanings.flatMap((meaning) => {
        const scope = referenceScope(meaning, relation);
        return scope ? [{ owner, meaning, scope }] : [];
      });
    }).slice(0, 2);
    const role = relation === "outside" ? "possible boundary relation" : "possible temporal relation";
    const modifier = {
      span: left, role, sourceForm: sense.form, sourceMeaning: sense.gloss,
      sourceReference: exactSourceReference(sense), sourceStatus: "SOURCE_REPORTED" as const,
      binding: "EXACT_WRITTEN_FORM" as const, evidenceReference: sense.locator,
      contributionHypothesis: relation === "outside" ? "Tests where something falls relative to the limits of a reference."
        : "Orders something relative to a time reference.",
    };
    if (!anchors.length) {
      const interaction = relation === "outside"
        ? "The relational component could place something beyond the limits of a reference without implying movement. Which entity or category supplies those limits remains unresolved."
        : `On the temporal reading, the relational component orders something ${relation} a reference point. It could order two occurrences, or locate an occurrence relative to an interval. The written remainder does not yet supply a supported point or interval for this investigation.`;
      return [{ components: [modifier], interaction }];
    }
    return anchors.map(({ owner, meaning, scope }) => {
      const interaction = scope === "account"
        ? `If the account supplies the time reference, the relation places occurrences ${relation} the period it describes. This orders occurrences relative to what the account covers; it leaves the historical cutoff unresolved.`
        : scope === "interval"
          ? `If the interval expressed by “${meaning.gloss}” supplies the reference, the relation positions something ${relation} a point associated with that interval. The sense alone does not select an edge or a point within the interval.`
          : scope === "event"
            ? `If the reported event supplies the reference, the relation orders another occurrence ${relation} it. The earlier and later roles do not imply causation.`
            : "If the reported limit supplies the reference, the relation locates something beyond that limit without deciding how it got there.";
      return { interaction, components: [modifier, {
        span: right, role: "candidate reference", sourceForm: owner.form, sourceMeaning: owner.gloss,
        sourceReference: exactSourceReference(owner), sourceStatus: "SOURCE_REPORTED" as const,
        binding: "EXACT_WRITTEN_FORM" as const, evidenceReference: owner.locator,
        contributionHypothesis: owner === meaning ? "This sense may supply the reference domain."
          : `The written form points to “${meaning.form}”. Its independently reported sense “${meaning.gloss}” may supply the reference (${meaning.locator} · ${meaning.senseId}).`,
      }] };
    });
  }).slice(0, 4);
}

type ContextualRoleEvidence = "midpoint" | "interval" | "crossing" | "written-symbol" | "joint" | "responsibility" | "absence" | "alternative";

function contextualRoleEvidence(sense: RecursiveFunctionalSourceSenseV0_1): ContextualRoleEvidence | undefined {
  const meaning = normalized(sense.gloss).trim();
  if (sense.partOfSpeech === "adv" && /^(?:together|jointly)$/u.test(meaning)) return "joint";
  if (sense.partOfSpeech === "prep" && /^(?:without|without, minus)$/u.test(meaning)) return "absence";
  if (sense.partOfSpeech === "adj" && /^(?:other|different), another$/u.test(meaning)) return "alternative";
  if (sense.partOfSpeech !== "noun") return;
  if (meaning === "middle") return "midpoint";
  if (referenceScope(sense, "after") === "interval" ||
    (sense.family === "AlbaNet" && /^koha (?:që kur|pas|ndërmjet) /u.test(meaning) &&
      /(?:agim|lindjes së diellit|perëndim)/u.test(meaning))) return "interval";
  if (sense.family === "AlbaNet" && /dy (?:vija|shufra).*presin njëra-tjetrën/u.test(meaning)) return "crossing";
  if (/^(?:word|letter)$/u.test(meaning)) return "written-symbol";
  if (/^(?:guilt, blame|guilt \(the state of being guilty\)|responsibility)$/u.test(meaning)) return "responsibility";
}

// Frame requirements describe semantic roles, independently of the target.
// The conditional outcomes describe relations and leave physical change open.
const contextualRoleFrames = [
  {
    operator: "midpoint", operand: "interval", role: "temporal domain",
    operation: "locate a point within the interval",
    outcome: (reference: string) => `If “${reference}” supplies the time interval, the middle relation locates a point with an earlier and a later portion of that interval around it. The precise time remains unresolved.`,
  },
  {
    operator: "crossing", operand: "written-symbol", role: "written participant",
    operation: "arrange written sequences across one another",
    outcome: (participant: string) => `If “${participant}” supplies written material, sequences of letters can run in different directions and meet at a shared letter position. The layout and particular letters remain unresolved.`,
  },
  {
    operator: "joint", operand: "responsibility", role: "condition that can be shared",
    operation: "attribute the condition to multiple participants together",
    outcome: (condition: string) => `If “${condition}” supplies the condition, more than one participant can bear responsibility for the same matter. The participants, their respective shares of responsibility and the event remain unresolved.`,
  },
  {
    operator: "absence", operand: "alternative", role: "alternative under consideration",
    operation: "exclude a competing option from consideration",
    outcome: (alternative: string) => `If “${alternative}” supplies another option, the absence relation excludes that option from consideration. In a choice context, the remaining course can be treated as settled when no relevant alternative remains. Which course is at issue remains unresolved.`,
  },
] as const;

function familyDerivation(owner: RecursiveFunctionalSourceSenseV0_1, target: string) {
  return owner.relatedForms.find((row) => row.relation === "SOURCE_DERIVED_FORM" &&
    normalized(row.form) === normalized(target) && relatedAssertionIsWellFormed(owner, row) &&
    (row.sourceRelationAssertion.assertionScope === "SOURCE_RECORD" ||
      row.sourceRelationAssertion.sourceSenseIdentityStatus === "VERIFIED"));
}

function descriptiveFamilyBases(word: string, senses: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  return meaningReferences(word, senses).filter((sense) => sense.family === "Kaikki" &&
    (sense.partOfSpeech === "adj" || sense.partOfSpeech === "adv") && sense.senseId && validReference(sense));
}

function agentFamilyAnchors(word: string, spans: readonly RecursiveFunctionalSpanV0_1[],
  senses: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  const points = [...word];
  const nouns = meaningReferences(word, senses).filter((sense) =>
    sense.family === "Kaikki" && sense.partOfSpeech === "noun" && sense.senseId && validReference(sense));
  if (!nouns.length) return [];
  const ending = spans.filter(({ surface, start, end }) => start > 0 && end === points.length &&
    points.slice(start, end).join("") === surface).flatMap((span) =>
    meaningReferences("-" + span.surface, senses).filter((sense) =>
      sense.family === "Kaikki" && sense.partOfSpeech === "suffix" && sense.senseId && validReference(sense) &&
      /^(?:used to form|forms) agent nouns\b/iu.test(sense.gloss)).map((suffix) => ({ span, suffix })));
  if (!ending.length) return [];
  return spans.filter(({ surface, start, end }) => start === 0 && end < points.length &&
    points.slice(0, end).join("") === surface).flatMap((span) => {
    // A source-described ending can overlap an attested participle or follow
    // a short unresolved remainder. Keep it as evidence, never a second span.
    const affix = ending.find((entry) => Math.abs(entry.span.start - span.end) <= 1)?.suffix;
    if (!affix) return [];
    return meaningReferences(span.surface, senses).flatMap((base) => {
      if (base.family !== "Kaikki" || base.partOfSpeech !== "verb" || !base.senseId || !validReference(base)) return [];
      const link = familyDerivation(base, word);
      return link ? [{ span, base, link, affix, nouns }] : [];
    });
  }).slice(0, 8);
}

function scopedDomainAnchors(word: string, spans: readonly RecursiveFunctionalSpanV0_1[],
  senses: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  const points = [...word];
  const exact = spans.filter(({ surface, start, end }) =>
    start >= 0 && end > start && end <= points.length && points.slice(start, end).join("") === surface);
  return exact.filter(({ start, end }) => start === 0 && end < points.length).flatMap((scope) => {
    const modifier = meaningReferences(scope.surface, senses).find((sense) => sense.family === "Kaikki" &&
      sense.partOfSpeech === "adv" && sense.senseId && validReference(sense) &&
      /^(?:entirely|wholly|completely)(?:,|;|$)/u.test(normalized(sense.gloss)));
    const outer = exact.find(({ start, end }) => start === scope.end && end === points.length);
    if (!modifier || !outer) return [];
    return meaningReferences(outer.surface, senses).flatMap((sense) => {
      const transition = familyDerivation(sense, word);
      if (sense.family !== "Kaikki" || sense.partOfSpeech !== "adj" || !sense.senseId || !validReference(sense) ||
        transition?.sourceRelationAssertion.assertionScope !== "SOURCE_SENSE") return [];
      return exact.filter((inner) => inner.start === outer.start && inner.end < outer.end)
        .flatMap((inner) => {
          const relation = sense.relatedForms.find((row) => row.relation === "SOURCE_RELATED_FORM" &&
            normalized(row.form) === normalized(inner.surface) && relatedAssertionIsWellFormed(sense, row) &&
            row.sourceRelationAssertion.sourceSenseIdentityStatus === "VERIFIED");
          return relation ? [{ scope, modifier, outer, sense, inner }] : [];
        });
    });
  }).slice(0, 4);
}

function investigateScopedDomainComposition(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  const witnesses = input.linkedFamilySenses ?? [];
  if (!identityIsUnique(witnesses)) return [];
  return scopedDomainAnchors(input.word, input.spans, input.sourceSenses).flatMap((anchor) => {
    const { modifier, sense, inner } = anchor;
    const lexical = [...new Map(meaningReferences(inner.surface, [...input.sourceSenses, ...witnesses])
      .map((sense) => [sourceIdentity(sense), sense])).values()];
    return lexical.flatMap((noun) => {
      if (noun.family !== "Kaikki" || noun.partOfSpeech !== "noun" || !noun.senseId ||
        !validReference(noun) || !familyDerivation(noun, sense.form)) return [];
      // The compared senses must supply the same lexical domain. An
      // adjective's formal overlap with a noun is insufficient on its own.
      const domain = simpleSenseTerms(noun.gloss).find((label) =>
        simpleSenseTerms(sense.gloss).some((adjective) => adjective === label + "al" || adjective === label + "ic"));
      if (!domain) return [];
      const initial = { entity: "domain", state: domain };
      const related = { entity: initial.entity, state: `applicability relative to the ${domain}` };
      const scoped = { entity: initial.entity, state: `applicability across the whole ${domain}` };
      const [chain] = composeFunctionalRelationshipsV0_2({
        id: "scoped-lexical-domain", version: "v0_2", groundingId: noun.senseId,
        status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS", concept: "domain and extent",
        participants: [{ id: initial.entity, label: domain }],
        assumption: "Reciprocally supported source forms may retain this lexical domain.",
        initial,
        relationships: [
          { id: "relate-to-domain", actor: initial.entity, action: "relate the adjective to the selected domain",
            requires: initial, yields: related },
          { id: "extend-domain", actor: initial.entity, action: "extend scope to the full domain",
            requires: related, yields: scoped },
        ],
        unresolved: "What has that scope and the domain’s exact boundaries remain unresolved.",
      });
      if (chain?.length !== 2) return [];
      const components = [{
        span: anchor.scope, role: "whole extent", sourceForm: modifier.form, sourceMeaning: modifier.gloss,
        sourceReference: exactSourceReference(modifier), sourceStatus: "SOURCE_REPORTED" as const,
        binding: "EXACT_WRITTEN_FORM" as const, evidenceReference: modifier.locator,
        contributionHypothesis: "May extend the scope of the adjacent adjective to its full domain.",
      }, {
        span: anchor.outer, role: "domain relation", sourceForm: sense.form, sourceMeaning: sense.gloss,
        sourceReference: exactSourceReference(sense), sourceStatus: "SOURCE_REPORTED" as const,
        binding: "EXACT_WRITTEN_FORM" as const, evidenceReference: sense.locator,
        contributionHypothesis: `The nested written form “${inner.surface}” [${inner.start}, ${inner.end}) supplies “${noun.gloss}” (${noun.locator} · ${noun.senseId}). The independently retrieved noun and adjective carry reciprocal lexical links. Retention of this domain is inferred.`,
      }];
      return [{ components, interaction: `If “${inner.surface}” supplies the ${domain} domain, “${anchor.outer.surface}” relates the reading to that domain. “${anchor.scope.surface}” can then give it ${chain[1]!.yields.state}. What has that scope and its exact boundaries remain unresolved.` }];
    });
  }).slice(0, 2);
}

export function planLinkedFunctionalFamilyFormsV0_1(word: string, spans: readonly RecursiveFunctionalSpanV0_1[],
  senses: readonly RecursiveFunctionalSourceSenseV0_1[]) {
  const actions = agentFamilyAnchors(word, spans, senses).flatMap(({ base }) => base.participleOf ? [base.participleOf] : []);
  const derivatives = descriptiveFamilyBases(word, senses).flatMap((sense) => sense.relatedForms
    .map(({ form }) => form).filter((form) => familyDerivation(sense, form)));
  const domains = scopedDomainAnchors(word, spans, senses).map(({ inner }) => inner.surface);
  return [...new Set([...actions, ...derivatives, ...domains].map(normalized).filter((form) =>
    normalized(form) !== normalized(word) && /^\p{L}{2,24}$/u.test(form)))].slice(0, 4);
}

function investigateAgentFamily(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  const witnesses = input.linkedFamilySenses ?? [];
  if (!identityIsUnique(witnesses)) return [];
  const rows = agentFamilyAnchors(input.word, input.spans, input.sourceSenses).flatMap((anchor) => {
    const actions = anchor.base.participleOf
      ? meaningReferences(anchor.base.participleOf, [...input.sourceSenses, ...witnesses]) : [anchor.base];
    return actions.flatMap((action) => {
      if (action.family !== "Kaikki" || action.partOfSpeech !== "verb" || !action.senseId ||
        !validReference(action) || action.participleOf || action.alternativeVerbAssertion) return [];
      const clauses = normalized(action.gloss).split(/[,;]/u).map((part) => part.trim());
      if (!/^to [a-z]+$/u.test(clauses[0] ?? "")) return [];
      const predicates = clauses.map((clause) => clause.replace(/^to /u, ""))
        .filter((clause) => /^[a-z]{3,}$/u.test(clause));
      return anchor.nouns.flatMap((noun) => normalized(noun.gloss).split(/[,;]/u).flatMap((label) => {
          const [, object, agent] = /^(?:([a-z]+)-)?([a-z]+)$/u.exec(label.trim()) ?? [];
          const predicate = predicates.find((verb) => agent === verb + (verb.endsWith("e") ? "r" : "er") ||
            agent === verb.replace(/e$/u, "") + "or");
          return predicate ? [{ ...anchor, noun, action, predicate, object }] : [];
        }));
    });
  });
  return [...new Map(rows.map((row) => [JSON.stringify([spanKey(row.span), sourceIdentity(row.action),
    sourceIdentity(row.noun), row.predicate, row.object]), row])).values()].slice(0, 4);
}

function simpleSenseTerms(gloss: string) {
  return normalized(gloss).split(/[,;]/u).map((term) => term.trim()).filter((term) => /^[a-z]+$/u.test(term));
}

function investigateDescriptiveFamily(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  const span = input.spans.find(({ start, end }) => start === 0 && end === [...input.word].length);
  if (!span) return [];
  const nominated = new Set(planLinkedFunctionalFamilyFormsV0_1(input.word, input.spans, input.sourceSenses).map(normalized));
  const related = (input.linkedFamilySenses ?? []).filter(({ form }) => nominated.has(normalized(form)));
  if (!identityIsUnique(related)) return [];
  const findings = descriptiveFamilyBases(input.word, input.sourceSenses).flatMap((base) => related.flatMap((expanded) => {
    const link = familyDerivation(base, expanded.form);
    if (!link || expanded.family !== "Kaikki" || !expanded.senseId) return [];
    const properties = simpleSenseTerms(base.gloss);
    const descriptions = simpleSenseTerms(expanded.gloss.replace(/\s*\([^()]*\)$/u, ""));
    if (base.partOfSpeech === "adv" && expanded.partOfSpeech === "adj") {
      const property = properties.find((term) => descriptions.includes(term));
      return property ? [{ span, base, expanded, link, interaction: `In the “${property}” reading, the whole written base can qualify how an activity is carried out. Its linked adjective can apply the same property to the activity or thing being described.` }] : [];
    }
    if (base.partOfSpeech !== "adj") return [];
    // The exact derivative link nominates a comparison. The descriptor still
    // has to survive in an independently retrieved sense of the related form.
    const property = properties.find((term) => {
      const stem = term.replace(/y$/u, "i");
      if (expanded.partOfSpeech === "adv") return descriptions.includes(stem + "ly");
      if (expanded.partOfSpeech === "noun") return [stem + "ness", term + "y", term + "ity"]
        .some((nominal) => descriptions.includes(nominal));
      return false;
    });
    if (!property) return [];
    const interaction = expanded.partOfSpeech === "adv"
      ? `If this family reading applies, “${property}” is retained as the manner in which an activity is carried out. The activity and participant remain unresolved.`
      : `If this family reading applies, “${property}” describes a bearer in the base, while “${expanded.form}” names the property or condition itself. Naming that condition supplies no event that causes it.`;
    return [{ span, base, expanded, link, interaction }];
  }));
  const distinct = new Map<string, typeof findings[number]>();
  for (const finding of findings) {
    const key = JSON.stringify([sourceIdentity(finding.base), normalized(finding.expanded.form), finding.interaction]);
    if (!distinct.has(key)) distinct.set(key, finding);
  }
  return [...distinct.values()].slice(0, 4);
}

const comparativeToolOwnerSchema = z.object({
  form: z.string(),
  partOfSpeech: z.literal("noun"),
  languageCode: z.literal("sq"),
  sourceRecordId: z.string(),
  entryLocator: z.string(),
  etymologyLinks: z.array(z.object({ sourceForm: z.string(), reference: z.string() })),
  etymologyTemplates: z.array(z.object({ name: z.string(), args: z.record(z.string(), z.string()) })),
});

// An explicit same-language comparison can nominate an exact written
// component even when the cited form has no standalone lexical entry.
export function planComparativeToolCitationV0_1(
  word: string, spans: readonly RecursiveFunctionalSpanV0_1[], facts: readonly unknown[],
) {
  if (word !== word.normalize("NFC")) return;
  const candidates = facts.flatMap((fact) => {
    const parsed = comparativeToolOwnerSchema.safeParse(fact);
    if (!parsed.success || normalized(parsed.data.form) !== normalized(word)) return [];
    const owner = parsed.data;
    return owner.etymologyTemplates.slice(0, 64).flatMap(({ name, args }, templateOrdinal) => {
      const form = args["2"];
      const lemma = args["4"];
      if (name !== "cog" || args["1"] !== "sq" || !form || !lemma ||
        !owner.etymologyLinks.some((link) => link.sourceForm === form && link.reference === form + "#Albanian") ||
        !spans.some(({ start, end, surface }) => start === 0 && end < [...word].length &&
          surface === [...word].slice(0, end).join("") && normalized(surface) === normalized(form))) return [];
      const citation = comparativeToolCitationSchema.safeParse({
        ownerRecordId: owner.sourceRecordId, ownerLocator: owner.entryLocator, templateOrdinal, form, lemma: normalized(lemma),
      });
      return citation.success ? [citation.data] : [];
    });
  });
  return candidates.length === 1 ? candidates[0] : undefined;
}

function describesHoleMakingPurpose(gloss: string) {
  if (/\b(?:no|not|never|cannot|without|unable)\b/iu.test(gloss)) return false;
  const purpose = /\bused (?:to|for) ([^;.)]+)/iu.exec(gloss)?.[1];
  return purpose?.split(/,\s*/u).some((clause) =>
    /^(?:make|making|create|creating|drill|drilling|bore|boring|dig|digging) (?:a )?holes?(?:$| (?:in|into|through) [a-z ]+$)/iu.test(clause));
}

function investigateComparativeToolPurpose(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  const evidence = input.comparativeToolEvidence;
  if (!evidence) return;
  const { citation, comparison } = evidence;
  if (comparison.family !== "OEWN" || comparison.form !== citation.lemma || comparison.partOfSpeech !== "noun" ||
    !comparison.senseId?.includes("%1:06:") || !validReference(comparison) ||
    !describesHoleMakingPurpose(comparison.gloss)) return;
  const span = input.spans.find(({ start, end, surface }) => start === 0 && end < [...input.word].length &&
    surface === [...input.word].slice(0, end).join("") && normalized(surface) === normalized(citation.form));
  if (!span) return;
  const target = meaningReferences(input.word, input.sourceSenses).find((noun) =>
    noun.family === "Kaikki" && noun.partOfSpeech === "noun" && noun.senseId && validReference(noun) &&
    noun.recordId === citation.ownerRecordId && noun.locator === citation.ownerLocator &&
    describesHoleMakingPurpose(noun.gloss));
  if (!target) return;
  const initial = { entity: "material", state: "before hole-making" };
  const [path] = composeFunctionalRelationshipsV0_2({
    id: "comparative-tool-purpose", version: "v0_2", groundingId: comparison.senseId,
    status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS", concept: "shared tool purpose",
    participants: [{ id: "tool", label: citation.lemma }, { id: initial.entity, label: "material" }],
    assumption: "The cited tool comparison may apply to the written component.",
    initial,
    relationships: [{ id: "make-opening", actor: "tool", action: "make a hole in material",
      requires: initial, yields: { entity: initial.entity, state: "has an opening" } }],
    unresolved: "The component's standalone meaning and the precise tool and material remain unresolved.",
  });
  return path?.[0] ? { span, citation, comparison, target, purpose: path[0].action } : undefined;
}

function investigateContextualRoleComposition(input: RecursiveFunctionalEmbryoDiscoveryInputV0_1) {
  const points = [...input.word];
  const spans = input.spans.filter(({ surface, start, end }) =>
    start >= 0 && end > start && end <= points.length && end - start < points.length &&
    points.slice(start, end).join("") === surface);
  const retainedRoles = new Map<string, Map<ContextualRoleEvidence, RecursiveFunctionalSourceSenseV0_1>>();
  for (const sense of input.sourceSenses) {
    const form = normalized(sense.form);
    if (sense.family === "OEWN" || !sense.senseId || !validReference(sense) ||
      form === normalized(input.word) ||
      normalized(sense.gloss).match(/[\p{L}\p{M}]+/gu)?.includes(normalized(input.word))) continue;
    const role = contextualRoleEvidence(sense);
    if (!role) continue;
    const roles = retainedRoles.get(form) ?? new Map();
    if (!roles.has(role)) roles.set(role, sense);
    retainedRoles.set(form, roles);
  }

  const results = spans.filter(({ start }) => start === 0).flatMap((left) => {
    const right = spans.find(({ start, end }) => start === left.end && end === points.length);
    if (!right) return [];
    const bind = (span: RecursiveFunctionalSpanV0_1) => ({ span, roles: retainedRoles.get(normalized(span.surface)) });
    const pair = [bind(left), bind(right)] as const;
    return [pair, [pair[1], pair[0]] as const].flatMap(([operator, operand]) => contextualRoleFrames.flatMap((frame) => {
      const relation = operator.roles?.get(frame.operator);
      const reference = operand.roles?.get(frame.operand);
      if (!relation?.senseId || !reference) return [];
      if (frame.operator === "absence" && (!familyDerivation(relation, input.word) ||
        !familyDerivation(reference, input.word))) return [];
      // Composer states represent the hypothesis before and after binding.
      // No event, participant identity or change in the world is asserted.
      const initial = { entity: "reading", state: "independently reported component meanings" };
      const [path] = composeFunctionalRelationshipsV0_2({
        id: frame.operator, version: "v0_2", groundingId: relation.senseId,
        status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS", concept: frame.operator,
        participants: [{ id: "reading", label: "exploratory functional reading" }],
        assumption: "The independently reported meanings may occupy the adjacent contextual roles.",
        initial,
        relationships: [{
          id: frame.operator, actor: "reading", action: frame.operation, requires: initial,
          yields: { entity: "reading", state: frame.outcome(operand.span.surface) },
        }],
        unresolved: "Whole-word alignment remains unresolved.",
      });
      if (!path?.[0]) return [];
      const component = (span: RecursiveFunctionalSpanV0_1, sense: RecursiveFunctionalSourceSenseV0_1,
        role: string, contributionHypothesis: string): IntegratedFunctionalPartialInvestigationV0_1["components"][number] => ({
        span, role, sourceForm: sense.form, sourceMeaning: sense.gloss, sourceReference: exactSourceReference(sense),
        sourceStatus: "SOURCE_REPORTED", binding: "EXACT_WRITTEN_FORM", evidenceReference: sense.locator,
        contributionHypothesis,
      });
      const components = [
        component(operator.span, relation, frame.operator + " relationship", path[0].action),
        component(operand.span, reference, frame.role, "This sense could supply the " + frame.role + "."),
      ].sort((a, b) => a.span.start - b.span.start);
      return [{ frame: frame.operator, operator: operator.span, operand: operand.span, components, interaction: path[0].yields.state }];
    }));
  });
  return results.slice(0, 4);
}

function nominatedEventClauses(gloss: string): string[] {
  if (/\b(?:not|never|without|only|figuratively|form of)\b/iu.test(gloss)) return [];
  return gloss.toLowerCase().split(/[,;]/u).map((term) => term.trim().replace(/^the process of /u, ""))
    .filter((term) => /^[a-z]+(?: [a-z]+){0,14}(?: \(in [a-z]+(?: [a-z]+){0,4}\))?$/u.test(term));
}

function nominatedGrowth(action: string, event: string) {
  const [, affected] = /^to grow ([a-z]+)$/u.exec(action) ?? [];
  const [, predicate, location] = /^(growing [a-z]+) \(in ([a-z]+(?: [a-z]+){0,4})\)$/u.exec(event) ?? [];
  return affected && predicate && location && actionMatchesEventPredicate(action, predicate)
    ? { affected, location }
    : null;
}

// A record-level suffix template nominates a lexical lookup. Only an
// independently matching exact target sense can own the functional finding.
export function* nominatedActivitiesV0_1(input: Pick<RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  "word" | "sourceSenses" | "activityFamilyNominations">) {
  if (input.word !== input.word.normalize("NFC")) return;
  const letters = [...input.word];
  const exactWord = normalized(input.word);
  const linked = (sense: RecursiveFunctionalSourceReferenceV0_1) =>
    sense.family === "Kaikki" && Boolean(sense.senseId) && validReference(sense);
  for (const { ownerRecordId, templateOrdinal, actions, affixes } of input.activityFamilyNominations ?? []) {
    const targetSenses = input.sourceSenses.filter((sense) => linked(sense) && sense.partOfSpeech === "noun" &&
      sense.recordId === ownerRecordId && normalized(sense.form) === exactWord);
    for (const target of targetSenses) {
      const names = nominatedEventClauses(target.gloss);
      if (!names.length) continue;
      for (const affix of affixes) {
        const ending = affix.form.slice(1);
        if (!linked(affix) || !/^-[a-zçë]{1,40}$/u.test(affix.form) || !exactWord.endsWith(ending) ||
          !/\b(?:action|activity|practice)\b/iu.test(affix.gloss) || !/\bnouns?\b/iu.test(affix.gloss) ||
          (affix.partOfSpeech !== "suffix" && !/\bsuffix(?:ed)?\b/iu.test(affix.gloss))) continue;
        const start = letters.length - [...ending].length;
        if (start < 1) continue;
        const span = { surface: letters.slice(start).join(""), start, end: letters.length, reductionIds: [] };
        const component = {
          span, role: "possible activity naming", sourceForm: affix.form, sourceMeaning: affix.gloss,
          sourceReference: affix, sourceStatus: "SOURCE_REPORTED" as const, evidenceReference: null,
          contributionHypothesis: "Name an instance or practice of the action.", binding: "EXACT_WRITTEN_FORM" as const,
        };
        for (const action of actions) {
          if (!linked(action) || action.partOfSpeech !== "verb" || !/^[a-zçë]{1,40}$/u.test(action.form) ||
            action.form === exactWord) continue;
          for (const clause of comparableActionClauses(action.gloss)) {
            for (const event of names) {
              const growth = nominatedGrowth(clause, event);
              if (!growth && !actionMatchesEventPredicate(clause, event)) continue;
              const result = /^to turn (something|someone) into ((?:a|an) [a-z]+)$/u.exec(clause);
              const affected = result?.[1] === "someone" ? "person" : "thing";
              yield {
                component,
                interaction: growth
                  ? `The related verb “${action.form}” supplies the growth action. “${span.surface}” may name the process by which ${growth.affected} develops in ${growth.location}.`
                  : result
                    ? `The related verb “${action.form}” supplies the change (“${clause}”). “${span.surface}” may name the process the affected ${affected} undergoes.`
                    : `The related verb “${action.form}” supplies the action (“${clause}”). “${span.surface}” may shift the focus from performing that action to naming an instance of it.`,
                changedState: growth
                  ? `${growth.affected.charAt(0).toUpperCase() + growth.affected.slice(1)} may develop in ${growth.location}.`
                  : result ? `The affected ${affected} may become ${result[2]}.` : null,
                activityFamily: { target: exactSourceReference(target), action, affix, templateOrdinal,
                  actionClause: clause, namedProcess: event },
              };
            }
          }
        }
      }
    }
  }
}

// A record link nominates an edge. The local gloss annotation narrows the
// smaller sense; the separate comparison motivates a question about shape.
// Neither is a source assertion that the two senses share a property.
function* propertyCandidates(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  recursive: RecursiveFunctionalEmbryoDiscoveryV0_1,
  context: AlbanianWholeWordContextV0_1 | undefined,
) {
  if (!context || context.inputForm !== input.word || context.languageCode !== "sq") return;
  const whole = sourceSpan(input, input.word);
  if (!whole || whole.start !== 0 || whole.surface !== input.word || whole.reductionIds.length) return;
  const verifiedNoun = (sense: RecursiveFunctionalSourceReferenceV0_1) => {
    if (sense.family !== "Kaikki" || sense.partOfSpeech !== "noun" || !sense.senseId || !validReference(sense)) return;
    const indexed = uniqueIndexedOperationSense(input, {
      form: sense.form, sourceRecordId: sense.recordId, entryLocator: sense.locator,
    }, sense.senseId, sense.senseOrdinal, sense.glossOrdinal, sense.gloss);
    const matches = input.sourceSenses.filter((source) => sourceSenseKey(source) === sourceSenseKey(sense));
    if (indexed && sourceIdentity(indexed) === sourceIdentity(sense) && matches.length === 1) return matches[0];
  };
  for (const alternative of recursive.alternatives) {
    if (alternative.status !== "PARTIAL_CHAIN") continue;
    const step = alternative.steps.at(-1);
    if (!step || step.senseRelationshipStatus !== "UNRESOLVED" || !sameIntegratedStructure(step.to, whole)) continue;
    const { baseSense: base, expandedSense: target } = step;
    const span = sourceSpan(input, base.form);
    const smaller = verifiedNoun(base);
    const expanded = verifiedNoun(target);
    if (!span || !sameIntegratedStructure(step.from, span) ||
      span.end - span.start >= whole.end || normalized(target.form) !== normalized(input.word) ||
      !smaller || !expanded || base.recordId === target.recordId ||
      base.senseId === target.senseId || !step.sourceRelationEvidence.length ||
      !sameIntegratedStructure(step.sourceRelationEvidence, relationEvidenceForPair(smaller, expanded))) continue;

    // Only an affirmative, complete first clause can supply the target shape.
    const clause = target.gloss.split(";")[0]!;
    const shape = /^(?:(tapered|rounded|pointed) )?(?:protrusion|projection|overhang)$/u.exec(clause);
    if (!shape) continue;
    const owners = context.entries.filter((entry) => entry.recordId === target.recordId);
    const owner = owners[0];
    const history = owner?.etymology;
    const senses = context.senses.map(({ evidence }) => evidence).filter((sense) =>
      sense.family === "Kaikki" && sense.recordId === target.recordId && sense.senseOrdinal === target.senseOrdinal);
    const sense = senses[0];
    if (owners.length !== 1 || !owner || owner.headword !== target.form || owner.locator !== target.locator ||
      owner.partOfSpeech !== "noun" || !history?.text || senses.length !== 1 || !sense ||
      sense.locator !== target.locator || sense.form !== target.form || sense.partOfSpeech !== "noun" ||
      sense.senseId !== target.senseId || sense.definitions[target.glossOrdinal] !== target.gloss ||
      !sameIntegratedStructure(sense.relatedForms, expanded.relatedForms)) continue;

    const annotations = [...history.text.matchAll(/\(“([a-z]+(?:, [a-z]+)*)”\) \(modern ([\p{L}\p{M}]+)\)/gu)]
      .filter((match) => match[2] === base.form);
    const annotation = annotations[0];
    if (annotations.length !== 1 || !annotation || !history.links.some((link) =>
      link.sourceForm === base.form && link.reference === base.form + "#Albanian")) continue;
    const terms = annotation[1]!.split(", ");
    const candidates = input.sourceSenses.filter((source) =>
      source.family === "Kaikki" && source.form === base.form && source.partOfSpeech === "noun" &&
      /^[a-z]+(?:, [a-z]+)*$/u.test(source.gloss) && source.gloss.split(", ").some((term) => terms.includes(term)));
    if (candidates.length !== 1 || sourceIdentity(candidates[0]!) !== sourceIdentity(base)) continue;

    // The comparison belongs to the target record, never to the smaller noun.
    const text = history.text;
    const comparisons = history.templates.flatMap(({ name, args, expansion }, index) => {
      const form = args["2"];
      const gloss = args["4"];
      if (name !== "cog" || !args["1"] || !form || !gloss || !text.includes(expansion) ||
        !expansion.endsWith(" " + form + " (“" + gloss + "”)") ||
        !gloss.split(", ").every((term) => /^(?:projection|protrusion|overhang)$/u.test(term))) return [];
      const link = history.links.find((value) => value.sourceForm === form &&
        value.reference === form + "#" + expansion.split(" ")[0]);
      return link ? [{ index, expansion, link }] : [];
    });
    if (comparisons.length !== 1) continue;
    const lemmas = base.gloss.split(", ");
    if (lemmas.length !== 2 || lemmas[0] === lemmas[1] ||
      !lemmas.every((lemma) => /^[a-z]{2,32}$/u.test(lemma))) continue;
    const comparison = comparisons[0]!;
    yield {
      base, span, lemmas, qualifier: shape[1],
      sharedProperty: {
        target, targetSpan: whole, propertyClause: clause,
        annotation: { text: annotation[0], reference: owner.locator + "#etymology_text" },
        comparison: { ...comparison, reference: owner.locator + "#etymology_templates[" + comparison.index + "]" },
        relations: step.sourceRelationEvidence,
      },
    };
  }
}

export function planSharedPropertyComparisonsV0_1(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  recursive: RecursiveFunctionalEmbryoDiscoveryV0_1,
  context: AlbanianWholeWordContextV0_1 | undefined,
) {
  const probes = new Map<string, { base: RecursiveFunctionalSourceReferenceV0_1; span: RecursiveFunctionalSpanV0_1; lemmas: string[] }>();
  for (const { base, span, lemmas } of propertyCandidates(input, recursive, context)) {
    probes.set(sourceIdentity(base), { base, span, lemmas });
  }
  return [...probes.entries()].sort(([a], [b]) => a.localeCompare(b, "en")).slice(0, 2).map(([, probe]) => probe);
}

// An exact lookup can nominate a plural link only when the whole surface
// record reports it. The link does not select a sense of the resulting lemma.
export function referenceFeatureLemmaV0_1(records: readonly unknown[]) {
  const rows = projectReferenceFeatureRecordsV0_1(records);
  if (rows.length !== 1 || rows[0]!.senses.length !== 1) return;
  const sense = rows[0]!.senses[0]!;
  if (sense.tags?.length !== 2 || !sense.tags.includes("form-of") || !sense.tags.includes("plural") || sense.glosses.length !== 1 ||
    sense.raw_tags?.length || sense.raw_glosses?.length) return;
  return /^plural of ([a-z]+(?: [a-z]+)?)$/u.exec(sense.glosses[0]!)?.[1];
}

function ownedFeatureRecords(records: ReferenceFeature["surface"], form: string) {
  if (new Set(records.map((row) => row.recordOrdinal)).size !== records.length) return false;
  return records.every((record) => {
    const { recordOrdinal, recordSha256, sourceRecordId, senses } = record;
    return record.word === form && record.queryForm === form &&
      sourceRecordId === record.snapshotId + "#jsonl-record-" + recordOrdinal + "#record-sha256-" + recordSha256 &&
      record.entryLocator === "jsonl://record/" + recordOrdinal + ";recordSha256=" + recordSha256 &&
      new Set(senses.map((sense) => sense.sourceSenseId)).size === senses.length &&
      senses.every((sense, i) => sense.senseOrdinal === i + 1 &&
        sense.senseId === sourceRecordId + "#sense-" + (i + 1) + "#source-sense-id-" + sense.sourceSenseId);
  });
}

// A support role needs a complete, positive physical-use definition. A
// restricted context, a metaphorical support or an incidental mention of
// support is insufficient. Match the supported activity to the same object's use.
function supportRole(gloss: string, comparison: string) {
  const contact = /^A support on which to (rest the feet|stand|kneel)\.$/u.exec(gloss);
  if (!contact) return;
  const use = /; used for ((?:walking|standing|kneeling)(?: high above the ground)?)$/u.exec(comparison);
  if (!use) return;
  // A locomotion purpose supports a contact surface for the feet. A static
  // posture must be named by both clauses. Neither rule selects a headword.
  const purpose = use[1]!;
  const action = contact[1]!;
  const compatible = action.startsWith("rest ") ? /^(?:walking|standing)\b/u.test(purpose)
    : purpose.split(" ")[0] === action + "ing";
  if (compatible) return { action, use: purpose };
}

function bindReferenceFeature(feature: ReferenceFeature, comparison: GeneralizedSourceSenseV0_1) {
  const surface = feature.phrase.text.replace(/^an? /u, "");
  if (!ownedFeatureRecords(feature.surface, surface)) return;
  const lemma = referenceFeatureLemmaV0_1(feature.surface);
  if (lemma ? !feature.lemma || !ownedFeatureRecords(feature.lemma, lemma) : feature.lemma !== undefined) return;
  const records = feature.lemma ?? feature.surface;
  const candidates = records.flatMap((record) => record.senses.flatMap((sense) => {
    if (sense.glosses.length !== 1 || sense.tags?.length || sense.raw_tags?.length ||
      (sense.raw_glosses && !sameIntegratedStructure(sense.raw_glosses, sense.glosses))) return [];
    const role = supportRole(sense.glosses[0]!, comparison.gloss);
    return role ? [{ sense, locator: record.entryLocator, role }] : [];
  }));
  if (candidates.length !== 1) return;
  return { ...feature, support: candidates[0]! };
}

// This is a nomination boundary only. A count phrase is not evidence of
// physical support. Keep unsupported modifiers out of the spatial clause.
function nominalFeatureCandidate(phrase: string) {
  const count = /^(?:(?:a|an) )?(?:(?:round|square|wooden|metal|fixed|foot|hand) )?([a-z]+)$/u.exec(phrase);
  if (!count) return false;
  return /^(?:a|an) /u.test(phrase) || /[^s]s$/u.test(count[1]!);
}

// Accept a single affirmative object description with an attached middle point.
// The object head must be the other gloss alternative, not a word in a use clause.
function intermediatePoint(gloss: string, other: string) {
  const match = /^(a|an|one of two) ((?:long|straight|stout|elongated) ([a-z]+)) with ((?:a |an )?[a-z]+(?: [a-z]+)?) (in the middle)(?:; used for [a-z]+ing(?: [a-z]+)*)?$/u.exec(gloss);
  if (!match || /\b(?:no|not|never|without|except|only|or|and|but|if|unless|neither|nor|another|other|different)\b/u.test(gloss)) return;
  const plural = match[1] === "one of two";
  if (match[3] !== other + (plural ? "s" : "")) return;
  const object = match[2]!;
  const point = match[4]!;
  if (!nominalFeatureCandidate(point)) return;
  const location = match[5]!;
  const start = match[1]!.length + 1;
  const pointStart = start + object.length + " with ".length;
  const locationStart = pointStart + point.length + 1;
  return {
    object: { text: object, start, end: start + object.length },
    referencePoint: { text: point, start: pointStart, end: pointStart + point.length },
    location: { text: location, start: locationStart, end: locationStart + location.length },
  };
}

// Nominate from the very same owned comparisons used by the shared builder.
// The complete feature, including any modifier, is the lookup key.
export function planReferenceFeaturesV0_1(
  bundle: NonNullable<RecursiveFunctionalEmbryoDiscoveryInputV0_1["propertyComparisons"]>[number],
) {
  const terms = bundle.base.gloss.split(", ");
  return bundle.lookups.flatMap(({ lemma, senses, capped }) => {
    const other = terms.find((term) => term !== lemma);
    if (capped || !other || !terms.includes(lemma)) return [];
    return senses.flatMap((comparison) => {
      if (comparison.family !== "OEWN" || comparison.partOfSpeech !== "noun" ||
        comparison.form !== lemma || !validReference(comparison)) return [];
      const premises = intermediatePoint(comparison.gloss, other);
      if (!premises) return [];
      const phrase = premises.referencePoint;
      return [{ comparison, phrase, form: phrase.text.replace(/^an? /u, "") }];
    });
  });
}

function sharedFunctionalProperties(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  recursive: RecursiveFunctionalEmbryoDiscoveryV0_1,
  context: AlbanianWholeWordContextV0_1 | undefined,
) {
  const evidence = propertyComparisonsSchema.safeParse(input.propertyComparisons);
  if (!evidence.success) return [];
  const findings = new Map<string, {
    component: IntegratedFunctionalPartialInvestigationV0_1["components"][number];
    interaction: string;
    sharedProperty: NonNullable<IntegratedFunctionalPartialInvestigationV0_1["sharedProperty"]>;
  }>();
  for (const { base, span, lemmas, qualifier, sharedProperty } of propertyCandidates(input, recursive, context)) {
    const matches = evidence.data.filter((row) => sourceIdentity(row.base) === sourceIdentity(base));
    const bundle = matches[0];
    if (matches.length !== 1 || !bundle || !sameIntegratedStructure(bundle.span, span) ||
      new Set(bundle.lookups.map(({ lemma }) => lemma)).size !== 2 ||
      !bundle.lookups.every(({ lemma }) => lemmas.includes(lemma))) continue;
    const { target, targetSpan, propertyClause } = sharedProperty;
    for (const lookup of bundle.lookups) {
      const other = lemmas.find((lemma) => lemma !== lookup.lemma)!;
      const { senses } = lookup;
      if (new Set(senses.map((sense) => sense.senseId)).size !== senses.length ||
        new Set(senses.map((sense) => [sense.partOfSpeech, sense.senseOrdinal].join(":"))).size !== senses.length ||
        !senses.every((sense) => sense.family === "OEWN" && sense.form === lookup.lemma && validReference(sense) &&
          sense.glossOrdinal === 0 && sense.senseOrdinal < 8)) continue;
      for (const comparison of senses) {
        if (comparison.partOfSpeech !== "noun") continue;
        const premises = intermediatePoint(comparison.gloss, other);
        if (!premises || lookup.capped) continue;
        const matches = bundle.referenceFeatures?.filter((feature) =>
          sourceIdentity(feature.comparison) === sourceIdentity(comparison) &&
          sameIntegratedStructure(feature.phrase, premises.referencePoint));
        if (matches?.length !== 1) continue;
        const feature = bindReferenceFeature(matches[0]!, comparison);
        if (!feature) continue;
        const grounding = {
          feature,
          comparison, archiveSha256: bundle.archiveSha256, lookupCapped: lookup.capped,
          ...premises, inference: "EXTENSION_BEYOND_INTERMEDIATE_POINT" as const,
        };
        const restriction = qualifier ? " “" + qualifier + "” is reported only for " + targetSpan.surface + "." : "";
        const point = premises.referencePoint.text.replace(/^an? /u, "");
        findings.set(sourceSensePairKey(base, target) + "|" + sourceSenseKey(comparison), {
          component: {
            span, role: "possible shared shape", sourceForm: base.form, sourceMeaning: base.gloss,
            sourceReference: base, evidenceReference: base.locator,
            sourceStatus: "SOURCE_REPORTED", binding: "EXACT_WRITTEN_FORM",
            contributionHypothesis: "On this reading, the " + other + " extends beyond the " + point + ".",
          },
          interaction: span.surface + " means “" + base.gloss + "”. One possible comparison is the “" + lookup.lemma +
            "” sense described as “" + comparison.gloss + "”. Could extension beyond the " + point +
            " help explain the “" + propertyClause + "” sense of " + targetSpan.surface + "?" + restriction +
            " The support reading is “" + feature.support.sense.glosses[0] + "” (" +
            feature.support.sense.sourceSenseId + " · " + feature.support.locator + ")." +
            " Comparison: " + comparison.locator + ". Target: " + target.senseId + " · " + target.locator + ".",
          sharedProperty: { ...sharedProperty, grounding },
        });
      }
    }
  }
  return [...findings.entries()].sort(([left], [right]) => left.localeCompare(right, "en")).map(([, row]) => row);
}
function buildPartialInvestigations(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  recursive: RecursiveFunctionalEmbryoDiscoveryV0_1,
  context: AlbanianWholeWordContextV0_1 | undefined,
  partialComponentRecords: unknown,
  linkedActivityEvidence: unknown,
  relationalPointerEvidence: unknown,
  readDerivativeDescriptor?: ReadDerivativeDescriptor,
): IntegratedFunctionalPartialInvestigationV0_1[] {
  const letters = [...input.word.normalize("NFC")];
  const writtenVoices = letters.flatMap((letter, position) => {
    const voice = letter.toLocaleUpperCase("sq-AL");
    return isSevenVoiceKey(voice) ? [{ voice, position }] : [];
  });
  const results: IntegratedFunctionalPartialInvestigationV0_1[] = [];
  const add = (
    operation: IntegratedFunctionalPartialInvestigationV0_1["operation"],
    components: IntegratedFunctionalPartialInvestigationV0_1["components"],
    interaction: string,
    changedState: string | null,
    relatedPossibilityEvidence?: IntegratedFunctionalPartialInvestigationV0_1["relatedPossibilityEvidence"],
    relatedActionEvidence?: IntegratedFunctionalPartialInvestigationV0_1["relatedActionEvidence"],
    linkedActivity?: IntegratedFunctionalPartialInvestigationV0_1["linkedActivityEvidence"],
    relationalPointer?: IntegratedFunctionalPartialInvestigationV0_1["relationalPointerEvidence"],
    contextualConsequence?: ContextualConsequenceV0_1,
    knowledgeRecordId?: string,
    relationshipIds?: readonly string[],
    acquiredCausalRole?: IntegratedFunctionalPartialInvestigationV0_1["acquiredCausalRole"],
    mappedCausalAnchor?: IntegratedFunctionalPartialInvestigationV0_1["mappedCausalAnchor"],
    expansionInstrument?: IntegratedFunctionalPartialInvestigationV0_1["expansionInstrument"],
    nativeInstrumentPurpose?: IntegratedFunctionalPartialInvestigationV0_1["nativeInstrumentPurpose"],
    relatedPropertyBridge?: IntegratedFunctionalPartialInvestigationV0_1["relatedPropertyBridge"],
  ) => {
    const uncovered: Array<{ span: RecursiveFunctionalSpanV0_1; meaning: null }> = [];
    const gap = (start: number, end: number) => {
      if (end > start) uncovered.push({
        span: { start, end, surface: letters.slice(start, end).join(""), reductionIds: [] }, meaning: null,
      });
    };
    let cursor = 0;
    for (const { span } of components) {
      if (span.start < cursor || span.start >= span.end || span.end > letters.length ||
          span.surface !== letters.slice(span.start, span.end).join("")) return;
      gap(cursor, span.start);
      cursor = span.end;
    }
    gap(cursor, letters.length);
    results.push({ operation, components, writtenVoices, unresolvedComponents: uncovered, interaction,
      changedState, ...(relatedPossibilityEvidence ? { relatedPossibilityEvidence } : {}),
      ...(relatedActionEvidence ? { relatedActionEvidence } : {}),
      ...(linkedActivity ? { linkedActivityEvidence: linkedActivity } : {}),
      ...(relationalPointer ? { relationalPointerEvidence: relationalPointer } : {}),
      ...(contextualConsequence ? { contextualConsequence } : {}),
      ...(knowledgeRecordId ? { knowledgeRecordId } : {}),
      ...(relationshipIds ? { relationshipIds } : {}),
      ...(acquiredCausalRole ? { acquiredCausalRole } : {}),
      ...(mappedCausalAnchor ? { mappedCausalAnchor } : {}),
      ...(relatedPropertyBridge ? { relatedPropertyBridge } : {}),
      ...(nativeInstrumentPurpose ? { nativeInstrumentPurpose } : {}),
      ...(expansionInstrument ? { expansionInstrument } : {}), wholeWordStatus: "UNRESOLVED", claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" });
  };

  for (const embryo of reviewedSeparativeEmbryosV0_1()) {
    for (const span of input.spans.filter((span) =>
      normalized(span.surface) === normalized(embryo.form) && span.end - span.start < letters.length)) {
      add("SEPARATIVE_EVENT_TO_STATE", [{
        span, role: "separative action", sourceForm: embryo.form.toLocaleLowerCase("sq-AL"),
        sourceMeaning: embryo.lexicalFunction, sourceReference: null, sourceStatus: "reviewed_accepted",
        binding: "EXACT_WRITTEN_FORM",
        evidenceReference: `${embryo.sourceId} · ${embryo.citationId} · ${embryo.locator}`,
        contributionHypothesis: "Apply division to a connected whole.",
      }], "Division may introduce a boundary within a connected whole or break an existing connection.",
      "Distinguishable portions or separated entities.");
    }
  }

  type JointReading = ReturnType<typeof investigateLocalJointActivityV0_1>[number];
  const component = (
    { surface, start, end, record, gloss, senseOrdinal, glossOrdinal }: JointReading["modifier"],
    role: string,
    contributionHypothesis: string,
  ): IntegratedFunctionalPartialInvestigationV0_1["components"][number] => ({
    span: { surface, start, end, reductionIds: [] }, role, sourceForm: record.form, sourceMeaning: gloss,
    sourceReference: { family: "Kaikki", form: record.form, partOfSpeech: record.partOfSpeech,
      recordId: record.sourceRecordId, locator: record.entryLocator,
      senseId: record.senses[senseOrdinal]!.senseId, senseOrdinal, glossOrdinal, gloss },
    sourceStatus: "SOURCE_REPORTED", evidenceReference: null, contributionHypothesis,
    binding: normalized(surface) === normalized(record.form) ? "EXACT_WRITTEN_FORM" : "NEARBY_LEXICAL_PROBE",
  });
  const linked = validatedLinkedActivityV0_1(linkedActivityEvidence);
  const contextualRoles = investigateContextualRoleComposition(input);
  let reciprocalPartial: IntegratedFunctionalPartialInvestigationV0_1 | undefined;
  for (const { modifier, activity, temporal, sourceLinked } of
      investigateLocalJointActivityV0_1(input.word, partialComponentRecords, linked?.noun, linked?.expansion?.form)) {
    const contribution = temporal ? "Relate occasions by time." : "Relate participants through what they do.";
    if (sourceLinked && linked) {
      const linkedComponents = [
        component(modifier, temporal ? "temporal modifier" : "joint modifier", contribution),
        component(activity, "nearby activity noun", `Investigate “${activity.gloss}” through the independently reported action “${linked.verb.gloss}”.`),
      ];
      const before = results.length;
      const expansionContext = linked.expansion
        ? ` The source lists “${linked.expansion.form}” as a related expansion of this noun sense. Retaining its activity in that expansion is inferred.`
        : "";
      add("JOINT_PARTICIPATION", linkedComponents, (temporal
        ? `Participants may ${linked.action} at the same time. Their activities can remain independent.`
        : linked.expansion ? `Participants may ${linked.action} together as part of the same activity.`
          : `Participants may ${linked.action} together and coordinate their contributions to the activity.`) + expansionContext,
      null, undefined, undefined, {
        noun: refs([linked.noun])[0]!, assertion: linked.assertion, verb: refs([linked.verb])[0]!,
        ...(linked.expansion ? { expansion: linked.expansion } : {}),
      });
      const joint = results[before];
      if (!temporal && !reciprocalPartial && joint) {
        const exchange = investigateReciprocalExchange(linked.verb, input.reciprocalActivityEvidence);
        if (exchange) {
          const directions = exchange.possibleDirections.map(({ from, to }) => from + " to " + to).join(" or ");
          reciprocalPartial = { ...joint, operation: "RECIPROCAL_EXCHANGE", reciprocalExchange: exchange,
            interaction: "If the comparative sense applies, participants can exchange " + exchange.content +
              " through " + exchange.medium + ". A contribution may go from " + directions +
              ". Who contributes or responds, and in what order, remains unresolved." };
        }
      }
      continue;
    }
    // An unsupported shorter activity cannot stand for a differently
    // grounded, complete operand. Its lexical sense remains in the input.
    if (!sourceLinked && contextualRoles.some(({ frame, operator, operand }) =>
      frame === "joint" && modifier.start === operator.start && modifier.end === operator.end &&
      activity.start === operand.start && activity.end < operand.end)) continue;
    const unresolvedExpansion = activity.end < letters.length;
    add("JOINT_PARTICIPATION", [
      component(modifier, temporal ? "temporal modifier" : "joint modifier", contribution),
      component(activity, unresolvedExpansion ? "attested smaller activity" : "possible activity", unresolvedExpansion
        ? "This activity is attested for the smaller form. Its role in the expansion remains unresolved."
        : `The activity may draw on “${activity.gloss}”.`),
    ], unresolvedExpansion
      ? "Whether this smaller activity applies to the expansion, and how it relates to the modifier, remains unresolved."
      : temporal
        ? "The activities may overlap in time while remaining independent."
        : "Participants may coordinate their activities so that one contribution works with another.",
    unresolvedExpansion || temporal ? null : "Contributions could form a shared activity.");
  }
  for (const { modifierSpan, absence, actionSpan, action, affixSpan, affix, related, linkedAction } of
      possibilityCandidates(input.word, input.spans, input.sourceSenses)) {
    const bound = (span: RecursiveFunctionalSpanV0_1, source: RecursiveFunctionalSourceSenseV0_1,
      role: string, contributionHypothesis: string): IntegratedFunctionalPartialInvestigationV0_1["components"][number] => ({
      span, role, sourceForm: source.form, sourceMeaning: source.gloss, sourceReference: refs([source])[0]!,
      sourceStatus: "SOURCE_REPORTED", evidenceReference: null, binding: "EXACT_WRITTEN_FORM", contributionHypothesis,
    });
    const components = [
      bound(modifierSpan, absence, "absence", "Consider what the absence applies to."),
      ...(!linkedAction ? [bound(actionSpan, action, "action", "Consider an entity or relationship that could undergo this action.")] : []),
      ...(affix && affixSpan ? [bound(affixSpan, affix, "possibility", "Consider whether the action can be performed.")] : []),
      ...(related ? [bound(related.conditionSpan, related.condition, "condition", "Express the resulting relationship as a condition.")] : []),
    ];
    if (linkedAction) {
      add("ABSENCE_OF_POSSIBLE_ACTION", components,
        `The related action “${action.gloss}” raises the question of whether it can be carried out here. The absence function may express difficulty or contextual implausibility. Absolute inability remains unresolved.`,
        null, undefined, {
          binding: "NEARBY_LEXICAL_PROBE",
          owner: refs([linkedAction.owner])[0]!,
          assertion: linkedAction.assertion,
          verb: refs([action])[0]!,
        });
      continue;
    }
    add("ABSENCE_OF_POSSIBLE_ACTION", components, affix
      ? `For an entity subject to “${action.gloss}”, the ability reading shifts attention from performing the action to whether it can be done. The absence function may deny that possibility, even if nobody has attempted the action.`
      : `The absence function and “${action.gloss}” are independently supported here. Whether absence applies to performing the action or to the possibility of performing it remains unresolved.`,
    affix ? (related ? "The resulting condition is that the entity cannot undergo the action." : "The entity may lack the possibility of undergoing the action.") : null,
    related && affix ? { derivedForm: related.derivedForm, citedForm: related.citedForm,
      citations: refs(related.citations), affix: refs([affix])[0]! } : undefined);
  }
  const relational = relationalPointerEvidenceSchema.safeParse(relationalPointerEvidence);
  const plan = relational.success ? planRecursiveFunctionalEmbryoDiscoveryV0_1(input.word) : null;
  const pointer = plan ? planRelationalPointerV0_1(plan, input.word, input.sourceSenses) : null;
  if (relational.success && pointer && identityIsUnique(relational.data.actions) &&
    identityIsUnique(relational.data.comparisons) &&
    relational.data.actions.every((action) =>
      action.family === "Kaikki" && action.partOfSpeech === "verb" && !!action.senseId &&
      normalized(action.form) === normalized(pointer.assertion.form) && !action.alternativeVerbAssertion &&
      !/\bform of\b/iu.test(action.gloss)) &&
    relational.data.comparisons.every((row) => row.family === "OEWN" && row.partOfSpeech === "verb")) {
    const { edge, added, modifiers, owner, assertion, targets } = pointer;
    for (const { target, lemma } of targets) {
      for (const comparison of relational.data.comparisons.filter((row) => row.form === lemma)) {
        for (const action of relational.data.actions) for (const modifier of modifiers) {
          const reading = relationalActionComparison(action, modifier, comparison);
          if (!reading) continue;
          add("SOURCE_LINKED_RELATIONAL_ACTION", [{
            span: added, role: "relationship", sourceForm: modifier.form, sourceMeaning: modifier.gloss,
            sourceReference: refs([modifier])[0]!, sourceStatus: "SOURCE_REPORTED", evidenceReference: null,
            binding: "EXACT_WRITTEN_FORM", contributionHypothesis: reading.contribution,
          }], reading.interaction, reading.changedState, undefined, undefined, undefined, {
            writtenAction: edge.base, expansion: edge.expanded, owner: refs([owner])[0]!, assertion,
            action: refs([action])[0]!, target: refs([target])[0]!, comparison: refs([comparison])[0]!,
          });
        }
      }
    }
  }

  const keyed = results.map((item) => [JSON.stringify(item), item] as const)
    .sort(([a, left], [b, right]) =>
      Number(!!left.linkedActivityEvidence) - Number(!!right.linkedActivityEvidence) ||
      Number(left.operation === "ABSENCE_OF_POSSIBLE_ACTION") - Number(right.operation === "ABSENCE_OF_POSSIBLE_ACTION") ||
      (a < b ? -1 : a > b ? 1 : 0));
  const retained = [...new Map(keyed).values()].slice(0, 24);
  const contextual = z.array(contextualConsequenceSchema).max(16).safeParse(input.contextualConsequences);
  if (retained.length >= 24) return retained;
  results.length = 0;
  const witnessFor = ({ comparison: expected }: z.infer<typeof relationshipRecordSchema>) =>
    contextual.data?.find(({ child, parent }) => child.form === expected.lemma &&
      child.recordId === expected.recordId && child.senseId === expected.senseId && child.gloss === expected.gloss &&
      (!expected.parentRecordId || (parent?.recordId === expected.parentRecordId && parent.gloss === expected.parentGloss)));
  for (const { knowledge, bound } of contextualKnowledgeCandidates(input.word, input.spans, input.sourceSenses)) {
    const witness = witnessFor(knowledge);
    if (!witness) continue;
    add("COMPARATIVE_CONTEXTUAL_CONSEQUENCE", bound.map(({ span, sense, role }) => ({
      span, role: role.role, sourceForm: sense.form, sourceMeaning: sense.gloss,
      sourceReference: refs([sense])[0]!, sourceStatus: "SOURCE_REPORTED", binding: "EXACT_WRITTEN_FORM",
      evidenceReference: witness.child.locator, contributionHypothesis: role.contribution,
    })), `If ${knowledge.assumption}, ${knowledge.interaction}`,
    `Conditional result: ${knowledge.changedState}`, undefined, undefined, undefined, undefined, witness, knowledge.id);
  }
  const selected = selectStructuredFunctionalKnowledgeV0_2(input.word, input.spans, input.sourceSenses);
  const targetSenses = meaningReferences(input.word, input.sourceSenses)
    .filter((sense) => sense.family === "Kaikki" && sense.partOfSpeech === "noun");
  for (const retainedRecord of input.retainedFunctionalKnowledge ?? []) {
    // Reject changed records per investigation. Adding another catalog entry
    // cannot reinterpret a historical response.
    if (!selected.some((entry) => JSON.stringify(entry) === JSON.stringify(retainedRecord))) continue;
    const { record, grounding } = retainedRecord;
    const witness = witnessFor(grounding);
    if (!witness || (targetSenses.length
      ? !targetSenses.some((sense) => generalizedComparisonLemmasV0_1(sense.gloss).includes(grounding.targetGloss))
      : grounding.components.length < 2)) continue;
    for (const split of contextualNounSplits(input.word, input.spans, input.sourceSenses)) {
      const roleMatches = grounding.components.map((role) => split[role.side]
        .filter(({ sense }) => normalized(sense.gloss.trim()) === normalized(role.gloss.trim()))
        .map((entry) => ({ ...entry, role })));
      const first = roleMatches[0] ?? [];
      const second = roleMatches[1];
      const bindings = second ? first.flatMap((left) => second.map((right) => [left, right])) : first.map((row) => [row]);
      const entities = new Map(record.participants.map(({ id, label }) => [id, label]));
      for (const bound of bindings.slice(0, 4)) for (const path of composeFunctionalRelationshipsV0_2(record)) {
        const final = path[path.length - 1]!.yields;
        const chain = path.map(({ actor, action, yields }) =>
          `${entities.get(actor)} can ${action}, leaving ${entities.get(yields.entity)} ${yields.state}`).join("; then ");
        add("COMPARATIVE_CONTEXTUAL_CONSEQUENCE", bound.sort((a, b) => a.span.start - b.span.start)
          .map(({ span, sense, role }) => ({
            span, role: role.role, sourceForm: sense.form, sourceMeaning: sense.gloss,
            sourceReference: refs([sense])[0]!, sourceStatus: "SOURCE_REPORTED", binding: "EXACT_WRITTEN_FORM",
            evidenceReference: witness.child.locator, contributionHypothesis: role.contribution,
          })), `If ${record.assumption}, and ${entities.get(record.initial.entity)} is ${record.initial.state}, ${chain}. ${record.unresolved}`,
          `Conditional result: ${entities.get(final.entity)} is ${final.state}.`,
          undefined, undefined, undefined, undefined, witness, record.id, path.map(({ id }) => id));
      }
    }
  }
  const causalAnchors = input.acquiredCausalEvidence?.length ? acquiredCausalAnchors(input.word, input.spans, input.sourceSenses) : [];
  const causalProbes = new Set([...new Set(causalAnchors.map(({ lemma }) => lemma))].slice(0, 2));
  const seenCausalBindings = new Set<string>();
  for (const evidence of input.acquiredCausalEvidence ?? []) {
    const role = bindAcquiredCausalRoleV0_1(evidence);
    if (!role || role.crosswalk || !causalProbes.has(role.cause.lemma)) continue;
    for (const { span, sense, lemma } of causalAnchors) {
      if (lemma !== role.cause.lemma) continue;
      const key = JSON.stringify([spanKey(span), sourceIdentity(sense), role.locator]);
      if (seenCausalBindings.has(key)) continue;
      seenCausalBindings.add(key);
      add("ACQUIRED_CAUSAL_ROLE", [{
        span, role: "candidate action", sourceForm: sense.form, sourceMeaning: sense.gloss,
        sourceReference: exactSourceReference(sense), sourceStatus: "SOURCE_REPORTED",
        binding: "EXACT_WRITTEN_FORM", evidenceReference: role.locator,
        contributionHypothesis: "The exact Albanian sense nominates an English comparison. Contextual alignment remains unresolved.",
      }], `If the written action aligns with the compared causal sense, its affected entity can be the participant in “${role.consequence.definition}”. The participant’s identity, initial state, and the contribution to the whole-word sense remain unresolved.`,
      role.resultingState ? `Possible condition of that same entity: ${role.resultingState}.` : null,
      undefined, undefined, undefined, undefined, undefined, undefined, undefined, role);
    }
  }
  const mappedAnchors = input.mappedCausalEvidence?.length ? mappedCausalAnchors(input.word, input.spans, input.sourceSenses) : [];
  const mappedProbes = new Set([...new Set(mappedAnchors.map(({ sense }) => sense.senseId!))].slice(0, 4));
  for (const evidence of input.mappedCausalEvidence ?? []) {
    const role = bindAcquiredCausalRoleV0_1(evidence);
    if (!role?.crosswalk || !mappedProbes.has(role.crosswalk.pwnSynset)) continue;
    for (const { span, sense, derivation } of mappedAnchors) {
      if (sense.senseId !== role.crosswalk.pwnSynset) continue;
      const key = JSON.stringify([spanKey(span), sense.senseId, role.locator]);
      if (seenCausalBindings.has(key) || results.some((row) => row.acquiredCausalRole?.locator === role.locator &&
          row.components.some((component) => spanKey(component.span) === spanKey(span)) && !row.mappedCausalAnchor)) continue;
      seenCausalBindings.add(key);
      add("ACQUIRED_CAUSAL_ROLE", [{
        span, role: "candidate action", sourceForm: sense.form, sourceMeaning: sense.gloss,
        sourceReference: exactSourceReference(sense), sourceStatus: "SOURCE_REPORTED",
        binding: "EXACT_WRITTEN_FORM", evidenceReference: role.locator,
        contributionHypothesis: "A record-level derivative nominates the written component. The AlbaNet sense maps through CILI to the compared action.",
      }], `If the mapped action contributes in this word, the affected entity can be the same participant in “${role.consequence.definition}”. The participant’s identity, initial state, and the whole-word interpretation remain unresolved.`,
      role.resultingState ? `Possible condition of that same entity: ${role.resultingState}.` : null,
      undefined, undefined, undefined, undefined, undefined, undefined, undefined, role, derivation);
    }
  }
  for (const { span, actions, relation, noun, purpose } of
    albanianInstrumentPurposeAnchors(input.word, input.spans, input.sourceSenses)) {
    for (const { predicate, object } of purpose.purposes) {
      const forms = meaningReferences(predicate, input.sourceSenses).filter((sense) =>
        sense.family === "Kaikki" && sense.partOfSpeech === "verb" && sense.senseId &&
        sense.participleOf && validReference(sense));
      if (forms.length !== 1 || normalized(forms[0].participleOf!) !== normalized(span.surface)) continue;
      const [inflection] = forms;
      const action = actions.length === 1 ? actions[0] : null;
      const alternative = purpose.purposes.find((other) => other.predicate !== predicate && other.object);
      const affected = object ? ` The purpose clause names “${object}” as its object.` :
        alternative ? ` “${alternative.object}” is explicit for the coordinated purpose and may also be affected by “${predicate}”.` : "";
      add("EXPANSION_INSTRUMENT", [{
        span, role: "candidate action", sourceForm: actions[0].form,
        sourceReference: action ? exactSourceReference(action) : null,
        sourceMeaning: action?.gloss ?? null, sourceStatus: "SOURCE_REPORTED", binding: "EXACT_WRITTEN_FORM",
        evidenceReference: inflection.locator,
        contributionHypothesis: "The source-reported participle links the purpose predicate to the written action lemma.",
      }], `The expansion may name a means for carrying out “${predicate}”, a reported form of “${actions[0].form}”.${affected}` +
        (action ? "" : " Which lexical action sense applies remains unresolved."),
      null, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined,
      { noun: exactSourceReference(noun), purpose, inflection: exactSourceReference(inflection),
        actions: actions.map(exactSourceReference), relation });
    }
  }
  if (input.expansionInstrumentComparisons?.length) {
    const seen = new Set<string>();
    for (const { span, sense, noun, relation, action, instrument } of expansionInstrumentAnchors(input.word, input.spans, input.sourceSenses)) {
      for (const { noun: comparison, purpose, verb } of matchExpansionInstrumentV0_1(action, instrument, input.expansionInstrumentComparisons)) {
        const key = JSON.stringify([spanKey(span), sourceIdentity(sense), sourceIdentity(noun), purpose]);
        if (seen.has(key)) continue;
        seen.add(key);
        add("EXPANSION_INSTRUMENT", [{
          span, role: "candidate action", sourceForm: sense.form, sourceMeaning: sense.gloss,
          sourceReference: exactSourceReference(sense), sourceStatus: "SOURCE_REPORTED",
          binding: "EXACT_WRITTEN_FORM", evidenceReference: comparison.locator,
          contributionHypothesis: "The action sense and the source-reported derivative nominate an instrument comparison.",
        }], `In the “${noun.gloss}” reading, the expansion may name a means for carrying out “${sense.gloss}”. The compared instrument enables someone to ${purpose.action} ${purpose.object}. Its use in a particular event and the remaining written contribution are unresolved.`,
        null, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined,
        { noun: exactSourceReference(noun), comparison, ...(verb ? { actionComparison: verb } : {}), relation });
        if (seen.size === 4) break;
      }
      if (seen.size === 4) break;
    }
  }
  if (input.relatedPropertyActions?.length) {
    const plannedForms = planRelatedPropertyActionsV0_1(input.word, input.spans, input.sourceSenses);
    for (const { span, property, target, assertion } of relatedPropertyAnchors(input.word, input.spans, input.sourceSenses)) {
      const form = normalized(assertion.form);
      if (!plannedForms.includes(form)) continue;
      for (const action of meaningReferences(form, input.relatedPropertyActions)) {
        const change = inferAlbanianPropertyTransformation(property, action, input.sourceSenses, []);
        if (change?.label !== ALBANIAN_CAUSED_PROPERTY_CHANGE) continue;
        add("SOURCE_LINKED_RELATIONAL_ACTION", [{
          span, role: "retained property", sourceForm: property.form, sourceMeaning: property.gloss,
          sourceReference: exactSourceReference(property), sourceStatus: "SOURCE_REPORTED",
          binding: "EXACT_WRITTEN_FORM", evidenceReference: property.locator,
          contributionHypothesis: "The smaller written unit supplies the property shared by the two candidate readings.",
        }], `If these related senses are functionally connected, “${action.form}” adds an action that brings about a change in an affected entity. In the “${target.form}” reading, the affected entity undergoes a change in that property. The property is retained while the focus shifts from causing the change to undergoing it. Sense alignment, participant continuity and event order remain unresolved.`,
        `For this reading the entity may come to have the property “${property.gloss}”. Its identity and initial condition remain unresolved.`,
        undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined,
        { action: exactSourceReference(action), target: exactSourceReference(target), assertion,
          senseAlignment: null, participantContinuity: null });
      }
    }
  }
  const existingRows = [...retained, ...new Map(results.map((row) => [JSON.stringify(row), row])).values(),
    ...(reciprocalPartial ? [reciprocalPartial] : [])].slice(0, 24);
  if (existingRows.length >= 24) return existingRows;
  results.length = 0;
  const wholeSenses = meaningReferences(input.word, input.sourceSenses);
  const actionCandidates = input.retainedActionKnowledge?.length && wholeSenses.some((sense) => sense.partOfSpeech === "noun")
    ? selectStructuredActionKnowledgeV0_2(input.word, input.spans, input.sourceSenses) : [];
  for (const { record, sense, span } of actionCandidates) {
    const evidence = input.retainedActionKnowledge?.find(({ record: retainedRecord, witness }) =>
      sameIntegratedStructure(record, retainedRecord) && actionKnowledgeWitnessMatches(record, witness));
    if (!evidence || !record.application) continue;
    const roles = new Map(record.participants.map(({ id, label }) => [id, label]));
    for (const path of composeFunctionalRelationshipsV0_2(record)) {
      const last = path[path.length - 1]!;
      const actions = path.map(({ actor, action, yields }, index) => {
        const operation = roles.get(actor) + " can " + action;
        return index === path.length - 1 ? operation : operation + ", leaving " + roles.get(yields.entity) + " " + yields.state;
      }).join(". Then ");
      const before = results.length;
      add("STRUCTURED_ACTION_KNOWLEDGE", [{
        span, role: "candidate action", sourceForm: sense.form, sourceMeaning: sense.gloss,
        sourceReference: refs([sense])[0]!, sourceStatus: "SOURCE_REPORTED", binding: "EXACT_WRITTEN_FORM",
        evidenceReference: evidence.witness.locator, contributionHypothesis: null,
      }], "If the " + record.concept + " comparison applies, and " + record.application.condition +
        ", then if " + record.assumption + ", " + actions + ". " + record.unresolved,
      "Conditional result: " + roles.get(last.yields.entity) + " is " + last.yields.state + ".");
      const result = results[before];
      if (result) results[before] = { ...result, actionKnowledgeWitness: evidence.witness,
        knowledgeRecordId: record.id, relationshipIds: path.map(({ id }) => id) };
    }
  }
  const roleCandidates = input.retainedWrittenRoleKnowledge?.length
    ? nominateWrittenRoleBindings(input.word, input.spans, input.sourceSenses) : [];
  const roleLimit = Math.min(24 - existingRows.length, results.length + MAX_WRITTEN_ROLE_ROWS);
  for (const { record, bindings } of roleCandidates) {
    if (!input.retainedWrittenRoleKnowledge?.some((retainedRecord) => sameIntegratedStructure(retainedRecord, record))) continue;
    const entities = new Map(record.participants.map(({ id, label }) => [id, label]));
    const paths = composeFunctionalRelationshipsV0_2(record);
    for (const pair of bindings) {
      const unresolved = pair.filter(({ assessment }) => assessment.status === "UNKNOWN");
      const conditional = unresolved.length > 0;
      const instantiate = (text: string) => text.replace(/\{(left|right)\}/gu,
        (_, role: string) => pair[role === "left" ? 0 : 1].operand);
      const assumedRoles = unresolved.map(({ sense, role }) =>
        "the “" + sense.gloss + "” sense fills the " + role + " role");
      const assumptions = [...assumedRoles, instantiate(record.assumption)].join(" and ");
      for (const path of paths) {
        if (results.length >= roleLimit) break;
        const last = path.at(-1)!.yields;
        const actions = path.map(({ actor, action }) => entities.get(actor) + " can " + instantiate(action));
        const interaction = "If " + assumptions + ", " + actions.join(". Then ") + ". " +
          (conditional ? "Applicability of the assumed roles remains unresolved. " : "") + instantiate(record.unresolved);
        const consequence = (conditional ? "Conditional relation: " : "Possible relation: ") +
          entities.get(last.entity) + " may be " + instantiate(last.state) + ".";
        const derivativeRoleComparison = matchDerivativeRoleComparison(
          input, [pair[0].sense, pair[1].sense], readDerivativeDescriptor,
        );
        // Inspect lexical links only after component assessment. Even an owned
        // assertion about an expansion does not identify the applicable target sense.
        const comparisons = wholeSenses.slice(0, 8).map((sense) => ({
          target: refs([sense])[0]!,
          alignment: "UNRESOLVED" as const,
          lexicalRelations: pair.flatMap(({ sense: component }) => [
            ...component.relatedForms.filter((assertion) => normalized(assertion.form) === normalized(sense.form) &&
              relatedAssertionIsWellFormed(component, assertion)).map((assertion) =>
              ({ component: refs([component])[0]!, owner: "COMPONENT" as const, assertion })),
            ...sense.relatedForms.filter((assertion) => normalized(assertion.form) === normalized(component.form) &&
              relatedAssertionIsWellFormed(sense, assertion)).map((assertion) =>
              ({ component: refs([component])[0]!, owner: "TARGET" as const, assertion })),
          ]).slice(0, 4),
        }));
        const before = results.length;
        add("STRUCTURED_WRITTEN_ROLE_BINDING", pair.map(({ span, sense, role, assessment }) => ({
          span, role, sourceForm: sense.form, sourceMeaning: sense.gloss, sourceReference: refs([sense])[0]!,
          binding: "EXACT_WRITTEN_FORM", sourceStatus: "SOURCE_REPORTED", contributionHypothesis: assessment.reason,
          evidenceReference: sense.locator,
        })), interaction, consequence);
        if (results[before]) results[before] = {
          ...results[before], roleBindingComparisons: comparisons, knowledgeRecordId: record.id,
          roleBindingStatus: conditional ? "UNKNOWN" : "COMPATIBLE",
          ...(derivativeRoleComparison ? { derivativeRoleComparison } : {}),
          relationshipIds: path.map(({ id }) => id),
        };
      }
    }
  }
  const continuation = existingRows.length + results.length < 24 ? investigateConditionContinuation(input) : undefined;
  if (continuation) {
    const { prefix, property, span, action, carrier, manner, relation, record, step } = continuation;
    const before = results.length;
    const independentManner = manner
      ? ` A separate manner hypothesis is performing an activity “${manner.gloss}” (${manner.recordId} · ${manner.locator} · ${manner.senseId}).`
      : "";
    add("STRUCTURED_WRITTEN_ROLE_BINDING", [{
      span: prefix, role: "possible retained condition", sourceForm: property.form, sourceMeaning: property.gloss,
      sourceReference: exactSourceReference(property), binding: "EXACT_WRITTEN_FORM", sourceStatus: "SOURCE_REPORTED",
      evidenceReference: property.locator, contributionHypothesis: `The property may fill the action’s open condition slot.${independentManner}`,
    }, {
      span, role: "condition-continuation action", sourceForm: action.form, sourceMeaning: action.gloss,
      sourceReference: exactSourceReference(action), binding: "EXACT_WRITTEN_FORM", sourceStatus: "SOURCE_REPORTED",
      evidenceReference: action.locator, contributionHypothesis: `The noun “${carrier.form}” supplies “${carrier.gloss}” (${carrier.recordId} · ${carrier.locator} · ${carrier.senseId}). Kaikki reports the lexical expansion at record level (${relation.sourceRecordId} · ${relation.sourceLocator} · derived[${relation.sourceAssertionOrdinal}] → ${relation.targetLocator}).`,
    }], `If ${record.assumption} and the affected entity already has that condition at entry, an unspecified actor can ${step.action}. The same entity may remain ${step.yields.state}. ${record.unresolved}`,
    null);
    if (results[before]) {
      // Compare target senses after construction. A lexical expansion is still
      // evidence of a source relationship, with whole-word alignment unresolved.
      const roleBindingComparisons = wholeSenses.slice(0, 8).map((sense) => ({
        target: exactSourceReference(sense),
        alignment: "UNRESOLVED" as const,
        lexicalRelations: carrier.relatedForms.filter((assertion) =>
          normalized(assertion.form) === normalized(sense.form) && relatedAssertionIsWellFormed(carrier, assertion))
          .slice(0, 4).map((assertion) => ({ component: exactSourceReference(carrier), owner: "COMPONENT" as const, assertion })),
      }));
      results[before] = { ...results[before], knowledgeRecordId: record.id, relationshipIds: [step.id],
        roleBindingStatus: "UNKNOWN", roleBindingComparisons };
    }
  }
  if (existingRows.length + results.length < 24) {
    for (const { components, interaction, witness } of investigateExpansionActionRoles(input)) {
      if (existingRows.length + results.length === 24) break;
      const before = results.length;
      const { expansion, comparison, comparativeAction, relation } = witness;
      const grounding = [`Expansion sense: ${expansion.locator} · ${expansion.senseId}.`,
        ...(comparison ? [`Comparative sense: ${comparison.locator}.`] : []),
        ...(comparativeAction && relation
          ? [`Source relation: ${comparativeAction.locator} · ${relation.field}[${relation.ordinal}].`] : [])].join(" ");
      add("EXPANSION_ACTION_ROLE", components.map((component) => component.role === "retained action"
        ? { ...component, contributionHypothesis: grounding } : component), interaction, null);
      if (results[before]) results[before] = { ...results[before], expansionActionRole: witness };
    }
  }
  for (const { span, base, link, affix, noun, action, predicate, object } of investigateAgentFamily(input)) {
    if (existingRows.length + results.length === 24) break;
    const actedOn = object ? ` The noun’s role label supplies “${object}” as a possible object of that action.`
      : " The object and any recipient remain unresolved.";
    add("STRUCTURED_WRITTEN_ROLE_BINDING", [{
      span, role: "base contributing the action", sourceForm: base.form, sourceMeaning: base.gloss,
      sourceReference: exactSourceReference(base), sourceStatus: "SOURCE_REPORTED",
      binding: "EXACT_WRITTEN_FORM", evidenceReference: base.locator,
      contributionHypothesis: `The source lists the expansion at derived[${link.sourceRelationAssertion.sourceAssertionOrdinal}] (${link.entryLocator}). Action evidence: “${action.gloss}” (${action.locator} · ${action.senseId}). Agent-ending evidence: ${affix.locator} · ${affix.senseId}. Compared noun sense: “${noun.gloss}” (${noun.locator} · ${noun.senseId}).`,
    }], `In the role reading, the expansion can identify someone by their participation as the person who can ${predicate}.${actedOn} Naming that participant does not establish that the action occurred.`, null);
  }
  for (const { span, base, expanded, link, interaction } of investigateDescriptiveFamily(input)) {
    if (existingRows.length + results.length === 24) break;
    add("STRUCTURED_WRITTEN_ROLE_BINDING", [{
      span, role: "whole written functional base", sourceForm: base.form, sourceMeaning: base.gloss,
      sourceReference: exactSourceReference(base), sourceStatus: "SOURCE_REPORTED",
      binding: "EXACT_WRITTEN_FORM", evidenceReference: base.locator,
      contributionHypothesis: `The source reports “${expanded.form}” as a derivative (derived[${link.sourceRelationAssertion.sourceAssertionOrdinal}] · ${link.entryLocator}). Its independently retrieved sense is “${expanded.gloss}” (${expanded.locator} · ${expanded.senseId}). Retention of the property is inferred.`,
    }], interaction, null);
  }
  for (const { span, action, undergoer, affix, qualifier, qualitative, matched, result } of investigateVoiceChangeConsequence(input)) {
    if (existingRows.length + results.length === 24) break;
    add("STRUCTURED_WRITTEN_ROLE_BINDING", [{
      span, role: "retained change predicate", sourceForm: action.form, sourceMeaning: action.gloss,
      sourceReference: exactSourceReference(action), sourceStatus: "SOURCE_REPORTED",
      binding: "EXACT_WRITTEN_FORM", evidenceReference: action.locator,
      contributionHypothesis: `The expanded sense is “${undergoer.gloss}” (${undergoer.locator} · ${undergoer.senseId}). The voice evidence is “${affix.gloss}” (${affix.locator} · ${affix.senseId}).` +
        (matched ? ` The ${matched.link.sourceRelationAssertion.assertionScope === "SOURCE_RECORD" ? "record-level" : "sense-owned"} lexical link nominates the pair (${matched.owner.locator} · ${matched.link.entryLocator} · assertion ${matched.link.sourceRelationAssertion.sourceAssertionOrdinal}). The shared property is inferred from the two predicates.` : ""),
    }], `The smaller action supplies a caused change. In the matched expanded reading, the affected entity undergoes the change. Its identity and any external cause remain unresolved.`,
    matched
      ? `If the property-change reading applies, the same affected entity ${matched.progressive ? "is becoming" : "becomes"} ${result}${matched.qualifier ? ` (${matched.qualifier})` : ""}.`
      : `If the ${qualitative ? "property-change" : "size or degree"} reading applies${qualifier ? ` (the source also mentions ${qualifier})` : ""}, the same affected entity becomes ${result}.`);
  }
  for (const { span, domain, action, link, comparison, interaction } of investigateDerivedActionParticipants(input)) {
    if (existingRows.length + results.length === 24) break;
    add("STRUCTURED_WRITTEN_ROLE_BINDING", [{
      span, role: "activity domain", sourceForm: domain.form, sourceMeaning: domain.gloss,
      sourceReference: exactSourceReference(domain), sourceStatus: "SOURCE_REPORTED",
      binding: "EXACT_WRITTEN_FORM", evidenceReference: domain.locator,
      contributionHypothesis: `The source links this domain to the action “${action.gloss}” (${action.locator} · ${action.senseId}, derived[${link.sourceAssertionOrdinal}]). Inference from the matching comparison “${comparison.gloss}” (${comparison.locator}).`,
    }], interaction, null);
  }
  if (existingRows.length + results.length < 24) {
    const references = [...investigateContextualReference(input), ...contextualRoles, ...investigateScopedDomainComposition(input)];
    for (const { components, interaction } of references) {
      if (existingRows.length + results.length === 24) break;
      add("STRUCTURED_WRITTEN_ROLE_BINDING", components, interaction, null);
    }
  }
  const comparativeTool = existingRows.length + results.length < 24 ? investigateComparativeToolPurpose(input) : undefined;
  if (comparativeTool) {
    const { span, citation, comparison, target, purpose } = comparativeTool;
    add("STRUCTURED_WRITTEN_ROLE_BINDING", [{
      span, role: "candidate tool function", sourceForm: citation.form, sourceMeaning: citation.lemma,
      sourceReference: comparison, sourceStatus: "SOURCE_REPORTED",
      binding: "CITED_COMPARATIVE_FORM", evidenceReference: comparison.locator,
      contributionHypothesis: `Kaikki cites the component in “${target.form}” (record-level etymology_templates[${citation.templateOrdinal}] · ${citation.ownerLocator}). OEWN independently describes the compared tool’s purpose.`,
    }], `If the cited “${citation.lemma}” comparison applies to “${span.surface}”, it could contribute a tool used to ${purpose}. The expanded word also reports this purpose. Actual use, the tool’s exact form and the component’s standalone meaning remain unresolved.`, null);
  }
  // An explicitly stated purpose can support its participant even when no
  // written component or action sense is resolved for this predicate.
  const participant = existingRows.length + results.length < 24 ? bindInstrumentPurposeParticipant(input) : null;
  if (participant) {
    const unresolvedPurpose = existingRows.flatMap(({ nativeInstrumentPurpose: native }) =>
      native && native.actions.length > 1 && sourceIdentity(native.noun) === sourceIdentity(participant.noun)
        ? native.purpose.purposes.filter(({ predicate, object }) => object === null && predicate === native.inflection.form)
        : [])[0];
    const unresolved = unresolvedPurpose
      ? ` The object of “${unresolvedPurpose.predicate}” and its exact action sense remain unresolved.` : "";
    add("EXPANSION_INSTRUMENT", [],
      `In the “${participant.purposeSpan.text}” purpose, the tool is used on ${participant.lemma.gloss}. The lexical action sense of “${participant.predicate}” remains unresolved.` + unresolved,
      null);
    const finding = results[results.length - 1]!;
    results[results.length - 1] = { ...finding, instrumentPurposeParticipant: participant };
  }
  const activityKeys = new Set<string>();
  for (const { component, interaction, changedState, activityFamily } of nominatedActivitiesV0_1(input)) {
    if (existingRows.length + results.length >= 24) break;
    const key = JSON.stringify(activityFamily);
    if (activityKeys.has(key)) continue;
    activityKeys.add(key);
    const before = results.length;
    add("EXPANSION_ACTION_ROLE", [component], interaction, changedState);
    if (results.length > before) results[before] = { ...results[before]!, activityFamily };
  }
  for (const { component, interaction, sharedProperty } of sharedFunctionalProperties(input, recursive, context)) {
    if (existingRows.length + results.length >= 24) break;
    const before = results.length;
    add("SHARED_FUNCTIONAL_PROPERTY", [component], interaction, null);
    if (results.length > before) results[before] = { ...results[before]!, sharedProperty };
  }
  return [...existingRows, ...results].slice(0, 24);
}

/** Replays sibling operations, then joins only exact component and whole-word sense identities. */
export function buildIntegratedFunctionalReasoningV0_1(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  recursive: RecursiveFunctionalEmbryoDiscoveryV0_1,
  operations: IntegratedOperationBundleV0_1,
): IntegratedFunctionalReasoningV0_1 {
  const drafts: IntegratedConnectionDraftV0_1[] = [];
  const wholeSense = (reference: RecursiveFunctionalSourceReferenceV0_1) =>
    normalized(reference.form) === normalized(input.word) &&
    input.sourceSenses.filter((source) => sourceIdentity(source) === sourceIdentity(reference)).length === 1;
  const addDraft = (draft: IntegratedConnectionDraftV0_1) => {
    if (!wholeSense(draft.target) || !draft.components.length ||
      draft.components.some(({ span }) => !input.spans.some((candidate) => sameIntegratedStructure(candidate, span)) ||
        span.end - span.start >= Array.from(input.word.normalize("NFC")).length)) return;
    const boundRoles = new Set(draft.boundComponentRoles ?? draft.components
      .filter(({ sourceReference }) => sourceReference !== null).map(({ role }) => role));
    const missingRoles = (draft.requiredComponentRoles ?? []).filter((role) => !boundRoles.has(role));
    if (missingRoles.length) {
      const unboundRoles = [...new Set([...(draft.unboundComponentRoles ?? []), ...missingRoles])].join(", ");
      drafts.push({
        ...draft,
        functionalBridgeStatus: "UNRESOLVED",
        action: null,
        interaction: null,
        changedState: null,
        operationExplanation: `This integrated ${draft.operation} reading remains partial because required component bindings are unresolved for ${unboundRoles}.`,
        alternatives: [...draft.alternatives, `An exact binding for ${unboundRoles} remains unresolved.`],
      });
      return;
    }
    drafts.push(draft);
  };

  const frames = predicateFramesSchemaV0_1.safeParse(operations.predicateFrames);
  if (frames.success) predicateCompositions(input, recursive, frames.data).forEach(addDraft);
  const localPredicate = annotatedPredicateComposition(input, operations.wholeWordContext);
  if (localPredicate) addDraft(localPredicate);

  if (operations.nativeDomainToAgent !== undefined) {
    const parsed = nativeDomainToAgentReadingSchemaV0_1.safeParse(operations.nativeDomainToAgent);
    const derived = operations.nativeDomainToAgentSourceDerivedInput === undefined
      ? undefined : nativeDomainToAgentSourceDerivedInputSchemaV0_1.safeParse(operations.nativeDomainToAgentSourceDerivedInput);
    if (parsed.success && (derived === undefined || derived.success)) {
      try {
        const frames = [...new Map(parsed.data.alternatives.flatMap(({ frames }) => frames)
          .map(({ matchedTerms, ...frame }) => [operationFrameIdentity(frame), frame] as const)).values()];
        const expected = buildNativeDomainToAgentV0_1(parsed.data.inputForm,
          operations.nativeDomainToAgentComponentReading as Parameters<typeof buildNativeDomainToAgentV0_1>[1] ?? null,
          frames,
          derived?.success
            ? derived.data as unknown as Parameters<typeof buildNativeDomainToAgentV0_1>[3]
            : undefined,
        );
        if (expected && sameIntegratedStructure(expected, parsed.data) &&
          normalized(parsed.data.inputForm) === normalized(input.word)) {
          for (const alternative of expected.alternatives) {
            const targetRefs = alternative.target.glosses.map((gloss) =>
              uniqueOperationSense(input, alternative.target, gloss)).filter((row): row is RecursiveFunctionalSourceReferenceV0_1 => row !== null);
            const component = sourceSpan(input, alternative.base.form);
            if (!component) continue;
            const baseRefs = alternative.base.glosses.map((gloss) =>
              uniqueOperationSense(input, alternative.base, gloss)).filter((row): row is RecursiveFunctionalSourceReferenceV0_1 => row !== null);
            for (const target of targetRefs) for (const base of baseRefs) {
              addDraft({
                operation: "DOMAIN_TO_AGENT_ROLE", functionalBridgeStatus: "COMPATIBLE", target,
                components: [{ span: component, role: "domain or activity", sourceForm: alternative.base.form,
                  sourceReference: base, sourceMeaning: base.gloss, evidenceReference: null,
                  contributionHypothesis: `“${base.gloss}” supplies the activity or domain of the person named by “${target.gloss}”.` }],
                action: null,
                agentFrameIdentities: alternative.frames.map(operationFrameIdentity),
                interaction: "A domain or activity is related to the person named by the whole-word sense.",
                changedState: null,
                operationExplanation: alternative.explanation,
                alternatives: alternative.frames.map((frame) => `OEWN “${frame.lemma}”: “${frame.definition}” (${frame.synsetId}, ${frame.senseId}).`),
              });
            }
          }
        }
      } catch {
        // Invalid optional operation evidence remains available only through its independent contract.
      }
    }
  }

  if (operations.nativeCognitiveStateToContent !== undefined) {
    const parsed = nativeCognitiveStateToContentReadingSchemaV0_1.safeParse(operations.nativeCognitiveStateToContent);
    const sourceInput = operations.nativeCognitiveStateToContentSourceInput === undefined
      ? undefined : nativeCognitiveStateToContentSourceInputSchemaV0_1.safeParse(operations.nativeCognitiveStateToContentSourceInput);
    if (parsed.success && sourceInput?.success) {
      try {
        const frames = [...new Map(parsed.data.alternatives.map(({ frame }) =>
          [operationFrameIdentity(frame), frame] as const)).values()];
        const expected = buildNativeCognitiveStateToContentV0_1(parsed.data.inputForm,
          sourceInput.data as unknown as Parameters<typeof buildNativeCognitiveStateToContentV0_1>[1], frames);
        if (expected && sameIntegratedStructure(expected, parsed.data) &&
          normalized(parsed.data.inputForm) === normalized(input.word)) {
          for (const alternative of expected.alternatives) {
            const targetRefs = alternative.target.glosses.map((gloss) =>
              uniqueOperationSense(input, alternative.target, gloss)).filter((row): row is RecursiveFunctionalSourceReferenceV0_1 => row !== null);
            const component = sourceSpan(input, alternative.base.form);
            if (!component) continue;
            const baseRefs = alternative.base.glosses.map((gloss) =>
              uniqueOperationSense(input, alternative.base, gloss)).filter((row): row is RecursiveFunctionalSourceReferenceV0_1 => row !== null);
            for (const target of targetRefs) for (const base of baseRefs) {
              addDraft({
                operation: "COGNITIVE_STATE_TO_CONTENT", functionalBridgeStatus: "COMPATIBLE", target,
                components: [{ span: component, role: "cognitive state", sourceForm: alternative.base.form,
                  sourceReference: base, sourceMeaning: base.gloss, evidenceReference: null,
                  contributionHypothesis: alternative.stateOfKnowing.text }],
                action: alternative.frame.definition,
                interaction: `${alternative.stateOfKnowing.text}; ${alternative.knownContent.text}`,
                changedState: alternative.knownContent.text,
                operationExplanation: alternative.explanation,
                alternatives: alternative.unresolved,
              });
            }
          }
        }
      } catch {
        // Invalid optional operation evidence remains available only through its independent contract.
      }
    }
  }

  if (operations.independentComposition !== undefined || operations.independentCompositionInput !== undefined) {
    const parsed = independentCompositionInputSchemaV0_1.safeParse(operations.independentCompositionInput);
    if (parsed.success) {
      try {
        const expected = buildIndependentFunctionalCompositionV0_1(parsed.data);
        if (expected && sameIntegratedStructure(expected, operations.independentComposition) &&
          normalized(expected.inputForm) === normalized(input.word)) {
          for (const alternative of expected.alternatives) {
            const targetSense = parsed.data.target.senses[alternative.targetSenseOrdinal];
            const targetRefs = targetSense?.glosses.flatMap((gloss, glossOrdinal) => {
              const target = uniqueIndexedOperationSense(input, parsed.data.target, targetSense.senseId,
                alternative.targetSenseOrdinal, glossOrdinal, gloss);
              return target ? [target] : [];
            }) ?? [];
            const components: IntegratedComponentDraftV0_1[] = [];
            const unboundComponentRoles: string[] = [];
            const boundComponentRoles: string[] = [];
            for (const item of [
              { evidence: alternative.modifier, role: "joint modifier", contribution: alternative.modifier.record.senses[alternative.modifier.senseOrdinal]?.glosses.join(" / ") ?? null },
              { evidence: alternative.activity, role: "shared activity", contribution: alternative.activity.record.senses[alternative.activity.senseOrdinal]?.glosses.join(" / ") ?? null },
            ]) {
              const sense = item.evidence.record.senses[item.evidence.senseOrdinal];
              const span = sourceSpan(input, item.evidence.surface);
              if (!sense || !span || span.start !== item.evidence.start || span.end !== item.evidence.end) {
                unboundComponentRoles.push(item.role);
                continue;
              }
              const beforeBinding = components.length;
              for (const [glossOrdinal, gloss] of sense.glosses.entries()) {
                const record = item.evidence.record;
                const sourceReference = { family: "Kaikki" as const, form: record.form, partOfSpeech: record.partOfSpeech,
                  recordId: record.sourceRecordId, locator: record.entryLocator, senseId: sense.senseId,
                  senseOrdinal: item.evidence.senseOrdinal, glossOrdinal, gloss };
                components.push({ span, role: item.role, sourceForm: item.evidence.record.form, sourceReference,
                  sourceMeaning: sourceReference.gloss, evidenceReference: null,
                  contributionHypothesis: item.contribution });
              }
              if (components.length === beforeBinding) unboundComponentRoles.push(item.role);
              else boundComponentRoles.push(item.role);
            }
            for (const target of targetRefs) addDraft({
              operation: "JOINT_PARTICIPATION", functionalBridgeStatus: "COMPATIBLE", target, components,
              action: alternative.activity.record.senses[alternative.activity.senseOrdinal]?.glosses.join(" / ") ?? null,
              interaction: alternative.explanation,
              changedState: target.gloss,
              operationExplanation: alternative.explanation,
              alternatives: alternative.unresolved.map(({ surface }) => `The remaining span “${surface}” has no assigned function.`),
              requiredComponentRoles: ["joint modifier", "shared activity"],
              boundComponentRoles,
              unboundComponentRoles,
            });
          }
        }
      } catch {
        // Invalid optional operation evidence remains available only through its independent contract.
      }
    }
  }

  if (operations.generalized !== undefined) {
    const wrapper = operations.generalized;
    if (wrapper && typeof wrapper === "object" && "input" in wrapper && "result" in wrapper) {
      const parsed = generalizedDiscoveryInputSchemaV0_1.safeParse(wrapper.input);
      if (parsed.success) {
        try {
          const expected = buildGeneralizedFunctionalDiscoveryV0_1(parsed.data);
          const supplied = (wrapper as { result: unknown }).result;
          if (expected && sameIntegratedStructure(expected, supplied) &&
            normalized(expected.inputForm) === normalized(input.word)) {
            for (const alternative of expected.alternatives) for (const targetComparison of alternative.targetComparisons) {
              const target = (() => {
                const ref = targetComparison.target;
                const matches = input.sourceSenses.filter((source) => source.family === ref.family &&
                  source.form === ref.form && source.partOfSpeech === ref.partOfSpeech && source.recordId === ref.recordId && source.locator === ref.locator &&
                  source.senseId === ref.senseId && source.senseOrdinal === ref.senseOrdinal &&
                  source.glossOrdinal === ref.glossOrdinal && source.gloss === ref.gloss);
                return matches.length === 1 ? exactSourceReference(matches[0]!) : null;
              })();
              if (!target) continue;
              const components: IntegratedComponentDraftV0_1[] = [];
              const unboundComponentRoles: string[] = [];
              const boundComponentRoles: string[] = [];
              for (const [componentIndex, component] of alternative.components.entries()) {
                if (!component) {
                  unboundComponentRoles.push(`component ${componentIndex + 1}`);
                  continue;
                }
                const source = component.source;
                const refMatches = input.sourceSenses.filter((row) => row.family === source.family &&
                  row.form === source.form && row.partOfSpeech === source.partOfSpeech && row.recordId === source.recordId &&
                  row.locator === source.locator && row.senseId === source.senseId && row.senseOrdinal === source.senseOrdinal &&
                  row.glossOrdinal === source.glossOrdinal && row.gloss === source.gloss);
                const spanBound = input.spans.some((span) => sameIntegratedStructure(span, component.span));
                if (refMatches.length !== 1 || !spanBound) {
                  unboundComponentRoles.push(component.contribution ?? `component ${componentIndex + 1}`);
                  if (spanBound) components.push({ span: { ...component.span, reductionIds: [...component.span.reductionIds] },
                    role: component.contribution ?? "component function", sourceForm: component.span.surface,
                    sourceReference: null, sourceMeaning: null, evidenceReference: null,
                    contributionHypothesis: component.contribution });
                  continue;
                }
                components.push({ span: { ...component.span, reductionIds: [...component.span.reductionIds] },
                  role: component.contribution ?? "component function", sourceForm: source.form,
                  sourceReference: exactSourceReference(refMatches[0]!), sourceMeaning: source.gloss, evidenceReference: null,
                  contributionHypothesis: component.contribution });
                boundComponentRoles.push(`component ${componentIndex + 1}`);
              }
              const statusAlternative = targetComparison.status;
              if (statusAlternative === "conflicting") continue;
              addDraft({
                operation: "GENERALIZED_FUNCTIONAL_DISCOVERY",
                functionalBridgeStatus: statusAlternative === "compatible" ? "COMPATIBLE" : "UNRESOLVED", target, components,
                action: alternative.functionalStatement,
                interaction: alternative.result,
                changedState: targetComparison.semanticBridge,
                operationExplanation: targetComparison.semanticBridge ?? alternative.result,
                alternatives: [statusAlternative === "compatible" ? "The target comparison is compatible in this projection." :
                  `The target comparison remains ${statusAlternative}.`],
                requiredComponentRoles: ["component 1", "component 2"],
                boundComponentRoles,
                unboundComponentRoles,
              });
            }
          }
        } catch {
          // Invalid optional operation evidence remains available only through its independent contract.
        }
      }
    }
  }

  if (operations.nativeSeparativeEventToState !== undefined || operations.nativeSeparativeEventToStateInput !== undefined) {
    const parsedInput = nativeSeparativeEventToStateInputSchemaV0_1.safeParse(operations.nativeSeparativeEventToStateInput);
    const parsedResult = nativeSeparativeEventToStateReadingSchemaV0_1.safeParse(operations.nativeSeparativeEventToState);
    if (parsedInput.success && parsedResult.success) {
      const expected = buildNativeSeparativeEventToStateV0_1(parsedInput.data);
      if (expected && sameIntegratedStructure(expected, parsedResult.data) &&
        normalized(expected.inputForm) === normalized(input.word)) {
        for (const alternative of expected.alternatives) {
          const targetMatches = input.sourceSenses.filter((source) => source.family === "AlbaNet" &&
            source.form === alternative.target.lemma && source.recordId === alternative.target.sourceRecordId &&
            source.locator === alternative.target.entryLocator && source.senseId === alternative.target.synsetId &&
            alternative.target.definitions.includes(source.gloss));
          if (targetMatches.length !== 1 || !alternative.functionalEmbryo) continue;
          const span = sourceSpan(input, alternative.functionalEmbryo.form);
          if (!span) continue;
          const target = exactSourceReference(targetMatches[0]!);
          addDraft({
            operation: "SEPARATIVE_EVENT_TO_STATE", functionalBridgeStatus: "COMPATIBLE", target,
            components: [{ span, role: "separative functional candidate", sourceForm: alternative.functionalEmbryo.form,
              sourceReference: null, sourceMeaning: alternative.functionalEmbryo.lexicalFunction,
              evidenceReference: `${alternative.functionalEmbryo.sourceId} · ${alternative.functionalEmbryo.citationId} · ${alternative.functionalEmbryo.locator}`,
              contributionHypothesis: alternative.action.text }],
            action: alternative.action.text,
            interaction: alternative.explanation,
            changedState: alternative.changedState.text,
            operationExplanation: alternative.explanation ?? "The event-to-state relation remains unresolved.",
            alternatives: [alternative.patient.description.text ?? "The affected entity remains unresolved."],
          });
        }
      }
    }
  }

  const connections: IntegratedFunctionalConnectionV0_1[] = [];
  const smaller = new Map<string, IntegratedFunctionalSmallerUnitV0_1>();
  const addSmaller = (candidate: IntegratedFunctionalSmallerUnitV0_1) => {
    const key = JSON.stringify([candidate.span, candidate.role, candidate.sourceReference, candidate.contributionHypothesis]);
    if (!smaller.has(key)) smaller.set(key, candidate);
  };

  for (const { agentFrameIdentities, requiredComponentRoles: _requiredComponentRoles,
    boundComponentRoles: _boundComponentRoles, unboundComponentRoles: _unboundComponentRoles, ...rawDraft } of drafts) {
    const draft = { ...rawDraft, components: [...rawDraft.components] };
    // A parallel family supports the ending only for the exact base/target
    // sense pair and the same agent frame used by this operation.
    if (draft.operation === "DOMAIN_TO_AGENT_ROLE") {
      for (const candidate of recursive.contributionInvestigations ?? []) {
        const contrast = candidate.observedTargetContrast;
        if (candidate.applicability !== "CONTEXT_SUPPORTED" || !contrast ||
          sourceIdentity(contrast.expanded) !== sourceIdentity(draft.target) ||
          !contrast.agentFrames?.some((frame) => agentFrameIdentities?.includes(operationFrameIdentity(frame))) ||
          !draft.components.some((c) => c.sourceReference && sourceIdentity(c.sourceReference) === sourceIdentity(contrast.base) &&
            spanKey(c.span) === spanKey(candidate.base)) || !candidate.supportingComparisons.length) continue;
        draft.components.push({ span: candidate.unit, role: "possible marker of a human role", sourceForm: candidate.unit.surface,
          sourceMeaning: null, sourceReference: null, evidenceReference: candidate.supportingComparisons[0]!.expanded.locator,
          contributionHypothesis: candidate.explanation });
        draft.operationExplanation += " " + candidate.explanation;
      }
    }
    const componentIdentities = new Set(draft.components.flatMap(({ sourceReference }) =>
      sourceReference ? [sourceIdentity(sourceReference)] : []));
    const matchingSteps = recursive.alternatives.flatMap((alternative) => alternative.steps.filter((step) =>
      sourceIdentity(step.expandedSense) === sourceIdentity(draft.target)));
    const stepAndComponentMatch = matchingSteps.some((step) => draft.components.some((component) =>
      component.sourceReference && spanKey(component.span) === spanKey(step.from) &&
      sourceIdentity(component.sourceReference) === sourceIdentity(step.baseSense)));
    const recursiveRelationship = stepAndComponentMatch
      ? "STEP_AND_TARGET_SENSE_CONNECTED" as const
      : recursive.wholeWordSenses.some((sense) => sourceIdentity(sense) === sourceIdentity(draft.target))
        ? "TARGET_SENSE_SHARED" as const : "NO_RECURSIVE_TARGET_MATCH" as const;
    const recursiveExplanations = recursive.alternatives.filter((alternative) =>
      alternative.steps.some((step) => sourceIdentity(step.expandedSense) === sourceIdentity(draft.target) &&
        componentIdentities.has(sourceIdentity(step.baseSense))),
    ).map(({ explanation }) => explanation);
    const voices = (recursive.voiceInvestigations ?? []).filter((voice) =>
      voice.individualContribution === "CONTEXTUAL_HYPOTHESIS" && voice.property &&
      voice.sourceReferences.some((source) => sourceIdentity(source) === sourceIdentity(draft.target)) &&
      voice.sourceReferences.some((source) => componentIdentities.has(sourceIdentity(source))) &&
      draft.components.some(({ span }) => voice.event.sourcePosition >= span.start && voice.event.sourcePosition < span.end));
    const voiceHypotheses = voices.map(({ event, explanation }) =>
      ({ voice: event.voice, sourcePosition: event.sourcePosition, explanation }));
    const explanation = draft.operationExplanation;
    connections.push({
      ...draft,
      recursiveRelationship,
      recursiveExplanations,
      voiceHypotheses,
      explanation,
      alternatives: [...draft.alternatives, ...recursiveExplanations].slice(0, 12),
      claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    });
    for (const component of draft.components) addSmaller({
      span: component.span,
      role: component.role,
      sourceForm: component.sourceForm,
      sourceMeaning: component.sourceMeaning,
      sourceReference: component.sourceReference,
      evidenceReference: component.evidenceReference,
      contributionHypothesis: component.contributionHypothesis,
      evidenceScope: component.sourceReference ? "SOURCE_REPORTED_COMPONENT" : "FUNCTIONAL_INFERENCE",
      minimality: "SMALLER_THAN_WHOLE_WORD; MINIMALITY_UNRESOLVED",
      alternatives: ["The written span is smaller than the target; no claim that it is the smallest meaningful unit is established."],
    });
    for (const investigation of voices) {
      const { voice, sourcePosition } = investigation.event;
      const span = input.spans.find((s) => s.start === sourcePosition && s.end === sourcePosition + 1) ??
        { start: sourcePosition, end: sourcePosition + 1, surface: Array.from(input.word.normalize("NFC"))[sourcePosition]!, reductionIds: [] };
      addSmaller({ span, role: `contextual ${voice} Voice`, sourceForm: null, sourceMeaning: null,
        sourceReference: null, evidenceReference: investigation.property!.sourceRefs[0]?.locator ?? null,
        contributionHypothesis: investigation.explanation, evidenceScope: "CONTEXTUAL_VOICE_HYPOTHESIS",
        minimality: "SMALLER_THAN_WHOLE_WORD; MINIMALITY_UNRESOLVED", alternatives: investigation.alternatives,
      });
    }
  }

  for (const candidate of recursive.contributionInvestigations ?? []) addSmaller({
    span: candidate.unit, role: "recursive functional contribution candidate", sourceForm: null,
    sourceMeaning: null, sourceReference: null,
    contributionHypothesis: candidate.contribution,
    evidenceScope: "FUNCTIONAL_INFERENCE",
    minimality: "SMALLER_THAN_WHOLE_WORD; MINIMALITY_UNRESOLVED",
    alternatives: [candidate.explanation, "An independent meaning for this smaller written unit remains unknown or unresolved."],
  });

  const orderedConnections = [...new Map(connections.map((connection) => [JSON.stringify(connection), connection])).values()]
    .sort((left, right) => {
      const a = JSON.stringify(left);
      const b = JSON.stringify(right);
      return a < b ? -1 : a > b ? 1 : 0;
    }).slice(0, 24);
  const smallerUnitInvestigations = [...smaller.values()].sort((left, right) =>
    left.span.start - right.span.start || left.span.end - right.span.end ||
    left.role.localeCompare(right.role, "en"),
  ).slice(0, 48);
  const partialInvestigations = buildPartialInvestigations(
    input, recursive, operations.wholeWordContext,
    operations.partialComponentRecords, operations.linkedActivityEvidence, operations.relationalPointerEvidence,
    operations.readDerivativeDescriptor,
  );
  return {
    schemaVersion: "open-instrument.integrated-functional-reasoning.v0_1",
    inputForm: input.word,
    status: orderedConnections.length || smallerUnitInvestigations.length || partialInvestigations.length
      ? "SUPPORTED" : "NULL",
    connections: orderedConnections,
    smallerUnitInvestigations,
    ...(partialInvestigations.length ? { partialInvestigations } : {}),
    noSingleWinner: true,
    userDecisionPosture: "user_decides",
    interpretationDecisionPolicy: INTERPRETATION_DECISION_POLICY_V0_1,
    automaticInterpretationSelection: "DISABLED",
    reasonCodes: orderedConnections.length ? [] : ["NO_EXACT_OPERATION_TO_RECURSIVE_SENSE_CONNECTION"],
  };
}
