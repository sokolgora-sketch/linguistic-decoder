export type Mode = "strict" | "open";

import type { RootMapV1 } from "@/shared/deepRoot.rootMap.v1";
import type { DeepRootHeartGateV01 } from "@/shared/deepRootHeartGate.v0.1";
import type { GenericFunctionalWitnessRuntimeProjectionV1 } from "@/shared/openInstrument/genericFunctionalWitnessRuntimeProjection.v1";
import type { WordSpecificFunctionalDepthV0_2 } from "@/shared/openInstrument/wordSpecificFunctionalDepth.v0_2";
import type { DoctrineReadingV2 } from "@/shared/openInstrument/doctrineReadingContract.v2";
import type { NeutralInterpretationSelectionV0_2 } from "@/shared/openInstrument/neutralInterpretationProjection.v0_2";
import type {
  FunctionalMotivationCandidateInterpretationV0_2,
  FunctionalMotivationInterpretationV0_2,
} from "@/shared/openInstrument/functionalMotivationInterpretation.v0_2";
import type { FunctionalMotivationInterpretationV0_3 } from "@/shared/openInstrument/functionalMotivationInterpretation.v0_3";
import type { AnalysisStatusV0_2 } from "@/shared/analysisStatus.v0_2";
import type {
  GenericFunctionalWitnessSourceProvenanceV1,
} from "@/shared/openInstrument/genericFunctionalWitnessDiscovery.v1";
import type {
  AlbanianKaikkiExactLexicalSourceFactV0_1,
  AlbanianKaikkiExactLexicalSourceStatusV0_1,
} from "@/shared/openInstrument/albanianKaikkiServerOnlyExactLexicalSource.v0_1";
import type { AlbanianLexicalReadingV0_1 } from "@/shared/openInstrument/motivationEngineDiscoveryServerOnly.v0_1";
import type { AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1 } from "@/shared/openInstrument/albanianKaikkiSourceIpaSevenVoiceProductInterpretation.v0_1";
import type { MotivationVoicePathProvenanceV0_1 } from "@/shared/openInstrument/motivationEngineDiscoveryServerOnly.v0_1";

/**
 * UI contract for vowel chips. Keep this as the only allowed vowel set.
 * (If engine emits lowercase or other symbols, normalize in adapter.)
 */
export type Vowel = "A" | "E" | "I" | "O" | "U" | "Y" | "Ë";

/**
 * Why something is missing.
 * - "none": engine emitted an explicit empty/none (i.e., present but empty list)
 * - "not_emitted": engine did not emit the field
 * - "malformed": engine emitted the field but with an unexpected type/shape
 * - "unknown": fallback when we cannot categorize
 */
export type MissingState = "none" | "not_emitted" | "malformed" | "unknown";

/**
 * Generic "present or missing" wrapper used to avoid silent emptiness.
 */
export type PresentOrMissing<T> =
  | { kind: "present"; value: T }
  | { kind: "missing"; missing: MissingState; note?: string };

export type RootMapVM = RootMapV1;
export type DoctrineReadingVM = DoctrineReadingV2;
export type FunctionalMotivationInterpretationV0_2VM = FunctionalMotivationInterpretationV0_2;
export type FunctionalMotivationInterpretationV0_3VM = FunctionalMotivationInterpretationV0_3;
export type AnalysisStatusV0_2VM = AnalysisStatusV0_2;
export type FunctionalMotivationCandidateInterpretationV0_2VM = FunctionalMotivationCandidateInterpretationV0_2;

export type SoundRootsWarningVM = {
  code: string;
  domain: string;
};

export type SoundRootsMatchVM = {
  domain: string;
  root?: string;
  carrier?: string;
  gloss?: string;
  note?: string;
};

export type SoundRootsVM = {
  matches: SoundRootsMatchVM[];
  domains: string[];
  claimedDomains: string[];
  missingDomains: string[];
  warnings: SoundRootsWarningVM[];
};

export type ResonanceBucket = "source" | "boundary" | "manifest" | "mixed" | "none";

export type ResonanceReadoutV1 = {
  vowels: string[]; // keep loose; adapter guarantees only Seven-Vowels symbols when present
  bucketCounts: { source: number; boundary: number; manifest: number };
  dominantBucket: ResonanceBucket;
  signature: string;
  polaritySymbol: string;
  colorBand: string[];
  dominantColor: string;
  transitions: string[];
  notes: string[];
};

export type ResonanceProfileV1VM = {
  version: string;
  surface: ResonanceReadoutV1;
  normalized: ResonanceReadoutV1;
};



