"use client";

import { replayAlbanianWholeWordContextV0_1 } from "@/shared/openInstrument/albanianWholeWordContext.v0_1";
import { automaticFunctionalExplorationResultSchemaV0_1 } from "@/shared/orchestrator/automaticFunctionalExploration.contract.v0_1";
import {
  buildGeneralizedFunctionalDiscoveryV0_1,
  generalizedDiscoveryInputSchemaV0_1,
} from "@/shared/openInstrument/generalizedFunctionalDiscovery.v0_1";

import {
  buildIndependentFunctionalCompositionV0_1,
  independentCompositionInputSchemaV0_1,
} from "@/shared/openInstrument/independentFunctionalComposition.v0_1";
import {
  buildNativeDomainToAgentV0_1,
  nativeDomainToAgentReadingSchemaV0_1,
  nativeDomainToAgentSourceDerivedInputSchemaV0_1,
  type NativeDomainToAgentSourceDerivedInputV0_1,
} from "@/shared/openInstrument/albanianNativeDomainToAgent.v0_1";
import {
  buildNativeSeparativeEventToStateV0_1,
  nativeSeparativeEventToStateInputSchemaV0_1,
  nativeSeparativeEventToStateReadingSchemaV0_1,
} from "@/shared/openInstrument/nativeSeparativeEventToState.v0_1";
import {
  buildNativeCognitiveStateToContentV0_1,
  nativeCognitiveStateToContentReadingSchemaV0_1,
  nativeCognitiveStateToContentSourceInputSchemaV0_1,
  type NativeCognitiveStateToContentSourceInputV0_1,
} from "@/shared/openInstrument/nativeCognitiveStateToContent.v0_1";
import {
  buildRecursiveFunctionalEmbryoDiscoveryV0_1, nominateSourceLinkedShortFormV0_1,
  planRecursiveFunctionalEmbryoDiscoveryV0_1,
  buildIntegratedFunctionalReasoningV0_1, predicateFramesSchemaV0_1,
  investigateRecursiveVoicesV0_1,
  recursiveVoiceEvidenceSchemaV0_1,
  MAX_RECURSIVE_RELATED_FORMS_V0_1,
  recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1,
  recursiveFunctionalEmbryoDiscoveryLocalInputSchemaV0_1,
  recursiveRelatedFormSchemaV0_1,
  planComparativeToolCitationV0_1,
  relatedAssertionIsWellFormed,
} from "@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";
import type { AlbanianSourceLinkedComponentReadingV0_1 } from "@/shared/openInstrument/motivationEngineDiscoveryServerOnly.v0_1";
import { normalizePrinciplesToLabels } from "@/v1/principles.vocab.v0.1";
import {
  SEVEN_VOICE_CATEGORY_TO_VOICE_V0_1,
  SEVEN_VOICE_PHONOLOGICAL_CATEGORY_VALUES_V0_1,
} from "@/shared/openInstrument/sevenVoicePhonologicalCategoryAuthority.v0_1";
import { isVowelVoice } from "@/shared/vowels/vowelVoices.v0.1";
import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
} from "@/shared/openInstrument/albanianKaikkiExactLexicalSourceIdentity.v0_1";
import {
  ALBANET_SOURCE_FAMILY_ID_V0_1,
  ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1,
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
/**
 * UI contract adapter: active analyze-v2 payload → TelemetryViewModel (VM).
 * Legacy stored inputs are migrated at the adapter boundary.
 *
 * Rules:
 * - UI must consume ONLY the VM (no raw payload parsing in components).
 * - Keep adapters deterministic + defensive.
 * - PresentOrMissing prevents silent emptiness.
 */

import { adaptSoundRootsToVM } from "@/ui/telemetry/soundRootsVM.v0.1";

import type {
  CandidateRowVM,
  DecompositionItemVM,
  MathTelemetryVM,
  OriginClaimGatesVM,
  PresentOrMissing,
  RejectionItemVM,
  TelemetryViewModel,
  RootMapVM,
  Vowel,
  PhoneticIpaV0_1VM,
  PronunciationConsonantSegmentV0_1VM,
  SpokenPronunciationProvenanceV0_1VM,
  SpokenPronunciationVariantV0_1VM,
  ZeroConsonantalStructuralCompositionV0_1VM,
  ResonanceProfileV1VM,
  DoctrineReadingVM,
  MotivationDiscoveryV0_2VM,
  MotivationDiscoveryCandidateV0_1VM,
  FunctionalMotivationInterpretationV0_3VM,
  FunctionalMotivationInterpretationV0_2VM,
} from "../telemetry/types";
import type { RootMapV1 } from "@/shared/deepRoot.rootMap.v1";
import { computeDeepRootHeartGateV01 } from "@/shared/deepRootHeartGate.v0.1.compute";
import { isSevenVoiceKey } from "@/shared/sevenVoiceOrderedViews.v0.1";
import { analyzeStructuralInputV0_2 } from "@/shared/structuralHypothesisDiscovery.v0_2";
import { SEVEN_PRINCIPLES, vowelToIndex1, vowelToRingIndex, vowelToColor, vowelToNote } from "@/shared/sevenPrinciples.v1";
import type { AnalysisStatusV0_1VM } from "../telemetry/types";
import type { AnalysisStatusV0_2 } from "@/shared/analysisStatus.v0_2";
import {
  parseGenericFunctionalWitnessRuntimeProjectionV1,
} from "@/shared/openInstrument/genericFunctionalWitnessRuntimeProjection.v1";
import type { WordSpecificFunctionalDepthV0_2 } from "@/shared/openInstrument/wordSpecificFunctionalDepth.v0_2";
import {
  isFunctionalMotivationInterpretationV0_2,
  type FunctionalMotivationInterpretationV0_2,
  type ReviewedFunctionalEvidenceReferenceV0_2,
} from "@/shared/openInstrument/functionalMotivationInterpretation.v0_2";
import {
  isFunctionalMotivationInterpretationV0_3,
  migrateFunctionalMotivationInterpretationV0_2ToV0_3,
  type FunctionalMotivationInterpretationV0_3,
} from "@/shared/openInstrument/functionalMotivationInterpretation.v0_3";
import {
  isAnalysisStatusV0_2,
  migrateAnalysisStatusV0_1ToV0_2,
} from "@/shared/analysisStatus.v0_2";
import {
  getReviewedExternalLexiconProductionSourceRowsV0_1,
} from "@/shared/reviewedExternalLexiconSourceRowRegistry.v0_1";
import type {
  GenericFunctionalWitnessRuntimeProjectionV1,
} from "@/shared/openInstrument/genericFunctionalWitnessRuntimeProjection.v1";
import type {
  GenericFunctionalWitnessSourceProvenanceV1,
} from "@/shared/openInstrument/genericFunctionalWitnessDiscovery.v1";
import {
  INTERPRETATION_DECISION_POLICY_V0_1,
  isInterpretationDecisionPolicyV0_1,
} from "@/shared/openInstrument/interpretationDecisionPolicy.v0_1";
import { projectNeutralInterpretationSelectionV0_2 } from "@/shared/openInstrument/neutralInterpretationProjection.v0_2";
import {
  isMotivationEngineDiscoveryV0_2,
  toMotivationEngineDiscoveryV0_2,
} from "@/shared/openInstrument/motivationEngineDiscovery.v0_2";
import {
  isWordSpecificFunctionalDepthV0_2,
  toWordSpecificFunctionalDepthV0_2,
} from "@/shared/openInstrument/wordSpecificFunctionalDepth.v0_2";
import {
  isDoctrineReadingV2,
  toDoctrineReadingV2,
} from "@/shared/openInstrument/doctrineReadingContract.v2";
import {
  migrateLegacyAnalyzeWordResultInputV2,
  projectNeutralInterpretationNodeV2,
} from "@/shared/analyzeWordResult.v2.contract";
import { migrateLegacyInterpretationTextAtInputV0_1 } from "@/shared/openInstrument/neutralInterpretationInputMigration.v0_1";
import { migrateOriginClaimV1ToV0_2 } from "@/shared/originClaim.v2";

type ParseRootMapResult = { ok: true; value: RootMapV1 } | { ok: false; reason: string };

function parseRootMapV1(v: unknown): ParseRootMapResult {
  if (!isRecord(v)) return { ok: false, reason: "rootMap expected object" };

  const tokens = v["tokens"];
  const keys = v["keys"];
  const composedMeaning = v["composedMeaning"];

  if (!Array.isArray(tokens)) return { ok: false, reason: "rootMap.tokens expected array" };
  if (!Array.isArray(keys)) return { ok: false, reason: "rootMap.keys expected array" };
  if (typeof composedMeaning !== "string") return { ok: false, reason: "rootMap.composedMeaning expected string" };

  type RootMapTokenRole = Exclude<NonNullable<RootMapV1["tokens"]>[number]["role"], undefined>;
  type RootMapKeyStatus = NonNullable<RootMapV1["keys"]>[number]["status"];
  type RootMapSpanSource = NonNullable<RootMapV1["spans"]>[number]["source"];

  const normalizeRootTokenRole = (value: unknown): RootMapTokenRole | null => {
    switch (String(value ?? "")) {
      case "action":
      case "Action":
        return "action";
      case "instrument":
      case "Instrument":
      case "Function":
        return "instrument";
      case "unit":
      case "Unit":
        return "unit";
      case "modifier":
      case "Modifier":
        return "modifier";
      case "unknown":
      case "Unknown":
        return "unknown";
      default:
        return null;
    }
  };

  const normalizeRootKeyStatus = (value: unknown): RootMapKeyStatus | null => {
    if (typeof value !== "string") return null;

    switch (value) {
      case "supported":
        return "supported";
      case "dialect_attested_pending_review":
        return "dialect_attested_pending_review";
      case "carrier_only":
        return "carrier_only";
      case "candidate_only":
        return "candidate_only";
      default:
        return null;
    }
  };

  const normalizeRootSpanSource = (value: unknown): RootMapSpanSource | null => {
    if (typeof value !== "string") return null;

    switch (value) {
      case "surface":
        return "surface";
      case "normalized":
        return "normalized";
      default:
        return null;
    }
  };

  // tokens: [{ token: string, role?: string, vowel_path?: string }]
  for (const t of tokens) {
    if (!isRecord(t)) return { ok: false, reason: "rootMap.tokens item expected object" };

    const token = t["token"];
    const role = t["role"];
    const vowelPath = t["vowel_path"];

    const normalizedRole = role == null ? null : normalizeRootTokenRole(role);

    if (typeof token !== "string") return { ok: false, reason: "rootMap.tokens[].token expected string" };
    if (role != null && normalizedRole == null)
      return { ok: false, reason: "rootMap.tokens[].role expected RootTokenRoleV1" };
    if (vowelPath != null && typeof vowelPath !== "string")
      return { ok: false, reason: "rootMap.tokens[].vowel_path expected string" };
  }

  // keys: [{ token, language, gloss, evidence[], status, ops?[] }]
  for (const k of keys) {
    if (!isRecord(k)) return { ok: false, reason: "rootMap.keys item expected object" };

    const token = k["token"];
    const language = k["language"];
    const gloss = k["gloss"];
    const evidence = k["evidence"];
    const status = k["status"];
    const ops = k["ops"];
    const normalizedStatus = normalizeRootKeyStatus(status);

    if (typeof token !== "string") return { ok: false, reason: "rootMap.keys[].token expected string" };
    if (typeof language !== "string") return { ok: false, reason: "rootMap.keys[].language expected string" };
    if (typeof gloss !== "string") return { ok: false, reason: "rootMap.keys[].gloss expected string" };
    if (!Array.isArray(evidence) || !evidence.every((x) => typeof x === "string"))
      return { ok: false, reason: "rootMap.keys[].evidence expected string[]" };
    if (normalizedStatus == null)
      return { ok: false, reason: "rootMap.keys[].status expected RootKeyStatusV1" };
    if (ops != null) {
      if (!Array.isArray(ops) || !ops.every((x) => typeof x === "string"))
        return { ok: false, reason: "rootMap.keys[].ops expected string[]" };
    }
  }

  // carriers?: [{ token, language, carrierForm, note? }]
  const carriers = v["carriers"];
  if (carriers != null) {
    if (!Array.isArray(carriers)) return { ok: false, reason: "rootMap.carriers expected array" };
    for (const c of carriers) {
      if (!isRecord(c)) return { ok: false, reason: "rootMap.carriers item expected object" };

      const token = c["token"];
      const language = c["language"];
      const carrierForm = c["carrierForm"];
      const note = c["note"];

      if (typeof token !== "string") return { ok: false, reason: "rootMap.carriers[].token expected string" };
      if (typeof language !== "string") return { ok: false, reason: "rootMap.carriers[].language expected string" };
      if (typeof carrierForm !== "string")
        return { ok: false, reason: "rootMap.carriers[].carrierForm expected string" };
      if (note != null && typeof note !== "string")
        return { ok: false, reason: "rootMap.carriers[].note expected string" };
    }
  }

  // spans?: [{ token, start, end, source, note? }]
  const spans = v["spans"];
  if (spans != null) {
    if (!Array.isArray(spans)) return { ok: false, reason: "rootMap.spans expected array" };
    for (const s of spans) {
      if (!isRecord(s)) return { ok: false, reason: "rootMap.spans item expected object" };

      const token = s["token"];
      const start = s["start"];
      const end = s["end"];
      const source = s["source"];
      const note = s["note"];
      const normalizedSource = normalizeRootSpanSource(source);

      if (typeof token !== "string") return { ok: false, reason: "rootMap.spans[].token expected string" };
      if (typeof start !== "number")
        return { ok: false, reason: "rootMap.spans[].start expected number" };
      if (typeof end !== "number")
        return { ok: false, reason: "rootMap.spans[].end expected number" };
      if (normalizedSource == null)
        return { ok: false, reason: "rootMap.spans[].source expected RootSpanSourceV1" };
      if (note != null && typeof note !== "string")
        return { ok: false, reason: "rootMap.spans[].note expected string" };
    }
  }

  // notes?: string[]
  const notes = v["notes"];
  if (notes != null) {
    if (!Array.isArray(notes) || !notes.every((x) => typeof x === "string"))
      return { ok: false, reason: "rootMap.notes expected string[]" };
  }

  type RootMapToken = NonNullable<RootMapV1["tokens"]>[number];
  type RootMapKey = NonNullable<RootMapV1["keys"]>[number];
  type RootMapCarrier = NonNullable<RootMapV1["carriers"]>[number];
  type RootMapSpan = NonNullable<RootMapV1["spans"]>[number];

  const typedTokens: RootMapToken[] = tokens.map((t): RootMapToken => {
    if (!isRecord(t)) throw new Error("rootMap.tokens item expected object");

    const token = t["token"];
    const role = t["role"];
    const vowelPath = t["vowel_path"];
    const normalizedRole = role == null ? null : normalizeRootTokenRole(role);

    if (typeof token !== "string") throw new Error("rootMap.tokens[].token expected string");
    if (role != null && normalizedRole == null) throw new Error("rootMap.tokens[].role expected RootTokenRoleV1");
    if (vowelPath != null && typeof vowelPath !== "string") throw new Error("rootMap.tokens[].vowel_path expected string");

    return {
      token,
      ...(normalizedRole != null ? { role: normalizedRole } : {}),
      ...(vowelPath != null ? { vowel_path: vowelPath } : {}),
    };
  });

  const typedKeys: RootMapKey[] = keys.map((k): RootMapKey => {
    if (!isRecord(k)) throw new Error("rootMap.keys item expected object");

    const token = k["token"];
    const language = k["language"];
    const gloss = k["gloss"];
    const evidence = k["evidence"];
    const status = k["status"];
    const ops = k["ops"];
    const normalizedStatus = normalizeRootKeyStatus(status);

    if (typeof token !== "string") throw new Error("rootMap.keys[].token expected string");
    if (typeof language !== "string") throw new Error("rootMap.keys[].language expected string");
    if (typeof gloss !== "string") throw new Error("rootMap.keys[].gloss expected string");
    if (!Array.isArray(evidence) || !evidence.every((x) => typeof x === "string"))
      throw new Error("rootMap.keys[].evidence expected string[]");
    if (normalizedStatus == null) throw new Error("rootMap.keys[].status expected RootKeyStatusV1");
    if (ops != null && (!Array.isArray(ops) || !ops.every((x) => typeof x === "string")))
      throw new Error("rootMap.keys[].ops expected string[]");

    return {
      token,
      language,
      gloss,
      evidence,
      status: normalizedStatus,
      ...(ops != null ? { ops } : {}),
    };
  });

  const typedCarriers: RootMapV1["carriers"] =
    carriers == null
      ? undefined
      : carriers.map((c): RootMapCarrier => {
          if (!isRecord(c)) throw new Error("rootMap.carriers item expected object");

          const token = c["token"];
          const language = c["language"];
          const carrierForm = c["carrierForm"];
          const note = c["note"];

          if (typeof token !== "string") throw new Error("rootMap.carriers[].token expected string");
          if (typeof language !== "string") throw new Error("rootMap.carriers[].language expected string");
          if (typeof carrierForm !== "string") throw new Error("rootMap.carriers[].carrierForm expected string");
          if (note != null && typeof note !== "string") throw new Error("rootMap.carriers[].note expected string");

          return {
            token,
            language,
            carrierForm,
            ...(note != null ? { note } : {}),
          };
        });

  const typedSpans: RootMapV1["spans"] =
    spans == null
      ? undefined
      : spans.map((s): RootMapSpan => {
          if (!isRecord(s)) throw new Error("rootMap.spans item expected object");

          const token = s["token"];
          const start = s["start"];
          const end = s["end"];
          const source = s["source"];
          const note = s["note"];
          const normalizedSource = normalizeRootSpanSource(source);

          if (typeof token !== "string") throw new Error("rootMap.spans[].token expected string");
          if (typeof start !== "number")
            throw new Error("rootMap.spans[].start expected number");
          if (typeof end !== "number")
            throw new Error("rootMap.spans[].end expected number");
          if (normalizedSource == null)
            throw new Error("rootMap.spans[].source expected RootSpanSourceV1");
          if (note != null && typeof note !== "string")
            throw new Error("rootMap.spans[].note expected string");

          return {
            token,
            start,
            end,
            source: normalizedSource,
            ...(note != null ? { note } : {}),
          };
        });

  const typedNotes: RootMapV1["notes"] =
    notes == null ? undefined : notes.map((x) => String(x));

  return {
    ok: true,
    value: {
      tokens: typedTokens,
      keys: typedKeys,
      composedMeaning,
      ...(typedCarriers ? { carriers: typedCarriers } : {}),
      ...(typedSpans ? { spans: typedSpans } : {}),
      ...(typedNotes ? { notes: typedNotes } : {}),
    },
  };
}

// ----------------------- small helpers -----------------------

function isRecord(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}

function hasNeutralOrLegacyInterpretationPolicy(value: unknown): boolean {
  return isRecord(value) && (
    value.noSingleWinner === true ||
    isInterpretationDecisionPolicyV0_1(value.interpretationDecisionPolicy)
  );
}

type ZeroConsonantalStructuralCompositionParseV0_1 =
  | { ok: true; value: ZeroConsonantalStructuralCompositionV0_1VM | null }
  | { ok: false; reason: string };

type ZeroConsonantalStructuralCompositionExpectedV0_1 = Readonly<{
  voicePath: readonly Vowel[] | null;
  variantId: string;
  variantOrder: number;
  sourceProfileId: string;
  sourceNotation: string;
  sourceRevision: string;
}>;

function parseZeroConsonantalStructuralCompositionV0_1(
  value: unknown,
  expected: ZeroConsonantalStructuralCompositionExpectedV0_1,
): ZeroConsonantalStructuralCompositionParseV0_1 {
  if (value === undefined || value === null) return { ok: true, value: null };
  if (!isRecord(value)) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition expected object|null" };
  }

  const schemaVersion = value["schemaVersion"];
  const voicePath = value["voicePath"];
  const variantId = value["variantId"];
  const variantOrder = value["variantOrder"];
  const sourceProfileId = value["sourceProfileId"];
  const sourceNotation = value["sourceNotation"];
  const sourceRevision = value["sourceRevision"];
  const p = value["p"];
  const i = value["i"];
  const s = value["s"];
  const d = value["d"];
  const a = value["a"];
  const r = value["r"];

  if (schemaVersion !== "open-instrument.zero-consonantal-structural-composition.v0_1") {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.schemaVersion invalid" };
  }
  if (
    typeof variantId !== "string" ||
    !variantId.trim() ||
    variantId !== expected.variantId
  ) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.variantId expected enclosing variant identity" };
  }
  if (
    typeof variantOrder !== "number" ||
    !Number.isInteger(variantOrder) ||
    variantOrder < 0 ||
    variantOrder !== expected.variantOrder
  ) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.variantOrder expected enclosing variant order" };
  }
  if (typeof sourceProfileId !== "string" || sourceProfileId !== expected.sourceProfileId) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.sourceProfileId expected enclosing pronunciation profile" };
  }
  if (typeof sourceNotation !== "string" || sourceNotation !== expected.sourceNotation) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.sourceNotation expected enclosing pronunciation notation" };
  }
  if (typeof sourceRevision !== "string" || sourceRevision !== expected.sourceRevision) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.sourceRevision expected enclosing pronunciation revision" };
  }

  if (!Array.isArray(voicePath)) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.voicePath expected Voice[]" };
  }
  const parsedVoicePath: Vowel[] = [];
  for (const [index, rawVoice] of voicePath.entries()) {
    if (typeof rawVoice !== "string") {
      return { ok: false, reason: `zeroConsonantalStructuralComposition.voicePath[${index}] expected Voice` };
    }
    const parsedVoice = normalizeVowelChar(rawVoice);
    if (!parsedVoice) {
      return { ok: false, reason: `zeroConsonantalStructuralComposition.voicePath[${index}] expected Voice` };
    }
    parsedVoicePath.push(parsedVoice);
  }
  if (
    expected.voicePath === null ||
    parsedVoicePath.length !== expected.voicePath.length ||
    parsedVoicePath.some((part, index) => part !== expected.voicePath?.[index])
  ) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.voicePath expected enclosing canonical Voice path" };
  }

  const nonNegativeIntegerArray = (candidate: unknown): number[] | null =>
    Array.isArray(candidate) && candidate.every(
      (item) => typeof item === "number" && Number.isInteger(item) && item >= 0,
    )
      ? candidate as number[]
      : null;

  const iValues = nonNegativeIntegerArray(i);
  const dValues = nonNegativeIntegerArray(d);
  if (typeof p !== "number" || !Number.isInteger(p) || p < 0) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.p expected non-negative integer" };
  }
  if (iValues === null) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.i expected integer[]" };
  }
  if (typeof s !== "number" || !Number.isInteger(s) || s < 0) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.s expected non-negative integer" };
  }
  if (dValues === null) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.d expected integer[]" };
  }
  if (
    dValues.length !== iValues.length + 2 ||
    dValues[0] !== p ||
    dValues[dValues.length - 1] !== s ||
    dValues.slice(1, -1).some((value, index) => value !== iValues[index])
  ) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.d inconsistent with P/I/S" };
  }
  if (typeof a !== "number" || !Number.isInteger(a)) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.a expected integer" };
  }
  if (a !== p - s) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.a inconsistent with P/S" };
  }
  if (!Array.isArray(r)) {
    return { ok: false, reason: "zeroConsonantalStructuralComposition.r expected array" };
  }

  const recurrences: Array<ZeroConsonantalStructuralCompositionV0_1VM["r"][number]> = [];
  for (const [index, rawRecurrence] of r.entries()) {
    if (!isRecord(rawRecurrence)) {
      return { ok: false, reason: `zeroConsonantalStructuralComposition.r[${index}] expected object` };
    }
    const identity = rawRecurrence["identity"];
    const segmentIndices = rawRecurrence["segmentIndices"];
    const occurrenceCount = rawRecurrence["occurrenceCount"];
    const segmentIndexValues = nonNegativeIntegerArray(segmentIndices);
    if (!Array.isArray(identity) || !identity.every((item) => typeof item === "string")) {
      return { ok: false, reason: `zeroConsonantalStructuralComposition.r[${index}].identity expected string[]` };
    }
    if (segmentIndexValues === null) {
      return { ok: false, reason: `zeroConsonantalStructuralComposition.r[${index}].segmentIndices expected integer[]` };
    }
    if (
      typeof occurrenceCount !== "number" ||
      !Number.isInteger(occurrenceCount) ||
      occurrenceCount < 2 ||
      occurrenceCount !== segmentIndexValues.length
    ) {
      return { ok: false, reason: `zeroConsonantalStructuralComposition.r[${index}].occurrenceCount invalid` };
    }
    recurrences.push({
      identity,
      segmentIndices: segmentIndexValues,
      occurrenceCount,
    });
  }

  return {
    ok: true,
    value: {
      schemaVersion,
      voicePath: parsedVoicePath,
      variantId,
      variantOrder,
      sourceProfileId,
      sourceNotation,
      sourceRevision,
      p,
      i: iValues,
      s,
      d: dValues,
      a,
      r: recurrences,
    },
  };
}

function asString(v: unknown): string | null {
  return typeof v === "string" ? v : null;
}

function parseDoctrineReading(
  value: unknown,
): PresentOrMissing<DoctrineReadingVM | null> {
  if (value === undefined) return missing("not_emitted", "doctrineReading");
  if (value === null) return present(null);
  const projected = toDoctrineReadingV2(value);
  return projected && isDoctrineReadingV2(projected)
    ? present(projected)
    : missing("malformed", "doctrineReading v2 contract");
}

function parseWordSpecificFunctionalDepthV0_2(
  value: unknown,
): PresentOrMissing<WordSpecificFunctionalDepthV0_2 | null> {
  if (value === undefined) {
    return missing("not_emitted", "wordSpecificFunctionalDepth");
  }
  if (value === null) return present(null);
  const projected = toWordSpecificFunctionalDepthV0_2(value);
  return projected && isWordSpecificFunctionalDepthV0_2(projected)
    ? present(projected)
    : missing("malformed", "word-specific functional depth v0.2 contract");
}

type CandidateStatus = "pass" | "fail" | "experimental" | "unknown";

function parseCandidateStatus(v: unknown): CandidateStatus | null {
  return v === "pass" || v === "fail" || v === "experimental" || v === "unknown"
    ? v
    : null;
}

function parseOptionalCandidateString(
  rec: Record<string, unknown>,
  field: "confidenceTag" | "fitTag",
): PresentOrMissing<string> | undefined {
  if (!(field in rec)) return undefined;
  const value = rec[field];
  return typeof value === "string" && value.trim().length > 0
    ? present(value)
    : missing("malformed", `candidate.${field} expected non-empty string`);
}

// Pick helpers (Instrument contract adapter)
function pickFromRootMetaContract(root: Record<string, unknown> | null, key: string): string | null {
  const meta = root && isRecord(root["meta"]) ? root["meta"] : null;
  const contract = root && isRecord(root["contract"]) ? root["contract"] : null;
  return (
    asString(root ? root[key] : null) ??
    asString(contract ? contract[key] : null) ??
    asString(meta ? meta[key] : null) ??
    null
  );
}

function pickMetaCreated(root: Record<string, unknown> | null): string | null {
  const meta = root && isRecord(root["meta"]) ? root["meta"] : null;
  const contract = root && isRecord(root["contract"]) ? root["contract"] : null;
  const contractMeta = contract && isRecord(contract["meta"]) ? contract["meta"] : null;
  return (
    asString(contractMeta ? contractMeta["created"] : null) ??
    asString(contractMeta ? contractMeta["createdAt"] : null) ??
    asString(meta ? meta["created"] : null) ??
    asString(meta ? meta["createdAt"] : null) ??
    null
  );
}


function asBool(v: unknown): boolean | null {
  return typeof v === "boolean" ? v : null;
}

function asArray(v: unknown): unknown[] | null {
  return Array.isArray(v) ? v : null;
}

function asStringArray(v: unknown): string[] | null {
  const arr = asArray(v);
  if (!arr) return null;
  const out: string[] = [];
  for (const x of arr) out.push(String(x));
  return out;
}

function formatNormalizationStep(x: unknown): string {
  // Contract: never throw; always return a string.
  if (typeof x === "string") return x;
  if (!x || typeof x !== "object") return String(x);
  if (!isRecord(x)) {
    try {
      return JSON.stringify(x);
    } catch {
      return String(x);
    }
  }

  const from = typeof x["from"] === "string" ? x["from"] : "";
  const to = typeof x["to"] === "string" ? x["to"] : "";
  const reason = typeof x["reason"] === "string" ? x["reason"] : "";

  // { from:"UY", to:"UI", reason:"functional_equivalence" }
  // -> "UY → UI (functional_equivalence)"
  if (from && to) {
    const tail = reason ? ` (${reason})` : "";
    return `${from} → ${to}${tail}`;
  }

  try {
    return JSON.stringify(x);
  } catch {
    return String(x);
  }
}

function formatEvidenceItem(x: unknown): string {
  // Never leak "[object Object]" into UI.
  if (typeof x === "string") return x;
  if (x == null) return "";
  if (typeof x === "object") {
    try { return JSON.stringify(x); } catch { return String(x); }
  }
  return String(x);
}



export function present<T>(value: T): PresentOrMissing<T> {
  return { kind: "present", value };
}

export function missing<T>(
  missingState: "none" | "not_emitted" | "malformed" | "unknown",
  note?: string
): PresentOrMissing<T> {
  return { kind: "missing", missing: missingState, note };
}

function presentBool(v: boolean): PresentOrMissing<boolean> {
  return present(v);
}

function countOrMissing(arr: unknown[] | null): PresentOrMissing<number> {
  if (!arr) return missing("not_emitted");
  return present(arr.length);
}

function presentStringArray(arr: unknown[] | null): PresentOrMissing<string[]> {
  if (!arr) return missing("not_emitted");
  return present(arr.map((v) => String(v)));
}

// ----------------------- vowel path helpers -----------------------

function normalizeMode(v: unknown): "strict" | "open" | null {
  const s = asString(v);
  if (s === "strict" || s === "open") return s;
  return null;
}

function normalizeVowelChar(s: string): Vowel | null {
  const t = s.trim().toUpperCase();

  switch (t) {
    case "A":
      return "A";
    case "E":
      return "E";
    case "I":
      return "I";
    case "O":
      return "O";
    case "U":
      return "U";
    case "Y":
      return "Y";
    case "Ë":
      return "Ë";
    default:
      return null;
  }
}

function normalizeVowelPathArray(v: unknown): Vowel[] | null {
  const arr = asArray(v);
  if (!arr) return null;
  const out: Vowel[] = [];
  for (const x of arr) {
    const s = asString(x);
    if (!s) return null;
    const vv = normalizeVowelChar(s);
    if (!vv) return null;
    out.push(vv);
  }
  return out.length ? out : null;
}

function normalizeVowelPathString(v: unknown): Vowel[] | null {
  const s = asString(v);
  if (!s) return null;
  // Accept "U-I" or "U→I" or "UI"
  const parts = s.includes("-") ? s.split("-") : s.includes("→") ? s.split("→") : s.split("");
  const out: Vowel[] = [];
  for (const p of parts.map((t) => t.trim()).filter(Boolean)) {
    const vv = normalizeVowelChar(p);
    if (!vv) return null;
    out.push(vv);
  }
  return out.length ? out : null;
}

function validMotivationVoicePathProvenanceV0_1(
  provenanceValue: unknown,
  inputWord: string,
  legacyVoicePath: readonly string[],
  legacyVoicePathSource: "production_spoken" | "albanian_profile" | "unknown",
): boolean {
  if (!isRecord(provenanceValue)) return false;
  const written = provenanceValue.writtenInput;
  const selected = provenanceValue.selectedPath;
  if (!isRecord(written) || !isRecord(selected)) return false;

  const writtenInputForm = written.inputForm;
  if (typeof writtenInputForm !== "string" || writtenInputForm !== inputWord) return false;
  const expected = analyzeStructuralInputV0_2(writtenInputForm);
  if (
    expected.inputForm !== writtenInputForm ||
    written.analysisStatus !== expected.analysisStatus ||
    written.inputVoiceSequenceStatus !== expected.inputVoiceSequenceStatus ||
    written.inputVoiceEventCount !== expected.inputVoiceEventCount ||
    written.representationAuthority !== "orthographic" ||
    written.pronunciationAuthority !== "not_established" ||
    !Array.isArray(written.voicePath) ||
    !Array.isArray(written.events) ||
    written.events.length !== expected.inputVoiceEvents.length ||
    written.voicePath.length !== expected.inputVoiceEvents.length
  ) return false;

  for (const [index, expectedEvent] of expected.inputVoiceEvents.entries()) {
    const event = written.events[index];
    if (!isRecord(event) || !isRecord(event.sourceSpan)) return false;
    if (
      event.eventId !== expectedEvent.eventId ||
      event.order !== expectedEvent.order ||
      event.voice !== expectedEvent.voice ||
      written.voicePath[index] !== expectedEvent.voice ||
      event.basisPosition !== expectedEvent.basisPosition ||
      event.sourceCharacter !== expectedEvent.sourceCharacter ||
      event.sourcePosition !== expectedEvent.sourcePosition ||
      event.sourcePositionUnit !== expectedEvent.sourcePositionUnit ||
      event.sourceSpan.start !== expectedEvent.sourceSpan.start ||
      event.sourceSpan.end !== expectedEvent.sourceSpan.end ||
      event.provenance !== expectedEvent.provenance ||
      event.mappingSource !== expectedEvent.mappingSource ||
      event.representationAuthority !== expectedEvent.representationAuthority ||
      event.pronunciationAuthority !== expectedEvent.pronunciationAuthority
    ) return false;
  }

  if (
    !Array.isArray(selected.voicePath) ||
    selected.voicePath.some((part) =>
      typeof part !== "string" || normalizeVowelChar(part) !== part,
    ) ||
    selected.voicePath.length !== legacyVoicePath.length ||
    selected.voicePath.some((part, index) => part !== legacyVoicePath[index]) ||
    selected.legacySource !== legacyVoicePathSource
  ) return false;

  const expectedSelectionKind = legacyVoicePathSource === "albanian_profile"
    ? "profile_solver_selected"
    : legacyVoicePathSource === "production_spoken"
      ? "production_spoken"
      : "unknown";
  const expectedRelationship = legacyVoicePathSource !== "albanian_profile"
    ? "not_comparable"
    : expected.inputVoiceSequenceStatus !== "complete"
      ? "written_sequence_unavailable"
      : JSON.stringify(legacyVoicePath) ===
          JSON.stringify(expected.inputVoiceEvents.map((event) => event.voice))
        ? "same_sequence"
        : "differs_from_written_sequence";

  return selected.selectionKind === expectedSelectionKind &&
    selected.relationshipToWritten === expectedRelationship;
}

// ----------------------- voice path selection -----------------------

function getField(obj: unknown, key: string): unknown {
  return isRecord(obj) ? obj[key] : undefined;
}

