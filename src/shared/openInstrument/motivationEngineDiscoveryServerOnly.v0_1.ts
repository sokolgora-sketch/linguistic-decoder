import {
  attachWholeWordSeparativeHypothesesV0_1,
  buildAlbanianWholeWordContextV0_1,
  comparativePurposeLemmasV0_1,
  wholeWordComparisonSensesV0_1,
  type AlbanianWholeWordContextV0_1,
  type ComparativeLookup,
} from "./albanianWholeWordContext.v0_1";
import { lookupExpansionInstrumentProjectionV0_1 } from "./expansionInstrumentProjectionServerOnly.v0_1";
import { projectExpansionInstrumentComparisonsV0_1 } from "./expansionInstrumentEvidence.v0_1";
import { lookupCiliPwn30VerbsV0_1 } from "./ciliPwn30ServerOnly.v0_1";
import {
  compareGeneralizedFunctionalProposalsV0_1,
  generalizedComparisonLemmasV0_1,
  generalizedDiscoveryInputSchemaV0_1,
  generalizedFormKeyV0_1,
  generalizedPluralLemmaV0_1,
  MAX_GENERALIZED_COMPARISON_LEMMAS_V0_1,
  MAX_NATIVE_USAGE_BINDINGS_V0_1,
  type NativeUsageBindingV0_1,
  MAX_GENERALIZED_SENSES_PER_FORM_V0_1,
  planGeneralizedFunctionalDiscoveryV0_1,
  proposeGeneralizedFunctionalDiscoveryV0_1,
  sameGeneralizedSourceSenseV0_1,
  type GeneralizedFunctionalDiscoveryV0_1,
  type GeneralizedSourceSenseV0_1,
} from "./generalizedFunctionalDiscovery.v0_1";
import {
  buildIndependentFunctionalCompositionV0_1,
  independentActivityProbesV0_1, planLocalLinkedActivityNounsV0_1,
  independentComparisonLemmasV0_1,
  independentCompositionFormKeyV0_1,
  independentCompositionSplitsV0_1,
  independentModifierProbesV0_1,
  isLocalActivityModifierV0_1, investigateLocalJointActivityV0_1,
  type IndependentCompositionInputV0_1,
  type IndependentCompositionRecordV0_1,
  type IndependentFunctionalCompositionV0_1,
} from "./independentFunctionalComposition.v0_1";
import {
  buildNativeDomainToAgentV0_1, NATIVE_AGENT_OEWN_SHA256_V0_1,
  type NativeDomainToAgentSourceDerivedInputV0_1,
  type NativeDomainToAgentReadingV0_1,
} from "./albanianNativeDomainToAgent.v0_1";
import {
  buildNativeSeparativeEventToStateV0_1,
  type NativeSeparativeEventToStateInputV0_1,
  type NativeSeparativeEventToStateReadingV0_1,
} from "./nativeSeparativeEventToState.v0_1";
import {
  buildNativeCognitiveStateToContentV0_1,
  isReviewedCognitiveCandidateFormV0_1,
  type NativeCognitiveStateToContentSourceInputV0_1,
  type NativeCognitiveStateToContentReadingV0_1,
} from "./nativeCognitiveStateToContent.v0_1";
import {
  buildRecursiveFunctionalEmbryoDiscoveryV0_1,
  hasUnresolvedContributionBaseV0_1,
  THREE_STEP_RECURSIVE_REASONING_POLICY, MIXED_SOURCE_RECURSIVE_REASONING_POLICY, planRelatedPossibilityAffixesV0_1, planRelatedPossibilityActionsV0_1,
  planLinkedFunctionalFamilyFormsV0_1, planRelatedPropertyActionsV0_1, planAlbanianInstrumentPurposeFormsV0_1, planExpansionInstrumentProbesV0_1, planAcquiredCausalProbesV0_1, planMappedCausalProbesV0_1, planRelationalPointerV0_1, planContextualConsequenceProbesV0_1, selectStructuredFunctionalKnowledgeV0_2,
  planComparativeCreatedProductProbesV0_1, projectComparativeCreatedProductSensesV0_1,
  type RelationalPointerEvidenceV0_1,
  exactSourceReference, planAlbanianInstrumentPurposeObjectV0_1, nominatedActivitiesV0_1,
  type ActivityFamilyNominationV0_1,
  buildIntegratedFunctionalReasoningV0_1, predicateComparisonLemmasV0_1, planContextualReferenceFormsV0_1,
  projectReciprocalActivityEvidenceV0_1, reciprocalActivityEventLemmaV0_1,
  selectStructuredActionKnowledgeV0_2, retainStructuredActionKnowledgeV0_2, selectWrittenRoleKnowledgeV0_2,
  investigateRecursiveVoicesV0_1,
  recursiveVoiceEvidenceSchemaV0_1,
  type RecursiveVoiceEvidenceV0_1,
  MAX_RECURSIVE_FAMILY_PAIRS_V0_1,
  MAX_RECURSIVE_RELATED_FORMS_V0_1,
  planRecursiveContributionUnitsV0_1,
  investigateContributions,
  recursiveRelatedFormSchemaV0_1,
  planComparativeToolCitationV0_1, planSharedPropertyComparisonsV0_1,
  planReferenceFeaturesV0_1, referenceFeatureLemmaV0_1, projectReferenceFeatureRecordsV0_1,
  recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1,
  planRecursiveFunctionalEmbryoDiscoveryV0_1, nominateSourceLinkedShortFormV0_1, planShortFormShapeProbeV0_1,
  planComparativeActionEventProbesV0_1, projectComparativeActionEventSensesV0_1,
  planExpansionActionRoleProbesV0_1,
  planComparativePassiveResultProbesV0_1, projectComparativePassiveResultSensesV0_1, planPassiveResultVerbLookupV0_1,
  relatedAssertionIsWellFormed, validatedLinkedActivityV0_1, type LinkedActivityEvidenceV0_1,
  type RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  type RecursiveFunctionalEmbryoDiscoveryV0_1,
  type RecursiveFunctionalSourceSenseV0_1,
} from "./recursiveFunctionalEmbryoDiscovery.v0_1";
import {
  lookupOewnAgentFramesServerOnlyV0_1,
  lookupOewnCognitiveStateFramesServerOnlyV0_1,
  lookupOewnCompositionComparisonsServerOnlyV0_1,
  lookupOewnAcquiredCausalRolesV0_1, lookupOewnDefinitionComparisonsServerOnlyV0_1, lookupOewnVerbFormsServerOnlyV0_1,
  resolveOewnArchivePathServerOnlyV0_1, OEWN_AGENT_ARCHIVE_PATH_ENV_V0_1,
} from "./oewnAgentFramesServerOnly.v0_1";
import type { AnalyzeWordResultV1 } from "@/shared/analysisResult.v1";
import {
  createAlbanianLexicalSubstrateWitnessAdapterV0_1,
  getAlbanianLexicalSubstrateRecordsV0_1,
} from "@/shared/openInstrument/albanianLexicalSubstrate.v0_1";
import {
  createEnglishKaikkiServerOnlyExactIndexProviderV0_1,
  ENGLISH_KAIKKI_SERVER_ONLY_EXACT_INDEX_PROVIDER_ID_V0_1,
  type EnglishKaikkiServerOnlyExactIndexProviderResultV0_1,
  type EnglishKaikkiServerOnlyExactIndexProviderV0_1,
} from "@/shared/openInstrument/englishKaikkiServerOnlyExactIndexProvider.v0_1";
import type { EnglishKaikkiSourceRecordV0_1 } from "@/shared/openInstrument/englishKaikkiSourceFamilyAdapter.v0_1";
import {
  getAlbanianKaikkiSenseUsageServerOnlyV0_1,
  getAlbanianKaikkiWholeWordUsageServerOnlyV0_1,
  getAlbanianKaikkiNounRoleTagsServerOnlyV0_1,
  getAlbanianKaikkiDerivativeDescriptorServerOnlyV0_1,
  type AlbanianKaikkiExactLexicalSourceCategoryV0_1,
  type AlbanianKaikkiExactLexicalSourceFactV0_1,
  type AlbanianKaikkiExactLexicalSourceEtymologyLinkV0_1,
  type AlbanianKaikkiExactLexicalSourceEtymologyTemplateV0_1,
  type AlbanianKaikkiExactLexicalSourceLookupResultV0_1,
  type AlbanianKaikkiExactLexicalSourceStatusV0_1,
  type AlbanianKaikkiSourceRelationAssertionV0_1,
  type AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1,
} from "@/shared/openInstrument/albanianKaikkiServerOnlyExactLexicalSource.v0_1";
import { createAlbanianKaikkiServerOnlyProductionProviderV0_1 } from "@/shared/openInstrument/albanianKaikkiServerOnlySourceDelivery.v0_1";
import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
} from "@/shared/openInstrument/albanianKaikkiExactLexicalSourceIdentity.v0_1";
import {
  normalizeAlbaNetLemmaV0_1,
  getProductionAlbaNetSourceV0_1,
  type AlbaNetSourceFamilyAdapterV0_1,
} from "@/shared/openInstrument/albanetSourceFamilyAdapter.v0_1";
import {
  ALBANET_SOURCE_FAMILY_ID_V0_1,
  ALBANET_SOURCE_FILE_BYTES_V0_1,
  ALBANET_SOURCE_FILE_SHA256_V0_1,
  ALBANET_SOURCE_REPOSITORY_V0_1,
  ALBANET_SOURCE_REVISION_V0_1,
  ALBANET_SOURCE_TITLE_V0_1,
} from "@/shared/openInstrument/albanetSourceIdentity.v0_1";
import {
  ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_ALTERNATIVES_V0_1,
  ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_CLAIM_BOUNDARY_V0_1,
  ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_LINEAGE_STATUS_V0_1,
  ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_PREDICATE_ID_V0_1,
  ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_REVIEWED_DEFINITIONS_V0_1,
  ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_SCHEMA_V0_1,
  ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_STATEMENT_V0_1,
} from "@/shared/openInstrument/albanianSenseAlignedLexicalRolePolicy.v0_1";
import {
  getProductionLexinSourceV0_1,
} from "@/shared/openInstrument/lexinSourceFamilyAdapter.v0_1";
import {
  projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1,
  projectAlbanianKaikkiFactsSourceIpaToSevenVoicesV0_1,
  type AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1,
} from "@/shared/openInstrument/albanianKaikkiSourceIpaSevenVoiceProductInterpretation.v0_1";
import {
  projectAlbanianSourceOrderContextSignatureV0_1,
  type AlbanianSourceOrderContextSignatureV0_1,
} from "@/shared/openInstrument/albanianSourceOrderContextSignature.v0_1";
import {
  normalizeEnglishLexicalJoinKeyV0_1,
} from "@/shared/openInstrument/englishLexicalSenseSourceContract.v0_1";
import {
  getAlbanianOccupationalRoleCandidatesForWordV0_1,
  type AlbanianOccupationalRoleCandidateBatchViewV0_1,
} from "@/shared/openInstrument/albanianOccupationalRoleCandidateBatch.v0_1";
import {
  buildMotivationEngineDiscoveryV0_1,
  type MotivationEngineDiscoveryV0_1,
} from "@/shared/openInstrument/motivationEngineDiscovery.v0_1";
import {
  analyzeStructuralInputV0_2,
  type StructuralInputAnalysisV0_2,
  type StructuralVoiceEventV0_2,
} from "@/shared/structuralHypothesisDiscovery.v0_2";
import {
  createMultilingualDiscoverySubstrateS1LatinWitnessAdapterV0_2,
  getMultilingualDiscoverySubstrateS1LatinSubstrateRecordsV0_2,
} from "@/shared/openInstrument/multilingualDiscoverySubstrateS1.v0_2";
import type {
  GenericFunctionalWitnessQueryV1,
  GenericFunctionalWitnessSourceAdapterResultV1,
  GenericFunctionalWitnessSourceAdapterV1,
  GenericFunctionalWitnessSourceDetailsV1,
  GenericFunctionalWitnessSourceRecordV1,
} from "@/shared/openInstrument/genericFunctionalWitnessDiscovery.v1";
import type { HeartInstrumentV1 } from "@/v1/heartInstrument.v1";

export type EnglishKaikkiProviderOperationalStatusV0_1 = Readonly<{
  status: "AVAILABLE" | "UNAVAILABLE" | "NOT_QUERIED";
  queryFormsAttempted: number;
  lexicalMisses: number;
  matchQueries: number;
  failureReasonCodes: readonly string[];
}>;

export type MotivationVoicePathProvenanceV0_1 = Readonly<{
  writtenInput: Readonly<{
    inputForm: string;
    analysisStatus: StructuralInputAnalysisV0_2["analysisStatus"];
    inputVoiceSequenceStatus: StructuralInputAnalysisV0_2["inputVoiceSequenceStatus"];
    inputVoiceEventCount: number | null;
    voicePath: readonly StructuralVoiceEventV0_2["voice"][];
    events: readonly StructuralVoiceEventV0_2[];
    representationAuthority: "orthographic";
    pronunciationAuthority: "not_established";
  }>;
  selectedPath: Readonly<{
    voicePath: readonly string[];
    selectionKind: "profile_solver_selected" | "production_spoken" | "unknown";
    legacySource: "production_spoken" | "albanian_profile" | "unknown";
    relationshipToWritten:
      | "same_sequence"
      | "differs_from_written_sequence"
      | "not_comparable"
      | "written_sequence_unavailable";
  }>;
}>;

export type MotivationEngineDiscoveryWithVoicePathProvenanceV0_1 = Omit<
  MotivationEngineDiscoveryV0_1,
  "derivedStructure"
> & {
  derivedStructure: MotivationEngineDiscoveryV0_1["derivedStructure"] & {
    voicePathProvenance?: MotivationVoicePathProvenanceV0_1;
  };
};

/**
 * Add orthographic conservation evidence only at the unfrozen server/API
 * composition boundary. The shared Discovery builder remains S2 hash-pinned.
 */
export function attachMotivationVoicePathProvenanceV0_1(
  discovery: MotivationEngineDiscoveryV0_1,
): MotivationEngineDiscoveryWithVoicePathProvenanceV0_1 {
  const language = discovery.inputLanguage.normalize("NFC").trim().toLocaleLowerCase("en-US");
  const profile = discovery.inputProfile.normalize("NFC").trim().toLocaleLowerCase("en-US");
  if (!["sq", "albanian"].includes(language) && !["sq", "albanian"].includes(profile)) {
    return discovery;
  }

  const writtenAnalysis = analyzeStructuralInputV0_2(discovery.inputWord);
  const writtenVoicePath = writtenAnalysis.inputVoiceEvents.map((event) => event.voice);
  const selectedVoicePath = discovery.derivedStructure.voicePath;
  const legacySource = discovery.derivedStructure.voicePathSource;
  const selectionKind = legacySource === "albanian_profile"
    ? "profile_solver_selected" as const
    : legacySource === "production_spoken"
      ? "production_spoken" as const
      : "unknown" as const;
  const relationshipToWritten = legacySource !== "albanian_profile"
    ? "not_comparable" as const
    : writtenAnalysis.inputVoiceSequenceStatus !== "complete"
      ? "written_sequence_unavailable" as const
      : JSON.stringify(selectedVoicePath) === JSON.stringify(writtenVoicePath)
        ? "same_sequence" as const
        : "differs_from_written_sequence" as const;

  return {
    ...discovery,
    derivedStructure: {
      ...discovery.derivedStructure,
      voicePathProvenance: {
        writtenInput: {
          inputForm: writtenAnalysis.inputForm,
          analysisStatus: writtenAnalysis.analysisStatus,
          inputVoiceSequenceStatus: writtenAnalysis.inputVoiceSequenceStatus,
          inputVoiceEventCount: writtenAnalysis.inputVoiceEventCount,
          voicePath: writtenVoicePath,
          events: writtenAnalysis.inputVoiceEvents,
          representationAuthority: "orthographic",
          pronunciationAuthority: "not_established",
        },
        selectedPath: {
          voicePath: [...selectedVoicePath],
          selectionKind,
          legacySource,
          relationshipToWritten,
        },
      },
    },
  };
}

export const ALBANIAN_FIVE_WINDOWS_FORMS_V0_1 = Object.freeze([
  "dritare",
  "fënjeshtër",
  "finestër",
  "penxhere",
  "derkë",
] as const);

export type AlbanianFiveWindowsClassificationV0_1 =
  | "ALBANIAN_INTERNAL_FORMATION"
  | "SOURCE_ATTRIBUTED_BORROWING"
  | "UNKNOWN_OR_NULL";

export type AlbanianFiveWindowsRecordV0_1 = Readonly<{
  sourceRecordId: string;
  entryLocator: string;
  physicalRecordOrdinal: number;
  form: string;
  partOfSpeech: string | null;
  meaningGlosses: readonly string[];
  ipaObservations: readonly Readonly<{
    soundIndex: number;
    ipa: string | null;
    tags: readonly string[];
  }>[];
  /** Additive source-IPA projection; each observation remains keyed by source record and sound index. */
  sourceIpaSevenVoiceAnalyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[];
  etymologyText: string | null;
  etymologyLinks: readonly AlbanianKaikkiExactLexicalSourceEtymologyLinkV0_1[];
  etymologyTemplates: readonly AlbanianKaikkiExactLexicalSourceEtymologyTemplateV0_1[];
  classification: AlbanianFiveWindowsClassificationV0_1;
  borrowedFromLanguage: string | null;
  ultimateSourceLanguage: string | null;
  /** The current exact-source provider does not carry record usage/register tags. */
  usageNotes: readonly string[];
}>;

export type AlbanianFiveWindowsMemberV0_1 = Readonly<{
  form: string;
  status: "MATCHES_FOUND" | "SOURCE_NOT_FOUND" | "UNAVAILABLE";
  records: readonly AlbanianFiveWindowsRecordV0_1[];
  reasonCodes: readonly string[];
}>;

export type AlbanianFiveWindowsComparisonV0_1 = Readonly<{
  comparisonId: "FIVE_WINDOWS";
  queryForm: string;
  members: readonly AlbanianFiveWindowsMemberV0_1[];
  summary: string;
  alternatives: readonly string[];
  claimBoundary: string;
}>;

export type AlbanianLexicalReadingV0_1 = Readonly<{
  status: "SUPPORTED" | "NULL";
  wholeWordContext?: AlbanianWholeWordContextV0_1;
  primarySourceFact: Readonly<{
    sourceRecordId: string;
    entryLocator: string;
    form: string;
    partOfSpeech: string | null;
    meaningGlosses: readonly string[];
    /** Source-authored prose; displayed as attribution, never as machine relation proof. */
    etymologyText: string | null;
  }> | null;
  sourcePronunciation: Readonly<{
    sourceRecordId: string;
    soundIndex: number;
    rawIpa: string | null;
    status: "SUPPORTED" | "NULL";
    voicePath: readonly string[];
    reasonCodes: readonly string[];
  }> | null;
  relatedForms: readonly Readonly<{
    form: string;
    entryLocator: string;
    relation: "SOURCE_RELATED_FORM" | "SOURCE_DERIVED_FORM";
    sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1;
    resolution: "RESOLVED" | "UNRESOLVED";
    sourceRecordId: string | null;
    partOfSpeech: string | null;
    meaningGlosses: readonly string[];
    /** Source-authored prose; displayed as attribution, never as machine relation proof. */
    etymologyText: string | null;
  }>[];
  /** Additive per-related-form evidence; the singular bridge below remains the selected primary bridge. */
  relatedCandidateEvaluations: readonly AlbanianRelatedCandidateEvaluationV0_1[];
  /** Source-order synthesis of already-supported derived-form AGENT bridges only. */
  functionalFamilyReading: AlbanianFunctionalFamilyReadingV0_1 | null;
  /** Bounded source/ontology research candidates; never authorizes a functional operation. */
  occupationalRoleResearchCandidates?: AlbanianOccupationalRoleCandidateBatchViewV0_1;
  /** Sense-owned Kaikki synonym → pinned AlbaNet evidence; functionalOperation remains Null. */
  senseAlignedLexicalRole?: AlbanianSenseAlignedLexicalRoleEvidenceV0_1;
  /** Additive bounded comparison for the five configured source-backed window forms. */
  fiveWindowsComparison?: AlbanianFiveWindowsComparisonV0_1 | null;
  sourceLinkedComponentReading?: AlbanianSourceLinkedComponentReadingV0_1 | null;
  generalizedFunctionalDiscovery?: GeneralizedFunctionalDiscoveryV0_1;
  independentFunctionalComposition?: IndependentFunctionalCompositionV0_1;
  independentFunctionalCompositionInput?: IndependentCompositionInputV0_1;
  nativeDomainToAgent?: NativeDomainToAgentReadingV0_1;
  nativeDomainToAgentSourceDerivedInput?: NativeDomainToAgentSourceDerivedInputV0_1;
  nativeCognitiveStateToContent?: NativeCognitiveStateToContentReadingV0_1;
  nativeCognitiveStateToContentSourceInput?: NativeCognitiveStateToContentSourceInputV0_1;
  nativeSeparativeEventToState?: NativeSeparativeEventToStateReadingV0_1;
  nativeSeparativeEventToStateInput?: NativeSeparativeEventToStateInputV0_1;
  recursiveFunctionalEmbryoDiscovery?: Readonly<{
    input: RecursiveFunctionalEmbryoDiscoveryInputV0_1;
    result: RecursiveFunctionalEmbryoDiscoveryV0_1;
    voiceEvidence?: RecursiveVoiceEvidenceV0_1;
    predicateFrames?: readonly GeneralizedSourceSenseV0_1[];
    partialComponentRecords?: readonly IndependentCompositionRecordV0_1[];
    linkedActivityEvidence?: LinkedActivityEvidenceV0_1;
    relationalPointerEvidence?: RelationalPointerEvidenceV0_1;
  }>;
  sourceLinkedComparison?: AlbanianSourceLinkedComparisonV0_1 | null;
  /** Additive product bridge; this never upgrades source evidence into morphology or proof. */
  functionalMeaningBridge: AlbanianFunctionalMeaningBridgeV0_1;
  composition: AlbanianLexicalCompositionV0_1;
  interpretation: Readonly<{
    status: "EXPLORATORY_ZHEJI_READING" | "UNKNOWN_OR_NULL";
    statement: string | null;
    alternatives: readonly string[];
    basis: readonly string[];
    claimBoundary: string;
  }>;
}>;

export type AlbanianSenseAlignedLexicalRoleEvidenceV0_1 = Readonly<{
  schemaVersion: typeof ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_SCHEMA_V0_1;
  status: "SUPPORTED" | "NULL";
  targetSourceRecordId: string | null;
  candidates: readonly Readonly<{
    sourceFact: Readonly<{
      sourceRecordId: string;
      entryLocator: string;
      sourceFamilyId: typeof ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1;
      sourceUrl: typeof ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1;
      sourceSha256: typeof ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1;
      sourceBytes: typeof ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1;
      form: string;
      sourceSenseOrdinal: number;
      sourceSenseId: string | null;
      glosses: readonly string[];
      synonymOrdinal: number | null;
      synonym: string | null;
    }>;
    crossSourceFact: Readonly<{
      sourceRecordId: string;
      sourceFamilyId: typeof ALBANET_SOURCE_FAMILY_ID_V0_1;
      sourceTitle: typeof ALBANET_SOURCE_TITLE_V0_1;
      sourceRevision: typeof ALBANET_SOURCE_REVISION_V0_1;
      sourceUrl: typeof ALBANET_SOURCE_REPOSITORY_V0_1;
      sourceSha256: typeof ALBANET_SOURCE_FILE_SHA256_V0_1;
      entryLocator: string;
      lemma: string;
      synsetId: string;
      definitions: readonly string[];
    }> | null;
    inference: Readonly<{
      status: "SUPPORTED" | "UNKNOWN_OR_NULL";
      roleLabel: "HUMAN_ROLE" | null;
      predicateId: typeof ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_PREDICATE_ID_V0_1 | null;
      statement: string | null;
    }>;
    functionalOperation: null;
    reasonCodes: readonly string[];
  }>[];
  reasonCodes: readonly string[];
  alternatives: readonly string[];
  lineageIndependence: typeof ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_LINEAGE_STATUS_V0_1;
  functionalOperation: null;
  noSingleWinner: true;
  userDecisionPosture: "user_decides";
  claimBoundary: string;
}>;

export type AlbanianFunctionalMeaningBridgeTruthLayerV0_1 =
  | "SOURCE_FACT"
  | "DERIVED_STRUCTURE"
  | "EXPLORATORY_FUNCTIONAL_HYPOTHESIS"
  | "UNKNOWN_OR_NULL";

export type AlbanianFunctionalMeaningBridgeV0_1 = Readonly<{
  status: "SUPPORTED" | "NULL";
  truthLayers: readonly AlbanianFunctionalMeaningBridgeTruthLayerV0_1[];
  relatedForm: string | null;
  sourceFacts: Readonly<{
    primary: Readonly<{
      sourceRecordId: string;
      entryLocator: string;
      form: string;
      meaningGlosses: readonly string[];
      sourceSenses: readonly Readonly<{
        senseId: string | null;
        glosses: readonly string[];
        categories: readonly AlbanianKaikkiExactLexicalSourceCategoryV0_1[];
      }>[];
    }>;
    related: Readonly<{
      sourceRecordId: string;
      entryLocator: string;
      form: string;
      meaningGlosses: readonly string[];
      sourceAuthoredExplanation: string | null;
      sourceSenses: readonly Readonly<{
        senseId: string | null;
        glosses: readonly string[];
        categories: readonly AlbanianKaikkiExactLexicalSourceCategoryV0_1[];
      }>[];
    }> | null;
    structuredReference: Readonly<{
      referencedForm: string | null;
      reference: string | null;
    }>;
  }> | null;
  derivedStructure: Readonly<{
    primary: Readonly<{
      rawIpa: string | null;
      voicePaths: readonly string[];
      consonantalContexts: readonly string[];
    }>;
    related: Readonly<{
      rawIpa: string | null;
      voicePaths: readonly string[];
      consonantalContexts: readonly string[];
    }>;
    voicePathRelationship: AlbanianSourceLinkedComparisonV0_1["summary"]["voicePathRelationship"];
    consonantalContextRelationship: AlbanianSourceLinkedComparisonV0_1["summary"]["consonantalContextRelationship"];
  }> | null;
  functionalHypothesis: Readonly<{
    status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" | "UNKNOWN_OR_NULL";
    functionalOperation: "AGENT" | "ENABLE_PASSAGE" | null;
    statement: string | null;
    alternatives: readonly string[];
    basis: readonly string[];
    claimBoundary: string;
  }>;
  reasonCodes: readonly string[];
  claimBoundary: string;
}>;

export type AlbanianSourceLinkedPronunciationV0_1 = Readonly<{
  soundIndex: number;
  rawIpa: string | null;
  tags: readonly string[];
  status: "SUPPORTED" | "NULL";
  voicePath: readonly string[];
  reasonCodes: readonly string[];
  consonantalContext: Readonly<{
    status: "SUPPORTED" | "NULL";
    authorityBoundary: string;
    prefixConsonants: readonly AlbanianSourceLinkedConsonantSegmentV0_1[] | null;
    interNucleusConsonants: readonly (readonly AlbanianSourceLinkedConsonantSegmentV0_1[])[] | null;
    suffixConsonants: readonly AlbanianSourceLinkedConsonantSegmentV0_1[] | null;
    structuralSignature: string | null;
    reasonCodes: readonly string[];
  }>;
}>;

export type AlbanianSourceLinkedConsonantSegmentV0_1 = Readonly<{
  raw: string;
  baseSymbol: string;
  optional: boolean;
}>;

export type AlbanianSourceLinkedRecordV0_1 = Readonly<{
  sourceRecordId: string;
  entryLocator: string;
  physicalRecordOrdinal: number;
  form: string;
  partOfSpeech: string | null;
  meaningGlosses: readonly string[];
  sourceSenses?: readonly Readonly<{
    sourceSenseOrdinal: number;
    senseId: string | null;
    glosses: readonly string[];
    synonyms?: readonly string[];
    categories: readonly AlbanianKaikkiExactLexicalSourceCategoryV0_1[];
  }>[];
  etymologyText: string | null;
  etymologyLinks: readonly AlbanianKaikkiExactLexicalSourceEtymologyLinkV0_1[];
  etymologyTemplates: readonly AlbanianKaikkiExactLexicalSourceEtymologyTemplateV0_1[];
  pronunciationVariants: readonly AlbanianSourceLinkedPronunciationV0_1[];
}>;

type AlbanianSourceEvidenceRelationV0_1 =
  | "SOURCE_RELATED_FORM"
  | "SOURCE_DERIVED_FORM"
  /** The queried target cites a base in its own etymology; no base-side form link is implied. */
  | "TARGET_AUTHORED_ETYMOLOGY_REFERENCE";

export type AlbanianSourceLinkedComparisonV0_1 = Readonly<{
  status: "SUPPORTED" | "NULL";
  reasonCodes: readonly string[];
  relation: Readonly<{
    relation: AlbanianSourceEvidenceRelationV0_1;
    primarySourceRecordId: string;
    primaryEntryLocator: string;
    relatedForm: string;
    relatedSourceRecordId: string | null;
    relatedEntryLocator: string;
    direction: "RELATED_FORM_TO_PRIMARY_ETYMLOGY_REFERENCE";
    referencedForm: string | null;
    reference: string | null;
    /** Null for target-authored etymology references, not source form-link assertions. */
    sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1 | null;
  }>;
  primary: AlbanianSourceLinkedRecordV0_1;
  related: AlbanianSourceLinkedRecordV0_1 | null;
  summary: Readonly<{
    voicePathRelationship:
      | "EXACT_SUPPORTED_PATH_SET_MATCH"
      | "SHARED_INITIAL_VOICE_DIFFERENT_LATER_PATH"
      | "DIFFERENT_SUPPORTED_VOICE_PATHS"
      | "UNKNOWN";
    consonantalContextRelationship:
      | "EXACT_SUPPORTED_CONTEXT_SET_MATCH"
      | "DIFFERENT_SUPPORTED_CONTEXTS"
      | "UNKNOWN";
    text: string;
  }>;
  claimBoundary: string;
}>;

export type AlbanianRelatedCandidateEvaluationV0_1 = Readonly<{
  relatedForm: string;
  sourceRelation: AlbanianSourceEvidenceRelationV0_1;
  /** Null for target-authored etymology references, not source form-link assertions. */
  sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1 | null;
  resolution: "RESOLVED" | "UNRESOLVED";
  sourceLinkedComparison: AlbanianSourceLinkedComparisonV0_1;
  functionalMeaningBridge: AlbanianFunctionalMeaningBridgeV0_1;
}>;

export type AlbanianFunctionalFamilyReadingV0_1 = Readonly<{
  status: "EXPLORATORY_FUNCTIONAL_FAMILY";
  functionalOperation: "AGENT";
  primary: Readonly<{
    form: string;
    sourceRecordId: string;
    entryLocator: string;
    senseId: string;
    meaningGlosses: readonly string[];
  }>;
  members: readonly Readonly<{
    form: string;
    sourceRecordId: string;
    entryLocator: string;
    senseId: string;
    meaningGlosses: readonly string[];
    sourceRelation: "SOURCE_DERIVED_FORM";
    sourceComparisonStatus: "SUPPORTED";
    functionalBridgeStatus: "SUPPORTED";
    evidenceBasis: readonly string[];
  }>[];
  statement: string;
  alternatives: readonly string[];
  claimBoundary: string;
  noSingleWinner: true;
  userDecisionPosture: "user_decides";
}>;

type AlbanianSourceLinkedComponentRelationV0_1 =
  | "SOURCE_EXPLICIT_TWO_COMPONENT_COMPOUND"
  | "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND"
  | "SOURCE_AUTHORED_AF_TEMPLATE"
  | "SOURCE_AUTHORED_SUFFIX_TEMPLATE"
  | "SOURCE_COMPOUND_ARITY_UNSUPPORTED";

type AlbanianSourceLinkedComponentResolutionV0_1 = Readonly<{
  sourceForm: string;
  reference: string | null;
  status: "RESOLVED" | "AMBIGUOUS" | "UNRESOLVED";
  sourceRecordIds: readonly string[];
  reasonCodes: readonly string[];
}>;

type AlbanianSourceLinkedFunctionalHypothesisV0_1 = Readonly<{
  status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" | "UNKNOWN_OR_NULL";
  functionalOperation: null;
  statement: string | null;
  basis: readonly string[];
  alternatives: readonly string[];
  evidenceRefs: readonly Readonly<{
    sourceRecordId: string;
    entryLocator: string;
    senseIds: readonly string[];
  }>[];
  reasonCodes: readonly string[];
  claimBoundary: string;
  noSingleWinner: true;
  userDecisionPosture: "user_decides";
}>;

export type AlbanianSourceLinkedComponentReadingV0_1 = Readonly<{
  status: "SUPPORTED" | "NULL";
  reasonCodes: readonly string[];
  relation: Readonly<{
    relation: AlbanianSourceLinkedComponentRelationV0_1;
    primarySourceRecordId: string;
    primaryEntryLocator: string;
    sourceAuthoredExplanation: string | null;
    references: readonly Readonly<{
      sourceForm: string;
      reference: string | null;
    }>[];
  }>;
  primary: AlbanianSourceLinkedRecordV0_1;
  components: readonly AlbanianSourceLinkedRecordV0_1[];
  componentResolutions: readonly AlbanianSourceLinkedComponentResolutionV0_1[];
  exploratoryRelationship: Readonly<{
    status: "EXPLORATORY_SOURCE_COMPONENT_RELATION" | "UNKNOWN_OR_NULL";
    statement: string | null;
    alternatives: readonly string[];
    claimBoundary: string;
  }>;
  functionalHypothesis: AlbanianSourceLinkedFunctionalHypothesisV0_1;
  claimBoundary: string;
}>;

export type AlbanianLexicalCompositionStructureV0_1 = Readonly<{
  sourceRecordId: string;
  entryLocator: string;
  form: string;
  soundIndex: number;
  rawIpa: string;
  voicePath: readonly string[];
  prefixConsonants: readonly string[];
  interNucleusConsonants: readonly (readonly string[])[];
  suffixConsonants: readonly string[];
  structuralSignature: string;
  authorityBoundary: string;
}>;

export type AlbanianLexicalCompositionV0_1 = Readonly<{
  status: "SUPPORTED" | "NULL";
  relatedForm: string | null;
  sourceRelation: Readonly<{
    status: "SOURCE_EXPLICIT_RELATION" | "SOURCE_RELATION_NOT_VERIFIED";
    sourceRecordId: string | null;
    entryLocator: string | null;
    evidenceText: string | null;
  }>;
  primaryStructure: AlbanianLexicalCompositionStructureV0_1 | null;
  relatedStructure: AlbanianLexicalCompositionStructureV0_1 | null;
  interpretation: Readonly<{
    status: "EXPLORATORY_ZHEJI_READING" | "UNKNOWN_OR_NULL";
    statement: string | null;
    alternatives: readonly string[];
    basis: readonly string[];
    claimBoundary: string;
  }>;
}>;

export type MotivationEngineDiscoveryWithAlbanianLexicalFactsV0_1 = Readonly<
  MotivationEngineDiscoveryWithVoicePathProvenanceV0_1 & {
    /** Additive exact-input source facts; never structural candidates or Voice authority. */
    exactLexicalSourceStatus: AlbanianKaikkiExactLexicalSourceStatusV0_1;
    exactLexicalSourceFacts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
    /** Separate current-source IPA interpretation; never the canonical/profile-derived path. */
    sourceIpaSevenVoiceAnalyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[];
    /** Additive Albanian product reading; source facts and exploratory symbolism stay separated. */
    albanianLexicalReading: AlbanianLexicalReadingV0_1;
  }
>;

export type MotivationEngineDiscoveryServerOnlyResultV0_1 = Readonly<{
  discovery: MotivationEngineDiscoveryWithAlbanianLexicalFactsV0_1;
  englishProvider: EnglishKaikkiProviderOperationalStatusV0_1;
  targetLexicalSenseLookupV0_1: Readonly<{
    status:
      | "MATCHES_FOUND"
      | "LEXICAL_SENSE_SOURCE_NOT_FOUND"
      | "LEXICAL_SENSE_GLOSS_NOT_FOUND"
      | "UNAVAILABLE"
      | "NOT_QUERIED";
    reasonCode: string | null;
    sourceRecords?: readonly EnglishKaikkiSourceRecordV0_1[];
  }>;
}>;

let productionProviderPromise:
  Promise<EnglishKaikkiServerOnlyExactIndexProviderV0_1> | undefined;
let productionAlbanianLexicalSourceProviderPromise:
  Promise<AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1> | undefined;

function getProductionProviderV0_1(): Promise<EnglishKaikkiServerOnlyExactIndexProviderV0_1> {
  productionProviderPromise ??=
    createEnglishKaikkiServerOnlyExactIndexProviderV0_1();
  return productionProviderPromise;
}