export type SevenPrinciplesSpectrumSectionVM = {
  vowels: Vowel[];
  indices1: number[];   // 1..7
  ringIndex: number[];  // 0..3 (heart rings)
  colors: string[];
  notes: string[];
  crossesCenter?: boolean; // includes O(4) in 1..7 indexing
  endsOnE?: boolean;       // ends on E (index1=2)
  endsOnË?: boolean;      // ends on Ë (index1=7)
  drift?: "mostly_increasing" | "mostly_decreasing" | "mixed" | "static";
};

export type SevenPrinciplesSpectrumVM = {
  surface: PresentOrMissing<SevenPrinciplesSpectrumSectionVM>;
  functional: PresentOrMissing<SevenPrinciplesSpectrumSectionVM>;
  delta?: {
    same: boolean;
    surface?: string;
    functional?: string;
  };
};

export type PhoneticIpaV0_1VM = {
  ipa: string;
  voices: Vowel[];
  unmapped: string[];
};

export type PronunciationConsonantSegmentV0_1VM = Readonly<{
  segmentIndex: number;
  sourceUnits: readonly string[];
  kind: "consonant";
}>;

export type ZeroConsonantalStructuralRecurrenceV0_1VM = Readonly<{
  identity: readonly string[];
  segmentIndices: readonly number[];
  occurrenceCount: number;
}>;

export type ZeroConsonantalStructuralCompositionV0_1VM = Readonly<{
  schemaVersion: "open-instrument.zero-consonantal-structural-composition.v0_1";
  voicePath: Vowel[];
  variantId: string;
  variantOrder: number;
  sourceProfileId: string;
  sourceNotation: string;
  sourceRevision: string;
  p: number;
  i: readonly number[];
  s: number;
  d: readonly number[];
  a: number;
  r: readonly ZeroConsonantalStructuralRecurrenceV0_1VM[];
}>;

export type SpokenPronunciationVariantV0_1VM = Readonly<{
  sourceForm: string;
  sourcePronunciation: string;
  variantId: string;
  variantOrder: number;
  canonicalVoicePath: Vowel[] | null;
  reasonCode: string | null;
  segments: PronunciationConsonantSegmentV0_1VM[];
  zeroConsonantalStructuralComposition: ZeroConsonantalStructuralCompositionV0_1VM | null;
}>;

export type SpokenPronunciationProvenanceV0_1VM = Readonly<{
  status: "defined" | "null";
  reasonCode: string | null;
  normalizedWord: string;
  sourceProfileId: string;
  sourceNotation: string;
  sourceRevision: string;
  variants: SpokenPronunciationVariantV0_1VM[];
}>;

export interface TelemetryReadout {
  word: string;
  normalizedWord: PresentOrMissing<string>;
  mode: PresentOrMissing<Mode>;
  strictInput: PresentOrMissing<boolean>;
  engineVersion: PresentOrMissing<string>;
  alphabet: PresentOrMissing<string>;
  createdAt: PresentOrMissing<string>;
  principlesPath: PresentOrMissing<string[]>;

  phoneticIpaV0_1: PresentOrMissing<PhoneticIpaV0_1VM>;
  spokenPronunciation: PresentOrMissing<SpokenPronunciationProvenanceV0_1VM>;

voicePath: PresentOrMissing<Vowel[]>;
  voicePathSurface?: PresentOrMissing<Vowel[]>;
  voicePathFunctional?: PresentOrMissing<Vowel[]>;
  voicePathDelta: "MATCH" | "SHIFT" | "DIVERGE" | "NOT_EMITTED";
    sevenPrinciplesSpectrum?: SevenPrinciplesSpectrumVM;
  status: "detected" | "none" | "error";

  counts: {
    candidates: number;
    ops: PresentOrMissing<number>;
    notes: PresentOrMissing<number>;
    signals: PresentOrMissing<number>;
    rejections: PresentOrMissing<number>;
  };
}

export interface EvidenceLedger {
  normalizationSteps: PresentOrMissing<string[]>;
  ops: PresentOrMissing<string[]>;
  notes: PresentOrMissing<string[]>;
  signals: PresentOrMissing<string[]>;
}

export interface DecompositionItemVM {
  part: string;
  role: PresentOrMissing<string>;
  notes: PresentOrMissing<string>;
}

export interface FunctionalCandidateComponentVM {
  embryo: string;
  language: PresentOrMissing<string>;
  plainMeaning: PresentOrMissing<string>;
  evidenceState: PresentOrMissing<string>;
}