function parseMotivationDiscoveryV0_2(
  raw: unknown,
): PresentOrMissing<MotivationDiscoveryV0_2VM> {
  const activeEmitted = isRecord(raw) && Object.prototype.hasOwnProperty.call(raw, "motivationDiscoveryV0_2");
  const legacyEmitted = isRecord(raw) && Object.prototype.hasOwnProperty.call(raw, "motivationDiscoveryV0_1");
  let value: unknown;
  if (activeEmitted) {
    value = getField(raw, "motivationDiscoveryV0_2");
    if (value == null) return missing("not_emitted", "motivationDiscoveryV0_2");
  } else if (legacyEmitted) {
    const legacyValue = getField(raw, "motivationDiscoveryV0_1");
    if (legacyValue == null) return missing("not_emitted", "motivationDiscoveryV0_2");
    if (!isRecord(legacyValue)) return missing("malformed", "motivationDiscoveryV0_1 expected object");
    value = toMotivationEngineDiscoveryV0_2(legacyValue);
    if (value == null) return missing("malformed", "legacy motivation discovery migration failed");
  } else {
    return missing("not_emitted", "motivationDiscoveryV0_2");
  }
  if (!isRecord(value) || !isMotivationEngineDiscoveryV0_2(value)) {
    return missing("malformed", "motivationDiscoveryV0_2 expected the neutral v0.2 contract");
  }

  if (
    value.schemaVersion !== "open-instrument.motivation-engine-discovery.v0_2" ||
    (value.status !== "MATCHES_FOUND" && value.status !== "NO_MATCHES") ||
    typeof value.inputWord !== "string" ||
    typeof value.inputLanguage !== "string" ||
    typeof value.inputProfile !== "string" ||
    !isRecord(value.sourceFact) ||
    !isRecord(value.derivedStructure) ||
    !Array.isArray(value.candidates) ||
    !isRecord(value.interpretation) ||
    !isRecord(value.unknownOrNull) ||
    value.userDecisionPosture !== "user_decides" ||
    !hasNeutralOrLegacyInterpretationPolicy(value)
  ) {
    return missing("malformed", "motivationDiscoveryV0_1 shape invalid");
  }

  const sourceFact = value.sourceFact;
  const derived = value.derivedStructure;
  const math7 = isRecord(derived.math7) ? derived.math7 : null;
  const gamma = isRecord(derived.gamma) ? derived.gamma : null;
  const zc = isRecord(derived.zeroConsonantalStructuralComposition)
    ? derived.zeroConsonantalStructuralComposition
    : null;
  const isStringArray = (value: unknown): value is string[] =>
    Array.isArray(value) && value.every((item) => typeof item === "string");
  const sourceProvenanceIsValid = (value: unknown, sourceId: string): boolean => {
    if (!isRecord(value)) return false;
    const exactFields = [
      value.sourceRecordId,
      value.sourceTraditionId,
      value.sourceTitle,
      value.sourceDateOrVersion,
      value.sourceUrlOrArchiveRef,
      value.entryLocator,
    ];
    return (
      value.sourceRecordId === sourceId &&
      exactFields.every((item) => typeof item === "string" && item.length > 0 && item.trim() === item) &&
      (value.sourceHashOrArchiveHash === null ||
        (typeof value.sourceHashOrArchiveHash === "string" && value.sourceHashOrArchiveHash.length > 0)) &&
      (value.languageVariety === null ||
        (typeof value.languageVariety === "string" && value.languageVariety.length > 0)) &&
      (value.attestedGrammarNote === undefined ||
        value.attestedGrammarNote === null ||
        (typeof value.attestedGrammarNote === "string" &&
          value.attestedGrammarNote.length > 0 &&
          value.attestedGrammarNote.trim() === value.attestedGrammarNote))
    );
  };
  const validSourceRelationAssertion = (
    assertion: unknown,
    senses: unknown,
  ): boolean => {
    if (!isRecord(assertion) || !isStringArray(assertion.reasonCodes)) return false;
    if (assertion.assertionScope === "UNKNOWN_OR_NULL") {
      return assertion.sourceSenseId === null &&
        assertion.sourceSenseOrdinal === null &&
        assertion.sourceSenseIdentityStatus === "UNKNOWN_OR_NULL" &&
        assertion.sourceAssertionOrdinal === null &&
        assertion.reasonCodes.length === 1 &&
        assertion.reasonCodes[0] === "SOURCE_RELATION_PROVENANCE_NOT_PROJECTED";
    }
    if (!Number.isInteger(assertion.sourceAssertionOrdinal) || (assertion.sourceAssertionOrdinal as number) < 0) return false;
    if (assertion.assertionScope === "SOURCE_RECORD") {
      return assertion.sourceSenseId === null &&
        assertion.sourceSenseOrdinal === null &&
        assertion.sourceSenseIdentityStatus === "NOT_APPLICABLE" &&
        assertion.reasonCodes.length === 0;
    }
    if (assertion.assertionScope !== "SOURCE_SENSE" ||
      !Number.isInteger(assertion.sourceSenseOrdinal) || (assertion.sourceSenseOrdinal as number) < 0 ||
      (assertion.sourceSenseId !== null && typeof assertion.sourceSenseId !== "string")) return false;
    if (!Array.isArray(senses)) {
      return assertion.sourceSenseIdentityStatus === "UNKNOWN_OR_NULL" &&
          ((assertion.sourceSenseId === null && assertion.reasonCodes.length === 1 && assertion.reasonCodes[0] === "SOURCE_SENSE_ID_MISSING") ||
            (typeof assertion.sourceSenseId === "string" && assertion.reasonCodes.length === 1 && assertion.reasonCodes[0] === "SOURCE_SENSE_ID_DUPLICATE"));
    }
    if ((assertion.sourceSenseOrdinal as number) >= senses.length) return false;
    const owner = senses[assertion.sourceSenseOrdinal as number];
    if (!isRecord(owner) || (owner.senseId !== null && typeof owner.senseId !== "string") ||
      assertion.sourceSenseId !== owner.senseId) return false;
    const ownerId = owner.senseId;
    const ownerIdCount = typeof ownerId === "string"
      ? senses.filter((sense) => isRecord(sense) && sense.senseId === ownerId).length
      : 0;
    const expectedStatus = typeof ownerId === "string" && ownerId.length > 0 && ownerIdCount === 1
      ? "VERIFIED"
      : "UNKNOWN_OR_NULL";
    const expectedReason = expectedStatus === "VERIFIED"
      ? null
      : typeof ownerId === "string" && ownerId.length > 0
        ? "SOURCE_SENSE_ID_DUPLICATE"
        : "SOURCE_SENSE_ID_MISSING";
    return assertion.sourceSenseIdentityStatus === expectedStatus &&
      (expectedReason === null
        ? assertion.reasonCodes.length === 0
        : assertion.reasonCodes.length === 1 && assertion.reasonCodes[0] === expectedReason);
  };
  const validExactRelationEdges = (relations: unknown, senses: unknown): boolean => {
    if (!Array.isArray(relations)) return false;
    const hasAssertion = relations.map((edge) => isRecord(edge) && "sourceRelationAssertion" in edge);
    // Older payloads may predate this additive projection; current provider output always includes it.
    if (hasAssertion.length > 0 && hasAssertion.some(Boolean) && hasAssertion.some((present) => !present)) return false;
    if (!hasAssertion.some(Boolean)) return relations.every((edge) => isRecord(edge) &&
      typeof edge.form === "string" && typeof edge.entryLocator === "string" &&
      (edge.relation === "SOURCE_RELATED_FORM" || edge.relation === "SOURCE_DERIVED_FORM"));
    let prior: readonly number[] | null = null;
    const priorOrdinals = new Map<string, number>();
    for (const edge of relations) {
      if (!isRecord(edge) || typeof edge.form !== "string" || typeof edge.entryLocator !== "string" ||
        (edge.relation !== "SOURCE_RELATED_FORM" && edge.relation !== "SOURCE_DERIVED_FORM") ||
        !validSourceRelationAssertion(edge.sourceRelationAssertion, senses)) return false;
      const assertion = edge.sourceRelationAssertion;
      if (!isRecord(assertion) || assertion.assertionScope === "UNKNOWN_OR_NULL") continue;
      const scope = assertion.assertionScope;
      const relationRank = edge.relation === "SOURCE_RELATED_FORM" ? 0 : 1;
      const key = scope === "SOURCE_RECORD"
        ? `record:${edge.relation}`
        : `sense:${assertion.sourceSenseOrdinal}:${edge.relation}`;
      const ownerRank = scope === "SOURCE_RECORD"
        ? relationRank
        : (edge.relation === "SOURCE_RELATED_FORM" ? 2 : 3);
      const order = scope === "SOURCE_RECORD"
        ? [ownerRank, -1, assertion.sourceAssertionOrdinal as number]
        : [ownerRank, assertion.sourceSenseOrdinal as number, assertion.sourceAssertionOrdinal as number];
      if (prior && (order[0]! < prior[0]! ||
        (order[0] === prior[0] && order[1]! < prior[1]!) ||
        (order[0] === prior[0] && order[1] === prior[1] && order[2]! <= prior[2]!))) return false;
      const priorOrdinal = priorOrdinals.get(key);
      if (priorOrdinal !== undefined && (assertion.sourceAssertionOrdinal as number) <= priorOrdinal) return false;
      priorOrdinals.set(key, assertion.sourceAssertionOrdinal as number);
      prior = order;
    }
    return true;
  };
  const sameSourceRelationAssertion = (left: unknown, right: unknown): boolean => {
    if (!isRecord(left) || !isRecord(right) ||
      left.assertionScope !== right.assertionScope ||
      left.sourceSenseId !== right.sourceSenseId ||
      left.sourceSenseOrdinal !== right.sourceSenseOrdinal ||
      left.sourceSenseIdentityStatus !== right.sourceSenseIdentityStatus ||
      left.sourceAssertionOrdinal !== right.sourceAssertionOrdinal ||
      !isStringArray(left.reasonCodes) || !isStringArray(right.reasonCodes)) return false;
    const leftReasons = left.reasonCodes;
    const rightReasons = right.reasonCodes;
    return leftReasons.length === rightReasons.length &&
      leftReasons.every((reason, index) => reason === rightReasons[index]);
  };
  const normalizeAlbanianRelationForm = (form: string): string =>
    form.normalize("NFC").trim().toLocaleLowerCase("sq-AL");
  const sameNormalizedAlbanianRelationForm = (left: unknown, right: unknown): boolean =>
    typeof left === "string" && typeof right === "string" &&
    normalizeAlbanianRelationForm(left) === normalizeAlbanianRelationForm(right);
  const exactLexicalSourceStatus = value.exactLexicalSourceStatus;
  const exactLexicalSourceFacts = value.exactLexicalSourceFacts;
  const validSourceAuthoredSuffixTemplateReading = (
    componentReading: unknown,
    expectedTarget?: unknown,
  ): boolean => {
    if (!isRecord(componentReading) || !isRecord(componentReading.relation) ||
      componentReading.relation.relation !== "SOURCE_AUTHORED_SUFFIX_TEMPLATE" ||
      !isRecord(componentReading.primary)) return false;
    const relation = componentReading.relation;
    const relationReferences = relation.references as unknown[];
    const primary = componentReading.primary;
    if (typeof primary.sourceRecordId !== "string" || typeof primary.entryLocator !== "string" ||
      typeof primary.form !== "string" || typeof primary.physicalRecordOrdinal !== "number" ||
      (primary.etymologyText !== null && typeof primary.etymologyText !== "string") ||
      !Array.isArray(primary.etymologyLinks) || !Array.isArray(primary.etymologyTemplates) ||
      relation.primarySourceRecordId !== primary.sourceRecordId ||
      relation.primaryEntryLocator !== primary.entryLocator ||
      relation.sourceAuthoredExplanation !== primary.etymologyText ||
      !Array.isArray(relation.references) || relationReferences.length !== 2) return false;
    if (expectedTarget !== undefined && (!isRecord(expectedTarget) ||
      expectedTarget.sourceRecordId !== primary.sourceRecordId ||
      expectedTarget.entryLocator !== primary.entryLocator || expectedTarget.form !== primary.form)) return false;

    const exactFacts = Array.isArray(exactLexicalSourceFacts)
      ? exactLexicalSourceFacts.filter((fact) => isRecord(fact) &&
        fact.sourceRecordId === primary.sourceRecordId && fact.entryLocator === primary.entryLocator &&
        fact.form === primary.form)
      : [];
    if (exactFacts.length !== 1) return false;
    const raw = exactFacts[0];
    if (!isRecord(raw) || raw.physicalRecordOrdinal !== primary.physicalRecordOrdinal ||
      raw.partOfSpeech !== primary.partOfSpeech || (raw.etymologyText ?? null) !== primary.etymologyText ||
      !Array.isArray(raw.etymologyLinks) || !Array.isArray(raw.etymologyTemplates)) return false;

    const projectedLinks = primary.etymologyLinks as unknown[];
    const rawLinks = raw.etymologyLinks as unknown[];
    const projectedTemplates = primary.etymologyTemplates as unknown[];
    const rawTemplates = raw.etymologyTemplates as unknown[];
    const sameTemplate = (left: unknown, right: unknown): boolean => {
      if (!isRecord(left) || !isRecord(right) || !isRecord(left.args) || !isRecord(right.args)) return false;
      const leftArgs = left.args as Record<string, unknown>;
      const rightArgs = right.args as Record<string, unknown>;
      return left.name === right.name && left.expansion === right.expansion &&
        Object.keys(leftArgs).sort().join("\u0000") === Object.keys(rightArgs).sort().join("\u0000") &&
        Object.entries(leftArgs).every(([key, item]) => rightArgs[key] === item);
    };
    if (rawLinks.length !== projectedLinks.length || !rawLinks.every((link, index) =>
      isRecord(link) && isRecord(projectedLinks[index]) &&
      link.sourceForm === projectedLinks[index].sourceForm && link.reference === projectedLinks[index].reference) ||
      rawTemplates.length !== projectedTemplates.length ||
      !rawTemplates.every((template, index) => sameTemplate(template, projectedTemplates[index]))) return false;

    const suffixTemplates = projectedTemplates.filter((template) => isRecord(template) && template.name === "suffix");
    if (projectedTemplates.length !== 1 || suffixTemplates.length !== 1 ||
      !isRecord(suffixTemplates[0]) || !isRecord(suffixTemplates[0].args) ||
      typeof suffixTemplates[0].expansion !== "string") return false;
    const template = suffixTemplates[0] as Record<string, unknown>;
    const templateExpansion = template.expansion as string;
    const args = template.args as Record<string, unknown>;
    const argumentKeys = Object.keys(args);
    const allowedArgumentKeys = new Set(["1", "2", "3", "4", "t1", "gloss1"]);
    const hasArgument4 = Object.prototype.hasOwnProperty.call(args, "4");
    const annotationKey = Object.prototype.hasOwnProperty.call(args, "t1") ? "t1" : "gloss1";
    const hasGlossAnnotation = Object.prototype.hasOwnProperty.call(args, annotationKey);
    const base = typeof args["2"] === "string" ? args["2"].normalize("NFC").trim() : "";
    const rawSuffix = typeof args["3"] === "string" ? args["3"].normalize("NFC").trim() : "";
    const suffixBody = rawSuffix.startsWith("-") ? rawSuffix.slice(1) : rawSuffix;
    const canonicalSuffix = `-${suffixBody}`;
    const annotation = args[annotationKey];
    const glossAnnotation = typeof annotation === "string" ? annotation.normalize("NFC").trim() : "";
    const normalizedBase = normalizeAlbanianRelationForm(base);
    const normalizedSuffix = normalizeAlbanianRelationForm(suffixBody);
    if (!(["1", "2", "3"].every((key) => Object.prototype.hasOwnProperty.call(args, key))) ||
      argumentKeys.some((key) => !allowedArgumentKeys.has(key)) ||
      (annotationKey === "t1" && Object.prototype.hasOwnProperty.call(args, "gloss1")) ||
      (hasArgument4 && args["4"] !== "") || args["1"] !== "sq" || !base ||
      !/^[a-zçë]+$/u.test(normalizedBase) || !suffixBody || !/^[a-zçë]+$/u.test(normalizedSuffix) ||
      (hasGlossAnnotation && (!glossAnnotation || /[\r\n()+“”"]/u.test(glossAnnotation)))) return false;

    const componentForms = [base, canonicalSuffix];
    const primaryForm = typeof primary.form === "string" ? primary.form : null;
    if (primaryForm === null) return false;
    if (componentForms.some((form, index) => componentForms.findIndex((candidate) =>
      normalizeAlbanianRelationForm(candidate) === normalizeAlbanianRelationForm(form),
    ) !== index) || componentForms.some((form) =>
      normalizeAlbanianRelationForm(form) === normalizeAlbanianRelationForm(primaryForm))) return false;
    const normalizeText = (text: string): string =>
      text.normalize("NFC").trim().replace(/\s+/gu, " ").toLocaleLowerCase("sq-AL");
    const annotatedBase = hasGlossAnnotation ? `${base} (“${glossAnnotation}”)` : base;
    const expectedExpansion = `${annotatedBase} + ${canonicalSuffix}`;
    const explanation = typeof primary.etymologyText === "string"
      ? normalizeText(primary.etymologyText).replace(/\.$/u, "")
      : "";
    const expectedExplanation = normalizeText(`From ${expectedExpansion}`);
    if (normalizeText(templateExpansion) !== normalizeText(expectedExpansion) ||
      (explanation !== expectedExplanation && explanation !== `${expectedExplanation} noun suffix`) ||
      rawLinks.length !== 2 ||
      projectedLinks.length !== 2) return false;

    return componentForms.every((form, index) => {
      const reference = relationReferences[index];
      const projected = projectedLinks[index];
      const rawLink = rawLinks[index];
      return isRecord(reference) && isRecord(projected) && isRecord(rawLink) &&
        reference.sourceForm === form && reference.reference === `${form}#Albanian` &&
        projected.sourceForm === form && projected.reference === reference.reference &&
        rawLink.sourceForm === form && rawLink.reference === reference.reference;
    });
  };
  const validExactLexicalSourceFact = (fact: unknown): boolean => {
    if (!isRecord(fact) || !isRecord(fact.sourceSnapshot) || !Array.isArray(fact.senses) || !Array.isArray(fact.ipaObservations)) {
      return false;
    }
    return (
      typeof fact.sourceRecordId === "string" &&
      typeof fact.entryLocator === "string" &&
      typeof fact.physicalRecordOrdinal === "number" &&
      Number.isInteger(fact.physicalRecordOrdinal) &&
      fact.physicalRecordOrdinal >= 0 &&
      fact.language === "Albanian" &&
      fact.languageCode === "sq" &&
      typeof fact.form === "string" &&
      (fact.partOfSpeech === null || typeof fact.partOfSpeech === "string") &&
      fact.senses.every((sense) =>
        isRecord(sense) &&
        (sense.senseId === null || typeof sense.senseId === "string") &&
        isStringArray(sense.glosses) &&
        (sense.synonyms === undefined || isStringArray(sense.synonyms))
      ) &&
      fact.ipaObservations.every((observation) =>
        isRecord(observation) &&
        typeof observation.soundIndex === "number" &&
        Number.isInteger(observation.soundIndex) &&
        observation.soundIndex >= 0 &&
        (observation.ipa === null || typeof observation.ipa === "string") &&
        isStringArray(observation.tags)
      ) &&
      (fact.etymologyText === undefined || fact.etymologyText === null || typeof fact.etymologyText === "string") &&
      (fact.etymologyLinks === undefined || (
        Array.isArray(fact.etymologyLinks) && fact.etymologyLinks.every((link) =>
          isRecord(link) &&
          typeof link.sourceForm === "string" &&
          typeof link.reference === "string"
        )
      )) &&
      (fact.etymologyTemplates === undefined || (
        Array.isArray(fact.etymologyTemplates) && fact.etymologyTemplates.every((template) =>
          isRecord(template) &&
          typeof template.name === "string" &&
          isRecord(template.args) &&
          Object.values(template.args).every((value) => typeof value === "string") &&
          typeof template.expansion === "string"
        )
      )) &&
      (fact.relatedForms === undefined || (
        Array.isArray(fact.relatedForms) && validExactRelationEdges(fact.relatedForms, fact.senses)
      )) &&
      fact.sourceStatus === "observed_external_snapshot" &&
      fact.attestationTruth === "fact" &&
      fact.pronunciationAuthority === "CURRENT_KAIKKI_RECORD_ONLY_UNBOUND_TO_FROZEN_PROFILE" &&
      fact.sourceSnapshot.sourceFamilyId === ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1 &&
      fact.sourceSnapshot.sourceUrl === ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1 &&
      fact.sourceSnapshot.sha256 === ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1 &&
      fact.sourceSnapshot.bytes === ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1
    );
  };
  const validSourceIpaSevenVoiceAnalysis = (analysis: unknown): boolean => {
    if (!isRecord(analysis) || !isRecord(analysis.sourceSnapshot) || !isRecord(analysis.nonVoiceFeatures) || !Array.isArray(analysis.nuclei)) {
      return false;
    }
    const canonicalCategories = new Set<string>(SEVEN_VOICE_PHONOLOGICAL_CATEGORY_VALUES_V0_1);
    const isCanonicalVoice = (voice: unknown): boolean => isVowelVoice(voice);
    const isCanonicalCategory = (category: unknown): boolean =>
      typeof category === "string" && canonicalCategories.has(category);
    const validNucleus = (nucleus: unknown): boolean =>
      isRecord(nucleus) &&
      typeof nucleus.order === "number" &&
      Number.isInteger(nucleus.order) &&
      nucleus.order >= 0 &&
      typeof nucleus.raw === "string" &&
      typeof nucleus.baseSymbol === "string" &&
      isStringArray(nucleus.combiningMarks) &&
      (nucleus.category === null || isCanonicalCategory(nucleus.category)) &&
      (nucleus.voice === null || isCanonicalVoice(nucleus.voice)) &&
      (nucleus.status === "SUPPORTED" || nucleus.status === "NULL") &&
      isStringArray(nucleus.reasonCodes) &&
      (nucleus.status === "SUPPORTED"
        ? nucleus.category !== null &&
          nucleus.voice !== null &&
          nucleus.reasonCodes.length === 0 &&
          SEVEN_VOICE_CATEGORY_TO_VOICE_V0_1[nucleus.category as keyof typeof SEVEN_VOICE_CATEGORY_TO_VOICE_V0_1] === nucleus.voice
        : nucleus.category === null &&
          nucleus.voice === null &&
          nucleus.reasonCodes.length > 0);
    const nuclei = analysis.nuclei;
    const voicePath = analysis.voicePath;
    const hasCanonicalVoicePath = isStringArray(voicePath) && voicePath.every(isCanonicalVoice);
    const hasValidStatusRelationship =
      analysis.status === "SUPPORTED"
        ? hasCanonicalVoicePath &&
          voicePath.length > 0 &&
          voicePath.length === nuclei.length &&
          nuclei.every((nucleus) => isRecord(nucleus) && nucleus.status === "SUPPORTED") &&
          nuclei.every((nucleus, index) => nucleus.voice === voicePath[index])
        : hasCanonicalVoicePath && voicePath.length === 0;
    const valid = (
      analysis.schemaVersion === "open-instrument.albanian-kaikki-source-ipa-seven-voice-product-interpretation.v0_1" &&
      analysis.interpretationId === "ALBANIAN_KAIKKI_SOURCE_IPA_SEVEN_VOICE_PRODUCT_INTERPRETATION_V0_1" &&
      (analysis.status === "SUPPORTED" || analysis.status === "NULL") &&
      analysis.authorityBoundary === "CURRENT_KAIKKI_IPA_SOURCE_DERIVED_PRODUCT_INTERPRETATION_NOT_FROZEN_PRONUNCIATION_AUTHORITY" &&
      analysis.sourcePronunciationAuthority === "CURRENT_KAIKKI_RECORD_ONLY_UNBOUND_TO_FROZEN_PROFILE" &&
      typeof analysis.sourceRecordId === "string" &&
      typeof analysis.entryLocator === "string" &&
      typeof analysis.physicalRecordOrdinal === "number" &&
      Number.isInteger(analysis.physicalRecordOrdinal) &&
      analysis.physicalRecordOrdinal >= 0 &&
      typeof analysis.form === "string" &&
      typeof analysis.soundIndex === "number" &&
      Number.isInteger(analysis.soundIndex) &&
      analysis.soundIndex >= 0 &&
      isStringArray(analysis.tags) &&
      (analysis.rawIpa === null || typeof analysis.rawIpa === "string") &&
      (analysis.pronunciationBody === null || typeof analysis.pronunciationBody === "string") &&
      (analysis.notationKind === "PHONEMIC" || analysis.notationKind === "PHONETIC" || analysis.notationKind === "UNSPECIFIED" || analysis.notationKind === "NULL") &&
      isStringArray(analysis.nonVoiceFeatures.stressMarkers) &&
      isStringArray(analysis.nonVoiceFeatures.lengthMarkers) &&
      isStringArray(analysis.nonVoiceFeatures.nasalizationMarks) &&
      (analysis.nucleusStructure === "MONOPHTHONG_NUCLEUS" || analysis.nucleusStructure === "SEQUENTIAL_NUCLEI" || analysis.nucleusStructure === "UNRESOLVED_NUCLEUS_STRUCTURE" || analysis.nucleusStructure === "NULL") &&
      hasValidStatusRelationship &&
      isStringArray(analysis.reasonCodes) &&
      (analysis.status === "SUPPORTED" ? analysis.reasonCodes.length === 0 : analysis.reasonCodes.length > 0) &&
      isStringArray(analysis.authorityRefs) &&
      typeof analysis.sourceSnapshot.sourceFamilyId === "string" &&
      typeof analysis.sourceSnapshot.sourceUrl === "string" &&
      typeof analysis.sourceSnapshot.sha256 === "string" &&
      analysis.sourceSnapshot.bytes === 67438537 &&
      analysis.nuclei.every(validNucleus)
    );
    return valid;
  };
  const validAlbanianLexicalReading = (reading: unknown, exactSourceFacts: unknown): boolean => {
    if (!isRecord(reading) || (reading.status !== "SUPPORTED" && reading.status !== "NULL") || !Array.isArray(reading.relatedForms) || !isRecord(reading.interpretation)) {
      return false;
    }
    const primary = reading.primarySourceFact;
    const pronunciation = reading.sourcePronunciation;
    const exactPrimarySourceFacts = isRecord(primary) && Array.isArray(exactSourceFacts)
      ? exactSourceFacts.filter((fact) => isRecord(fact) &&
          fact.sourceRecordId === primary.sourceRecordId && fact.entryLocator === primary.entryLocator && fact.form === primary.form)
      : [];
    const exactPrimarySourceFact = exactPrimarySourceFacts.length === 1 && isRecord(exactPrimarySourceFacts[0])
      ? exactPrimarySourceFacts[0]
      : null;
    const primaryRecord = isRecord(primary) ? primary : null;
    const validPrimary = primary === null || (
      isRecord(primary) &&
      typeof primary.sourceRecordId === "string" &&
      typeof primary.entryLocator === "string" &&
      typeof primary.form === "string" &&
      (primary.partOfSpeech === null || typeof primary.partOfSpeech === "string") &&
      (primary.etymologyText === null || typeof primary.etymologyText === "string") &&
      isStringArray(primary.meaningGlosses)
    );
    const validPronunciation = pronunciation === null || (
      isRecord(pronunciation) &&
      typeof pronunciation.sourceRecordId === "string" &&
      typeof pronunciation.soundIndex === "number" &&
      Number.isInteger(pronunciation.soundIndex) &&
      (pronunciation.rawIpa === null || typeof pronunciation.rawIpa === "string") &&
      (pronunciation.status === "SUPPORTED" || pronunciation.status === "NULL") &&
      isStringArray(pronunciation.voicePath) &&
      isStringArray(pronunciation.reasonCodes)
    );
    const sourceSensesForProjectedRelation = (relation: Record<string, unknown>): unknown => {
      if (exactPrimarySourceFact) return exactPrimarySourceFact.senses;
      if (relation.sourceRelationAssertion === undefined || !Array.isArray(reading.relatedCandidateEvaluations) ||
        typeof primaryRecord?.sourceRecordId !== "string") return undefined;
      const matches = reading.relatedCandidateEvaluations.filter((candidate) =>
        isRecord(candidate) && candidate.sourceRelation === relation.relation &&
        sameNormalizedAlbanianRelationForm(candidate.relatedForm, relation.form) &&
        sameSourceRelationAssertion(candidate.sourceRelationAssertion, relation.sourceRelationAssertion) &&
        isRecord(candidate.sourceLinkedComparison) && isRecord(candidate.sourceLinkedComparison.primary) &&
        isRecord(candidate.sourceLinkedComparison.relation) &&
        candidate.sourceLinkedComparison.primary.sourceRecordId === primaryRecord.sourceRecordId &&
        candidate.sourceLinkedComparison.primary.entryLocator === primaryRecord.entryLocator &&
        candidate.sourceLinkedComparison.relation.primarySourceRecordId === primaryRecord.sourceRecordId &&
        candidate.sourceLinkedComparison.relation.primaryEntryLocator === primaryRecord.entryLocator &&
        candidate.sourceLinkedComparison.relation.relation === relation.relation &&
        sameNormalizedAlbanianRelationForm(candidate.sourceLinkedComparison.relation.relatedForm, relation.form),
      );
      if (matches.length !== 1) return undefined;
      const comparison = (matches[0] as Record<string, unknown>).sourceLinkedComparison;
      return isRecord(comparison) && isRecord(comparison.primary) ? comparison.primary.sourceSenses : undefined;
    };
    const validRelated = reading.relatedForms.every((relation) => {
      if (!isRecord(relation) || typeof relation.form !== "string" || typeof relation.entryLocator !== "string" ||
        (relation.relation !== "SOURCE_RELATED_FORM" && relation.relation !== "SOURCE_DERIVED_FORM") ||
        (relation.resolution !== "RESOLVED" && relation.resolution !== "UNRESOLVED") ||
        (relation.sourceRecordId !== null && typeof relation.sourceRecordId !== "string") ||
        (relation.partOfSpeech !== null && typeof relation.partOfSpeech !== "string") ||
        (relation.etymologyText !== null && typeof relation.etymologyText !== "string") ||
        !isStringArray(relation.meaningGlosses)) return false;
      return relation.sourceRelationAssertion === undefined || validSourceRelationAssertion(
        relation.sourceRelationAssertion,
        sourceSensesForProjectedRelation(relation),
      );
    });
    const validCompositionStructure = (structure: unknown): boolean => {
      if (structure === null) return true;
      if (!isRecord(structure)) return false;
      const validStringArray = (value: unknown): boolean =>
        Array.isArray(value) && value.every((item) => typeof item === "string");
      return typeof structure.sourceRecordId === "string" &&
        typeof structure.entryLocator === "string" &&
        typeof structure.form === "string" &&
        typeof structure.soundIndex === "number" && Number.isInteger(structure.soundIndex) && structure.soundIndex >= 0 &&
        typeof structure.rawIpa === "string" &&
        validStringArray(structure.voicePath) &&
        validStringArray(structure.prefixConsonants) &&
        Array.isArray(structure.interNucleusConsonants) &&
        structure.interNucleusConsonants.every(validStringArray) &&
        validStringArray(structure.suffixConsonants) &&
        typeof structure.structuralSignature === "string" &&
        typeof structure.authorityBoundary === "string";
    };
    const composition = reading.composition;
    const validComposition = isRecord(composition) &&
      (composition.status === "SUPPORTED" || composition.status === "NULL") &&
      (composition.relatedForm === null || typeof composition.relatedForm === "string") &&
      isRecord(composition.sourceRelation) &&
      (composition.sourceRelation.status === "SOURCE_EXPLICIT_RELATION" || composition.sourceRelation.status === "SOURCE_RELATION_NOT_VERIFIED") &&
      (composition.sourceRelation.sourceRecordId === null || typeof composition.sourceRelation.sourceRecordId === "string") &&
      (composition.sourceRelation.entryLocator === null || typeof composition.sourceRelation.entryLocator === "string") &&
      (composition.sourceRelation.evidenceText === null || typeof composition.sourceRelation.evidenceText === "string") &&
      validCompositionStructure(composition.primaryStructure) &&
      validCompositionStructure(composition.relatedStructure) &&
      isRecord(composition.interpretation) &&
      (composition.interpretation.status === "EXPLORATORY_ZHEJI_READING" || composition.interpretation.status === "UNKNOWN_OR_NULL") &&
      (composition.interpretation.statement === null || typeof composition.interpretation.statement === "string") &&
      isStringArray(composition.interpretation.alternatives) &&
      isStringArray(composition.interpretation.basis) &&
      typeof composition.interpretation.claimBoundary === "string";
    const validSourceLinkedPronunciation = (variant: unknown): boolean => {
      if (!isRecord(variant) || !isRecord(variant.consonantalContext)) return false;
      const context = variant.consonantalContext;
      const validConsonantSegment = (value: unknown): boolean =>
        isRecord(value) &&
        typeof value.raw === "string" &&
        value.raw.length > 0 &&
        typeof value.baseSymbol === "string" &&
        value.baseSymbol.length > 0 &&
        typeof value.optional === "boolean";
      const validConsonantSegmentArray = (value: unknown): boolean =>
        Array.isArray(value) && value.every(validConsonantSegment);
      const validStringArrayOrNull = (value: unknown): boolean =>
        value === null || validConsonantSegmentArray(value);
      return typeof variant.soundIndex === "number" &&
        Number.isInteger(variant.soundIndex) &&
        variant.soundIndex >= 0 &&
        (variant.rawIpa === null || typeof variant.rawIpa === "string") &&
        isStringArray(variant.tags) &&
        (variant.status === "SUPPORTED" || variant.status === "NULL") &&
        isStringArray(variant.voicePath) &&
        isStringArray(variant.reasonCodes) &&
        (context.status === "SUPPORTED" || context.status === "NULL") &&
        typeof context.authorityBoundary === "string" &&
        validStringArrayOrNull(context.prefixConsonants) &&
        (context.interNucleusConsonants === null || (
          Array.isArray(context.interNucleusConsonants) &&
          context.interNucleusConsonants.every(validConsonantSegmentArray)
        )) &&
        validStringArrayOrNull(context.suffixConsonants) &&
        (context.structuralSignature === null || typeof context.structuralSignature === "string") &&
        isStringArray(context.reasonCodes);
    };
    const validSourceCategory = (category: unknown): boolean =>
      isRecord(category) &&
      typeof category.name === "string" &&
      (category.kind === null || typeof category.kind === "string") &&
      isStringArray(category.parents) &&
      (category.source === null || typeof category.source === "string") &&
      (category.orig === null || typeof category.orig === "string") &&
      (category.langcode === null || typeof category.langcode === "string") &&
      (category._dis === null || typeof category._dis === "string");
    const validSourceSenses = (value: unknown): boolean => value === undefined || (
      Array.isArray(value) && value.every((sense, sourceSenseOrdinal) =>
        isRecord(sense) &&
        (sense.senseId === null || typeof sense.senseId === "string") &&
        (sense.sourceSenseOrdinal === undefined ||
          (Number.isInteger(sense.sourceSenseOrdinal) && sense.sourceSenseOrdinal === sourceSenseOrdinal)) &&
        isStringArray(sense.glosses) &&
        (sense.synonyms === undefined || isStringArray(sense.synonyms)) &&
        Array.isArray(sense.categories) &&
        sense.categories.every(validSourceCategory),
      )
    );
    const validSourceLinkedRecord = (record: unknown): record is Record<string, unknown> => {
      if (!isRecord(record) || !Array.isArray(record.etymologyLinks) || !Array.isArray(record.etymologyTemplates) || !Array.isArray(record.pronunciationVariants)) {
        return false;
      }
      return typeof record.sourceRecordId === "string" &&
        typeof record.entryLocator === "string" &&
        typeof record.physicalRecordOrdinal === "number" &&
        Number.isInteger(record.physicalRecordOrdinal) &&
        record.physicalRecordOrdinal >= 0 &&
        typeof record.form === "string" &&
        (record.partOfSpeech === null || typeof record.partOfSpeech === "string") &&
        isStringArray(record.meaningGlosses) &&
        validSourceSenses(record.sourceSenses) &&
        (record.etymologyText === null || typeof record.etymologyText === "string") &&
        record.etymologyLinks.every((link) =>
          isRecord(link) && typeof link.sourceForm === "string" && typeof link.reference === "string",
        ) &&
        record.etymologyTemplates.every((template) =>
          isRecord(template) &&
          typeof template.name === "string" &&
          isRecord(template.args) &&
          Object.values(template.args).every((value) => typeof value === "string") &&
          typeof template.expansion === "string",
        ) &&
        record.pronunciationVariants.every(validSourceLinkedPronunciation);
    };
    const validSenseAlignedLexicalRole = (value: unknown): boolean => {
      if (value === undefined) return true;
      if (!isRecord(value) || value.schemaVersion !== ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_SCHEMA_V0_1 ||
        (value.status !== "SUPPORTED" && value.status !== "NULL") ||
        (value.targetSourceRecordId !== null && typeof value.targetSourceRecordId !== "string") ||
        !Array.isArray(value.candidates) || !isStringArray(value.reasonCodes) ||
        !Array.isArray(value.alternatives) ||
        value.alternatives.length !== ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_ALTERNATIVES_V0_1.length ||
        !value.alternatives.every((alternative, index) =>
          alternative === ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_ALTERNATIVES_V0_1[index]) ||
        value.lineageIndependence !== ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_LINEAGE_STATUS_V0_1 ||
        value.functionalOperation !== null || !hasNeutralOrLegacyInterpretationPolicy(value) ||
        value.userDecisionPosture !== "user_decides" ||
        value.claimBoundary !== ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_CLAIM_BOUNDARY_V0_1) return false;

      const exactFacts = Array.isArray(exactSourceFacts) ? exactSourceFacts : [];
      let supportedCount = 0;
      for (const candidate of value.candidates) {
        if (!isRecord(candidate) || !isRecord(candidate.sourceFact) || !isRecord(candidate.inference) ||
          candidate.functionalOperation !== null || !isStringArray(candidate.reasonCodes)) return false;
        const sourceFact = candidate.sourceFact;
        const sourceSenseOrdinal = sourceFact.sourceSenseOrdinal;
        const sourceSenseId = sourceFact.sourceSenseId;
        const sourceGlosses = sourceFact.glosses;
        const synonymOrdinal = sourceFact.synonymOrdinal;
        const synonym = sourceFact.synonym;
        if (typeof sourceFact.sourceRecordId !== "string" || typeof sourceFact.entryLocator !== "string" ||
          sourceFact.sourceFamilyId !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1 ||
          sourceFact.sourceUrl !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1 ||
          sourceFact.sourceSha256 !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1 ||
          sourceFact.sourceBytes !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1 ||
          typeof sourceFact.form !== "string" || typeof sourceSenseOrdinal !== "number" ||
          !Number.isInteger(sourceSenseOrdinal) || sourceSenseOrdinal < 0 ||
          (sourceSenseId !== null && typeof sourceSenseId !== "string") ||
          !isStringArray(sourceGlosses) ||
          (synonymOrdinal !== null && (typeof synonymOrdinal !== "number" || !Number.isInteger(synonymOrdinal) || synonymOrdinal < 0)) ||
          (synonym !== null && typeof synonym !== "string")) return false;
        const linkedFacts = exactFacts.filter((fact) => isRecord(fact) &&
          fact.sourceRecordId === sourceFact.sourceRecordId && fact.entryLocator === sourceFact.entryLocator &&
          fact.form === sourceFact.form);
        if (linkedFacts.length !== 1 || !isRecord(linkedFacts[0]) || !Array.isArray(linkedFacts[0].senses) ||
          !isRecord(linkedFacts[0].sourceSnapshot) ||
          linkedFacts[0].sourceSnapshot.sha256 !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1 ||
          linkedFacts[0].sourceSnapshot.sourceFamilyId !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1 ||
          linkedFacts[0].sourceSnapshot.bytes !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1 ||
          value.targetSourceRecordId !== sourceFact.sourceRecordId) return false;
        const linkedSense = linkedFacts[0].senses[sourceSenseOrdinal];
        if (!isRecord(linkedSense) || linkedSense.senseId !== sourceSenseId ||
          !Array.isArray(linkedSense.glosses) || linkedSense.glosses.length !== sourceGlosses.length ||
          !linkedSense.glosses.every((gloss, index) => gloss === sourceGlosses[index])) return false;
        if (synonym === null) {
          if (synonymOrdinal !== null) return false;
        } else {
          if (typeof synonymOrdinal !== "number" || !Number.isInteger(synonymOrdinal) || !Array.isArray(linkedSense.synonyms) ||
            linkedSense.synonyms[synonymOrdinal] !== synonym) return false;
        }

        let reviewedRule: typeof ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_REVIEWED_DEFINITIONS_V0_1[number] | null = null;
        if (candidate.crossSourceFact !== null) {
          const cross = candidate.crossSourceFact;
          if (!isRecord(cross)) return false;
          const definitions = cross.definitions;
          if (typeof cross.sourceRecordId !== "string" ||
            cross.sourceFamilyId !== ALBANET_SOURCE_FAMILY_ID_V0_1 ||
            cross.sourceTitle !== ALBANET_SOURCE_TITLE_V0_1 ||
            cross.sourceRevision !== ALBANET_SOURCE_REVISION_V0_1 ||
            cross.sourceUrl !== ALBANET_SOURCE_REPOSITORY_V0_1 ||
            cross.sourceSha256 !== ALBANET_SOURCE_FILE_SHA256_V0_1 ||
            typeof cross.entryLocator !== "string" || typeof cross.lemma !== "string" ||
            typeof cross.synsetId !== "string" || !isStringArray(definitions) ||
            cross.sourceRecordId !== `${ALBANET_SOURCE_FAMILY_ID_V0_1}:${cross.synsetId}:lemma=${encodeURIComponent(cross.lemma)}` ||
            cross.entryLocator !== `${ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1}#synset=${cross.synsetId};lemma=${encodeURIComponent(cross.lemma)}` ||
            synonym === null ||
            cross.lemma.normalize("NFC").trim().toLocaleLowerCase("en-US").normalize("NFC") !==
              synonym.normalize("NFC").trim().toLocaleLowerCase("en-US").normalize("NFC")) return false;
          if (definitions.length === 1) {
            reviewedRule = ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_REVIEWED_DEFINITIONS_V0_1.find((rule) =>
              rule.lemma === cross.lemma && rule.synsetId === cross.synsetId &&
              rule.definition === definitions[0] && rule.sourceFamilyId === cross.sourceFamilyId &&
              rule.sourceRevision === cross.sourceRevision && rule.sourceSha256 === cross.sourceSha256 &&
              rule.sourceTitle === cross.sourceTitle && rule.sourceUrl === cross.sourceUrl &&
              rule.reviewStatus === "REVIEWED_EXACT_SOURCE_DEFINITION",
            ) ?? null;
          }
        }
        if (candidate.inference.status === "SUPPORTED") {
          supportedCount += 1;
          const ownerOccurrences = linkedFacts[0].senses.flatMap((sense, senseOrdinal) =>
            isRecord(sense) && Array.isArray(sense.synonyms)
              ? sense.synonyms.flatMap((synonym, synonymOrdinal) =>
                  typeof synonym === "string" && typeof sourceFact.synonym === "string" &&
                  synonym.normalize("NFC").trim().toLocaleLowerCase("en-US").normalize("NFC") ===
                    sourceFact.synonym.normalize("NFC").trim().toLocaleLowerCase("en-US").normalize("NFC")
                    ? [{ senseOrdinal, synonymOrdinal }]
                    : [],
                )
              : [],
          );
          if (candidate.inference.roleLabel !== "HUMAN_ROLE" ||
            candidate.inference.predicateId !== ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_PREDICATE_ID_V0_1 ||
            candidate.inference.statement !== ALBANIAN_SENSE_ALIGNED_LEXICAL_ROLE_STATEMENT_V0_1 ||
            candidate.reasonCodes.length !== 0 || !reviewedRule || sourceSenseId === null ||
            linkedFacts[0].senses.filter((sense) => isRecord(sense) && sense.senseId === sourceSenseId).length !== 1 ||
            ownerOccurrences.length !== 1 ||
            ownerOccurrences[0]?.senseOrdinal !== sourceSenseOrdinal ||
            ownerOccurrences[0]?.synonymOrdinal !== synonymOrdinal) return false;
        } else if (candidate.inference.status !== "UNKNOWN_OR_NULL" ||
          candidate.inference.roleLabel !== null || candidate.inference.predicateId !== null ||
          candidate.inference.statement !== null || candidate.reasonCodes.length === 0) {
          return false;
        }
      }
      return (value.status === "SUPPORTED") === (supportedCount > 0) &&
        (supportedCount > 0 ? value.reasonCodes.length === 0 : value.reasonCodes.length > 0);
    };
    const validFiveWindowsComparison = reading.fiveWindowsComparison === undefined || reading.fiveWindowsComparison === null || (() => {
      const expectedForms = ["dritare", "fënjeshtër", "finestër", "penxhere", "derkë"];
      const comparison = reading.fiveWindowsComparison;
      if (!isRecord(comparison) || comparison.comparisonId !== "FIVE_WINDOWS" ||
        typeof comparison.queryForm !== "string" || !Array.isArray(comparison.members) || comparison.members.length !== expectedForms.length ||
        !isStringArray(comparison.alternatives) || typeof comparison.summary !== "string" || typeof comparison.claimBoundary !== "string") {
        return false;
      }
      const validRecord = (record: unknown): boolean => {
        if (!isRecord(record)) return false;
        const ipaObservations = record.ipaObservations;
        const sourceIpaSevenVoiceAnalyses = record.sourceIpaSevenVoiceAnalyses;
        if (!Array.isArray(ipaObservations) || !Array.isArray(sourceIpaSevenVoiceAnalyses) || !Array.isArray(record.etymologyLinks) || !Array.isArray(record.etymologyTemplates)) {
          return false;
        }
        return typeof record.sourceRecordId === "string" &&
          typeof record.entryLocator === "string" &&
          typeof record.physicalRecordOrdinal === "number" &&
          Number.isInteger(record.physicalRecordOrdinal) &&
          record.physicalRecordOrdinal >= 0 &&
          typeof record.form === "string" &&
          (record.partOfSpeech === null || typeof record.partOfSpeech === "string") &&
          isStringArray(record.meaningGlosses) &&
          (record.etymologyText === null || typeof record.etymologyText === "string") &&
          record.etymologyLinks.every((link) =>
            isRecord(link) && typeof link.sourceForm === "string" && typeof link.reference === "string",
          ) &&
          record.etymologyTemplates.every((template) =>
            isRecord(template) && typeof template.name === "string" && isRecord(template.args) &&
            Object.values(template.args).every((value) => typeof value === "string") && typeof template.expansion === "string",
          ) &&
          ipaObservations.every((observation) =>
            isRecord(observation) && typeof observation.soundIndex === "number" && Number.isInteger(observation.soundIndex) &&
            observation.soundIndex >= 0 && (observation.ipa === null || typeof observation.ipa === "string") &&
            isStringArray(observation.tags),
          ) &&
          sourceIpaSevenVoiceAnalyses.length === ipaObservations.length &&
          sourceIpaSevenVoiceAnalyses.every((analysis, index) =>
            validSourceIpaSevenVoiceAnalysis(analysis) &&
            isRecord(analysis) &&
            analysis.sourceRecordId === record.sourceRecordId &&
            analysis.entryLocator === record.entryLocator &&
            analysis.physicalRecordOrdinal === record.physicalRecordOrdinal &&
            analysis.form === record.form &&
            isRecord(ipaObservations[index]) &&
            analysis.soundIndex === ipaObservations[index].soundIndex,
          ) &&
          (record.classification === "ALBANIAN_INTERNAL_FORMATION" ||
            record.classification === "SOURCE_ATTRIBUTED_BORROWING" ||
            record.classification === "UNKNOWN_OR_NULL") &&
          (record.borrowedFromLanguage === null || typeof record.borrowedFromLanguage === "string") &&
          (record.ultimateSourceLanguage === null || typeof record.ultimateSourceLanguage === "string") &&
          isStringArray(record.usageNotes);
      };
      return comparison.members.every((member, index) =>
        isRecord(member) &&
        member.form === expectedForms[index] &&
        (member.status === "MATCHES_FOUND" || member.status === "SOURCE_NOT_FOUND" || member.status === "UNAVAILABLE") &&
        Array.isArray(member.records) && member.records.every(validRecord) &&
        isStringArray(member.reasonCodes),
      );
    })();
    const sourceLinkedComponentReading = reading.sourceLinkedComponentReading;
    const validSourceLinkedComponentReading = sourceLinkedComponentReading === undefined || sourceLinkedComponentReading === null || (() => {
      if (!isRecord(sourceLinkedComponentReading) ||
        !isRecord(sourceLinkedComponentReading.relation) ||
        !Array.isArray(sourceLinkedComponentReading.relation.references) ||
        !Array.isArray(sourceLinkedComponentReading.components) ||
        !Array.isArray(sourceLinkedComponentReading.componentResolutions)) return false;
      const componentRelation = sourceLinkedComponentReading.relation;
      const componentReferences = componentRelation.references as unknown[];
      const componentRecords = sourceLinkedComponentReading.components as unknown[];
      const componentResolutions = sourceLinkedComponentReading.componentResolutions as unknown[];
      const validRelationStatusCombination = (() => {
        if (!isStringArray(sourceLinkedComponentReading.reasonCodes)) {
          return false;
        }
        const relation = componentRelation.relation;
        const reasonCodes = sourceLinkedComponentReading.reasonCodes;
        const referenceCount = componentReferences.length;
        const componentCount = componentRecords.length;
        if (!Array.isArray(componentResolutions) || componentResolutions.length !== referenceCount) return false;
        const normalizedForm = (value: string): string =>
          value.normalize("NFC").trim().toLocaleLowerCase("sq-AL");
        const validResolution = componentResolutions.every((resolution, index) => {
          const reference = componentReferences[index];
          if (!isRecord(resolution) || !isRecord(reference) ||
            typeof resolution.sourceForm !== "string" ||
            resolution.sourceForm !== reference.sourceForm ||
            resolution.reference !== reference.reference ||
            (resolution.status !== "RESOLVED" && resolution.status !== "AMBIGUOUS" && resolution.status !== "UNRESOLVED") ||
            !Array.isArray(resolution.sourceRecordIds) ||
            !resolution.sourceRecordIds.every((sourceRecordId) => typeof sourceRecordId === "string" && sourceRecordId.length > 0) ||
            new Set(resolution.sourceRecordIds).size !== resolution.sourceRecordIds.length ||
            !isStringArray(resolution.reasonCodes)) return false;
          const sourceRecordIds = resolution.sourceRecordIds as string[];
          if ((resolution.status === "RESOLVED" && resolution.sourceRecordIds.length !== 1) ||
            (resolution.status === "AMBIGUOUS" && resolution.sourceRecordIds.length === 1) ||
            (resolution.status === "UNRESOLVED" && resolution.sourceRecordIds.length !== 0)) return false;
          const recordsForForm = componentRecords.filter((component): component is Record<string, unknown> =>
            isRecord(component) && typeof component.form === "string" &&
            normalizedForm(component.form) === normalizedForm(resolution.sourceForm as string),
          );
          return recordsForForm.length === sourceRecordIds.length &&
            recordsForForm.every((record, recordIndex) => record.sourceRecordId === sourceRecordIds[recordIndex]);
        });
        if (!validResolution) return false;
        const validSourceAuthoredAfTemplate = (): boolean => {
          if (relation !== "SOURCE_AUTHORED_AF_TEMPLATE") return true;
          const primary = sourceLinkedComponentReading.primary;
          if (!isRecord(primary) || typeof primary.sourceRecordId !== "string" ||
            typeof primary.entryLocator !== "string" || typeof primary.form !== "string" ||
            typeof primary.etymologyText !== "string" && primary.etymologyText !== null ||
            !Array.isArray(primary.etymologyLinks) || !Array.isArray(primary.etymologyTemplates) ||
            componentRelation.primarySourceRecordId !== primary.sourceRecordId ||
            componentRelation.primaryEntryLocator !== primary.entryLocator ||
            componentRelation.sourceAuthoredExplanation !== primary.etymologyText) return false;
          const projectedLinks = primary.etymologyLinks as unknown[];
          const projectedTemplates = primary.etymologyTemplates as unknown[];
          const primaryForm = primary.form as string;

          const exactPrimaryFacts = Array.isArray(exactLexicalSourceFacts)
            ? exactLexicalSourceFacts.filter((fact) => isRecord(fact) &&
              fact.sourceRecordId === primary.sourceRecordId && fact.entryLocator === primary.entryLocator &&
              fact.form === primary.form)
            : [];
          if (exactPrimaryFacts.length !== 1) return false;
          const rawPrimary = exactPrimaryFacts[0];
          const rawLinks = isRecord(rawPrimary) && Array.isArray(rawPrimary.etymologyLinks)
            ? rawPrimary.etymologyLinks
            : [];
          if (!isRecord(rawPrimary) || rawPrimary.physicalRecordOrdinal !== primary.physicalRecordOrdinal ||
            rawPrimary.partOfSpeech !== primary.partOfSpeech ||
            (rawPrimary.etymologyText ?? null) !== primary.etymologyText ||
            rawLinks.length !== projectedLinks.length ||
            !rawLinks.every((link, index) => isRecord(link) &&
              isRecord(projectedLinks[index]) &&
              link.sourceForm === projectedLinks[index].sourceForm &&
              link.reference === projectedLinks[index].reference)) return false;

          const templates = projectedTemplates;
          const afTemplates = templates.filter((template) => isRecord(template) && template.name === "af");
          if (afTemplates.length === 0) return false;
          const template = afTemplates[0];
          if (!isRecord(template) || !isRecord(template.args) || typeof template.expansion !== "string") return false;
          const rawTemplates = Array.isArray(rawPrimary.etymologyTemplates) ? rawPrimary.etymologyTemplates : [];
          const sameTemplate = (projected: unknown, raw: unknown): boolean =>
            isRecord(projected) && isRecord(raw) && projected.name === raw.name &&
            projected.expansion === raw.expansion && isRecord(projected.args) && isRecord(raw.args) &&
            (() => {
              const projectedArgs = projected.args as Record<string, unknown>;
              const rawArgs = raw.args as Record<string, unknown>;
              return Object.keys(projectedArgs).sort().join("\u0000") === Object.keys(rawArgs).sort().join("\u0000") &&
                Object.entries(projectedArgs).every(([key, value]) => rawArgs[key] === value);
            })();
          if (rawTemplates.length !== templates.length ||
            !templates.every((projected, index) => sameTemplate(projected, rawTemplates[index]))) return false;

          const templateArgs = template.args as Record<string, unknown>;
          const numericKeys = Object.keys(templateArgs).filter((key) => /^\d+$/u.test(key))
            .sort((left, right) => Number(left) - Number(right));
          const componentForms: string[] = numericKeys.filter((key) => Number(key) >= 2)
            .map((key) => templateArgs[key] as string);
          const normalizedComponentForms = componentForms.map((form) => form.normalize("NFC").trim());
          if (templateArgs["1"] !== "sq" || componentReferences.length !== componentForms.length ||
            !componentForms.every((form, index) => {
              const reference = componentReferences[index];
              return typeof form === "string" && form.trim().length > 0 &&
                isRecord(reference) && reference.sourceForm === normalizedComponentForms[index];
            })) return false;

          const auxiliaryKeys = Object.keys(templateArgs).filter((key) => !/^\d+$/u.test(key));
          const supportedArgumentSet = numericKeys.join(",") === "1,2,3" && componentForms.length === 2 &&
            auxiliaryKeys.every((key) => key === "t1" || key === "t2");
          const hasReason = (code: string): boolean => reasonCodes.includes(code);
          const ambiguousTemplate = afTemplates.length !== 1 || templates.length !== 1;
          if (hasReason("SOURCE_AF_TEMPLATE_AMBIGUOUS") !== ambiguousTemplate ||
            hasReason("SOURCE_AF_TEMPLATE_ARGUMENT_SET_INVALID") === supportedArgumentSet) return false;

          const normalized = (form: string): string => form.normalize("NFC").trim().toLocaleLowerCase("sq-AL");
          const formsInvalid = componentForms.length < 2 || normalizedComponentForms.some((form, index) =>
            normalizedComponentForms.indexOf(form) !== index ||
            normalized(form) === normalized(primaryForm),
          );
          const links = projectedLinks;
          const referenceProjectionConsistent = componentForms.every((form, index) => {
            const reference = componentReferences[index];
            const matching = links.filter((link) => isRecord(link) && typeof link.sourceForm === "string" &&
              normalized(link.sourceForm) === normalized(form));
            return isRecord(reference) && reference.reference === (isRecord(matching[0]) ? matching[0].reference : null);
          });
          if (!referenceProjectionConsistent) return false;
          const referenceSetMismatch = links.length !== componentForms.length;
          const referenceNotPresent = componentForms.some((form) => !links.some((link) =>
            isRecord(link) && typeof link.sourceForm === "string" && normalized(link.sourceForm) === normalized(form),
          ));
          const referenceAmbiguous = componentForms.some((form) => links.filter((link) =>
            isRecord(link) && typeof link.sourceForm === "string" && normalized(link.sourceForm) === normalized(form),
          ).length > 1);
          const referenceIdentityInvalid = componentForms.some((form, index) => {
            const matching = links.filter((link) => isRecord(link) && typeof link.sourceForm === "string" &&
              normalized(link.sourceForm) === normalized(form));
            if (matching.length === 0) return false;
            if (!isRecord(matching[0]) || typeof matching[0].reference !== "string") return true;
            const sourceReference = matching[0].reference as string;
            const separator = sourceReference.indexOf("#");
            return separator <= 0 || separator !== sourceReference.lastIndexOf("#") ||
              normalized(sourceReference.slice(0, separator)) !== normalized(form) ||
              sourceReference.slice(separator + 1) !== "Albanian";
          });
          if (hasReason("SOURCE_COMPONENT_FORMS_INVALID") !== formsInvalid ||
            hasReason("SOURCE_COMPONENT_REFERENCE_SET_MISMATCH") !== referenceSetMismatch ||
            hasReason("SOURCE_COMPONENT_REFERENCE_NOT_PRESENT") !== referenceNotPresent ||
            hasReason("SOURCE_COMPONENT_REFERENCE_AMBIGUOUS") !== referenceAmbiguous ||
            hasReason("SOURCE_COMPONENT_REFERENCE_IDENTITY_INVALID") !== referenceIdentityInvalid) return false;

          const resolutionReasonCodes = componentResolutions.flatMap((resolution) =>
            isRecord(resolution) && isStringArray(resolution.reasonCodes) ? resolution.reasonCodes : [],
          );
          if (resolutionReasonCodes.some((code) => !reasonCodes.includes(code)) ||
            componentResolutions.some((resolution) => {
              if (!isRecord(resolution) || !isStringArray(resolution.reasonCodes)) return false;
              const codes = resolution.reasonCodes;
              return resolution.status === "RESOLVED" && codes.length !== 0 ||
                resolution.status === "UNRESOLVED" && codes.length === 0 ||
                resolution.status === "AMBIGUOUS" &&
                  !codes.some((code) => code === "SOURCE_COMPONENT_RECORD_AMBIGUOUS" ||
                    code === "SOURCE_COMPONENT_RECORD_IDENTITY_DUPLICATE");
            })) return false;
          return componentRecords.length === componentResolutions.reduce<number>((total, resolution) =>
            total + (isRecord(resolution) && Array.isArray(resolution.sourceRecordIds) ? resolution.sourceRecordIds.length : 0), 0);
        };
        if (sourceLinkedComponentReading.status === "SUPPORTED") {
          return reasonCodes.length === 0 && (
            relation === "SOURCE_EXPLICIT_TWO_COMPONENT_COMPOUND" &&
              referenceCount === 2 && componentCount === 2 &&
              componentResolutions.every((resolution) => isRecord(resolution) && resolution.status === "RESOLVED") ||
            relation === "SOURCE_AUTHORED_AF_TEMPLATE" &&
              referenceCount === 2 && componentCount === 2 &&
              componentResolutions.every((resolution) => isRecord(resolution) && resolution.status === "RESOLVED") &&
              validSourceAuthoredAfTemplate() ||
            relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE" &&
              referenceCount === 2 && componentCount === 2 &&
              componentResolutions.every((resolution) => isRecord(resolution) && resolution.status === "RESOLVED") &&
              validSourceAuthoredSuffixTemplateReading(sourceLinkedComponentReading) ||
            relation === "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND" &&
              referenceCount === 3 && componentCount >= 3 &&
              componentResolutions.every((resolution) => isRecord(resolution) &&
                (resolution.status === "RESOLVED" || resolution.status === "AMBIGUOUS"))
          );
        }
        if (sourceLinkedComponentReading.status !== "NULL") return false;
        if (relation === "SOURCE_EXPLICIT_TWO_COMPONENT_COMPOUND") {
          return !reasonCodes.includes("SOURCE_COMPOUND_ARITY_UNSUPPORTED") &&
            reasonCodes.length > 0 &&
            referenceCount === 2 &&
            componentCount === componentResolutions.reduce<number>((total, resolution) =>
              total + (isRecord(resolution) && Array.isArray(resolution.sourceRecordIds) ? resolution.sourceRecordIds.length : 0), 0);
        }
        if (relation === "SOURCE_AUTHORED_AF_TEMPLATE") {
          const primary = sourceLinkedComponentReading.primary;
          const template = isRecord(primary) && Array.isArray(primary.etymologyTemplates)
            ? primary.etymologyTemplates.find((candidate) => isRecord(candidate) && candidate.name === "af")
            : null;
          const args = isRecord(template) && isRecord(template.args) ? template.args : null;
          const componentArity = args
            ? Object.keys(args).filter((key) => /^\d+$/u.test(key) && Number(key) >= 2).length
            : -1;
          return reasonCodes.length > 0 && validSourceAuthoredAfTemplate() &&
            componentArity > 0 &&
            (componentArity <= 3 || reasonCodes.includes("SOURCE_COMPOUND_ARITY_UNSUPPORTED")) &&
            (componentArity === 2 || reasonCodes.includes("SOURCE_AF_TEMPLATE_ARGUMENT_SET_INVALID"));
        }
        if (relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE") {
          return reasonCodes.length > 0 && referenceCount === 2 &&
            validSourceAuthoredSuffixTemplateReading(sourceLinkedComponentReading) &&
            componentCount === componentResolutions.reduce<number>((total, resolution) =>
              total + (isRecord(resolution) && Array.isArray(resolution.sourceRecordIds) ? resolution.sourceRecordIds.length : 0), 0);
        }
        if (relation === "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND") {
          return reasonCodes.length > 0 && referenceCount === 3 && componentCount >= 0;
        }
        return relation === "SOURCE_COMPOUND_ARITY_UNSUPPORTED" &&
          reasonCodes.includes("SOURCE_COMPOUND_ARITY_UNSUPPORTED") &&
          referenceCount > 3;
      })();
      const functionalHypothesis = isRecord(sourceLinkedComponentReading)
        ? sourceLinkedComponentReading.functionalHypothesis
        : null;
      const sourceReadingRecord = sourceLinkedComponentReading as Record<string, unknown>;
      const sourceRelationRecord = sourceReadingRecord.relation as Record<string, unknown>;
      const validSupportedThreeComponentSourceIdentity =
        sourceReadingRecord.status !== "SUPPORTED" ||
        sourceRelationRecord.relation !== "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND" || (() => {
          const primary = sourceReadingRecord.primary;
          const references = sourceRelationRecord.references as unknown[];
          if (!isRecord(primary) || typeof primary.sourceRecordId !== "string" ||
            typeof primary.entryLocator !== "string" ||
            sourceRelationRecord.primarySourceRecordId !== primary.sourceRecordId ||
            sourceRelationRecord.primaryEntryLocator !== primary.entryLocator ||
            typeof primary.etymologyText !== "string" ||
            !Array.isArray(primary.etymologyTemplates) ||
            !references.every((reference) => isRecord(reference) &&
              typeof reference.sourceForm === "string" &&
              reference.reference === reference.sourceForm + "#Albanian")) return false;
          const templates = (primary.etymologyTemplates as unknown[]).filter((template) =>
            isRecord(template) && template.name === "compound",
          );
          if (templates.length !== 1) return false;
          const template = templates[0];
          if (!isRecord(template) || !isRecord(template.args) ||
            typeof template.expansion !== "string" || template.args["1"] !== "sq") return false;
          const componentForms = references.map((reference) =>
            (reference as Record<string, unknown>).sourceForm as string,
          );
          const numericArgumentNumbers = Object.keys(template.args)
            .filter((argument) => /^\d+$/u.test(argument))
            .map(Number)
            .sort((left, right) => left - right);
          const normalizeTemplateText = (value: string): string =>
            value.normalize("NFC").trim().replace(/\s+/gu, " ").toLocaleLowerCase("sq-AL");
          return numericArgumentNumbers.join(",") === "1,2,3,4" &&
            template.args["2"] === componentForms[0] &&
            template.args["3"] === componentForms[1] &&
            template.args["4"] === componentForms[2] &&
            normalizeTemplateText(template.expansion) === normalizeTemplateText(componentForms.join(" + ")) &&
            normalizeTemplateText(primary.etymologyText).replace(/[.]$/u, "") ===
              normalizeTemplateText("From " + componentForms.join(" + "));
        })();
      const validFunctionalHypothesis = (() => {
        if (!isRecord(functionalHypothesis) ||
          (functionalHypothesis.status !== "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" &&
            functionalHypothesis.status !== "UNKNOWN_OR_NULL") ||
          functionalHypothesis.functionalOperation !== null ||
          (functionalHypothesis.statement !== null && typeof functionalHypothesis.statement !== "string") ||
          !isStringArray(functionalHypothesis.basis) ||
          !isStringArray(functionalHypothesis.alternatives) ||
          !isStringArray(functionalHypothesis.reasonCodes) ||
          typeof functionalHypothesis.claimBoundary !== "string" ||
          !hasNeutralOrLegacyInterpretationPolicy(functionalHypothesis) ||
          functionalHypothesis.userDecisionPosture !== "user_decides" ||
          !Array.isArray(functionalHypothesis.evidenceRefs)) return false;
        if (!Array.isArray(sourceLinkedComponentReading.components)) return false;
        const sourceRecords: unknown[] = [sourceLinkedComponentReading.primary, ...componentRecords];
        const validEvidenceRefs = functionalHypothesis.evidenceRefs.every((reference) =>
          isRecord(reference) &&
          typeof reference.sourceRecordId === "string" &&
          typeof reference.entryLocator === "string" &&
          isStringArray(reference.senseIds) &&
          sourceRecords.some((record) => isRecord(record) &&
            record.sourceRecordId === reference.sourceRecordId &&
            record.entryLocator === reference.entryLocator &&
            Array.isArray(record.sourceSenses) &&
            (reference.senseIds as string[]).every((senseId) => (record.sourceSenses as unknown[]).some((sense: unknown) =>
              isRecord(sense) && sense.senseId === senseId,
            )),
          ),
        );
        if (!validEvidenceRefs) return false;
        if (functionalHypothesis.status === "EXPLORATORY_FUNCTIONAL_HYPOTHESIS") {
          return sourceLinkedComponentReading.status === "SUPPORTED" &&
            sourceLinkedComponentReading.relation.relation === "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND" &&
            typeof functionalHypothesis.statement === "string" && functionalHypothesis.statement.length > 0 &&
            functionalHypothesis.basis.length > 0 && functionalHypothesis.evidenceRefs.length > 0 &&
            functionalHypothesis.reasonCodes.length === 0;
        }
        return functionalHypothesis.statement === null;
      })();
      if (!isRecord(sourceLinkedComponentReading) ||
        (sourceLinkedComponentReading.status !== "SUPPORTED" && sourceLinkedComponentReading.status !== "NULL") ||
        !isStringArray(sourceLinkedComponentReading.reasonCodes) ||
        !isRecord(sourceLinkedComponentReading.relation) ||
        !validRelationStatusCombination ||
        !validSupportedThreeComponentSourceIdentity ||
        !validFunctionalHypothesis ||
        typeof sourceLinkedComponentReading.relation.primarySourceRecordId !== "string" ||
        typeof sourceLinkedComponentReading.relation.primaryEntryLocator !== "string" ||
        (sourceLinkedComponentReading.relation.sourceAuthoredExplanation !== null &&
          typeof sourceLinkedComponentReading.relation.sourceAuthoredExplanation !== "string") ||
        !Array.isArray(sourceLinkedComponentReading.relation.references) ||
        !sourceLinkedComponentReading.relation.references.every((reference) =>
          isRecord(reference) &&
          typeof reference.sourceForm === "string" &&
          reference.sourceForm.length > 0 &&
          (reference.reference === null || typeof reference.reference === "string"),
        ) ||
        !validSourceLinkedRecord(sourceLinkedComponentReading.primary) ||
        !Array.isArray(sourceLinkedComponentReading.components) ||
        !sourceLinkedComponentReading.components.every(validSourceLinkedRecord) ||
        !isRecord(sourceLinkedComponentReading.exploratoryRelationship) ||
        (sourceLinkedComponentReading.exploratoryRelationship.status !== "EXPLORATORY_SOURCE_COMPONENT_RELATION" &&
          sourceLinkedComponentReading.exploratoryRelationship.status !== "UNKNOWN_OR_NULL") ||
        (sourceLinkedComponentReading.exploratoryRelationship.statement !== null &&
          typeof sourceLinkedComponentReading.exploratoryRelationship.statement !== "string") ||
        !isStringArray(sourceLinkedComponentReading.exploratoryRelationship.alternatives) ||
        typeof sourceLinkedComponentReading.exploratoryRelationship.claimBoundary !== "string" ||
        typeof sourceLinkedComponentReading.claimBoundary !== "string") {
        return false;
      }
      return true;
    })();
    const sourceLinkedComparison = reading.sourceLinkedComparison;
    const validSourceLinkedComparison = sourceLinkedComparison === undefined || sourceLinkedComparison === null || (
      isRecord(sourceLinkedComparison) &&
      (sourceLinkedComparison.status === "SUPPORTED" || sourceLinkedComparison.status === "NULL") &&
      isStringArray(sourceLinkedComparison.reasonCodes) &&
      isRecord(sourceLinkedComparison.relation) &&
      (sourceLinkedComparison.relation.relation === "SOURCE_RELATED_FORM" || sourceLinkedComparison.relation.relation === "SOURCE_DERIVED_FORM" || sourceLinkedComparison.relation.relation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE") &&
      typeof sourceLinkedComparison.relation.primarySourceRecordId === "string" &&
      typeof sourceLinkedComparison.relation.primaryEntryLocator === "string" &&
      typeof sourceLinkedComparison.relation.relatedForm === "string" &&
      (sourceLinkedComparison.relation.relatedSourceRecordId === null || typeof sourceLinkedComparison.relation.relatedSourceRecordId === "string") &&
      typeof sourceLinkedComparison.relation.relatedEntryLocator === "string" &&
      sourceLinkedComparison.relation.direction === "RELATED_FORM_TO_PRIMARY_ETYMLOGY_REFERENCE" &&
      (sourceLinkedComparison.relation.referencedForm === null || typeof sourceLinkedComparison.relation.referencedForm === "string") &&
      (sourceLinkedComparison.relation.reference === null || typeof sourceLinkedComparison.relation.reference === "string") &&
      (sourceLinkedComparison.relation.relation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE"
        ? sourceLinkedComparison.relation.sourceRelationAssertion === null || sourceLinkedComparison.relation.sourceRelationAssertion === undefined
        : sourceLinkedComparison.relation.sourceRelationAssertion === undefined || validSourceRelationAssertion(
            sourceLinkedComparison.relation.sourceRelationAssertion,
            isRecord(sourceLinkedComparison.primary) ? sourceLinkedComparison.primary.sourceSenses : undefined,
          )) &&
      validSourceLinkedRecord(sourceLinkedComparison.primary) &&
      (sourceLinkedComparison.related === null || validSourceLinkedRecord(sourceLinkedComparison.related)) &&
      isRecord(sourceLinkedComparison.summary) &&
      (sourceLinkedComparison.summary.voicePathRelationship === "EXACT_SUPPORTED_PATH_SET_MATCH" ||
        sourceLinkedComparison.summary.voicePathRelationship === "SHARED_INITIAL_VOICE_DIFFERENT_LATER_PATH" ||
        sourceLinkedComparison.summary.voicePathRelationship === "DIFFERENT_SUPPORTED_VOICE_PATHS" ||
        sourceLinkedComparison.summary.voicePathRelationship === "UNKNOWN") &&
      (sourceLinkedComparison.summary.consonantalContextRelationship === "EXACT_SUPPORTED_CONTEXT_SET_MATCH" ||
        sourceLinkedComparison.summary.consonantalContextRelationship === "DIFFERENT_SUPPORTED_CONTEXTS" ||
        sourceLinkedComparison.summary.consonantalContextRelationship === "UNKNOWN") &&
      typeof sourceLinkedComparison.summary.text === "string" &&
      typeof sourceLinkedComparison.claimBoundary === "string"
    );
    const validFunctionalMeaningBridgeValue = (bridge: unknown): boolean => {
      if (!isRecord(bridge) || (bridge.status !== "SUPPORTED" && bridge.status !== "NULL")) return false;
      if (!isStringArray(bridge.truthLayers) || bridge.truthLayers.some((layer) =>
        layer !== "SOURCE_FACT" &&
        layer !== "DERIVED_STRUCTURE" &&
        layer !== "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" &&
        layer !== "UNKNOWN_OR_NULL",
      )) return false;
      if (bridge.relatedForm !== null && typeof bridge.relatedForm !== "string") return false;
      const sourceFacts = bridge.sourceFacts;
      if (sourceFacts !== null) {
        if (!isRecord(sourceFacts) || !isRecord(sourceFacts.primary) || !isRecord(sourceFacts.structuredReference)) return false;
        const validBridgeRecord = (record: unknown): boolean =>
          isRecord(record) &&
          typeof record.sourceRecordId === "string" &&
          typeof record.entryLocator === "string" &&
          typeof record.form === "string" &&
          isStringArray(record.meaningGlosses) &&
          validSourceSenses(record.sourceSenses);
        if (!validBridgeRecord(sourceFacts.primary)) return false;
        const relatedBridgeRecord = sourceFacts.related;
        if (relatedBridgeRecord !== null) {
          if (!isRecord(relatedBridgeRecord) || !validBridgeRecord(relatedBridgeRecord)) return false;
          if (
            relatedBridgeRecord.sourceAuthoredExplanation !== null &&
            typeof relatedBridgeRecord.sourceAuthoredExplanation !== "string"
          ) return false;
        }
        if (
          (sourceFacts.structuredReference.referencedForm !== null && typeof sourceFacts.structuredReference.referencedForm !== "string") ||
          (sourceFacts.structuredReference.reference !== null && typeof sourceFacts.structuredReference.reference !== "string")
        ) return false;
      }
      const derivedStructure = bridge.derivedStructure;
      if (derivedStructure !== null) {
        if (!isRecord(derivedStructure) || !isRecord(derivedStructure.primary) || !isRecord(derivedStructure.related)) return false;
        const validBridgeStructure = (structure: unknown): boolean =>
          isRecord(structure) &&
          (structure.rawIpa === null || typeof structure.rawIpa === "string") &&
          isStringArray(structure.voicePaths) &&
          isStringArray(structure.consonantalContexts);
        if (!validBridgeStructure(derivedStructure.primary) || !validBridgeStructure(derivedStructure.related)) return false;
        if (
          derivedStructure.voicePathRelationship !== "EXACT_SUPPORTED_PATH_SET_MATCH" &&
          derivedStructure.voicePathRelationship !== "SHARED_INITIAL_VOICE_DIFFERENT_LATER_PATH" &&
          derivedStructure.voicePathRelationship !== "DIFFERENT_SUPPORTED_VOICE_PATHS" &&
          derivedStructure.voicePathRelationship !== "UNKNOWN"
        ) return false;
        if (
          derivedStructure.consonantalContextRelationship !== "EXACT_SUPPORTED_CONTEXT_SET_MATCH" &&
          derivedStructure.consonantalContextRelationship !== "DIFFERENT_SUPPORTED_CONTEXTS" &&
          derivedStructure.consonantalContextRelationship !== "UNKNOWN"
        ) return false;
      }
      const hypothesis = bridge.functionalHypothesis;
      return isRecord(hypothesis) &&
        (hypothesis.status === "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" || hypothesis.status === "UNKNOWN_OR_NULL") &&
        (hypothesis.functionalOperation === undefined || hypothesis.functionalOperation === null || hypothesis.functionalOperation === "AGENT" || hypothesis.functionalOperation === "ENABLE_PASSAGE") &&
        (hypothesis.statement === null || typeof hypothesis.statement === "string") &&
        isStringArray(hypothesis.alternatives) &&
        isStringArray(hypothesis.basis) &&
        typeof hypothesis.claimBoundary === "string" &&
        isStringArray(bridge.reasonCodes) &&
        typeof bridge.claimBoundary === "string";
    };
    const validDirectTargetRoleFunctionalBridge = (): boolean => {
      const bridge = reading.functionalMeaningBridge;
      if (!isRecord(bridge) || !isRecord(bridge.functionalHypothesis)) return true;
      const hypothesis = bridge.functionalHypothesis;
      const basis = hypothesis.basis;
      if (!isStringArray(basis)) return true;
      const componentReadingValue = reading.sourceLinkedComponentReading;
      const componentReading = isRecord(componentReadingValue) ? componentReadingValue : null;
      const componentRelation = componentReading && isRecord(componentReading.relation)
        ? componentReading.relation
        : null;
      const componentPrimary = componentReading && isRecord(componentReading.primary)
        ? componentReading.primary
        : null;
      const componentRelationType = componentRelation?.relation;
      const claimsDirectTargetAgent = bridge.status === "SUPPORTED" && bridge.relatedForm === null &&
        bridge.derivedStructure === null && hypothesis.status === "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" &&
        hypothesis.functionalOperation === "AGENT";
      const hasTargetRoleBasis = basis.includes("SOURCE_ATTESTED_TARGET_ROLE_CATEGORY");
      const hasTargetAuthoredTemplateRelation = componentRelationType === "SOURCE_AUTHORED_SUFFIX_TEMPLATE" ||
        componentRelationType === "SOURCE_AUTHORED_AF_TEMPLATE";
      if (!hasTargetRoleBasis && !(claimsDirectTargetAgent && hasTargetAuthoredTemplateRelation)) return true;
      const sourceFacts = bridge.sourceFacts;
      const target = reading.primarySourceFact;
      if (!isRecord(sourceFacts) || !isRecord(sourceFacts.primary) || !isRecord(sourceFacts.structuredReference)) return false;
      if (
        bridge.status !== "SUPPORTED" ||
        bridge.relatedForm !== null ||
        bridge.derivedStructure !== null ||
        hypothesis.status !== "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" ||
        hypothesis.functionalOperation !== "AGENT" ||
        sourceFacts.related !== null ||
        sourceFacts.structuredReference.referencedForm !== null ||
        sourceFacts.structuredReference.reference !== null ||
        !isRecord(target) || typeof target.form !== "string" || typeof target.sourceRecordId !== "string" ||
        typeof target.entryLocator !== "string" || target.partOfSpeech !== "noun" ||
        target.form !== sourceFacts.primary.form ||
        target.sourceRecordId !== sourceFacts.primary.sourceRecordId ||
        target.entryLocator !== sourceFacts.primary.entryLocator ||
        !Array.isArray(exactSourceFacts)
      ) return false;
      if (hasTargetAuthoredTemplateRelation) {
        if (!componentReading || !componentRelation ||
          componentRelation.primarySourceRecordId !== target.sourceRecordId ||
          componentRelation.primaryEntryLocator !== target.entryLocator ||
          !Array.isArray(componentRelation.references) || componentRelation.references.length !== 2 ||
          !componentPrimary || componentPrimary.sourceRecordId !== target.sourceRecordId ||
          componentPrimary.entryLocator !== target.entryLocator) return false;
      } else if (componentReadingValue !== null && componentReadingValue !== undefined) {
        return false;
      }

      const targetForm = typeof target.form === "string" ? target.form : null;
      if (targetForm === null) return false;
      const normalizeForm = (form: string): string => form.normalize("NFC").trim().toLocaleLowerCase("sq-AL");
      const targetRecords = exactSourceFacts.filter((fact) => isRecord(fact) &&
        fact.language === "Albanian" && fact.languageCode === "sq" &&
        typeof fact.form === "string" && normalizeForm(fact.form) === normalizeForm(targetForm) &&
        fact.partOfSpeech !== "name",
      );
      const expectedIdPrefix = `kaikki-albanian-jsonl:word=${encodeURIComponent(targetForm)}:ordinal=`;
      const targetOrdinal = typeof target.sourceRecordId === "string"
        ? target.sourceRecordId.slice(expectedIdPrefix.length)
        : "";
      if (
        targetRecords.length !== 1 || targetRecords[0]?.sourceRecordId !== target.sourceRecordId ||
        !/^\d+$/u.test(targetOrdinal) ||
        targetRecords.filter((fact) => isRecord(fact) && fact.sourceRecordId === target.sourceRecordId).length !== 1
      ) return false;

      const rawTarget = targetRecords[0];
      if (!isRecord(rawTarget) || !Array.isArray(rawTarget.senses) ||
        rawTarget.sourceRecordId !== target.sourceRecordId || rawTarget.entryLocator !== target.entryLocator ||
        rawTarget.form !== target.form || rawTarget.partOfSpeech !== target.partOfSpeech ||
        rawTarget.partOfSpeech !== "noun" || rawTarget.etymologyText !== target.etymologyText) return false;
      if (hasTargetAuthoredTemplateRelation &&
        (!componentPrimary ||
          componentPrimary.sourceRecordId !== target.sourceRecordId ||
          componentPrimary.entryLocator !== target.entryLocator || componentPrimary.form !== target.form ||
          componentPrimary.partOfSpeech !== rawTarget.partOfSpeech ||
          componentPrimary.physicalRecordOrdinal !== rawTarget.physicalRecordOrdinal)) return false;

      const rawSenses: unknown[] = rawTarget.senses;
      if (!rawSenses.every((sense) => isRecord(sense) &&
        (sense.senseId === null || typeof sense.senseId === "string") && isStringArray(sense.glosses))) return false;
      const sameStringArray = (left: unknown, right: unknown): boolean =>
        isStringArray(left) && isStringArray(right) && left.length === right.length &&
        left.every((value, index) => value === right[index]);
      const matchesRawSenseProjection = (projection: unknown): boolean =>
        Array.isArray(projection) && projection.length === rawSenses.length &&
        rawSenses.every((rawSense, index) => {
          const projectedSense = projection[index];
          return isRecord(rawSense) && isRecord(projectedSense) &&
            projectedSense.senseId === rawSense.senseId &&
            sameStringArray(projectedSense.glosses, rawSense.glosses);
        });
      const expectedMeaningGlosses = [...new Set(rawSenses.flatMap((sense) =>
        isRecord(sense) && isStringArray(sense.glosses) ? sense.glosses : [],
      ))];
      if (!matchesRawSenseProjection(sourceFacts.primary.sourceSenses) ||
        (hasTargetAuthoredTemplateRelation && (!isRecord(componentPrimary) || !matchesRawSenseProjection(componentPrimary.sourceSenses))) ||
        !sameStringArray(sourceFacts.primary.meaningGlosses, expectedMeaningGlosses) ||
        !sameStringArray(target.meaningGlosses, expectedMeaningGlosses) ||
        (hasTargetAuthoredTemplateRelation && (!isRecord(componentPrimary) || !sameStringArray(componentPrimary.meaningGlosses, expectedMeaningGlosses)))) return false;

      const sourceSenses = sourceFacts.primary.sourceSenses;
      if (!Array.isArray(sourceSenses)) return false;
      const roleSenses = sourceSenses.flatMap((sense) => {
        if (!isRecord(sense) || typeof sense.senseId !== "string" || !sense.senseId ||
          !isStringArray(sense.glosses) || !sense.glosses.some((gloss) => gloss.trim().length > 0) ||
          !Array.isArray(sense.categories)) return [];
        const categories = sense.categories.filter((category) => isRecord(category) &&
          category.name === "Occupations" && category.orig === "sq:Occupations" &&
          category.langcode === "sq" && category.source === "w",
        );
        return categories.length === 1 ? [{ sense, category: categories[0] }] : [];
      });
      if (roleSenses.length !== 1) return false;
      const roleSenseId = roleSenses[0]?.sense.senseId;
      if (typeof roleSenseId !== "string" || sourceSenses.filter((sense) => isRecord(sense) && sense.senseId === roleSenseId).length !== 1) {
        return false;
      }
      if (rawSenses.filter((sense) => isRecord(sense) && sense.senseId === roleSenseId).length !== 1) return false;
      const rawRoleSense = rawTarget.senses.find((sense) => isRecord(sense) && sense.senseId === roleSenseId);
      const projectedRoleSense = sourceSenses.find((sense) => isRecord(sense) && sense.senseId === roleSenseId);
      if (!isRecord(rawRoleSense) || !Array.isArray(rawRoleSense.categories) ||
        !isRecord(projectedRoleSense) || !Array.isArray(projectedRoleSense.categories)) return false;
      if (!sameStringArray(projectedRoleSense.glosses, rawRoleSense.glosses)) return false;
      const isExactSourceOccupationCategory = (category: unknown): category is Record<string, unknown> =>
        isRecord(category) && category.name === "Occupations" && category.orig === "sq:Occupations" &&
        category.langcode === "sq" && category.source === "w";
      const rawRoleCategories = rawRoleSense.categories.filter(isExactSourceOccupationCategory);
      const projectedRoleCategories = projectedRoleSense.categories.filter(isExactSourceOccupationCategory);
      if (rawRoleCategories.length !== 1 || projectedRoleCategories.length !== 1) return false;

      const expectedBasis = hasTargetAuthoredTemplateRelation
        ? [
            "SOURCE_ATTESTED_TARGET_ROLE_CATEGORY",
            "SOURCE_ATTESTED_FINAL_SENSE_CATEGORY",
            componentRelationType === "SOURCE_AUTHORED_SUFFIX_TEMPLATE"
              ? "TARGET_SOURCE_AUTHORED_SUFFIX_TEMPLATE"
              : "TARGET_SOURCE_AUTHORED_AF_TEMPLATE",
            "SOURCE_STRUCTURED_ALBANIAN_REFERENCES",
          ]
        : [
            "SOURCE_ATTESTED_TARGET_ROLE_CATEGORY",
            "SOURCE_ATTESTED_FINAL_SENSE_CATEGORY",
            "TARGET_SOURCE_ROLE_HAS_NO_VALIDATED_COMPONENT_TEMPLATE",
          ];
      if (!sameStringArray(basis, expectedBasis)) return false;

      const sameTemplateList = (left: unknown[], right: unknown[]): boolean =>
        left.length === right.length && left.every((template, index) => {
          const other = right[index];
          if (!isRecord(template) || !isRecord(other) ||
            template.name !== other.name || template.expansion !== other.expansion ||
            !isRecord(template.args) || !isRecord(other.args)) return false;
          const templateArgs = template.args as Record<string, unknown>;
          const otherArgs = other.args as Record<string, unknown>;
          return Object.keys(templateArgs).sort().join("\u0000") === Object.keys(otherArgs).sort().join("\u0000") &&
            Object.entries(templateArgs).every(([key, value]) => otherArgs[key] === value);
        });
      const rawTargetTemplates: unknown[] | null = (() => {
        if (Array.isArray(rawTarget.etymologyTemplates)) return rawTarget.etymologyTemplates;
        if (rawTarget.etymologyTemplates !== undefined) return null;

        // The exact-source projection permits an omitted template field. Recover that
        // optional field only from the pinned occupational candidate projection when
        // it is bound back to this exact record and its source links.
        const batch = reading.occupationalRoleResearchCandidates;
        if (!isRecord(batch) || batch.sourceProfileId !== "open-instrument.albanian-kaikki.frozen.20261022T035432Z" ||
          batch.sourceArtifactSha256 !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1 ||
          batch.sourceArtifactBytes !== ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1 ||
          !Array.isArray(batch.candidates) || !Array.isArray(rawTarget.etymologyLinks)) return null;
        const linkedCandidates = batch.candidates.filter((candidate) =>
          isRecord(candidate) && candidate.sourceRecordId === target.sourceRecordId,
        );
        if (linkedCandidates.length === 0) return null;
        const candidateRecords: Record<string, unknown>[] = [];
        for (const candidate of linkedCandidates) {
          if (!isRecord(candidate) || !isRecord(candidate.sourceRecord)) return null;
          const record = candidate.sourceRecord;
          const sourceSense = Array.isArray(rawTarget.senses) && Number.isInteger(record.senseOrdinal)
            ? rawTarget.senses[record.senseOrdinal as number]
            : null;
          const recordLinks = record.etymologyLinks;
          if (record.physicalRecordOrdinal !== rawTarget.physicalRecordOrdinal ||
            record.entryLocator !== target.entryLocator || record.lemma !== target.form ||
            record.partOfSpeech !== rawTarget.partOfSpeech || record.etymologyText !== rawTarget.etymologyText ||
            !Array.isArray(record.etymologyTemplates) || !Array.isArray(recordLinks) ||
            recordLinks.length !== rawTarget.etymologyLinks.length ||
            !isRecord(sourceSense) || sourceSense.senseId !== candidate.senseId ||
            !isStringArray(sourceSense.glosses) || !sameStringArray(record.glosses, sourceSense.glosses) ||
            !rawTarget.etymologyLinks.every((link, index) => {
              const projectedLink = recordLinks[index];
              return isRecord(link) && isRecord(projectedLink) &&
                (projectedLink.form === link.sourceForm || projectedLink.sourceForm === link.sourceForm) &&
                projectedLink.reference === link.reference;
            })) return null;
          candidateRecords.push(record);
        }
        const firstTemplates = candidateRecords[0]?.etymologyTemplates;
        if (!Array.isArray(firstTemplates) || !candidateRecords.every((record) =>
          Array.isArray(record.etymologyTemplates) && sameTemplateList(firstTemplates, record.etymologyTemplates),
        )) return null;
        return firstTemplates;
      })();
      let validTemplateEvidence = false;
      if (!hasTargetAuthoredTemplateRelation) {
        if (rawTargetTemplates === null) {
          const rawTargetHasEtymologyLinks = "etymologyLinks" in rawTarget;
          const rawTargetLinksAreAbsentOrExplicitlyEmpty =
            !rawTargetHasEtymologyLinks || (
              Object.prototype.hasOwnProperty.call(rawTarget, "etymologyLinks") &&
              Array.isArray(rawTarget.etymologyLinks) &&
              rawTarget.etymologyLinks.length === 0
            );
          const hasUnresolvedSourceEtymology =
            (rawTarget.etymologyText !== undefined && rawTarget.etymologyText !== null) ||
            !rawTargetLinksAreAbsentOrExplicitlyEmpty;
          // A direct sense-role reading does not require component evidence. If
          // the exact source projection emits no etymology material, keep the
          // template claim unvalidated instead of hiding the separate role fact.
          // Only an absent link field or an explicitly empty array is absence;
          // malformed or non-empty link metadata must fail closed.
          if (rawTarget.etymologyTemplates !== undefined || hasUnresolvedSourceEtymology) return false;
          validTemplateEvidence = true;
        } else {
          validTemplateEvidence = rawTargetTemplates.every((template: unknown) =>
            !isRecord(template) || (template.name !== "af" && template.name !== "suffix"),
          );
        }
      } else if (componentRelationType === "SOURCE_AUTHORED_SUFFIX_TEMPLATE") {
        validTemplateEvidence = validSourceAuthoredSuffixTemplateReading(componentReading, target);
      } else {
        const references: unknown[] = componentRelation && Array.isArray(componentRelation.references)
          ? componentRelation.references
          : [];
        const projectedTemplateArray: unknown[] | null = componentPrimary && Array.isArray(componentPrimary.etymologyTemplates)
          ? componentPrimary.etymologyTemplates
          : null;
        const projectedLinks: unknown[] | null = componentPrimary && Array.isArray(componentPrimary.etymologyLinks)
          ? componentPrimary.etymologyLinks
          : null;
        const rawLinks: unknown[] | null = Array.isArray(rawTarget.etymologyLinks)
          ? rawTarget.etymologyLinks
          : null;
        if (!componentPrimary || rawTargetTemplates === null || projectedTemplateArray === null ||
          rawLinks === null || projectedLinks === null || references.length !== 2 ||
          rawTargetTemplates.length !== projectedTemplateArray.length ||
          rawLinks.length !== projectedLinks.length || rawLinks.length !== 2) return false;
        const sameTemplate = (left: unknown, right: unknown): boolean => {
          if (!isRecord(left) || !isRecord(right) || !isRecord(left.args) || !isRecord(right.args)) return false;
          const leftArgs = left.args as Record<string, unknown>;
          const rightArgs = right.args as Record<string, unknown>;
          return left.name === right.name && left.expansion === right.expansion &&
            Object.keys(leftArgs).sort().join("\u0000") === Object.keys(rightArgs).sort().join("\u0000") &&
            Object.entries(leftArgs).every(([key, value]) => rightArgs[key] === value);
        };
        if (!rawTargetTemplates.every((template: unknown, index: number) => sameTemplate(template, projectedTemplateArray[index])) ||
          !rawLinks.every((link, index) => isRecord(link) && isRecord(projectedLinks[index]) &&
            link.sourceForm === projectedLinks[index].sourceForm && link.reference === projectedLinks[index].reference)) return false;
        const projectedTemplates = projectedTemplateArray.filter((template: unknown) => isRecord(template) && template.name === "af");
        if (projectedTemplates.length !== 1) return false;
        const template = projectedTemplates[0];
        if (!isRecord(template) || !isRecord(template.args)) return false;
        const templateArguments = template.args;
        const templateBaseForm = templateArguments["2"];
        const templateComponentForm = templateArguments["3"];
        if (templateArguments["1"] !== "sq" ||
          Object.keys(templateArguments).some((argument) => !["1", "2", "3", "t1", "t2"].includes(argument)) ||
          Object.keys(templateArguments).filter((argument) => /^\d+$/u.test(argument)).sort().join(",") !== "1,2,3" ||
          Object.keys(templateArguments).filter((argument) => argument === "t1" || argument === "t2")
            .some((argument) => typeof templateArguments[argument] !== "string") ||
          typeof templateBaseForm !== "string" || typeof templateComponentForm !== "string" ||
          typeof template.expansion !== "string") return false;
        const normalizeText = (text: string): string => text.normalize("NFC").trim().replace(/\s+/gu, " ").toLocaleLowerCase("sq-AL");
        const expansionParts = template.expansion.split(/\s+\+\s+/u);
        const matchesExpansionRoot = (part: string | undefined, form: string): boolean => {
          if (!part) return false;
          const normalizedPart = normalizeText(part);
          const normalizedForm = normalizeText(form);
          return normalizedPart === normalizedForm ||
            (normalizedPart.startsWith(`${normalizedForm} (`) && normalizedPart.endsWith(")"));
        };
        if (expansionParts.length !== 2 ||
          !matchesExpansionRoot(expansionParts[0], templateBaseForm) ||
          !matchesExpansionRoot(expansionParts[1], templateComponentForm)) return false;
        validTemplateEvidence = references.every((reference, index) => {
          const link = projectedLinks[index];
          return isRecord(reference) && isRecord(link) &&
            reference.sourceForm === (index === 0 ? templateBaseForm : templateComponentForm) &&
            reference.reference === `${reference.sourceForm}#Albanian` &&
            link.sourceForm === reference.sourceForm && link.reference === reference.reference;
        });
      }
      if (!validTemplateEvidence) return false;

      const roleGlosses = rawRoleSense.glosses as string[];
      let expectedStatement: string;
      if (!hasTargetAuthoredTemplateRelation) {
        expectedStatement = `Source-bounded target-role interpretation (exploratory): the directly queried Albanian noun ${target.form} has source sense ${roleSenseId} (“${roleGlosses.join("; ")}”) with the exact source-authored sq:Occupations category (category source: w). This category supports an exploratory AGENT reading for this identified target sense. The source record has no validated role-form template or structured component relation, so this reading does not assert morphology, etymology, a base-side SOURCE_DERIVED_FORM relation, or an embryo meaning.`;
      } else {
        const templateName = componentRelationType === "SOURCE_AUTHORED_SUFFIX_TEMPLATE" ? "suffix" : "af";
        const matchingTemplates = rawTargetTemplates === null
          ? []
          : rawTargetTemplates.filter((template: unknown) => isRecord(template) && template.name === templateName);
        if (matchingTemplates.length !== 1 || !isRecord(matchingTemplates[0]) ||
          typeof matchingTemplates[0].expansion !== "string") return false;
        const references: unknown[] = componentRelation && Array.isArray(componentRelation.references)
          ? componentRelation.references
          : [];
        if (references.length !== 2) return false;
        const sourceReferences = references.map((reference) => {
          if (!isRecord(reference) || typeof reference.sourceForm !== "string" || typeof reference.reference !== "string") {
            return null;
          }
          return `${reference.sourceForm} → ${reference.reference}`;
        });
        if (sourceReferences.some((reference) => reference === null)) return false;
        expectedStatement = `Source-bounded target-role interpretation (exploratory): the directly queried Albanian noun ${target.form} has source sense ${roleSenseId} (“${roleGlosses.join("; ")}”) with the exact source-authored sq:Occupations category (category source: w). This category supports an exploratory AGENT reading for this identified target sense. The same target record attributes the ${templateName} template “${matchingTemplates[0].expansion}” and the Albanian references ${sourceReferences.join(" · ")}; those references do not create a base-side SOURCE_DERIVED_FORM assertion or select a component sense.`;
      }
      return hypothesis.statement === expectedStatement;
    };
    const validFunctionalMeaningBridge = validFunctionalMeaningBridgeValue(reading.functionalMeaningBridge) &&
      validDirectTargetRoleFunctionalBridge();
    const validRelatedCandidateComparison = (candidate: unknown): boolean => {
      if (!isRecord(candidate) || (candidate.status !== "SUPPORTED" && candidate.status !== "NULL") ||
        !isStringArray(candidate.reasonCodes) || !isRecord(candidate.relation) ||
        (candidate.relation.relation !== "SOURCE_RELATED_FORM" && candidate.relation.relation !== "SOURCE_DERIVED_FORM" && candidate.relation.relation !== "TARGET_AUTHORED_ETYMOLOGY_REFERENCE") ||
        typeof candidate.relation.primarySourceRecordId !== "string" ||
        typeof candidate.relation.primaryEntryLocator !== "string" ||
        typeof candidate.relation.relatedForm !== "string" ||
        (candidate.relation.relatedSourceRecordId !== null && typeof candidate.relation.relatedSourceRecordId !== "string") ||
        typeof candidate.relation.relatedEntryLocator !== "string" ||
        candidate.relation.direction !== "RELATED_FORM_TO_PRIMARY_ETYMLOGY_REFERENCE" ||
        (candidate.relation.referencedForm !== null && typeof candidate.relation.referencedForm !== "string") ||
        (candidate.relation.reference !== null && typeof candidate.relation.reference !== "string") ||
        !validSourceLinkedRecord(candidate.primary) ||
        candidate.primary.sourceRecordId !== candidate.relation.primarySourceRecordId ||
        candidate.primary.entryLocator !== candidate.relation.primaryEntryLocator ||
        (candidate.related !== null && !validSourceLinkedRecord(candidate.related)) ||
        (candidate.related !== null &&
          (candidate.related.sourceRecordId !== candidate.relation.relatedSourceRecordId ||
            candidate.related.entryLocator !== candidate.relation.relatedEntryLocator)) ||
        !isRecord(candidate.summary) ||
        !["EXACT_SUPPORTED_PATH_SET_MATCH", "SHARED_INITIAL_VOICE_DIFFERENT_LATER_PATH", "DIFFERENT_SUPPORTED_VOICE_PATHS", "UNKNOWN"].includes(candidate.summary.voicePathRelationship as string) ||
        !["EXACT_SUPPORTED_CONTEXT_SET_MATCH", "DIFFERENT_SUPPORTED_CONTEXTS", "UNKNOWN"].includes(candidate.summary.consonantalContextRelationship as string) ||
        typeof candidate.summary.text !== "string" ||
        typeof candidate.claimBoundary !== "string") {
        return false;
      }
      return true;
    };
    const relatedCandidateEvaluations = reading.relatedCandidateEvaluations;
    const validRelatedCandidateEvaluations = relatedCandidateEvaluations === undefined || (
      Array.isArray(relatedCandidateEvaluations) && relatedCandidateEvaluations.every((candidate) => {
        const validCandidate = isRecord(candidate) &&
          typeof candidate.relatedForm === "string" &&
          (candidate.sourceRelation === "SOURCE_RELATED_FORM" || candidate.sourceRelation === "SOURCE_DERIVED_FORM" || candidate.sourceRelation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE") &&
          (candidate.sourceRelation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE"
            ? (candidate.sourceRelationAssertion === null || candidate.sourceRelationAssertion === undefined) &&
              isRecord(candidate.sourceLinkedComparison) && isRecord(candidate.sourceLinkedComparison.relation) &&
              (candidate.sourceLinkedComparison.relation.sourceRelationAssertion === null || candidate.sourceLinkedComparison.relation.sourceRelationAssertion === undefined)
            : candidate.sourceRelationAssertion === undefined
              ? isRecord(candidate.sourceLinkedComparison) && isRecord(candidate.sourceLinkedComparison.relation) &&
                candidate.sourceLinkedComparison.relation.sourceRelationAssertion === undefined
              : validSourceRelationAssertion(candidate.sourceRelationAssertion,
                  isRecord(candidate.sourceLinkedComparison) && isRecord(candidate.sourceLinkedComparison.primary)
                    ? candidate.sourceLinkedComparison.primary.sourceSenses
                    : undefined) &&
                isRecord(candidate.sourceLinkedComparison) && isRecord(candidate.sourceLinkedComparison.relation) &&
                sameSourceRelationAssertion(candidate.sourceRelationAssertion, candidate.sourceLinkedComparison.relation.sourceRelationAssertion)) &&
          (candidate.resolution === "RESOLVED" || candidate.resolution === "UNRESOLVED") &&
          validRelatedCandidateComparison(candidate.sourceLinkedComparison) &&
          validFunctionalMeaningBridgeValue(candidate.functionalMeaningBridge);
        return validCandidate;
      })
    );
    const validRelationOwnershipBindings = (): boolean => {
      if (!Array.isArray(reading.relatedForms)) return false;
      const isSourceRelationKind = (relation: unknown): relation is "SOURCE_RELATED_FORM" | "SOURCE_DERIVED_FORM" =>
        relation === "SOURCE_RELATED_FORM" || relation === "SOURCE_DERIVED_FORM";
      const candidateComparison = (candidate: Record<string, unknown>): Record<string, unknown> | null =>
        isRecord(candidate.sourceLinkedComparison) ? candidate.sourceLinkedComparison : null;
      const comparisonRelation = (comparison: Record<string, unknown> | null): Record<string, unknown> | null =>
        comparison && isRecord(comparison.relation) ? comparison.relation : null;
      const sameOrLegacyAssertion = (left: unknown, right: unknown): boolean =>
        left === undefined || right === undefined
          ? left === undefined && right === undefined
          : sameSourceRelationAssertion(left, right);
      const validOptionalSourceRelationAssertion = (assertion: unknown, senses: unknown): boolean =>
        assertion === undefined || validSourceRelationAssertion(assertion, senses);
      const exactFact = exactPrimarySourceFact;
      const candidates = Array.isArray(relatedCandidateEvaluations) ? relatedCandidateEvaluations : [];
      const selectedComparison = reading.sourceLinkedComparison;
      const hasSourceAssertion = reading.relatedForms.length > 0 ||
        candidates.some((candidate) => isRecord(candidate) && isSourceRelationKind(candidate.sourceRelation)) ||
        (isRecord(selectedComparison) && isRecord(selectedComparison.relation) &&
          isSourceRelationKind(selectedComparison.relation.relation));
      if (!exactFact) {
        if (!hasSourceAssertion) return true;
        const sourceCandidates = candidates.filter((candidate): candidate is Record<string, unknown> =>
          isRecord(candidate) && isSourceRelationKind(candidate.sourceRelation));
        if (sourceCandidates.length > 0) {
          const primaryCandidates = sourceCandidates.filter((candidate) =>
            comparisonRelation(candidateComparison(candidate))?.primarySourceRecordId === primaryRecord?.sourceRecordId);
          const targetFirstCandidates = sourceCandidates.filter((candidate) =>
            comparisonRelation(candidateComparison(candidate))?.primarySourceRecordId !== primaryRecord?.sourceRecordId);
          if (primaryCandidates.length !== reading.relatedForms.length || targetFirstCandidates.length > 1) return false;
          for (let index = 0; index < primaryCandidates.length; index += 1) {
            const candidate = primaryCandidates[index];
            const projected = reading.relatedForms[index];
            if (!isRecord(candidate) || !isRecord(projected) ||
              !sameNormalizedAlbanianRelationForm(candidate.relatedForm, projected.form) ||
              candidate.sourceRelation !== projected.relation ||
              !sameOrLegacyAssertion(candidate.sourceRelationAssertion, projected.sourceRelationAssertion) ||
              !isRecord(candidate.sourceLinkedComparison) || !isRecord(candidate.sourceLinkedComparison.primary) ||
              candidate.sourceLinkedComparison.primary.sourceRecordId !== primaryRecord?.sourceRecordId ||
              candidate.sourceLinkedComparison.primary.entryLocator !== primaryRecord?.entryLocator ||
              !validOptionalSourceRelationAssertion(candidate.sourceRelationAssertion,
                candidate.sourceLinkedComparison.primary.sourceSenses)) return false;
          }
          for (const candidate of targetFirstCandidates) {
            if (!isRecord(candidate) || !isRecord(candidate.sourceLinkedComparison) ||
              !isRecord(candidate.sourceLinkedComparison.primary) || !isRecord(candidate.sourceLinkedComparison.related) ||
              !isRecord(candidate.sourceLinkedComparison.relation)) return false;
            const comparison = candidateComparison(candidate);
            const relation = comparisonRelation(comparison);
            if (!comparison || !relation || !isRecord(comparison.primary) || !isRecord(comparison.related)) return false;
            if (candidate.sourceRelation !== relation.relation ||
              !sameNormalizedAlbanianRelationForm(candidate.relatedForm, relation.relatedForm) ||
              relation.relatedSourceRecordId !== primaryRecord?.sourceRecordId ||
              relation.relatedEntryLocator !== primaryRecord?.entryLocator ||
              comparison.related.sourceRecordId !== primaryRecord?.sourceRecordId ||
              comparison.related.entryLocator !== primaryRecord?.entryLocator ||
              !sameNormalizedAlbanianRelationForm(comparison.related.form, primaryRecord?.form) ||
              !validOptionalSourceRelationAssertion(candidate.sourceRelationAssertion,
                comparison.primary.sourceSenses) ||
              !sameOrLegacyAssertion(candidate.sourceRelationAssertion, relation.sourceRelationAssertion)) return false;
          }
        } else if (reading.relatedForms.length !== 1 || !isRecord(selectedComparison) ||
          !isRecord(selectedComparison.relation) || !isRecord(selectedComparison.primary) ||
          selectedComparison.relation.relation !== reading.relatedForms[0]?.relation ||
          selectedComparison.relation.relatedForm !== reading.relatedForms[0]?.form ||
          !validOptionalSourceRelationAssertion(selectedComparison.relation.sourceRelationAssertion,
            selectedComparison.primary.sourceSenses)) return false;
        const selectedComparisonRecord = isRecord(selectedComparison) ? selectedComparison : null;
        const selectedRelation = selectedComparisonRecord && isRecord(selectedComparisonRecord.relation)
          ? selectedComparisonRecord.relation
          : null;
        if (selectedComparisonRecord && selectedRelation && isSourceRelationKind(selectedRelation.relation)) {
          const matched = sourceCandidates.filter((candidate) => isRecord(candidate) &&
              comparisonRelation(candidateComparison(candidate))?.primarySourceRecordId === selectedRelation.primarySourceRecordId &&
              comparisonRelation(candidateComparison(candidate))?.primaryEntryLocator === selectedRelation.primaryEntryLocator &&
              candidate.sourceRelation === selectedRelation.relation &&
              sameNormalizedAlbanianRelationForm(candidate.relatedForm, selectedRelation.relatedForm) &&
              sameOrLegacyAssertion(candidate.sourceRelationAssertion, selectedRelation.sourceRelationAssertion));
          const legacyMatched = sourceCandidates.length === 0
            ? reading.relatedForms.filter((relation) => isRecord(relation) &&
              relation.relation === selectedRelation.relation &&
              sameNormalizedAlbanianRelationForm(relation.form, selectedRelation.relatedForm) &&
              sameOrLegacyAssertion(relation.sourceRelationAssertion, selectedRelation.sourceRelationAssertion))
            : [];
          if ((sourceCandidates.length > 0 ? matched.length : legacyMatched.length) !== 1) return false;
          if (selectedRelation.primarySourceRecordId === primaryRecord?.sourceRecordId) {
            if (selectedRelation.primaryEntryLocator !== primaryRecord?.entryLocator) return false;
          } else if (sourceCandidates.length === 0 || !matched.some((candidate) => isRecord(candidate) &&
            candidateComparison(candidate) && isRecord(candidateComparison(candidate)?.primary) &&
            (candidateComparison(candidate)?.primary as Record<string, unknown>).sourceRecordId === selectedRelation.primarySourceRecordId &&
            (candidateComparison(candidate)?.primary as Record<string, unknown>).entryLocator === selectedRelation.primaryEntryLocator)) return false;
        }
        return true;
      }
      const exactEdges = Array.isArray(exactFact.relatedForms) ? exactFact.relatedForms : [];
      if (reading.relatedForms.length !== exactEdges.length) return false;
      for (let index = 0; index < exactEdges.length; index += 1) {
        const exactEdge = exactEdges[index];
        const projectedEdge = reading.relatedForms[index];
        if (!isRecord(exactEdge) || !isRecord(projectedEdge) ||
          projectedEdge.form !== exactEdge.form || projectedEdge.relation !== exactEdge.relation ||
          !sameOrLegacyAssertion(projectedEdge.sourceRelationAssertion, exactEdge.sourceRelationAssertion)) return false;
        if (exactEdge.sourceRelationAssertion !== undefined &&
          !validSourceRelationAssertion(exactEdge.sourceRelationAssertion, exactFact.senses)) return false;
      }
      const sourceCandidates = Array.isArray(relatedCandidateEvaluations)
        ? relatedCandidateEvaluations.filter((candidate): candidate is Record<string, unknown> =>
            isRecord(candidate) && isSourceRelationKind(candidate.sourceRelation))
        : [];
      if (Array.isArray(relatedCandidateEvaluations)) {
        const primaryCandidates = sourceCandidates.filter((candidate) =>
          comparisonRelation(candidateComparison(candidate))?.primarySourceRecordId === exactFact.sourceRecordId);
        const targetFirstCandidates = sourceCandidates.filter((candidate) =>
          comparisonRelation(candidateComparison(candidate))?.primarySourceRecordId !== exactFact.sourceRecordId);
        if (primaryCandidates.length !== exactEdges.length || targetFirstCandidates.length > 1) return false;
        for (let index = 0; index < exactEdges.length; index += 1) {
          const exactEdge = exactEdges[index];
          const candidate = primaryCandidates[index];
          if (!isRecord(exactEdge) || !isRecord(candidate) ||
            !sameNormalizedAlbanianRelationForm(candidate.relatedForm, exactEdge.form) ||
            candidate.sourceRelation !== exactEdge.relation ||
            !sameOrLegacyAssertion(candidate.sourceRelationAssertion, exactEdge.sourceRelationAssertion) ||
            !isRecord(candidate.sourceLinkedComparison) || !isRecord(candidate.sourceLinkedComparison.relation) ||
            candidate.sourceLinkedComparison.relation.relation !== exactEdge.relation ||
            !sameNormalizedAlbanianRelationForm(candidate.sourceLinkedComparison.relation.relatedForm, exactEdge.form) ||
            candidate.sourceLinkedComparison.relation.primarySourceRecordId !== exactFact.sourceRecordId ||
            candidate.sourceLinkedComparison.relation.primaryEntryLocator !== exactFact.entryLocator ||
            !sameOrLegacyAssertion(candidate.sourceLinkedComparison.relation.sourceRelationAssertion, exactEdge.sourceRelationAssertion)) return false;
        }
        for (const candidate of targetFirstCandidates) {
          if (!isRecord(candidate) || !isRecord(candidate.sourceLinkedComparison) ||
            !isRecord(candidate.sourceLinkedComparison.primary) || !isRecord(candidate.sourceLinkedComparison.related) ||
            !isRecord(candidate.sourceLinkedComparison.relation)) return false;
          const comparison = candidateComparison(candidate);
          const relation = comparisonRelation(comparison);
          if (!comparison || !relation || !isRecord(comparison.primary) || !isRecord(comparison.related)) return false;
          if (candidate.sourceRelation !== relation.relation ||
            !sameNormalizedAlbanianRelationForm(candidate.relatedForm, relation.relatedForm) ||
            relation.relatedSourceRecordId !== exactFact.sourceRecordId ||
            relation.relatedEntryLocator !== exactFact.entryLocator ||
            comparison.related.sourceRecordId !== exactFact.sourceRecordId ||
            comparison.related.entryLocator !== exactFact.entryLocator ||
            !sameNormalizedAlbanianRelationForm(comparison.related.form, exactFact.form) ||
            !validOptionalSourceRelationAssertion(candidate.sourceRelationAssertion,
              comparison.primary.sourceSenses) ||
            !sameOrLegacyAssertion(candidate.sourceRelationAssertion, relation.sourceRelationAssertion)) return false;
        }
        if (relatedCandidateEvaluations.some((candidate) => isRecord(candidate) &&
          candidate.sourceRelation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE" &&
          ((candidate.sourceRelationAssertion !== null && candidate.sourceRelationAssertion !== undefined) || !isRecord(candidate.sourceLinkedComparison) ||
            !isRecord(candidate.sourceLinkedComparison.relation) ||
            (candidate.sourceLinkedComparison.relation.sourceRelationAssertion !== null &&
              candidate.sourceLinkedComparison.relation.sourceRelationAssertion !== undefined)))) return false;
      }
      if (isRecord(selectedComparison) && isRecord(selectedComparison.relation)) {
        const selectedRelation = selectedComparison.relation;
        if (isSourceRelationKind(selectedRelation.relation)) {
          if (selectedRelation.primarySourceRecordId === exactFact.sourceRecordId) {
            const matchedEdges = exactEdges.filter((edge) => isRecord(edge) &&
              edge.relation === selectedRelation.relation &&
              sameNormalizedAlbanianRelationForm(edge.form, selectedRelation.relatedForm) &&
              sameOrLegacyAssertion(edge.sourceRelationAssertion, selectedRelation.sourceRelationAssertion));
            const legacyUnownedDuplicateSelection = matchedEdges.length > 1 &&
              selectedRelation.sourceRelationAssertion === undefined &&
              matchedEdges.every((edge) => isRecord(edge) && edge.sourceRelationAssertion === undefined);
            if ((matchedEdges.length !== 1 && !legacyUnownedDuplicateSelection) ||
              selectedRelation.primaryEntryLocator !== exactFact.entryLocator) return false;
          } else {
            const matchedCandidates = sourceCandidates.filter((candidate) => isRecord(candidate) &&
              isRecord(candidate.sourceLinkedComparison) && isRecord(candidate.sourceLinkedComparison.relation) &&
              candidate.sourceLinkedComparison.relation.primarySourceRecordId === selectedRelation.primarySourceRecordId &&
              candidate.sourceLinkedComparison.relation.primaryEntryLocator === selectedRelation.primaryEntryLocator &&
              candidate.sourceLinkedComparison.relation.relation === selectedRelation.relation &&
              sameNormalizedAlbanianRelationForm(candidate.sourceLinkedComparison.relation.relatedForm, selectedRelation.relatedForm) &&
              sameOrLegacyAssertion(candidate.sourceRelationAssertion, selectedRelation.sourceRelationAssertion));
            if (matchedCandidates.length !== 1) return false;
          }
        } else if (selectedRelation.relation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE" &&
          selectedRelation.sourceRelationAssertion !== null && selectedRelation.sourceRelationAssertion !== undefined) {
          return false;
        }
      }
      return true;
    };
    const validFunctionalFamilyReading = (() => {
      const family = reading.functionalFamilyReading;
      if (family === undefined || family === null) return true; // Older payloads have no family projection.
      if (!isRecord(family) || family.status !== "EXPLORATORY_FUNCTIONAL_FAMILY" ||
        family.functionalOperation !== "AGENT" || !isRecord(family.primary) ||
        !isRecord(primary) || family.primary.form !== primary.form ||
        family.primary.sourceRecordId !== primary.sourceRecordId ||
        family.primary.entryLocator !== primary.entryLocator ||
        typeof family.primary.senseId !== "string" || !family.primary.senseId ||
        !isStringArray(family.primary.meaningGlosses) || family.primary.meaningGlosses.length === 0 ||
        !Array.isArray(family.members) || family.members.length < 2 ||
        typeof family.statement !== "string" || !isStringArray(family.alternatives) ||
        typeof family.claimBoundary !== "string" ||
        !hasNeutralOrLegacyInterpretationPolicy(family) || family.userDecisionPosture !== "user_decides" ||
        !Array.isArray(relatedCandidateEvaluations)) return false;
      const normalizeAlbanianForm = (form: string): string =>
        form.normalize("NFC").trim().toLocaleLowerCase("sq-AL");
      const forms = new Set<string>();
      return family.members.every((member) => {
        const normalizedMemberForm = isRecord(member) && typeof member.form === "string"
          ? normalizeAlbanianForm(member.form)
          : "";
        if (!isRecord(member) || typeof member.form !== "string" || !member.form ||
          !normalizedMemberForm || forms.has(normalizedMemberForm) || typeof member.sourceRecordId !== "string" ||
          typeof member.entryLocator !== "string" || typeof member.senseId !== "string" ||
          !member.senseId || !isStringArray(member.meaningGlosses) || member.meaningGlosses.length === 0 ||
          member.sourceRelation !== "SOURCE_DERIVED_FORM" ||
          member.sourceComparisonStatus !== "SUPPORTED" || member.functionalBridgeStatus !== "SUPPORTED" ||
          !isStringArray(member.evidenceBasis) || !member.evidenceBasis.includes("SOURCE_DERIVED_FORM_LINK")) return false;
        forms.add(normalizedMemberForm);
        return relatedCandidateEvaluations.some((candidate) => isRecord(candidate) &&
          typeof candidate.relatedForm === "string" &&
          normalizeAlbanianForm(candidate.relatedForm) === normalizedMemberForm &&
          candidate.sourceRelation === "SOURCE_DERIVED_FORM" &&
          isRecord(candidate.sourceLinkedComparison) && candidate.sourceLinkedComparison.status === "SUPPORTED" &&
          isRecord(candidate.sourceLinkedComparison.related) &&
          candidate.sourceLinkedComparison.related.sourceRecordId === member.sourceRecordId &&
          candidate.sourceLinkedComparison.related.entryLocator === member.entryLocator &&
          Array.isArray(candidate.sourceLinkedComparison.related.sourceSenses) &&
          candidate.sourceLinkedComparison.related.sourceSenses.some((sense) =>
            isRecord(sense) && sense.senseId === member.senseId) &&
          isRecord(candidate.functionalMeaningBridge) && candidate.functionalMeaningBridge.status === "SUPPORTED" &&
          isRecord(candidate.functionalMeaningBridge.functionalHypothesis) &&
          candidate.functionalMeaningBridge.functionalHypothesis.functionalOperation === "AGENT");
      });
    })();
    const validOccupationalRoleResearchCandidateBatch = (batch: unknown): boolean => {
      if (batch === undefined || batch === null) return true;
      if (!isRecord(batch) ||
        typeof batch.queryForm !== "string" ||
        (batch.status !== "CANDIDATES_FOUND" && batch.status !== "NO_CANDIDATES") ||
        batch.sourceProfileId !== "open-instrument.albanian-kaikki.frozen.20261022T035432Z" ||
        batch.sourceArtifactSha256 !== "7a84eca776ebfac752e7251bb0822edc9cd1701d1d58060d4f8ef4b76a208fcc" ||
        batch.sourceArtifactBytes !== 67438537 ||
        batch.sourceUrl !== "https://kaikki.org/dictionary/Albanian/kaikki.org-dictionary-Albanian.jsonl" ||
        batch.sourceUpstream !== "English Wiktionary → Wiktextract → Kaikki Albanian JSONL" ||
        !isStringArray(batch.sourceLicenses) || batch.sourceLicenses.length !== 2 ||
        batch.sourceLicenses[0] !== "CC BY-SA 4.0" || batch.sourceLicenses[1] !== "GFDL" ||
        batch.sourceAttributionRequired !== true ||
        batch.oewnArtifactSha256 !== "7d749f6e2c39e6970e4997839dcf6e42fd281f3c2fae0171d2192bae8cfa4b51" ||
        batch.oewnArtifactBytes !== 9986555 || batch.oewnReleaseDate !== "2025-12-31" ||
        batch.oewnLicense !== "CC BY 4.0" || !isStringArray(batch.oewnAttribution) ||
        batch.oewnAttribution.length !== 2 || batch.oewnAttribution[0] !== "Princeton WordNet" ||
        batch.oewnAttribution[1] !== "Open English WordNet Community" ||
        !isStringArray(batch.reasonCodes) ||
        typeof batch.claimBoundary !== "string" ||
        !isRecord(batch.scanSummary) ||
        !Array.isArray(batch.candidates)) return false;
      const summaryNumbers = [
        "sourceRowsScanned", "suffixRows", "uniqueSuffixLemmas", "suffixSenseCount", "sourceCategorySenseCount",
        "candidateSenseCount", "selectedUniqueLemmaCount", "excludedSuffixSenseCount", "sourceDerivedRelationCount",
        "targetEtymologyReferenceCount", "targetLexicalEtymologyReferenceCount", "targetEtymologyCandidateSenseCount",
        "uniqueSourceDerivedFormEdgeCount", "exactOewnSenseCount", "exactOewnCandidateSenseCount",
        "typedWorkerPathSenseCount", "typedWorkerCandidateSenseCount", "existingFunctionalGateEvidenceCandidateSenseCount",
      ];
      const scanSummary = batch.scanSummary;
      if (!isRecord(scanSummary) || summaryNumbers.some((key) => typeof scanSummary[key] !== "number" || !Number.isInteger(scanSummary[key]) || (scanSummary[key] as number) < 0)) return false;
      const validCandidate = (candidate: unknown): boolean => {
        if (!isRecord(candidate) ||
          typeof candidate.candidateId !== "string" ||
          (candidate.candidateStatus !== "SOURCE_ROLE_CATEGORY_CANDIDATE" && candidate.candidateStatus !== "EXISTING_RESEARCH_HYPOTHESIS") ||
          candidate.sourceProfileId !== batch.sourceProfileId ||
          candidate.sourceArtifactSha256 !== batch.sourceArtifactSha256 ||
          typeof candidate.sourceRecordId !== "string" ||
          typeof candidate.senseId !== "string" ||
          candidate.sourceRecordId === candidate.senseId ||
          !isRecord(candidate.sourceRecord) ||
          !isStringArray(candidate.suffixDiscoveryMatches) ||
          !Array.isArray(candidate.sourceDerivedRelations) ||
          !isRecord(candidate.ontology) ||
          candidate.ontology.release !== "Open English WordNet 2025" ||
          candidate.ontology.artifactSha256 !== batch.oewnArtifactSha256 ||
          !isStringArray(candidate.ontology.exactGlossTerms) ||
          !["TYPED_WORKER_PATHS_OBSERVED", "EXACT_GLOSS_SENSES_FOUND", "EXACT_GLOSS_SENSES_NOT_FOUND"].includes(candidate.ontology.status as string) ||
          !Array.isArray(candidate.ontology.senses) ||
          candidate.functionalOperation !== null ||
          candidate.productionAuthorization !== "NOT_AUTHORIZED" ||
          candidate.embryoFunction !== "UNKNOWN_OR_NULL" ||
          candidate.historicalRelation !== "NOT_CLAIMED" ||
          !hasNeutralOrLegacyInterpretationPolicy(candidate) ||
          candidate.userDecisionPosture !== "user_decides" ||
          !isStringArray(candidate.reasonCodes) ||
          typeof candidate.claimBoundary !== "string") return false;
        const source = candidate.sourceRecord;
        if (typeof source.physicalRecordOrdinal !== "number" || !Number.isInteger(source.physicalRecordOrdinal) || source.physicalRecordOrdinal < 0 ||
          typeof source.senseOrdinal !== "number" || !Number.isInteger(source.senseOrdinal) || source.senseOrdinal < 0 ||
          typeof source.entryLocator !== "string" ||
          (source.rawEntryId !== null && typeof source.rawEntryId !== "string") ||
          typeof source.lemma !== "string" ||
          (source.partOfSpeech !== null && typeof source.partOfSpeech !== "string") ||
          !isStringArray(source.glosses) || !Array.isArray(source.pronunciationIpa) ||
          !source.pronunciationIpa.every((ipa) => isRecord(ipa) && typeof ipa.soundIndex === "number" && Number.isInteger(ipa.soundIndex) && ipa.soundIndex >= 0 && typeof ipa.ipa === "string") ||
          !Array.isArray(source.categories) ||
          !source.categories.every((category) => isRecord(category) && typeof category.name === "string" &&
            (category.source === null || typeof category.source === "string") && (category.orig === null || typeof category.orig === "string") &&
            (category.langcode === null || typeof category.langcode === "string")) ||
          (source.etymologyText !== null && typeof source.etymologyText !== "string") ||
          !Array.isArray(source.etymologyTemplates) ||
          !source.etymologyTemplates.every((template) => isRecord(template) && typeof template.name === "string" &&
            isRecord(template.args) && Object.values(template.args).every((value) => typeof value === "string") &&
            typeof template.expansion === "string") ||
          !Array.isArray(source.etymologyLinks) ||
          !source.etymologyLinks.every((link) => isRecord(link) && typeof link.form === "string" && typeof link.reference === "string" &&
            link.direction === "TARGET_RECORD_REFERENCES_SOURCE_FORM" &&
            (link.resolution === "SOURCE_ROWS_FOUND" || link.resolution === "SOURCE_ROW_NOT_FOUND" ||
              link.resolution === "REFERENCE_LANGUAGE_NOT_EXPLICITLY_ALBANIAN") &&
            Array.isArray(link.resolvedSourceRows) && link.resolvedSourceRows.every((row) => isRecord(row) &&
              typeof row.sourceRecordId === "string" && row.sourceRecordId !== candidate.sourceRecordId &&
              typeof row.entryLocator === "string" && typeof row.physicalRecordOrdinal === "number" &&
              Number.isInteger(row.physicalRecordOrdinal) && row.physicalRecordOrdinal >= 0 && isStringArray(row.senseIds)) &&
            ((link.resolution === "SOURCE_ROWS_FOUND") === (link.resolvedSourceRows.length > 0)))) return false;
        if (!candidate.sourceDerivedRelations.every((relation) => isRecord(relation) && typeof relation.baseLemma === "string" &&
          typeof relation.baseSourceRecordId === "string" && typeof relation.baseEntryLocator === "string" &&
          typeof relation.basePhysicalRecordOrdinal === "number" && Number.isInteger(relation.basePhysicalRecordOrdinal) &&
          isStringArray(relation.baseSenseIds) && (relation.relationScope === "SOURCE_RECORD" || relation.relationScope === "SOURCE_SENSE") &&
          typeof relation.relationIndex === "number" && Number.isInteger(relation.relationIndex) && relation.relationIndex >= 0 &&
          relation.direction === "BASE_RECORD_LISTS_TARGET_AS_DERIVED_FORM")) return false;
        if (!candidate.ontology.senses.every((sense) => isRecord(sense) && typeof sense.lemma === "string" && typeof sense.senseId === "string" &&
          typeof sense.synsetId === "string" && isStringArray(sense.definitions) && Array.isArray(sense.typedHypernymPaths) &&
          sense.typedHypernymPaths.every((path) => Array.isArray(path) && path.every((node) => isRecord(node) && typeof node.synsetId === "string" && isStringArray(node.members) && isStringArray(node.definitions))))) return false;
        const hypothesis = candidate.researchHypothesis;
        return hypothesis === null || (isRecord(hypothesis) &&
          hypothesis.sourceStatus === "research_candidate" && hypothesis.admissionScope === "research_hypothesis_only" &&
          hypothesis.sourceRecordId === candidate.sourceRecordId && hypothesis.senseId === candidate.senseId &&
          hypothesis.hypothesisStatus === "PROPOSED_NOT_REVIEWED" && hypothesis.reviewTrack === "NONE" &&
          hypothesis.reviewCandidate === null && hypothesis.ownerApproval === null && hypothesis.functionalOperation === null &&
          hypothesis.productionAuthorization === "NOT_AUTHORIZED" && hypothesis.embryoFunction === "UNKNOWN_OR_NULL" &&
          hypothesis.historicalRelation === "NOT_CLAIMED" && hasNeutralOrLegacyInterpretationPolicy(hypothesis) && hypothesis.userDecisionPosture === "user_decides" &&
          isStringArray(hypothesis.evidenceRefs) && isStringArray(hypothesis.reasonCodes));
      };
      return batch.candidates.every(validCandidate) &&
        ((batch.status === "CANDIDATES_FOUND") === (batch.candidates.length > 0));
    };
    const validNativeDomainToAgent = reading.nativeDomainToAgent === undefined || (() => {
      const validNativeAgentSourceLinkedTemplateReading = (componentReading: unknown): boolean => {
        if (!isRecord(componentReading) || !isRecord(componentReading.relation) ||
          !isRecord(componentReading.primary)) return false;
        const relation = componentReading.relation;
        if (relation.relation === "SOURCE_AUTHORED_SUFFIX_TEMPLATE") {
          return validSourceAuthoredSuffixTemplateReading(componentReading);
        }
        if (relation.relation !== "SOURCE_AUTHORED_AF_TEMPLATE" ||
          !validSourceLinkedComponentReading ||
          !exactPrimarySourceFact ||
          (componentReading.status !== "SUPPORTED" && componentReading.status !== "NULL")) return false;
        const primary = componentReading.primary;
        return primary.sourceRecordId === exactPrimarySourceFact.sourceRecordId &&
          primary.entryLocator === exactPrimarySourceFact.entryLocator &&
          primary.form === exactPrimarySourceFact.form &&
          relation.primarySourceRecordId === primary.sourceRecordId &&
          relation.primaryEntryLocator === primary.entryLocator &&
          relation.sourceAuthoredExplanation === primary.etymologyText &&
          Array.isArray(relation.references) && relation.references.length === 2;
      };
      const parsed = nativeDomainToAgentReadingSchemaV0_1.safeParse(reading.nativeDomainToAgent);
      if (!parsed.success || reading.status !== "SUPPORTED" || !exactPrimarySourceFact ||
        parsed.data.inputForm !== value.inputWord) return false;
      const frames = new Map(parsed.data.alternatives.flatMap((alternative) =>
        alternative.frames.map(({ lemma, senseId, synsetId, definition }) =>
          [senseId, {
            lemma,
            senseId,
            synsetId,
            definition,
            semanticCategory: "noun.person" as const,
          }] as const)));
      const usesSourceDerivedRelation = parsed.data.alternatives.some((alternative) =>
        alternative.sourceDerivedRelation !== undefined,
      );
      let expected: ReturnType<typeof buildNativeDomainToAgentV0_1>;
      if (usesSourceDerivedRelation) {
        const sourceDerivedInput = nativeDomainToAgentSourceDerivedInputSchemaV0_1.safeParse(
          reading.nativeDomainToAgentSourceDerivedInput,
        );
        if (!sourceDerivedInput.success || validNativeAgentSourceLinkedTemplateReading(sourceLinkedComponentReading) ||
          !isRecord(sourceDerivedInput.data.target) ||
          sourceDerivedInput.data.target.sourceRecordId !== exactPrimarySourceFact.sourceRecordId ||
          !sameNormalizedAlbanianRelationForm(sourceDerivedInput.data.target.form, value.inputWord)) return false;
        expected = buildNativeDomainToAgentV0_1(
          parsed.data.inputForm,
          null,
          [...frames.values()],
          reading.nativeDomainToAgentSourceDerivedInput as NativeDomainToAgentSourceDerivedInputV0_1,
        );
      } else {
        if (reading.nativeDomainToAgentSourceDerivedInput !== undefined || !validSourceLinkedComponentReading ||
          !isRecord(sourceLinkedComponentReading) || !isRecord(sourceLinkedComponentReading.primary) ||
          sourceLinkedComponentReading.primary.sourceRecordId !== exactPrimarySourceFact.sourceRecordId ||
          !validNativeAgentSourceLinkedTemplateReading(sourceLinkedComponentReading)) return false;
        expected = buildNativeDomainToAgentV0_1(
          parsed.data.inputForm,
          sourceLinkedComponentReading as unknown as AlbanianSourceLinkedComponentReadingV0_1,
          [...frames.values()],
        );
      }
      const canonical = nativeDomainToAgentReadingSchemaV0_1.safeParse(expected);
      return canonical.success && JSON.stringify(canonical.data) === JSON.stringify(parsed.data);
    })();
    const validNativeCognitiveStateToContent = reading.nativeCognitiveStateToContent === undefined
      ? reading.nativeCognitiveStateToContentSourceInput === undefined
      : (() => {
          const parsed = nativeCognitiveStateToContentReadingSchemaV0_1.safeParse(
            reading.nativeCognitiveStateToContent,
          );
          const sourceInput = nativeCognitiveStateToContentSourceInputSchemaV0_1.safeParse(
            reading.nativeCognitiveStateToContentSourceInput,
          );
          if (!parsed.success || !sourceInput.success || reading.status !== "SUPPORTED" ||
            !exactPrimarySourceFact || parsed.data.inputForm !== value.inputWord) return false;
          const target = sourceInput.data.target;
          const exactSenses = Array.isArray(exactPrimarySourceFact.senses)
            ? exactPrimarySourceFact.senses
            : null;
          const exactLinks = Array.isArray(exactPrimarySourceFact.etymologyLinks)
            ? exactPrimarySourceFact.etymologyLinks
            : [];
          const targetLinks = target.etymologyLinks ?? [];
          if (!exactSenses || target.sourceRecordId !== exactPrimarySourceFact.sourceRecordId ||
            target.entryLocator !== exactPrimarySourceFact.entryLocator ||
            target.form !== exactPrimarySourceFact.form ||
            target.partOfSpeech !== exactPrimarySourceFact.partOfSpeech ||
            target.etymologyText !== (exactPrimarySourceFact.etymologyText ?? null) ||
            target.sourceSenses.length !== exactSenses.length ||
            targetLinks.length !== exactLinks.length ||
            JSON.stringify(targetLinks) !== JSON.stringify(exactLinks) ||
            !target.sourceSenses.every((sense, ordinal) => {
              const exactSense = exactSenses[ordinal];
              return isRecord(exactSense) && sense.sourceSenseOrdinal === ordinal &&
                sense.senseId === exactSense.senseId && isStringArray(exactSense.glosses) &&
                JSON.stringify(sense.glosses) === JSON.stringify(exactSense.glosses);
            })) return false;
          const frames = new Map(parsed.data.alternatives.map(({ frame }) => [frame.senseId, frame]));
          const expected = buildNativeCognitiveStateToContentV0_1(
            parsed.data.inputForm,
            sourceInput.data as unknown as NativeCognitiveStateToContentSourceInputV0_1,
            [...frames.values()],
          );
          const canonical = nativeCognitiveStateToContentReadingSchemaV0_1.safeParse(expected);
          return canonical.success && JSON.stringify(canonical.data) === JSON.stringify(parsed.data);
        })();
    const validNativeSeparativeEventToState = reading.nativeSeparativeEventToState === undefined
      ? reading.nativeSeparativeEventToStateInput === undefined
      : (() => {
          const parsed = nativeSeparativeEventToStateReadingSchemaV0_1.safeParse(
            reading.nativeSeparativeEventToState,
          );
          const sourceInput = nativeSeparativeEventToStateInputSchemaV0_1.safeParse(
            reading.nativeSeparativeEventToStateInput,
          );
          if (!parsed.success || !sourceInput.success || parsed.data.inputForm !== value.inputWord ||
            sourceInput.data.inputForm !== value.inputWord) return false;
          // This rebuild checks client payload consistency only; it does not authenticate source bytes.
          const expected = buildNativeSeparativeEventToStateV0_1(sourceInput.data);
          if (expected === null) return false;
          const canonical = nativeSeparativeEventToStateReadingSchemaV0_1.safeParse(expected);
          return canonical.success && JSON.stringify(canonical.data) === JSON.stringify(parsed.data);
        })();
    const validIndependentComposition = reading.independentFunctionalComposition === undefined
      ? reading.independentFunctionalCompositionInput === undefined
      : (() => {
          const parsed = independentCompositionInputSchemaV0_1.safeParse(reading.independentFunctionalCompositionInput);
          if (!parsed.success || !exactPrimarySourceFact || !Array.isArray(exactPrimarySourceFact.senses) ||
            parsed.data.inputForm !== value.inputWord || reading.status !== "SUPPORTED") return false;
          const { target } = parsed.data;
          if (target.form !== exactPrimarySourceFact.form || target.sourceRecordId !== exactPrimarySourceFact.sourceRecordId ||
            target.entryLocator !== exactPrimarySourceFact.entryLocator || target.partOfSpeech !== exactPrimarySourceFact.partOfSpeech ||
            JSON.stringify(target.senses) !== JSON.stringify(exactPrimarySourceFact.senses.map((sense) =>
              isRecord(sense) ? { senseId: sense.senseId, glosses: sense.glosses } : null,
            ))) return false;
          // Rebuilding binds the explanation to the supplied payload and written spans.
          const expected = buildIndependentFunctionalCompositionV0_1(parsed.data);
          return expected !== null && JSON.stringify(expected) === JSON.stringify(reading.independentFunctionalComposition);
        })();
    return validPrimary && validPronunciation && validRelated &&
      validIndependentComposition &&
      validNativeDomainToAgent &&
      validNativeCognitiveStateToContent &&
      validNativeSeparativeEventToState &&
      validComposition &&
      validSourceLinkedComponentReading &&
      validSourceLinkedComparison &&
      validFiveWindowsComparison &&
      validFunctionalMeaningBridge &&
      validRelatedCandidateEvaluations &&
      validFunctionalFamilyReading &&
      validOccupationalRoleResearchCandidateBatch(reading.occupationalRoleResearchCandidates) &&
      validSenseAlignedLexicalRole(reading.senseAlignedLexicalRole) &&
      validRelationOwnershipBindings() &&
      (reading.interpretation.status === "EXPLORATORY_ZHEJI_READING" || reading.interpretation.status === "UNKNOWN_OR_NULL") &&
      (reading.interpretation.statement === null || typeof reading.interpretation.statement === "string") &&
      isStringArray(reading.interpretation.alternatives) &&
      isStringArray(reading.interpretation.basis) &&
      typeof reading.interpretation.claimBoundary === "string";
  };

  if (
    (sourceFact.layer !== "SOURCE_FACT") ||
    typeof sourceFact.language !== "string" ||
    typeof sourceFact.profile !== "string" ||
    (sourceFact.representation !== "production_spoken" &&
      sourceFact.representation !== "albanian_profile" &&
      sourceFact.representation !== "unknown") ||
    typeof sourceFact.sourceStatus !== "string" ||
    typeof sourceFact.authorityBoundary !== "string" ||
    derived.layer !== "DERIVED_STRUCTURE" ||
    !isStringArray(derived.voicePath) ||
    (derived.voicePathSource !== "production_spoken" &&
      derived.voicePathSource !== "albanian_profile" &&
      derived.voicePathSource !== "unknown") ||
    (derived.voicePathProvenance !== undefined &&
      !validMotivationVoicePathProvenanceV0_1(
        derived.voicePathProvenance,
        value.inputWord,
        derived.voicePath,
        derived.voicePathSource,
      )) ||
    !math7 ||
    !gamma ||
    !zc ||
    !Array.isArray(derived.structuralHypotheses) ||
    (math7.basis !== null && typeof math7.basis !== "string") ||
    (math7.totalMod7 !== null && typeof math7.totalMod7 !== "number") ||
    !isStringArray(math7.principlesPath) ||
    (gamma.status !== "source_pronunciation" && gamma.status !== "profile_derived" && gamma.status !== "NULL") ||
    !isStringArray(gamma.orderedUnits) ||
    (zc.status !== "source_pronunciation" && zc.status !== "NULL") ||
    !Array.isArray(zc.variants) ||
    (exactLexicalSourceStatus !== undefined &&
      (!isRecord(exactLexicalSourceStatus) ||
        (exactLexicalSourceStatus.status !== "MATCHES_FOUND" &&
          exactLexicalSourceStatus.status !== "SOURCE_NOT_FOUND" &&
          exactLexicalSourceStatus.status !== "UNAVAILABLE" &&
          exactLexicalSourceStatus.status !== "NOT_QUERIED") ||
        (exactLexicalSourceStatus.queryForm !== null && typeof exactLexicalSourceStatus.queryForm !== "string") ||
        (exactLexicalSourceStatus.reasonCode !== null && typeof exactLexicalSourceStatus.reasonCode !== "string"))) ||
    (exactLexicalSourceFacts !== undefined &&
      (!Array.isArray(exactLexicalSourceFacts) || !exactLexicalSourceFacts.every(validExactLexicalSourceFact))) ||
    (value.sourceIpaSevenVoiceAnalyses !== undefined &&
      (!Array.isArray(value.sourceIpaSevenVoiceAnalyses) || !value.sourceIpaSevenVoiceAnalyses.every(validSourceIpaSevenVoiceAnalysis)))
      || (value.albanianLexicalReading !== undefined && !validAlbanianLexicalReading(value.albanianLexicalReading, value.exactLexicalSourceFacts))
  ) {
    return missing("malformed", "motivationDiscoveryV0_1 derived structure invalid");
  }

  const candidates: Record<string, unknown>[] = [];
  for (const candidate of value.candidates) {
    if (!isRecord(candidate) || !isRecord(candidate.sourceFact) || !isRecord(candidate.derivedStructure) || !isRecord(candidate.structuralComparison) || !isRecord(candidate.functionalInterpretation)) {
      return missing("malformed", "motivationDiscoveryV0_1 candidate invalid");
    }
    const source = candidate.sourceFact;
    const structure = candidate.derivedStructure;
    const comparison = candidate.structuralComparison;
    const inputConsonantal = isRecord(comparison.inputConsonantalStructure)
      ? comparison.inputConsonantalStructure
      : null;
    const candidateConsonantalValue = comparison.candidateConsonantalStructure;
    const candidateConsonantal = candidateConsonantalValue === null
      ? null
      : isRecord(candidateConsonantalValue)
        ? candidateConsonantalValue
        : null;
    const candidateConsonantalMalformed =
      candidateConsonantalValue !== null && !isRecord(candidateConsonantalValue);
    const interpretation = candidate.functionalInterpretation;
    const sourceDetails = source.sourceDetails;
    const sourceDetailsValid = sourceDetails === undefined || (
      isRecord(sourceDetails) &&
      typeof sourceDetails.synsetId === "string" &&
      (sourceDetails.sourceIdentity === undefined || typeof sourceDetails.sourceIdentity === "string") &&
      isStringArray(sourceDetails.definitions) &&
      isStringArray(sourceDetails.examples) &&
      isStringArray(sourceDetails.relationTypes) &&
      (sourceDetails.license === undefined || typeof sourceDetails.license === "string")
    );
    if (
      typeof candidate.candidateId !== "string" ||
      typeof candidate.candidateLanguage !== "string" ||
      typeof candidate.candidateForm !== "string" ||
      typeof candidate.candidateGloss !== "string" ||
      typeof candidate.candidateEmbryo !== "string" ||
      !isStringArray(candidate.candidateVoicePath) ||
      (source.sourceFamilyId !== undefined &&
        (typeof source.sourceFamilyId !== "string" || source.sourceFamilyId.length === 0)) ||
      !sourceDetailsValid ||
      typeof source.sourceId !== "string" ||
      typeof source.sourceStatus !== "string" ||
      typeof source.attestationTruth !== "string" ||
      !isStringArray(source.evidenceRefs) ||
      (source.sourceProvenance !== undefined &&
        !sourceProvenanceIsValid(source.sourceProvenance, source.sourceId)) ||
      !isStringArray(structure.protoRoots) ||
      !isStringArray(structure.carrierForms) ||
      !isStringArray(structure.operationIds) ||
      typeof structure.minRootId !== "string" ||
      (comparison.matchClassification !== "STRUCTURAL_MOTIVATION_CANDIDATE" &&
        comparison.matchClassification !== "EXACT_LEXICAL_SELF_MATCH") ||
      (comparison.presentationClassification !== "STRUCTURAL_MOTIVATION" &&
        comparison.presentationClassification !== "LEXICAL_ENTRY_CONFIRMATION") ||
      typeof comparison.matchedQuery !== "string" ||
      (comparison.inputRepresentationKind !== "production_spoken" &&
        comparison.inputRepresentationKind !== "albanian_profile" &&
        comparison.inputRepresentationKind !== "orthographic_profile_derived" &&
        comparison.inputRepresentationKind !== "unknown") ||
      (comparison.candidateRepresentationKind !== "production_spoken" &&
        comparison.candidateRepresentationKind !== "albanian_profile" &&
        comparison.candidateRepresentationKind !== "orthographic_profile_derived" &&
        comparison.candidateRepresentationKind !== "unknown") ||
      (comparison.representationCompatibility !== "SAME_REPRESENTATION" &&
        comparison.representationCompatibility !== "CROSS_REPRESENTATION" &&
        comparison.representationCompatibility !== "NOT_COMPARABLE_ACROSS_REPRESENTATIONS" &&
        comparison.representationCompatibility !== "UNKNOWN") ||
      !isStringArray(comparison.inputVoicePath) ||
      !isStringArray(comparison.candidateVoicePath) ||
      (comparison.voiceRelationship !== "EXACT_ORDERED_VOICE_MATCH" &&
        comparison.voiceRelationship !== "PARTIAL_ORDERED_VOICE_MATCH" &&
        comparison.voiceRelationship !== "EMBRYO_VOICE_MATCH" &&
        comparison.voiceRelationship !== "NO_AUTHORIZED_VOICE_RELATION" &&
        comparison.voiceRelationship !== "NOT_COMPARABLE_ACROSS_REPRESENTATIONS" &&
        comparison.voiceRelationship !== "UNKNOWN") ||
      !inputConsonantal ||
      (inputConsonantal.gamma !== null && !isStringArray(inputConsonantal.gamma)) ||
      (inputConsonantal.zeroConsonantalStructuralComposition !== null &&
        !Array.isArray(inputConsonantal.zeroConsonantalStructuralComposition)) ||
      typeof inputConsonantal.minRootId !== "string" ||
      !isStringArray(inputConsonantal.protoRoots) ||
      !isStringArray(inputConsonantal.carrierForms) ||
      !isStringArray(inputConsonantal.operationIds) ||
      candidateConsonantalMalformed ||
      (candidateConsonantal !== null &&
        (candidateConsonantal.gamma !== null && !isStringArray(candidateConsonantal.gamma) ||
          (candidateConsonantal.zeroConsonantalStructuralComposition !== null &&
            !Array.isArray(candidateConsonantal.zeroConsonantalStructuralComposition)))) ||
      (comparison.consonantalCarrierRelationship !== "INPUT_CARRIER_CONTEXT_ONLY" &&
        comparison.consonantalCarrierRelationship !== "UNRESOLVED") ||
      !isStringArray(comparison.expansionOrCompositionChain) ||
      !isStringArray(comparison.authorizedOperationIds) ||
      !isStringArray(comparison.reasonCodes) ||
      !isStringArray(comparison.unresolvedFields) ||
      typeof comparison.matchReason !== "string" ||
      (interpretation.status !== "REVIEWED_HYPOTHESIS" &&
        interpretation.status !== "GENERATED_BOUNDED_HYPOTHESIS" &&
        interpretation.status !== "NOT_APPLICABLE_SELF_MATCH" &&
        interpretation.status !== "UNKNOWN_OR_NULL") ||
      (interpretation.truthClassification !== "hypothesis" &&
        interpretation.truthClassification !== "unknown_or_null") ||
      (interpretation.statement !== null && typeof interpretation.statement !== "string") ||
      (interpretation.evidenceKind !== "reviewed_functional_evidence" &&
        interpretation.evidenceKind !== "lexical_gloss_plus_structural_match" &&
        interpretation.evidenceKind !== "none") ||
      !isStringArray(interpretation.evidenceRefs) ||
      (interpretation.reason !== null && typeof interpretation.reason !== "string") ||
      candidate.candidateStatus !== "experimental" ||
      candidate.historicalRelation !== "not_claimed" ||
      candidate.userDecisionPosture !== "user_decides" ||
      !hasNeutralOrLegacyInterpretationPolicy(candidate)
    ) {
      return missing("malformed", "motivationDiscoveryV0_1 candidate fields invalid");
    }
    const typedCandidate = candidate as unknown as MotivationDiscoveryCandidateV0_1VM;
    const typedSourceFact = typedCandidate.sourceFact;
    const typedComparison = typedCandidate.structuralComparison;
    const sourceProvenance = sourceProvenanceForUi(
      typedSourceFact.sourceId,
      typedSourceFact.sourceProvenance,
    );
    // A caller-supplied representation label is not candidate pronunciation
    // authority. No reviewed candidate-side pronunciation mapping is carried
    // by this discovery contract, so keep the UI projection Null.
    const candidateVoicePath: string[] = [];
    candidates.push({
      ...typedCandidate,
      candidateVoicePath,
      sourceFact: {
        ...typedSourceFact,
        ...(sourceProvenance ? { sourceProvenance } : {}),
      },
      structuralComparison: {
        ...typedComparison,
        // Discovery candidates are lexical source forms. The payload's
        // representation label is not evidence of a reviewed pronunciation.
        candidateRepresentationKind: "orthographic_profile_derived",
        representationCompatibility:
          "NOT_COMPARABLE_ACROSS_REPRESENTATIONS",
        voiceRelationship: "NOT_COMPARABLE_ACROSS_REPRESENTATIONS",
        candidateVoicePath,
      },
    });
  }

  const neutralValue = projectNeutralInterpretationSelectionV0_2({
    ...value,
    schemaVersion: "open-instrument.motivation-engine-discovery.v0_2",
    interpretationDecisionPolicy: INTERPRETATION_DECISION_POLICY_V0_1,
    candidates,
  });
  return present(neutralValue as unknown as MotivationDiscoveryV0_2VM);
}

function parseFunctionalMotivationInterpretationV0_3(
  raw: unknown,
): PresentOrMissing<FunctionalMotivationInterpretationV0_3VM> {
  const value = getField(raw, "functionalMotivationInterpretationV0_3");
  const emitted = isRecord(raw) && Object.prototype.hasOwnProperty.call(
    raw,
    "functionalMotivationInterpretationV0_3",
  );
  if (emitted) {
    if (!isFunctionalMotivationInterpretationV0_3(value)) {
      return missing("malformed", "functionalMotivationInterpretationV0_3 shape invalid");
    }
    return present(projectFunctionalMotivationInterpretationForUiV0_3(value));
  }

  // Read old saved/API payloads through the tested versioned migration.
  const legacy = getField(raw, "functionalMotivationInterpretationV0_2");
  if (legacy == null) {
    return missing("not_emitted", "functionalMotivationInterpretationV0_3");
  }
  if (!isFunctionalMotivationInterpretationV0_2(legacy)) {
    return missing("malformed", "legacy functional interpretation shape invalid");
  }
  const migrated = migrateFunctionalMotivationInterpretationV0_2ToV0_3(legacy);
  if (!migrated) return missing("malformed", "legacy interpretation migration failed");
  return present(projectFunctionalMotivationInterpretationForUiV0_3(migrated));
}

function reviewedSourceProvenanceForUi(
  sourceId: string,
): GenericFunctionalWitnessSourceProvenanceV1 | undefined {
  const row = getReviewedExternalLexiconProductionSourceRowsV0_1().find(
    (candidate) => candidate.sourceId === sourceId,
  );
  const citation = row?.externalCitations[0];
  if (!row || !citation) return undefined;

  return {
    sourceRecordId: row.sourceId,
    sourceTraditionId: "reviewed-external-lexicon-source-row-registry.v0_1",
    sourceTitle: citation.sourceTitle ?? row.sourceKind,
    sourceDateOrVersion: citation.sourceDateOrVersion ?? "",
    sourceUrlOrArchiveRef: citation.sourceUrlOrArchiveRef ?? "",
    entryLocator: citation.entryLocator ?? "",
    sourceHashOrArchiveHash: citation.sourceHashOrArchiveHash ?? null,
    languageVariety: null,
    ...(citation.attestedGrammarNote
      ? { attestedGrammarNote: citation.attestedGrammarNote }
      : {}),
  };
}

function sourceProvenanceForUi(
  sourceId: string,
  supplied?: GenericFunctionalWitnessSourceProvenanceV1,
): GenericFunctionalWitnessSourceProvenanceV1 | undefined {
  const reviewed = reviewedSourceProvenanceForUi(sourceId);
  return reviewed ? { ...supplied, ...reviewed } : supplied;
}

function reviewedFunctionalEvidenceAdmittedForUiV0_2(
  candidate:
    | FunctionalMotivationInterpretationV0_2["candidates"][number]
    | FunctionalMotivationInterpretationV0_3["candidates"][number]
    | undefined,
  evidence: ReviewedFunctionalEvidenceReferenceV0_2,
): boolean {
  if (
    !candidate ||
    evidence.authorityStatus !== "REVIEWED_ACCEPTED" ||
    !evidence.evidenceRefs.length
  ) {
    return false;
  }

  const sourceFact = candidate.sourceFact;
  const reviewedSourceRow =
    getReviewedExternalLexiconProductionSourceRowsV0_1().find(
      (row) => row.sourceId === evidence.sourceId &&
        row.candidateId === evidence.candidateId,
    );
  if (!reviewedSourceRow) return false;

  const acceptedCitationIds = new Set(
    reviewedSourceRow.externalCitations
      .filter((citation) => citation.citationStatus === "reviewed_accepted")
      .map((citation) => citation.citationId),
  );
  const normalize = (value: string) =>
    value.normalize("NFC").trim().toLocaleLowerCase("en-US");

  return Boolean(
    candidate.candidateId === reviewedSourceRow.candidateId &&
    candidate.candidateEmbryo.trim().toUpperCase() ===
      reviewedSourceRow.embryo.trim().toUpperCase() &&
    normalize(candidate.candidateLanguage) ===
      normalize(reviewedSourceRow.candidateLanguage) &&
    normalize(candidate.candidateForm) ===
      normalize(reviewedSourceRow.isolatedStandaloneForm ?? "") &&
    normalize(candidate.candidateGloss) ===
      normalize(reviewedSourceRow.plainStandaloneGloss ?? "") &&
    sourceFact.scope === "candidate" &&
    sourceFact.candidateId === reviewedSourceRow.candidateId &&
    sourceFact.sourceId === reviewedSourceRow.sourceId &&
    sourceFact.sourceStatus === reviewedSourceRow.sourceStatus &&
    evidence.sourceStatus === reviewedSourceRow.sourceStatus &&
    normalize(sourceFact.language) ===
      normalize(reviewedSourceRow.candidateLanguage) &&
    normalize(sourceFact.form) ===
      normalize(reviewedSourceRow.isolatedStandaloneForm ?? "") &&
    normalize(sourceFact.gloss ?? "") ===
      normalize(reviewedSourceRow.plainStandaloneGloss ?? "") &&
    evidence.evidenceRefs.every((citationId) =>
      acceptedCitationIds.has(citationId) &&
      sourceFact.citationRefs.includes(citationId),
    ),
  );
}

function reviewedFunctionalEvidenceForUiV0_2(
  candidate:
    | FunctionalMotivationInterpretationV0_2["candidates"][number]
    | FunctionalMotivationInterpretationV0_3["candidates"][number]
    | undefined,
  evidence: ReviewedFunctionalEvidenceReferenceV0_2,
): ReviewedFunctionalEvidenceReferenceV0_2 {
  if (
    evidence.authorityStatus !== "REVIEWED_ACCEPTED" ||
    reviewedFunctionalEvidenceAdmittedForUiV0_2(candidate, evidence)
  ) {
    return evidence;
  }

  return {
    ...evidence,
    evidenceRefs: [],
    authorityStatus: "UNKNOWN_OR_NULL",
    reason: "REVIEWED_FUNCTIONAL_EVIDENCE_SOURCE_ROW_NOT_VERIFIED",
  };
}

function projectFunctionalMotivationInterpretationForUiV0_2(
  value: FunctionalMotivationInterpretationV0_2,
): FunctionalMotivationInterpretationV0_2VM {
  return projectFunctionalMotivationInterpretationForUiShared(value);
}

function projectFunctionalMotivationInterpretationForUiV0_3(
  value: FunctionalMotivationInterpretationV0_3,
): FunctionalMotivationInterpretationV0_3VM {
  return projectFunctionalMotivationInterpretationForUiShared(value);
}

function projectFunctionalMotivationInterpretationForUiShared<
  T extends FunctionalMotivationInterpretationV0_2 | FunctionalMotivationInterpretationV0_3,
>(value: T): T {
  const candidateForEvidence = (
    evidence: ReviewedFunctionalEvidenceReferenceV0_2,
  ) => {
    const matches = value.candidates.filter(
      (candidate) => candidate.candidateId === evidence.candidateId,
    );
    return matches.length === 1 ? matches[0] : undefined;
  };

  return {
    ...value,
    candidates: value.candidates.map((candidate) => {
      const sourceProvenance = sourceProvenanceForUi(
        candidate.sourceFact.sourceId,
        candidate.sourceFact.sourceProvenance,
      );
      // This lexical-source contract carries no independently reviewed
      // candidate pronunciation mapping. Preserve input-side Voice evidence,
      // but derive candidate representation and authority fail-closed.
      const correspondence = {
        ...candidate.correspondence,
        candidateRepresentationKind: "orthographic_profile_derived" as const,
        representationCompatibility:
          "NOT_COMPARABLE_ACROSS_REPRESENTATIONS" as const,
        voiceRelationship:
          "NOT_COMPARABLE_ACROSS_REPRESENTATIONS" as const,
        candidateVoicePath: [],
        candidateVoicePathStatus: "NULL_UNAUTHORIZED" as const,
      };

      return {
        ...candidate,
        reviewedFunctionalEvidence: reviewedFunctionalEvidenceForUiV0_2(
          candidate,
          candidate.reviewedFunctionalEvidence,
        ),
        sourceFact: {
          ...candidate.sourceFact,
          ...(sourceProvenance ? { sourceProvenance } : {}),
        },
        correspondence,
      };
    }),
    reviewedFunctionalEvidence: value.reviewedFunctionalEvidence.map(
      (evidence) => reviewedFunctionalEvidenceForUiV0_2(
        candidateForEvidence(evidence),
        evidence,
      ),
    ),
  } as T;
}

function projectGenericFunctionalWitnessRuntimeForUiV1(
  value: GenericFunctionalWitnessRuntimeProjectionV1,
): GenericFunctionalWitnessRuntimeProjectionV1 {
  const matches = value.discovery.matches.map((witness) => {
    const sourceProvenance = sourceProvenanceForUi(
      witness.sourceId,
      witness.sourceProvenance,
    );
    return {
      ...witness,
      candidateVoicePathPolicy: "NULL_UNAUTHORIZED" as const,
      ...(sourceProvenance ? { sourceProvenance } : {}),
    };
  });

  return {
    ...value,
    discovery: {
      ...value.discovery,
      matches,
    },
    correspondences: value.correspondences.map((correspondence, index) => {
      const sourceWitness = matches[index];
      return sourceWitness
        ? { ...correspondence, sourceWitness }
        : correspondence;
    }),
  };
}

function pickVoicePaths(payload: unknown): { detected: string | null; surface: string | null; functional: string | null } {
  // detected (primary)
  const primaryPathValue = getField(payload, "primaryPath");
  const primaryPath = isRecord(primaryPathValue) ? primaryPathValue : null;
  const detectedArr = primaryPath ? normalizeVowelPathArray(primaryPath["voicePath"]) : null;

  // surface/functional (optional)
  const detected = detectedArr ? detectedArr.join("-") : null;

  const evidenceValue = getField(payload, "evidence");
  const evidence = isRecord(evidenceValue) ? evidenceValue : null;

  const deepRootValue = getField(payload, "deepRoot");
  const deepRoot = isRecord(deepRootValue) ? deepRootValue : null;

  const functionalRoots =
    deepRoot && Array.isArray(deepRoot["functionalRoots"])
      ? deepRoot["functionalRoots"]
      : null;

  const functionalRoot0 =
    functionalRoots && functionalRoots.length > 0 && isRecord(functionalRoots[0])
      ? functionalRoots[0]
      : null;

  const candidatesValue = getField(payload, "candidates");
  const candidates = Array.isArray(candidatesValue) ? candidatesValue : null;

  const candidate0 =
    candidates && candidates.length > 0 && isRecord(candidates[0])
      ? candidates[0]
      : null;

  const surface =
    (() => {
      const sv = evidence?.["surfaceVowels"];
      if (Array.isArray(sv)) {
        const joined = normalizeVowelPathString(sv.map((x) => String(x)).join("-"))?.join("-");
        return joined ?? normalizeVowelPathArray(sv)?.join("-") ?? null;
      }
      return null;
    })();

  const functional =
    (normalizeVowelPathString(functionalRoot0?.["vowelPath"])?.join("-") ?? null) ??
    (normalizeVowelPathArray(functionalRoot0?.["vowelPath"])?.join("-") ?? null) ??
    (normalizeVowelPathString(functionalRoot0?.["vowel_path"])?.join("-") ?? null) ??
    (normalizeVowelPathArray(functionalRoot0?.["vowel_path"])?.join("-") ?? null) ??
    (normalizeVowelPathString(candidate0?.["vowelPath"])?.join("-") ?? null) ??
    (normalizeVowelPathArray(candidate0?.["vowelPath"])?.join("-") ?? null) ??
    (normalizeVowelPathString(candidate0?.["vowel_path"])?.join("-") ?? null) ??
    (normalizeVowelPathArray(candidate0?.["vowel_path"])?.join("-") ?? null) ??
    null;

  return { detected, surface, functional };
}

function stableCandidateId(index: number, lang: string | null, form: string | null): string {
  return `cand_${index}_${(lang ?? "xx").toLowerCase()}_${(form ?? "form").toLowerCase()}`.replace(/[^a-z0-9_]/g, "_");
}

function parseAnalysisStatusV0_1(
  payload: unknown,
): PresentOrMissing<AnalysisStatusV0_1VM> {
  if (!isRecord(payload)) {
    return missing("malformed", "analysisStatusV0_1 payload");
  }

  const value = payload["analysisStatusV0_1"];

  if (value == null) {
    return missing("not_emitted", "analysisStatusV0_1");
  }

  if (!isRecord(value)) {
    return missing("malformed", "analysisStatusV0_1 expected object");
  }

  const schemaVersion = value["schemaVersion"];
  const statusValue = value["status"];
  const summary = value["summary"];
  const reviewedOperators = value["reviewedOperators"];
  const candidateOnlyOperators = value["candidateOnlyOperators"];
  const researchHypothesisEmbryos =
    value["researchHypothesisEmbryos"];
  const structuralTokens = value["structuralTokens"];
  const claimBoundary = value["claimBoundary"];
  const userDecisionPosture = value["userDecisionPosture"];

  const allowedStatuses = new Set<AnalysisStatusV0_1VM["status"]>([
    "reviewed_functional_evidence",
    "research_functional_hypothesis",
    "candidate_only",
    "structural_unreviewed",
    "null_no_supported_candidate",
  ]);

  if (
    schemaVersion !== "open-instrument.analysis-status.v0_1" ||
    typeof statusValue !== "string" ||
    !allowedStatuses.has(statusValue as AnalysisStatusV0_1VM["status"]) ||
    typeof summary !== "string" ||
    !Array.isArray(reviewedOperators) ||
    !reviewedOperators.every((item) => typeof item === "string") ||
    !Array.isArray(candidateOnlyOperators) ||
    !candidateOnlyOperators.every((item) => typeof item === "string") ||
    !(
      (
        Array.isArray(
          researchHypothesisEmbryos,
        ) &&
        researchHypothesisEmbryos.every(
          (item) =>
            typeof item === "string",
        )
      ) ||
      (
        researchHypothesisEmbryos == null &&
        statusValue !==
          "research_functional_hypothesis"
      )
    ) ||
    !Array.isArray(structuralTokens) ||
    !structuralTokens.every((item) => typeof item === "string") ||
    !isRecord(claimBoundary) ||
    userDecisionPosture !== "user_decides"
  ) {
    return missing("malformed", "analysisStatusV0_1 contract");
  }

  if (
    claimBoundary["historicalOriginClaim"] !== "not_claimed" ||
    claimBoundary["historicalTransmissionClaim"] !== "not_claimed" ||
    claimBoundary["winnerClaim"] !== "not_claimed" ||
    claimBoundary["languageSuperiorityClaim"] !== "not_claimed" ||
    claimBoundary["linguisticOwnershipClaim"] !== "not_claimed" ||
    claimBoundary["candidateTruthClaim"] !== "not_claimed" ||
    claimBoundary["structuralOutputIsCandidateTruth"] !== false ||
    claimBoundary["nullIsValid"] !== true
  ) {
    return missing("malformed", "analysisStatusV0_1 claimBoundary");
  }

  return present({
    schemaVersion: "open-instrument.analysis-status.v0_1",
    status: statusValue as AnalysisStatusV0_1VM["status"],
    summary,
    reviewedOperators: reviewedOperators.map((item) => String(item)),
    candidateOnlyOperators: candidateOnlyOperators.map((item) => String(item)),
    researchHypothesisEmbryos:
      Array.isArray(
        researchHypothesisEmbryos,
      )
        ? researchHypothesisEmbryos.map(
            (item) => String(item),
          )
        : [],
    structuralTokens: structuralTokens.map((item) => String(item)),
    claimBoundary: {
      historicalOriginClaim: "not_claimed",
      historicalTransmissionClaim: "not_claimed",
      winnerClaim: "not_claimed",
      languageSuperiorityClaim: "not_claimed",
      linguisticOwnershipClaim: "not_claimed",
      candidateTruthClaim: "not_claimed",
      structuralOutputIsCandidateTruth: false,
      nullIsValid: true,
    },
    userDecisionPosture: "user_decides",
  });
}

function parseAnalysisStatusV0_2(
  payload: unknown,
): PresentOrMissing<AnalysisStatusV0_2> {
  if (!isRecord(payload)) return missing("malformed", "analysis status payload");
  if (Object.prototype.hasOwnProperty.call(payload, "analysisStatusV0_2")) {
    const value = payload["analysisStatusV0_2"];
    return isAnalysisStatusV0_2(value)
      ? present(value)
      : missing("malformed", "analysisStatusV0_2 contract");
  }

  const legacy = parseAnalysisStatusV0_1(payload);
  if (legacy.kind === "missing") {
    return legacy.missing === "not_emitted"
      ? missing("not_emitted", "analysisStatusV0_2")
      : legacy;
  }
  const migrated = migrateAnalysisStatusV0_1ToV0_2(legacy.value);
  return migrated
    ? present(migrated)
    : missing("malformed", "legacy analysis status migration failed");
}
// ----------------------- adapter -----------------------

/** Convert partial stored/source records only at the UI input boundary. */
function normalizeAnalyzeInputForView(raw: unknown): unknown {
  if (
    isRecord(raw) &&
    raw.responseContractVersion === "open-instrument.analyze-word-result.v2"
  ) return raw;

  try {
    return migrateLegacyAnalyzeWordResultInputV2(raw);
  } catch {
    const source = migrateLegacyInterpretationTextAtInputV0_1(raw);
    const projected = projectNeutralInterpretationNodeV2(source);
    if (!isRecord(source) || !isRecord(projected)) return projected;

    const output: Record<string, unknown> = {
      ...projected,
      responseContractVersion: "open-instrument.analyze-word-result.v2",
      interpretationDecisionPolicyV0_1: INTERPRETATION_DECISION_POLICY_V0_1,
    };
    const legacyStatus = migrateAnalysisStatusV0_1ToV0_2(source.analysisStatusV0_1);
    if (!isAnalysisStatusV0_2(output.analysisStatusV0_2) && legacyStatus) {
      output.analysisStatusV0_2 = legacyStatus;
    }
    const legacyFunctionalInterpretation = migrateFunctionalMotivationInterpretationV0_2ToV0_3(
      source.functionalMotivationInterpretationV0_2,
    );
    if (!isFunctionalMotivationInterpretationV0_3(output.functionalMotivationInterpretationV0_3) &&
      legacyFunctionalInterpretation) {
      output.functionalMotivationInterpretationV0_3 = legacyFunctionalInterpretation;
    }
    const legacyDiscovery = isRecord(source.motivationDiscoveryV0_1)
      ? toMotivationEngineDiscoveryV0_2(source.motivationDiscoveryV0_1)
      : null;
    if (!isMotivationEngineDiscoveryV0_2(output.motivationDiscoveryV0_2) && legacyDiscovery) {
      output.motivationDiscoveryV0_2 = legacyDiscovery;
    }
    const depth = toWordSpecificFunctionalDepthV0_2(source.wordSpecificFunctionalDepth);
    if (depth) output.wordSpecificFunctionalDepth = depth;
    const doctrine = toDoctrineReadingV2(source.doctrineReading);
    if (doctrine) output.doctrineReading = doctrine;

    delete output.analysisStatusV0_1;
    delete output.functionalMotivationInterpretationV0_2;
    delete output.motivationDiscoveryV0_1;
    return output;
  }
}

function isolateOptionalFunctionalDiscoveries(raw: unknown): unknown {
  if (!isRecord(raw)) return raw;
  let safeRaw = raw;
  for (const field of ["motivationDiscoveryV0_2", "motivationDiscoveryV0_1"] as const) {
    const discovery = raw[field];
    if (!isRecord(discovery) || !isRecord(discovery.albanianLexicalReading)) continue;
    const {
      wholeWordContext: suppliedWholeWord,
      generalizedFunctionalDiscovery: generalizedOptional,
      recursiveFunctionalEmbryoDiscovery: suppliedRecursive,
      ...reading
    } = discovery.albanianLexicalReading;
    const recursiveOptional = isRecord(suppliedRecursive) ? { ...suppliedRecursive } : suppliedRecursive;
    if (generalizedOptional === undefined && recursiveOptional === undefined && suppliedWholeWord === undefined) continue;
    const wholeWordContext = suppliedWholeWord !== undefined && typeof discovery.inputWord === "string" &&
      (discovery.inputLanguage === "sq" || discovery.inputProfile === "albanian")
      ? replayAlbanianWholeWordContextV0_1(discovery.inputWord, suppliedWholeWord,
          Array.isArray(discovery.exactLexicalSourceFacts) ? discovery.exactLexicalSourceFacts : [],
          nativeSeparativeEventToStateReadingSchemaV0_1.safeParse(reading.nativeSeparativeEventToState).data)
      : undefined;
    let safeGeneralized: unknown;
    let safeRecursive: unknown;
    let recoveredOrdinary = false;
    if (isRecord(generalizedOptional) &&
      (discovery.inputLanguage === "sq" || discovery.inputProfile === "albanian")) {
      const parsed = generalizedDiscoveryInputSchemaV0_1.safeParse(generalizedOptional.input);
      const exactFacts = discovery.exactLexicalSourceFacts;
      if (parsed.success && parsed.data.word === discovery.inputWord && parsed.data.targets.every((target) =>
        target.family !== "Kaikki" || (Array.isArray(exactFacts) && exactFacts.some((fact) => {
          if (!isRecord(fact) || fact.sourceRecordId !== target.recordId || fact.entryLocator !== target.locator ||
            fact.form !== target.form || fact.partOfSpeech !== target.partOfSpeech || !Array.isArray(fact.senses)) return false;
          const sense: unknown = fact.senses[target.senseOrdinal];
          return isRecord(sense) && sense.senseId === target.senseId && Array.isArray(sense.glosses) &&
            sense.glosses[target.glossOrdinal] === target.gloss;
        })),
      )) {
        try {
          const result = buildGeneralizedFunctionalDiscoveryV0_1(parsed.data);
          // Replay binds the explanation to the supplied evidence and spans; it does not authenticate the source bytes.
          if (result && JSON.stringify(result) === JSON.stringify(generalizedOptional.result)) {
            safeGeneralized = { input: parsed.data, result };
          }
        } catch {
          // The optional projection has no authority over existing readings.
        }
      }
    }
    const optionalVoice = isRecord(recursiveOptional) && isRecord(recursiveOptional.result)
      ? recursiveOptional.result.voiceInvestigations : undefined;
    const optionalVoiceEvidence = isRecord(recursiveOptional) ? recursiveOptional.voiceEvidence : undefined;
    const optionalVoiceTruncation = isRecord(recursiveOptional) && isRecord(recursiveOptional.result)
      ? recursiveOptional.result.voiceInvestigationsTruncated : undefined;
    const optionalIntegrated = isRecord(recursiveOptional) && isRecord(recursiveOptional.result)
      ? recursiveOptional.result.integratedFunctionalReasoning : undefined;
    if (isRecord(recursiveOptional) && isRecord(recursiveOptional.result)) {
      const { voiceInvestigations: ignoredVoice, voiceInvestigationsTruncated: ignoredTruncation,
        integratedFunctionalReasoning: ignoredIntegrated, ...coreResult } = recursiveOptional.result;
      void ignoredVoice;
      void ignoredTruncation;
      void ignoredIntegrated;
      recursiveOptional.result = coreResult;
    }
    if (isRecord(recursiveOptional) && isRecord(recursiveOptional.input) && isRecord(recursiveOptional.result) &&
      (discovery.inputLanguage === "sq" || discovery.inputProfile === "albanian")) {
      const { familyComparisons, agentFrames, ...localInput } = recursiveOptional.input;
      const { contributionInvestigations, status, reasonCodes, ...suppliedLocal } = recursiveOptional.result;
      const parsed = recursiveFunctionalEmbryoDiscoveryLocalInputSchemaV0_1.safeParse(localInput);
      const exactFacts = discovery.exactLexicalSourceFacts;
      const sourceRowsBound = parsed.success && parsed.data.sourceSenses.every((source) => {
        if (source.family !== "Kaikki") return true;
        // Component rows follow the existing generalized-discovery boundary: canonical record identity is replayed,
        // while the exact queried target row is additionally bound to the payload's retained source fact.
        if (source.form.normalize("NFC").trim().toLocaleLowerCase("sq-AL") !==
          parsed.data.word.normalize("NFC").trim().toLocaleLowerCase("sq-AL")) return true;
        if (!Array.isArray(exactFacts)) return false;
        const matchingFacts = exactFacts.filter((fact) => isRecord(fact) &&
          fact.sourceRecordId === source.recordId && fact.entryLocator === source.locator &&
          fact.form === source.form && fact.partOfSpeech === source.partOfSpeech &&
          Array.isArray(fact.senses));
        if (matchingFacts.length !== 1) return false;
        const fact = matchingFacts[0];
        if (!isRecord(fact)) return false;
        const factSenses = fact.senses;
        if (!Array.isArray(factSenses)) return false;
        const sense = factSenses[source.senseOrdinal];
        if (!isRecord(sense) || sense.senseId !== source.senseId || !Array.isArray(sense.glosses) ||
          sense.glosses[source.glossOrdinal] !== source.gloss) return false;
        const synonyms = Array.isArray(sense.synonyms)
          ? sense.synonyms.filter((synonym): synonym is string =>
              typeof synonym === "string" && synonym.length > 0 && synonym.length <= 240)
          : [];
        const relatedForms = (Array.isArray(fact.relatedForms) ? fact.relatedForms : []).flatMap((related) => {
          const parsedRelation = recursiveRelatedFormSchemaV0_1.safeParse(related);
          return parsedRelation.success && relatedAssertionIsWellFormed(source, parsedRelation.data)
            ? [parsedRelation.data] : [];
        });
        return JSON.stringify(source.synonyms) === JSON.stringify(synonyms) &&
          JSON.stringify(source.relatedForms) === JSON.stringify(relatedForms.slice(0, MAX_RECURSIVE_RELATED_FORMS_V0_1));
      });
      const citation = parsed.success ? parsed.data.comparativeToolEvidence?.citation : undefined;
      const comparisonCitationBound = !citation || (parsed.success && Array.isArray(exactFacts) &&
        JSON.stringify(citation) === JSON.stringify(planComparativeToolCitationV0_1(parsed.data.word, parsed.data.spans, exactFacts)));
      if (parsed.success && parsed.data.word === discovery.inputWord && sourceRowsBound && comparisonCitationBound) {
        try {
          const { shortFormEvidence, ...ordinaryInput } = parsed.data;
          const nomination = Array.isArray(exactFacts)
            ? nominateSourceLinkedShortFormV0_1(parsed.data.word, exactFacts) : undefined;
          const shortFormBound = shortFormEvidence && nomination &&
            JSON.stringify(shortFormEvidence.nomination) === JSON.stringify(nomination);
          let replayInput = shortFormBound ? parsed.data : ordinaryInput;
          let localResult = buildRecursiveFunctionalEmbryoDiscoveryV0_1(replayInput);
          const matchesReplay = (expected: unknown, supplied: unknown) =>
            JSON.stringify(expected) === JSON.stringify(supplied) ||
            JSON.stringify(projectNeutralInterpretationNodeV2(expected)) === JSON.stringify(supplied);
          const optionalSupplied = familyComparisons !== undefined || agentFrames !== undefined || contributionInvestigations !== undefined;
          const matchesLocal = (result: NonNullable<typeof localResult>) => {
            const { status: localStatus, reasonCodes: localReasons, ...expectedLocal } = result;
            const summaryMatches = (status === localStatus && matchesReplay(localReasons, reasonCodes)) ||
              (optionalSupplied && status === "SUPPORTED" && Array.isArray(reasonCodes) && reasonCodes.length === 0);
            return summaryMatches && matchesReplay(expectedLocal, suppliedLocal);
          };
          // An omitted bundle still leaves a nominated plan in the supplied
          // metrics. Discard its derivation and require the remaining core
          // identity to agree with the independently rebuilt ordinary result.
          if (localResult && !matchesLocal(localResult) && nomination &&
            planRecursiveFunctionalEmbryoDiscoveryV0_1(parsed.data.word)?.edges.length === 0 &&
            Array.isArray(suppliedLocal.alternatives) && isRecord(suppliedLocal.metrics)) {
            const nominatedPlan = planRecursiveFunctionalEmbryoDiscoveryV0_1(parsed.data.word, nomination);
            const ordinaryResult = shortFormBound
              ? buildRecursiveFunctionalEmbryoDiscoveryV0_1(ordinaryInput) : localResult;
            if (ordinaryResult && nominatedPlan &&
              suppliedLocal.metrics.candidateEdges === nominatedPlan.edges.length &&
              suppliedLocal.metrics.structuralSpans === nominatedPlan.spans.length &&
              suppliedLocal.metrics.searchDepth === ordinaryResult.metrics.searchDepth) {
              const { status: ordinaryStatus, reasonCodes: ordinaryReasons, ...expectedOrdinary } = ordinaryResult;
              void ordinaryStatus;
              void ordinaryReasons;
              if (matchesReplay({ ...expectedOrdinary, alternatives: suppliedLocal.alternatives,
                metrics: suppliedLocal.metrics }, suppliedLocal)) {
                recoveredOrdinary = true;
                replayInput = ordinaryInput;
                localResult = ordinaryResult;
              }
            }
          }
          if (localResult && (recoveredOrdinary || matchesLocal(localResult))) {
            safeRecursive = { input: replayInput, result: projectNeutralInterpretationNodeV2(localResult) };
            // The optional comparison bundle has an independent replay boundary.
            const comparisons = recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1.safeParse({
              ...replayInput, familyComparisons, agentFrames,
            });
            const comparisonSourcesBound = comparisons.success && comparisons.data.familyComparisons?.every(({ pairs }) =>
              pairs.every(({ base, expanded }) => [...base, ...expanded].every(({ family }) => family === "Kaikki")));
            if (comparisons.success && comparisonSourcesBound && contributionInvestigations !== undefined) {
              const expanded = buildRecursiveFunctionalEmbryoDiscoveryV0_1(comparisons.data);
              // Replay checks consistency with source identities carried in the payload. Source bytes are verified server-side.
              if (expanded?.contributionInvestigations?.length &&
                (recoveredOrdinary ? matchesReplay(expanded.contributionInvestigations, contributionInvestigations)
                  : matchesReplay(expanded, recursiveOptional.result))) {
                safeRecursive = { input: comparisons.data, result: projectNeutralInterpretationNodeV2(expanded) };
              }
            }
          }
        } catch {
          // Malformed recursive reasoning is isolated from the rest of the lexical reading.
        }
      }
    }
    if (isRecord(safeRecursive) && isRecord(safeRecursive.result) && optionalVoice !== undefined) {
      const evidence = recursiveVoiceEvidenceSchemaV0_1.safeParse(optionalVoiceEvidence);
      const analyses = discovery.sourceIpaSevenVoiceAnalyses;
      const componentReading = discovery.albanianLexicalReading.sourceLinkedComponentReading;
      const componentAnalyses = isRecord(componentReading) && Array.isArray(componentReading.components)
        ? componentReading.components.flatMap((component) => isRecord(component) && Array.isArray(component.pronunciationVariants)
          ? component.pronunciationVariants.flatMap((variant) => isRecord(variant)
            ? [{ ...variant, sourceRecordId: component.sourceRecordId }] : []) : []) : [];
      const availableAnalyses = [...(Array.isArray(analyses) ? analyses : []), ...componentAnalyses];
      const bound = evidence.success && evidence.data.every((row) => availableAnalyses.some((a) =>
        isRecord(a) && a.sourceRecordId === row.sourceRecordId && a.soundIndex === row.soundIndex &&
        a.rawIpa === row.rawIpa && a.status === row.status && JSON.stringify(a.voicePath) === JSON.stringify(row.voicePath) &&
        JSON.stringify(a.reasonCodes) === JSON.stringify(row.reasonCodes)));
      if (bound && evidence.success) {
        const parsed = recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1.safeParse(safeRecursive.input);
        const core = parsed.success ? buildRecursiveFunctionalEmbryoDiscoveryV0_1(parsed.data) : null;
        if (core && parsed.success) {
          const expected = investigateRecursiveVoicesV0_1(parsed.data, core, evidence.data);
          const suppliedTruncation = optionalVoiceTruncation;
          const truncationMatches = suppliedTruncation === undefined
            ? !expected.truncated
            : typeof suppliedTruncation === "boolean" && suppliedTruncation === expected.truncated;
          // During recovery only the Voice projection rebuilt from the
          // ordinary core and bound evidence can survive.
          if ((recoveredOrdinary && Array.isArray(optionalVoice)) ||
            (JSON.stringify(expected.investigations) === JSON.stringify(optionalVoice) && truncationMatches)) safeRecursive = {
            ...safeRecursive, voiceEvidence: evidence.data,
            result: { ...safeRecursive.result, voiceInvestigations: expected.investigations,
              voiceInvestigationsTruncated: expected.truncated },
          };
        }
      }
    }
    if (isRecord(safeRecursive) && isRecord(safeRecursive.result) && optionalIntegrated !== undefined) {
      const parsed = recursiveFunctionalEmbryoDiscoveryInputSchemaV0_1.safeParse(safeRecursive.input);
      if (parsed.success && parsed.data.word === discovery.inputWord) {
        try {
          const recursiveResult = safeRecursive.result as unknown as Parameters<typeof buildIntegratedFunctionalReasoningV0_1>[1];
          const frames = predicateFramesSchemaV0_1.safeParse(isRecord(recursiveOptional) ? recursiveOptional.predicateFrames : undefined);
          const expected = buildIntegratedFunctionalReasoningV0_1(parsed.data, recursiveResult, {
            wholeWordContext,
            predicateFrames: frames.success ? frames.data : undefined,
            partialComponentRecords: isRecord(recursiveOptional) ? recursiveOptional.partialComponentRecords : undefined,
            linkedActivityEvidence: isRecord(recursiveOptional) ? recursiveOptional.linkedActivityEvidence : undefined,
            relationalPointerEvidence: isRecord(recursiveOptional) ? recursiveOptional.relationalPointerEvidence : undefined,
            generalized: safeGeneralized,
            independentComposition: reading.independentFunctionalComposition,
            independentCompositionInput: reading.independentFunctionalCompositionInput,
            nativeDomainToAgent: reading.nativeDomainToAgent,
            nativeDomainToAgentSourceDerivedInput: reading.nativeDomainToAgentSourceDerivedInput,
            nativeDomainToAgentComponentReading: reading.sourceLinkedComponentReading,
            nativeCognitiveStateToContent: reading.nativeCognitiveStateToContent,
            nativeCognitiveStateToContentSourceInput: reading.nativeCognitiveStateToContentSourceInput,
            nativeSeparativeEventToState: reading.nativeSeparativeEventToState,
            nativeSeparativeEventToStateInput: reading.nativeSeparativeEventToStateInput,
          });
          if (isRecord(optionalIntegrated)) {
            const { partialInvestigations: suppliedPartials, ...suppliedLegacy } = optionalIntegrated;
            const { partialInvestigations: expectedPartials, ...expectedLegacy } = expected;
            const legacyHasSupport = expectedLegacy.connections.length > 0 || expectedLegacy.smallerUnitInvestigations.length > 0;
            const expectedLegacyStatus = legacyHasSupport ? "SUPPORTED" : "NULL";
            const expectedLegacyWithoutPartials = { ...expectedLegacy, status: expectedLegacyStatus };
            const matches = (model: unknown, incoming: unknown) =>
              JSON.stringify(model) === JSON.stringify(incoming) ||
              JSON.stringify(projectNeutralInterpretationNodeV2(model)) === JSON.stringify(incoming);
            // These rows depend on the replayed target annotation. Keep the
            // existing legacy comparison intact even if that evidence is absent.
            const annotatedUnit = (row: unknown) => isRecord(row) &&
              (row.role === "annotated predicate" || row.role === "possible object" ||
                (typeof row.evidenceReference === "string" && row.evidenceReference.includes("#etymology_templates[")));
            // Isolation can recognize a damaged operation from the paired
            // component evidence. Acceptance still requires exact replay.
            const annotatedConnection = (row: unknown) => {
              if (!isRecord(row) || !Array.isArray(row.components)) return false;
              if (row.operation === "PREDICATE_ARGUMENT_COMPOSITION") {
                return row.functionalBridgeStatus === "UNRESOLVED" || row.components.some(annotatedUnit);
              }
              const [predicate, argument] = row.components;
              if (row.components.length !== 2 || !isRecord(predicate) || !isRecord(argument) ||
                !isRecord(row.target) || typeof row.target.locator !== "string") return false;
              const citation = predicate.evidenceReference;
              return predicate.role === "annotated predicate" && argument.role === "possible object" &&
                typeof citation === "string" && citation === argument.evidenceReference &&
                citation.startsWith(row.target.locator + "#etymology_templates[") && /\[\d+\]$/u.test(citation);
            };
            const { connections: suppliedConnections, smallerUnitInvestigations: suppliedUnits } = suppliedLegacy;
            const optionalRows = Array.isArray(suppliedConnections) && Array.isArray(suppliedUnits) &&
              suppliedConnections.length <= 24 && suppliedUnits.length <= 48 &&
              (suppliedConnections.some(annotatedConnection) || suppliedUnits.some(annotatedUnit));
            const legacyConnections = expectedLegacy.connections.filter((row) => !annotatedConnection(row));
            const legacyUnits = expectedLegacy.smallerUnitInvestigations.filter((row) => !annotatedUnit(row));
            const legacy = {
              ...expectedLegacy, connections: legacyConnections, smallerUnitInvestigations: legacyUnits,
              reasonCodes: legacyConnections.length ? [] : ["NO_EXACT_OPERATION_TO_RECURSIVE_SENSE_CONNECTION"],
              status: legacyConnections.length || legacyUnits.length ? "SUPPORTED" : "NULL",
            };
            const withoutAnnotated = optionalRows ? {
              ...suppliedLegacy, status: legacy.status, reasonCodes: legacy.reasonCodes,
              connections: suppliedConnections.filter((row: unknown) => !annotatedConnection(row)),
              smallerUnitInvestigations: suppliedUnits.filter((row: unknown) => !annotatedUnit(row)),
            } : suppliedLegacy;
            const validOptional = optionalRows &&
              matches({ ...expectedLegacy, status: "SUPPORTED" }, suppliedLegacy);
            const localFallback = !validOptional && matches(legacy, withoutAnnotated);
            // Accept both legacy payload status (which could not count partials)
            // and the corrected status emitted with the optional partial rows.
            const statusFromSuppliedPartials = Array.isArray(suppliedPartials) && suppliedPartials.length > 0 &&
              matches({ ...expectedLegacyWithoutPartials, status: "SUPPORTED" }, suppliedLegacy);
            const recoverIntegrated = recoveredOrdinary &&
              Array.isArray(suppliedLegacy.connections) && Array.isArray(suppliedLegacy.smallerUnitInvestigations) &&
              suppliedLegacy.connections.length <= 24 && suppliedLegacy.smallerUnitInvestigations.length <= 48 &&
              matches({
                ...expectedLegacy,
                status: suppliedLegacy.status, reasonCodes: suppliedLegacy.reasonCodes,
                connections: suppliedLegacy.connections, smallerUnitInvestigations: suppliedLegacy.smallerUnitInvestigations,
              }, suppliedLegacy);
            if (localFallback || recoverIntegrated || matches(expectedLegacyWithoutPartials, suppliedLegacy) ||
              matches(expectedLegacy, suppliedLegacy) || statusFromSuppliedPartials) {
              // Keep only supplied rows that can be rederived from the evidence
              // surviving replay, including legacy rows when the core was recovered.
              const retainedRows = <T,>(expectedRows: readonly T[], suppliedRows: unknown): T[] =>
                Array.isArray(suppliedRows) ? expectedRows.filter((row) =>
                  suppliedRows.some((supplied) => matches(row, supplied))) : [];
              // Ordinary recovery may retain independent rows, but an optional
              // connection and its units must pass the full comparison together.
              const connections = localFallback ? legacyConnections : recoverIntegrated
                ? retainedRows(validOptional ? expectedLegacy.connections : legacyConnections, suppliedLegacy.connections)
                : expectedLegacy.connections;
              const smallerUnitInvestigations = localFallback ? legacyUnits : recoverIntegrated
                ? retainedRows(validOptional ? expectedLegacy.smallerUnitInvestigations : legacyUnits, suppliedLegacy.smallerUnitInvestigations)
                : expectedLegacy.smallerUnitInvestigations;
              const retainedPartials = Array.isArray(suppliedPartials) && suppliedPartials.length <= 24
                ? retainedRows(expectedPartials ?? [], suppliedPartials) : [];
              safeRecursive = {
                ...safeRecursive,
                ...(frames.success ? { predicateFrames: frames.data } : {}),
                result: {
                  ...safeRecursive.result,
                  integratedFunctionalReasoning: projectNeutralInterpretationNodeV2({
                    ...expectedLegacyWithoutPartials,
                    connections,
                    smallerUnitInvestigations,
                    status: connections.length || smallerUnitInvestigations.length || retainedPartials.length ? "SUPPORTED" : "NULL",
                    reasonCodes: connections.length ? [] : ["NO_EXACT_OPERATION_TO_RECURSIVE_SENSE_CONNECTION"],
                    ...(retainedPartials.length ? { partialInvestigations: retainedPartials } : {}),
                  }),
                },
              };
            }
          }
        } catch {
          // Invalid optional integration is isolated from the rest of the lexical reading.
        }
      }
    }
    safeRaw = { ...safeRaw, [field]: {
      ...discovery,
      albanianLexicalReading: {
        ...reading,
        ...(wholeWordContext ? { wholeWordContext } : {}),
        ...(safeGeneralized === undefined ? {} : { generalizedFunctionalDiscovery: safeGeneralized }),
        ...(safeRecursive === undefined ? {} : { recursiveFunctionalEmbryoDiscovery: safeRecursive }),
      },
    } };
  }
  return safeRaw;
}

export function adaptAnalysisToTelemetryVM(raw: unknown): TelemetryViewModel {
  raw = isolateOptionalFunctionalDiscoveries(raw);
  const normalizedInput = normalizeAnalyzeInputForView(raw);
  const rawForView = projectNeutralInterpretationNodeV2(normalizedInput);
  let payload = normalizedInput;
  if (isRecord(payload) && isRecord(payload.originClaim)) {
    const migratedOriginClaim = migrateOriginClaimV1ToV0_2(payload.originClaim);
    if (migratedOriginClaim) {
      payload = { ...payload, originClaim: migratedOriginClaim };
    }
  }
  const exploration = automaticFunctionalExplorationResultSchemaV0_1.safeParse(
    getField(payload, "automaticFunctionalExplorationV0_1"),
  );
  const doctrineReading = parseDoctrineReading(getField(payload, "doctrineReading"));
  const wordSpecificFunctionalDepth = parseWordSpecificFunctionalDepthV0_2(
    getField(payload, "wordSpecificFunctionalDepth"),
  );
  const legacyMotivationDiscoveryWasEmitted =
    isRecord(raw) && Object.prototype.hasOwnProperty.call(raw, "motivationDiscoveryV0_1");
  const motivationDiscoveryV0_2 = parseMotivationDiscoveryV0_2(
    legacyMotivationDiscoveryWasEmitted ? raw : payload,
  );
  const motivationDiscoveryFieldEmitted =
    (isRecord(payload) && Object.prototype.hasOwnProperty.call(payload, "motivationDiscoveryV0_2")) ||
    legacyMotivationDiscoveryWasEmitted;
  const functionalMotivationInterpretationV0_3 =
    parseFunctionalMotivationInterpretationV0_3(payload);
  const functionalMotivationInterpretationV0_3FieldEmitted =
    isRecord(payload) && Object.prototype.hasOwnProperty.call(payload, "functionalMotivationInterpretationV0_3");
  const analysisStatusV0_2 = parseAnalysisStatusV0_2(payload);

  const vp = pickVoicePaths(payload);

  // DeepRoot–Heart Alignment Gate v0.1 (adapter-first)
  // Prefer emitted Heart primary path when available (more canonical than UI-detected fallback).
  // Accept both string and array-ish shapes; normalize to dash-delimited.
  const heartPrimaryPathForGate: string | null =
    (() => {
      const heartPrimaryPath = getField(payload, "heartPrimaryPath");
      const s =
        normalizeVowelPathString(heartPrimaryPath)?.join("-") ??
        normalizeVowelPathArray(heartPrimaryPath)?.join("-") ??
        null;

      const cleaned = typeof s === "string" && s.trim() ? s.trim() : null;
      return cleaned ?? (vp.detected ?? null);
    })();


  // Accept unknown input, normalize to a dash-delimited string, then parse.
  // This avoids runtime crashes when upstream emits arrays or non-strings.
  const toVoiceParts = (v: unknown): Vowel[] | null => {
    if (!v) return null;

    // If we got ["U","I"] etc.
    if (Array.isArray(v)) {
      const parts = v.map((x) => (typeof x === "string" ? x : String(x))).map((t) => t.trim()).filter(Boolean);
      const out: Vowel[] = [];
      for (const p of parts) {
        const vv = normalizeVowelChar(p);
        if (!vv) return null;
        out.push(vv);
      }
      return out.length ? out : null;
    }

    // If we got "U-I" or "U→I" or "UI"
    if (typeof v !== "string") return null;
    const str = v;

    const parts = str.includes("-") ? str.split("-") : str.includes("→") ? str.split("→") : str.split("");
    const out: Vowel[] = [];
    for (const p of parts.map((t) => t.trim()).filter(Boolean)) {
      const vv = normalizeVowelChar(p);
      if (!vv) return null;
      out.push(vv);
    }
    return out.length ? out : null;
  };

  const detectedParts = toVoiceParts(vp.detected);

// Embryo-first path semantics:
// - detected path = primary/Heart surface detection.
// - surface path = evidence.surfaceVowelsRaw when emitted.
// - functional path = DeepRoot functionalRoots vowelPath when emitted.
// - evidence.surfaceVowels/evidence.vowelPath are run-level fallbacks.
// - candidate vowelPath is a final compatibility fallback only.
//
// This prevents a surface U-Y reading from masking a DeepRoot functional U-I
// reading and falsely reporting MATCH.

  const hiRootValue = getField(payload, "heartInstrumentV1");
  const hiRoot = isRecord(hiRootValue) ? hiRootValue : null;
  const hiSurfaceArr = hiRoot ? asStringArray(hiRoot["surfaceVowels"]) : null;

  const spokenPronunciation: PresentOrMissing<SpokenPronunciationProvenanceV0_1VM> = (() => {
    if (!hiRoot) return missing("not_emitted", "heartInstrumentV1.spokenPronunciation");

    const rawPronunciation = hiRoot["spokenPronunciation"];
    if (rawPronunciation == null) {
      return missing("not_emitted", "heartInstrumentV1.spokenPronunciation");
    }
    if (!isRecord(rawPronunciation)) {
      return missing("malformed", "heartInstrumentV1.spokenPronunciation expected object");
    }

    const status = rawPronunciation["status"];
    if (status !== "defined" && status !== "null") {
      return missing("malformed", "spokenPronunciation.status expected defined|null");
    }

    const reasonCode = rawPronunciation["reasonCode"];
    if (reasonCode !== null && typeof reasonCode !== "string") {
      return missing("malformed", "spokenPronunciation.reasonCode expected string|null");
    }

    const normalizedWord = rawPronunciation["normalizedWord"];
    const sourceProfileId = rawPronunciation["sourceProfileId"];
    const sourceNotation = rawPronunciation["sourceNotation"];
    const sourceRevision = rawPronunciation["sourceRevision"];
    const rawVariants = rawPronunciation["variants"];

    if (typeof normalizedWord !== "string") {
      return missing("malformed", "spokenPronunciation.normalizedWord expected string");
    }
    if (typeof sourceProfileId !== "string" || !sourceProfileId.trim()) {
      return missing("malformed", "spokenPronunciation.sourceProfileId expected string");
    }
    if (typeof sourceNotation !== "string" || !sourceNotation.trim()) {
      return missing("malformed", "spokenPronunciation.sourceNotation expected string");
    }
    if (typeof sourceRevision !== "string" || !sourceRevision.trim()) {
      return missing("malformed", "spokenPronunciation.sourceRevision expected string");
    }
    if (!Array.isArray(rawVariants)) {
      return missing("malformed", "spokenPronunciation.variants expected array");
    }

    const variants: SpokenPronunciationVariantV0_1VM[] = [];
    for (const [index, rawVariantResult] of rawVariants.entries()) {
      if (!isRecord(rawVariantResult)) {
        return missing("malformed", `spokenPronunciation.variants[${index}] expected object`);
      }

      const rawVariant = rawVariantResult["variant"];
      if (!isRecord(rawVariant)) {
        return missing("malformed", `spokenPronunciation.variants[${index}].variant expected object`);
      }

      const sourceForm = rawVariant["sourceForm"];
      const sourcePronunciation = rawVariant["sourcePronunciation"];
      const variantId = rawVariant["variantId"];
      const variantOrder = rawVariant["variantOrder"];
      const rawCanonicalPath = rawVariantResult["canonicalVoicePath"];
      const variantReasonCode = rawVariantResult["reasonCode"];
      const rawNormalizedSegments = rawVariantResult["normalizedSegments"];
      const rawZeroConsonantalStructuralComposition =
        rawVariantResult["zeroConsonantalStructuralComposition"];

      if (typeof sourceForm !== "string" || !sourceForm.trim()) {
        return missing("malformed", `spokenPronunciation.variants[${index}].variant.sourceForm expected string`);
      }
      if (typeof sourcePronunciation !== "string" || !sourcePronunciation.trim()) {
        return missing("malformed", `spokenPronunciation.variants[${index}].variant.sourcePronunciation expected string`);
      }
      if (typeof variantId !== "string" || !variantId.trim()) {
        return missing("malformed", `spokenPronunciation.variants[${index}].variant.variantId expected string`);
      }
      if (typeof variantOrder !== "number" || !Number.isInteger(variantOrder)) {
        return missing("malformed", `spokenPronunciation.variants[${index}].variant.variantOrder expected integer`);
      }
      if (variantReasonCode !== null && typeof variantReasonCode !== "string") {
        return missing("malformed", `spokenPronunciation.variants[${index}].reasonCode expected string|null`);
      }

      let canonicalVoicePath: Vowel[] | null = null;
      if (rawCanonicalPath !== null && rawCanonicalPath !== undefined) {
        canonicalVoicePath = toVoiceParts(rawCanonicalPath);
        if (!canonicalVoicePath) {
          return missing("malformed", `spokenPronunciation.variants[${index}].canonicalVoicePath expected Voice[]|null`);
        }
      }

      const zeroConsonantalStructuralComposition =
        parseZeroConsonantalStructuralCompositionV0_1(
          rawZeroConsonantalStructuralComposition,
          {
            voicePath: canonicalVoicePath,
            variantId,
            variantOrder,
            sourceProfileId,
            sourceNotation,
            sourceRevision,
          },
        );
      if (!zeroConsonantalStructuralComposition.ok) {
        return missing(
          "malformed",
          `spokenPronunciation.variants[${index}].${zeroConsonantalStructuralComposition.reason}`,
        );
      }

      let segments: PronunciationConsonantSegmentV0_1VM[] = [];
      if (status === "defined") {
        if (!Array.isArray(rawNormalizedSegments)) {
          return missing("malformed", `spokenPronunciation.variants[${index}].normalizedSegments expected array`);
        }

        for (const [segmentIndex, rawSegment] of rawNormalizedSegments.entries()) {
          if (!isRecord(rawSegment)) {
            return missing("malformed", `spokenPronunciation.variants[${index}].normalizedSegments[${segmentIndex}] expected object`);
          }

          const normalizedSegmentIndex = rawSegment["segmentIndex"];
          const kind = rawSegment["kind"];
          const sourceUnits = rawSegment["sourceUnits"];
          if (typeof normalizedSegmentIndex !== "number" || !Number.isInteger(normalizedSegmentIndex)) {
            return missing("malformed", `spokenPronunciation.variants[${index}].normalizedSegments[${segmentIndex}].segmentIndex expected integer`);
          }
          if (typeof kind !== "string") {
            return missing("malformed", `spokenPronunciation.variants[${index}].normalizedSegments[${segmentIndex}].kind expected string`);
          }
          if (!Array.isArray(sourceUnits) || !sourceUnits.every((unit): unit is string => typeof unit === "string")) {
            return missing("malformed", `spokenPronunciation.variants[${index}].normalizedSegments[${segmentIndex}].sourceUnits expected string[]`);
          }

          if (kind === "consonant") {
            segments.push({
              segmentIndex: normalizedSegmentIndex,
              sourceUnits,
              kind,
            });
          }
        }

        segments.sort((left, right) => left.segmentIndex - right.segmentIndex);
      }

      variants.push({
        sourceForm,
        sourcePronunciation,
        variantId,
        variantOrder,
        canonicalVoicePath,
        reasonCode: variantReasonCode,
        segments,
        zeroConsonantalStructuralComposition: zeroConsonantalStructuralComposition.value,
      });
    }

    return present({
      status,
      reasonCode,
      normalizedWord,
      sourceProfileId,
      sourceNotation,
      sourceRevision,
      variants,
    });
  })();

// Evidence may exist at root or mirrored in raw.evidence (adapter must not touch later bindings).
const evRootEvidenceValue = getField(payload, "evidence");
const evRootEvidence = isRecord(evRootEvidenceValue) ? evRootEvidenceValue : null;

const rawPayload = getField(payload, "raw");
const rawEvidenceValue = isRecord(rawPayload) ? rawPayload["evidence"] : null;
const evRawEvidence = isRecord(rawEvidenceValue) ? rawEvidenceValue : null;

const evPick = evRootEvidence ?? evRawEvidence ?? null;

const evSurfaceRawArr = evPick ? asStringArray(evPick["surfaceVowelsRaw"]) : null;
const evFunctionalArr = evPick ? asStringArray(evPick["surfaceVowels"]) : null;
const evVowelPathArr = evPick ? asStringArray(evPick["vowelPath"]) : null;

// Prefer arrays; otherwise fall back to legacy string sources.
const surfaceForParts =
  evSurfaceRawArr
    ? evSurfaceRawArr.join("-")
    : hiSurfaceArr
      ? hiSurfaceArr.join("-")
      : vp.surface;

const deepRootForReadoutValue =
  getField(payload, "deepRoot");

const deepRootForReadout =
  isRecord(deepRootForReadoutValue)
    ? deepRootForReadoutValue
    : null;

const deepRootFunctionalRootsForReadout =
  deepRootForReadout &&
  Array.isArray(
    deepRootForReadout["functionalRoots"],
  )
    ? deepRootForReadout["functionalRoots"]
    : null;

const deepRootFunctionalRoot0ForReadout =
  deepRootFunctionalRootsForReadout &&
  deepRootFunctionalRootsForReadout.length > 0 &&
  isRecord(
    deepRootFunctionalRootsForReadout[0],
  )
    ? deepRootFunctionalRootsForReadout[0]
    : null;

const deepRootFunctionalForParts =
  (normalizeVowelPathString(
    deepRootFunctionalRoot0ForReadout?.["vowelPath"],
  )?.join("-") ?? null) ??
  (normalizeVowelPathArray(
    deepRootFunctionalRoot0ForReadout?.["vowelPath"],
  )?.join("-") ?? null) ??
  (normalizeVowelPathString(
    deepRootFunctionalRoot0ForReadout?.["vowel_path"],
  )?.join("-") ?? null) ??
  (normalizeVowelPathArray(
    deepRootFunctionalRoot0ForReadout?.["vowel_path"],
  )?.join("-") ?? null) ??
  null;

const functionalNormalizationValue =
  getField(
    payload,
    "functionalVoiceNormalizationV0_1",
  );

const functionalNormalization =
  isRecord(
    functionalNormalizationValue,
  )
    ? functionalNormalizationValue
    : null;

const automaticCarrierPronunciationValue =
  getField(
    payload,
    "automaticCarrierPronunciationV0_1",
  );

const automaticCarrierPronunciation =
  isRecord(
    automaticCarrierPronunciationValue,
  )
    ? automaticCarrierPronunciationValue
    : null;

const normalizedFunctionalForParts =
  functionalNormalization
    ? (
        normalizeVowelPathArray(
          functionalNormalization[
            "functionalPath"
          ],
        )?.join("-") ??
        normalizeVowelPathString(
          functionalNormalization[
            "functionalPath"
          ],
        )?.join("-") ??
        null
      )
    : null;

// Legacy payload compatibility:
// evidence.surfaceVowels/evidence.vowelPath remain valid
// run-level functional fallbacks when no Slice G
// normalization attempt exists.
//
// A modern attempted pronunciation with no usable
// normalization MUST NOT silently fall back to surface
// and call it functional.
const modernFunctionalAuthorityPresent =
  functionalNormalization !== null ||
  (
    automaticCarrierPronunciation !== null &&
    (
      automaticCarrierPronunciation[
        "attempted"
      ] === true ||
      automaticCarrierPronunciation[
        "status"
      ] === "manual_ipa"
    )
  );

const legacyFunctionalForParts =
  evFunctionalArr
    ? evFunctionalArr.join("-")
    : evVowelPathArr
      ? evVowelPathArr.join("-")
      : vp.functional;

const functionalForParts =
  deepRootFunctionalForParts ??
  normalizedFunctionalForParts ??
  (
    modernFunctionalAuthorityPresent
      ? null
      : legacyFunctionalForParts
  );

const surfaceParts = toVoiceParts(surfaceForParts);
const functionalParts = toVoiceParts(functionalForParts);

const voicePathDetectedMaybe: PresentOrMissing<Vowel[]> =
    detectedParts ? present(detectedParts) : missing<Vowel[]>("not_emitted");

  const voicePathSurfaceMaybe: PresentOrMissing<Vowel[]> =
    surfaceParts ? present(surfaceParts) : missing<Vowel[]>("not_emitted");

  const voicePathFunctionalMaybe: PresentOrMissing<Vowel[]> =
    functionalParts ? present(functionalParts) : missing<Vowel[]>("not_emitted");
  // Delta must be computed from the SAME sources the UI renders:
// - surfaceParts uses evidence.surfaceVowelsRaw (fallback: heartInstrumentV1.surfaceVowels, then vp.surface)
// - functionalParts uses DeepRoot functional path first,
//   then emitted evidence, then candidate compatibility fallback.
  const surfaceNorm = surfaceParts ? surfaceParts.join("-") : null;
  const functionalNorm = functionalParts ? functionalParts.join("-") : null;

  
      type SpectrumSectionVM = {
      vowels: Vowel[];
      indices1: number[];
      ringIndex: number[];
      colors: string[];
      notes: string[];
      roles: string[];
      polarities: string[];
      rings: string[];
      crossesCenter: boolean;
      endsOnE: boolean;
      endsOnË: boolean;
      drift: "static" | "mostly_increasing" | "mostly_decreasing" | "mixed";
    };

function buildSpectrumSection(m: PresentOrMissing<Vowel[]>): PresentOrMissing<SpectrumSectionVM> {
      if (m && m.kind === "present" && Array.isArray(m.value)) {
        const vowels = m.value;

        const indices1 = vowels.map((v) => vowelToIndex1(v));
        const ringIndex = vowels.map((v) => vowelToRingIndex(v));
        const colors = vowels.map((v) => vowelToColor(v));
        const notes = vowels.map((v) => vowelToNote(v));

        // doctrine (SSOT): role / polarity / ring label
        const roles = vowels.map((v) => SEVEN_PRINCIPLES[v].role);
        const polarities = vowels.map((v) => SEVEN_PRINCIPLES[v].polarity);
        const rings = vowels.map((v) => SEVEN_PRINCIPLES[v].ring);

        const crossesCenter = indices1.includes(4);
        const last = indices1.length ? indices1[indices1.length - 1] : null;
        const endsOnE = last === 2;
        const endsOnË = last === 7;

        let inc = 0, dec = 0;
        for (let i = 1; i < indices1.length; i++) {
          if (indices1[i] > indices1[i - 1]) inc++;
          else if (indices1[i] < indices1[i - 1]) dec++;
        }
        const drift =
          indices1.length <= 1 ? "static" :
          inc > dec ? "mostly_increasing" :
          dec > inc ? "mostly_decreasing" :
          "mixed";

        return present({
          vowels,
          indices1,
          ringIndex,
          colors,
          notes,
          roles,
          polarities,
          rings,
          crossesCenter,
          endsOnE,
          endsOnË,
          drift,
        });
      }
        // Preserve original missing reason if present
        if (m.kind === "missing") {
          const missingStateValue = m.missing;
          const missingState =
            missingStateValue === "none" ||
            missingStateValue === "not_emitted" ||
            missingStateValue === "malformed" ||
            missingStateValue === "unknown"
              ? missingStateValue
              : "unknown";
          const note = typeof m.note === "string" ? m.note : undefined;
          return missing(missingState, note);
        }

        return missing("unknown");
    }

  const sevenPrinciplesSpectrum = (() => {
    const surface = buildSpectrumSection(voicePathSurfaceMaybe);
    const functional = buildSpectrumSection(voicePathFunctionalMaybe);

    const surfaceStr =
        surface.kind === "present" && surface.value?.vowels
          ? surface.value.vowels.join("-")
          : "";

      const functionalStr =
        functional.kind === "present" && functional.value?.vowels
          ? functional.value.vowels.join("-")
          : "";

    return {
      surface,
      functional,
      delta: {
        same: surfaceStr === functionalStr,
        surface: surfaceStr || undefined,
        functional: functionalStr || undefined,
      },
    };
  })();


  const voicePathDelta =
    surfaceNorm && functionalNorm
      ? (surfaceNorm === functionalNorm ? "MATCH" : "DIVERGE")
      : "NOT_EMITTED";

  const root = isRecord(raw) ? raw : {};
  const heart = isRecord(root["heart"]) ? root["heart"] : null;

  const word = asString(root["word"]) ?? "(missing word)";
  const sanitized = asString(root["sanitized"]);
  const engineVersion = pickFromRootMetaContract(root, "engineVersion");
  const mode =
      normalizeMode(pickFromRootMetaContract(root, "mode") ?? root["mode"]) ??
      (heart ? normalizeMode(heart["mode"]) : null);
  const alphabet =
    pickFromRootMetaContract(root, "alphabet") ??
    (heart ? asString(heart["alphabet"]) : null);

  const meta = isRecord(root["meta"]) ? root["meta"] : null;
  const createdAt = meta ? asString(meta["created"]) : null;

  const heartPrinciplePath = heart ? (asStringArray(heart["principlePath"]) ?? null) : null;

  const heartMath7 = heart && isRecord(heart["math7"]) ? heart["math7"] : null;
  const heartMath7Primary = heartMath7 && isRecord(heartMath7["primary"]) ? heartMath7["primary"] : null;

  const math7PrinciplesPath = heartMath7Primary ? asStringArray(heartMath7Primary["principlesPath"]) : null;
  const principlesPathRaw = heartPrinciplePath ?? math7PrinciplesPath;
  const principlesPath = principlesPathRaw ? normalizePrinciplesToLabels(principlesPathRaw) : null;

  const primaryPath = isRecord(root["primaryPath"]) ? root["primaryPath"] : null;
  const detectedVoicePath =
    (primaryPath ? normalizeVowelPathArray(primaryPath["voicePath"]) : null) ??
    (heartMath7Primary ? normalizeVowelPathArray(heartMath7Primary["vowels"]) : null);

  const strictInputEmittedRaw =
      (heart ? heart["strictInput"] : null) ??
      root["strictInput"] ??
      pickFromRootMetaContract(root, "strictInput") ??
      null;

    const strictInputEmittedBool: boolean | null =
      (() => {
        if (typeof strictInputEmittedRaw === "boolean") return strictInputEmittedRaw;
        const s = asString(strictInputEmittedRaw);
        if (!s) return null;
        const nm = normalizeMode(s);
        if (nm === "strict") return true;
        if (nm === "open") return false;
        return null;
      })();

    const strictInput: PresentOrMissing<boolean> =
      strictInputEmittedBool !== null
        ? presentBool(strictInputEmittedBool)
        : mode
          ? presentBool(mode === "strict")
          : missing("not_emitted", "Expected strictInput; derive requires mode");

// Evidence ledger sources (root -> raw.evidence -> heart.evidence)
    const rootEvidence = isRecord(root["evidence"]) ? root["evidence"] : null;

    const rawRecord = isRecord(root["raw"]) ? root["raw"] : null;
    const rawEvidence = rawRecord && isRecord(rawRecord["evidence"]) ? rawRecord["evidence"] : null;

    const heartEvidence = heart && isRecord(heart["evidence"]) ? heart["evidence"] : null;

    const evidence = rootEvidence ?? rawEvidence ?? heartEvidence ?? null;

const normalizationSteps =
    asArray(evidence?.["normalizationSteps"]) ??
    asArray(heartEvidence?.["normalizationSteps"]) ??
    null;

  const rootOps = asArray(root["ops"]);
  const ops =
    asArray(evidence?.["ops"]) ??
    rootOps ??
    asArray(heartEvidence?.["ops"]) ??
    null;

  const rootNotes = asArray(root["notes"]);
  const notes =
    asArray(evidence?.["notes"]) ??
    rootNotes ??
    asArray(heartEvidence?.["notes"]) ??
    null;

  const rootSignals = asArray(root["signals"]);
  const signals =
    asArray(evidence?.["signals"]) ??
    rootSignals ??
    asArray(heartEvidence?.["signals"]) ??
    null;

    // Canonical DeepRoot functional vowel path (if emitted)
    // Prefer this for DeepRoot–Heart gate comparisons; fall back per-candidate otherwise.
    const deepRootFunctionalPathStr: string | null =
  (() => {
    const deepRoot = isRecord(root["deepRoot"]) ? root["deepRoot"] : null;
    const functionalRoots = deepRoot && Array.isArray(deepRoot["functionalRoots"]) ? deepRoot["functionalRoots"] : null;
    const fr0 = functionalRoots && functionalRoots.length > 0 && isRecord(functionalRoots[0]) ? functionalRoots[0] : null;

    const arr =
      normalizeVowelPathArray(fr0 ? fr0["vowelPath"] : null) ??
      normalizeVowelPathString(fr0 ? fr0["vowelPath"] : null) ??
      normalizeVowelPathArray(fr0 ? fr0["vowel_path"] : null) ??
      normalizeVowelPathString(fr0 ? fr0["vowel_path"] : null) ??
      normalizeVowelPathArray(fr0 ? fr0["voicePath"] : null) ??
      normalizeVowelPathString(fr0 ? fr0["voicePath"] : null) ??
      normalizeVowelPathArray(fr0 ? fr0["voice_path"] : null) ??
      normalizeVowelPathString(fr0 ? fr0["voice_path"] : null) ??
      null;

    const s = arr ? arr.join("-") : null;
    return typeof s === "string" && s.trim() ? s.trim() : null;
  })();

  // Candidates
  const candRaw = Array.isArray(root["candidates"]) ? root["candidates"] : null;
  const candidates: CandidateRowVM[] = [];

  if (candRaw) {
    candRaw.forEach((c, i) => {
      const rec = isRecord(c) ? c : {};
      const lang = asString(rec["language"]);
      const form = asString(rec["form"]);
      const id = asString(rec["id"]) ?? stableCandidateId(i, lang, form);

      // v0.3 honest-provenance: lift candidateRecord.source.kind into the VM.
      // Adapter is the designated raw->VM boundary, so the lift happens here.
      const candRecord = isRecord(rec["candidateRecord"]) ? rec["candidateRecord"] : null;
      const candSource = candRecord && isRecord(candRecord["source"]) ? candRecord["source"] : null;
      const candSourceKind = asString(rec["sourceKind"]) ?? (candSource ? asString(candSource["kind"]) : null);

      const statusWasEmitted = Object.prototype.hasOwnProperty.call(rec, "status");
      const candidateStatus = parseCandidateStatus(rec["status"]);
      const status = statusWasEmitted
          ? candidateStatus
          ? present<CandidateStatus>(candidateStatus)
          : missing<CandidateStatus>(
              "malformed",
              "candidate.status expected pass | fail | experimental | unknown",
            )
        : undefined;
      const confidenceTag = parseOptionalCandidateString(rec, "confidenceTag");
      const fitTag = parseOptionalCandidateString(rec, "fitTag");

      const targetWord =
        asString(rec["targetWord"]);
      const targetSenseId =
        asString(rec["targetSenseId"]);
      const targetSenseLabel =
        asString(rec["targetSenseLabel"]);
      const semanticAlignmentStatus =
        asString(rec["semanticAlignmentStatus"]);
      const semanticAlignmentSource =
        asString(rec["semanticAlignmentSource"]);
      const semanticAlignmentReasonCodes =
        asStringArray(rec["semanticAlignmentReasonCodes"]);
      const semanticAlignmentBridge =
        asString(rec["semanticAlignmentBridge"]);
      const sourceId =
        asString(rec["sourceId"]);
      const sourceStatus =
        asString(rec["sourceStatus"]);
      const semanticBridge =
        asString(rec["semanticBridge"]);
      const evidenceRefs =
        asStringArray(
          rec["evidenceRefs"],
        );
      const attestationTruth =
        asString(rec["attestationTruth"]);
      const functionalBridgeTruth =
        asString(
          rec["functionalBridgeTruth"],
        );
      const evidenceBasis =
        asString(rec["evidenceBasis"]);

      // Analyze V1 validates this as an ordered string array; preserve it
      // without deriving, sorting, or normalizing the emitted chain.
      const expansionChain =
        asStringArray(rec["expansionChain"]);

      const embryo = asString(rec["embryo"]);
      const plainStandaloneGloss =
        asString(rec["plainStandaloneGloss"]);
      const claimType = asString(rec["claimType"]);
      const validationOutcome =
        asString(rec["validationOutcome"]);
      const rankGroup = asString(rec["rankGroup"]);
      const claimBoundary =
        asString(rec["claimBoundary"]);
      const userDecisionPosture =
        asString(rec["userDecisionPosture"]);

      const isGenericFunctionalHypothesis =
        claimType === "genericFunctionalHypothesis";

      const discoveryStatus =
        asString(rec["discoveryStatus"]);

      const independentStandaloneMeaningWasEmitted =
        Object.prototype.hasOwnProperty.call(
          rec,
          "independentStandaloneMeaning",
        );

      const independentStandaloneMeaningValue =
        rec["independentStandaloneMeaning"];

      const independentStandaloneMeaningIsValid =
        independentStandaloneMeaningWasEmitted &&
        (
          independentStandaloneMeaningValue === null ||
          typeof independentStandaloneMeaningValue === "string"
        );

      const functionalSupportStatus =
        asString(rec["functionalSupportStatus"]);

      const historicalOriginClaim =
        asString(rec["historicalOriginClaim"]);

      const candidateTruthClaim =
        asString(rec["candidateTruthClaim"]);

      const parsedGenericFunctionalWitnessRuntimeProjection =
        parseGenericFunctionalWitnessRuntimeProjectionV1(
          rec["genericFunctionalWitnessRuntimeProjectionV1"],
        );
      const genericFunctionalWitnessRuntimeProjection =
        parsedGenericFunctionalWitnessRuntimeProjection
          ? projectGenericFunctionalWitnessRuntimeForUiV1(
              parsedGenericFunctionalWitnessRuntimeProjection,
            )
          : null;

      const segmentation =
        isRecord(rec["segmentation"])
          ? rec["segmentation"]
          : null;

      const segmentationKind =
        segmentation
          ? asString(
              segmentation["kind"],
            )
          : null;

      const rawFunctionalComponents =
        segmentation &&
        (
          segmentationKind ===
            "functionalComposition" ||
          segmentationKind ===
            "functionalProposal"
        )
          ? asArray(
              segmentation["components"],
            )
          : isGenericFunctionalHypothesis
            ? asArray(rec["functionalComponents"])
            : null;

      const functionalComponents =
        (
          rawFunctionalComponents ?? []
        ).flatMap((item) => {
          if (!isRecord(item)) {
            return [];
          }

          const embryo =
            asString(item["embryo"]) ??
            (isGenericFunctionalHypothesis
              ? asString(item["voice"])
              : null);

          if (!embryo) {
            return [];
          }

          const componentLanguageRaw =
            item["language"] ??
            (isGenericFunctionalHypothesis
              ? "voice-profile"
              : null);

          const plainMeaningRaw =
            item["plainMeaning"];

          const evidenceStateRaw =
            item["evidenceState"] ??
            (isGenericFunctionalHypothesis
              ? item["profileTruthClassification"]
              : null);

          const componentLanguage:
            string | null =
            typeof componentLanguageRaw ===
              "string"
              ? componentLanguageRaw.trim() ||
                null
              : null;

          const plainMeaning:
            string | null =
            typeof plainMeaningRaw ===
              "string"
              ? plainMeaningRaw.trim() ||
                null
              : null;

          const evidenceState:
            string | null =
            typeof evidenceStateRaw ===
              "string"
              ? evidenceStateRaw.trim() ||
                null
              : null;

          return [
            {
              embryo,
              language:
                componentLanguage
                  ? present<string>(
                      componentLanguage,
                    )
                  : missing<string>(
                      "not_emitted",
                    ),
              plainMeaning:
                plainMeaning
                  ? present<string>(
                      plainMeaning,
                    )
                  : missing<string>(
                      "not_emitted",
                    ),
              evidenceState:
                evidenceState
                  ? present<string>(
                      evidenceState,
                    )
                  : missing<string>(
                      "not_emitted",
                    ),
            },
          ];
        });

// EvidenceRefs should be stable and filesystem-safe (no ":" etc.)
const evidenceId = String(id).toLowerCase().replace(/[^a-z0-9_]/g, "_");

      const functionalStatement =
        asString(rec["functionalStatement"]) ??
        asString(rec["function"]) ??
        null;

      const candVowelPath =
  normalizeVowelPathArray(rec["vowelPath"]) ??
  normalizeVowelPathString(rec["vowelPath"]) ??
  normalizeVowelPathArray(rec["vowel_path"]) ??
  normalizeVowelPathString(rec["vowel_path"]) ??
  normalizeVowelPathArray(rec["voicePath"]) ??
  normalizeVowelPathString(rec["voicePath"]) ??
  normalizeVowelPathArray(rec["voice_path"]) ??
  normalizeVowelPathString(rec["voice_path"]) ??
  null;

      // v0.1.1: populate per-candidate lists when present (no heuristics).
      const candOps = asArray(rec["ops"]);
      const candNotes = asArray(rec["notes"]) ?? asArray(rec["note"]) ?? null; // note may be string; handled by presentStringArray via String()
      const candSignals = asArray(rec["signals"]);

      candidates.push({
        index: i,
        id,
        language: lang ? present(lang) : missing("not_emitted"),
        form: form ? present(form) : missing("not_emitted"),
        sourceKind: candSourceKind ? present(candSourceKind) : missing("not_emitted"),

        ...(status ? { status } : {}),
        ...(confidenceTag ? { confidenceTag } : {}),
        ...(fitTag ? { fitTag } : {}),

        ...(targetWord
          ? {
              targetWord:
                present(targetWord),
            }
          : {}),

        ...(targetSenseId
          ? {
              targetSenseId: present(targetSenseId),
            }
          : {}),

        ...(targetSenseLabel
          ? {
              targetSenseLabel: present(targetSenseLabel),
            }
          : {}),

        ...(semanticAlignmentStatus
          ? { semanticAlignmentStatus: present(semanticAlignmentStatus) }
          : {}),

        ...(semanticAlignmentSource
          ? { semanticAlignmentSource: present(semanticAlignmentSource) }
          : {}),

        ...(semanticAlignmentReasonCodes && semanticAlignmentReasonCodes.length > 0
          ? { semanticAlignmentReasonCodes: present(semanticAlignmentReasonCodes) }
          : {}),

        ...(semanticAlignmentBridge
          ? { semanticAlignmentBridge: present(semanticAlignmentBridge) }
          : {}),

        ...(sourceId
          ? {
              sourceId:
                present(sourceId),
            }
          : {}),

        ...(sourceStatus
          ? {
              sourceStatus:
                present(sourceStatus),
            }
          : {}),

        ...(semanticBridge
          ? {
              semanticBridge:
                present(semanticBridge),
            }
          : {}),

        ...(evidenceRefs &&
        evidenceRefs.length > 0
          ? {
              evidenceRefs:
                present(evidenceRefs),
            }
          : {}),

        ...(attestationTruth
          ? {
              attestationTruth:
                present(attestationTruth),
            }
          : {}),

        ...(functionalBridgeTruth
          ? {
              functionalBridgeTruth:
                present(
                  functionalBridgeTruth,
                ),
            }
          : {}),

        ...(evidenceBasis
          ? { evidenceBasis: present(evidenceBasis) }
          : {}),

        ...(expansionChain
          ? {
              expansionChain:
                present(expansionChain),
            }
          : {}),

        ...(embryo
          ? { embryo: present(embryo) }
          : {}),

        ...(plainStandaloneGloss
          ? {
              plainStandaloneGloss:
                present(plainStandaloneGloss),
            }
          : {}),

        ...(claimType
          ? { claimType: present(claimType) }
          : {}),

        ...(validationOutcome
          ? {
              validationOutcome:
                present(validationOutcome),
            }
          : {}),

        ...(rankGroup
          ? { rankGroup: present(rankGroup) }
          : {}),

        ...(claimBoundary
          ? {
              claimBoundary:
                present(claimBoundary),
            }
          : {}),

        ...(userDecisionPosture
          ? {
              userDecisionPosture:
                present(userDecisionPosture),
            }
          : {}),

        ...(discoveryStatus
          ? {
              discoveryStatus:
                present(discoveryStatus),
            }
          : {}),

        ...(independentStandaloneMeaningIsValid
          ? {
              independentStandaloneMeaning:
                present(
                  independentStandaloneMeaningValue as
                    string | null,
                ),
            }
          : {}),

        ...(functionalSupportStatus
          ? {
              functionalSupportStatus:
                present(functionalSupportStatus),
            }
          : {}),

        ...(historicalOriginClaim
          ? {
              historicalOriginClaim:
                present(historicalOriginClaim),
            }
          : {}),

        ...(candidateTruthClaim
          ? {
              candidateTruthClaim:
                present(candidateTruthClaim),
            }
          : {}),

        ...(genericFunctionalWitnessRuntimeProjection
          ? {
              genericFunctionalWitnessRuntimeProjectionV1:
                present(
                  genericFunctionalWitnessRuntimeProjection,
                ),
            }
          : {}),

        ...(functionalComponents.length > 0
          ? {
              functionalComponents:
                present(
                  functionalComponents,
                ),
            }
          : {}),

        functionalStatement: functionalStatement ? present(functionalStatement) : missing("not_emitted"),
        vowelPath: candVowelPath ? present(candVowelPath) : missing("not_emitted"),

                        deepRootHeartGate: present(
          computeDeepRootHeartGateV01({
            heartPrimaryPath: heartPrimaryPathForGate,
            deepRootFunctionalPath:
              (candVowelPath && candVowelPath.length
                ? candVowelPath.join("-")
                : claimType !== "functionalMotivation"
                  ? deepRootFunctionalPathStr
                  : null),
            evidenceRefs: [
              "heartPrimaryPath",
              "primaryPath.voicePath",
              ...(candVowelPath && candVowelPath.length
                ? ["candidates[" + evidenceId + "].vowelPath"]
                : claimType !== "functionalMotivation" &&
                    deepRootFunctionalPathStr
                  ? ["deepRoot.functionalRoots[0].vowelPath"]
                  : []),
            ],
          })
        ),
// leave decomposition for later (shape varies too much right now)
        decomposition: missing<DecompositionItemVM[]>("not_emitted"),

        ops: candOps ? presentStringArray(candOps) : missing("not_emitted"),
        notes: candNotes ? presentStringArray(candNotes) : missing("not_emitted"),
        signals: candSignals ? presentStringArray(candSignals) : missing("not_emitted"),

        raw: c,
      });
    });
  }

  let math: PresentOrMissing<MathTelemetryVM> = missing("not_emitted");
  if (heartMath7Primary) {
    math = present({
      L: missing("not_emitted"),
      verdict: missing("not_emitted"),
      OI: missing("not_emitted"),
      light: missing("not_emitted"),
      shadow: missing("not_emitted"),
      bridge: missing("not_emitted"),
      ringSummary: missing("not_emitted"),
      levelSummary: missing("not_emitted"),
      raw: heartMath7Primary,
    });
  }

  const rejectionItems: PresentOrMissing<RejectionItemVM[]> = missing("not_emitted");

  const status: "detected" | "none" | "error" =
    detectedVoicePath && detectedVoicePath.length ? "detected" : "none";

  const p = isRecord(payload) ? payload : null;
  const oc = p && isRecord(p.originClaim) ? p.originClaim : null;
    const originClaim: PresentOrMissing<unknown> = oc ? present<unknown>(oc) : missing<unknown>("not_emitted", "originClaim");

    // ----------------------- rootMap v0.1 -----------------------
    const rootMap: PresentOrMissing<RootMapVM> = (() => {
      if (!isRecord(payload)) return missing("not_emitted", "rootMap");
      if (!("rootMap" in payload)) return missing("not_emitted", "rootMap");

      const v = payload["rootMap"];
      if (v == null) return missing("not_emitted", "rootMap");

      const parsed = parseRootMapV1(v);
      if (!parsed.ok) return missing("malformed", parsed.reason);

      return present(parsed.value);
    })();

  const reasonCounts: Record<string, number> = {};
    const ocCandidates = oc && Array.isArray(oc["candidates"]) ? oc["candidates"] : null;
    if (ocCandidates) {
      for (const c of ocCandidates) {
        if (!isRecord(c)) continue;
        const reasonCodes = c["reasonCodes"];
        if (!Array.isArray(reasonCodes)) continue;
        for (const code of reasonCodes) {
          const codeStr = String(code);
          reasonCounts[codeStr] = (reasonCounts[codeStr] ?? 0) + 1;
        }
      }
    }

  const gatesActive = (oc && isRecord(oc.policy) && oc.policy.gatesActive === true) || (oc && oc.policy === "gates-v1.1");

  
  // ----------------------- resonance profile v0.1 -----------------------

    const resonanceProfileV1: PresentOrMissing<ResonanceProfileV1VM> = (() => {
    if (!isRecord(payload)) return missing("not_emitted", "resonanceProfileV1");
    if (!("resonanceProfileV1" in payload)) return missing("not_emitted", "resonanceProfileV1");

    const v = payload["resonanceProfileV1"];
    if (v == null) return missing("not_emitted", "resonanceProfileV1");

    if (!isRecord(v)) return missing("malformed", "resonanceProfileV1 expected object");

    const version = asString(v["version"]);
    if (!version) return missing("malformed", "resonanceProfileV1.version expected string");

    if (!("surface" in v)) return missing("malformed", "resonanceProfileV1.surface missing");
    if (!("normalized" in v)) return missing("malformed", "resonanceProfileV1.normalized missing");

    const parseResonanceReadout = (
      input: unknown,
      label: "surface" | "normalized"
    ):
      | { ok: true; value: ResonanceProfileV1VM["surface"] }
      | { ok: false; reason: string } => {
      if (!isRecord(input)) return { ok: false, reason: `resonanceProfileV1.${label} expected object` };

      const vowels = asStringArray(input["vowels"]);
      if (!vowels) return { ok: false, reason: `resonanceProfileV1.${label}.vowels expected string[]` };

      const bucketCountsValue = input["bucketCounts"];
      if (!isRecord(bucketCountsValue)) {
        return { ok: false, reason: `resonanceProfileV1.${label}.bucketCounts expected object` };
      }

      const source = typeof bucketCountsValue["source"] === "number" ? bucketCountsValue["source"] : null;
      const boundary = typeof bucketCountsValue["boundary"] === "number" ? bucketCountsValue["boundary"] : null;
      const manifest = typeof bucketCountsValue["manifest"] === "number" ? bucketCountsValue["manifest"] : null;
      if (source == null || boundary == null || manifest == null) {
        return {
          ok: false,
          reason: `resonanceProfileV1.${label}.bucketCounts expected numeric source/boundary/manifest`,
        };
      }

      const dominantBucket = asString(input["dominantBucket"]);
      if (
        dominantBucket !== "source" &&
        dominantBucket !== "boundary" &&
        dominantBucket !== "manifest" &&
        dominantBucket !== "mixed" &&
        dominantBucket !== "none"
      ) {
        return { ok: false, reason: `resonanceProfileV1.${label}.dominantBucket expected ResonanceBucket` };
      }

      const signature = asString(input["signature"]);
      if (!signature) return { ok: false, reason: `resonanceProfileV1.${label}.signature expected string` };

      const polaritySymbol = asString(input["polaritySymbol"]);
      if (!polaritySymbol) {
        return { ok: false, reason: `resonanceProfileV1.${label}.polaritySymbol expected string` };
      }

      const colorBand = asStringArray(input["colorBand"]);
      if (!colorBand) return { ok: false, reason: `resonanceProfileV1.${label}.colorBand expected string[]` };

      const dominantColor = asString(input["dominantColor"]);
      if (!dominantColor) {
        return { ok: false, reason: `resonanceProfileV1.${label}.dominantColor expected string` };
      }

      const transitions = asStringArray(input["transitions"]);
      if (!transitions) {
        return { ok: false, reason: `resonanceProfileV1.${label}.transitions expected string[]` };
      }

      const notes = asStringArray(input["notes"]);
      if (!notes) return { ok: false, reason: `resonanceProfileV1.${label}.notes expected string[]` };

      return {
        ok: true,
        value: {
          vowels,
          bucketCounts: { source, boundary, manifest },
          dominantBucket,
          signature,
          polaritySymbol,
          colorBand,
          dominantColor,
          transitions,
          notes,
        },
      };
    };

    const surfaceParsed = parseResonanceReadout(v["surface"], "surface");
    if (!surfaceParsed.ok) return missing("malformed", surfaceParsed.reason);

    const normalizedParsed = parseResonanceReadout(v["normalized"], "normalized");
    if (!normalizedParsed.ok) return missing("malformed", normalizedParsed.reason);

    return present({
      version,
      surface: surfaceParsed.value,
      normalized: normalizedParsed.value,
    });
  })();

  // ----------------------- phonetic IPA v0.1 -----------------------
    const phoneticIpaV0_1: PresentOrMissing<PhoneticIpaV0_1VM> = (() => {
    if (!isRecord(payload)) return missing("not_emitted", "phoneticIpaV0_1");
    if (!("phoneticIpaV0_1" in payload)) return missing("not_emitted", "phoneticIpaV0_1");

    const v = payload["phoneticIpaV0_1"];
    if (v == null) return missing("not_emitted", "phoneticIpaV0_1");
    if (!isRecord(v)) return missing("malformed", "phoneticIpaV0_1 expected object");

    const ipa = asString(v["ipa"]);
    const voices = asVowelArray2(v["voices"]);
    const diagnostics = isRecord(v["diagnostics"]) ? v["diagnostics"] : null;
    const unmappedRaw = diagnostics ? diagnostics["unmapped"] : null;
    const unmapped = Array.isArray(unmappedRaw) ? unmappedRaw.map((x) => String(x)) : [];

    if (!ipa) return missing("malformed", "phoneticIpaV0_1.ipa expected string");
    if (!voices) return missing("malformed", "phoneticIpaV0_1.voices expected Vowel[]");

    return present({ ipa, voices, unmapped });
  })();
const originClaimGatesActiveRecord =
    isRecord(payload) && isRecord(payload["originClaimGates"]) ? payload["originClaimGates"] : null;

const originClaimGates: OriginClaimGatesVM = {
    active: (() => {
      // VM-only: NEVER override with dev flags / URL params.
      const a = originClaimGatesActiveRecord ? originClaimGatesActiveRecord["active"] : null;
      if (typeof a === "boolean") return a;

      // Fallback: derive from OriginClaim policy gates indicator.
      return !!gatesActive;
    })(),
    flag: "ocg" as const,
    candidateCount: (oc && Array.isArray(oc.candidates)) ? oc.candidates.length : 0,
    reasonCounts,
  };

  return {
    readout: {
      voicePath: voicePathDetectedMaybe,
      voicePathSurface: voicePathSurfaceMaybe,
      voicePathFunctional: voicePathFunctionalMaybe,
      voicePathDelta,

        sevenPrinciplesSpectrum,
      word,
      normalizedWord: sanitized ? present(sanitized) : missing("not_emitted", "sanitized"),
      mode: mode ? present(mode) : missing("not_emitted", "mode"),
      strictInput,
      engineVersion: engineVersion ? present(engineVersion) : missing("not_emitted", "engineVersion"),
      alphabet: alphabet ? present(alphabet) : missing("not_emitted", "alphabet"),
      createdAt: createdAt ? present(createdAt) : missing("not_emitted", "meta.created"),
      principlesPath: principlesPath
        ? present(principlesPath)
        : missing("not_emitted", "heart.principlePath | heart.math7.primary.principlesPath"),
      phoneticIpaV0_1,
      spokenPronunciation,
      status,
      counts: {
        candidates: candidates.length,
        ops: countOrMissing(ops),
        notes: countOrMissing(notes),
        signals: countOrMissing(signals),
        rejections: missing("not_emitted"),
      },
    },

    doctrineReading,
    ...(wordSpecificFunctionalDepth.kind === "missing"
      ? {}
      : { wordSpecificFunctionalDepth }),
    ...(exploration.success && exploration.data.word === getField(payload, "word")
      ? { automaticFunctionalExplorationV0_1: exploration.data }
      : {}),
    ...(motivationDiscoveryFieldEmitted
      ? { motivationDiscoveryV0_2 }
      : motivationDiscoveryV0_2.kind === "missing"
      ? {}
      : { motivationDiscoveryV0_2 }),
    ...(functionalMotivationInterpretationV0_3FieldEmitted
      ? { functionalMotivationInterpretationV0_3 }
      : functionalMotivationInterpretationV0_3.kind === "missing"
      ? {}
      : { functionalMotivationInterpretationV0_3 }),
    evidence: {
      normalizationSteps: pomStringListFromEvidenceField(evidence, "normalizationSteps"),
      ops: pomStringListFromEvidenceField(evidence, "ops"),
      notes: pomStringListFromEvidenceField(evidence, "notes"),
      signals: pomStringListFromEvidenceField(evidence, "signals"),
    },

    candidates,
    math,
    rejections: { items: rejectionItems },
    originClaimGates,
      originClaim,
      rootMap,
      soundRoots: adaptSoundRootsToVM(payload),

      resonanceProfileV1,
    analysisStatusV0_2,
    raw: rawForView,
  };
}


  // ----------------------- helpers: vowel arrays -----------------------
  function isVowelSymbol(s: string): s is import("../telemetry/types").Vowel {
    return s === "A" || s === "E" || s === "I" || s === "O" || s === "U" || s === "Y" || s === "Ë";
  }

  function asVowelArray2(v: unknown): import("../telemetry/types").Vowel[] | null {
    if (!Array.isArray(v)) return null;
    const out: import("../telemetry/types").Vowel[] = [];
    for (const x of v) {
      const s = asString(x);
      if (!s) return null;
      const up = s.toUpperCase();
      if (!isVowelSymbol(up)) return null;
      out.push(up);
    }
    return out;
  }
// ----------------------- malformed-aware array extraction -----------------------

function pomStringListFromEvidenceField(
  parent: Record<string, unknown> | null,
  field: "normalizationSteps" | "ops" | "notes" | "signals"
): PresentOrMissing<string[]> {
  if (!parent) return missing("not_emitted", `evidence.${field}`);
  if (!(field in parent)) return missing("not_emitted", `evidence.${field}`);

  const v = parent[field];
  if (v == null) return missing("not_emitted", `evidence.${field}`);
  if (!Array.isArray(v)) return missing("malformed", `evidence.${field} expected array`);

  const mapped =
    field === "normalizationSteps"
      ? v.map((x: unknown) => formatNormalizationStep(x))
      : v.map((x: unknown) => formatEvidenceItem(x));

  return present(mapped);
}

export function adaptComparisonSourceResultToTelemetryVMV0_1(raw: unknown): TelemetryViewModel {
  return adaptAnalysisToTelemetryVM(raw);
}