async function lookupExactEnglishTargetSenseV0_1(
  input: Readonly<{ word: string; inputLanguage: string }>,
  provider: EnglishKaikkiServerOnlyExactIndexProviderV0_1,
): Promise<MotivationEngineDiscoveryServerOnlyResultV0_1["targetLexicalSenseLookupV0_1"]> {
  const language = input.inputLanguage.normalize("NFC").trim().toLocaleLowerCase("en-US");
  if (language !== "en" && language !== "english") {
    return Object.freeze({ status: "NOT_QUERIED", reasonCode: "TARGET_LANGUAGE_NOT_ENGLISH" });
  }
  try {
    const result = await provider.queryWithMetrics(input.word);
    const status = result.result.status;
    if (status === "MATCHES_FOUND" || status === "LEXICAL_SENSE_GLOSS_NOT_FOUND") {
      if (result.sourceRecords === undefined) {
        return Object.freeze({ status: "UNAVAILABLE", reasonCode: "SOURCE_RECORDS_NOT_EXPOSED" });
      }
      return Object.freeze({ status, reasonCode: null, sourceRecords: result.sourceRecords });
    }
    if (status === "LEXICAL_SENSE_SOURCE_NOT_FOUND") {
      return Object.freeze({ status, reasonCode: null, sourceRecords: Object.freeze([]) });
    }
    return Object.freeze({
      status: "UNAVAILABLE",
      reasonCode: "reasonCode" in result.result ? result.result.reasonCode : status,
    });
  } catch {
    return Object.freeze({ status: "UNAVAILABLE", reasonCode: "TARGET_SENSE_LOOKUP_FAILURE" });
  }
}

/** Exact target-sense retrieval for the API path that intentionally keeps the
 * established synchronous Discovery candidate set. This performs one local,
 * source-index lookup and does not expand candidate discovery forms. */
export async function lookupEnglishTargetSenseServerOnlyV0_1(
  input: Readonly<{ word: string; inputLanguage: string }>,
  providerOverride?: EnglishKaikkiServerOnlyExactIndexProviderV0_1,
): Promise<MotivationEngineDiscoveryServerOnlyResultV0_1["targetLexicalSenseLookupV0_1"]> {
  try {
    const provider = providerOverride ?? await getProductionProviderV0_1();
    return await lookupExactEnglishTargetSenseV0_1(input, provider);
  } catch {
    return Object.freeze({ status: "UNAVAILABLE", reasonCode: "TARGET_SENSE_LOOKUP_FAILURE" });
  }
}

function getProductionAlbanianLexicalSourceProviderV0_1(): Promise<AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1> {
  productionAlbanianLexicalSourceProviderPromise ??=
    createAlbanianKaikkiServerOnlyProductionProviderV0_1();
  return productionAlbanianLexicalSourceProviderPromise;
}

function isAlbanianInputV0_1(input: {
  inputLanguage: string;
  inputProfile: string;
}): boolean {
  const language = input.inputLanguage.normalize("NFC").trim().toLocaleLowerCase("en-US");
  const profile = input.inputProfile.normalize("NFC").trim().toLocaleLowerCase("en-US");
  return language === "sq" || language === "albanian" || profile === "sq" || profile === "albanian";
}

function createResolvedEnglishAdapterV0_1(
  recordsByQuery: ReadonlyMap<string, readonly GenericFunctionalWitnessSourceRecordV1[]>,
): GenericFunctionalWitnessSourceAdapterV1 {
  return Object.freeze({
    adapterId: ENGLISH_KAIKKI_SERVER_ONLY_EXACT_INDEX_PROVIDER_ID_V0_1,
    candidateVoicePathPolicy: "NULL_UNAUTHORIZED" as const,
    query(input: GenericFunctionalWitnessQueryV1): GenericFunctionalWitnessSourceAdapterResultV1 {
      const records = recordsByQuery.get(
        normalizeEnglishLexicalJoinKeyV0_1(input.embryo),
      ) ?? [];

      return {
        ok: true,
        // Generic Discovery requires the record query form to agree with its
        // already-selected embryo. The provider's frozen lowercase join key
        // remains the lookup identity; this projection binds it to the
        // existing generic query contract without adding a new match rule.
        records: records.map((record) => ({
          ...record,
          queryForm: input.embryo,
        })),
      };
    },
  });
}

function providerFailureReasonV0_1(
  result: EnglishKaikkiServerOnlyExactIndexProviderResultV0_1,
): string | null {
  return "reasonCode" in result ? result.reasonCode : null;
}

function attachSourceFamilyProjectionV0_1(
  discovery: MotivationEngineDiscoveryV0_1,
  sourceFamilyBySourceId: ReadonlyMap<string, string>,
  sourceDetailsBySourceId: ReadonlyMap<string, GenericFunctionalWitnessSourceDetailsV1> = new Map(),
): MotivationEngineDiscoveryV0_1 {
  const candidates = discovery.candidates.map((candidate) => {
    const sourceFamilyId = sourceFamilyBySourceId.get(candidate.sourceFact.sourceId);
    const sourceDetails = sourceDetailsBySourceId.get(candidate.sourceFact.sourceId);
    return {
      ...candidate,
      // This API projection does not carry candidate-side pronunciation
      // authority. Keep source-form vowel extraction inside the discovery
      // engine, but do not publish that orthographic path as Voice output.
      candidateVoicePath: [],
      structuralComparison: {
        ...candidate.structuralComparison,
        candidateVoicePath: [],
      },
      sourceFact: {
        ...candidate.sourceFact,
        ...(sourceFamilyId ? { sourceFamilyId } : {}),
        ...(sourceDetails
          ? {
              sourceDetails: {
                ...sourceDetails,
                definitions: [...sourceDetails.definitions],
                examples: [...sourceDetails.examples],
                relationTypes: [...sourceDetails.relationTypes],
              },
            }
          : {}),
      },
    };
  });

  return {
    ...discovery,
    candidates,
  } as MotivationEngineDiscoveryV0_1;
}

function addStaticSourceFamiliesV0_1(
  sourceFamilyBySourceId: Map<string, string>,
): void {
  for (const record of getAlbanianLexicalSubstrateRecordsV0_1()) {
    const sourceFamilyId = record.sourceProvenance?.sourceTraditionId;
    if (sourceFamilyId) sourceFamilyBySourceId.set(record.sourceId, sourceFamilyId);
  }
  for (const record of getMultilingualDiscoverySubstrateS1LatinSubstrateRecordsV0_2()) {
    sourceFamilyBySourceId.set(record.sourceRecordId, record.sourceTraditionId);
  }
}

function sourceFamilyRecordingAdapterV0_1(
  adapter: GenericFunctionalWitnessSourceAdapterV1,
  sourceFamilyBySourceId: Map<string, string>,
  sourceDetailsBySourceId: Map<string, GenericFunctionalWitnessSourceDetailsV1>,
): GenericFunctionalWitnessSourceAdapterV1 {
  return Object.freeze({
    ...adapter,
    query(input: GenericFunctionalWitnessQueryV1): GenericFunctionalWitnessSourceAdapterResultV1 {
      const result = adapter.query(input);
      if (result.ok) {
        for (const record of result.records) {
          const sourceFamilyId = record.sourceProvenance?.sourceTraditionId;
          if (sourceFamilyId) sourceFamilyBySourceId.set(record.sourceId, sourceFamilyId);
          if (record.sourceDetails) sourceDetailsBySourceId.set(record.sourceId, record.sourceDetails);
        }
      }
      return result;
    },
  });
}

export function projectMotivationEngineDiscoverySourceFamiliesV0_1(
  discovery: MotivationEngineDiscoveryV0_1,
): MotivationEngineDiscoveryV0_1 {
  const sourceFamilyBySourceId = new Map<string, string>();
  addStaticSourceFamiliesV0_1(sourceFamilyBySourceId);
  return attachSourceFamilyProjectionV0_1(discovery, sourceFamilyBySourceId);
}

function getMotivationEngineDiscoveryQueryFormsV0_1(input: {
  word: string;
  inputLanguage: string;
  inputProfile: string;
  analysis: AnalyzeWordResultV1;
  heart: HeartInstrumentV1;
}): readonly string[] {
  const queryForms = new Set<string>();
  const captureAdapter: GenericFunctionalWitnessSourceAdapterV1 = {
    adapterId: "open-instrument.discovery-query-form-capture.v0.1",
    candidateVoicePathPolicy: "NULL_UNAUTHORIZED",
    query(queryInput: GenericFunctionalWitnessQueryV1): GenericFunctionalWitnessSourceAdapterResultV1 {
      queryForms.add(queryInput.embryo);
      return { ok: true, records: [] };
    },
  };

  buildMotivationEngineDiscoveryV0_1({
    ...input,
    sourceAdapters: [captureAdapter],
  });

  return Object.freeze([...queryForms]);
}

async function resolveEnglishRecordsV0_1(
  provider: EnglishKaikkiServerOnlyExactIndexProviderV0_1,
  queryForms: readonly string[],
): Promise<Readonly<{
  recordsByQuery: ReadonlyMap<string, readonly GenericFunctionalWitnessSourceRecordV1[]>;
  operationalStatus: EnglishKaikkiProviderOperationalStatusV0_1;
}>> {
  const recordsByQuery = new Map<string, readonly GenericFunctionalWitnessSourceRecordV1[]>();
  const failureReasonCodes = new Set<string>();
  let lexicalMisses = 0;
  let matchQueries = 0;

  const results = await Promise.all(queryForms.map(async (queryForm) => {
    try {
      return Object.freeze({
        queryForm,
        result: await provider.query(queryForm),
      });
    } catch {
      return Object.freeze({
        queryForm,
        result: null,
      });
    }
  }));

  for (const { queryForm, result } of results) {
    if (result === null) {
      failureReasonCodes.add("PROVIDER_QUERY_FAILURE");
      continue;
    }

    if (result.status === "MATCHES_FOUND") {
      matchQueries += 1;
      recordsByQuery.set(result.queryForm, Object.freeze([...result.records]));
      continue;
    }

    if (
      result.status === "LEXICAL_SENSE_SOURCE_NOT_FOUND" ||
      result.status === "LEXICAL_SENSE_GLOSS_NOT_FOUND"
    ) {
      lexicalMisses += 1;
      recordsByQuery.set(result.queryForm, Object.freeze([]));
      continue;
    }

    failureReasonCodes.add(providerFailureReasonV0_1(result) ?? "PROVIDER_QUERY_FAILURE");
    // Keep the exact attempted key represented as an empty source result so
    // a later generic query cannot accidentally reuse another key's records.
    recordsByQuery.set(normalizeEnglishLexicalJoinKeyV0_1(queryForm), Object.freeze([]));
  }

  const failureReasons = Object.freeze([...failureReasonCodes].sort());
  if (failureReasons.length > 0) {
    // A partial provider result is not a complete source witness. Keep the
    // existing Discovery adapters visible, but discard all English records
    // for this request rather than presenting an incomplete source slice.
    recordsByQuery.clear();
  }
  const status = queryForms.length === 0
    ? "NOT_QUERIED" as const
    : failureReasons.length > 0
      ? "UNAVAILABLE" as const
      : "AVAILABLE" as const;

  return Object.freeze({
    recordsByQuery,
    operationalStatus: Object.freeze({
      status,
      queryFormsAttempted: queryForms.length,
      lexicalMisses,
      matchQueries,
      failureReasonCodes: failureReasons,
    }),
  });
}

function normalizedAlbanianFormV0_1(value: string): string {
  return value.normalize("NFC").trim().toLocaleLowerCase("sq-AL");
}

function hasValidUniqueAlbanianSourceRecordIdV0_1(
  fact: AlbanianKaikkiExactLexicalSourceFactV0_1,
  facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[],
): boolean {
  const prefix = `kaikki-albanian-jsonl:word=${encodeURIComponent(fact.form)}:ordinal=`;
  const ordinal = fact.sourceRecordId.startsWith(prefix)
    ? fact.sourceRecordId.slice(prefix.length)
    : "";
  return Boolean(ordinal) && /^\d+$/u.test(ordinal) &&
    facts.filter((candidate) => candidate.sourceRecordId === fact.sourceRecordId).length === 1;
}

function resolveAlbanianSourceRecordSelectionV0_1(input: Readonly<{
  word: string;
  sourceRecordId: string;
  facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
}>): Readonly<{
  fact: AlbanianKaikkiExactLexicalSourceFactV0_1 | null;
  reasonCode: string | null;
}> {
  const match = /^kaikki-albanian-jsonl:word=([^:]+):ordinal=(?:0|[1-9]\d*)$/u.exec(input.sourceRecordId);
  if (!match) {
    return Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_ID_INVALID" });
  }

  let idLemma: string;
  try {
    idLemma = decodeURIComponent(match[1]!);
  } catch {
    return Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_ID_INVALID" });
  }
  if (normalizedAlbanianFormV0_1(idLemma) !== normalizedAlbanianFormV0_1(input.word)) {
    return Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_WORD_MISMATCH" });
  }

  const matches = input.facts.filter((fact) => fact.sourceRecordId === input.sourceRecordId);
  if (matches.length === 0) {
    return Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_ID_UNRESOLVED" });
  }
  if (matches.length !== 1) {
    return Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_ID_DUPLICATE" });
  }

  const fact = matches[0]!;
  if (fact.language !== "Albanian" || fact.languageCode !== "sq" || fact.partOfSpeech === "name") {
    return Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_LANGUAGE_OR_TYPE_MISMATCH" });
  }
  if (normalizedAlbanianFormV0_1(fact.form) !== normalizedAlbanianFormV0_1(input.word)) {
    return Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_WORD_MISMATCH" });
  }
  if (
    fact.sourceSnapshot.sourceFamilyId !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1 ||
    fact.sourceSnapshot.sourceUrl !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1 ||
    fact.sourceSnapshot.sha256 !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1 ||
    fact.sourceSnapshot.bytes !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1
  ) {
    return Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_PROVENANCE_UNVERIFIED" });
  }
  if (!hasValidUniqueAlbanianSourceRecordIdV0_1(fact, input.facts)) {
    return Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_ID_INVALID" });
  }
  return Object.freeze({ fact, reasonCode: null });
}

function distinctGlossesV0_1(
  facts: readonly Readonly<{
    senses: readonly Readonly<{ glosses: readonly string[] }>[];
  }>[],
): readonly string[] {
  return Object.freeze([...new Set(
    facts.flatMap((fact) => fact.senses.flatMap((sense) => sense.glosses)),
  )]);
}

function sourceRecordPronunciationV0_1(
  fact: AlbanianKaikkiExactLexicalSourceFactV0_1,
  analyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[],
): AlbanianSourceLinkedRecordV0_1["pronunciationVariants"] {
  return Object.freeze(fact.ipaObservations.map((observation) => {
    const analysis = analyses.find((candidate) =>
      candidate.sourceRecordId === fact.sourceRecordId && candidate.soundIndex === observation.soundIndex,
    ) ?? null;
    const context = analysis
      ? projectAlbanianSourceOrderContextSignatureV0_1({ fact, analysis })
      : null;
    const consonantalContext = context
      ? Object.freeze({
          status: context.status,
          authorityBoundary: context.authorityBoundary,
          prefixConsonants: context.prefixConsonants
            ? Object.freeze(context.prefixConsonants.map((segment) => Object.freeze({
                raw: segment.raw,
                baseSymbol: segment.baseSymbol,
                optional: segment.optional,
              })))
            : null,
          interNucleusConsonants: context.interNucleusRegions
            ? Object.freeze(context.interNucleusRegions.map((region) => Object.freeze(
                region.consonants.map((segment) => Object.freeze({
                  raw: segment.raw,
                  baseSymbol: segment.baseSymbol,
                  optional: segment.optional,
                })),
              )))
            : null,
          suffixConsonants: context.suffixConsonants
            ? Object.freeze(context.suffixConsonants.map((segment) => Object.freeze({
                raw: segment.raw,
                baseSymbol: segment.baseSymbol,
                optional: segment.optional,
              })))
            : null,
          structuralSignature: context.structuralSignature,
          reasonCodes: context.reasonCodes,
        })
      : Object.freeze({
          status: "NULL" as const,
          authorityBoundary: "SOURCE_ORDER_CONTEXT_ANALYSIS_NOT_AVAILABLE",
          prefixConsonants: null,
          interNucleusConsonants: null,
          suffixConsonants: null,
          structuralSignature: null,
          reasonCodes: Object.freeze(["SOURCE_ANALYSIS_NOT_AVAILABLE"]),
        });

    return Object.freeze({
      soundIndex: observation.soundIndex,
      rawIpa: observation.ipa,
      tags: Object.freeze([...observation.tags]),
      status: analysis?.status ?? "NULL",
      voicePath: analysis?.voicePath ?? Object.freeze([]),
      reasonCodes: analysis?.reasonCodes ?? Object.freeze(["SOURCE_ANALYSIS_NOT_AVAILABLE"]),
      consonantalContext,
    });
  }));
}

function sourceRecordProjectionV0_1(
  fact: AlbanianKaikkiExactLexicalSourceFactV0_1,
  analyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[],
): AlbanianSourceLinkedRecordV0_1 {
  return Object.freeze({
    sourceRecordId: fact.sourceRecordId,
    entryLocator: fact.entryLocator,
    physicalRecordOrdinal: fact.physicalRecordOrdinal,
    form: fact.form,
    partOfSpeech: fact.partOfSpeech,
    meaningGlosses: distinctGlossesV0_1([fact]),
    sourceSenses: Object.freeze(fact.senses.map((sense, sourceSenseOrdinal) => Object.freeze({
      sourceSenseOrdinal,
      senseId: sense.senseId,
      glosses: Object.freeze([...sense.glosses]),
      synonyms: Object.freeze([...(sense.synonyms ?? [])]),
      categories: Object.freeze([...(sense.categories ?? [])]),
    }))),
    etymologyText: fact.etymologyText ?? null,
    etymologyLinks: Object.freeze([...(fact.etymologyLinks ?? [])]),
    etymologyTemplates: Object.freeze([...(fact.etymologyTemplates ?? [])]),
    pronunciationVariants: sourceRecordPronunciationV0_1(fact, analyses),
  });
}

function exactAlbanianComponentReferenceV0_1(
  link: AlbanianKaikkiExactLexicalSourceEtymologyLinkV0_1,
): boolean {
  const sourceForm = normalizedAlbanianFormV0_1(link.sourceForm);
  const reference = link.reference.normalize("NFC").trim();
  const separatorIndex = reference.indexOf("#");
  if (!sourceForm || separatorIndex <= 0 || separatorIndex !== reference.lastIndexOf("#")) return false;
  return normalizedAlbanianFormV0_1(reference.slice(0, separatorIndex)) === sourceForm &&
    reference.slice(separatorIndex + 1) === "Albanian";
}