export interface CandidateRowVM {
  index: number;
  id: string;

  language: PresentOrMissing<string>;
  form: PresentOrMissing<string>;

  // Candidate evaluation metadata is presentation-only. Invalid values are
  // rejected at the raw-payload boundary rather than reinterpreted as truth.
  status?: PresentOrMissing<"pass" | "fail" | "experimental" | "unknown">;
  confidenceTag?: PresentOrMissing<string>;
  fitTag?: PresentOrMissing<string>;

  // v0.3 honest-provenance: SEED | LLM_PROPOSED | DATASET | USER_ADDED, etc.
  // Surfaced from candidateRecord.source.kind. Multiple interpretations may
  // coexist, so provenance must be visible rather than implied.
  sourceKind: PresentOrMissing<string>;

  // Multi-source functional-research provenance.
  // These fields remain presentation metadata only and do not imply
  // review, production promotion, historical origin, or candidate truth.
  targetWord?: PresentOrMissing<string>;
  targetSenseId?: PresentOrMissing<string>;
  targetSenseLabel?: PresentOrMissing<string>;
  semanticAlignmentStatus?: PresentOrMissing<string>;
  semanticAlignmentSource?: PresentOrMissing<string>;
  semanticAlignmentReasonCodes?: PresentOrMissing<string[]>;
  semanticAlignmentBridge?: PresentOrMissing<string>;
  sourceId?: PresentOrMissing<string>;
  sourceStatus?: PresentOrMissing<string>;
  semanticBridge?: PresentOrMissing<string>;
  evidenceRefs?: PresentOrMissing<string[]>;
  attestationTruth?: PresentOrMissing<string>;
  functionalBridgeTruth?: PresentOrMissing<string>;
  evidenceBasis?: PresentOrMissing<string>;

  // Embryo-first fields are optional because legacy payloads may not emit them.
  // When present, only contractAdapter may lift them from raw analysis data.
  embryo?: PresentOrMissing<string>;
  plainStandaloneGloss?: PresentOrMissing<string>;
  claimType?: PresentOrMissing<string>;
  validationOutcome?: PresentOrMissing<string>;
  rankGroup?: PresentOrMissing<string>;
  claimBoundary?: PresentOrMissing<string>;
  userDecisionPosture?: PresentOrMissing<string>;

  // Logic-first structural-hypothesis truth fields.
  // These remain candidate presentation metadata only; they do not
  // promote structural output into reviewed or production truth.
  discoveryStatus?: PresentOrMissing<string>;
  independentStandaloneMeaning?: PresentOrMissing<string | null>;
  functionalSupportStatus?: PresentOrMissing<string>;
  historicalOriginClaim?: PresentOrMissing<string>;
  candidateTruthClaim?: PresentOrMissing<string>;

  genericFunctionalWitnessRuntimeProjectionV1?:
    PresentOrMissing<GenericFunctionalWitnessRuntimeProjectionV1>;

  // Structured multi-embryo presentation data.
  // Lifted only by contractAdapter from emitted candidate segmentation.
  functionalComponents?:
    PresentOrMissing<FunctionalCandidateComponentVM[]>;

  // Ordered structural context emitted by Analyze V1. This remains optional
  // for legacy payloads and does not imply ranking or truth promotion.
  expansionChain?: PresentOrMissing<string[]>;

  functionalStatement: PresentOrMissing<string>;
  vowelPath: PresentOrMissing<Vowel[]>;
  deepRootHeartGate: PresentOrMissing<DeepRootHeartGateV01>;

  decomposition: PresentOrMissing<DecompositionItemVM[]>;
  ops: PresentOrMissing<string[]>;
  notes: PresentOrMissing<string[]>;
  signals: PresentOrMissing<string[]>;

  raw: unknown;
}

export interface MathTelemetryVM {
  L: PresentOrMissing<number>;
  verdict: PresentOrMissing<string>;
  OI: PresentOrMissing<number>;

  light: PresentOrMissing<number>;
  shadow: PresentOrMissing<number>;
  bridge: PresentOrMissing<number>;

  ringSummary: PresentOrMissing<Record<string, unknown>>;
  levelSummary: PresentOrMissing<Record<string, unknown>>;

  raw: unknown;
}

export interface RejectionItemVM {
  id: string;
  reason: PresentOrMissing<string>;
  raw: unknown;
}

export interface RejectionLogVM {
  items: PresentOrMissing<RejectionItemVM[]>;
}

export interface OriginClaimGatesVM {
  active: boolean;
  flag: "ocg";
  candidateCount: number;
  reasonCounts: Record<string, number>;
}

export type AnalysisStatusCodeV0_1 =
  | "reviewed_functional_evidence"
  | "research_functional_hypothesis"
  | "candidate_only"
  | "structural_unreviewed"
  | "null_no_supported_candidate";

export type AnalysisStatusClaimBoundaryV0_1VM = {
  historicalOriginClaim: "not_claimed";
  historicalTransmissionClaim: "not_claimed";
  winnerClaim: "not_claimed";
  languageSuperiorityClaim: "not_claimed";
  linguisticOwnershipClaim: "not_claimed";
  candidateTruthClaim: "not_claimed";
  structuralOutputIsCandidateTruth: false;
  nullIsValid: true;
};

export type AnalysisStatusV0_1VM = {
  schemaVersion: "open-instrument.analysis-status.v0_1";
  status: AnalysisStatusCodeV0_1;
  summary: string;
  reviewedOperators: string[];
  candidateOnlyOperators: string[];
  researchHypothesisEmbryos: string[];
  structuralTokens: string[];
  claimBoundary: AnalysisStatusClaimBoundaryV0_1VM;
  userDecisionPosture: "user_decides";
};

export type MotivationDiscoveryCandidateV0_1VM = Readonly<{
  candidateId: string;
  candidateLanguage: string;
  candidateForm: string;
  candidateGloss: string;
  candidateEmbryo: string;
  candidateVoicePath: string[];
  sourceFact: Readonly<{
    /** Additive source-tradition provenance used only by presentation aggregation. */
    sourceFamilyId?: string;
    sourceId: string;
    sourceStatus: string;
    attestationTruth: string;
    evidenceRefs: string[];
    sourceUrlOrArchiveRef: string | null;
    entryLocator: string | null;
    sourceProvenance?: GenericFunctionalWitnessSourceProvenanceV1;
    sourceDetails?: Readonly<{
      synsetId: string;
      sourceIdentity?: string;
      definitions: string[];
      examples: string[];
      relationTypes: string[];
      license?: string;
    }>;
  }>;
  derivedStructure: Readonly<{
    minRootId: string;
    protoRoots: string[];
    carrierForms: string[];
    operationIds: string[];
  }>;
  structuralComparison: Readonly<{
    matchClassification: "STRUCTURAL_MOTIVATION_CANDIDATE" | "EXACT_LEXICAL_SELF_MATCH";
    presentationClassification: "STRUCTURAL_MOTIVATION" | "LEXICAL_ENTRY_CONFIRMATION";
    matchedQuery: string;
    inputRepresentationKind: "production_spoken" | "albanian_profile" | "orthographic_profile_derived" | "unknown";
    candidateRepresentationKind: "production_spoken" | "albanian_profile" | "orthographic_profile_derived" | "unknown";
    representationCompatibility: "SAME_REPRESENTATION" | "CROSS_REPRESENTATION" | "NOT_COMPARABLE_ACROSS_REPRESENTATIONS" | "UNKNOWN";
    inputVoicePath: string[];
    candidateVoicePath: string[];
    voiceRelationship: "EXACT_ORDERED_VOICE_MATCH" | "PARTIAL_ORDERED_VOICE_MATCH" | "EMBRYO_VOICE_MATCH" | "NO_AUTHORIZED_VOICE_RELATION" | "NOT_COMPARABLE_ACROSS_REPRESENTATIONS" | "UNKNOWN";
    inputConsonantalStructure: Readonly<{
      gamma: string[] | null;
      zeroConsonantalStructuralComposition: unknown[] | null;
      minRootId: string;
      protoRoots: string[];
      carrierForms: string[];
      operationIds: string[];
    }>;
    candidateConsonantalStructure: Readonly<{
      gamma: string[] | null;
      zeroConsonantalStructuralComposition: unknown[] | null;
    }> | null;
    consonantalCarrierRelationship: "INPUT_CARRIER_CONTEXT_ONLY" | "UNRESOLVED";
    expansionOrCompositionChain: string[];
    authorizedOperationIds: string[];
    reasonCodes: string[];
    unresolvedFields: string[];
    matchReason: string;
  }>;
  functionalInterpretation: Readonly<{
    status: "REVIEWED_HYPOTHESIS" | "GENERATED_BOUNDED_HYPOTHESIS" | "NOT_APPLICABLE_SELF_MATCH" | "UNKNOWN_OR_NULL";
    truthClassification: "hypothesis" | "unknown_or_null";
    statement: string | null;
    evidenceKind: "reviewed_functional_evidence" | "lexical_gloss_plus_structural_match" | "none";
    evidenceRefs: string[];
    reason: string | null;
  }>;
  candidateStatus: "experimental";
  historicalRelation: "not_claimed";
  userDecisionPosture: "user_decides";
  noSingleWinner: true;
}>;