function sourceComponentReferencesV0_1(
  primary: AlbanianKaikkiExactLexicalSourceFactV0_1,
): Readonly<{
  relation: AlbanianSourceLinkedComponentRelationV0_1;
  componentForms: readonly string[];
  references: readonly Readonly<{ sourceForm: string; reference: string | null }>[];
  reasonCodes: readonly string[];
}> | null {
  const templates = primary.etymologyTemplates ?? [];
  const afTemplates = templates.filter((template) => template.name === "af");
  const suffixTemplates = templates.filter((template) => template.name === "suffix");
  const compoundTemplates = templates.filter((template) =>
    template.name === "compound" && template.args["1"] === "sq",
  );

  if (afTemplates.length === 0 && suffixTemplates.length > 0) {
    const template = suffixTemplates[0];
    if (!template || suffixTemplates.length !== 1 || templates.length !== 1) return null;
    const args = template.args;
    const argumentKeys = Object.keys(args);
    const allowedArgumentKeys = new Set(["1", "2", "3", "4", "t1", "gloss1"]);
    const hasArgument4 = Object.prototype.hasOwnProperty.call(args, "4");
    const annotationKey = Object.prototype.hasOwnProperty.call(args, "t1") ? "t1" : "gloss1";
    const hasGlossAnnotation = Object.prototype.hasOwnProperty.call(args, annotationKey);
    const baseForm = template.args["2"]?.normalize("NFC").trim() ?? "";
    const rawSuffix = template.args["3"]?.normalize("NFC").trim() ?? "";
    const suffixBody = rawSuffix.startsWith("-") ? rawSuffix.slice(1) : rawSuffix;
    const canonicalSuffix = `-${suffixBody}`;
    const normalizedBase = normalizedAlbanianFormV0_1(baseForm);
    const normalizedSuffix = normalizedAlbanianFormV0_1(suffixBody);
    const glossAnnotation = args[annotationKey]?.normalize("NFC").trim() ?? "";
    if (
      !["1", "2", "3"].every((key) => Object.prototype.hasOwnProperty.call(args, key)) ||
      argumentKeys.some((key) => !allowedArgumentKeys.has(key)) ||
      (annotationKey === "t1" && Object.prototype.hasOwnProperty.call(args, "gloss1")) ||
      (hasArgument4 && args["4"] !== "") ||
      template.args["1"] !== "sq" ||
      !baseForm ||
      !/^[a-zçë]+$/u.test(normalizedBase) ||
      !suffixBody ||
      !/^[a-zçë]+$/u.test(normalizedSuffix) ||
      (hasGlossAnnotation && (!glossAnnotation || /[\r\n()+“”"]/u.test(glossAnnotation)))
    ) return null;

    const componentForms = [baseForm, canonicalSuffix];
    const annotatedBase = hasGlossAnnotation
      ? `${baseForm} (“${glossAnnotation}”)`
      : baseForm;
    const expectedExpansion = `${annotatedBase} + ${canonicalSuffix}`;
    if (
      componentForms.some((form, index) => componentForms.findIndex((candidate) =>
        normalizedAlbanianFormV0_1(candidate) === normalizedAlbanianFormV0_1(form),
      ) !== index) ||
      componentForms.some((form) => normalizedAlbanianFormV0_1(form) === normalizedAlbanianFormV0_1(primary.form)) ||
      normalizedSourceTemplateTextV0_1(template.expansion) !==
        normalizedSourceTemplateTextV0_1(expectedExpansion)
    ) return null;

    const authoredExplanation = normalizedSourceTemplateTextV0_1(primary.etymologyText ?? "")
      .replace(/\.$/u, "");
    const expectedRelationship = normalizedSourceTemplateTextV0_1(`From ${expectedExpansion}`);
    if (
      authoredExplanation !== expectedRelationship &&
      authoredExplanation !== `${expectedRelationship} noun suffix`
    ) return null;

    const links = primary.etymologyLinks ?? [];
    if (links.length !== componentForms.length) return null;
    const references = componentForms.map((sourceForm, index) => {
      const link = links[index];
      if (
        !link ||
        normalizedAlbanianFormV0_1(link.sourceForm) !== normalizedAlbanianFormV0_1(sourceForm) ||
        link.reference !== `${sourceForm}#Albanian` ||
        !exactAlbanianComponentReferenceV0_1(link)
      ) return null;
      return Object.freeze({ sourceForm, reference: link.reference });
    });
    if (references.some((reference) => reference === null)) return null;

    return Object.freeze({
      relation: "SOURCE_AUTHORED_SUFFIX_TEMPLATE" as const,
      componentForms: Object.freeze(componentForms),
      references: Object.freeze(references as readonly Readonly<{ sourceForm: string; reference: string | null }> []),
      reasonCodes: Object.freeze([]),
    });
  }

  const selectedTemplates = afTemplates.length > 0 ? afTemplates : compoundTemplates;
  if (selectedTemplates.length === 0) return null;

  const reasons = new Set<string>();
  const isAfTemplate = afTemplates.length > 0;
  if (selectedTemplates.length !== 1 || (isAfTemplate && templates.length !== 1)) {
    reasons.add(isAfTemplate ? "SOURCE_AF_TEMPLATE_AMBIGUOUS" : "SOURCE_COMPOUND_TEMPLATE_AMBIGUOUS");
  }
  const template = selectedTemplates[0];
  const componentArgumentEntries = template
    ? Object.entries(template.args)
      .filter(([argument]) => /^\d+$/.test(argument) && Number(argument) >= 2)
      .sort(([left], [right]) => Number(left) - Number(right))
    : [];
  const componentForms = componentArgumentEntries.map(([, form]) => form.normalize("NFC").trim());
  const relation: AlbanianSourceLinkedComponentRelationV0_1 = isAfTemplate
    ? "SOURCE_AUTHORED_AF_TEMPLATE"
    : componentForms.length > 3
      ? "SOURCE_COMPOUND_ARITY_UNSUPPORTED"
      : componentForms.length === 3
        ? "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND"
        : "SOURCE_EXPLICIT_TWO_COMPONENT_COMPOUND";
  if (componentForms.length > 3) reasons.add("SOURCE_COMPOUND_ARITY_UNSUPPORTED");
  if (isAfTemplate) {
    const numericArgumentNumbers = Object.keys(template?.args ?? {})
      .filter((argument) => /^\d+$/u.test(argument))
      .map(Number)
      .sort((left, right) => left - right);
    const auxiliaryArgumentNames = Object.keys(template?.args ?? {}).filter((argument) => !/^\d+$/u.test(argument));
    if (
      template?.args["1"] !== "sq" ||
      numericArgumentNumbers.join(",") !== "1,2,3" ||
      auxiliaryArgumentNames.some((argument) => argument !== "t1" && argument !== "t2") ||
      auxiliaryArgumentNames.some((argument) => typeof template?.args[argument] !== "string") ||
      componentForms.length !== 2
    ) {
      reasons.add("SOURCE_AF_TEMPLATE_ARGUMENT_SET_INVALID");
    }
  }
  if (componentForms.length < 2 || componentForms.some((form) => !form) ||
    componentForms.some((form, index) => componentForms.indexOf(form) !== index) ||
    componentForms.some((form) => normalizedAlbanianFormV0_1(form) === normalizedAlbanianFormV0_1(primary.form))) {
    reasons.add("SOURCE_COMPONENT_FORMS_INVALID");
  }

  const links = primary.etymologyLinks ?? [];
  if (isAfTemplate && links.length !== componentForms.length) {
    reasons.add("SOURCE_COMPONENT_REFERENCE_SET_MISMATCH");
  }
  const references = componentForms.map((componentForm) => {
    const matching = links.filter((link) =>
      normalizedAlbanianFormV0_1(link.sourceForm) === normalizedAlbanianFormV0_1(componentForm),
    );
    if (matching.length !== 1) {
      reasons.add(matching.length === 0
        ? "SOURCE_COMPONENT_REFERENCE_NOT_PRESENT"
        : "SOURCE_COMPONENT_REFERENCE_AMBIGUOUS");
    }
    const link = matching[0];
    if (link && !exactAlbanianComponentReferenceV0_1(link)) {
      reasons.add("SOURCE_COMPONENT_REFERENCE_IDENTITY_INVALID");
    }
    return Object.freeze({
      sourceForm: componentForm,
      reference: link?.reference ?? null,
    });
  });

  if (componentForms.length === 3) {
    if (links.length !== componentForms.length) reasons.add("SOURCE_COMPONENT_REFERENCE_SET_MISMATCH");
    const numericArgumentNumbers = Object.keys(template?.args ?? {})
      .filter((argument) => /^\d+$/u.test(argument))
      .map(Number)
      .sort((left, right) => left - right);
    if (numericArgumentNumbers.join(",") !== "1,2,3,4") reasons.add("SOURCE_COMPOUND_TEMPLATE_ARGUMENT_SET_INVALID");
    if (!template || normalizedSourceTemplateTextV0_1(template.expansion) !==
      normalizedSourceTemplateTextV0_1(componentForms.join(" + "))) {
      reasons.add("SOURCE_COMPOUND_TEMPLATE_EXPANSION_MISMATCH");
    }
    const authoredExplanation = primary.etymologyText ?? "";
    const normalizedExplanation = normalizedSourceTemplateTextV0_1(authoredExplanation).replace(/[.]$/u, "");
    const expectedExplanation = normalizedSourceTemplateTextV0_1(`From ${componentForms.join(" + ")}`);
    if (normalizedExplanation !== expectedExplanation) reasons.add("SOURCE_COMPOUND_EXPLANATION_MISMATCH");
  }
  if (isAfTemplate && componentForms.length === 2 && template) {
    const expansionParts = template.expansion.split(/\s+\+\s+/u);
    const expansionPartMatchesForm = (part: string | undefined, form: string): boolean => {
      if (!part) return false;
      const normalizedPart = normalizedSourceTemplateTextV0_1(part);
      const normalizedForm = normalizedSourceTemplateTextV0_1(form);
      return normalizedPart === normalizedForm ||
        (normalizedPart.startsWith(`${normalizedForm} (`) && normalizedPart.endsWith(")"));
    };
    if (
      expansionParts.length !== 2 ||
      !expansionPartMatchesForm(expansionParts[0], componentForms[0] ?? "") ||
      !expansionPartMatchesForm(expansionParts[1], componentForms[1] ?? "")
    ) {
      reasons.add("SOURCE_AF_TEMPLATE_EXPANSION_MISMATCH");
    }
  }

  return Object.freeze({
    relation,
    componentForms: Object.freeze(componentForms),
    references: Object.freeze(references),
    reasonCodes: Object.freeze([...reasons]),
  });
}

function nullSourceLinkedComponentReadingV0_1(input: Readonly<{
  primary: AlbanianKaikkiExactLexicalSourceFactV0_1;
  primaryAnalyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[];
  relation: AlbanianSourceLinkedComponentRelationV0_1;
  componentForms: readonly string[];
  references: readonly Readonly<{ sourceForm: string; reference: string | null }>[];
  components: readonly AlbanianSourceLinkedRecordV0_1[];
  componentResolutions: readonly AlbanianSourceLinkedComponentResolutionV0_1[];
  reasonCodes: readonly string[];
}>): AlbanianSourceLinkedComponentReadingV0_1 {
  return Object.freeze({
    status: "NULL",
    reasonCodes: Object.freeze([...new Set(input.reasonCodes)]),
    relation: Object.freeze({
      relation: input.relation,
      primarySourceRecordId: input.primary.sourceRecordId,
      primaryEntryLocator: input.primary.entryLocator,
      sourceAuthoredExplanation: input.primary.etymologyText ?? null,
      references: input.references,
    }),
    primary: sourceRecordProjectionV0_1(input.primary, input.primaryAnalyses),
    components: input.components,
    componentResolutions: input.componentResolutions,
    exploratoryRelationship: Object.freeze({
      status: "UNKNOWN_OR_NULL" as const,
      statement: null,
      alternatives: Object.freeze([]),
      claimBoundary: "The source component evidence is incomplete or ambiguous; no component reading is claimed.",
    }),
    functionalHypothesis: Object.freeze({
      status: "UNKNOWN_OR_NULL" as const,
      functionalOperation: null,
      statement: null,
      basis: Object.freeze([]),
      alternatives: Object.freeze([]),
      evidenceRefs: Object.freeze([]),
      reasonCodes: Object.freeze([...new Set(input.reasonCodes)]),
      claimBoundary: "No functional operation, sense alignment, composition, or embryo meaning is authorized by incomplete component evidence.",
      noSingleWinner: true,
      userDecisionPosture: "user_decides" as const,
    }),
    claimBoundary: "Source-authored component references remain attributed evidence only; no engine-proven derivation, semantic operation, or functional composition is claimed.",
  });
}

function affirmativeAgentNounSuffixSensesV0_1(
  record: AlbanianSourceLinkedRecordV0_1,
): readonly NonNullable<AlbanianSourceLinkedRecordV0_1["sourceSenses"]>[number][] {
  return Object.freeze((record.sourceSenses ?? []).filter((sense) =>
    Boolean(sense.senseId) && sense.glosses.some((gloss) =>
      /^used to form agent nouns?(?:[.]|$)/u.test(normalizedSourceTemplateTextV0_1(gloss)),
    ),
  ));
}

function unknownComponentFunctionalHypothesisV0_1(
  reasonCodes: readonly string[],
): AlbanianSourceLinkedFunctionalHypothesisV0_1 {
  return Object.freeze({
    status: "UNKNOWN_OR_NULL" as const,
    functionalOperation: null,
    statement: null,
    basis: Object.freeze([]),
    alternatives: Object.freeze([]),
    evidenceRefs: Object.freeze([]),
    reasonCodes: Object.freeze([...new Set(reasonCodes)]),
    claimBoundary: "Component evidence may describe source-authored structure, but no functional operation, sense alignment, composition, or embryo meaning is claimed.",
    noSingleWinner: true,
    userDecisionPosture: "user_decides" as const,
  });
}

function exactSourceGlossPhraseV0_1(gloss: string): string {
  return normalizedSourceTemplateTextV0_1(gloss).replace(/[.!?;:,]+$/u, "").trim();
}

function reconstructSourceComponentSurfaceV0_1(componentForms: readonly string[]): string | null {
  if (componentForms.length !== 3) return null;
  const surfaces = componentForms.map((form) => {
    const normalized = form.normalize("NFC");
    if (!normalized || normalized !== normalized.trim() || normalized.startsWith("--")) return null;
    // A single leading hyphen marks an affix; retain every other source character.
    return normalized.startsWith("-") ? normalized.slice(1) : normalized;
  });
  if (surfaces.some((surface) => !surface)) return null;
  return surfaces.join("");
}

function singleParentheticalPhraseFromVerbGlossV0_1(gloss: string): string | null {
  const normalizedGloss = exactSourceGlossPhraseV0_1(gloss);
  if (!/^to\s+\p{L}/u.test(normalizedGloss)) return null;
  const parentheticalPhrases = [...normalizedGloss.matchAll(/\(([^()]*)\)/gu)];
  if (parentheticalPhrases.length !== 1) return null;
  const phrase = exactSourceGlossPhraseV0_1(parentheticalPhrases[0]?.[1] ?? "");
  return phrase.length > 0 ? phrase : null;
}

function buildThreeComponentFunctionalHypothesisV0_1(input: Readonly<{
  primary: AlbanianSourceLinkedRecordV0_1;
  componentForms: readonly string[];
  components: readonly AlbanianSourceLinkedRecordV0_1[];
  componentResolutions: readonly AlbanianSourceLinkedComponentResolutionV0_1[];
}>): AlbanianSourceLinkedFunctionalHypothesisV0_1 {
  const reasons: string[] = [];
  if (input.primary.partOfSpeech !== "noun") reasons.push("TARGET_NOUN_POS_NOT_ATTESTED");
  const reconstructedSurface = reconstructSourceComponentSurfaceV0_1(input.componentForms);
  if (!reconstructedSurface || reconstructedSurface.normalize("NFC") !== input.primary.form.normalize("NFC")) {
    reasons.push("SOURCE_COMPONENT_SURFACES_DO_NOT_RECONSTRUCT_TARGET");
  }

  const occupationSenses = (input.primary.sourceSenses ?? []).filter((sense) =>
    Boolean(sense.senseId) && sense.glosses.some((gloss) => gloss.trim().length > 0) &&
    sense.categories.some((category) =>
      category.name === "Occupations" &&
      category.orig === "sq:Occupations" &&
      category.langcode === "sq" &&
      (category.source === "w" || category.source === "w+disamb"),
    ),
  );
  if (occupationSenses.length !== 1) reasons.push("TARGET_OCCUPATION_SENSE_NOT_UNIQUE");

  const [firstComponentResolution, verbResolution, suffixResolution] = input.componentResolutions;
  const recordsForResolution = (resolution: AlbanianSourceLinkedComponentResolutionV0_1 | undefined) =>
    resolution ? input.components.filter((record) => resolution.sourceRecordIds.includes(record.sourceRecordId)) : [];
  const firstComponentRecords = recordsForResolution(firstComponentResolution);
  const verbComponentRecords = recordsForResolution(verbResolution);
  const suffixRecords = recordsForResolution(suffixResolution);
  if (firstComponentRecords.length !== 1 || firstComponentRecords[0]?.partOfSpeech !== "noun" || firstComponentResolution?.status !== "RESOLVED") {
    reasons.push("FIRST_COMPONENT_NOUN_POS_OR_IDENTITY_UNRESOLVED");
  }
  const verbRecords = verbComponentRecords.filter((record) => record.partOfSpeech === "verb");
  if (verbRecords.length !== 1 || !verbRecords[0]) reasons.push("VERB_COMPONENT_RECORD_NOT_UNIQUE");
  if (suffixRecords.length !== 1 || suffixRecords[0]?.partOfSpeech !== "suffix" || suffixResolution?.status !== "RESOLVED") {
    reasons.push("SUFFIX_COMPONENT_POS_OR_IDENTITY_UNRESOLVED");
  }
  const suffixAgentSenses = suffixRecords[0]
    ? affirmativeAgentNounSuffixSensesV0_1(suffixRecords[0])
    : [];
  if (suffixAgentSenses.length !== 1) reasons.push("SOURCE_AGENT_NOUN_SUFFIX_DESCRIPTION_NOT_UNIQUE");

  const evidenceRecords = [input.primary, ...input.components];
  const incompleteSenseIdentity = evidenceRecords.some((record) =>
    !record.sourceSenses?.length || record.sourceSenses.some((sense) =>
      !sense.senseId?.trim() || !sense.glosses.some((gloss) => gloss.trim().length > 0),
    ),
  );
  if (incompleteSenseIdentity) reasons.push("SOURCE_SENSE_IDENTITY_OR_MEANING_INCOMPLETE");

  const componentGlossOverlapPairs = firstComponentRecords[0] && firstComponentResolution?.status === "RESOLVED" && verbRecords[0]
    ? (firstComponentRecords[0].sourceSenses ?? []).flatMap((firstComponentSense) =>
        firstComponentSense.glosses.flatMap((firstComponentGloss) => {
          const normalizedComponentGloss = exactSourceGlossPhraseV0_1(firstComponentGloss);
          if (!normalizedComponentGloss) return [];
          return (verbRecords[0]?.sourceSenses ?? []).flatMap((actionSense) =>
            actionSense.glosses.flatMap((actionGloss) =>
              singleParentheticalPhraseFromVerbGlossV0_1(actionGloss) === normalizedComponentGloss
                ? [{ firstComponentSense, firstComponentGloss, actionSense, actionGloss, parentheticalText: normalizedComponentGloss }]
                : [],
            ),
          );
        }),
      )
    : [];
  if (componentGlossOverlapPairs.length !== 1) {
    reasons.push(componentGlossOverlapPairs.length === 0
      ? "SOURCE_COMPONENT_GLOSS_TEXT_OVERLAP_NOT_EXPLICIT"
      : "SOURCE_COMPONENT_GLOSS_TEXT_OVERLAP_NOT_UNIQUE");
  }
  if (reasons.length > 0) return unknownComponentFunctionalHypothesisV0_1(reasons);

  const firstComponentRecord = firstComponentRecords[0];
  const actionRecord = verbRecords[0];
  const suffixRecord = suffixRecords[0];
  const occupationSense = occupationSenses[0];
  const suffixSense = suffixAgentSenses[0];
  const componentGlossOverlapPair = componentGlossOverlapPairs[0];
  if (!firstComponentRecord || !actionRecord || !suffixRecord || !occupationSense || !suffixSense ||
    !firstComponentResolution || !verbResolution || !suffixResolution || !componentGlossOverlapPair) {
    return unknownComponentFunctionalHypothesisV0_1(["SOURCE_COMPONENT_ROLE_OR_GLOSS_OVERLAP_EVIDENCE_MISSING"]);
  }

  const senseAlternative = (record: AlbanianSourceLinkedRecordV0_1): string[] =>
    (record.sourceSenses ?? []).map((sense) =>
      `${record.form} [${record.partOfSpeech ?? "POS Null"}] · ${sense.senseId ?? "Null sense ID"}: ${sense.glosses.join("; ") || "Null gloss"}`,
    );
  const alternatives = [
    ...senseAlternative(input.primary),
    ...input.components.flatMap(senseAlternative),
    ...input.componentResolutions
      .filter((resolution) => resolution.status === "AMBIGUOUS")
      .map((resolution) => `${resolution.sourceForm}: multiple exact Albanian source records remain unresolved; no record or sense is selected.`),
    `Source component surfaces ${input.componentForms.join(" + ")} reconstruct ${reconstructedSurface} exactly after NFC normalization and omission of one leading affix-notation hyphen where present.`,
    `Conditional source-side gloss overlap: ${componentGlossOverlapPair.firstComponentSense.senseId ?? "Unknown component sense"} “${componentGlossOverlapPair.firstComponentGloss}” + ${componentGlossOverlapPair.actionSense.senseId ?? "Unknown verb sense"} “${componentGlossOverlapPair.actionGloss}”. The matched parenthetical text “${componentGlossOverlapPair.parentheticalText}” is lexical gloss text only; its grammatical role is unclassified, and this is not an exact target/component sense crosswalk.`,
    "No component sense is selected as canonical, and the source does not align a specific component sense with a specific target sense.",
  ];
  const evidenceRefs = evidenceRecords.map((record) => Object.freeze({
    sourceRecordId: record.sourceRecordId,
    entryLocator: record.entryLocator,
    senseIds: Object.freeze((record.sourceSenses ?? []).flatMap((sense) => sense.senseId ? [sense.senseId] : [])),
  }));

  return Object.freeze({
    status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" as const,
    functionalOperation: null,
    statement: `If the source-recorded noun sense “${componentGlossOverlapPair.firstComponentGloss}” (${componentGlossOverlapPair.firstComponentSense.senseId}) and verb sense “${componentGlossOverlapPair.actionGloss}” (${componentGlossOverlapPair.actionSense.senseId}) are the intended component readings, and the suffix sense “${suffixSense.glosses.join("; ")}” (${suffixSense.senseId}) applies, these source descriptions are conditionally compatible with an agent reading for the target’s separate occupation-category sense “${occupationSense.glosses.join("; ")}” (${occupationSense.senseId}). The repeated parenthetical text “${componentGlossOverlapPair.parentheticalText}” is lexical gloss overlap only; its grammatical role is unclassified. No source crosswalk aligns these exact senses.`,
    basis: Object.freeze([
      "SOURCE_AUTHORED_THREE_COMPONENT_COMPOUND",
      "SOURCE_COMPONENT_SURFACE_RECONSTRUCTION_EXACT_NFC",
      "EXACT_ALBANIAN_COMPONENT_REFERENCES",
      "SOURCE_COMPONENT_POS_NOUN_VERB_SUFFIX",
      "SOURCE_SUFFIX_SENSE_DESCRIBES_AGENT_NOUN_FORMATION",
      "SOURCE_COMPONENT_GLOSS_TEXT_OVERLAP",
      "TARGET_SOURCE_SENSE_HAS_SQ_OCCUPATIONS_CATEGORY",
    ]),
    alternatives: Object.freeze(alternatives),
    evidenceRefs: Object.freeze(evidenceRefs),
    reasonCodes: Object.freeze([]),
    claimBoundary: "Research-level functional hypothesis only. The component and target senses are not cross-aligned; functionalOperation, composition, embryo function, and independent historical claims remain Null.",
    noSingleWinner: true,
    userDecisionPosture: "user_decides" as const,
  });
}

function independentCompositionRecord(
  fact: AlbanianKaikkiExactLexicalSourceFactV0_1,
): IndependentCompositionRecordV0_1 {
  const { form, partOfSpeech, sourceRecordId, entryLocator } = fact;
  return {
    form, partOfSpeech, sourceRecordId, entryLocator,
    senses: fact.senses.map(({ senseId, glosses }) => ({ senseId, glosses: [...glosses] })),
  };
}

function localActivityRecords(word: string, records: readonly IndependentCompositionRecordV0_1[]) {
  const target = independentCompositionFormKeyV0_1(word);
  return records.filter(({ senses }) => senses.every(({ glosses }) => glosses.every((gloss) =>
    !independentCompositionFormKeyV0_1(gloss).match(/[\p{L}]+/gu)?.includes(target),
  )));
}

// Only project the nomination's provenance and independently retrieved meanings.
// Raw templates, their gloss annotations and relation lists stay on the server.
export async function discoverTemplateNominations(
  target: AlbanianKaikkiExactLexicalSourceFactV0_1,
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1,
) {
  if (target.languageCode !== "sq" || target.partOfSpeech !== "noun" ||
    !hasValidUniqueAlbanianSourceRecordIdV0_1(target, [target]) || !provider.queryWithinExpansionBudget ||
    !target.etymologyTemplates?.some((template) => template.name === "suffix")) return [];
  const budget = { records: 24, bytes: MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1 };
  const cache = new Map<string, readonly AlbanianKaikkiExactLexicalSourceFactV0_1[]>();
  const output: Array<{ owner: string; kind: "prefix" | "suffix"; ordinal: number; arg: "2" | "3"; form: string; senses: GeneralizedSourceSenseV0_1[] }> = [];
  const queue = [{ owner: target, ancestors: [normalizedAlbanianFormV0_1(target.form)] }];
  for (const { owner, ancestors } of queue) {
    for (const [ordinal, template] of (owner.etymologyTemplates ?? []).slice(0, 6).entries()) {
      const kind = template.name;
      if ((kind !== "suffix" && kind !== "prefix") || template.args["1"] !== "sq" ||
          (template.args["4"] ?? "") !== "" || !template.args["2"] || !template.args["3"] ||
          Object.keys(template.args).some((key) => !["1", "2", "3", "4", "t1", "gloss1", "gloss2"].includes(key))) continue;
      const first = template.args["2"].normalize("NFC").trim();
      const second = template.args["3"].normalize("NFC").trim();
      const wordForm = /^[a-zçë]{1,40}$/u;
      if (kind === "suffix" ? !wordForm.test(first) || !/^-?[a-zçë]{1,40}$/u.test(second) :
        !/^[a-zçë]{1,40}-?$/u.test(first) || !wordForm.test(second)) continue;
      const prefixForm = first.endsWith("-") ? first : first + "-";
      const suffixForm = second.startsWith("-") ? second : "-" + second;
      const argumentsByPosition = [["2", kind === "prefix" ? prefixForm : first],
        ["3", kind === "suffix" ? suffixForm : second]] as const;
      for (const [arg, form] of argumentsByPosition) {
        if (ancestors.includes(form)) continue;
        let records = cache.get(form);
        if (!records) {
          if (cache.size >= 6) continue;
          const found = await provider.queryWithinExpansionBudget(form, budget, MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1);
          records = found?.status === "MATCHES_FOUND" ? found.facts : [];
          cache.set(form, records);
        }
        for (const fact of records) {
          if (fact.form !== form || !hasValidUniqueAlbanianSourceRecordIdV0_1(fact, records)) continue;
          const senses = generalizedKaikkiSensesV0_1(form, [fact]).filter((s) =>
            s.senseId && s.gloss.length &&
            fact.senses.filter((raw) => raw.senseId === s.senseId).length === 1).slice(0, 8);
          if (!senses.length || output.length >= 24) continue;
          output.push({ owner: owner.sourceRecordId, kind, ordinal, arg, form, senses });
          if (ancestors.length === 1 && fact.partOfSpeech === "verb" &&
              !queue.some((entry) => entry.owner.sourceRecordId === fact.sourceRecordId)) {
            queue.push({ owner: fact, ancestors: [...ancestors, form] });
          }
        }
      }
    }
  }
  return output;
}

async function discoverIndependentComponentRecords(
  word: string,
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1,
): Promise<Readonly<{ records: IndependentCompositionRecordV0_1[]; linkedActivityEvidence?: LinkedActivityEvidenceV0_1 }>> {
  const queried = new Map<string, Promise<readonly AlbanianKaikkiExactLexicalSourceFactV0_1[]>>();
  const lookup = (form: string) => {
    const key = independentCompositionFormKeyV0_1(form);
    let records = queried.get(key);
    if (!records) {
      records = provider.queryWithMetrics(key).then(({ result, metrics }) => {
        if (result.status !== "MATCHES_FOUND" ||
          metrics.indexedLookupBytesRead > MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1) return [];
        return result.facts.filter((fact) =>
          fact.languageCode === "sq" && fact.language === "Albanian" &&
          independentCompositionFormKeyV0_1(fact.form) === key &&
          hasValidUniqueAlbanianSourceRecordIdV0_1(fact, result.facts),
        );
      }).catch(() => []);
      queried.set(key, records);
    }
    return records;
  };

  const splits = independentCompositionSplitsV0_1(word);
  const leftRecords = await Promise.all(splits.map(({ left }) => lookup(left)));
  const candidateSplits = splits.filter((_, i) => leftRecords[i]?.map(independentCompositionRecord).some(isLocalActivityModifierV0_1));
  if (!candidateSplits.length) return { records: [] };
  const forms = candidateSplits.flatMap(({ left, right }) => [
    left,
    ...independentModifierProbesV0_1(left),
    ...independentActivityProbesV0_1(right).map(({ lookup }) => lookup),
  ]);
  const target = independentCompositionFormKeyV0_1(word);
  const keys = [...new Set(forms.map(independentCompositionFormKeyV0_1))]
    .filter((key) => key !== target).slice(0, 48);
  const factRows = (await Promise.all(keys.map(lookup))).flat().slice(0, 64);
  const records = factRows.map(independentCompositionRecord);
  if (records.length >= 64) return { records };

  const nouns = planLocalLinkedActivityNounsV0_1(word, localActivityRecords(word, records));
  const factsById = new Map(factRows.map((fact) => [fact.sourceRecordId, fact]));
  const proposals = nouns.flatMap((candidate) => {
    const fact = factsById.get(candidate.recordId);
    if (!fact) return [];
    const sense = recursiveKaikkiSensesV0_1(fact.form, [fact]).find((source) =>
      source.senseOrdinal === candidate.senseOrdinal && source.glossOrdinal === candidate.glossOrdinal &&
      source.senseId === candidate.senseId && source.gloss === candidate.gloss);
    if (!sense) return [];
    const noun = { ...sense, relatedForms: sense.relatedForms.slice(0, MAX_RECURSIVE_RELATED_FORMS_V0_1) };
    const expansion = noun.relatedForms.find((relation) =>
      relation.relation === "SOURCE_DERIVED_FORM" &&
      relation.sourceRelationAssertion.assertionScope === "SOURCE_SENSE" &&
      relation.sourceRelationAssertion.sourceSenseIdentityStatus === "VERIFIED" &&
      independentCompositionFormKeyV0_1(relation.form) === independentCompositionFormKeyV0_1(candidate.expansionForm) &&
      relatedAssertionIsWellFormed(noun, relation));
    if (candidate.requiresExpansion && !expansion) return [];
    return noun.relatedForms.flatMap((assertion) => {
      const owner = assertion.sourceRelationAssertion;
      const form = independentCompositionFormKeyV0_1(assertion.form);
      return assertion.relation === "SOURCE_DERIVED_FORM" &&
        (owner.assertionScope === "SOURCE_RECORD" || owner.sourceSenseIdentityStatus === "VERIFIED") &&
        relatedAssertionIsWellFormed(noun, assertion) &&
        /^\p{L}{2,24}$/u.test(form) && form !== target && form !== independentCompositionFormKeyV0_1(noun.form)
        ? [{ noun, assertion, form, expansion }] : [];
    });
  });
  const actionForms = [...new Set(proposals[0]?.expansion
    ? proposals.filter(({ expansion, form }) => expansion &&
      independentCompositionFormKeyV0_1(expansion.form) !== form).map(({ form }) => form)
      .sort((left, right) => left.length - right.length)
    : proposals.slice(0, 1).map(({ form }) => form))].slice(0, 8);
  let remaining = 64 - records.length;
  for (const form of actionForms) {
    if (remaining <= 0) break;
    const facts = (await lookup(form)).slice(0, remaining);
    remaining -= Math.max(1, facts.length);
    const verbs = recursiveKaikkiSensesV0_1(form, facts).slice(0, 24);
    for (const { noun, assertion, expansion } of proposals.filter((proposal) => proposal.form === form)) {
      for (const verb of verbs) {
        const evidence = { noun, assertion, ...(expansion ? { expansion } : {}), verb: {
          ...verb, relatedForms: verb.relatedForms.slice(0, MAX_RECURSIVE_RELATED_FORMS_V0_1),
        } };
        if (validatedLinkedActivityV0_1(evidence)) return { records, linkedActivityEvidence: evidence };
      }
    }
  }
  return { records };
}

async function discoverReciprocalActivityEvidence(
  action: RecursiveFunctionalSourceSenseV0_1, archive: string,
) {
  const lemmas = generalizedComparisonLemmasV0_1(action.gloss).slice(0, 2);
  if (!lemmas.length) return undefined;
  const { senses: actions } = await lookupOewnDefinitionComparisonsServerOnlyV0_1(lemmas, archive);
  const events = [...new Set(actions.flatMap((sense) => reciprocalActivityEventLemmaV0_1(sense) ?? []))].slice(0, 2);
  if (!events.length) return undefined;
  const { senses: exchanges } = await lookupOewnDefinitionComparisonsServerOnlyV0_1(events, archive);
  return projectReciprocalActivityEvidenceV0_1(action, actions, exchanges);
}

async function discoverIndependentCompositionInput(input: Readonly<{
  word: string;
  primary: AlbanianKaikkiExactLexicalSourceFactV0_1;
  oewnArchivePath: string;
  lexicalRecords: IndependentCompositionRecordV0_1[];
}>): Promise<IndependentCompositionInputV0_1 | undefined> {
  const { word, primary, lexicalRecords } = input;
  if (!lexicalRecords.length || primary.partOfSpeech !== "noun" ||
    independentCompositionFormKeyV0_1(primary.form) !== independentCompositionFormKeyV0_1(word)) return undefined;
  const comparisons = await lookupOewnCompositionComparisonsServerOnlyV0_1(
    primary.senses.flatMap(({ glosses }) => glosses.flatMap(independentComparisonLemmasV0_1)),
    input.oewnArchivePath,
  );
  if (!comparisons.length) return undefined;
  return { inputForm: word, target: independentCompositionRecord(primary), lexicalRecords, comparisons };
}

async function buildSourceLinkedComponentReadingV0_1(input: Readonly<{
  primary: AlbanianKaikkiExactLexicalSourceFactV0_1;
  primaryAnalyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[];
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1;
}>): Promise<AlbanianSourceLinkedComponentReadingV0_1 | null> {
  const componentEvidence = sourceComponentReferencesV0_1(input.primary);
  if (!componentEvidence) return null;

  const components: AlbanianSourceLinkedRecordV0_1[] = [];
  const componentResolutions: AlbanianSourceLinkedComponentResolutionV0_1[] = [];
  const reasons = [...componentEvidence.reasonCodes];
  const isThreeComponent = componentEvidence.relation === "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND";
  for (let componentIndex = 0; componentIndex < componentEvidence.componentForms.length; componentIndex += 1) {
    const componentForm = componentEvidence.componentForms[componentIndex] ?? "";
    const reference = componentEvidence.references[componentIndex]?.reference ?? null;
    try {
      const result = await input.provider.query(componentForm);
      const matches = result.status === "MATCHES_FOUND"
        ? result.facts.filter((fact) =>
            fact.languageCode === "sq" &&
            fact.language === "Albanian" &&
            normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(componentForm) &&
            fact.partOfSpeech !== "name",
          )
        : [];
      if (matches.length === 0) {
        const lookupReason = result.status === "UNAVAILABLE"
          ? "SOURCE_COMPONENT_LOOKUP_UNAVAILABLE"
          : "SOURCE_COMPONENT_RECORD_NOT_FOUND";
        reasons.push(lookupReason);
        componentResolutions.push(Object.freeze({
          sourceForm: componentForm,
          reference,
          status: "UNRESOLVED" as const,
          sourceRecordIds: Object.freeze([]),
          reasonCodes: Object.freeze([lookupReason]),
        }));
      } else if (matches.length > 1) {
        const duplicateSourceIds = new Set(matches.map((fact) => fact.sourceRecordId)).size !== matches.length;
        const ambiguousReasons = ["SOURCE_COMPONENT_RECORD_AMBIGUOUS"];
        if (duplicateSourceIds) {
          reasons.push("SOURCE_COMPONENT_RECORD_IDENTITY_DUPLICATE");
          ambiguousReasons.push("SOURCE_COMPONENT_RECORD_IDENTITY_DUPLICATE");
        }
        if (!isThreeComponent) reasons.push("SOURCE_COMPONENT_RECORD_AMBIGUOUS");
        componentResolutions.push(Object.freeze({
          sourceForm: componentForm,
          reference,
          status: "AMBIGUOUS" as const,
          sourceRecordIds: Object.freeze(!duplicateSourceIds
            ? matches.map((fact) => fact.sourceRecordId)
            : []),
          reasonCodes: Object.freeze(ambiguousReasons),
        }));
        if (!duplicateSourceIds) {
          for (const match of matches) {
            components.push(sourceRecordProjectionV0_1(
              match,
              projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(match),
            ));
          }
        }
      } else {
        const match = matches[0];
        if (match) {
          components.push(sourceRecordProjectionV0_1(
            match,
            projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(match),
          ));
          componentResolutions.push(Object.freeze({
            sourceForm: componentForm,
            reference,
            status: "RESOLVED" as const,
            sourceRecordIds: Object.freeze([match.sourceRecordId]),
            reasonCodes: Object.freeze([]),
          }));
        }
      }
    } catch {
      reasons.push("SOURCE_COMPONENT_RECORD_LOOKUP_FAILED");
      componentResolutions.push(Object.freeze({
        sourceForm: componentForm,
        reference,
        status: "UNRESOLVED" as const,
        sourceRecordIds: Object.freeze([]),
        reasonCodes: Object.freeze(["SOURCE_COMPONENT_RECORD_LOOKUP_FAILED"]),
      }));
    }
  }

  const hasUnresolvedComponent = componentResolutions.some((resolution) => resolution.status === "UNRESOLVED");
  if (hasUnresolvedComponent || components.length === 0) {
    return nullSourceLinkedComponentReadingV0_1({
      primary: input.primary,
      primaryAnalyses: input.primaryAnalyses,
      relation: componentEvidence.relation,
      componentForms: componentEvidence.componentForms,
      references: componentEvidence.references,
      components: Object.freeze(components),
      componentResolutions: Object.freeze(componentResolutions),
      reasonCodes: reasons,
    });
  }

  if (!hasMeaningEvidenceV0_1(distinctGlossesV0_1([input.primary]))) {
    reasons.push("PRIMARY_MEANING_EVIDENCE_MISSING");
  }
  if (components.some((component) => !hasMeaningEvidenceV0_1(component.meaningGlosses))) {
    reasons.push("SOURCE_COMPONENT_MEANING_EVIDENCE_MISSING");
  }
  if (reasons.length > 0) {
    return nullSourceLinkedComponentReadingV0_1({
      primary: input.primary,
      primaryAnalyses: input.primaryAnalyses,
      relation: componentEvidence.relation,
      componentForms: componentEvidence.componentForms,
      references: componentEvidence.references,
      components: Object.freeze(components),
      componentResolutions: Object.freeze(componentResolutions),
      reasonCodes: reasons,
    });
  }

  const componentText = isThreeComponent
    ? componentResolutions.map((resolution) => {
      const records = components.filter((component) => resolution.sourceRecordIds.includes(component.sourceRecordId));
      const senseCount = records.reduce((total, component) => total + (component.sourceSenses?.length ?? 0), 0);
      const posAlternatives = [...new Set(records.map((component) => component.partOfSpeech ?? "POS Null"))].join(" / ");
      return `${resolution.sourceForm} (${records.length} source record${records.length === 1 ? "" : "s"}; ${posAlternatives || "POS unresolved"}; ${senseCount} source senses retained)`;
    }).join(" + ")
    : components.map((component) =>
      `${component.form} (“${component.meaningGlosses.join("; ")}")`,
    ).join(" + ");
  const functionalHypothesis = isThreeComponent
    ? buildThreeComponentFunctionalHypothesisV0_1({
      primary: sourceRecordProjectionV0_1(input.primary, input.primaryAnalyses),
      componentForms: componentEvidence.componentForms,
      components,
      componentResolutions,
    })
    : unknownComponentFunctionalHypothesisV0_1([]);
  const exploratoryRelationshipStatement = componentEvidence.relation === "SOURCE_AUTHORED_AF_TEMPLATE"
    ? `The queried source record attributes these component forms through its af template: ${componentText}. The exact Albanian references are retained as source facts; this does not prove derivation, align a unique component sense, or authorize a functional operation.`
    : componentEvidence.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE"
      ? `The queried source record attributes these component forms through its suffix template: ${componentText}. The exact Albanian references are retained as source facts; this does not independently establish suffix function, a derivation rule, a unique component sense, or an embryo meaning.`
    : `The source records ${input.primary.form} (“${distinctGlossesV0_1([input.primary]).join("; ")}") as a compound of ${componentText}. This is a source-attributed component reading; the engine does not independently prove the derivation or add a semantic operation.`;
  return Object.freeze({
    status: "SUPPORTED",
    reasonCodes: Object.freeze([]),
    relation: Object.freeze({
      relation: componentEvidence.relation,
      primarySourceRecordId: input.primary.sourceRecordId,
      primaryEntryLocator: input.primary.entryLocator,
      sourceAuthoredExplanation: input.primary.etymologyText ?? null,
      references: componentEvidence.references,
    }),
    primary: sourceRecordProjectionV0_1(input.primary, input.primaryAnalyses),
    components: Object.freeze(components),
    componentResolutions: Object.freeze(componentResolutions),
    exploratoryRelationship: Object.freeze({
      status: "EXPLORATORY_SOURCE_COMPONENT_RELATION" as const,
      statement: exploratoryRelationshipStatement,
      alternatives: Object.freeze([
        "The source-authored compound account may be descriptive or historically contestable.",
        "The available records do not establish a universal sound-to-meaning rule.",
        "Component phonetic and Voice comparison is not performed in this reading.",
        ...componentResolutions
          .filter((resolution) => resolution.status === "AMBIGUOUS")
          .map((resolution) => `${resolution.sourceForm} resolves to multiple source records; every record and sense is retained for user review.`),
      ]),
      claimBoundary: "Exploratory product relationship only; source-authored etymology remains attributed and no morphology, causation, or Voice semantics is asserted.",
    }),
    functionalHypothesis,
    claimBoundary: componentEvidence.relation === "SOURCE_AUTHORED_AF_TEMPLATE"
      ? "The exact source-authored af template and Albanian references are preserved as attributed evidence. Ambiguous or unresolved component records remain visible without sense selection; no derivation, functional operation, or embryo meaning is claimed."
      : componentEvidence.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE"
        ? "The exact source-authored suffix template and Albanian references are preserved as attributed evidence. No suffix function, derivation rule, component-sense alignment, functional operation, or embryo meaning is claimed by this component reading."
      : "The exact source-authored compound template and Albanian references are preserved. IPA and Voice structure remain Null when the source supplies no pronunciation; composition remains separately Null.",
  });
}

async function sourceDerivedDomainBaseInputV0_1(input: Readonly<{
  target: AlbanianKaikkiExactLexicalSourceFactV0_1;
  targetAnalyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[];
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1;
}>): Promise<NativeDomainToAgentSourceDerivedInputV0_1 | undefined> {
  if (input.target.partOfSpeech !== "noun") return undefined;
  const targetKey = normalizedAlbanianFormV0_1(input.target.form);
  const targetLocator = `jsonl://word/${encodeURIComponent(input.target.form)}`;
  const form = Array.from(input.target.form.normalize("NFC"));
  const prefixCandidates = Array.from({ length: Math.min(form.length - 2, 18) }, (_, index) =>
    form.slice(0, index + 2).join(""),
  );
  const bases: NativeDomainToAgentSourceDerivedInputV0_1["bases"][number][] = [];

  // Prefixes are only lookup candidates. A base is admitted only by its own exact source record's derived-form assertion.
  for (const candidateForm of prefixCandidates) {
    let result: AlbanianKaikkiExactLexicalSourceLookupResultV0_1;
    try {
      result = await input.provider.query(candidateForm);
    } catch {
      continue;
    }
    if (result.status !== "MATCHES_FOUND") continue;
    const matches = result.facts.filter((fact) =>
      fact.language === "Albanian" && fact.languageCode === "sq" && fact.partOfSpeech === "noun" &&
      normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(candidateForm),
    );
    if (matches.length !== 1) continue;
    const base = matches[0];
    if (!base) continue;
    const relations = (base.relatedForms ?? []).filter((relation) =>
      relation.relation === "SOURCE_DERIVED_FORM" &&
      normalizedAlbanianFormV0_1(relation.form) === targetKey && relation.entryLocator === targetLocator,
    );
    if (relations.length !== 1) continue;
    const relation = relations[0];
    const assertion = relation.sourceRelationAssertion;
    if (!relation || assertion.sourceAssertionOrdinal === null ||
      (assertion.assertionScope === "SOURCE_SENSE" &&
        (assertion.sourceSenseIdentityStatus !== "VERIFIED" ||
          !base.senses.some((sense) => sense.senseId === assertion.sourceSenseId))) ||
      (assertion.assertionScope === "SOURCE_RECORD" &&
        (assertion.sourceSenseIdentityStatus !== "NOT_APPLICABLE" || assertion.sourceSenseId !== null))) continue;
    bases.push({
      base: sourceRecordProjectionV0_1(base, projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(base)),
      sourceRecord: base,
      relation,
    });
  }
  if (bases.length === 0) return undefined;
  return Object.freeze({
    target: sourceRecordProjectionV0_1(input.target, input.targetAnalyses),
    bases: Object.freeze(bases),
  });
}

async function sourceReportedCognitiveStateInputV0_1(input: Readonly<{
  target: AlbanianKaikkiExactLexicalSourceFactV0_1;
  targetAnalyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[];
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1;
}>): Promise<NativeCognitiveStateToContentSourceInputV0_1 | undefined> {
  if (input.target.partOfSpeech !== "noun" || !input.target.etymologyText?.trim()) return undefined;
  const target = sourceRecordProjectionV0_1(input.target, input.targetAnalyses);
  const links = (input.target.etymologyLinks ?? []).filter((link) =>
    link.sourceForm.length > 1 && !link.sourceForm.startsWith("-") &&
    isReviewedCognitiveCandidateFormV0_1(link.sourceForm),
  );
  const bases: NativeCognitiveStateToContentSourceInputV0_1["bases"][number][] = [];
  const seen = new Set<string>();
  for (const link of links) {
    let result: AlbanianKaikkiExactLexicalSourceLookupResultV0_1;
    try {
      result = await input.provider.query(link.sourceForm);
    } catch {
      continue;
    }
    if (result.status !== "MATCHES_FOUND") continue;
    const matches = result.facts.filter((fact) =>
      fact.language === "Albanian" && fact.languageCode === "sq" && fact.partOfSpeech === "verb" &&
      normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(link.sourceForm),
    );
    for (const base of matches) {
      const key = JSON.stringify([base.sourceRecordId, link.sourceForm, link.reference]);
      if (seen.has(key)) continue;
      seen.add(key);
      bases.push({
        base: sourceRecordProjectionV0_1(base, projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(base)),
        sourceRecord: base,
        etymologyLink: { sourceForm: link.sourceForm, reference: link.reference },
      });
    }
  }
  if (bases.length === 0) return undefined;
  return Object.freeze({ target, bases: Object.freeze(bases) });
}

function supportedVoicePathKeysV0_1(
  record: AlbanianSourceLinkedRecordV0_1,
): readonly string[] {
  return Object.freeze([...new Set(
    record.pronunciationVariants
      .filter((variant) => variant.status === "SUPPORTED" && variant.voicePath.length > 0)
      .map((variant) => variant.voicePath.join("→")),
  )].sort());
}

function supportedContextKeysV0_1(
  record: AlbanianSourceLinkedRecordV0_1,
): readonly string[] {
  return Object.freeze([...new Set(
    record.pronunciationVariants
      .filter((variant) => variant.consonantalContext.status === "SUPPORTED")
      .map((variant) => JSON.stringify({
        prefix: variant.consonantalContext.prefixConsonants,
        inter: variant.consonantalContext.interNucleusConsonants,
        suffix: variant.consonantalContext.suffixConsonants,
      })),
  )].sort());
}

function exactAlbanianSourceReferenceV0_1(
  link: AlbanianKaikkiExactLexicalSourceEtymologyLinkV0_1,
  primaryForm: string,
): boolean {
  const normalizedPrimaryForm = normalizedAlbanianFormV0_1(primaryForm);
  if (normalizedAlbanianFormV0_1(link.sourceForm) !== normalizedPrimaryForm) return false;

  const reference = link.reference.normalize("NFC").trim();
  const separatorIndex = reference.indexOf("#");
  if (separatorIndex <= 0 || separatorIndex !== reference.lastIndexOf("#")) return false;

  const referencedForm = reference.slice(0, separatorIndex);
  const languageSection = reference.slice(separatorIndex + 1);
  return normalizedAlbanianFormV0_1(referencedForm) === normalizedPrimaryForm &&
    languageSection === "Albanian";
}

function sourceLinkedSummaryV0_1(
  primary: AlbanianSourceLinkedRecordV0_1,
  related: AlbanianSourceLinkedRecordV0_1,
): AlbanianSourceLinkedComparisonV0_1["summary"] {
  const primaryPaths = supportedVoicePathKeysV0_1(primary);
  const relatedPaths = supportedVoicePathKeysV0_1(related);
  const primaryContexts = supportedContextKeysV0_1(primary);
  const relatedContexts = supportedContextKeysV0_1(related);
  let voicePathRelationship: AlbanianSourceLinkedComparisonV0_1["summary"]["voicePathRelationship"] = "UNKNOWN";
  if (primaryPaths.length > 0 && relatedPaths.length > 0) {
    if (JSON.stringify(primaryPaths) === JSON.stringify(relatedPaths)) {
      voicePathRelationship = "EXACT_SUPPORTED_PATH_SET_MATCH";
    } else {
      const primaryInitial = [...new Set(primaryPaths.map((path) => path.split("→")[0]))];
      const relatedInitial = [...new Set(relatedPaths.map((path) => path.split("→")[0]))];
      if (primaryInitial.length === 1 && relatedInitial.length === 1 && primaryInitial[0] === relatedInitial[0]) {
        voicePathRelationship = "SHARED_INITIAL_VOICE_DIFFERENT_LATER_PATH";
      } else {
        voicePathRelationship = "DIFFERENT_SUPPORTED_VOICE_PATHS";
      }
    }
  }

  let consonantalContextRelationship: AlbanianSourceLinkedComparisonV0_1["summary"]["consonantalContextRelationship"] = "UNKNOWN";
  if (primaryContexts.length > 0 && relatedContexts.length > 0) {
    consonantalContextRelationship = JSON.stringify(primaryContexts) === JSON.stringify(relatedContexts)
      ? "EXACT_SUPPORTED_CONTEXT_SET_MATCH"
      : "DIFFERENT_SUPPORTED_CONTEXTS";
  }

  const voiceText = voicePathRelationship === "EXACT_SUPPORTED_PATH_SET_MATCH"
    ? "the supported Voice-path sets match"
    : voicePathRelationship === "SHARED_INITIAL_VOICE_DIFFERENT_LATER_PATH"
      ? `the supported Voice-path sets share initial Voice ${primaryPaths[0]?.split("→")[0] ?? "Null"} and differ later`
      : voicePathRelationship === "DIFFERENT_SUPPORTED_VOICE_PATHS"
        ? "the supported Voice-path sets differ"
        : "the Voice-path comparison is unresolved";
  const consonantText = consonantalContextRelationship === "EXACT_SUPPORTED_CONTEXT_SET_MATCH"
    ? "the supported source-order consonantal contexts match"
    : consonantalContextRelationship === "DIFFERENT_SUPPORTED_CONTEXTS"
      ? "the supported source-order consonantal contexts differ"
      : "the source-order consonantal comparison is unresolved";

  return Object.freeze({
    voicePathRelationship,
    consonantalContextRelationship,
    text: `The engine compares all source pronunciation variants: ${voiceText}; ${consonantText}. These are descriptive source-derived observations, not claims of derivation, causation, or semantic force.`,
  });
}

function nullSourceLinkedComparisonV0_1(
  primary: AlbanianKaikkiExactLexicalSourceFactV0_1,
  relatedForm: Readonly<{
    form: string;
    relation: AlbanianSourceEvidenceRelationV0_1;
    sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1 | null;
  }>,
  relatedSourceRecordId: string | null,
  relatedEntryLocator: string,
  reasonCode: string,
  primaryAnalyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[],
): AlbanianSourceLinkedComparisonV0_1 {
  return Object.freeze({
    status: "NULL",
    reasonCodes: Object.freeze([reasonCode]),
    relation: Object.freeze({
      relation: relatedForm.relation,
      primarySourceRecordId: primary.sourceRecordId,
      primaryEntryLocator: primary.entryLocator,
      relatedForm: relatedForm.form,
      relatedSourceRecordId,
      relatedEntryLocator,
      direction: "RELATED_FORM_TO_PRIMARY_ETYMLOGY_REFERENCE" as const,
      referencedForm: null,
      reference: null,
      sourceRelationAssertion: relatedForm.sourceRelationAssertion,
    }),
    primary: sourceRecordProjectionV0_1(primary, primaryAnalyses),
    related: null,
    summary: Object.freeze({
      voicePathRelationship: "UNKNOWN" as const,
      consonantalContextRelationship: "UNKNOWN" as const,
      text: "The source-linked comparison is Null because the related source evidence is incomplete or does not contain an exact structured reference to the primary form.",
    }),
    claimBoundary: "Source links and source-authored text remain attributed evidence only; no derivation, historical relation, or functional composition is claimed.",
  });
}

function buildSourceLinkedComparisonV0_1(input: Readonly<{
  primary: AlbanianKaikkiExactLexicalSourceFactV0_1;
  primaryAnalyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[];
  relatedForm: Readonly<{
    form: string;
    relation: AlbanianSourceEvidenceRelationV0_1;
    entryLocator: string;
    sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1 | null;
  }>;
  related: AlbanianKaikkiExactLexicalSourceFactV0_1 | null;
}>): AlbanianSourceLinkedComparisonV0_1 {
  if (!input.related) {
    return nullSourceLinkedComparisonV0_1(
      input.primary,
      input.relatedForm,
      null,
      input.relatedForm.entryLocator,
      "SOURCE_LINK_UNRESOLVED",
      input.primaryAnalyses,
    );
  }

  const sourceFormMatchingLinks = (input.related.etymologyLinks ?? []).filter((link) =>
    normalizedAlbanianFormV0_1(link.sourceForm) === normalizedAlbanianFormV0_1(input.primary.form),
  );
  const matchingLinks = sourceFormMatchingLinks.filter((link) =>
    exactAlbanianSourceReferenceV0_1(link, input.primary.form),
  );
  if (sourceFormMatchingLinks.length !== 1 || matchingLinks.length !== 1) {
    return nullSourceLinkedComparisonV0_1(
      input.primary,
      input.relatedForm,
      input.related.sourceRecordId,
      input.related.entryLocator,
      sourceFormMatchingLinks.length === 0
        ? "SOURCE_FORM_REFERENCE_NOT_PRESENT"
        : sourceFormMatchingLinks.length !== 1 || matchingLinks.length > 1
          ? "SOURCE_FORM_REFERENCE_AMBIGUOUS"
          : "SOURCE_FORM_REFERENCE_IDENTITY_INVALID",
      input.primaryAnalyses,
    );
  }

  const primaryProjection = sourceRecordProjectionV0_1(input.primary, input.primaryAnalyses);
  const relatedAnalyses = projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(input.related);
  const relatedProjection = sourceRecordProjectionV0_1(input.related, relatedAnalyses);
  return Object.freeze({
    status: "SUPPORTED",
    reasonCodes: Object.freeze([]),
    relation: Object.freeze({
      relation: input.relatedForm.relation,
      primarySourceRecordId: input.primary.sourceRecordId,
      primaryEntryLocator: input.primary.entryLocator,
      relatedForm: input.related.form,
      relatedSourceRecordId: input.related.sourceRecordId,
      relatedEntryLocator: input.related.entryLocator,
      direction: "RELATED_FORM_TO_PRIMARY_ETYMLOGY_REFERENCE" as const,
      referencedForm: matchingLinks[0].sourceForm,
      reference: matchingLinks[0].reference,
      sourceRelationAssertion: input.relatedForm.sourceRelationAssertion,
    }),
    primary: primaryProjection,
    related: relatedProjection,
    summary: sourceLinkedSummaryV0_1(primaryProjection, relatedProjection),
    claimBoundary: "The exact source-authored structured reference is preserved as attributed evidence. Computed IPA, Voice and consonantal context are descriptive only; no morphology, historical derivation, causation, or functional composition is claimed.",
  });
}

async function buildTargetAuthoredEtymologyCandidateV0_1(input: Readonly<{
  target: AlbanianKaikkiExactLexicalSourceFactV0_1;
  targetFacts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1;
}>): Promise<AlbanianRelatedCandidateEvaluationV0_1 | null> {
  if (
    input.targetFacts.length !== 1 ||
    input.targetFacts[0]?.sourceRecordId !== input.target.sourceRecordId ||
    input.target.language !== "Albanian" ||
    input.target.languageCode !== "sq"
  ) {
    return null;
  }

  if (input.target.partOfSpeech === "adj") {
    const suffixTemplates = input.target.etymologyTemplates?.filter((template) => template.name === "suffix") ?? [];
    if (suffixTemplates.length !== 1) return null;
    const template = suffixTemplates[0];
    const baseForm = template?.args["2"]?.trim() ?? "";
    const suffix = template?.args["3"]?.trim() ?? "";
    const meaningfulTargetSenses = input.target.senses.filter((sense) =>
      sense.senseId && sense.glosses.some((gloss) => gloss.trim().length > 0),
    );
    const targetReferences = (input.target.etymologyLinks ?? []).filter((link) =>
      normalizedAlbanianFormV0_1(link.sourceForm) === normalizedAlbanianFormV0_1(baseForm),
    );
    const sourceExplanation = input.target.etymologyText?.trim().replace(/[.!?]+$/u, "") ?? "";
    if (
      !template ||
      JSON.stringify(Object.keys(template.args).sort()) !== JSON.stringify(["1", "2", "3"]) ||
      template.args["1"] !== "sq" ||
      !baseForm ||
      suffix !== "-or" ||
      input.target.etymologyTemplates?.length !== 1 ||
      normalizedSourceTemplateTextV0_1(template.expansion) !== normalizedSourceTemplateTextV0_1(`${baseForm} + ${suffix}`) ||
      input.target.senses.length !== 1 ||
      meaningfulTargetSenses.length !== 1 ||
      targetReferences.length !== 1 ||
      !exactAlbanianSourceReferenceV0_1(targetReferences[0]!, baseForm) ||
      (input.target.etymologyLinks ?? []).length !== 2 ||
      !(input.target.etymologyLinks ?? []).some((link) =>
        normalizedAlbanianFormV0_1(link.sourceForm) === normalizedAlbanianFormV0_1(suffix) &&
        exactAlbanianSourceReferenceV0_1(link, suffix),
      ) ||
      normalizedSourceTemplateTextV0_1(sourceExplanation) !== normalizedSourceTemplateTextV0_1(`From ${baseForm} + ${suffix}`)
    ) {
      return null;
    }

    let baseResult: AlbanianKaikkiExactLexicalSourceLookupResultV0_1;
    try {
      baseResult = await input.provider.query(baseForm);
    } catch {
      return null;
    }
    if (baseResult.status !== "MATCHES_FOUND") return null;
    const baseFacts = baseResult.facts.filter((fact) =>
      fact.language === "Albanian" &&
      fact.languageCode === "sq" &&
      fact.partOfSpeech !== "name" &&
      normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(baseForm),
    );
    if (baseFacts.length !== 1) return null;
    const base = baseFacts[0];
    if (!base || base.partOfSpeech !== "noun" || !hasMeaningEvidenceV0_1(distinctGlossesV0_1([base]))) return null;

    const matchingBaseRelations = (base.relatedForms ?? []).filter((relation) =>
      normalizedAlbanianFormV0_1(relation.form) === normalizedAlbanianFormV0_1(input.target.form),
    );
    const baseDerivedRelations = matchingBaseRelations.filter((relation) => relation.relation === "SOURCE_DERIVED_FORM");
    const expectedTargetLocator = `jsonl://word/${encodeURIComponent(input.target.form)}`;
    if (
      matchingBaseRelations.length !== 1 ||
      baseDerivedRelations.length !== 1 ||
      baseDerivedRelations[0]?.entryLocator !== expectedTargetLocator
    ) {
      return null;
    }

    const relation = Object.freeze({
      form: input.target.form,
      relation: "SOURCE_DERIVED_FORM" as const,
      entryLocator: baseDerivedRelations[0].entryLocator,
      sourceRelationAssertion: baseDerivedRelations[0].sourceRelationAssertion,
    });
    const baseAnalyses = projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(base);
    const comparison = buildSourceLinkedComparisonV0_1({
      primary: base,
      primaryAnalyses: baseAnalyses,
      relatedForm: relation,
      related: input.target,
    });
    const bridge = buildAlbanianFunctionalMeaningBridgeV0_1({
      primary: sourceRecordProjectionV0_1(base, baseAnalyses),
      comparison,
      related: sourceRecordProjectionV0_1(input.target, projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(input.target)),
      sourceRelationAssertion: relation.sourceRelationAssertion,
      sourceRelation: relation.relation,
    });

    return Object.freeze({
      relatedForm: input.target.form,
      sourceRelation: relation.relation,
      sourceRelationAssertion: relation.sourceRelationAssertion,
      resolution: "RESOLVED" as const,
      sourceLinkedComparison: comparison,
      functionalMeaningBridge: bridge,
    });
  }

  if (input.target.partOfSpeech !== "noun") return null;

  const templates = input.target.etymologyTemplates?.filter((template) => template.name === "af") ?? [];
  let baseForm: string;
  if (templates.length === 1) {
    const template = templates[0];
    baseForm = template?.args["2"]?.trim() ?? "";
    const otherComponent = template?.args["3"]?.trim() ?? "";
    if (template?.args["1"] !== "sq" || !baseForm || !otherComponent) return null;

    const matchingReferences = (input.target.etymologyLinks ?? []).filter((link) =>
      normalizedAlbanianFormV0_1(link.sourceForm) === normalizedAlbanianFormV0_1(baseForm),
    );
    if (matchingReferences.length !== 1 || !exactAlbanianSourceReferenceV0_1(matchingReferences[0]!, baseForm)) {
      return null;
    }
  } else if (templates.length === 0) {
    // Some source-authored target entries provide an exact Albanian lexical
    // reference without an `af` template. Accept only one unambiguous lexical
    // reference; hyphen-prefixed affix references are not base-word queries.
    const lexicalReferences = (input.target.etymologyLinks ?? []).filter((link) => {
      const sourceForm = link.sourceForm.normalize("NFC").trim();
      return sourceForm.length > 0 &&
        !sourceForm.startsWith("-") &&
        normalizedAlbanianFormV0_1(sourceForm) !== normalizedAlbanianFormV0_1(input.target.form);
    });
    if (lexicalReferences.length !== 1) return null;
    baseForm = lexicalReferences[0]!.sourceForm.normalize("NFC").trim();
    if (!exactAlbanianSourceReferenceV0_1(lexicalReferences[0]!, baseForm)) return null;
  } else {
    return null;
  }

  // This is only a bounded lookup prefilter for the existing passage path;
  // the resolved base must still pass the complete functional bridge below.
  if (templates.length === 0 && (
    !hasOpeningAccessMeaningV0_1(distinctGlossesV0_1([input.target])) ||
    !hasSourceAuthoredTransmissionExplanationV0_1(input.target.etymologyText)
  )) {
    return null;
  }

  let baseResult: AlbanianKaikkiExactLexicalSourceLookupResultV0_1;
  try {
    baseResult = await input.provider.query(baseForm);
  } catch {
    return null;
  }
  if (baseResult.status !== "MATCHES_FOUND") return null;
  const baseFacts = templates.length === 1
    ? baseResult.facts
    : baseResult.facts.filter((fact) =>
        fact.language === "Albanian" &&
        fact.languageCode === "sq" &&
        fact.partOfSpeech === "noun" &&
        normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(baseForm),
      );
  if (baseFacts.length !== 1) return null;
  const base = baseFacts[0];
  const baseMeaningfulSenses = base?.senses.filter((sense) => sense.glosses.some((gloss) => gloss.trim().length > 0)) ?? [];
  if (
    !base ||
    base.language !== "Albanian" ||
    base.languageCode !== "sq" ||
    normalizedAlbanianFormV0_1(base.form) !== normalizedAlbanianFormV0_1(baseForm) ||
    base.partOfSpeech !== "noun" ||
    (templates.length === 1 && baseMeaningfulSenses.length !== 1) ||
    (templates.length === 0 && baseMeaningfulSenses.length === 0)
  ) {
    return null;
  }

  const relation = Object.freeze({
    form: input.target.form,
    relation: "TARGET_AUTHORED_ETYMOLOGY_REFERENCE" as const,
    entryLocator: input.target.entryLocator,
    sourceRelationAssertion: null,
  });
  const comparison = buildSourceLinkedComparisonV0_1({
    primary: base,
    primaryAnalyses: projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(base),
    relatedForm: relation,
    related: input.target,
  });
  const bridge = buildAlbanianFunctionalMeaningBridgeV0_1({
    primary: sourceRecordProjectionV0_1(base, projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(base)),
    comparison,
    related: sourceRecordProjectionV0_1(input.target, projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(input.target)),
    sourceRelationAssertion: relation.sourceRelationAssertion,
    sourceRelation: relation.relation,
  });

  return Object.freeze({
    relatedForm: input.target.form,
    sourceRelation: relation.relation,
    sourceRelationAssertion: null,
    resolution: "RESOLVED" as const,
    sourceLinkedComparison: comparison,
    functionalMeaningBridge: bridge,
  });
}

function hasConservativePrimaryIlluminationEvidenceV0_1(
  fact: Readonly<{ senses: readonly Readonly<{ glosses: readonly string[] }>[] }>,
): boolean {
  return hasConservativePrimaryIlluminationGlossesV0_1(distinctGlossesV0_1([fact]));
}

function hasConservativePrimaryIlluminationGlossesV0_1(
  glosses: readonly string[],
): boolean {
  const illuminationGlossCount = glosses.filter((gloss) =>
    /\b(?:light|daylight|illumination|illuminat(?:e|ed|ing)|bright(?:ness)?)\b/iu.test(gloss),
  ).length;
  const competingOrUnrelatedGloss = glosses.some((gloss) =>
    /\b(?:weight|not\s+heavy|easy|opening|access|knowledge|vision|clarity|clear)\b/iu.test(gloss),
  );

  // This is deliberately a conservative source-bound product gate: only the
  // primary fact's own glosses count, two or more compatible illumination
  // glosses are required, and explicit alternate senses fail closed. Related
  // forms never create an interpretation for the queried word.
  return illuminationGlossCount >= 2 && !competingOrUnrelatedGloss;
}

function hasCompetingOrUnrelatedIlluminationGlossV0_1(glosses: readonly string[]): boolean {
  return glosses.some((gloss) =>
    /\b(?:weight|not\s+heavy|easy|opening|access|knowledge|vision|clarity|clear)\b/iu.test(gloss),
  );
}

function hasOpeningAccessMeaningV0_1(glosses: readonly string[]): boolean {
  return glosses.some((gloss) => /\b(?:window|opening|access)\b/iu.test(gloss.toLocaleLowerCase("en-US")));
}

type AlbanianSourceLinkedSenseV0_1 = NonNullable<AlbanianSourceLinkedRecordV0_1["sourceSenses"]>[number];

type AlbanianSourceFunctionalMeaningSelectionV0_1 = Readonly<{
  authority: "SOURCE_SENSE_VERIFIED" | "SOURCE_RECORD_SCOPED" | "LEGACY_OR_UNOWNED" | "SOURCE_SENSE_UNVERIFIED";
  selectedSenses: readonly AlbanianSourceLinkedSenseV0_1[];
  alternativeSenses: readonly AlbanianSourceLinkedSenseV0_1[];
  selectedGlosses: readonly string[];
}>;

function sameSourceRelationAssertionV0_1(
  left: AlbanianKaikkiSourceRelationAssertionV0_1 | null | undefined,
  right: AlbanianKaikkiSourceRelationAssertionV0_1 | null | undefined,
): boolean {
  const normalizedLeft = left ?? null;
  const normalizedRight = right ?? null;
  if (normalizedLeft === null || normalizedRight === null) return normalizedLeft === normalizedRight;
  return normalizedLeft.assertionScope === normalizedRight.assertionScope &&
    normalizedLeft.sourceSenseId === normalizedRight.sourceSenseId &&
    normalizedLeft.sourceSenseOrdinal === normalizedRight.sourceSenseOrdinal &&
    normalizedLeft.sourceSenseIdentityStatus === normalizedRight.sourceSenseIdentityStatus &&
    normalizedLeft.sourceAssertionOrdinal === normalizedRight.sourceAssertionOrdinal &&
    normalizedLeft.reasonCodes.length === normalizedRight.reasonCodes.length &&
    normalizedLeft.reasonCodes.every((reason, index) => reason === normalizedRight.reasonCodes[index]);
}

function sourceFunctionalMeaningSelectionV0_1(input: Readonly<{
  record: AlbanianSourceLinkedRecordV0_1;
  comparison: AlbanianSourceLinkedComparisonV0_1 | null | undefined;
  sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1 | null;
  matchesGloss?: (gloss: string) => boolean;
}>): AlbanianSourceFunctionalMeaningSelectionV0_1 {
  const allSenses = Object.freeze([...(input.record.sourceSenses ?? [])]);
  const matchesGloss = input.matchesGloss ?? (() => true);
  const assertion = input.sourceRelationAssertion ?? null;
  const assertionIsBoundToSourceEdge = input.comparison
    ? sameSourceRelationAssertionV0_1(assertion, input.comparison.relation.sourceRelationAssertion)
    : assertion === null;
  if (!assertionIsBoundToSourceEdge) {
    return Object.freeze({
      authority: "SOURCE_SENSE_UNVERIFIED" as const,
      selectedSenses: Object.freeze([]),
      alternativeSenses: allSenses,
      selectedGlosses: Object.freeze([]),
    });
  }
  const legacyProvenance = assertion === null ||
    (assertion.assertionScope === "UNKNOWN_OR_NULL" &&
      assertion.reasonCodes.includes("SOURCE_RELATION_PROVENANCE_NOT_PROJECTED"));
  const relationOwnsThisRecord = !input.comparison ||
    input.comparison.relation.primarySourceRecordId === input.record.sourceRecordId;

  if (assertion?.assertionScope === "SOURCE_SENSE") {
    const ownerCandidates = assertion.sourceSenseId === null || assertion.sourceSenseOrdinal === null
      ? []
      : allSenses.filter((sense) =>
          sense.sourceSenseOrdinal === assertion.sourceSenseOrdinal && sense.senseId === assertion.sourceSenseId,
        );
    const ownerIsVerified = relationOwnsThisRecord &&
      assertion.sourceSenseIdentityStatus === "VERIFIED" &&
      assertion.sourceSenseId !== null &&
      assertion.sourceSenseOrdinal !== null &&
      ownerCandidates.length === 1 &&
      allSenses.filter((sense) => sense.senseId === assertion.sourceSenseId).length === 1;
    if (!ownerIsVerified) {
      return Object.freeze({
        authority: "SOURCE_SENSE_UNVERIFIED" as const,
        selectedSenses: Object.freeze([]),
        alternativeSenses: allSenses,
        selectedGlosses: Object.freeze([]),
      });
    }
    const owner = ownerCandidates[0];
    const selectedSenses = owner && owner.glosses.some(matchesGloss)
      ? Object.freeze([owner])
      : Object.freeze([]);
    return Object.freeze({
      authority: "SOURCE_SENSE_VERIFIED" as const,
      selectedSenses,
      alternativeSenses: Object.freeze(allSenses.filter((sense) => !selectedSenses.includes(sense))),
      selectedGlosses: Object.freeze([...new Set(selectedSenses.flatMap((sense) => sense.glosses))]),
    });
  }

  const authority = assertion?.assertionScope === "SOURCE_RECORD"
    ? "SOURCE_RECORD_SCOPED" as const
    : legacyProvenance
    ? "LEGACY_OR_UNOWNED" as const
    : "SOURCE_SENSE_UNVERIFIED" as const;
  if (authority === "SOURCE_SENSE_UNVERIFIED" || !relationOwnsThisRecord) {
    return Object.freeze({
      authority: "SOURCE_SENSE_UNVERIFIED" as const,
      selectedSenses: Object.freeze([]),
      alternativeSenses: allSenses,
      selectedGlosses: Object.freeze([]),
    });
  }
  const selectedSenses = Object.freeze(allSenses.filter((sense) => sense.glosses.some(matchesGloss)));
  const selectedGlosses = input.record.sourceSenses === undefined
    ? input.record.meaningGlosses.filter(matchesGloss)
    : selectedSenses.flatMap((sense) => sense.glosses);
  return Object.freeze({
    authority,
    selectedSenses,
    alternativeSenses: Object.freeze(allSenses.filter((sense) => !selectedSenses.includes(sense))),
    selectedGlosses: Object.freeze([...new Set(selectedGlosses)]),
  });
}

function sourceFunctionalSenseAlternativeTextV0_1(
  label: string,
  senses: readonly AlbanianSourceLinkedSenseV0_1[],
): readonly string[] {
  return Object.freeze(senses
    .filter((sense) => sense.glosses.length > 0)
    .map((sense) =>
      `${label} source sense ${sense.senseId ?? "Null"} (ordinal ${sense.sourceSenseOrdinal}) remains an alternative: “${sense.glosses.join("; ")}”; it is not selected for this functional interpretation.`,
    ));
}

function hasSourceAuthoredTransmissionExplanationV0_1(sourceExplanation: string | null | undefined): boolean {
  const sourceExplanationText = sourceExplanation?.trim().toLocaleLowerCase("en-US") ?? "";
  const negatesTransmission = /\b(?:does\s+not|do\s+not|did\s+not|doesn't|don't|didn't|never|cannot|can't|won't|not)\s+(?:\w+\s+){0,2}(?:let|lets|allow|allows|permit|permits|enable|enables|admit|admits)\b/iu.test(sourceExplanationText);
  return !negatesTransmission &&
    /\b(?:let|lets|allow|allows|permit|permits|enable|enables|admit|admits)\s+(?:the\s+)?(?:light|daylight|illumination)\s+(?:through|to\s+(?:enter|pass)|enter|pass)\b/iu.test(sourceExplanationText);
}

function nullCompositionV0_1(
  relatedForm: string | null = null,
  sourceRelation: AlbanianLexicalCompositionV0_1["sourceRelation"] = Object.freeze({
    status: "SOURCE_RELATION_NOT_VERIFIED",
    sourceRecordId: null,
    entryLocator: null,
    evidenceText: null,
  }),
): AlbanianLexicalCompositionV0_1 {
  return Object.freeze({
    status: "NULL",
    relatedForm,
    sourceRelation,
    primaryStructure: null,
    relatedStructure: null,
    interpretation: Object.freeze({
      status: "UNKNOWN_OR_NULL",
      statement: null,
      alternatives: Object.freeze([]),
      basis: Object.freeze([]),
      claimBoundary: "No directionally meaningful structured source relation is available; source-authored prose and computed pronunciation structure remain separate, and Null is preserved.",
    }),
  });
}

function sourceContextTextV0_1(
  variant: AlbanianSourceLinkedPronunciationV0_1,
): string {
  const context = variant.consonantalContext;
  if (context.status !== "SUPPORTED") {
    return `Null (${context.reasonCodes.join(", ") || "SOURCE_ORDER_CONTEXT_NOT_SUPPORTED"})`;
  }
  const segmentText = (segment: AlbanianSourceLinkedConsonantSegmentV0_1): string =>
    `${segment.baseSymbol}${segment.optional ? " (optional)" : ""}`;
  const regionText = (region: readonly AlbanianSourceLinkedConsonantSegmentV0_1[]): string =>
    region.map(segmentText).join(" ") || "∅";
  const inter = context.interNucleusConsonants?.map(regionText).join(" · ") ?? "Null";
  return `prefix ${context.prefixConsonants?.map(segmentText).join(" ") || "∅"} · inter ${inter} · suffix ${context.suffixConsonants?.map(segmentText).join(" ") || "∅"}`;
}

function bridgeRecordFactsV0_1(
  primary: AlbanianSourceLinkedRecordV0_1,
  related: AlbanianSourceLinkedRecordV0_1 | null,
  comparison: AlbanianSourceLinkedComparisonV0_1 | null,
): AlbanianFunctionalMeaningBridgeV0_1["sourceFacts"] {
  return Object.freeze({
    primary: Object.freeze({
      sourceRecordId: primary.sourceRecordId,
      entryLocator: primary.entryLocator,
      form: primary.form,
      meaningGlosses: primary.meaningGlosses,
      sourceSenses: primary.sourceSenses ?? Object.freeze([]),
    }),
    related: related
      ? Object.freeze({
          sourceRecordId: related.sourceRecordId,
          entryLocator: related.entryLocator,
          form: related.form,
          meaningGlosses: related.meaningGlosses,
          sourceAuthoredExplanation: related.etymologyText,
          sourceSenses: related.sourceSenses ?? Object.freeze([]),
        })
      : null,
    structuredReference: Object.freeze({
      referencedForm: comparison?.relation.referencedForm ?? null,
      reference: comparison?.relation.reference ?? null,
    }),
  });
}

function bridgeDerivedStructureV0_1(
  comparison: AlbanianSourceLinkedComparisonV0_1,
): AlbanianFunctionalMeaningBridgeV0_1["derivedStructure"] {
  if (comparison.status !== "SUPPORTED" || comparison.related === null) return null;
  const supportedVariants = (record: AlbanianSourceLinkedRecordV0_1) => record.pronunciationVariants.filter((variant) =>
    variant.status === "SUPPORTED" && variant.consonantalContext.status === "SUPPORTED",
  );
  const primaryVariants = supportedVariants(comparison.primary);
  const relatedVariants = supportedVariants(comparison.related);
  if (primaryVariants.length === 0 || relatedVariants.length === 0) return null;
  return Object.freeze({
    primary: Object.freeze({
      rawIpa: primaryVariants[0]?.rawIpa ?? null,
      voicePaths: Object.freeze(primaryVariants.map((variant) => variant.voicePath.join(" → "))),
      consonantalContexts: Object.freeze(primaryVariants.map(sourceContextTextV0_1)),
    }),
    related: Object.freeze({
      rawIpa: relatedVariants[0]?.rawIpa ?? null,
      voicePaths: Object.freeze(relatedVariants.map((variant) => variant.voicePath.join(" → "))),
      consonantalContexts: Object.freeze(relatedVariants.map(sourceContextTextV0_1)),
    }),
    voicePathRelationship: comparison.summary.voicePathRelationship,
    consonantalContextRelationship: comparison.summary.consonantalContextRelationship,
  });
}

function nullFunctionalMeaningBridgeV0_1(input: Readonly<{
  relatedForm?: string | null;
  sourceFacts: AlbanianFunctionalMeaningBridgeV0_1["sourceFacts"];
  derivedStructure?: AlbanianFunctionalMeaningBridgeV0_1["derivedStructure"];
  reasonCodes: readonly string[];
}>): AlbanianFunctionalMeaningBridgeV0_1 {
  return Object.freeze({
    status: "NULL",
    truthLayers: Object.freeze([
      ...(input.sourceFacts ? ["SOURCE_FACT" as const] : []),
      ...(input.derivedStructure ? ["DERIVED_STRUCTURE" as const] : []),
      "UNKNOWN_OR_NULL" as const,
    ]),
    relatedForm: input.relatedForm ?? null,
    sourceFacts: input.sourceFacts,
    derivedStructure: input.derivedStructure ?? null,
    functionalHypothesis: Object.freeze({
      status: "UNKNOWN_OR_NULL" as const,
      functionalOperation: null,
      statement: null,
      alternatives: Object.freeze([]),
      basis: Object.freeze([]),
      claimBoundary: "The source or structure is incomplete for a bounded functional product prompt; Null is preserved.",
    }),
    reasonCodes: Object.freeze([...input.reasonCodes]),
    claimBoundary: "Source facts and derived structure remain separate from functional meaning; no morphology, etymology, causation, or Voice semantics is asserted.",
  });
}

function hasMeaningEvidenceV0_1(glosses: readonly string[]): boolean {
  return glosses.some((gloss) => gloss.trim().length > 0);
}

type AlbanianFunctionalHypothesisV0_1 = Readonly<{
  functionalOperation: "AGENT" | "ENABLE_PASSAGE" | null;
  statement: string;
  basis: readonly string[];
  alternatives: readonly string[];
}>;

function buildDirectionalFunctionalHypothesisV0_1(input: Readonly<{
  primary: AlbanianSourceLinkedRecordV0_1;
  related: AlbanianSourceLinkedRecordV0_1;
  comparison: AlbanianSourceLinkedComparisonV0_1 | null;
  sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1 | null;
}>): AlbanianFunctionalHypothesisV0_1 | null {
  const primarySelection = sourceFunctionalMeaningSelectionV0_1({
    record: input.primary,
    comparison: input.comparison,
    sourceRelationAssertion: input.sourceRelationAssertion,
    matchesGloss: (gloss) => /\b(?:light|daylight|illumination|illuminat(?:e|ed|ing)|bright(?:ness)?)\b/iu.test(gloss),
  });
  const relatedSelection = sourceFunctionalMeaningSelectionV0_1({
    record: input.related,
    comparison: null,
    sourceRelationAssertion: null,
    matchesGloss: (gloss) => /\b(?:window|opening|access)\b/iu.test(gloss),
  });
  if (primarySelection.authority === "SOURCE_SENSE_UNVERIFIED" ||
    primarySelection.selectedGlosses.length === 0 ||
    relatedSelection.selectedGlosses.length === 0) {
    return null;
  }
  const primaryMeaning = primarySelection.selectedGlosses.join("; ");
  const relatedMeaning = relatedSelection.selectedGlosses.join("; ");
  const sourceExplanation = input.related.etymologyText?.trim() ?? "";
  const primaryHasIlluminationMeaning = hasConservativePrimaryIlluminationGlossesV0_1(primarySelection.selectedGlosses);
  const primaryGlossesForCompetingCheck = input.primary.sourceSenses === undefined
    ? input.primary.meaningGlosses
    : distinctGlossesV0_1([{ senses: input.primary.sourceSenses }]);
  const primaryHasUnselectedCompetingMeaning = primarySelection.authority !== "SOURCE_SENSE_VERIFIED" &&
    hasCompetingOrUnrelatedIlluminationGlossV0_1(primaryGlossesForCompetingCheck);
  const relatedHasOpeningMeaning = hasOpeningAccessMeaningV0_1(relatedSelection.selectedGlosses);
  const sourceDescribesAffirmativeTransmission = hasSourceAuthoredTransmissionExplanationV0_1(sourceExplanation);

  if (!primaryHasIlluminationMeaning || primaryHasUnselectedCompetingMeaning ||
    !relatedHasOpeningMeaning || !sourceDescribesAffirmativeTransmission) {
    return null;
  }

  return Object.freeze({
    functionalOperation: "ENABLE_PASSAGE" as const,
    statement: `Directional functional interpretation (exploratory): the source relates ${input.primary.form} (“${primaryMeaning}”) to ${input.related.form} (“${relatedMeaning}”). Its source-authored explanation mentions letting light through, while the related meanings include a window, opening, or access function. The engine therefore models ${input.primary.form} as an enabling input and ${input.related.form} as a structure that lets that input enter or provides access. This is a falsifiable use-oriented model, not proof of morphology, etymology, causation, or Voice semantics.`,
    basis: Object.freeze([
      "SOURCE_ATTESTED_PRIMARY_MEANING",
      "SOURCE_ATTESTED_RELATED_MEANING",
      "SOURCE_AUTHORED_TRANSMISSION_EXPLANATION",
      "SOURCE_DERIVED_PRONUNCIATION_STRUCTURE",
    ]),
    alternatives: Object.freeze([
      ...sourceFunctionalSenseAlternativeTextV0_1(input.primary.form, primarySelection.alternativeSenses),
      ...sourceFunctionalSenseAlternativeTextV0_1(input.related.form, relatedSelection.alternativeSenses),
      "The source-authored explanation may be approximate, contested, or ordinary lexical description rather than a demonstrated derivation.",
      "The opening or access sense may be figurative or context-specific rather than a physical transmission function.",
      "The computed Voice paths and consonantal contexts are phonological observations and may have no semantic force.",
    ]),
  });
}

function buildEntityToAttributedPropertyHypothesisV0_1(input: Readonly<{
  comparison: AlbanianSourceLinkedComparisonV0_1;
  primary: AlbanianSourceLinkedRecordV0_1;
  related: AlbanianSourceLinkedRecordV0_1;
  sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1 | null;
}>): AlbanianFunctionalHypothesisV0_1 | null {
  if (
    input.comparison.status !== "SUPPORTED" ||
    input.comparison.relation.relation !== "SOURCE_DERIVED_FORM" ||
    input.primary.partOfSpeech !== "noun" ||
    input.related.partOfSpeech !== "adj" ||
    !hasMeaningEvidenceV0_1(input.primary.meaningGlosses) ||
    !hasMeaningEvidenceV0_1(input.related.meaningGlosses)
  ) {
    return null;
  }

  const primaryMeaningSelection = sourceFunctionalMeaningSelectionV0_1({
    record: input.primary,
    comparison: input.comparison,
    sourceRelationAssertion: input.sourceRelationAssertion,
  });
  if (primaryMeaningSelection.authority === "SOURCE_SENSE_UNVERIFIED" ||
    primaryMeaningSelection.selectedGlosses.length === 0) {
    return null;
  }

  const suffixTemplate = input.related.etymologyTemplates.find((template) =>
    template.name === "suffix" &&
    template.args["1"] === "sq" &&
    normalizedAlbanianFormV0_1(template.args["2"] ?? "") === normalizedAlbanianFormV0_1(input.primary.form) &&
    template.args["3"] === "-or",
  );
  const sourceExplanation = input.related.etymologyText?.trim() ?? "";
  const sourceExplanationText = sourceExplanation.toLocaleLowerCase("en-US").replace(/\s+/gu, " ");
  const expectedSourceExplanation = `from ${input.primary.form.toLocaleLowerCase("en-US")} + -or.`;
  if (!suffixTemplate || sourceExplanationText !== expectedSourceExplanation) return null;
  const sourceExplanationStatement = sourceExplanation.replace(/[.!?]\s*$/u, "");

  const primaryMeaning = primaryMeaningSelection.selectedGlosses.join("; ");
  const relatedMeaning = input.related.meaningGlosses.join("; ");
  const hasMultiplePrimarySenses = (input.primary.sourceSenses ?? []).filter((sense) =>
    sense.senseId && sense.glosses.some((gloss) => gloss.trim().length > 0),
  ).length > 1;
  return Object.freeze({
    functionalOperation: null,
    statement: `Source-bounded functional interpretation (exploratory): the source links ${input.related.form} (“${relatedMeaning}”) to ${input.primary.form} (“${primaryMeaning}”) and attributes its form to ${sourceExplanationStatement}. The product therefore models an entity → attributed property relationship: ${input.primary.form} supplies the entity concept and ${input.related.form} supplies a related property.${primaryMeaningSelection.authority === "SOURCE_SENSE_VERIFIED"
      ? ` The selected source sense is ${primaryMeaningSelection.selectedSenses[0]?.senseId ?? "Null"} at ordinal ${primaryMeaningSelection.selectedSenses[0]?.sourceSenseOrdinal ?? "Null"}; other source senses are not used for this functional reading.`
      : primaryMeaningSelection.authority === "SOURCE_RECORD_SCOPED"
      ? " The relation is source-record-scoped; no individual primary source sense is selected."
      : " No individual primary source sense is selected because the available payload does not establish sense ownership."} This is a source-bounded product prompt, not proof of morphology, etymology, causation, or Voice semantics.`,
    basis: Object.freeze([
      "SOURCE_ATTESTED_PRIMARY_MEANING",
      "SOURCE_ATTESTED_PROPERTY_MEANING",
      "SOURCE_AUTHORED_SUFFIX_EXPLANATION",
      "SOURCE_STRUCTURED_FORM_REFERENCE",
    ]),
    alternatives: Object.freeze([
      ...sourceFunctionalSenseAlternativeTextV0_1(input.primary.form, primaryMeaningSelection.alternativeSenses),
      ...(hasMultiplePrimarySenses && primaryMeaningSelection.authority !== "SOURCE_SENSE_VERIFIED"
        ? ["The base source record has multiple attested senses; this reading does not select or align one unique base sense."]
        : []),
      "The source-authored suffix account may be descriptive or historically contestable rather than a complete derivational analysis.",
      "The adjective's ordinary contextual use may extend beyond the property gloss represented here.",
      "The related record has no source IPA in this snapshot, so no Voice or phonological semantic force is claimed.",
    ]),
  });
}

type AlbanianSourceSenseAgentEvidenceV0_1 = Readonly<{
  sense: NonNullable<AlbanianSourceLinkedRecordV0_1["sourceSenses"]>[number];
  category: AlbanianKaikkiExactLexicalSourceCategoryV0_1;
}>;

function qualifyingSourceSenseAgentEvidenceV0_1(
  record: AlbanianSourceLinkedRecordV0_1,
): AlbanianSourceSenseAgentEvidenceV0_1 | null {
  const qualifyingSenses = (record.sourceSenses ?? []).flatMap((sense) => {
    if (!sense.senseId || sense.glosses.length === 0) return [];
    const qualifyingCategories = sense.categories.filter((category) =>
      category.name === "Occupations" &&
      category.orig === "sq:Occupations" &&
      category.langcode === "sq" &&
      category.source === "w",
    );
    if (qualifyingCategories.length !== 1) return [];
    const category = qualifyingCategories[0];
    return category ? [{ sense, category }] : [];
  });

  return qualifyingSenses.length === 1 ? qualifyingSenses[0] ?? null : null;
}

function hasValidTargetRoleSourceTemplateV0_1(
  fact: AlbanianKaikkiExactLexicalSourceFactV0_1,
): boolean {
  const sourceAuthoredRoleTemplates = (fact.etymologyTemplates ?? []).filter((template) =>
    template.name === "af" || template.name === "suffix",
  );
  if (sourceAuthoredRoleTemplates.length === 0) return true;
  const evidence = sourceComponentReferencesV0_1(fact);
  return Boolean(
    evidence &&
      (evidence.relation === "SOURCE_AUTHORED_AF_TEMPLATE" ||
        evidence.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE") &&
      evidence.reasonCodes.length === 0 &&
      evidence.references.length === 2,
  );
}

function buildTargetRoleAgentFunctionalBridgeV0_1(input: Readonly<{
  targetFact: AlbanianKaikkiExactLexicalSourceFactV0_1;
  targetRecord: AlbanianSourceLinkedRecordV0_1;
  queriedFacts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
  queryForm: string;
  componentReading: AlbanianSourceLinkedComponentReadingV0_1 | null;
}>): AlbanianFunctionalMeaningBridgeV0_1 | null {
  const targetRecords = input.queriedFacts.filter((fact) =>
    fact.language === "Albanian" && fact.languageCode === "sq" &&
    normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(input.queryForm) &&
    fact.partOfSpeech !== "name",
  );
  if (
    targetRecords.length !== 1 ||
    targetRecords[0]?.sourceRecordId !== input.targetFact.sourceRecordId ||
    !hasValidUniqueAlbanianSourceRecordIdV0_1(input.targetFact, input.queriedFacts) ||
    input.targetFact.language !== "Albanian" ||
    input.targetFact.languageCode !== "sq" ||
    input.targetFact.partOfSpeech !== "noun" ||
    normalizedAlbanianFormV0_1(input.targetFact.form) !== normalizedAlbanianFormV0_1(input.queryForm)
  ) {
    return null;
  }

  const templateEvidence = sourceComponentReferencesV0_1(input.targetFact);
  if (!hasValidTargetRoleSourceTemplateV0_1(input.targetFact)) {
    return null;
  }
  const hasValidatedTemplateEvidence = Boolean(
    templateEvidence &&
      (templateEvidence.relation === "SOURCE_AUTHORED_AF_TEMPLATE" ||
        templateEvidence.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE") &&
      templateEvidence.reasonCodes.length === 0 &&
      templateEvidence.references.length === 2,
  );

  const roleEvidence = qualifyingSourceSenseAgentEvidenceV0_1(input.targetRecord);
  if (!roleEvidence || !roleEvidence.sense.senseId || !hasMeaningEvidenceV0_1(roleEvidence.sense.glosses)) {
    return null;
  }
  const targetSenseRows = input.targetFact.senses.filter((sense) =>
    sense.senseId === roleEvidence.sense.senseId,
  );
  if (targetSenseRows.length !== 1) return null;

  const senseMeaning = roleEvidence.sense.glosses.join("; ");
  const sourceReferences = hasValidatedTemplateEvidence
    ? templateEvidence!.references
      .map(({ sourceForm, reference }) => `${sourceForm} → ${reference ?? "Null"}`)
      .join(" · ")
    : null;
  const isSuffixTemplate = templateEvidence?.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE";
  const templateName = isSuffixTemplate ? "suffix" : "af";
  const template = hasValidatedTemplateEvidence
    ? input.targetFact.etymologyTemplates?.find((candidate) => candidate.name === templateName)
    : null;
  if (hasValidatedTemplateEvidence && !template) return null;
  const componentAlternatives = (input.componentReading?.componentResolutions ?? []).map((resolution) => {
    if (resolution.status === "AMBIGUOUS") {
      return `${resolution.sourceForm} has ${resolution.sourceRecordIds.length} source records; all returned records and senses are retained without selecting or aligning one.`;
    }
    if (resolution.status === "UNRESOLVED") {
      return `${resolution.sourceForm} remains unresolved; its source-authored reference does not establish a resolved lexical sense.`;
    }
    return `${resolution.sourceForm} has a resolved source record, but this target-role reading does not align one component sense.`;
  });
  const sourceFacts = bridgeRecordFactsV0_1(input.targetRecord, null, null);

  return Object.freeze({
    status: "SUPPORTED" as const,
    truthLayers: Object.freeze([
      "SOURCE_FACT" as const,
      "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" as const,
    ]),
    relatedForm: null,
    sourceFacts,
    derivedStructure: null,
    functionalHypothesis: Object.freeze({
      status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" as const,
      functionalOperation: "AGENT" as const,
      statement: hasValidatedTemplateEvidence
        ? `Source-bounded target-role interpretation (exploratory): the directly queried Albanian noun ${input.targetFact.form} has source sense ${roleEvidence.sense.senseId} (“${senseMeaning}”) with the exact source-authored sq:Occupations category (category source: w). This category supports an exploratory AGENT reading for this identified target sense. The same target record attributes the ${templateName} template “${template!.expansion}” and the Albanian references ${sourceReferences}; those references do not create a base-side SOURCE_DERIVED_FORM assertion or select a component sense.`
        : `Source-bounded target-role interpretation (exploratory): the directly queried Albanian noun ${input.targetFact.form} has source sense ${roleEvidence.sense.senseId} (“${senseMeaning}”) with the exact source-authored sq:Occupations category (category source: w). This category supports an exploratory AGENT reading for this identified target sense. The source record has no validated role-form template or structured component relation, so this reading does not assert morphology, etymology, a base-side SOURCE_DERIVED_FORM relation, or an embryo meaning.`,
      alternatives: Object.freeze([
        "The source category applies only to the identified target sense; other target senses remain alternatives and are not selected.",
        ...componentAlternatives,
        ...(hasValidatedTemplateEvidence
          ? ["The target-authored template and references remain attributed source evidence; no historical relation, suffix function, suffix law, independent embryo meaning, or Voice semantics is claimed."]
          : ["The absence of a validated component template leaves morphology, etymology, historical relation, suffix function, independent embryo meaning, and Voice semantics unclaimed."]),
      ]),
      basis: Object.freeze([
        "SOURCE_ATTESTED_TARGET_ROLE_CATEGORY",
        "SOURCE_ATTESTED_FINAL_SENSE_CATEGORY",
        ...(hasValidatedTemplateEvidence
          ? [
              isSuffixTemplate ? "TARGET_SOURCE_AUTHORED_SUFFIX_TEMPLATE" : "TARGET_SOURCE_AUTHORED_AF_TEMPLATE",
              "SOURCE_STRUCTURED_ALBANIAN_REFERENCES",
            ]
          : ["TARGET_SOURCE_ROLE_HAS_NO_VALIDATED_COMPONENT_TEMPLATE"]),
      ]),
      claimBoundary: hasValidatedTemplateEvidence
        ? "Exploratory AGENT role for one exact source-identified target sense only. No target-to-base sense alignment, base-side derived-form relation, composition, historical etymology, suffix semantics, embryo function, or pronunciation semantics is asserted."
        : "Exploratory AGENT role for one exact source-identified target sense only. No source component template or base relation is present; no morphology, etymology, composition, historical relation, suffix semantics, embryo function, or pronunciation semantics is asserted.",
    }),
    reasonCodes: Object.freeze([]),
    claimBoundary: "The direct role reading is authorized by the exact source sense category and target identity. Target-authored component references remain separate attributed evidence; IPA and Voice are not used to classify the role.",
  });
}

function normalizedSourceTemplateTextV0_1(value: string): string {
  return value.normalize("NFC").trim().replace(/\s+/gu, " ").toLocaleLowerCase("sq-AL");
}

function hasExactTargetAuthoredAlbanianSuffixEvidenceV0_1(input: Readonly<{
  primary: AlbanianSourceLinkedRecordV0_1;
  related: AlbanianSourceLinkedRecordV0_1;
  comparison: AlbanianSourceLinkedComparisonV0_1 | null;
}>): boolean {
  const comparison = input.comparison;
  if (
    comparison?.status !== "SUPPORTED" ||
    comparison.relation.relation !== "SOURCE_RELATED_FORM" ||
    comparison.relation.primarySourceRecordId !== input.primary.sourceRecordId ||
    comparison.relation.primaryEntryLocator !== input.primary.entryLocator ||
    comparison.relation.relatedSourceRecordId !== input.related.sourceRecordId ||
    comparison.relation.relatedEntryLocator !== input.related.entryLocator ||
    normalizedAlbanianFormV0_1(comparison.relation.relatedForm) !== normalizedAlbanianFormV0_1(input.related.form) ||
    comparison.related?.sourceRecordId !== input.related.sourceRecordId ||
    comparison.related.entryLocator !== input.related.entryLocator ||
    comparison.related.form !== input.related.form
  ) {
    return false;
  }

  const matchingReferences = input.related.etymologyLinks.filter((link) =>
    exactAlbanianSourceReferenceV0_1(link, input.primary.form) &&
    link.sourceForm === comparison.relation.referencedForm &&
    link.reference === comparison.relation.reference,
  );
  const suffixTemplates = input.related.etymologyTemplates.filter((template) => template.name === "suffix");
  if (matchingReferences.length !== 1 || suffixTemplates.length !== 1) return false;

  const template = suffixTemplates[0];
  if (!template) return false;
  const args = template.args;
  const argKeys = Object.keys(args).sort();
  const base = args["2"]?.trim() ?? "";
  const suffix = args["3"]?.trim() ?? "";
  if (
    JSON.stringify(argKeys) !== JSON.stringify(["1", "2", "3"]) ||
    args["1"] !== "sq" ||
    normalizedAlbanianFormV0_1(base) !== normalizedAlbanianFormV0_1(input.primary.form) ||
    suffix.length === 0 ||
    suffix.startsWith("-") ||
    normalizedSourceTemplateTextV0_1(template.expansion) !== normalizedSourceTemplateTextV0_1(`${base} + -${suffix}`)
  ) {
    return false;
  }

  const sourceExplanation = input.related.etymologyText?.trim().replace(/[.!?]+$/u, "") ?? "";
  return sourceExplanation.length > 0 &&
    normalizedSourceTemplateTextV0_1(sourceExplanation) === normalizedSourceTemplateTextV0_1(`${base} + -${suffix}`.replace(/^/u, "From "));
}

function hasExactTargetAuthoredAlbanianReferenceV0_1(input: Readonly<{
  primary: AlbanianSourceLinkedRecordV0_1;
  related: AlbanianSourceLinkedRecordV0_1;
  comparison: AlbanianSourceLinkedComparisonV0_1 | null;
}>): boolean {
  const comparison = input.comparison;
  if (
    comparison?.status !== "SUPPORTED" ||
    comparison.relation.relation !== "TARGET_AUTHORED_ETYMOLOGY_REFERENCE" ||
    comparison.relation.direction !== "RELATED_FORM_TO_PRIMARY_ETYMLOGY_REFERENCE" ||
    comparison.relation.primarySourceRecordId !== input.primary.sourceRecordId ||
    comparison.relation.primaryEntryLocator !== input.primary.entryLocator ||
    comparison.relation.relatedSourceRecordId !== input.related.sourceRecordId ||
    comparison.relation.relatedEntryLocator !== input.related.entryLocator ||
    normalizedAlbanianFormV0_1(comparison.relation.relatedForm) !== normalizedAlbanianFormV0_1(input.related.form) ||
    normalizedAlbanianFormV0_1(comparison.relation.referencedForm ?? "") !== normalizedAlbanianFormV0_1(input.primary.form)
  ) {
    return false;
  }

  const targetReferences = input.related.etymologyLinks.filter((link) =>
    normalizedAlbanianFormV0_1(link.sourceForm) === normalizedAlbanianFormV0_1(input.primary.form),
  );
  return targetReferences.length === 1 &&
    exactAlbanianSourceReferenceV0_1(targetReferences[0]!, input.primary.form) &&
    targetReferences[0]?.sourceForm === comparison.relation.referencedForm &&
    targetReferences[0]?.reference === comparison.relation.reference;
}

function hasExactTargetAuthoredEtymologyReferenceEvidenceV0_1(input: Readonly<{
  primary: AlbanianSourceLinkedRecordV0_1;
  related: AlbanianSourceLinkedRecordV0_1;
  comparison: AlbanianSourceLinkedComparisonV0_1 | null;
}>): boolean {
  const comparison = input.comparison;
  if (
    comparison?.status !== "SUPPORTED" ||
    comparison.relation.relation !== "TARGET_AUTHORED_ETYMOLOGY_REFERENCE" ||
    comparison.relation.direction !== "RELATED_FORM_TO_PRIMARY_ETYMLOGY_REFERENCE" ||
    comparison.relation.primarySourceRecordId !== input.primary.sourceRecordId ||
    comparison.relation.primaryEntryLocator !== input.primary.entryLocator ||
    comparison.relation.relatedSourceRecordId !== input.related.sourceRecordId ||
    comparison.relation.relatedEntryLocator !== input.related.entryLocator ||
    normalizedAlbanianFormV0_1(comparison.relation.relatedForm) !== normalizedAlbanianFormV0_1(input.related.form) ||
    normalizedAlbanianFormV0_1(comparison.relation.referencedForm ?? "") !== normalizedAlbanianFormV0_1(input.primary.form)
  ) {
    return false;
  }

  const targetReferences = input.related.etymologyLinks.filter((link) =>
    normalizedAlbanianFormV0_1(link.sourceForm) === normalizedAlbanianFormV0_1(input.primary.form),
  );
  if (
    targetReferences.length !== 1 ||
    !exactAlbanianSourceReferenceV0_1(targetReferences[0]!, input.primary.form) ||
    targetReferences[0]?.sourceForm !== comparison.relation.referencedForm ||
    targetReferences[0]?.reference !== comparison.relation.reference
  ) {
    return false;
  }

  const templates = input.related.etymologyTemplates.filter((template) => template.name === "af");
  if (templates.length !== 1) return false;
  const template = templates[0];
  if (!template) return false;
  const base = template.args["2"]?.trim() ?? "";
  const otherComponent = template.args["3"]?.trim() ?? "";
  const expansionParts = template.expansion.split(" + ");
  const expansionBase = expansionParts[0]?.trim() ?? "";
  const expansionBaseRemainder = expansionBase.slice(input.primary.form.length).trim();
  const expansionBaseIsExact = normalizedAlbanianFormV0_1(expansionBase) === normalizedAlbanianFormV0_1(input.primary.form) ||
    (normalizedAlbanianFormV0_1(expansionBase.slice(0, input.primary.form.length)) === normalizedAlbanianFormV0_1(input.primary.form) &&
      /^\(.+\)$/u.test(expansionBaseRemainder));
  if (
    template.args["1"] !== "sq" ||
    normalizedAlbanianFormV0_1(base) !== normalizedAlbanianFormV0_1(input.primary.form) ||
    otherComponent.length === 0 ||
    expansionParts.length !== 2 ||
    !expansionBaseIsExact ||
    normalizedSourceTemplateTextV0_1(expansionParts[1] ?? "") !== normalizedSourceTemplateTextV0_1(otherComponent)
  ) {
    return false;
  }

  const sourceExplanation = input.related.etymologyText?.trim().replace(/[.!?]+$/u, "") ?? "";
  return sourceExplanation.length > 0 &&
    normalizedSourceTemplateTextV0_1(sourceExplanation) === normalizedSourceTemplateTextV0_1(`From ${template.expansion}`);
}

function buildAgentFunctionalHypothesisV0_1(input: Readonly<{
  primary: AlbanianSourceLinkedRecordV0_1;
  related: AlbanianSourceLinkedRecordV0_1;
  comparison: AlbanianSourceLinkedComparisonV0_1 | null;
  sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1 | null;
  sourceRelation: AlbanianSourceEvidenceRelationV0_1 | null;
}>): AlbanianFunctionalHypothesisV0_1 | null {
  const directDerivedForm = input.sourceRelation === "SOURCE_DERIVED_FORM";
  const targetAuthoredSuffixRelation = input.sourceRelation === "SOURCE_RELATED_FORM" &&
    hasExactTargetAuthoredAlbanianSuffixEvidenceV0_1(input);
  const targetAuthoredEtymologyReference = input.sourceRelation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE" &&
    hasExactTargetAuthoredEtymologyReferenceEvidenceV0_1(input);
  if (
    (!directDerivedForm && !targetAuthoredSuffixRelation && !targetAuthoredEtymologyReference) ||
    (input.primary.partOfSpeech !== "noun" && input.primary.partOfSpeech !== "verb") ||
    input.related.partOfSpeech !== "noun" ||
    !hasMeaningEvidenceV0_1(input.primary.meaningGlosses) ||
    !hasMeaningEvidenceV0_1(input.related.meaningGlosses)
  ) {
    return null;
  }

  const primaryMeaningSelection = sourceFunctionalMeaningSelectionV0_1({
    record: input.primary,
    comparison: input.comparison,
    sourceRelationAssertion: input.sourceRelationAssertion,
  });
  if (primaryMeaningSelection.authority === "SOURCE_SENSE_UNVERIFIED" ||
    primaryMeaningSelection.selectedGlosses.length === 0) {
    return null;
  }

  const sourceSenseAgentEvidence = input.comparison?.status === "SUPPORTED"
    ? qualifyingSourceSenseAgentEvidenceV0_1(input.related)
    : null;
  const meaningfulTargetSenses = (input.related.sourceSenses ?? []).filter((sense) =>
    sense.glosses.some((gloss) => gloss.trim().length > 0),
  );
  if (
    (targetAuthoredSuffixRelation && !sourceSenseAgentEvidence) ||
    ((targetAuthoredSuffixRelation || targetAuthoredEtymologyReference) &&
      (meaningfulTargetSenses.length !== 1 || !meaningfulTargetSenses[0]?.senseId ||
        (sourceSenseAgentEvidence && sourceSenseAgentEvidence.sense.senseId !== meaningfulTargetSenses[0]?.senseId)))
  ) {
    return null;
  }
  const existingWhitelistedAgentGloss = input.related.meaningGlosses.some((gloss) =>
    /\b(?:fisher(?:man|woman)?|angler|farmer|hunter|seller|singer|trader|worker|teacher|driver|operator|professional|practitioner|stableman|ostler)\b/iu.test(gloss),
  );
  if (
    !sourceSenseAgentEvidence &&
    !(directDerivedForm && existingWhitelistedAgentGloss) &&
    !(targetAuthoredEtymologyReference && existingWhitelistedAgentGloss)
  ) return null;

  const primaryMeaning = primaryMeaningSelection.selectedGlosses.join("; ");
  const relatedMeaning = input.related.meaningGlosses.join("; ");
  const functionalMeaning = sourceSenseAgentEvidence?.sense.glosses.join("; ") ?? relatedMeaning;
  const relatedHasSourceIpa = input.related.pronunciationVariants.some((variant) => variant.rawIpa !== null);
  const targetSuffixTemplate = input.related.etymologyTemplates.find((template) => template.name === "suffix");
  const targetAuthoredTemplate = input.related.etymologyTemplates.find((template) => template.name === "af");
  const categoryBackedStatement = sourceSenseAgentEvidence
    ? ` The final source sense (“${functionalMeaning}”) carries the exact source-authored sq:Occupations category, with its sense identity preserved; the category is evidence for this lexical sense only, not for every use of the suffix or for an independent semantic law.`
    : "";
  const primaryMeaningScopeStatement = primaryMeaningSelection.authority === "SOURCE_SENSE_VERIFIED"
    ? ` The selected primary source sense is ${primaryMeaningSelection.selectedSenses[0]?.senseId ?? "Null"} at ordinal ${primaryMeaningSelection.selectedSenses[0]?.sourceSenseOrdinal ?? "Null"}; other primary senses are not used for this functional reading.`
    : primaryMeaningSelection.authority === "SOURCE_RECORD_SCOPED"
    ? " The primary relation is source-record-scoped; no individual primary source sense is selected."
    : " No individual primary source sense is selected because the available payload does not establish sense ownership.";
  const statement = targetAuthoredEtymologyReference && targetAuthoredTemplate
    ? `Source-bounded functional operation AGENT (exploratory): the directly queried target record ${input.related.form} (“${relatedMeaning}”) is linked to the resolved Albanian base record ${input.primary.form} (“${primaryMeaning}”) only by its own exact source-authored etymology reference ${input.comparison?.relation.reference ?? "Null"} and template ${targetAuthoredTemplate.expansion}. The identified target sense (“${functionalMeaning}”)${sourceSenseAgentEvidence ? " carries the exact source-authored sq:Occupations category" : " matches the existing bounded human-role source-gloss qualification"}. The target record does not create a base-side SOURCE_DERIVED_FORM assertion; this reading does not infer one, resolve the remaining template component, or establish a suffix rule.${primaryMeaningScopeStatement} It is an exploratory AGENT reading for this source-qualified target sense only; no embryo meaning is claimed.`
    : targetAuthoredSuffixRelation && targetSuffixTemplate
    ? `Source-bounded functional operation AGENT (exploratory): the base source record lists ${input.related.form} (“${relatedMeaning}”) as SOURCE_RELATED_FORM of ${input.primary.form} (“${primaryMeaning}”), not as a base-side derived-form link. The exact target record separately cites ${input.comparison?.relation.reference ?? "Null"} and attributes the template ${targetSuffixTemplate.expansion}; its uniquely identified source sense (“${functionalMeaning}”) carries sq:Occupations. The product models AGENT for this source-qualified target sense while preserving the source relation label.${primaryMeaningScopeStatement} The attributed template is not independent proof of morphology, history, or a universal suffix rule, and no embryo meaning is claimed.`
    : `Source-bounded functional operation AGENT (exploratory): the source lists ${input.related.form} as a derived form of ${input.primary.form}; its glosses identify ${input.primary.form} as “${primaryMeaning}” and ${input.related.form} as “${relatedMeaning}”. The product preserves AGENT as an exploratory label for the related agent or profession gloss and this source-derived link; it does not assign an entity, resource, or other semantic role to the primary word beyond its source gloss.${categoryBackedStatement}${primaryMeaningScopeStatement} This is a source-bounded product hypothesis, not proof of morphology, etymology, causation, or universal Voice semantics.`;
  return Object.freeze({
    functionalOperation: "AGENT" as const,
    statement,
    basis: Object.freeze([
      "SOURCE_ATTESTED_PRIMARY_MEANING",
      "SOURCE_ATTESTED_AGENT_MEANING",
      ...(targetAuthoredEtymologyReference
        ? ["TARGET_SOURCE_AUTHORED_ETYMOLOGY_REFERENCE", "SOURCE_STRUCTURED_ALBANIAN_REFERENCE"]
        : targetAuthoredSuffixRelation
        ? ["SOURCE_RELATED_FORM_LINK", "TARGET_SOURCE_AUTHORED_SUFFIX_TEMPLATE", "SOURCE_STRUCTURED_ALBANIAN_REFERENCE"]
        : ["SOURCE_DERIVED_FORM_LINK"]),
      ...(sourceSenseAgentEvidence ? ["SOURCE_ATTESTED_FINAL_SENSE_CATEGORY"] : []),
    ]),
    alternatives: Object.freeze([
      ...sourceFunctionalSenseAlternativeTextV0_1(input.primary.form, primaryMeaningSelection.alternativeSenses),
      ...(targetAuthoredEtymologyReference
        ? [
            "The target record supplies an etymology reference, not a base-side derived-form edge; no direction stronger than that source attribution is claimed.",
            "The source-authored template's remaining component is not independently resolved and supports no suffix law or embryo meaning.",
          ]
        : targetAuthoredSuffixRelation
        ? [
            "The base record labels this as a related form; only the target record attributes the source reference and suffix template, and that attribution is not independent proof of morphology.",
            "The exact source category supports this identified lexical sense only; it establishes no universal suffix rule or independent embryo meaning.",
          ]
        : [
            "The source-derived link is not a complete morphological or etymological analysis.",
            "The profession gloss may describe an occupation without establishing a universal semantic operation.",
          ]),
      relatedHasSourceIpa
        ? "The related source IPA and computed Voice path are phonological observations and may have no semantic force."
        : "The related record has no source IPA in this snapshot, so no Voice or phonological force is claimed.",
    ]),
  });
}

export function buildAlbanianFunctionalMeaningBridgeV0_1(input: Readonly<{
  primary: AlbanianSourceLinkedRecordV0_1;
  comparison: AlbanianSourceLinkedComparisonV0_1 | null;
  related?: AlbanianSourceLinkedRecordV0_1 | null;
  sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1 | null;
  sourceRelation?: AlbanianSourceEvidenceRelationV0_1 | null;
}>): AlbanianFunctionalMeaningBridgeV0_1 {
  const related = input.related ?? input.comparison?.related ?? null;
  const sourceRelation = input.sourceRelation ?? input.comparison?.relation.relation ?? null;
  const sourceFacts = bridgeRecordFactsV0_1(input.primary, related, input.comparison);
  const derivedStructure = input.comparison ? bridgeDerivedStructureV0_1(input.comparison) : null;
  const reasons: string[] = [];
  const agentFunctionalHypothesis = related
    ? buildAgentFunctionalHypothesisV0_1({
        primary: input.primary,
        related,
        comparison: input.comparison,
        sourceRelationAssertion: input.sourceRelationAssertion,
        sourceRelation,
      })
    : null;

  if (!agentFunctionalHypothesis && (!input.comparison || input.comparison.status !== "SUPPORTED" || related === null)) {
    reasons.push("SOURCE_LINKED_RELATION_NOT_SUPPORTED");
  }
  if (related !== null && related.meaningGlosses.length === 0) {
    reasons.push("RELATED_MEANING_EVIDENCE_MISSING");
  }
  if (!hasMeaningEvidenceV0_1(input.primary.meaningGlosses)) {
    reasons.push("PRIMARY_MEANING_EVIDENCE_MISSING");
  }
  if (!agentFunctionalHypothesis && related !== null && !related.etymologyText?.trim()) {
    reasons.push("SOURCE_AUTHORED_FUNCTIONAL_EXPLANATION_MISSING");
  }
  const entityToAttributedPropertyHypothesis = related && input.comparison && sourceRelation !== "TARGET_AUTHORED_ETYMOLOGY_REFERENCE"
    ? buildEntityToAttributedPropertyHypothesisV0_1({
        comparison: input.comparison,
        primary: input.comparison.primary,
        related,
        sourceRelationAssertion: input.sourceRelationAssertion,
      })
    : null;
  if (derivedStructure === null && entityToAttributedPropertyHypothesis === null && !agentFunctionalHypothesis) {
    reasons.push("DERIVED_STRUCTURE_NOT_SUPPORTED_FOR_BOTH_RECORDS");
  }
  if (reasons.length > 0) {
    return nullFunctionalMeaningBridgeV0_1({
      relatedForm: related?.form ?? input.comparison?.relation.relatedForm ?? null,
      sourceFacts,
      derivedStructure,
      reasonCodes: Object.freeze([...new Set(reasons)]),
    });
  }

  const targetAuthoredReferenceIsExact = related && sourceRelation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE"
    ? hasExactTargetAuthoredAlbanianReferenceV0_1({
        primary: input.comparison?.primary ?? input.primary,
        related,
        comparison: input.comparison,
      })
    : sourceRelation !== "TARGET_AUTHORED_ETYMOLOGY_REFERENCE";
  const directionalHypothesis = related && targetAuthoredReferenceIsExact
    ? buildDirectionalFunctionalHypothesisV0_1({
        primary: input.comparison?.primary ?? input.primary,
        related,
        comparison: input.comparison,
        sourceRelationAssertion: input.sourceRelationAssertion,
      })
    : null;
  const functionalHypothesis = directionalHypothesis ?? entityToAttributedPropertyHypothesis ?? agentFunctionalHypothesis;
  if (!functionalHypothesis) {
    return nullFunctionalMeaningBridgeV0_1({
      relatedForm: related?.form ?? input.comparison?.relation.relatedForm ?? null,
      sourceFacts,
      derivedStructure,
      reasonCodes: ["FUNCTIONAL_OPERATION_NOT_SUPPORTED"],
    });
  }

  return Object.freeze({
    status: "SUPPORTED",
    truthLayers: Object.freeze([
      "SOURCE_FACT",
      ...(derivedStructure ? ["DERIVED_STRUCTURE" as const] : []),
      "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
    ] as const satisfies readonly AlbanianFunctionalMeaningBridgeTruthLayerV0_1[]),
    relatedForm: related?.form ?? null,
    sourceFacts,
    derivedStructure,
    functionalHypothesis: Object.freeze({
      status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" as const,
      functionalOperation: functionalHypothesis.functionalOperation,
      statement: functionalHypothesis.statement,
      alternatives: functionalHypothesis.alternatives,
      basis: functionalHypothesis.basis,
      claimBoundary: "Exploratory product interpretation only; source-authored explanation remains attributed evidence and is not engine-proven morphology, etymology, causation, or universal Voice meaning.",
    }),
    reasonCodes: Object.freeze([]),
    claimBoundary: "The four truth layers are kept separate: source facts, derived structure, an exploratory functional prompt, and explicit alternatives/limits. No historical or semantic authority is promoted.",
  });
}

function buildIntegratedFunctionalReadingInterpretationV0_1(
  functionalMeaningBridge: AlbanianFunctionalMeaningBridgeV0_1,
): AlbanianLexicalReadingV0_1["interpretation"] {
  const hypothesis = functionalMeaningBridge.functionalHypothesis;
  if (
    functionalMeaningBridge.status !== "SUPPORTED" ||
    hypothesis.status !== "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" ||
    hypothesis.statement === null
  ) {
    return Object.freeze({
      status: "UNKNOWN_OR_NULL" as const,
      statement: null,
      alternatives: Object.freeze([]),
      basis: Object.freeze([]),
      claimBoundary: "The available source evidence does not authorize a bounded product interpretation; Null is preserved.",
    });
  }

  return Object.freeze({
    status: "EXPLORATORY_ZHEJI_READING" as const,
    statement: `Integrated source-bounded functional reading (exploratory): ${hypothesis.statement} The source-bounded bridge is presented alongside the source facts and descriptive structural observations; independent functional meaning for any structural embryo remains Unknown / Null.`,
    alternatives: Object.freeze([
      ...hypothesis.alternatives,
      "Other evaluated source-linked candidates remain inspectable; interpretation remains with the user.",
    ]),
    basis: Object.freeze([
      "SOURCE_ATTESTED_FUNCTIONAL_BRIDGE",
      ...hypothesis.basis,
      "STRUCTURAL_EMBRYO_FUNCTION_REMAINS_UNKNOWN_OR_NULL",
    ]),
    claimBoundary: "Integrated exploratory product reading only; source facts, derived structure and functional hypothesis remain separate. No independent embryo function, morphology, etymology, causation, historical origin, or universal Voice semantics is claimed.",
  });
}

const FIVE_WINDOWS_LANGUAGE_NAMES_V0_1: Readonly<Record<string, string>> = Object.freeze({
  "fa-cls": "Classical Persian",
  it: "Italian",
  "la-vul": "Vulgar Latin",
  ota: "Ottoman Turkish",
  la: "Latin",
});

function languageNameFromTemplateV0_1(
  template: AlbanianKaikkiExactLexicalSourceEtymologyTemplateV0_1 | null,
): string | null {
  if (!template) return null;
  const languageCode = template.args["2"]?.trim().toLocaleLowerCase("en-US") ?? "";
  if (FIVE_WINDOWS_LANGUAGE_NAMES_V0_1[languageCode]) {
    return FIVE_WINDOWS_LANGUAGE_NAMES_V0_1[languageCode];
  }
  const languageMatch = /^[A-Za-z]+(?:[ -][A-Za-z]+)*/u.exec(template.expansion.trim());
  return languageMatch?.[0] ?? null;
}

function projectFiveWindowsRecordV0_1(
  fact: AlbanianKaikkiExactLexicalSourceFactV0_1,
): AlbanianFiveWindowsRecordV0_1 {
  const etymologyText = fact.etymologyText?.trim() || null;
  const etymologyLinks = Object.freeze([...(fact.etymologyLinks ?? [])]);
  const etymologyTemplates = Object.freeze([...(fact.etymologyTemplates ?? [])]);
  const borrowingTemplate = etymologyTemplates.find((template) => template.name === "bor+") ?? null;
  const hasBorrowingEvidence = Boolean(borrowingTemplate) || /^Borrowed from\b/iu.test(etymologyText ?? "");
  const hasAlbanianReference = etymologyLinks.some((link) => /#Albanian$/u.test(link.reference));
  const hasInternalFormationEvidence = hasAlbanianReference && (
    etymologyTemplates.some((template) => template.name === "af") ||
    /^From\b/iu.test(etymologyText ?? "")
  );
  const classification: AlbanianFiveWindowsClassificationV0_1 = hasBorrowingEvidence
    ? "SOURCE_ATTRIBUTED_BORROWING"
    : hasInternalFormationEvidence
      ? "ALBANIAN_INTERNAL_FORMATION"
      : "UNKNOWN_OR_NULL";
  const ultimateTemplate = etymologyTemplates.find((template) =>
    template.name === "der" && template.args["2"] !== undefined && template.args["2"] !== "sq",
  ) ?? null;

  return Object.freeze({
    sourceRecordId: fact.sourceRecordId,
    entryLocator: fact.entryLocator,
    physicalRecordOrdinal: fact.physicalRecordOrdinal,
    form: fact.form,
    partOfSpeech: fact.partOfSpeech,
    meaningGlosses: distinctGlossesV0_1([fact]),
    ipaObservations: Object.freeze(fact.ipaObservations.map((observation) => Object.freeze({
      soundIndex: observation.soundIndex,
      ipa: observation.ipa,
      tags: Object.freeze([...observation.tags]),
    }))),
    sourceIpaSevenVoiceAnalyses: projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(fact),
    etymologyText,
    etymologyLinks,
    etymologyTemplates,
    classification,
    borrowedFromLanguage: hasBorrowingEvidence
      ? languageNameFromTemplateV0_1(borrowingTemplate)
      : null,
    ultimateSourceLanguage: hasBorrowingEvidence
      ? languageNameFromTemplateV0_1(ultimateTemplate)
      : null,
    usageNotes: Object.freeze([]),
  });
}

function fiveWindowsMemberFromResultV0_1(
  form: string,
  result: AlbanianKaikkiExactLexicalSourceLookupResultV0_1,
): AlbanianFiveWindowsMemberV0_1 {
  if (result.status === "MATCHES_FOUND") {
    return Object.freeze({
      form,
      status: "MATCHES_FOUND",
      records: Object.freeze(result.facts.map(projectFiveWindowsRecordV0_1)),
      reasonCodes: Object.freeze([]),
    });
  }
  return Object.freeze({
    form,
    status: result.status,
    records: Object.freeze([]),
    reasonCodes: Object.freeze([result.reasonCode]),
  });
}

async function buildFiveWindowsComparisonV0_1(input: Readonly<{
  word: string;
  facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
  sourceStatus: AlbanianKaikkiExactLexicalSourceStatusV0_1;
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1;
}>): Promise<AlbanianFiveWindowsComparisonV0_1 | null> {
  const queryForm = normalizedAlbanianFormV0_1(input.word);
  if (!ALBANIAN_FIVE_WINDOWS_FORMS_V0_1.some((form) => normalizedAlbanianFormV0_1(form) === queryForm)) {
    return null;
  }
  if (input.sourceStatus.status === "NOT_QUERIED") return null;

  const unavailableResult: Extract<AlbanianKaikkiExactLexicalSourceLookupResultV0_1, { status: "UNAVAILABLE" }> | null = input.sourceStatus.status === "UNAVAILABLE"
    ? Object.freeze({
        status: "UNAVAILABLE" as const,
        queryForm: input.sourceStatus.queryForm,
        facts: Object.freeze([]) as readonly [],
        reasonCode: (input.sourceStatus.reasonCode ?? "ALBANIAN_SOURCE_RECORD_FAILURE") as Extract<AlbanianKaikkiExactLexicalSourceLookupResultV0_1, { status: "UNAVAILABLE" }>['reasonCode'],
      })
    : null;
  const members = await Promise.all(ALBANIAN_FIVE_WINDOWS_FORMS_V0_1.map(async (form) => {
    if (normalizedAlbanianFormV0_1(form) === queryForm) {
      if (input.sourceStatus.status === "MATCHES_FOUND") {
        return fiveWindowsMemberFromResultV0_1(form, Object.freeze({
          status: "MATCHES_FOUND" as const,
          queryForm: input.sourceStatus.queryForm ?? form,
          facts: input.facts,
          reasonCode: null,
        }));
      }
      return fiveWindowsMemberFromResultV0_1(form, Object.freeze({
        status: input.sourceStatus.status,
        queryForm: input.sourceStatus.queryForm,
        facts: Object.freeze([]) as readonly [],
        reasonCode: input.sourceStatus.reasonCode,
      }) as unknown as AlbanianKaikkiExactLexicalSourceLookupResultV0_1);
    }
    if (unavailableResult) return fiveWindowsMemberFromResultV0_1(form, unavailableResult);
    try {
      return fiveWindowsMemberFromResultV0_1(form, await input.provider.query(form));
    } catch {
      return Object.freeze({
        form,
        status: "UNAVAILABLE" as const,
        records: Object.freeze([]),
        reasonCodes: Object.freeze(["ALBANIAN_SOURCE_RECORD_FAILURE"]),
      });
    }
  }));

  return Object.freeze({
    comparisonId: "FIVE_WINDOWS",
    queryForm: input.word,
    members: Object.freeze(members),
    summary: "This bounded comparison keeps five configured Albanian window expressions in source order. Source-authored formation or borrowing labels are shown only when the exact source record carries matching evidence.",
    alternatives: Object.freeze([
      "Source-authored etymology is attributed evidence, not independent historical proof.",
      "Usage and register tags are not carried by the current exact-source contract; Unknown / Null is preserved.",
      "IPA and Seven-Voices observations remain descriptive and separate from formation or borrowing classification.",
      "The five configured expressions are a bounded comparison set, not a claim of synonymy or universal interchangeability.",
    ]),
    claimBoundary: "Curated source-linked comparison only; no synonymy, universal interchangeability, historical proof, or Seven-Voices semantic claim.",
  });
}

function buildAlbanianFunctionalFamilyReadingV0_1(input: Readonly<{
  primary: AlbanianSourceLinkedRecordV0_1;
  uniquePrimaryRecord: boolean;
  sourceStatus: AlbanianKaikkiExactLexicalSourceStatusV0_1;
  candidates: readonly AlbanianRelatedCandidateEvaluationV0_1[];
  uniqueRelatedRecords: readonly boolean[];
}>): AlbanianFunctionalFamilyReadingV0_1 | null {
  const primarySenses = (input.primary.sourceSenses ?? []).filter((sense) =>
    sense.senseId && hasMeaningEvidenceV0_1(sense.glosses),
  );
  if (
    input.sourceStatus.status !== "MATCHES_FOUND" ||
    !input.uniquePrimaryRecord ||
    !input.primary.sourceRecordId || !input.primary.entryLocator ||
    !hasMeaningEvidenceV0_1(input.primary.meaningGlosses) ||
    primarySenses.length !== 1 || input.primary.sourceSenses?.length !== 1
  ) return null;

  // A family is a projection of existing bridges, never another AGENT classifier.
  if (input.candidates.some((candidate) =>
    candidate.sourceRelation === "SOURCE_DERIVED_FORM" &&
    candidate.functionalMeaningBridge.status === "SUPPORTED" &&
    candidate.functionalMeaningBridge.functionalHypothesis.functionalOperation !== "AGENT",
  )) return null;

  const formCounts = new Map<string, number>();
  for (const candidate of input.candidates) {
    if (candidate.sourceRelation !== "SOURCE_DERIVED_FORM") continue;
    const form = normalizedAlbanianFormV0_1(candidate.relatedForm);
    formCounts.set(form, (formCounts.get(form) ?? 0) + 1);
  }

  const members: AlbanianFunctionalFamilyReadingV0_1["members"][number][] = [];
  input.candidates.forEach((candidate, index) => {
    const comparison = candidate.sourceLinkedComparison;
    const bridge = candidate.functionalMeaningBridge;
    const related = comparison.related;
    const bridgeFacts = bridge.sourceFacts;
    const meaningfulSenses = (related?.sourceSenses ?? []).filter((sense) =>
      sense.senseId && hasMeaningEvidenceV0_1(sense.glosses),
    );
    if (
      candidate.sourceRelation !== "SOURCE_DERIVED_FORM" ||
      candidate.resolution !== "RESOLVED" || !input.uniqueRelatedRecords[index] ||
      (formCounts.get(normalizedAlbanianFormV0_1(candidate.relatedForm)) ?? 0) !== 1 ||
      comparison.status !== "SUPPORTED" || comparison.relation.relation !== "SOURCE_DERIVED_FORM" ||
      comparison.relation.direction !== "RELATED_FORM_TO_PRIMARY_ETYMLOGY_REFERENCE" ||
      comparison.relation.primarySourceRecordId !== input.primary.sourceRecordId ||
      comparison.relation.primaryEntryLocator !== input.primary.entryLocator ||
      comparison.relation.relatedSourceRecordId !== related?.sourceRecordId ||
      comparison.relation.relatedEntryLocator !== related?.entryLocator ||
      normalizedAlbanianFormV0_1(comparison.relation.relatedForm) !== normalizedAlbanianFormV0_1(candidate.relatedForm) ||
      comparison.primary.sourceRecordId !== input.primary.sourceRecordId ||
      bridge.status !== "SUPPORTED" ||
      bridge.functionalHypothesis.status !== "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" ||
      bridge.functionalHypothesis.functionalOperation !== "AGENT" ||
      !bridge.functionalHypothesis.basis.includes("SOURCE_DERIVED_FORM_LINK") ||
      bridgeFacts?.primary.sourceRecordId !== input.primary.sourceRecordId ||
      bridgeFacts.primary.entryLocator !== input.primary.entryLocator ||
      bridgeFacts.related?.sourceRecordId !== related?.sourceRecordId ||
      bridgeFacts.related?.entryLocator !== related?.entryLocator ||
      related?.partOfSpeech !== "noun" || !related.sourceRecordId || !related.entryLocator ||
      !hasMeaningEvidenceV0_1(related.meaningGlosses) ||
      meaningfulSenses.length !== 1 || related.sourceSenses?.length !== 1 ||
      meaningfulSenses[0]?.senseId !== bridgeFacts.related?.sourceSenses[0]?.senseId
    ) return;
    members.push(Object.freeze({
      form: related.form,
      sourceRecordId: related.sourceRecordId,
      entryLocator: related.entryLocator,
      senseId: meaningfulSenses[0]!.senseId!,
      meaningGlosses: Object.freeze([...meaningfulSenses[0]!.glosses]),
      sourceRelation: "SOURCE_DERIVED_FORM" as const,
      sourceComparisonStatus: "SUPPORTED" as const,
      functionalBridgeStatus: "SUPPORTED" as const,
      evidenceBasis: bridge.functionalHypothesis.basis,
    }));
  });
  if (members.length < 2) return null;

  const primarySense = primarySenses[0]!;
  const primaryMeaning = primarySense.glosses.join("; ");
  const memberMeanings = members.map((member) =>
    `${member.form} (“${member.meaningGlosses.join("; ")}”)`,
  ).join("; ");
  return Object.freeze({
    status: "EXPLORATORY_FUNCTIONAL_FAMILY" as const,
    functionalOperation: "AGENT" as const,
    primary: Object.freeze({
      form: input.primary.form,
      sourceRecordId: input.primary.sourceRecordId,
      entryLocator: input.primary.entryLocator,
      senseId: primarySense.senseId!,
      meaningGlosses: Object.freeze([...primarySense.glosses]),
    }),
    members: Object.freeze(members),
    statement: `The frozen Kaikki Albanian source attests ${input.primary.form} as “${primaryMeaning}” and lists these derived forms in source order: ${memberMeanings}. Each listed relation independently supports an exploratory AGENT reading under the existing source gates.`,
    alternatives: Object.freeze([
      "Other source-linked forms may remain unresolved or support no functional operation.",
      "These observations come from one frozen source and do not establish independent corroboration or a shared embryo meaning.",
    ]),
    claimBoundary: "A source-bounded family of existing exploratory AGENT bridges, not a new AGENT rule, a suffix law, historical proof, or a uniquely established interpretation.",
    noSingleWinner: true,
    userDecisionPosture: "user_decides" as const,
  });
}

function nullSenseAlignedLexicalRoleEvidenceV0_1(
  reasonCodes: readonly string[],
  targetSourceRecordId: string | null = null,
): AlbanianSenseAlignedLexicalRoleEvidenceV0_1 {
  return Object.freeze({
    schemaVersion: ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_SCHEMA_V0_1,
    status: "NULL",
    targetSourceRecordId,
    candidates: Object.freeze([]),
    reasonCodes: Object.freeze([...reasonCodes]),
    alternatives: ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_ALTERNATIVES_V0_1,
    lineageIndependence: ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_LINEAGE_STATUS_V0_1,
    functionalOperation: null,
    noSingleWinner: true,
    userDecisionPosture: "user_decides",
    claimBoundary: ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_CLAIM_BOUNDARY_V0_1,
  });
}

async function buildAlbanianSenseAlignedLexicalRoleEvidenceV0_1(input: Readonly<{
  word: string;
  facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
  sourceStatus: AlbanianKaikkiExactLexicalSourceStatusV0_1;
  albanetSourceAdapter: AlbaNetSourceFamilyAdapterV0_1 | null;
}>): Promise<AlbanianSenseAlignedLexicalRoleEvidenceV0_1> {
  if (input.sourceStatus.status !== "MATCHES_FOUND") {
    return nullSenseAlignedLexicalRoleEvidenceV0_1([
      input.sourceStatus.reasonCode ?? "KAIKKI_TARGET_SOURCE_NOT_AVAILABLE",
    ]);
  }
  if (!input.albanetSourceAdapter) {
    return nullSenseAlignedLexicalRoleEvidenceV0_1(["ALBANET_SOURCE_ADAPTER_UNAVAILABLE"]);
  }

  const matchingTargetFacts = input.facts.filter((fact) =>
    fact.language === "Albanian" && fact.languageCode === "sq" &&
    normalizeAlbaNetLemmaV0_1(fact.form) === normalizeAlbaNetLemmaV0_1(input.word) &&
    fact.partOfSpeech !== "name",
  );
  if (matchingTargetFacts.length !== 1) {
    return nullSenseAlignedLexicalRoleEvidenceV0_1([
      matchingTargetFacts.length === 0
        ? "KAIKKI_TARGET_RECORD_NOT_FOUND"
        : "KAIKKI_TARGET_RECORD_IDENTITY_AMBIGUOUS",
    ]);
  }
  const target = matchingTargetFacts[0]!;
  if (input.facts.filter((fact) => fact.sourceRecordId === target.sourceRecordId).length !== 1) {
    return nullSenseAlignedLexicalRoleEvidenceV0_1(
      ["KAIKKI_TARGET_RECORD_IDENTITY_DUPLICATE"],
      target.sourceRecordId,
    );
  }
  if (
    target.sourceSnapshot.sourceFamilyId !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1 ||
    target.sourceSnapshot.sha256 !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1 ||
    target.sourceSnapshot.bytes !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1
  ) {
    return nullSenseAlignedLexicalRoleEvidenceV0_1(
      ["KAIKKI_SOURCE_IDENTITY_UNVERIFIED"],
      target.sourceRecordId,
    );
  }

  type PendingCandidate = Readonly<{
    sourceSenseOrdinal: number;
    sourceSenseId: string | null;
    glosses: readonly string[];
    synonymOrdinal: number | null;
    synonym: string | null;
    preflightReason: string | null;
  }>;
  const pendingCandidates: PendingCandidate[] = target.senses.flatMap<PendingCandidate>((sense, sourceSenseOrdinal) => {
    const synonyms = sense.synonyms ?? [];
    const sourceSenseId = sense.senseId;
    const senseIdentityCount = sourceSenseId
      ? target.senses.filter((candidate) => candidate.senseId === sourceSenseId).length
      : 0;
    if (synonyms.length === 0) {
      return [Object.freeze({
        sourceSenseOrdinal,
        sourceSenseId,
        glosses: Object.freeze([...sense.glosses]),
        synonymOrdinal: null,
        synonym: null,
        preflightReason: senseIdentityCount === 1
          ? "SOURCE_SENSE_SYNONYM_MISSING"
          : sourceSenseId ? "SOURCE_SENSE_IDENTITY_AMBIGUOUS" : "SOURCE_SENSE_IDENTITY_MISSING",
      })];
    }
    return synonyms.map((synonym, synonymOrdinal) => {
      const sameSenseOccurrences = synonyms.filter((candidate) =>
        normalizeAlbaNetLemmaV0_1(candidate) === normalizeAlbaNetLemmaV0_1(synonym),
      ).length;
      const ownerCount = target.senses.filter((candidate) =>
        (candidate.synonyms ?? []).some((candidateSynonym) =>
          normalizeAlbaNetLemmaV0_1(candidateSynonym) === normalizeAlbaNetLemmaV0_1(synonym),
        ),
      ).length;
      const preflightReason = !sourceSenseId
        ? "SOURCE_SENSE_IDENTITY_MISSING"
        : senseIdentityCount !== 1
          ? "SOURCE_SENSE_IDENTITY_AMBIGUOUS"
          : sameSenseOccurrences !== 1
            ? "SOURCE_SENSE_SYNONYM_DUPLICATE"
            : ownerCount !== 1
              ? "SOURCE_SYNONYM_SENSE_OWNERSHIP_AMBIGUOUS"
              : null;
      return Object.freeze({
        sourceSenseOrdinal,
        sourceSenseId,
        glosses: Object.freeze([...sense.glosses]),
        synonymOrdinal,
        synonym,
        preflightReason,
      });
    });
  });
  if (pendingCandidates.length === 0) {
    return nullSenseAlignedLexicalRoleEvidenceV0_1(
      ["SOURCE_SENSES_NOT_AVAILABLE"],
      target.sourceRecordId,
    );
  }

  const candidates = await Promise.all(pendingCandidates.map(async (pending) => {
    const sourceFact = Object.freeze({
      sourceRecordId: target.sourceRecordId,
      entryLocator: target.entryLocator,
      sourceFamilyId: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
      sourceUrl: ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
      sourceSha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
      sourceBytes: ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
      form: target.form,
      sourceSenseOrdinal: pending.sourceSenseOrdinal,
      sourceSenseId: pending.sourceSenseId,
      glosses: pending.glosses,
      synonymOrdinal: pending.synonymOrdinal,
      synonym: pending.synonym,
    });
    const unresolved = (
      reason: string,
      crossSourceFact: AlbanianSenseAlignedLexicalRoleEvidenceV0_1["candidates"][number]["crossSourceFact"] = null,
    ) => Object.freeze({
      sourceFact,
      crossSourceFact,
      inference: Object.freeze({
        status: "UNKNOWN_OR_NULL" as const,
        roleLabel: null,
        predicateId: null,
        statement: null,
      }),
      functionalOperation: null,
      reasonCodes: Object.freeze([reason]),
    });

    if (pending.preflightReason) return unresolved(pending.preflightReason);
    if (pending.synonym === null) return unresolved("SOURCE_SENSE_SYNONYM_MISSING");

    let sourceLemmaRecordCount: number;
    try {
      sourceLemmaRecordCount = input.albanetSourceAdapter!.getLemmaRecords(pending.synonym).length;
    } catch {
      return unresolved("ALBANET_ADAPTER_QUERY_FAILED");
    }
    if (sourceLemmaRecordCount === 0) {
      return unresolved("ALBANET_LEMMA_NOT_FOUND_OR_DEFINITION_MISSING");
    }
    if (sourceLemmaRecordCount !== 1) {
      return unresolved("ALBANET_LEMMA_SYNSET_AMBIGUOUS");
    }

    let adapterResult: GenericFunctionalWitnessSourceAdapterResultV1;
    try {
      adapterResult = input.albanetSourceAdapter!.query({
        schemaVersion: "open-instrument.generic-functional-witness-discovery.v1",
        embryo: pending.synonym,
        voicePath: Object.freeze([]),
        queryNormalization: "EXACT_NFC",
      });
    } catch {
      return unresolved("ALBANET_ADAPTER_QUERY_FAILED");
    }
    if (!adapterResult.ok) return unresolved("ALBANET_ADAPTER_QUERY_FAILED");
    if (adapterResult.records.length === 0) {
      return unresolved("ALBANET_LEMMA_NOT_FOUND_OR_DEFINITION_MISSING");
    }
    if (adapterResult.records.length !== 1) {
      return unresolved("ALBANET_LEMMA_SYNSET_AMBIGUOUS");
    }

    const record = adapterResult.records[0]!;
    const provenance = record.sourceProvenance;
    const details = record.sourceDetails;
    const validAlbaNetIdentity = Boolean(
      pending.synonym && record.queryForm === pending.synonym &&
      record.evidenceFamily === "lexical_dictionary" && record.language === "Albanian" &&
      record.sourceFormNormalization === "EXACT_PRESERVED" &&
      normalizeAlbaNetLemmaV0_1(record.sourceForm) === normalizeAlbaNetLemmaV0_1(pending.synonym) &&
      record.sourceId === `${ALBANET_SOURCE_FAMILY_ID_V0_1}:${details?.synsetId}:lemma=${encodeURIComponent(record.sourceForm)}` &&
      record.attestationTruth === "fact" && record.sourceStatus === "research_candidate" &&
      provenance?.sourceRecordId === record.sourceId &&
      provenance.sourceTraditionId === ALBANET_SOURCE_FAMILY_ID_V0_1 &&
      provenance.sourceTitle === ALBANET_SOURCE_TITLE_V0_1 &&
      provenance.sourceDateOrVersion === `omw-data ${ALBANET_SOURCE_REVISION_V0_1}` &&
      provenance.sourceUrlOrArchiveRef === ALBANET_SOURCE_REPOSITORY_V0_1 &&
      provenance.sourceHashOrArchiveHash === `sha256:${ALBANET_SOURCE_FILE_SHA256_V0_1}` &&
      provenance.entryLocator === record.citationRefs[1] &&
      record.citationRefs[0] === ALBANET_SOURCE_REPOSITORY_V0_1 &&
      details?.synsetId && details.definitions.length > 0 &&
      record.gloss === details.definitions.join(" · ")
    );
    if (!validAlbaNetIdentity || !provenance || !details) {
      return unresolved("ALBANET_SOURCE_IDENTITY_UNVERIFIED");
    }

    const crossSourceFact = Object.freeze({
      sourceRecordId: record.sourceId,
      sourceFamilyId: ALBANET_SOURCE_FAMILY_ID_V0_1,
      sourceTitle: ALBANET_SOURCE_TITLE_V0_1,
      sourceRevision: ALBANET_SOURCE_REVISION_V0_1,
      sourceUrl: ALBANET_SOURCE_REPOSITORY_V0_1,
      sourceSha256: ALBANET_SOURCE_FILE_SHA256_V0_1,
      entryLocator: provenance.entryLocator,
      lemma: record.sourceForm,
      synsetId: details.synsetId,
      definitions: Object.freeze([...details.definitions]),
    });
    if (details.definitions.length !== 1) {
      return unresolved("ALBANET_DEFINITION_AMBIGUOUS", crossSourceFact);
    }
    const rule = ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_REVIEWED_DEFINITIONS_V0_1.find((candidate) =>
      candidate.sourceFamilyId === provenance.sourceTraditionId &&
      candidate.sourceRevision === ALBANET_SOURCE_REVISION_V0_1 &&
      candidate.sourceSha256 === ALBANET_SOURCE_FILE_SHA256_V0_1 &&
      candidate.lemma === record.sourceForm &&
      candidate.synsetId === details.synsetId &&
      candidate.definition === details.definitions[0] &&
      candidate.reviewStatus === "REVIEWED_EXACT_SOURCE_DEFINITION",
    );
    if (!rule) return unresolved("ALBANET_DEFINITION_NOT_REVIEWED_FOR_HUMAN_ROLE", crossSourceFact);

    return Object.freeze({
      sourceFact,
      crossSourceFact,
      inference: Object.freeze({
        status: "SUPPORTED" as const,
        roleLabel: rule.roleLabel,
        predicateId: rule.predicateId,
        statement: ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_STATEMENT_V0_1,
      }),
      functionalOperation: null,
      reasonCodes: Object.freeze([]),
    });
  }));
  const hasSupportedCandidate = candidates.some((candidate) => candidate.inference.status === "SUPPORTED");
  return Object.freeze({
    schemaVersion: ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_SCHEMA_V0_1,
    status: hasSupportedCandidate ? "SUPPORTED" : "NULL",
    targetSourceRecordId: target.sourceRecordId,
    candidates: Object.freeze(candidates),
    reasonCodes: hasSupportedCandidate ? Object.freeze([]) : Object.freeze([
      ...new Set(candidates.flatMap((candidate) => [...candidate.reasonCodes])),
    ]),
    alternatives: ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_ALTERNATIVES_V0_1,
    lineageIndependence: ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_LINEAGE_STATUS_V0_1,
    functionalOperation: null,
    noSingleWinner: true,
    userDecisionPosture: "user_decides",
    claimBoundary: ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_CLAIM_BOUNDARY_V0_1,
  });
}

function generalizedKaikkiSensesV0_1(
  form: string,
  facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[],
): GeneralizedSourceSenseV0_1[] {
  return facts.filter((fact) =>
    fact.languageCode === "sq" && fact.language === "Albanian" &&
    generalizedFormKeyV0_1(fact.form) === generalizedFormKeyV0_1(form) &&
    fact.partOfSpeech !== "name" && hasValidUniqueAlbanianSourceRecordIdV0_1(fact, facts),
  ).flatMap((fact) => fact.senses.flatMap((sense, senseOrdinal) =>
    sense.glosses.flatMap((gloss, glossOrdinal) => gloss.length <= 1200 ? [{
      family: "Kaikki" as const, form: fact.form, partOfSpeech: fact.partOfSpeech,
      recordId: fact.sourceRecordId, locator: fact.entryLocator,
      senseId: sense.senseId, senseOrdinal, glossOrdinal, gloss,
    }] : []),
  ));
}

function projectWrittenRoleSourceFeatures(
  fact: AlbanianKaikkiExactLexicalSourceFactV0_1,
  sense: AlbanianKaikkiExactLexicalSourceFactV0_1["senses"][number],
): Pick<RecursiveFunctionalSourceSenseV0_1, "writtenRoleSourceFeatures"> {
  if (fact.partOfSpeech !== "noun" || !sense.senseId ||
    fact.senses.filter((other) => other.senseId === sense.senseId).length !== 1) return {};
  const tags = [...getAlbanianKaikkiNounRoleTagsServerOnlyV0_1(sense)];
  // A topic repeated under another sense may have been inherited from the entry.
  const topics = sense.glosses.length === 1 ? [...new Set((sense.categories ?? [])
    .filter(({ name, orig, langcode }) => langcode === "sq" && orig === "sq:" + name &&
      name.length > 0 && name.length <= 120 && !fact.senses.some((other) =>
        other !== sense && other.categories?.some((category) => category.orig === orig)))
    .map(({ name }) => name))].slice(0, 8) : [];
  return tags.length || topics.length ? { writtenRoleSourceFeatures: { tags, topics } } : {};
}

const recursiveDerivativeDescriptors =
  new WeakMap<RecursiveFunctionalSourceSenseV0_1["relatedForms"][number], string>();

function buildIntegratedReasoningWithDerivativeEvidence(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  recursive: RecursiveFunctionalEmbryoDiscoveryV0_1,
  operations: Parameters<typeof buildIntegratedFunctionalReasoningV0_1>[2],
) {
  const integratedFunctionalReasoning = buildIntegratedFunctionalReasoningV0_1(input, recursive, {
    ...operations, readDerivativeDescriptor: (assertion) => recursiveDerivativeDescriptors.get(assertion),
  });
  const derivativeRoleComparisons = integratedFunctionalReasoning.partialInvestigations?.flatMap(
    ({ derivativeRoleComparison }) => derivativeRoleComparison ? [derivativeRoleComparison] : [],
  );
  return {
    input: derivativeRoleComparisons?.length ? { ...input, derivativeRoleComparisons } : input,
    integratedFunctionalReasoning,
  };
}

function recursiveKaikkiSensesV0_1(
  form: string,
  facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[],
): RecursiveFunctionalSourceSenseV0_1[] {
  return facts.filter((fact) =>
    fact.languageCode === "sq" && fact.language === "Albanian" &&
    generalizedFormKeyV0_1(fact.form) === generalizedFormKeyV0_1(form) &&
    fact.partOfSpeech !== "name" && hasValidUniqueAlbanianSourceRecordIdV0_1(fact, facts),
  ).flatMap((fact) => fact.senses.flatMap((sense, senseOrdinal) =>
    sense.glosses.flatMap((gloss, glossOrdinal) => gloss.length > 0 && gloss.length <= 1200 ? [{
      family: "Kaikki" as const,
      form: fact.form,
      partOfSpeech: fact.partOfSpeech,
      recordId: fact.sourceRecordId,
      locator: fact.entryLocator,
      senseId: sense.senseId,
      senseOrdinal,
      glossOrdinal,
      gloss,
      synonyms: [...(sense.synonyms ?? [])].filter((synonym) => synonym.length > 0 && synonym.length <= 240),
      ...projectWrittenRoleSourceFeatures(fact, sense),
      ...(sense.participleOf ? { participleOf: sense.participleOf } : {}),
      ...(sense.alternativeVerbForm && sense.senseId && fact.partOfSpeech === "verb" ? {
        alternativeVerbAssertion: {
          form: sense.alternativeVerbForm.form, relation: "SOURCE_ALTERNATIVE_FORM" as const,
          entryLocator: "jsonl://word/" + encodeURIComponent(sense.alternativeVerbForm.form),
          sourceRelationAssertion: {
            assertionScope: "SOURCE_SENSE" as const, sourceSenseId: sense.senseId, sourceSenseOrdinal: senseOrdinal,
            sourceSenseIdentityStatus: "VERIFIED" as const,
            sourceAssertionOrdinal: sense.alternativeVerbForm.sourceAssertionOrdinal, reasonCodes: [],
          },
        },
      } : {}),
      relatedForms: (fact.relatedForms ?? []).flatMap((related) => {
        const parsed = recursiveRelatedFormSchemaV0_1.safeParse(related);
        if (!parsed.success) return [];
        const descriptor = getAlbanianKaikkiDerivativeDescriptorServerOnlyV0_1(related);
        if (descriptor) recursiveDerivativeDescriptors.set(parsed.data, descriptor);
        return [parsed.data];
      }),
    }] : []),
  )).map((projected) => ({
    ...projected,
    relatedForms: projected.relatedForms.filter((related) => relatedAssertionIsWellFormed(projected, related)),
  }));
}

function recursiveAlbaNetSensesV0_1(
  form: string,
  adapter: AlbaNetSourceFamilyAdapterV0_1 | null,
): RecursiveFunctionalSourceSenseV0_1[] {
  return (adapter?.getLemmaRecords(form) ?? []).flatMap((record) =>
    record.definitions.flatMap((gloss, glossOrdinal) => gloss && gloss.length <= 1200 ? [{
      family: "AlbaNet" as const,
      form: record.lemma,
      partOfSpeech: record.synsetId.endsWith("-n") ? "noun"
        : record.synsetId.endsWith("-v") ? "verb" : null,
      recordId: record.sourceRecordId,
      locator: record.entryLocator,
      senseId: record.synsetId,
      senseOrdinal: 0,
      glossOrdinal,
      gloss,
      synonyms: [],
      relatedForms: [],
    }] : []),
  );
}

async function collectRecursiveFamilyComparisons(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1,
): Promise<NonNullable<RecursiveFunctionalEmbryoDiscoveryInputV0_1["familyComparisons"]>> {
  const retrieve = provider.findExpansionPairs;
  if (!retrieve) return [];
  const groups: NonNullable<RecursiveFunctionalEmbryoDiscoveryInputV0_1["familyComparisons"]> = [];
  const root = generalizedFormKeyV0_1(input.word);
  for (const { base, unit, position } of planRecursiveContributionUnitsV0_1(input.word, input.spans, input.sourceSenses)) {
    const baseKey = generalizedFormKeyV0_1(base.surface);
    const unitKey = generalizedFormKeyV0_1(unit.surface);
    const candidates = await retrieve(unitKey, position).catch(() => []);
    const eligible = candidates.filter(({ base: otherBase, expanded }) => {
      if (expanded === root || otherBase.startsWith(baseKey) || otherBase.endsWith(baseKey) ||
        baseKey.startsWith(otherBase) || baseKey.endsWith(otherBase)) return false;
      const boundary = Array.from(position === "prefix" ? unitKey : otherBase).length;
      return planGeneralizedFunctionalDiscoveryV0_1(expanded)?.boundaries.includes(boundary);
    }).slice(0, MAX_RECURSIVE_FAMILY_PAIRS_V0_1);
    const sensesFor = async (form: string) => {
      const lookup = await provider.queryWithMetrics(form).catch(() => null);
      if (!lookup || lookup.result.status !== "MATCHES_FOUND" ||
        lookup.metrics.indexedLookupBytesRead > MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1) return [];
      return recursiveKaikkiSensesV0_1(form, lookup.result.facts)
        .filter((sense) => /^(?:verb|noun|adj|adjective)$/u.test(sense.partOfSpeech ?? ""))
        .slice(0, 4).map((sense) => ({
          ...sense, synonyms: sense.synonyms.slice(0, 24),
          relatedForms: sense.relatedForms.slice(0, MAX_RECURSIVE_RELATED_FORMS_V0_1),
        }));
    };
    const pairs = [];
    for (const candidate of eligible) {
      const [base, expanded] = await Promise.all([sensesFor(candidate.base), sensesFor(candidate.expanded)]);
      if (base.length && expanded.length) pairs.push({ base, expanded });
    }
    if (pairs.length) groups.push({ unit, pairs });
  }
  return groups;
}

type RecursiveFamilyGroup = NonNullable<RecursiveFunctionalEmbryoDiscoveryInputV0_1["familyComparisons"]>[number];
type RecursiveAgentFrames = NonNullable<RecursiveFunctionalEmbryoDiscoveryInputV0_1["agentFrames"]>;

// Additional work across all planned units in one analysis. Records and bytes are
// reserved against exact indexed ranges before any additional source reads.
const MAX_CONTINUATION_KEYS = 768;
const MAX_CONTINUATION_RECORDS = 400;
const MAX_CONTINUATION_BYTES = 4 * 1024 * 1024;

async function continueRecursiveFamilyComparisons(
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  first: readonly RecursiveFamilyGroup[],
  frames: RecursiveAgentFrames,
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1,
) {
  const { continueExpansionPairs, queryWithinExpansionBudget } = provider;
  if (!continueExpansionPairs || !queryWithinExpansionBudget) return { groups: first, limited: false, frames };
  const budget = { records: MAX_CONTINUATION_RECORDS, bytes: MAX_CONTINUATION_BYTES };
  let keysRemaining = MAX_CONTINUATION_KEYS;
  let limited = false;
  const root = generalizedFormKeyV0_1(input.word);
  const groups = [...first];
  const cache = new Map<string, RecursiveFunctionalSourceSenseV0_1[]>();
  const lookup = async (form: string) => {
    const cached = cache.get(form);
    if (cached) return cached;
    const result = await queryWithinExpansionBudget(form, budget, MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1);
    if (!result) limited = true;
    const senses = result?.status === "MATCHES_FOUND" ? recursiveKaikkiSensesV0_1(form, result.facts)
      .filter((sense) => /^(?:verb|noun|adj|adjective)$/u.test(sense.partOfSpeech ?? ""))
      .slice(0, 4).map((sense) => ({
        ...sense, synonyms: sense.synonyms.slice(0, 24),
        relatedForms: sense.relatedForms.slice(0, MAX_RECURSIVE_RELATED_FORMS_V0_1),
      })) : [];
    cache.set(form, senses);
    return senses;
  };
  const sameUnit = (a: RecursiveFamilyGroup["unit"], b: RecursiveFamilyGroup["unit"]) =>
    a.start === b.start && a.end === b.end;
  const unresolved: RecursiveFamilyGroup[] = [];
  const existing = investigateContributions({ ...input, familyComparisons: [...first], agentFrames: frames }) ?? [];
  for (const { base, unit, position } of planRecursiveContributionUnitsV0_1(input.word, input.spans, input.sourceSenses)) {
    if (!hasUnresolvedContributionBaseV0_1(input, base, unit, existing)) continue;
    const unitKey = generalizedFormKeyV0_1(unit.surface);
    const baseKey = generalizedFormKeyV0_1(base.surface);
    const page = await continueExpansionPairs(unitKey, position, keysRemaining);
    keysRemaining -= page.examined;
    limited ||= page.limited;
    const pairs: RecursiveFamilyGroup["pairs"][number][] = [];
    for (const pair of page.pairs) {
      if (pair.expanded === root || pair.base.startsWith(baseKey) || pair.base.endsWith(baseKey) ||
        baseKey.startsWith(pair.base) || baseKey.endsWith(pair.base)) continue;
      const boundary = Array.from(position === "prefix" ? unitKey : pair.base).length;
      if (!planGeneralizedFunctionalDiscoveryV0_1(pair.expanded)?.boundaries.includes(boundary)) continue;
      const from = await lookup(pair.base);
      if (!from.length) continue;
      const to = await lookup(pair.expanded);
      if (to.length) pairs.push({ base: from, expanded: to });
    }
    if (pairs.length) unresolved.push({ unit, pairs });
  }

  // Give noun pairs a frame lookup before ranking them. Preserve the original
  // first-pass frames and fit additional frames within the existing replay cap.
  const nounGlosses = [...new Set(unresolved.flatMap(({ pairs }) => pairs
    .filter(({ base }) => base.some(({ partOfSpeech }) => partOfSpeech === "noun"))
    .flatMap(({ expanded }) => expanded.filter(({ partOfSpeech }) => partOfSpeech === "noun").map(({ gloss }) => gloss))))];
  if (nounGlosses.length > 16) limited = true;
  const extraFrames = nounGlosses.length
    ? (await lookupOewnAgentFramesServerOnlyV0_1(nounGlosses.slice(0, 16)).catch(() => []))
      .filter(({ definition }) => definition.length <= 1200)
    : [];
  const uniqueFrames = [...new Map([...frames, ...extraFrames].map((frame) => [JSON.stringify(frame), frame])).values()];
  if (uniqueFrames.length > 64) limited = true;
  const allFrames = uniqueFrames.slice(0, 64);

  for (const group of unresolved) {
    const priorIndex = groups.findIndex(({ unit }) => sameUnit(unit, group.unit));
    const prior = groups[priorIndex]?.pairs ?? [];
    const seenExpansions = new Set<string>();
    const ranked = [...prior, ...group.pairs].flatMap((pair, index) => {
      const expansion = generalizedFormKeyV0_1(pair.expanded[0].form);
      if (seenExpansions.has(expansion)) return [];
      seenExpansions.add(expansion);
      const candidates = investigateContributions({
        ...input, agentFrames: allFrames, familyComparisons: [{ unit: group.unit, pairs: [pair] }],
      }) ?? [];
      const contexts = candidates.filter(({ applicability }) => applicability === "CONTEXT_SUPPORTED")
        .map(({ baseMeaning, contribution }) => JSON.stringify([baseMeaning.partOfSpeech, contribution]));
      return candidates.length || index < prior.length ? [{ pair, contexts, prior: index < prior.length }] : [];
    });
    const covered = new Set<string>();
    const representatives = ranked.filter(({ contexts }) => {
      if (!contexts.some((context) => !covered.has(context))) return false;
      for (const context of contexts) covered.add(context);
      return true;
    });
    const ordered = [...new Set([...representatives, ...ranked.filter(({ contexts }) => contexts.length),
      ...ranked.filter(({ prior }) => prior), ...ranked])];
    const pairs = ordered.map(({ pair }) => pair);
    if (pairs.length > MAX_RECURSIVE_FAMILY_PAIRS_V0_1) limited = true;
    const retained = { unit: group.unit, pairs: pairs.slice(0, MAX_RECURSIVE_FAMILY_PAIRS_V0_1) };
    if (priorIndex < 0) groups.push(retained);
    else groups[priorIndex] = retained;
  }
  return { groups, limited, frames: allFrames };
}

export async function lookupInstrumentPurposeObjectEvidenceV0_1(
  nomination: NonNullable<ReturnType<typeof planAlbanianInstrumentPurposeObjectV0_1>>,
  provider: Pick<AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1, "queryWithinExpansionBudget">,
): Promise<RecursiveFunctionalEmbryoDiscoveryInputV0_1["instrumentPurposeObjectEvidence"]> {
  const lookup = provider.queryWithinExpansionBudget;
  if (!lookup) return undefined;
  const budget = { records: 2, bytes: MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1 };
  const nounFor = async (form: string) => {
    const found = await lookup(form, budget, MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1);
    if (found?.status !== "MATCHES_FOUND") return null;
    const nouns = found.facts.filter((fact) => fact.partOfSpeech === "noun");
    const [fact, duplicate] = nouns;
    if (!fact || duplicate || fact.form !== form || fact.senses.length !== 1 ||
      fact.senses[0]?.glosses.length !== 1) return null;
    const [row, extra] = recursiveKaikkiSensesV0_1(form, nouns);
    if (!row?.senseId || extra) return null;
    return { reference: exactSourceReference(row), links: fact.senses[0]?.formLinks ?? [] };
  };
  const inflected = await nounFor(nomination.objectSpan.text);
  const [link, duplicate] = inflected?.links ?? [];
  if (!inflected || !link || duplicate || link.relation !== "INFLECTED_FORM_OF" ||
    !/^\p{L}[\p{L}\p{M}]{0,23}$/u.test(link.form) ||
    generalizedFormKeyV0_1(link.form) === generalizedFormKeyV0_1(inflected.reference.form)) return undefined;
  const lemma = await nounFor(link.form);
  if (!lemma || lemma.links.length) return undefined;
  return {
    ...nomination, inflectedNoun: inflected.reference,
    inflection: { relation: link.relation, form: link.form, sourceOrdinal: link.sourceOrdinal },
    lemma: lemma.reference,
  };
}

// Use #2388's direct suffix nominations with the existing verified index.
// A lexical action lookup is kept separate from the written span pool.
export async function discoverTemplateNominations(
  word: string,
  targets: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[],
  provider: Pick<AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1, "queryWithinExpansionBudget">,
): Promise<ActivityFamilyNominationV0_1[]> {
  const query = provider.queryWithinExpansionBudget;
  if (!query) return [];
  const key = generalizedFormKeyV0_1(word);
  const budget = { records: 24, bytes: MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1 };
  const cache = new Map<string, RecursiveFunctionalSourceSenseV0_1[]>();
  const lookup = async (form: string) => {
    const hit = cache.get(form);
    if (hit) return hit;
    if (cache.size >= 6) return [];
    const found = await query(form, budget, MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1).catch(() => null);
    const senses = found?.status === "MATCHES_FOUND"
      ? recursiveKaikkiSensesV0_1(form, found.facts).filter((sense) => sense.senseId && sense.form === form &&
        found.facts.some((fact) => fact.sourceRecordId === sense.recordId &&
          fact.senses.filter((raw) => raw.senseId === sense.senseId).length === 1))
      : [];
    cache.set(form, senses);
    return senses;
  };
  const nominations: ActivityFamilyNominationV0_1[] = [];
  for (const target of targets) {
    if (target.languageCode !== "sq" || target.language !== "Albanian" || target.partOfSpeech !== "noun" ||
      generalizedFormKeyV0_1(target.form) !== key || !hasValidUniqueAlbanianSourceRecordIdV0_1(target, targets)) continue;
    for (const [templateOrdinal, { name, args }] of (target.etymologyTemplates ?? []).slice(0, 6).entries()) {
      if (name !== "suffix" || args["1"] !== "sq" || (args["4"] ?? "") !== "" || !args["2"] || !args["3"] ||
        Object.keys(args).some((arg) => !["1", "2", "3", "4", "t1", "gloss1", "gloss2"].includes(arg))) continue;
      const base = args["2"].normalize("NFC").trim();
      const ending = args["3"].normalize("NFC").trim().replace(/^-/u, "");
      if (!/^[a-zçë]{1,40}$/u.test(base) || !/^[a-zçë]{1,40}$/u.test(ending) || base === key ||
        !key.endsWith(ending) || ending === key) continue;
      const actions = (await lookup(base)).filter(({ partOfSpeech }) => partOfSpeech === "verb")
        .slice(0, 8).map(exactSourceReference);
      if (!actions.length) continue;
      const affixes = (await lookup("-" + ending)).slice(0, 8).map(exactSourceReference);
      if (!affixes.length) continue;
      nominations.push({ ownerRecordId: target.sourceRecordId, templateOrdinal, actions, affixes });
      if (nominations.length === 6) return nominations;
    }
  }
  return nominations;
}

// Isolate additional reads from the existing OEWN and written-unit budgets.
// Only exact noun records participate. Keep all their senses and qualifiers.
async function acquireReferenceFeatures(
  bundles: NonNullable<RecursiveFunctionalEmbryoDiscoveryInputV0_1["propertyComparisons"]>,
) {
  const nominations = bundles.map(planReferenceFeaturesV0_1);
  const phrases = [...new Set(nominations.flat().map(({ form }) => form))].sort().slice(0, 2);
  if (!phrases.length || !process.env.OPEN_INSTRUMENT_EXTERNAL_SOURCE_ROOT) return;
  const provider = await getProductionProviderV0_1();
  const read = async (form: string) => {
    const lookup = await provider.queryWithMetrics(form).catch(() => undefined);
    if (lookup?.result.status !== "MATCHES_FOUND" || !lookup.sourceRecords ||
      lookup.sourceRecords.length !== lookup.metrics.sourceRecordsRecovered) return [];
    const nouns = lookup.sourceRecords.filter((record) => record.pos === "noun" && record.word === form);
    return projectReferenceFeatureRecordsV0_1(nouns).sort((a, b) => a.recordOrdinal - b.recordOrdinal);
  };
  const records = new Map<string, Awaited<ReturnType<typeof read>>>();
  for (const phrase of phrases) records.set(phrase, await read(phrase));
  const lemmas = [...new Set(phrases.flatMap((form) => referenceFeatureLemmaV0_1(records.get(form)!) ?? []))].sort();
  for (const lemma of lemmas) if (!records.has(lemma)) records.set(lemma, await read(lemma));
  for (const [i, bundle] of bundles.entries()) {
    const features = nominations[i]!.flatMap(({ form, comparison, phrase }) => {
      if (!phrases.includes(form)) return [];
      const surface = records.get(form)!;
      const link = referenceFeatureLemmaV0_1(surface);
      const lemma = link ? records.get(link) : undefined;
      if (!surface.length || (link && !lemma?.length)) return [];
      return [{ comparison, phrase, surface, ...(lemma ? { lemma } : {}) }];
    });
    if (features.length) bundle.referenceFeatures = features;
  }
}

async function discoverRecursiveFunctionalEmbryoV0_1(input: Readonly<{
  wholeWordContext?: AlbanianWholeWordContextV0_1;
  word: string;
  targetFacts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1;
  sourceStatus: AlbanianKaikkiExactLexicalSourceStatusV0_1;
  albanetSourceAdapter: AlbaNetSourceFamilyAdapterV0_1 | null;
  explicitTargetSelection: boolean;
}>): Promise<Readonly<{
  input: RecursiveFunctionalEmbryoDiscoveryInputV0_1;
  result: RecursiveFunctionalEmbryoDiscoveryV0_1;
  voiceEvidence?: RecursiveVoiceEvidenceV0_1;
  predicateFrames?: readonly GeneralizedSourceSenseV0_1[];
  relationalPointerEvidence?: RelationalPointerEvidenceV0_1;
}> | undefined> {
  if (input.sourceStatus.status === "NOT_QUERIED") return undefined;
  const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1(input.word);
  if (!plan) return undefined;
  let sourceLimitsReached = plan.capped;
  const directByForm = new Map<string, RecursiveFunctionalSourceSenseV0_1[]>();
  const rootKey = generalizedFormKeyV0_1(input.word);
  const boundFormSenses = (senses: RecursiveFunctionalSourceSenseV0_1[]) => {
    senses.sort((left, right) => left.family.localeCompare(right.family) ||
      left.recordId.localeCompare(right.recordId) || left.senseOrdinal - right.senseOrdinal ||
      left.glossOrdinal - right.glossOrdinal);
    const familyCounts = new Map<string, number>();
    const bounded = senses.filter((sense) => {
      const key = sense.family;
      const count = familyCounts.get(key) ?? 0;
      familyCounts.set(key, count + 1);
      if (count >= 24) sourceLimitsReached = true;
      return count < 24;
    });
    return bounded.map((sense) => {
      if (sense.relatedForms.length <= MAX_RECURSIVE_RELATED_FORMS_V0_1) return sense;
      sourceLimitsReached = true;
      return { ...sense, relatedForms: sense.relatedForms.slice(0, MAX_RECURSIVE_RELATED_FORMS_V0_1) };
    });
  };
  const addForForm = (form: string, facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[]) => {
    directByForm.set(generalizedFormKeyV0_1(form), boundFormSenses([
      ...recursiveKaikkiSensesV0_1(form, facts),
      ...(!input.explicitTargetSelection || generalizedFormKeyV0_1(form) !== rootKey
        ? recursiveAlbaNetSensesV0_1(form, input.albanetSourceAdapter)
        : []),
    ]));
  };
  addForForm(input.word, input.targetFacts);

  const lookupForms = plan.lookupForms.filter((form) => generalizedFormKeyV0_1(form) !== rootKey);
  for (let index = 0; index < lookupForms.length; index += 8) {
    const batch = await Promise.all(lookupForms.slice(index, index + 8).map(async (form) => {
      const lookup = input.sourceStatus.status === "UNAVAILABLE"
        ? null
        : await input.provider.queryWithMetrics(form).catch(() => null);
      const withinBudget = !lookup ||
        lookup.metrics.indexedLookupBytesRead <= MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1;
      if (!withinBudget) sourceLimitsReached = true;
      const facts = withinBudget && lookup?.result.status === "MATCHES_FOUND" ? lookup.result.facts : [];
      return [form, facts] as const;
    }));
    for (const [form, facts] of batch) addForForm(form, facts);
  }

  const referencedInflections = [...new Set([...directByForm.values()].flat().flatMap((sense) => {
    const referenced = /\bplural of ([\p{L}-]+)(?![\p{L}-])/iu.exec(sense.gloss)?.[1];
    return referenced ? [referenced] : [];
  }).map((form) => generalizedFormKeyV0_1(form)))].filter((form) =>
    form !== rootKey && !directByForm.has(form),
  ).slice(0, 8);
  for (const form of referencedInflections) {
    const lookup = input.sourceStatus.status === "UNAVAILABLE"
      ? null
      : await input.provider.queryWithMetrics(form).catch(() => null);
    const withinBudget = !lookup ||
      lookup.metrics.indexedLookupBytesRead <= MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1;
    if (!withinBudget) sourceLimitsReached = true;
    const facts = withinBudget && lookup?.result.status === "MATCHES_FOUND" ? lookup.result.facts : [];
    addForForm(form, facts);
  }

  const directSenses = [...directByForm.entries()]
    .sort(([left], [right]) => Number(right === rootKey) - Number(left === rootKey) || left.localeCompare(right))
    .flatMap(([, senses]) => senses);
  if (directSenses.length > 256) sourceLimitsReached = true;
  const boundedDirect = directSenses.slice(0, 256);
  const optionalForms = [...new Set([
    ...planRelatedPossibilityAffixesV0_1(input.word, plan.spans, boundedDirect),
    ...planRelatedPossibilityActionsV0_1(input.word, plan.spans, boundedDirect),
    ...planAlbanianInstrumentPurposeFormsV0_1(input.word, plan.spans, boundedDirect, input.wholeWordContext),
    ...planContextualReferenceFormsV0_1(input.word, plan.spans, boundedDirect),
  ])].filter((form) => !directByForm.has(form));
  if (optionalForms.length > 4) sourceLimitsReached = true;
  for (const form of optionalForms.slice(0, 4)) {
    if (input.sourceStatus.status === "UNAVAILABLE") continue;
    const lookup = await input.provider.queryWithMetrics(form).catch(() => null);
    if (lookup && lookup.metrics.indexedLookupBytesRead > MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1) {
      sourceLimitsReached = true;
      continue;
    }
    if (lookup?.result.status !== "MATCHES_FOUND") continue;
    const senses = boundFormSenses(recursiveKaikkiSensesV0_1(form, lookup.result.facts)).filter((sense) => {
      const valid = recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1.shape.sourceSenses.element.safeParse(sense).success;
      if (!valid) sourceLimitsReached = true;
      return valid;
    });
    if (256 - boundedDirect.length < senses.length) sourceLimitsReached = true;
    boundedDirect.push(...senses.slice(0, 256 - boundedDirect.length));
  }
  const eventProbes = planComparativeActionEventProbesV0_1(plan, input.word, boundedDirect);
  const passiveProbes = planComparativePassiveResultProbesV0_1(plan, input.word, boundedDirect, [...eventProbes.keys()]);
  const pointer = planRelationalPointerV0_1(plan, input.word, boundedDirect);
  const productProbes = planComparativeCreatedProductProbesV0_1(plan, input.word, boundedDirect);
  const retainedFunctionalKnowledge = selectStructuredFunctionalKnowledgeV0_2(input.word, plan.spans, boundedDirect);
  const retainedWrittenRoleKnowledge = selectWrittenRoleKnowledgeV0_2(input.word, plan.spans, boundedDirect);
  const contextualProbes = [...new Set([
    ...planContextualConsequenceProbesV0_1(input.word, plan.spans, boundedDirect),
    ...retainedFunctionalKnowledge.map(({ grounding }) => grounding.comparison.lemma),
  ])].slice(0, 2);
  const legacyLemmas = [...new Set([...passiveProbes.lemmas, ...(pointer?.lemmas ?? []), ...productProbes, ...contextualProbes])].slice(0, 2);
  const roleProbes = planExpansionActionRoleProbesV0_1(input.word, plan.spans, boundedDirect);
  const comparativeToolCitation = planComparativeToolCitationV0_1(input.word, plan.spans, input.targetFacts);
  const lemmas = [...new Set([...legacyLemmas, ...roleProbes, ...(comparativeToolCitation ? [comparativeToolCitation.lemma] : [])])].slice(0, 2);
  const causalProbes = planAcquiredCausalProbesV0_1(input.word, plan.spans, boundedDirect);
  const mappedCausalProbes = await lookupCiliPwn30VerbsV0_1(
    planMappedCausalProbesV0_1(input.word, plan.spans, boundedDirect),
  );
  const actionKnowledge = boundedDirect.some((sense) => sense.partOfSpeech === "noun" && generalizedFormKeyV0_1(sense.form) === rootKey)
    ? selectStructuredActionKnowledgeV0_2(input.word, plan.spans, boundedDirect) : [];
  const actionWitnessLemmas = [...new Set(actionKnowledge.flatMap(({ record }) =>
    record.application ? [record.application.witness.form] : []))];
  const needsComparisons = lemmas.length > 0 && boundedDirect.length < 256;
  const archive = needsComparisons || causalProbes.length || mappedCausalProbes.length || actionWitnessLemmas.length
    ? await resolveOewnArchivePathServerOnlyV0_1().catch(() => null) : null;
  let passiveResultMorphology: RecursiveFunctionalEmbryoDiscoveryInputV0_1["passiveResultMorphology"];
  let contextualConsequences: RecursiveFunctionalEmbryoDiscoveryInputV0_1["contextualConsequences"];
  let expansionRoleEvidence: RecursiveFunctionalEmbryoDiscoveryInputV0_1["expansionRoleEvidence"];
  let relationalPointerEvidence: RelationalPointerEvidenceV0_1 | undefined;
  let comparativeToolEvidence: RecursiveFunctionalEmbryoDiscoveryInputV0_1["comparativeToolEvidence"];
  let comparedSenses: readonly GeneralizedSourceSenseV0_1[] = [];
  if (needsComparisons && archive) {
    const comparisons = await lookupOewnDefinitionComparisonsServerOnlyV0_1(lemmas, archive, contextualProbes);
    comparedSenses = comparisons.senses.filter(({ form }) => legacyLemmas.includes(form));
    if (comparativeToolCitation) {
      const candidates = comparisons.senses.filter((sense) => sense.form === comparativeToolCitation.lemma &&
        sense.partOfSpeech === "noun" && sense.senseId?.includes("%1:06:"));
      if (candidates.length === 1) comparativeToolEvidence = { citation: comparativeToolCitation, comparison: candidates[0]! };
    }
    if (roleProbes.some((lemma) => lemmas.includes(lemma)) && comparisons.senses.length) {
      expansionRoleEvidence = { senses: comparisons.senses, relations: comparisons.expansionRoleRelations ?? [] };
    }
    contextualConsequences = comparisons.contextualConsequences;
    const relationalComparisons = pointer ? comparedSenses.filter((row) =>
      row.partOfSpeech === "verb" && pointer.lemmas.includes(row.form) && row.gloss.length <= 1200) : [];
    if (pointer && relationalComparisons.length) {
      const form = pointer.assertion.form;
      const existing = directByForm.get(generalizedFormKeyV0_1(form));
      const budget = { records: 24, bytes: MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1 };
      const lookup = existing ? undefined : await input.provider.queryWithinExpansionBudget?.(
        form, budget, MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1,
      ).catch(() => null);
      const discovered = existing ?? (lookup?.status === "MATCHES_FOUND"
        ? boundFormSenses(recursiveKaikkiSensesV0_1(form, lookup.facts)) : []);
      const actions = discovered.filter((sense) =>
        sense.family === "Kaikki" && sense.partOfSpeech === "verb" && !!sense.senseId &&
        !sense.alternativeVerbAssertion && !/\bform of\b/iu.test(sense.gloss));
      if (lookup === null || comparisons.capped || pointer.lemmas.some((lemma) => !lemmas.includes(lemma))) {
        sourceLimitsReached = true;
      }
      if (actions.length) relationalPointerEvidence = {
        actions,
        comparisons: relationalComparisons.map((sense) => ({
          ...sense, synonyms: [], relatedForms: [],
        })),
      };
    }
    const events = projectComparativeActionEventSensesV0_1(comparedSenses, eventProbes);
    const capacity = 256 - boundedDirect.length;
    const verbProbe = events.length < capacity ? planPassiveResultVerbLookupV0_1(comparedSenses, passiveProbes) : null;
    const verbForms = verbProbe ? await lookupOewnVerbFormsServerOnlyV0_1(verbProbe, archive) : [];
    const passive = projectComparativePassiveResultSensesV0_1(comparedSenses, passiveProbes, verbForms);
    const optional = [...events, ...passive.senses];
    if (optional.length) {
      if (comparisons.capped || optional.length > capacity) sourceLimitsReached = true;
      boundedDirect.push(...optional.slice(0, capacity));
      if (events.length < capacity) passiveResultMorphology = passive.morphology;
    }
    const products = projectComparativeCreatedProductSensesV0_1(
      comparedSenses, productProbes, boundedDirect, 256 - boundedDirect.length,
    );
    boundedDirect.push(...products.senses);
    if (products.capped || productProbes.some((lemma) => !lemmas.includes(lemma)) ||
      (productProbes.length && comparisons.capped)) sourceLimitsReached = true;
  }
  const unreadActionLemmas = actionWitnessLemmas.filter((lemma) => !needsComparisons || !lemmas.includes(lemma));
  const actionWitnesses = archive && unreadActionLemmas.length
    ? await lookupOewnDefinitionComparisonsServerOnlyV0_1(unreadActionLemmas, archive).catch(() => undefined)
    : undefined;
  const retainedActionKnowledge = retainStructuredActionKnowledgeV0_2(
    actionKnowledge, [...comparedSenses, ...(actionWitnesses?.senses ?? [])],
  );
  const acquiredCausalEvidence = archive && causalProbes.length
    ? await lookupOewnAcquiredCausalRolesV0_1(causalProbes, archive).catch(() => []) : [];
  const mappedCausalEvidence: NonNullable<RecursiveFunctionalEmbryoDiscoveryInputV0_1["mappedCausalEvidence"]> = [];
  if (archive) for (const mapping of mappedCausalProbes) {
    const rows = await lookupOewnAcquiredCausalRolesV0_1([], archive, mapping).catch(() => []);
    mappedCausalEvidence.push(...rows.slice(0, 8 - mappedCausalEvidence.length));
    if (mappedCausalEvidence.length === 8) break;
  }
  const instrumentProbes = planExpansionInstrumentProbesV0_1(input.word, plan.spans, boundedDirect);
  const compactInstrumentComparisons = await lookupExpansionInstrumentProjectionV0_1(instrumentProbes);
  const expansionInstrumentComparisons = compactInstrumentComparisons ??
    (process.env.OPEN_INSTRUMENT_EXTERNAL_SOURCE_ROOT ? await (async () => {
      const provider = await getProductionProviderV0_1();
      const records = await Promise.all(instrumentProbes.map((lemma) => provider.queryWithMetrics(lemma)));
      return records.flatMap((row) => projectExpansionInstrumentComparisonsV0_1(row.sourceRecords ?? []));
    })().catch(() => []) : []);
  // Resolve only the nominated AlbaNet entries from the existing loaded index.
  // Keep them out of the exact-written sense pool.
  const relatedPropertyActions = planRelatedPropertyActionsV0_1(input.word, plan.spans, boundedDirect)
    .flatMap((form) => recursiveAlbaNetSensesV0_1(form, input.albanetSourceAdapter)
      .filter((sense) => sense.partOfSpeech === "verb")).slice(0, 12);
  const linkedFamilySenses: RecursiveFunctionalSourceSenseV0_1[] = [];
  if (input.sourceStatus.status !== "UNAVAILABLE") {
    const budget = { records: 24, bytes: MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1 };
    for (const form of planLinkedFunctionalFamilyFormsV0_1(input.word, plan.spans, boundedDirect)) {
      const existing = directByForm.get(generalizedFormKeyV0_1(form));
      const lookup = existing ? undefined : await input.provider.queryWithinExpansionBudget?.(
        form, budget, MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1,
      ).catch(() => null);
      const candidates = existing ?? (lookup?.status === "MATCHES_FOUND"
        ? boundFormSenses(recursiveKaikkiSensesV0_1(form, lookup.facts)) : []);
      linkedFamilySenses.push(...candidates.filter((sense) =>
        recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1.shape.sourceSenses.element.safeParse(sense).success)
        .slice(0, 24 - linkedFamilySenses.length));
      if (linkedFamilySenses.length === 24) break;
    }
  }
  const purposeObject = input.sourceStatus.status === "UNAVAILABLE" ? null
    : planAlbanianInstrumentPurposeObjectV0_1(input.word, boundedDirect, input.wholeWordContext);
  const instrumentPurposeObjectEvidence = purposeObject
    ? await lookupInstrumentPurposeObjectEvidenceV0_1(purposeObject, input.provider).catch(() => undefined)
    : undefined;
  const activityFamilyNominations = input.sourceStatus.status === "UNAVAILABLE" ? [] :
    (await discoverTemplateNominations(input.word, input.targetFacts, input.provider)).filter((nomination) =>
      !nominatedActivitiesV0_1({
        word: input.word, sourceSenses: boundedDirect, activityFamilyNominations: [nomination],
      }).next().done);
  // Keep the nominated edge separate from ordinary evidence so an invalid
  // optional edge cannot discard the rest of the recursive reading on replay.
  let shortFormEvidence: RecursiveFunctionalEmbryoDiscoveryInputV0_1["shortFormEvidence"];
  const nomination = !plan.edges.length && input.sourceStatus.status !== "UNAVAILABLE"
    ? nominateSourceLinkedShortFormV0_1(input.word, input.targetFacts) : undefined;
  if (nomination) {
    const nominatedPlan = planRecursiveFunctionalEmbryoDiscoveryV0_1(input.word, nomination);
    const base = nominatedPlan?.lookupForms[0];
    if (nominatedPlan && base) {
      const budget = { records: 24, bytes: MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1 };
      const lookup = await input.provider.queryWithinExpansionBudget?.(
        base, budget, MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1,
      ).catch(() => null);
      if (lookup?.status === "MATCHES_FOUND") {
        const baseSenses = boundFormSenses(recursiveKaikkiSensesV0_1(base, lookup.facts))
          .filter((sense) => recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1.shape.sourceSenses.element.safeParse(sense).success);
        if (baseSenses.length) {
          const probe = planShortFormShapeProbeV0_1(nomination, base, [...boundedDirect, ...baseSenses]);
          const archive = probe ? await resolveOewnArchivePathServerOnlyV0_1().catch(() => null) : null;
          const lookupComparisons = probe && archive
            ? await lookupOewnDefinitionComparisonsServerOnlyV0_1([probe], archive).catch(() => null) : null;
          const comparisons = (lookupComparisons?.senses ?? [])
            .filter((sense) => sense.form === probe && sense.partOfSpeech === "verb" && sense.gloss.length <= 1200)
            .slice(0, Math.min(16, Math.max(0, 256 - boundedDirect.length - baseSenses.length)))
            .map((sense) => ({ ...sense, synonyms: [], relatedForms: [] }));
          shortFormEvidence = { nomination, spans: [...nominatedPlan.spans], baseSenses, comparisons };
        }
      }
    }
  }
  const recursiveInput: RecursiveFunctionalEmbryoDiscoveryInputV0_1 = {
    word: input.word,
    spans: [...plan.spans],
    ...(shortFormEvidence ? { shortFormEvidence } : {}),
    sourceSenses: boundedDirect,
    ...(instrumentPurposeObjectEvidence ? { instrumentPurposeObjectEvidence } : {}),
    ...(activityFamilyNominations.length ? { activityFamilyNominations } : {}),
    ...(linkedFamilySenses.length ? { linkedFamilySenses } : {}),
    contextualContributionApplicability: true,
    ...(relatedPropertyActions.length ? { relatedPropertyActions } : {}),
    sourceLimitsReached,
    ...(boundedDirect.some(({ family }) => family === "AlbaNet")
      ? { nativeAlbanianPropertyTransformation: true as const } : {}),
    reasoningPolicy: boundedDirect.some(({ family }) => family === "AlbaNet") &&
      boundedDirect.some(({ family }) => family === "Kaikki")
      ? MIXED_SOURCE_RECURSIVE_REASONING_POLICY : THREE_STEP_RECURSIVE_REASONING_POLICY,
    ...(passiveResultMorphology ? { passiveResultMorphology } : {}),
    ...(contextualConsequences?.length ? { contextualConsequences } : {}),
    ...(expansionRoleEvidence ? { expansionRoleEvidence } : {}),
    ...(expansionInstrumentComparisons.length ? { expansionInstrumentComparisons } : {}),
    ...(comparativeToolEvidence ? { comparativeToolEvidence } : {}),
    ...(acquiredCausalEvidence.length ? { acquiredCausalEvidence } : {}),
    ...(mappedCausalEvidence.length ? { mappedCausalEvidence } : {}),
    ...(retainedFunctionalKnowledge.length ? { retainedFunctionalKnowledge } : {}),
    ...(retainedActionKnowledge.length ? { retainedActionKnowledge } : {}),
    ...(retainedWrittenRoleKnowledge.length ? { retainedWrittenRoleKnowledge } : {}),
  };
  const familyComparisons = input.sourceStatus.status === "UNAVAILABLE" ? [] :
    await collectRecursiveFamilyComparisons(recursiveInput, input.provider).catch(() => []);
  let agentFrames: RecursiveAgentFrames = [];
  if (familyComparisons.length) {
    // One bounded lookup reuses the existing noun.person source and its verified archive cache.
    const humanRoleProbes = familyComparisons.flatMap(({ pairs }) => pairs
      .filter(({ base }) => base.some(({ partOfSpeech }) => partOfSpeech === "noun"))
      .flatMap(({ expanded }) => expanded.filter(({ partOfSpeech }) => partOfSpeech === "noun").map(({ gloss }) => gloss)));
    const agentGlosses = humanRoleProbes.length ? [...new Set([
      ...boundedDirect.filter(({ family, form, partOfSpeech }) =>
        family === "Kaikki" && partOfSpeech === "noun" && generalizedFormKeyV0_1(form) === rootKey).map(({ gloss }) => gloss),
      ...humanRoleProbes,
    ])].slice(0, 16) : [];
    agentFrames = agentGlosses.length ? (await lookupOewnAgentFramesServerOnlyV0_1(agentGlosses).catch(() => []))
      .filter(({ definition }) => definition.length <= 1200).slice(0, 64) : [];
  }
  const continuation = input.sourceStatus.status !== "UNAVAILABLE"
    ? await continueRecursiveFamilyComparisons(recursiveInput, familyComparisons, agentFrames, input.provider)
      .catch(() => ({ groups: familyComparisons, frames: agentFrames, limited: true }))
    : { groups: familyComparisons, frames: agentFrames, limited: false };
  const boundedInput = { ...recursiveInput, sourceLimitsReached: sourceLimitsReached || continuation.limited };
  // Keep this optional lookup out of the discovery and continuation budgets.
  // At most two ordered base senses, two alternatives each, one read per
  // distinct lemma. The pinned provider retains up to eight senses per read.
  const finish = async (core: RecursiveFunctionalEmbryoDiscoveryInputV0_1, result: RecursiveFunctionalEmbryoDiscoveryV0_1) => {
    const probes = planSharedPropertyComparisonsV0_1(core, result, input.wholeWordContext);
    const localArchive = process.env[OEWN_AGENT_ARCHIVE_PATH_ENV_V0_1];
    const propertyComparisons: NonNullable<RecursiveFunctionalEmbryoDiscoveryInputV0_1["propertyComparisons"]> = [];
    if (localArchive && probes.length) {
      const lemmas = [...new Set(probes.flatMap(({ lemmas }) => lemmas))].sort();
      const lookups = await Promise.all(lemmas.map(async (lemma) => {
        const { senses, capped } = await lookupOewnDefinitionComparisonsServerOnlyV0_1([lemma], localArchive)
          .catch(() => ({ senses: [], capped: false }));
        return { lemma, capped, senses };
      }));
      for (const { base, span, lemmas: alternatives } of probes) {
        const readings = lookups.filter(({ lemma }) => alternatives.includes(lemma));
        if (readings.some(({ senses }) => senses.length)) {
          propertyComparisons.push({ base, span, archiveSha256: NATIVE_AGENT_OEWN_SHA256_V0_1, lookups: readings });
        }
      }
    }
    await acquireReferenceFeatures(propertyComparisons).catch(() => undefined);
    return {
      input: propertyComparisons.length ? { ...core, propertyComparisons } : core,
      result, ...(relationalPointerEvidence ? { relationalPointerEvidence } : {}),
    };
  };
  if (continuation.groups.length) {
    const withComparisons = {
      ...boundedInput, familyComparisons: [...continuation.groups],
      ...(continuation.frames.length ? { agentFrames: continuation.frames } : {}),
    };
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(withComparisons);
    if (result?.contributionInvestigations?.length) return finish(withComparisons, result);
  }
  const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(boundedInput);
  return result ? finish(boundedInput, result) : undefined;
}

const MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1 = 64 * 1024;

async function discoverGeneralizedAlbanianReadingV0_1(input: Readonly<{
  word: string;
  wholeWordContext?: AlbanianWholeWordContextV0_1;
  kaikkiAvailable: boolean;
  targetFacts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1;
  albanetSourceAdapter: AlbaNetSourceFamilyAdapterV0_1 | null;
  explicitTargetSelection: boolean;
}>): Promise<GeneralizedFunctionalDiscoveryV0_1 | undefined> {
  const plan = planGeneralizedFunctionalDiscoveryV0_1(input.word);
  if (!plan || (!input.kaikkiAvailable && !input.albanetSourceAdapter)) return undefined;
  const albaNetSenses = (form: string): GeneralizedSourceSenseV0_1[] =>
    (input.albanetSourceAdapter?.getLemmaRecords(form) ?? []).flatMap((record) =>
      record.definitions.flatMap((gloss, glossOrdinal) => gloss && gloss.length <= 1200 ? [{
        family: "AlbaNet" as const, form: record.lemma,
        partOfSpeech: record.synsetId.endsWith("-n") ? "noun"
          : record.synsetId.endsWith("-v") ? "verb" : null,
        recordId: record.sourceRecordId, locator: record.entryLocator,
        senseId: record.synsetId, senseOrdinal: 0, glossOrdinal, gloss,
      }] : []),
    );
  let sourceLimitsReached = false;
  const capSenses = (senses: GeneralizedSourceSenseV0_1[]) => {
    if (senses.length > MAX_GENERALIZED_SENSES_PER_FORM_V0_1) sourceLimitsReached = true;
    return senses.slice(0, MAX_GENERALIZED_SENSES_PER_FORM_V0_1);
  };
  const usageFacts = new Map<string, readonly AlbanianKaikkiExactLexicalSourceFactV0_1[]>();
  const lookupKaikki = async (form: string) => {
    const lookup = input.kaikkiAvailable ? await input.provider.queryWithMetrics(form).catch(() => null) : null;
    const withinBudget = !lookup || lookup.metrics.indexedLookupBytesRead <= MAX_GENERALIZED_INDEXED_BYTES_PER_FORM_V0_1;
    if (!withinBudget) sourceLimitsReached = true;
    const result = withinBudget ? lookup?.result : null;
    const facts = result?.status === "MATCHES_FOUND" ? result.facts : [];
    usageFacts.set(form, facts);
    return generalizedKaikkiSensesV0_1(form, facts);
  };
  const components: GeneralizedSourceSenseV0_1[] = [];
  // The plan contains unique keys. Bound in-flight source lookups separately from total work.
  for (let i = 0; i < plan.lookups.length; i += 8) {
    const batch = await Promise.all(plan.lookups.slice(i, i + 8).map(async (form) => [
      ...await lookupKaikki(form), ...albaNetSenses(form),
    ]));
    for (const senses of batch) components.push(...capSenses(senses));
  }
  // Resolve only noun-lemma pointers originating in these component records.
  // The target, broader related-form evidence and target comparison indexes are excluded.
  const plannedForms = new Set(plan.lookups);
  const targetForm = generalizedFormKeyV0_1(input.word);
  const lemmaForms = [...new Set(components.flatMap((source) => {
    const lemma = generalizedPluralLemmaV0_1(source);
    return lemma && lemma !== targetForm && !plannedForms.has(lemma) ? [lemma] : [];
  }))];
  if (lemmaForms.length > 8) sourceLimitsReached = true;
  const componentLemmas = (await Promise.all(lemmaForms.slice(0, 8).map(async (lemma) =>
    capSenses((await lookupKaikki(lemma)).filter(({ partOfSpeech }) => partOfSpeech === "noun")),
  ))).flat();
  const nativeUsage: NativeUsageBindingV0_1[] = [];
  // Keep witnessed senses beyond the ordinary per-form cap (and usage-only
  // inflections) available for replay without expanding ordinary comparisons.
  const nativeUsageSenses: GeneralizedSourceSenseV0_1[] = [];
  const retainUsageSense = (sense: GeneralizedSourceSenseV0_1) => {
    if (![...components, ...componentLemmas, ...nativeUsageSenses].some((row) =>
      sameGeneralizedSourceSenseV0_1(row, sense))) nativeUsageSenses.push(sense);
  };
  const newForms = new Set<string>();
  const seenUsage = new Set<string>();
  for (const split of plan.splits) for (const [noun, predicate] of [split, [split[1], split[0]]] as const) {
    const writtenNoun = noun.forms[0]!;
    const nounSenses = components.filter((sense) => sense.family === "Kaikki" &&
      sense.partOfSpeech === "noun" && generalizedFormKeyV0_1(sense.form) === writtenNoun);
    if (!nounSenses.length) continue;
    const nounLemmas = nounSenses.flatMap((sense) => {
      const lemma = generalizedPluralLemmaV0_1(sense);
      return lemma ? [...components, ...componentLemmas].filter((base) =>
        base.family === "Kaikki" && base.partOfSpeech === "noun" &&
        generalizedFormKeyV0_1(base.form) === lemma && !generalizedPluralLemmaV0_1(base)) : [sense];
    });
    for (const span of [predicate.span, ...predicate.smaller]) {
      if (span.start !== predicate.span.start) continue;
      const verbForm = generalizedFormKeyV0_1(span.surface);
      const facts = usageFacts.get(verbForm) ?? [];
      const actionSenses = generalizedKaikkiSensesV0_1(verbForm, facts);
      for (const action of actionSenses) {
        if (action.partOfSpeech !== "verb" || !action.senseId || action.glossOrdinal !== 0) continue;
        const owner = facts.find((fact) => fact.sourceRecordId === action.recordId)?.senses[action.senseOrdinal];
        if (!owner || owner.senseId !== action.senseId) continue;
        const usage = getAlbanianKaikkiSenseUsageServerOnlyV0_1(owner);
        for (const example of usage?.examples ?? []) {
          // A compact source collocation or source-marked phrase is sufficient to
          // investigate, while sentences, cross-references and negation stay out.
          const phrase = /^(→ )?(\p{L}+) (\p{L}+)(?: \(“[^”]+”, literally “([^”]+)”\))?$/u.exec(example.text);
          if (!phrase || generalizedFormKeyV0_1(phrase[2]!) !== verbForm ||
            !(example.tags.includes("collocation") || phrase[1])) continue;
          const usedForm = generalizedFormKeyV0_1(phrase[3]!);
          if (usedForm === targetForm || usedForm === verbForm) continue;
          const key = JSON.stringify([writtenNoun, action.recordId, action.senseId, example.ordinal]);
          if (seenUsage.has(key)) continue;
          seenUsage.add(key);
          if (!usageFacts.has(usedForm)) {
            if (newForms.size >= 4) {
              sourceLimitsReached = true;
              continue;
            }
            newForms.add(usedForm);
            await lookupKaikki(usedForm);
          }
          const used = generalizedKaikkiSensesV0_1(usedForm, usageFacts.get(usedForm) ?? [])
            .filter((sense) => sense.partOfSpeech === "noun" && sense.senseId);
          const bindings = used.flatMap((usedNoun) => {
            const lemma = generalizedPluralLemmaV0_1(usedNoun);
            return nounLemmas.filter((base) => base.senseId &&
              (sameGeneralizedSourceSenseV0_1(usedNoun, base) ||
                lemma === generalizedFormKeyV0_1(base.form)) &&
              (!phrase[4] || phrase[4].endsWith(" " + base.gloss)))
              .map((base) => ({ usedNoun, nounSenseId: base.senseId! }));
          });
          if (bindings.length !== 1) continue;
          if (nativeUsage.length >= MAX_NATIVE_USAGE_BINDINGS_V0_1) {
            sourceLimitsReached = true;
            continue;
          }
          const [binding] = bindings;
          retainUsageSense(action);
          retainUsageSense(binding!.usedNoun);
          nativeUsage.push({ action, writtenNoun, ...binding!, exampleOrdinal: example.ordinal,
            role: usage?.tags.includes("transitive") && !usage.tags.includes("intransitive") ? "object" : "noun complement" });
        }
      }
    }
  }
  const proposalInput = { word: input.word, components, sourceLimitsReached,
    ...(componentLemmas.length ? { componentLemmas } : {}),
    ...(nativeUsage.length ? { nativeUsage } : {}),
    ...(nativeUsageSenses.length ? { nativeUsageSenses } : {}) };
  const proposals = proposeGeneralizedFunctionalDiscoveryV0_1(proposalInput);
  if (!proposals) return undefined;

  const targets = capSenses(input.wholeWordContext
    ? wholeWordComparisonSensesV0_1(input.wholeWordContext, input.explicitTargetSelection, input.targetFacts[0]?.sourceRecordId)
    : [
        ...generalizedKaikkiSensesV0_1(input.word, input.targetFacts),
        ...(!input.explicitTargetSelection ? albaNetSenses(input.word) : []),
      ]);
  const provisional = { ...proposalInput, targets, comparisons: [], sourceLimitsReached };
  const parsed = generalizedDiscoveryInputSchemaV0_1.safeParse(provisional);
  if (!parsed.success) return undefined;
  const result = compareGeneralizedFunctionalProposalsV0_1(proposals, parsed.data.targets, [], sourceLimitsReached);
  if (!result) return undefined;
  const lemmas = [...new Set(targets.filter(({ family }) => family === "Kaikki")
    .flatMap(({ gloss }) => generalizedComparisonLemmasV0_1(gloss)))];
  const archivePath = lemmas.length && result.alternatives.some(({ direction, nativeUsage }) => direction && !nativeUsage)
    ? await resolveOewnArchivePathServerOnlyV0_1() : null;
  if (!archivePath) return { input: parsed.data, result };
  const comparisons = await lookupOewnDefinitionComparisonsServerOnlyV0_1(
    lemmas.slice(0, MAX_GENERALIZED_COMPARISON_LEMMAS_V0_1), archivePath,
  );
  const compared = generalizedDiscoveryInputSchemaV0_1.safeParse({
    ...parsed.data, comparisons: comparisons.senses,
    sourceLimitsReached: sourceLimitsReached || comparisons.capped || lemmas.length > MAX_GENERALIZED_COMPARISON_LEMMAS_V0_1,
  });
  if (!compared.success) return { input: parsed.data, result };
  const comparedResult = compareGeneralizedFunctionalProposalsV0_1(
    proposals, compared.data.targets, compared.data.comparisons, compared.data.sourceLimitsReached,
  );
  return comparedResult ? { input: compared.data, result: comparedResult } : { input: parsed.data, result };
}

async function buildAlbanianLexicalReadingV0_1(input: Readonly<{
  word: string;
  albanianSourceRecordId?: string;
  facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
  analyses: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[];
  sourceStatus: AlbanianKaikkiExactLexicalSourceStatusV0_1;
  provider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1;
  albanetSourceAdapter: AlbaNetSourceFamilyAdapterV0_1 | null;
}>): Promise<AlbanianLexicalReadingV0_1> {
  const occupationalRoleResearchCandidates = getAlbanianOccupationalRoleCandidatesForWordV0_1(input.word);
  const matchingTargetRecords = input.facts.filter((fact) =>
    fact.languageCode === "sq" && fact.language === "Albanian" &&
    normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(input.word) &&
    fact.partOfSpeech !== "name",
  );
  const hasThreeComponentTarget = matchingTargetRecords.some((fact) =>
    sourceComponentReferencesV0_1(fact)?.relation === "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND",
  );
  const targetIdentityReason = hasThreeComponentTarget
    ? matchingTargetRecords.length !== 1
      ? new Set(matchingTargetRecords.map((fact) => fact.sourceRecordId)).size !== matchingTargetRecords.length
        ? "SOURCE_TARGET_RECORD_IDENTITY_DUPLICATE"
        : "SOURCE_TARGET_RECORD_IDENTITY_AMBIGUOUS"
      : !matchingTargetRecords[0] ||
        !hasValidUniqueAlbanianSourceRecordIdV0_1(matchingTargetRecords[0], input.facts)
        ? "SOURCE_TARGET_RECORD_IDENTITY_INVALID"
        : null
    : null;
  const hasExplicitSourceRecordSelection = input.albanianSourceRecordId !== undefined;
  const explicitSourceRecordSelection = !hasExplicitSourceRecordSelection
    ? null
    : input.sourceStatus.status === "NOT_QUERIED"
      ? Object.freeze({ fact: null, reasonCode: "ALBANIAN_SOURCE_RECORD_SELECTOR_REQUIRES_ALBANIAN_INPUT" })
      : resolveAlbanianSourceRecordSelectionV0_1({
          word: input.word,
          sourceRecordId: input.albanianSourceRecordId!,
          facts: input.facts,
        });
  const sourceRecordSelectionReason = targetIdentityReason ?? explicitSourceRecordSelection?.reasonCode ?? null;
  const primary = targetIdentityReason
    ? null
    : hasThreeComponentTarget
      ? hasExplicitSourceRecordSelection
        ? explicitSourceRecordSelection?.fact ?? null
        : matchingTargetRecords[0] ?? null
      : hasExplicitSourceRecordSelection
        ? explicitSourceRecordSelection?.fact ?? null
        : input.facts.find((fact) =>
            normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(input.word) &&
            fact.partOfSpeech !== "name",
          ) ?? input.facts[0] ?? null;
  const evaluatedFacts = hasExplicitSourceRecordSelection
    ? primary ? Object.freeze([primary]) : Object.freeze([])
    : input.facts;
  const albaNetTargetRecords = input.albanetSourceAdapter?.getLemmaRecords(input.word) ?? [];
  const discoveryAllowed = !(sourceRecordSelectionReason && hasExplicitSourceRecordSelection);
  const factsById = new Map(input.facts.map((fact) => [fact.sourceRecordId, fact]));
  const wholeWordInput = discoveryAllowed && input.sourceStatus.status !== "NOT_QUERIED"
    ? {
        inputForm: input.word,
        facts: input.facts,
        albaNetTargets: albaNetTargetRecords,
        useBySense: (recordId: string, ordinal: number) => {
          const sense = factsById.get(recordId)?.senses[ordinal];
          const usage = sense && getAlbanianKaikkiWholeWordUsageServerOnlyV0_1(sense);
          return usage ? { tags: [...usage.tags], exampleOrdinals: [...usage.exampleOrdinals] } : undefined;
        },
      }
    : undefined;
  let sourceOnlyWholeWordContext = wholeWordInput && buildAlbanianWholeWordContextV0_1(wholeWordInput);
  if (wholeWordInput && sourceOnlyWholeWordContext) {
    const lemmas = comparativePurposeLemmasV0_1(sourceOnlyWholeWordContext);
    const archive = lemmas.length ? await resolveOewnArchivePathServerOnlyV0_1().catch(() => null) : null;
    if (archive) {
      const comparisons = new Map<string, ComparativeLookup>();
      for (const lemma of lemmas) {
        const lookup = await lookupOewnDefinitionComparisonsServerOnlyV0_1([lemma], archive);
        if (lookup.senses.length) comparisons.set(lemma, lookup);
      }
      if (comparisons.size) {
        sourceOnlyWholeWordContext = buildAlbanianWholeWordContextV0_1({ ...wholeWordInput, comparisons });
      }
    }
  }
  const fiveWindowsComparison = hasExplicitSourceRecordSelection && !primary
    ? null
    : await buildFiveWindowsComparisonV0_1({
        word: input.word,
        facts: evaluatedFacts,
        sourceStatus: input.sourceStatus,
        provider: input.provider,
      });
  const senseAlignedLexicalRole = await buildAlbanianSenseAlignedLexicalRoleEvidenceV0_1({
    word: input.word,
    facts: evaluatedFacts,
    sourceStatus: input.sourceStatus,
    albanetSourceAdapter: input.albanetSourceAdapter,
  });
  const nativeSeparativeEventToStateInput: NativeSeparativeEventToStateInputV0_1 | undefined =
    albaNetTargetRecords.length > 0 ? {
      inputForm: input.word,
      sourceIdentity: {
        sourceFamilyId: ALBANET_SOURCE_FAMILY_ID_V0_1,
        revision: ALBANET_SOURCE_REVISION_V0_1,
        sha256: ALBANET_SOURCE_FILE_SHA256_V0_1,
        bytes: ALBANET_SOURCE_FILE_BYTES_V0_1,
      },
      targetSenses: albaNetTargetRecords.map((record) => ({
        sourceRecordId: record.sourceRecordId,
        synsetId: record.synsetId,
        lemma: record.lemma,
        definitions: [...record.definitions],
        examples: [...record.examples],
        entryLocator: record.entryLocator,
        sourceStatus: "SOURCE_REPORTED_UNREVIEWED_RESEARCH_CANDIDATE" as const,
      })),
    } : undefined;
  const nativeSeparativeEventToState = nativeSeparativeEventToStateInput
    ? buildNativeSeparativeEventToStateV0_1(nativeSeparativeEventToStateInput) ?? undefined
    : undefined;

  const wholeWordContext = attachWholeWordSeparativeHypothesesV0_1(
    sourceOnlyWholeWordContext, nativeSeparativeEventToState,
  );
  const wholeWordFields = wholeWordContext ? { wholeWordContext } : {};
  const sourceLookupCache = new Map<string, ReturnType<typeof input.provider.queryWithMetrics>>();
  const sharedDiscoveryProvider: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1 = {
    ...input.provider,
    queryWithMetrics: (query: unknown) => {
      const key = typeof query === "string"
        ? normalizedAlbanianFormV0_1(query)
        : JSON.stringify(query) ?? String(query);
      const previous = sourceLookupCache.get(key);
      if (previous) return previous;
      const pending = input.provider.queryWithMetrics(query);
      sourceLookupCache.set(key, pending);
      return pending;
    },
  };
  const [generalizedDiscovery, recursiveDiscovery, independentDiscovery] = discoveryAllowed
    ? await Promise.all([
        input.sourceStatus.status === "NOT_QUERIED"
          ? Promise.resolve(undefined)
          : discoverGeneralizedAlbanianReadingV0_1({
              word: input.word,
              wholeWordContext,
              kaikkiAvailable: input.sourceStatus.status !== "UNAVAILABLE",
              targetFacts: evaluatedFacts,
              provider: sharedDiscoveryProvider,
              albanetSourceAdapter: input.albanetSourceAdapter,
              explicitTargetSelection: hasExplicitSourceRecordSelection,
            }).catch(() => undefined),
        discoverRecursiveFunctionalEmbryoV0_1({
          wholeWordContext,
          word: input.word,
          targetFacts: evaluatedFacts,
          provider: sharedDiscoveryProvider,
          sourceStatus: input.sourceStatus,
          albanetSourceAdapter: input.albanetSourceAdapter,
          explicitTargetSelection: hasExplicitSourceRecordSelection,
        }).catch(() => undefined),
        input.sourceStatus.status !== "UNAVAILABLE" && input.sourceStatus.status !== "NOT_QUERIED"
          ? discoverIndependentComponentRecords(input.word, sharedDiscoveryProvider)
          : Promise.resolve(undefined),
      ])
    : [undefined, undefined, undefined];
  const independentComponentRecords = independentDiscovery?.records ?? [];
  const linkedActivityEvidence = independentDiscovery?.linkedActivityEvidence;
  const partialComponentRecords = localActivityRecords(input.word, independentComponentRecords);
  const reciprocalAnchor = recursiveDiscovery && validatedLinkedActivityV0_1(linkedActivityEvidence);
  const reciprocalArchive = reciprocalAnchor &&
    investigateLocalJointActivityV0_1(input.word, partialComponentRecords, reciprocalAnchor.noun, reciprocalAnchor.expansion?.form)
      .some(({ temporal, sourceLinked }) => sourceLinked && !temporal)
    ? await resolveOewnArchivePathServerOnlyV0_1().catch(() => null)
    : undefined;
  const reciprocalActivityEvidence = reciprocalArchive && reciprocalAnchor
    ? await discoverReciprocalActivityEvidence(reciprocalAnchor.verb, reciprocalArchive).catch(() => undefined)
    : undefined;
  const generalizedFields = generalizedDiscovery ? { generalizedFunctionalDiscovery: generalizedDiscovery } : {};
  let contextualRecursive = recursiveDiscovery;
  let contextualVoiceEvidence: ReturnType<typeof recursiveVoiceEvidenceSchemaV0_1.parse> = [];
  if (recursiveDiscovery) {
    const parsed = recursiveVoiceEvidenceSchemaV0_1.safeParse(input.analyses.slice(0, 24).map((analysis) => ({
      sourceRecordId: analysis.sourceRecordId, soundIndex: analysis.soundIndex,
      rawIpa: analysis.rawIpa, status: analysis.status, voicePath: analysis.voicePath,
      reasonCodes: analysis.reasonCodes,
    })));
    const voiceEvidence = parsed.success ? parsed.data : [];
    contextualVoiceEvidence = voiceEvidence;
    contextualRecursive = { ...recursiveDiscovery, voiceEvidence,
      ...(reciprocalActivityEvidence ? { input: { ...recursiveDiscovery.input, reciprocalActivityEvidence } } : {}),
      ...(partialComponentRecords.length ? { partialComponentRecords } : {}),
      ...(linkedActivityEvidence ? { linkedActivityEvidence } : {}) };
  }
  let recursiveFields = contextualRecursive
    ? { recursiveFunctionalEmbryoDiscovery: contextualRecursive }
    : {};

  if (!primary) {
    if (contextualRecursive) {
      const voiceInvestigation = investigateRecursiveVoicesV0_1(
        contextualRecursive.input, contextualRecursive.result, contextualVoiceEvidence);
      const contextualResult = { ...contextualRecursive.result,
        voiceInvestigations: voiceInvestigation.investigations,
        voiceInvestigationsTruncated: voiceInvestigation.truncated };
      const integrated = buildIntegratedReasoningWithDerivativeEvidence(
        contextualRecursive.input, contextualResult, {
          wholeWordContext,
          generalized: generalizedDiscovery,
          nativeSeparativeEventToState,
          nativeSeparativeEventToStateInput,
          partialComponentRecords,
          linkedActivityEvidence,
          relationalPointerEvidence: contextualRecursive.relationalPointerEvidence,
        });
      contextualRecursive = { ...contextualRecursive, input: integrated.input, result: {
        ...contextualResult, integratedFunctionalReasoning: integrated.integratedFunctionalReasoning,
      } };
      recursiveFields = { recursiveFunctionalEmbryoDiscovery: contextualRecursive };
    }
    return Object.freeze({
      status: "NULL",
      ...wholeWordFields,
      ...generalizedFields,
      ...recursiveFields,
      primarySourceFact: null,
      sourcePronunciation: null,
      relatedForms: Object.freeze([]),
      relatedCandidateEvaluations: Object.freeze([]),
      functionalFamilyReading: null,
      occupationalRoleResearchCandidates,
      senseAlignedLexicalRole,
      fiveWindowsComparison,
      sourceLinkedComponentReading: null,
      sourceLinkedComparison: null,
      ...(nativeSeparativeEventToState ? { nativeSeparativeEventToState } : {}),
      ...(nativeSeparativeEventToState && nativeSeparativeEventToStateInput
        ? { nativeSeparativeEventToStateInput }
        : {}),
      functionalMeaningBridge: nullFunctionalMeaningBridgeV0_1({
        sourceFacts: null,
        reasonCodes: Object.freeze([sourceRecordSelectionReason ?? "PRIMARY_SOURCE_RECORD_NOT_FOUND"]),
      }),
      composition: nullCompositionV0_1(),
      interpretation: Object.freeze({
        status: "UNKNOWN_OR_NULL",
        statement: null,
        alternatives: Object.freeze([]),
        basis: Object.freeze(sourceRecordSelectionReason ? [sourceRecordSelectionReason] : []),
        claimBoundary: targetIdentityReason
          ? "The three-component target source identity is ambiguous or invalid; no target record or functional hypothesis is selected."
          : sourceRecordSelectionReason
            ? "The explicit Albanian source-record selection is invalid, mismatched, or unresolved; no source record or functional hypothesis is selected."
          : "No exact Albanian source fact is available; no product reading is claimed.",
      }),
    });
  }

  const sourcePronunciation = input.analyses.find((analysis) =>
    analysis.sourceRecordId === primary.sourceRecordId && analysis.status === "SUPPORTED",
  ) ?? input.analyses.find((analysis) => analysis.sourceRecordId === primary.sourceRecordId) ?? null;
  const related = primary.relatedForms ?? [];
  const relatedLookupIndexes = new Set<number>();
  let relatedFormLookupCount = 0;
  let derivedFormLookupCount = 0;
  related.forEach((relation, index) => {
    const lookupLimit = relation.relation === "SOURCE_DERIVED_FORM" ? 39 : 8;
    const lookupCount = relation.relation === "SOURCE_DERIVED_FORM"
      ? derivedFormLookupCount++
      : relatedFormLookupCount++;
    if (lookupCount < lookupLimit) relatedLookupIndexes.add(index);
  });
  const relatedResultsWithFacts = await Promise.all(related.map(async (relation, index) => {
    if (!relatedLookupIndexes.has(index)) {
      return Object.freeze({
        publicResult: Object.freeze({
          form: relation.form,
          entryLocator: relation.entryLocator,
          relation: relation.relation,
          sourceRelationAssertion: relation.sourceRelationAssertion,
          resolution: "UNRESOLVED" as const,
          sourceRecordId: null,
          partOfSpeech: null,
          meaningGlosses: Object.freeze([]),
          etymologyText: null,
        }),
        resolved: null,
        uniqueRelatedRecord: false,
      });
    }
    try {
      const result = await input.provider.query(relation.form);
      const resolved = result.status === "MATCHES_FOUND"
        ? result.facts.find((fact) => fact.partOfSpeech !== "name") ?? result.facts[0] ?? null
        : null;
      const uniqueRelatedRecord = result.status === "MATCHES_FOUND" &&
        result.facts.filter((fact) => fact.partOfSpeech !== "name").length === 1;
      const publicResult = Object.freeze({
        form: relation.form,
        entryLocator: resolved?.entryLocator ?? relation.entryLocator,
        relation: relation.relation,
        sourceRelationAssertion: relation.sourceRelationAssertion,
        resolution: resolved ? "RESOLVED" as const : "UNRESOLVED" as const,
        sourceRecordId: resolved?.sourceRecordId ?? null,
        partOfSpeech: resolved?.partOfSpeech ?? null,
        meaningGlosses: resolved ? distinctGlossesV0_1([resolved]) : Object.freeze([]),
        etymologyText: resolved?.etymologyText ?? null,
      });
      return Object.freeze({ publicResult, resolved, uniqueRelatedRecord });
    } catch {
      return Object.freeze({
        publicResult: Object.freeze({
          form: relation.form,
          entryLocator: relation.entryLocator,
          relation: relation.relation,
          sourceRelationAssertion: relation.sourceRelationAssertion,
          resolution: "UNRESOLVED" as const,
          sourceRecordId: null,
          partOfSpeech: null,
          meaningGlosses: Object.freeze([]),
          etymologyText: null,
        }),
        resolved: null,
        uniqueRelatedRecord: false,
      });
    }
  }));
  const relatedResults = Object.freeze(relatedResultsWithFacts.map(({ publicResult }) => publicResult));
  const primaryProjection = sourceRecordProjectionV0_1(primary, input.analyses);
  const relatedCandidateEvaluations = relatedResultsWithFacts.map(({ publicResult, resolved }, index) => {
    const relatedForm = related[index]!;
    const comparison = buildSourceLinkedComparisonV0_1({
      primary,
      primaryAnalyses: input.analyses,
      relatedForm,
      related: resolved,
    });
    const bridge = buildAlbanianFunctionalMeaningBridgeV0_1({
      primary: primaryProjection,
      comparison,
      related: resolved
        ? sourceRecordProjectionV0_1(resolved, projectAlbanianKaikkiFactSourceIpaToSevenVoicesV0_1(resolved))
        : null,
      sourceRelationAssertion: relatedForm.sourceRelationAssertion,
      sourceRelation: relatedForm.relation,
    });
    return Object.freeze({
      relatedForm: publicResult.form,
      sourceRelation: publicResult.relation,
      sourceRelationAssertion: publicResult.sourceRelationAssertion,
      resolution: publicResult.resolution,
      sourceLinkedComparison: comparison,
      functionalMeaningBridge: bridge,
    });
  });
  const targetAuthoredEtymologyCandidate = input.sourceStatus.status === "MATCHES_FOUND"
    ? await buildTargetAuthoredEtymologyCandidateV0_1({
        target: primary,
        targetFacts: evaluatedFacts.filter((fact) =>
          normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(input.word) &&
          fact.partOfSpeech !== "name",
        ),
        provider: input.provider,
      })
    : null;
  const allRelatedCandidateEvaluations = targetAuthoredEtymologyCandidate
    ? Object.freeze([...relatedCandidateEvaluations, targetAuthoredEtymologyCandidate])
    : Object.freeze(relatedCandidateEvaluations);
  const functionalFamilyReading = buildAlbanianFunctionalFamilyReadingV0_1({
    primary: primaryProjection,
    uniquePrimaryRecord: input.facts.filter((fact) =>
      normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(input.word) &&
      fact.partOfSpeech === primary.partOfSpeech,
    ).length === 1,
    sourceStatus: input.sourceStatus,
    candidates: allRelatedCandidateEvaluations,
    uniqueRelatedRecords: relatedResultsWithFacts.map(({ uniqueRelatedRecord }) => uniqueRelatedRecord),
  });
  const selectedRelatedCandidate = allRelatedCandidateEvaluations.find(({ sourceLinkedComparison, functionalMeaningBridge }) =>
    sourceLinkedComparison.status === "SUPPORTED" && functionalMeaningBridge.status === "SUPPORTED",
  ) ?? allRelatedCandidateEvaluations.find(({ functionalMeaningBridge }) => functionalMeaningBridge.status === "SUPPORTED")
    ?? allRelatedCandidateEvaluations.find(({ sourceLinkedComparison }) => sourceLinkedComparison.status === "SUPPORTED")
    ?? allRelatedCandidateEvaluations[0]
    ?? null;
  const sourceLinkedComparison = selectedRelatedCandidate?.sourceLinkedComparison ?? null;
  const selectedRelatedFunctionalBridge = selectedRelatedCandidate?.functionalMeaningBridge ?? null;
  const targetComponentEvidence = sourceComponentReferencesV0_1(primary);
  const oewnArchivePath = reciprocalArchive === undefined
    ? await resolveOewnArchivePathServerOnlyV0_1() : reciprocalArchive;
  const sourceLinkedComponentReading = (
    targetComponentEvidence?.relation === "SOURCE_AUTHORED_AF_TEMPLATE" ||
    targetComponentEvidence?.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE"
  ) &&
    selectedRelatedFunctionalBridge?.status === "SUPPORTED" &&
    !(oewnArchivePath && (
      targetComponentEvidence.relation === "SOURCE_AUTHORED_AF_TEMPLATE" ||
      targetComponentEvidence.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE"
    ))
    ? null
    : await buildSourceLinkedComponentReadingV0_1({
        primary,
        primaryAnalyses: input.analyses,
        provider: input.provider,
      });
  const independentFunctionalCompositionInput = oewnArchivePath &&
    input.sourceStatus.status === "MATCHES_FOUND" && hasValidUniqueAlbanianSourceRecordIdV0_1(primary, input.facts)
    ? await discoverIndependentCompositionInput({ word: input.word, primary, lexicalRecords: independentComponentRecords, oewnArchivePath })
    : undefined;
  const independentFunctionalComposition = independentFunctionalCompositionInput
    ? buildIndependentFunctionalCompositionV0_1(independentFunctionalCompositionInput)
    : null;
  const nativeDomainToAgentSourceDerivedInput = oewnArchivePath && !sourceLinkedComponentReading &&
    primary.partOfSpeech === "noun" && input.sourceStatus.status === "MATCHES_FOUND" &&
    hasValidUniqueAlbanianSourceRecordIdV0_1(primary, input.facts)
    ? await sourceDerivedDomainBaseInputV0_1({ target: primary, targetAnalyses: input.analyses, provider: input.provider })
    : undefined;
  const nativeDomainToAgent = oewnArchivePath &&
    (sourceLinkedComponentReading?.relation.relation === "SOURCE_AUTHORED_AF_TEMPLATE" ||
      sourceLinkedComponentReading?.relation.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE" ||
      nativeDomainToAgentSourceDerivedInput) &&
    primary.partOfSpeech === "noun" && input.sourceStatus.status === "MATCHES_FOUND" &&
    hasValidUniqueAlbanianSourceRecordIdV0_1(primary, input.facts)
    ? buildNativeDomainToAgentV0_1(
        input.word,
        sourceLinkedComponentReading?.relation.relation === "SOURCE_AUTHORED_AF_TEMPLATE" ||
          sourceLinkedComponentReading?.relation.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE"
          ? sourceLinkedComponentReading
          : null,
        await lookupOewnAgentFramesServerOnlyV0_1(distinctGlossesV0_1([primary]), oewnArchivePath),
        nativeDomainToAgentSourceDerivedInput,
      )
    : null;
  const nativeCognitiveStateToContentSourceInput = oewnArchivePath &&
    primary.partOfSpeech === "noun" && input.sourceStatus.status === "MATCHES_FOUND" &&
    hasValidUniqueAlbanianSourceRecordIdV0_1(primary, input.facts)
    ? await sourceReportedCognitiveStateInputV0_1({
        target: primary,
        targetAnalyses: input.analyses,
        provider: input.provider,
      })
    : undefined;
  const nativeCognitiveStateToContent = oewnArchivePath && nativeCognitiveStateToContentSourceInput
    ? buildNativeCognitiveStateToContentV0_1(
        input.word,
        nativeCognitiveStateToContentSourceInput,
        await lookupOewnCognitiveStateFramesServerOnlyV0_1(
          nativeCognitiveStateToContentSourceInput.bases.flatMap(({ base }) =>
            base.sourceSenses?.flatMap((sense) => sense.glosses) ?? [],
          ),
          oewnArchivePath,
        ),
      )
    : null;
  if (contextualRecursive) {
    const componentEvidence = sourceLinkedComponentReading?.components.flatMap((component) =>
      component.pronunciationVariants.map((variant) => ({
        sourceRecordId: component.sourceRecordId, soundIndex: variant.soundIndex,
        rawIpa: variant.rawIpa, status: variant.status, voicePath: variant.voicePath, reasonCodes: variant.reasonCodes,
      })));
    const parsed = recursiveVoiceEvidenceSchemaV0_1.safeParse([
      ...(contextualRecursive.voiceEvidence ?? []), ...(componentEvidence ?? []),
    ].slice(0, 24));
    const fallback = recursiveVoiceEvidenceSchemaV0_1.safeParse(contextualRecursive.voiceEvidence ?? []);
    const availableEvidence = parsed.success ? parsed.data : fallback.success ? fallback.data : null;
    if (availableEvidence) {
      const voiceInvestigation = investigateRecursiveVoicesV0_1(
        contextualRecursive.input, contextualRecursive.result, availableEvidence);
      const voiceResult = { ...contextualRecursive.result, voiceInvestigations: voiceInvestigation.investigations,
        voiceInvestigationsTruncated: voiceInvestigation.truncated };
      const lemmas = predicateComparisonLemmasV0_1(voiceResult);
      const predicateFrames = oewnArchivePath && lemmas.length
        ? (await lookupOewnDefinitionComparisonsServerOnlyV0_1(lemmas, oewnArchivePath)).senses
          .filter((sense) => sense.partOfSpeech === "verb")
        : [];
      const integrated = buildIntegratedReasoningWithDerivativeEvidence(
        contextualRecursive.input, voiceResult, {
          wholeWordContext,
          predicateFrames,
          generalized: generalizedDiscovery,
          independentComposition: independentFunctionalComposition ?? undefined,
          independentCompositionInput: independentFunctionalCompositionInput,
          nativeDomainToAgent,
          nativeDomainToAgentSourceDerivedInput,
          nativeDomainToAgentComponentReading: sourceLinkedComponentReading,
          nativeCognitiveStateToContent,
          nativeCognitiveStateToContentSourceInput,
          nativeSeparativeEventToState,
          nativeSeparativeEventToStateInput,
          partialComponentRecords,
          linkedActivityEvidence,
          relationalPointerEvidence: contextualRecursive.relationalPointerEvidence,
        });
      contextualRecursive = { ...contextualRecursive, input: integrated.input,
        voiceEvidence: availableEvidence, ...(predicateFrames.length ? { predicateFrames } : {}), result: {
          ...voiceResult, integratedFunctionalReasoning: integrated.integratedFunctionalReasoning,
        } };
      recursiveFields = { recursiveFunctionalEmbryoDiscovery: contextualRecursive };
    }
  }
  const targetRoleFunctionalBridge = input.sourceStatus.status === "MATCHES_FOUND"
    ? buildTargetRoleAgentFunctionalBridgeV0_1({
        targetFact: primary,
        targetRecord: primaryProjection,
        queriedFacts: evaluatedFacts,
        queryForm: input.word,
        componentReading: sourceLinkedComponentReading,
      })
    : null;
  const targetRoleIdentityFailure = (() => {
    const targetRecords = evaluatedFacts.filter((fact) =>
      fact.language === "Albanian" && fact.languageCode === "sq" &&
      normalizedAlbanianFormV0_1(fact.form) === normalizedAlbanianFormV0_1(input.word) &&
      fact.partOfSpeech !== "name",
    );
    const targetRoleCandidates = targetRecords.filter((fact) =>
      fact.partOfSpeech === "noun" &&
      hasValidTargetRoleSourceTemplateV0_1(fact) &&
      qualifyingSourceSenseAgentEvidenceV0_1(sourceRecordProjectionV0_1(fact, [])) !== null,
    );
    if (targetRoleCandidates.length > 0 && targetRecords.length > 1) {
      return "SOURCE_TARGET_RECORD_IDENTITY_AMBIGUOUS";
    }
    if (targetRoleCandidates.length === 1 && targetRecords.length === 1 &&
      !hasValidUniqueAlbanianSourceRecordIdV0_1(targetRecords[0]!, input.facts)) {
      return "SOURCE_TARGET_RECORD_IDENTITY_INVALID";
    }
    return null;
  })();
  const functionalMeaningBridge = selectedRelatedFunctionalBridge?.status === "SUPPORTED"
    ? selectedRelatedFunctionalBridge
    : targetRoleFunctionalBridge ?? (targetRoleIdentityFailure
        ? nullFunctionalMeaningBridgeV0_1({
            sourceFacts: bridgeRecordFactsV0_1(primaryProjection, null, null),
            reasonCodes: [targetRoleIdentityFailure],
          })
        : selectedRelatedFunctionalBridge ?? buildAlbanianFunctionalMeaningBridgeV0_1({
            primary: primaryProjection,
            comparison: null,
            sourceRelationAssertion: null,
          }));

  const compositionCandidate = relatedResultsWithFacts.find(({ resolved }) => resolved !== null);
  const relatedFact = compositionCandidate?.resolved ?? null;
  const composition = nullCompositionV0_1(relatedFact?.form ?? null);

  const meaningGlosses = distinctGlossesV0_1([primary]);
  const hasLightMeaning = hasConservativePrimaryIlluminationEvidenceV0_1(primary);
  const hasSupportedPath = sourcePronunciation?.status === "SUPPORTED" &&
    sourcePronunciation.voicePath.length > 0;
  const voicePath = sourcePronunciation?.voicePath.join(" → ") ?? "Null";
  const interpretation = functionalMeaningBridge.status === "SUPPORTED"
    ? buildIntegratedFunctionalReadingInterpretationV0_1(functionalMeaningBridge)
    : hasLightMeaning && hasSupportedPath
      ? Object.freeze({
          status: "EXPLORATORY_ZHEJI_READING" as const,
          statement: `The attested primary-source meaning is placed beside the source-derived ${voicePath} path. As a Zheji-inspired product prompt, this can invite an illumination → clarity reading; the prompt is exploratory and does not claim causation, etymology, or a universal Voice meaning.`,
          alternatives: Object.freeze([
            "The source-linked forms may reflect ordinary lexical or morphological relations.",
            "The Voice path may be only a phonological observation with no semantic force.",
          ]),
          basis: Object.freeze([
            "ATTESTED_SOURCE_GLOSSES",
            "SOURCE_DERIVED_IPA_VOICE_PATH",
            "PRIMARY_SOURCE_GLOSS_EVIDENCE",
          ]),
          claimBoundary: "Exploratory product interpretation only; no historical-origin claim, semantic proof, or automatic interpretation selection.",
        })
      : Object.freeze({
          status: "UNKNOWN_OR_NULL" as const,
          statement: null,
          alternatives: Object.freeze([]),
          basis: Object.freeze([
            "ATTESTED_SOURCE_GLOSSES",
            ...(sourcePronunciation ? ["SOURCE_DERIVED_IPA_VOICE_PATH"] : []),
          ]),
          claimBoundary: "The available source evidence does not authorize a bounded product interpretation; Null is preserved.",
        });

  return Object.freeze({
    status: "SUPPORTED",
    ...wholeWordFields,
    ...generalizedFields,
    ...recursiveFields,
    primarySourceFact: Object.freeze({
      sourceRecordId: primary.sourceRecordId,
      entryLocator: primary.entryLocator,
      form: primary.form,
      partOfSpeech: primary.partOfSpeech,
      meaningGlosses,
      etymologyText: primary.etymologyText ?? null,
    }),
    sourcePronunciation: sourcePronunciation
      ? Object.freeze({
          sourceRecordId: sourcePronunciation.sourceRecordId,
          soundIndex: sourcePronunciation.soundIndex,
          rawIpa: sourcePronunciation.rawIpa,
          status: sourcePronunciation.status,
          voicePath: sourcePronunciation.voicePath,
          reasonCodes: sourcePronunciation.reasonCodes,
        })
      : null,
    relatedForms: Object.freeze(relatedResults),
    relatedCandidateEvaluations: allRelatedCandidateEvaluations,
    functionalFamilyReading,
    occupationalRoleResearchCandidates,
    senseAlignedLexicalRole,
    fiveWindowsComparison,
    sourceLinkedComponentReading,
    ...(independentFunctionalComposition ? {
      independentFunctionalComposition,
      independentFunctionalCompositionInput,
    } : {}),
    ...(nativeDomainToAgent ? { nativeDomainToAgent } : {}),
    ...(nativeDomainToAgent && nativeDomainToAgentSourceDerivedInput
      ? { nativeDomainToAgentSourceDerivedInput }
      : {}),
    ...(nativeCognitiveStateToContent ? { nativeCognitiveStateToContent } : {}),
    ...(nativeCognitiveStateToContent && nativeCognitiveStateToContentSourceInput
      ? { nativeCognitiveStateToContentSourceInput }
      : {}),
    ...(nativeSeparativeEventToState ? { nativeSeparativeEventToState } : {}),
    ...(nativeSeparativeEventToState && nativeSeparativeEventToStateInput
      ? { nativeSeparativeEventToStateInput }
      : {}),
    sourceLinkedComparison,
    functionalMeaningBridge,
    composition,
    interpretation,
  });
}

/**
 * Server-only orchestration seam for the production route and fixture proof.
 * The provider performs async bounded filesystem lookup here; the resulting
 * source records then enter the existing synchronous generic Discovery path.
 */
export async function buildMotivationEngineDiscoveryServerOnlyV0_1(input: {
  word: string;
  albanianSourceRecordId?: string;
  inputLanguage: string;
  inputProfile: string;
  analysis: AnalyzeWordResultV1;
  heart: HeartInstrumentV1;
  profileDerivedVoicePath?: readonly string[] | null;
  provider?: EnglishKaikkiServerOnlyExactIndexProviderV0_1;
  albanianLexicalSourceProvider?: AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1;
  albanetSourceAdapter?: AlbaNetSourceFamilyAdapterV0_1 | null;
  lexinSourceAdapter?: GenericFunctionalWitnessSourceAdapterV1 | null;
}): Promise<MotivationEngineDiscoveryServerOnlyResultV0_1> {
  const provider = input.provider ?? await getProductionProviderV0_1();
  // Keep the profile-derived path in the server/API integration seam. The
  // public Discovery builder remains byte-identical to its S2-pinned contract;
  // this internal view is never returned as API primaryPath.
  const discoveryAnalysis = input.profileDerivedVoicePath?.length
    ? {
        ...input.analysis,
        primaryPath: {
          ...(input.analysis.primaryPath ?? {
            levelPath: "",
            ringPath: "",
          }),
          voicePath: input.profileDerivedVoicePath.join(" → "),
        },
      }
    : input.analysis;
  const queryForms = getMotivationEngineDiscoveryQueryFormsV0_1(input);
  const [resolved, targetLexicalSenseLookupV0_1] = await Promise.all([
    resolveEnglishRecordsV0_1(provider, queryForms),
    lookupExactEnglishTargetSenseV0_1(input, provider),
  ]);
  const albanianLexicalSourceProvider = input.albanianLexicalSourceProvider ?? await getProductionAlbanianLexicalSourceProviderV0_1();
  const albanianLexicalSourceResult = isAlbanianInputV0_1(input)
    ? await albanianLexicalSourceProvider.query(input.word)
    : null;
  const exactLexicalSourceStatus = albanianLexicalSourceResult
    ? {
        status: albanianLexicalSourceResult.status,
        queryForm: albanianLexicalSourceResult.queryForm,
        reasonCode: albanianLexicalSourceResult.reasonCode,
      }
    : {
        status: "NOT_QUERIED" as const,
        queryForm: null,
        reasonCode: "NOT_ALBANIAN_INPUT",
      };
  const albanetSourceAdapter = !isAlbanianInputV0_1(input) || input.albanetSourceAdapter === null
    ? null
    : input.albanetSourceAdapter ?? (await getProductionAlbaNetSourceV0_1()).adapter;
  const lexinSourceAdapter = !isAlbanianInputV0_1(input) || input.lexinSourceAdapter === null
    ? null
    : input.lexinSourceAdapter ?? (await getProductionLexinSourceV0_1()).adapter;
  const sourceAdapters: readonly GenericFunctionalWitnessSourceAdapterV1[] = [
    createAlbanianLexicalSubstrateWitnessAdapterV0_1(),
    createMultilingualDiscoverySubstrateS1LatinWitnessAdapterV0_2(),
    createResolvedEnglishAdapterV0_1(resolved.recordsByQuery),
    ...(isAlbanianInputV0_1(input) && albanetSourceAdapter ? [albanetSourceAdapter] : []),
    ...(isAlbanianInputV0_1(input) && lexinSourceAdapter ? [lexinSourceAdapter] : []),
  ];
  const sourceFamilyBySourceId = new Map<string, string>();
  const sourceDetailsBySourceId = new Map<string, GenericFunctionalWitnessSourceDetailsV1>();
  addStaticSourceFamiliesV0_1(sourceFamilyBySourceId);
  const recordingSourceAdapters = sourceAdapters.map((adapter) =>
    sourceFamilyRecordingAdapterV0_1(adapter, sourceFamilyBySourceId, sourceDetailsBySourceId),
  );

  const discovery = attachMotivationVoicePathProvenanceV0_1(attachSourceFamilyProjectionV0_1(buildMotivationEngineDiscoveryV0_1({
    word: input.word,
    inputLanguage: input.inputLanguage,
    inputProfile: input.inputProfile,
    analysis: discoveryAnalysis,
    heart: input.heart,
    sourceAdapters: recordingSourceAdapters,
  }), sourceFamilyBySourceId, sourceDetailsBySourceId));
  const exactLexicalSourceFacts = albanianLexicalSourceResult?.status === "MATCHES_FOUND"
    ? albanianLexicalSourceResult.facts
    : Object.freeze([]) as readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
  const sourceIpaSevenVoiceAnalyses = projectAlbanianKaikkiFactsSourceIpaToSevenVoicesV0_1(
    exactLexicalSourceFacts,
  );
  return Object.freeze({
    discovery: Object.freeze({
      ...discovery,
      exactLexicalSourceStatus,
      exactLexicalSourceFacts,
      sourceIpaSevenVoiceAnalyses,
      albanianLexicalReading: await buildAlbanianLexicalReadingV0_1({
        word: input.word,
        albanianSourceRecordId: input.albanianSourceRecordId,
        facts: exactLexicalSourceFacts,
        analyses: sourceIpaSevenVoiceAnalyses,
        sourceStatus: exactLexicalSourceStatus,
        provider: albanianLexicalSourceProvider,
        albanetSourceAdapter,
      }),
    }),
    englishProvider: resolved.operationalStatus,
    targetLexicalSenseLookupV0_1,
  });
}