export type MotivationDiscoveryV0_1VM = Readonly<{
  schemaVersion: "open-instrument.motivation-engine-discovery.v0_1";
  status: "MATCHES_FOUND" | "NO_MATCHES";
  inputWord: string;
  inputLanguage: string;
  inputProfile: string;
  sourceFact: Readonly<{
    layer: "SOURCE_FACT";
    language: string;
    profile: string;
    representation: "production_spoken" | "albanian_profile" | "unknown";
    sourceStatus: string;
    authorityBoundary: string;
  }>;
  exactLexicalSourceStatus?: AlbanianKaikkiExactLexicalSourceStatusV0_1;
  exactLexicalSourceFacts?: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
  sourceIpaSevenVoiceAnalyses?: readonly AlbanianKaikkiSourceIpaSevenVoiceAnalysisV0_1[];
  albanianLexicalReading?: AlbanianLexicalReadingV0_1;
  derivedStructure: Readonly<{
    layer: "DERIVED_STRUCTURE";
    voicePath: string[];
    voicePathSource: "production_spoken" | "albanian_profile" | "unknown";
    voicePathProvenance?: MotivationVoicePathProvenanceV0_1;
    math7: Readonly<{
      basis: string | null;
      totalMod7: number | null;
      principlesPath: string[];
    }>;
    gamma: Readonly<{
      status: "source_pronunciation" | "profile_derived" | "NULL";
      orderedUnits: string[];
      reason: string | null;
    }>;
    zeroConsonantalStructuralComposition: Readonly<{
      status: "source_pronunciation" | "NULL";
      variants: unknown[];
      reason: string | null;
    }>;
    structuralHypotheses: Array<Readonly<{
      hypothesisId: string;
      embryo: string;
      expansionChain: string[];
      reasonCodes: string[];
    }>>;
  }>;
  candidates: MotivationDiscoveryCandidateV0_1VM[];
  interpretation: Readonly<{
    layer: "ZË-RO_INTERPRETATION_OR_HYPOTHESIS";
    status: "hypothesis" | "UNKNOWN_OR_NULL";
    note: string;
  }>;
  unknownOrNull: Readonly<{
    layer: "UNKNOWN_OR_NULL";
    reason: string | null;
  }>;
  userDecisionPosture: "user_decides";
  noSingleWinner: true;
}>;

export type MotivationDiscoveryCandidateV0_2VM =
  NeutralInterpretationSelectionV0_2<MotivationDiscoveryCandidateV0_1VM>;

export type MotivationDiscoveryV0_2VM = Omit<
  NeutralInterpretationSelectionV0_2<MotivationDiscoveryV0_1VM>,
  "schemaVersion" | "candidates"
> & Readonly<{
  schemaVersion: "open-instrument.motivation-engine-discovery.v0_2";
  candidates: MotivationDiscoveryCandidateV0_2VM[];
}>;
export interface TelemetryViewModel {
  automaticFunctionalExplorationV0_1?: import("@/shared/orchestrator/automaticFunctionalExploration.contract.v0_1").AutomaticFunctionalExplorationResultV0_1;
  readout: TelemetryReadout;
  doctrineReading: PresentOrMissing<DoctrineReadingVM | null>;
  wordSpecificFunctionalDepth?: PresentOrMissing<WordSpecificFunctionalDepthV0_2 | null>;
  evidence: EvidenceLedger;
  candidates: CandidateRowVM[];
  math: PresentOrMissing<MathTelemetryVM>;
  rejections: RejectionLogVM;
  originClaimGates: OriginClaimGatesVM;
    originClaim: PresentOrMissing<unknown>;
  rootMap: PresentOrMissing<RootMapVM>;
  soundRoots: PresentOrMissing<SoundRootsVM>;
  resonanceProfileV1: PresentOrMissing<ResonanceProfileV1VM>;
  raw: unknown;

  analysisStatusV0_2: PresentOrMissing<AnalysisStatusV0_2>;
  motivationDiscoveryV0_2?: PresentOrMissing<MotivationDiscoveryV0_2VM>;
  functionalMotivationInterpretationV0_3?: PresentOrMissing<FunctionalMotivationInterpretationV0_3VM>;
}
