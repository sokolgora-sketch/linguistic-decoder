import { NextResponse } from "next/server";
import { z } from "zod";

import {
  GET_REQUEST_TARGET_MAX_UTF8_BYTES_V0_1,
  POST_BODY_MAX_UTF8_BYTES_V0_1,
  readBoundedRequestBodyV0_1,
  readPublicBetaModeV0_1,
  requestTargetUtf8ByteLengthV0_1,
  validateAnalyzeInputSizesV0_1,
  type AnalyzeInputSizeFailureReasonV0_1,
} from "@/shared/openInstrument/publicBetaSafety.v0_1";
import {
  publicBetaInvalidConfigurationResponseV0_1,
  publicBetaRequestTooLargeResponseV0_1,
} from "@/lib/publicBetaRouteGuard.v0_1";

import { runAnalysisDeterministic } from "@/lib/runAnalysisDeterministic";
import type { Alphabet } from "@/shared/analysisResult.v1";
import { enginePayloadToAnalysisResult } from "@/shared/analysisAdapter";
import { computeMath7ForResult } from "@/engine/math7";
import { discoverStructuralHypothesesV0_1 } from "@/shared/structuralHypothesisDiscovery.v0_1";
import {
  buildSemanticAlignmentContextV0_1,
} from "@/shared/openInstrument/semanticAlignment.v0_1";
import {
  runSemanticAlignmentProposalV0_1,
} from "@/shared/orchestrator/semanticAlignmentProposal.v0_1";
import { adaptAnalyzeV1ToUI } from "@/shared/analyzeV1Adapter";
import { buildEvidencePackageFromVM } from "@/ui/telemetry/buildEvidencePackageFromVM";
import { backfillEvidencePackageSignalsCountV01 } from "./evidencePackage.signalsCount.backfill.v0.1";
import {
  investigateAutomaticFunctionalExplorationV0_1,
  isAutomaticFunctionalExplorationSelectedV0_1,
} from "@/shared/orchestrator/automaticFunctionalExplorationServerOnly.v0_1";
import { runAutomaticFunctionalCandidateProposalV0_1 } from "@/shared/orchestrator/automaticFunctionalCandidateProposal.v0.1";
import { verifyAutomaticFunctionalProposalV0_1 } from "@/shared/verifier/verifyAutomaticFunctionalProposal.v0.1";
import {
  runAutomaticCarrierPronunciationV0_1,
} from "@/shared/orchestrator/automaticCarrierPronunciation.v0.1";
import {
  buildFunctionalVoiceNormalizationV0_1,
} from "@/shared/openInstrument/functionalVoiceNormalization.v0.1";
import { toAnalyzeWordResultV1Contract } from "@/shared/analyzeWordResult.v1.contract";
import { buildAnalysisStatusV0_1 } from "@/shared/analysisStatus.v0_1";
import { ensurePrimaryAndCandidatePaths } from "@/shared/ensurePaths";
import { extractCarrierVoicesFromIpaV0_1 } from "@/shared/vowels/extractCarrierVoicesFromIpa.v0.1";
import {
  normalizeEvidencePackagePathV0_1,
  selectEvidencePackageFunctionalPathV0_1,
} from "@/shared/evidencePackageFunctionalPath.v0_1";
// ✅ Contract guard
import { AnalyzeWordResultV1ContractSchema } from "@/shared/analyzeWordResult.v1.contract";

// ✅ Heart Instrument v1 (stable sub-object)
import { buildHeartInstrumentV1 } from "@/v1/heartInstrument.v1";
import { projectDoctrineReadingV1 } from "@/shared/openInstrument/doctrineReadingContract.v1";
import {
  buildMotivationEngineDiscoveryServerOnlyV0_1,
  lookupEnglishTargetSenseServerOnlyV0_1,
  projectMotivationEngineDiscoverySourceFamiliesV0_1,
} from "@/shared/openInstrument/motivationEngineDiscoveryServerOnly.v0_1";
import {
  buildMotivationEngineDiscoveryV0_1,
} from "@/shared/openInstrument/motivationEngineDiscovery.v0_1";
import {
  bindNativeLexicalTargetSenseV0_1,
  buildNativeLexicalTargetSenseAlternativesV0_1,
  buildNativeLexicalTargetSenseResultV0_1,
} from "@/shared/openInstrument/nativeLexicalSenseBinding.v0_1";
import {
  buildFunctionalMotivationInterpretationV0_2,
} from "@/shared/openInstrument/functionalMotivationInterpretation.v0_2";
import {
  migrateFunctionalMotivationInterpretationV0_2ToV0_3,
} from "@/shared/openInstrument/functionalMotivationInterpretation.v0_3";
import { buildAnalysisStatusV0_2 } from "@/shared/analysisStatus.v0_2";
import { toAnalyzeWordResultV2Contract } from "@/shared/analyzeWordResult.v2.contract";

const BodySchema = z
  .object({
    word: z.string().min(1).refine((value) => value.trim().length > 0),
    mode: z.string().optional(),
    alphabet: z.string().optional(),
    ipa: z.string().optional(),
    language: z.string().optional(),
    providerExecution: z.string().optional(),
    albanianSourceRecordId: z.unknown().optional(),
    // Named extensions remain permissive; route-level guards preserve legacy behavior.
    targetSenseId: z.unknown().optional(),
    targetSenseLabel: z.unknown().optional(),
    targetLexicalSenseId: z.unknown().optional(),
    targetLexicalGloss: z.unknown().optional(),
    opts: z.union([
      z
        .object({
          brainCandidatesSeedFallback: z.unknown().optional(),
          seedBrainCandidates: z.unknown().optional(),
        })
        .passthrough(),
      z.unknown(),
    ]).optional(),
  })
  .passthrough();

type AnalyzeV1Mode = "strict" | "open";
type AnalyzeV1ProviderExecution = "automatic" | "disabled";

type AnalyzeV1InvalidRequestReasonV0_1 =
  | "MALFORMED_JSON"
  | "INVALID_REQUEST_BODY"
  | "MISSING_WORD"
  | "INVALID_MODE"
  | "INVALID_ALPHABET"
  | "INVALID_PROVIDER_EXECUTION"
  | "INVALID_ALBANIAN_SOURCE_RECORD_ID"
  | "DUPLICATE_ALBANIAN_SOURCE_RECORD_ID"
  | "ALBANIAN_SOURCE_RECORD_SELECTOR_REQUIRES_ALBANIAN_INPUT"
  | "INVALID_TARGET_LEXICAL_SENSE_ID"
  | "INVALID_TARGET_LEXICAL_GLOSS"
  | "DUPLICATE_TARGET_LEXICAL_SENSE_ID"
  | "DUPLICATE_TARGET_LEXICAL_GLOSS"
  | "TARGET_LEXICAL_GLOSS_REQUIRES_SENSE_ID"
  | "CONFLICTING_TARGET_SENSE_SELECTION"
  | "TARGET_LEXICAL_SENSE_NOT_FOUND"
  | "TARGET_LEXICAL_GLOSS_NOT_FOUND"
  | "TARGET_LEXICAL_SENSE_LOOKUP_UNAVAILABLE"
  | "TARGET_LEXICAL_SENSE_REQUIRES_ENGLISH_INPUT"
  | "REQUEST_TOO_LARGE"
  | AnalyzeInputSizeFailureReasonV0_1;

function invalidRequestResponseV0_1(
  error: string,
  reason: AnalyzeV1InvalidRequestReasonV0_1,
) {
  return NextResponse.json({ error, reason }, { status: 400 });
}

function isValidAlbanianSourceRecordIdInputV0_1(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= 512 &&
    value.trim() === value && !/[\u0000-\u001f\u007f]/u.test(value);
}

function isValidTargetLexicalSenseIdV0_1(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= 2048 &&
    value.trim() === value && value.normalize("NFC") === value &&
    !/[\u0000-\u001f\u007f]/u.test(value);
}

function isValidTargetLexicalGlossV0_1(value: unknown): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= 4096 &&
    value.trim() === value && value.normalize("NFC") === value &&
    !/[\u0000-\u001f\u007f]/u.test(value);
}

type NativeTargetSenseSelectionInputV0_1 =
  | Readonly<{ ok: true; senseId?: string; gloss?: string }>
  | Readonly<{
      ok: false;
      reason:
        | "INVALID_TARGET_LEXICAL_SENSE_ID"
        | "INVALID_TARGET_LEXICAL_GLOSS"
        | "TARGET_LEXICAL_GLOSS_REQUIRES_SENSE_ID"
        | "CONFLICTING_TARGET_SENSE_SELECTION";
    }>;

function validateNativeTargetSenseSelectionInputV0_1(input: Readonly<{
  senseId: unknown;
  gloss: unknown;
  legacySenseId: unknown;
  legacySenseLabel: unknown;
}>): NativeTargetSenseSelectionInputV0_1 {
  if (input.senseId !== undefined && !isValidTargetLexicalSenseIdV0_1(input.senseId)) {
    return Object.freeze({ ok: false, reason: "INVALID_TARGET_LEXICAL_SENSE_ID" });
  }
  if (input.gloss !== undefined && !isValidTargetLexicalGlossV0_1(input.gloss)) {
    return Object.freeze({ ok: false, reason: "INVALID_TARGET_LEXICAL_GLOSS" });
  }
  if (input.gloss !== undefined && input.senseId === undefined) {
    return Object.freeze({ ok: false, reason: "TARGET_LEXICAL_GLOSS_REQUIRES_SENSE_ID" });
  }
  const hasLegacySense = [input.legacySenseId, input.legacySenseLabel].some(
    (value) => typeof value === "string" && value.trim().length > 0,
  );
  if (input.senseId !== undefined && hasLegacySense) {
    return Object.freeze({ ok: false, reason: "CONFLICTING_TARGET_SENSE_SELECTION" });
  }
  return Object.freeze({
    ok: true,
    ...(typeof input.senseId === "string" ? { senseId: input.senseId } : {}),
    ...(typeof input.gloss === "string" ? { gloss: input.gloss } : {}),
  });
}

function isAlbanianSourceRecordSelectionInputV0_1(
  language: unknown,
  alphabet: unknown,
): boolean {
  const normalizedLanguage = typeof language === "string"
    ? language.normalize("NFC").trim().toLocaleLowerCase("en-US")
    : "";
  const normalizedAlphabet = typeof alphabet === "string"
    ? alphabet.normalize("NFC").trim().toLocaleLowerCase("en-US")
    : "";
  const hasAlbanianLanguage = normalizedLanguage === "sq" || normalizedLanguage === "albanian";
  const hasAlbanianProfile = normalizedAlphabet === "albanian";
  const languageIsCompatible = !normalizedLanguage || hasAlbanianLanguage;
  // Generic Latin and Auto are compatible with Albanian; other named profiles are not.
  const alphabetIsCompatible = !normalizedAlphabet ||
    normalizedAlphabet === "auto" || normalizedAlphabet === "albanian" || normalizedAlphabet === "latin";

  return languageIsCompatible && alphabetIsCompatible &&
    (hasAlbanianLanguage || hasAlbanianProfile);
}

function hasDuplicateTopLevelJsonPropertyV0_1(
  json: string,
  propertyName: string,
): boolean {
  let cursor = 0;
  const skipWhitespace = () => {
    while (/\s/u.test(json[cursor] ?? "")) cursor += 1;
  };

  skipWhitespace();
  if (json[cursor] !== "{") return false;
  cursor += 1;
  let found = false;

  while (cursor < json.length) {
    skipWhitespace();
    if (json[cursor] === "}") return false;
    if (json[cursor] !== '"') return false;

    const keyStart = cursor;
    cursor += 1;
    while (cursor < json.length) {
      if (json[cursor] === "\\") {
        cursor += 2;
      } else if (json[cursor] === '"') {
        cursor += 1;
        break;
      } else {
        cursor += 1;
      }
    }

    let key: unknown;
    try {
      key = JSON.parse(json.slice(keyStart, cursor));
    } catch {
      return false;
    }
    skipWhitespace();
    if (json[cursor] !== ":") return false;
    cursor += 1;
    if (key === propertyName) {
      if (found) return true;
      found = true;
    }

    let nesting = 0;
    let inString = false;
    while (cursor < json.length) {
      const char = json[cursor];
      if (inString) {
        if (char === "\\") {
          cursor += 2;
          continue;
        }
        if (char === '"') inString = false;
      } else if (char === '"') {
        inString = true;
      } else if (char === "{" || char === "[") {
        nesting += 1;
      } else if (char === "}" || char === "]") {
        if (nesting === 0) break;
        nesting -= 1;
      } else if (char === "," && nesting === 0) {
        break;
      }
      cursor += 1;
    }

    if (json[cursor] === ",") {
      cursor += 1;
      continue;
    }
    return false;
  }

  return false;
}

function classifyPostBodyFailureV0_1(
  body: unknown,
): AnalyzeV1InvalidRequestReasonV0_1 {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "INVALID_REQUEST_BODY";
  }

  const rawWord = (body as Record<string, unknown>).word;
  if (
    rawWord === undefined ||
    (typeof rawWord === "string" && rawWord.trim().length === 0)
  ) {
    return "MISSING_WORD";
  }

  return "INVALID_REQUEST_BODY";
}

type NormalizedModeV0_1 =
  | { ok: true; value: AnalyzeV1Mode | undefined }
  | { ok: false };

function normalizeModeV0_1(value: unknown): NormalizedModeV0_1 {
  if (value === undefined) return { ok: true, value: undefined };
  if (typeof value !== "string") return { ok: false };

  const normalized = value.trim();
  if (!normalized) return { ok: true, value: undefined };
  if (normalized === "strict" || normalized === "open") {
    return { ok: true, value: normalized };
  }

  return { ok: false };
}

type NormalizedProviderExecutionV0_1 =
  | { ok: true; value: AnalyzeV1ProviderExecution }
  | { ok: false };

function normalizeProviderExecutionV0_1(
  value: unknown,
): NormalizedProviderExecutionV0_1 {
  if (value === undefined || value === null) {
    return { ok: true, value: "automatic" };
  }
  if (typeof value !== "string") return { ok: false };

  const normalized = value.trim();
  if (!normalized) return { ok: true, value: "automatic" };
  if (normalized === "automatic" || normalized === "disabled") {
    return { ok: true, value: normalized };
  }

  return { ok: false };
}

const CANONICAL_ALPHABETS_V0_1 = new Set<Alphabet>([
  "auto",
  "albanian",
  "latin",
  "sanskrit",
  "ancient_greek",
  "pie",
  "turkish",
  "german",
]);

type NormalizedAlphabetV0_1 =
  | { ok: true; value: Alphabet | undefined }
  | { ok: false };

function normalizeAlphabetV0_1(value: unknown): NormalizedAlphabetV0_1 {
  if (value === undefined) return { ok: true, value: undefined };
  if (typeof value !== "string") return { ok: false };

  const normalized = value.trim();
  if (!normalized) return { ok: true, value: undefined };
  if (CANONICAL_ALPHABETS_V0_1.has(normalized as Alphabet)) {
    return { ok: true, value: normalized as Alphabet };
  }

  return { ok: false };
}

const ALBANIAN_INPUT_MARKERS_V0_1 = new Set(["sq", "albanian"]);

function isAlbanianAnalysisInputV0_1(input: {
  language: string;
  alphabet: string;
}): boolean {
  return [input.language, input.alphabet].some((value) =>
    ALBANIAN_INPUT_MARKERS_V0_1.has(
      value.normalize("NFC").trim().toLocaleLowerCase("en-US"),
    ),
  );
}

function deriveTargetSenseIdV0_1(label: string): string {
  const normalized = label.normalize("NFKC").trim().toLocaleLowerCase("en-US");
  const slug = normalized
    .replace(/[^\p{L}\p{N}]+/gu, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 80);

  return slug ? `user_sense_${slug}` : "";
}

async function buildSemanticAlignmentMapV0_1(input: {
  word: string;
  targetSenseId: string;
  targetSenseLabel: string;
  providerExecution: AnalyzeV1ProviderExecution;
}): Promise<Record<string, unknown>> {
  if (
    input.providerExecution === "disabled" ||
    !input.targetSenseId ||
    !input.targetSenseLabel
  ) return {};

  const assessments: Record<string, unknown> = {};
  for (const structuralHypothesis of discoverStructuralHypothesesV0_1(input.word)) {
    const context = buildSemanticAlignmentContextV0_1({
      targetWord: input.word,
      targetSenseId: input.targetSenseId,
      targetSenseLabel: input.targetSenseLabel,
      structuralHypothesis,
    });
    if (!context.ok) continue;

    const proposal = await runSemanticAlignmentProposalV0_1(context.context);
    assessments[structuralHypothesis.hypothesisId] = proposal.assessment;
  }
  return assessments;
}

function applyDevOriginClaimGates(reqUrl?: string): boolean | null {
  if (process.env.NODE_ENV === "production") return null;
  if (!reqUrl) return null;

  try {
    const url = new URL(reqUrl, "http://localhost");
    const ocg = url.searchParams.get("ocg");

    if (ocg === "1") return true;
    if (ocg === "0") return false;
  } catch (_e) {
    return null;
  }

  return null;
}

 // --- EvidencePackage helpers (server-safe) ---
  type BuildTelemetryVmForEvidencePackageParams = {
    word: string;
    mode: unknown;
    out: unknown;
    heartInstrumentV1: unknown;
  };

function vowelToIndex1(v: unknown): number | null {
  switch (String(v)) {
    case "A": return 1;
    case "E": return 2;
    case "I": return 3;
    case "O": return 4;
    case "U": return 5;
    case "Y": return 6;
    case "Ë": return 7;
    default: return null;
  }
}

function vowelToRingIndex(v: unknown): number | null {
  // rings: O=0; I/U=1; E/Y=2; A/Ë=3
  switch (String(v)) {
    case "O": return 0;
    case "I":
    case "U": return 1;
    case "E":
    case "Y": return 2;
    case "A":
    case "Ë": return 3;
    default: return null;
  }
}

function driftFrom(indices1: unknown): "mostly_increasing"|"mostly_decreasing"|"mixed"|"static" {
  if (!Array.isArray(indices1) || indices1.length <= 1) return "static";
  let inc = 0, dec = 0;
  for (let i = 1; i < indices1.length; i++) {
    if (indices1[i] > indices1[i-1]) inc++;
    else if (indices1[i] < indices1[i-1]) dec++;
  }
  if (inc === 0 && dec === 0) return "static";
  if (inc > dec) return "mostly_increasing";
  if (dec > inc) return "mostly_decreasing";
  return "mixed";
}

function sectionFromVowels(vowels: unknown) {
  const v = Array.isArray(vowels) ? vowels : [];
  const indices1 = v.map(vowelToIndex1).filter((x) => typeof x === "number");
  const ringIndex = v.map(vowelToRingIndex).filter((x) => typeof x === "number");
  const crossesCenter = indices1.includes(4);
  const last = indices1.length ? indices1[indices1.length - 1] : null;
  const endsOnE = last === 2;
  const endsOnË = last === 7;
  const drift = driftFrom(indices1);
  return { indices1, ringIndex, crossesCenter, endsOnE, endsOnË, drift };
}

function buildSpectrumVM(surfaceVowels: unknown, functionalVowels: unknown) {
  const surface = sectionFromVowels(surfaceVowels);
  const functional = sectionFromVowels(functionalVowels);

  const delta = {
    surfaceIndices1: surface.indices1,
    functionalIndices1: functional.indices1,
    surfaceRings: surface.ringIndex,
    functionalRings: functional.ringIndex,
  };

  return {
    surface: { kind: "present", value: surface },
    functional: { kind: "present", value: functional },
    delta,
  };
}

function applyCanonicalSpokenVoicePathV0_1(
  payload: any,
  canonicalSpokenVoicePath: readonly string[] | null,
): any {
  const voicePath = canonicalSpokenVoicePath ? [...canonicalSpokenVoicePath] : [];
  const basePrimaryPath =
    payload?.primaryPath && typeof payload.primaryPath === "object"
      ? payload.primaryPath
      : {};

  return {
    ...payload,
    primaryPath: {
      ...basePrimaryPath,
      voicePath,
      ringPath: voicePath
        .map(vowelToRingIndex)
        .filter((value): value is number => value !== null),
      // The legacy engine's level path describes the orthographic solve and
      // cannot be reused as a spoken-pronunciation claim.
      levelPath: [],
      ops: ["spoken_pronunciation"],
    },
  };
}

function applyCanonicalSpokenVoiceAnalysisV0_1(
  result: any,
  canonicalSpokenVoicePath: readonly string[] | null,
): any {
  if (
    !result ||
    typeof result !== "object" ||
    typeof result.word !== "string" ||
    typeof result.sanitized !== "string" ||
    typeof result.engineVersion !== "string" ||
    typeof result.mode !== "string" ||
    typeof result.alphabet !== "string"
  ) {
    return result;
  }

  const voicePath = canonicalSpokenVoicePath
    ? [...canonicalSpokenVoicePath]
    : [];
  const spokenPayload = applyCanonicalSpokenVoicePathV0_1(
    {
      ...(result ?? {}),
      primaryPath: {
        voicePath,
        ringPath: voicePath
          .map(vowelToRingIndex)
          .filter((value): value is number => value !== null),
        levelPath: [],
        ops: ["spoken_pronunciation"],
      },
    },
    voicePath,
  );
  const spokenMath7 = computeMath7ForResult(spokenPayload);

  return {
    ...result,
    ...(voicePath.length > 0
      ? {
          primaryPath: {
            voicePath: voicePath.join("-"),
            ringPath: spokenPayload.primaryPath.ringPath.join("-"),
            levelPath: "",
          },
        }
      : { primaryPath: undefined }),
    heart: {
      ...(result?.heart ?? {}),
      math7: spokenMath7,
      principlePath: spokenMath7.primary.principlesPath,
    },
  };
}

function buildTelemetryVmForEvidencePackage(params: BuildTelemetryVmForEvidencePackageParams): any {
  const { word, mode, out, heartInstrumentV1 } = params;


  const outAny: any = out as any;
  const heartAny: any = heartInstrumentV1 as any;
  const surfaceVowels =
    Array.isArray(
      heartAny?.surfaceVowels,
    )
      ? heartAny.surfaceVowels
      : null;

  const detectedVowels =
    Array.isArray(
      outAny?.primaryPath?.voicePath,
    )
      ? outAny.primaryPath.voicePath
      : Array.isArray(
            outAny?.heart?.math7
              ?.primary?.vowels,
          )
        ? outAny.heart.math7
            .primary.vowels
        : null;

  const functionalRoot0 =
    Array.isArray(
      outAny?.deepRoot
        ?.functionalRoots,
    ) &&
    outAny.deepRoot
      .functionalRoots.length > 0
      ? outAny.deepRoot
          .functionalRoots[0]
      : null;

  const emittedFunctionalPath =
    Array.isArray(
      outAny?.heart?.math7
        ?.primary?.vowels,
    )
      ? outAny.heart.math7
          .primary.vowels
      : outAny?.primaryPath
          ?.voicePath;

  const deepRootFunctionalVowels =
    normalizeEvidencePackagePathV0_1(
      functionalRoot0?.vowelPath ??
      functionalRoot0?.vowel_path,
    );

  const functionalNormalization =
    outAny?.functionalVoiceNormalizationV0_1 &&
    typeof outAny.functionalVoiceNormalizationV0_1 ===
      "object" &&
    !Array.isArray(
      outAny.functionalVoiceNormalizationV0_1,
    )
      ? outAny.functionalVoiceNormalizationV0_1
      : null;

  const automaticCarrierPronunciation =
    outAny?.automaticCarrierPronunciationV0_1 &&
    typeof outAny.automaticCarrierPronunciationV0_1 ===
      "object" &&
    !Array.isArray(
      outAny.automaticCarrierPronunciationV0_1,
    )
      ? outAny.automaticCarrierPronunciationV0_1
      : null;

  const sliceGFunctionalVowels =
    normalizeEvidencePackagePathV0_1(
      functionalNormalization?.functionalPath,
    );

  const modernFunctionalAuthorityPresent =
    functionalNormalization !== null ||
    (
      automaticCarrierPronunciation !== null &&
      (
        automaticCarrierPronunciation.attempted ===
          true ||
        automaticCarrierPronunciation.status ===
          "manual_ipa"
      )
    );

  const legacyFunctionalVowels =
    selectEvidencePackageFunctionalPathV0_1({
      deepRootPath: null,
      emittedFunctionalPath,
      detectedPath:
        detectedVowels,
    });

  const functionalVowels =
    deepRootFunctionalVowels ??
    sliceGFunctionalVowels ??
    (
      modernFunctionalAuthorityPresent
        ? null
        : legacyFunctionalVowels
    );

  const spectrum =
    buildSpectrumVM(
      surfaceVowels,
      functionalVowels,
    );

  return {
    wordShown: String(word ?? ""),
    engineVersion: String(outAny?.engineVersion ?? ""),
    mode: String(mode ?? ""),
    signals: [],
    readout: {
      word: String(word ?? ""),
      normalizedWord: String(outAny?.sanitized ?? word ?? ""),
      voicePath:
        Array.isArray(detectedVowels)
          ? detectedVowels
          : [],
      voicePathSurface:
        Array.isArray(surfaceVowels)
          ? surfaceVowels
          : [],
      voicePathFunctional:
        Array.isArray(functionalVowels)
          ? functionalVowels
          : [],
      voicePathDelta:
        Array.isArray(surfaceVowels) &&
        Array.isArray(functionalVowels)
          ? surfaceVowels.join("") ===
            functionalVowels.join("")
            ? "MATCH"
            : "DIVERGE"
          : "",
      // IMPORTANT: instrument currently renders spectrum from readout
      sevenPrinciplesSpectrum: spectrum,
    },
    // ALSO expose top-level for future callers
    sevenPrinciplesSpectrum: spectrum,
  };
}

function refreshEvidencePackageAfterFunctionalNormalizationV0_1(
  params: {
    final: any;
    word: string;
    mode: unknown;
    heartInstrumentV1: unknown;
  },
): void {
  const {
    final,
    word,
    mode,
    heartInstrumentV1,
  } = params;

  if (
    !final ||
    typeof final !== "object"
  ) {
    return;
  }

  try {
    const telemetryVm =
      buildTelemetryVmForEvidencePackage({
        word,
        mode,
        out: final,
        heartInstrumentV1,
      });

    const finalPhoneticIpa =
      final.phoneticIpaV0_1 &&
      typeof final.phoneticIpaV0_1 ===
        "object" &&
      !Array.isArray(
        final.phoneticIpaV0_1,
      )
        ? final.phoneticIpaV0_1
        : null;

    if (
      finalPhoneticIpa &&
      telemetryVm &&
      typeof telemetryVm === "object"
    ) {
      telemetryVm.readout =
        telemetryVm.readout ?? {};

      telemetryVm
        .readout
        .phoneticIpaV0_1 = {
          kind: "present",
          value: finalPhoneticIpa,
        };
    }

    const previousPackage =
      final.evidencePackage &&
      typeof final.evidencePackage ===
        "object" &&
      !Array.isArray(
        final.evidencePackage,
      )
        ? final.evidencePackage
        : null;

    const refreshedPackage =
      buildEvidencePackageFromVM(
        telemetryVm,
        {
          ledgerModel:
            previousPackage?.ledger ??
            undefined,
        },
      );

    if (
      refreshedPackage
        .sevenPrinciplesSpectrum ===
      undefined
    ) {
      refreshedPackage
        .sevenPrinciplesSpectrum =
        telemetryVm
          ?.sevenPrinciplesSpectrum ??
        telemetryVm
          ?.readout
          ?.sevenPrinciplesSpectrum ??
        null;
    }

    const signalsCount =
      Array.isArray(
        final
          ?.evidence
          ?.signals,
      )
        ? final
            .evidence
            .signals
            .length
        : undefined;

    backfillEvidencePackageSignalsCountV01({
      evidencePackage:
        refreshedPackage,
      finalEvidenceSignalsLen:
        signalsCount,
    });

    final.evidencePackage =
      refreshedPackage;
  } catch (_e) {
    // EvidencePackage is optional.
    // Preserve the earlier package if refresh fails.
  }
}

function buildEvidenceV1FromPayload(payload: any) {
  const voicePath = Array.isArray(payload?.primaryPath?.voicePath)
    ? [...payload.primaryPath.voicePath]
    : [];
  const ringPath = Array.isArray(payload?.primaryPath?.ringPath)
    ? [...payload.primaryPath.ringPath]
    : [];
  const levelPath = Array.isArray(payload?.primaryPath?.levelPath)
    ? [...payload.primaryPath.levelPath]
    : [];
  const ops = Array.isArray(payload?.primaryPath?.ops) ? [...payload.primaryPath.ops] : [];

  const sig = new Set<string>(Array.isArray(payload?.signals) ? payload.signals : []);
  sig.add("EVIDENCE_V1");
  sig.delete("EVIDENCE_MISSING_FALLBACK");

  const math7 =
    payload?.math7 ??
    payload?.math7Summary ??
    payload?.primaryPath?.math7 ??
    payload?.data?.math7 ??
    payload?.engine?.math7 ??
    payload?.heart?.math7 ??
    payload?.raw?.heart?.math7 ??
    null;

  const solveMs =
    payload?.solveMs ??
    payload?.data?.solveMs ??
    payload?.engine?.solveMs ??
    null;

  return {
    basis: String(payload?.word ?? ""),
    surfaceVowels: voicePath,
    ringPath,
    levelPath,
    ops,
    math7,
    solveMs,
    cacheHit: payload?.cacheHit ?? null,
    recomputed: payload?.recomputed ?? null,
    normalizationSteps: [],
    notes: [],
    signals: Array.from(sig),
  };
}
function backfillEvidenceMath7(params: {
  evidence: any;
  ensured: any;
  out: any;
  heartInstrumentV1?: any;
}) {
  const { evidence, ensured, out, heartInstrumentV1 } = params;

  const math7 =
    evidence?.math7 ??
    ensured?.heart?.math7 ??
    ensured?.raw?.heart?.math7 ??
    out?.heart?.math7 ??
    out?.raw?.heart?.math7 ??
    heartInstrumentV1?.math7 ??
    null;

  if (math7 != null && evidence?.math7 == null) {
    evidence.math7 = math7;
    evidence.signals = Array.isArray(evidence.signals) ? evidence.signals : [];
    if (!evidence.signals.includes("EVIDENCE_MATH7_BACKFILL")) {
      evidence.signals.push("EVIDENCE_MATH7_BACKFILL");
    }
  }

  return evidence;
}

function safeJsonPreview(value: unknown, maxChars = 6000) {
  try {
    const seen = new WeakSet<object>();
    const json = JSON.stringify(
      value,
      (_k, v) => {
        if (typeof v === "bigint") return String(v);
        if (typeof v === "object" && v !== null) {
          if (seen.has(v)) return "[Circular]";
          seen.add(v);
        }
        return v;
      },
      2
    );
    if (!json) return null;
    return json.length > maxChars ? json.slice(0, maxChars) + "…[truncated]" : json;
  } catch (e: any) {
    try {
      const msg = String(e?.message ?? e);
      return msg.length > 500 ? msg.slice(0, 500) + "…[truncated]" : msg;
    } catch {
      return "[unserializable]";
    }
  }
}

function isProductionEnvironment() {
  return process.env.NODE_ENV === "production";
}

function logInternalFailure(params: {
  kind: "contract" | "orchestration";
  message?: string;
  issues?: unknown;
  out?: unknown;
  details?: string;
}) {
  try {
    console.error("[analyze-v1] internal failure", {
      kind: params.kind,
      ...(params.message !== undefined ? { message: params.message } : {}),
      ...(params.issues !== undefined
        ? { issues: safeJsonPreview(params.issues, 2000) }
        : {}),
      ...(params.out !== undefined
        ? { outPreview: safeJsonPreview(params.out) }
        : {}),
      ...(params.details !== undefined ? { details: params.details } : {}),
    });
  } catch {
    // Diagnostics must never change the failure response.
  }
}

function genericInternalFailureResponse() {
  return NextResponse.json(
    { error: "Internal server error" },
    { status: 500 },
  );
}

function contractFailResponse(params: { message: string; issues?: unknown; out?: unknown }) {
  const diagnosticBody = {
    error: "analyze-v1 contract failure",
    message: params.message,
    issues: params.issues ?? null,
    responseContractVersion: "open-instrument.analyze-word-result.v2",
  };

  logInternalFailure({
    kind: "contract",
    message: params.message,
    issues: params.issues,
    out: params.out,
  });

  if (isProductionEnvironment()) return genericInternalFailureResponse();

  return NextResponse.json(diagnosticBody, { status: 500 });
}

function analyzeV2JsonResponse(payload: unknown, deprecatedAlias: boolean): NextResponse {
  const response = NextResponse.json(payload);
  response.headers.set(
    "X-Analyze-Response-Contract",
    "open-instrument.analyze-word-result.v2",
  );
  if (deprecatedAlias) {
    response.headers.set("Deprecation", "true");
    response.headers.set("Link", '</api/analyze-v2>; rel="successor-version"');
  }
  return response;
}


function hasDeepRootFunctionalPathV0_1(
  final: any,
): boolean {
  if (
    !final ||
    typeof final !== "object"
  ) {
    return false;
  }

  const deepRoot =
    final.deepRoot &&
    typeof final.deepRoot === "object"
      ? final.deepRoot
      : null;

  const roots =
    deepRoot &&
    Array.isArray(
      deepRoot.functionalRoots,
    )
      ? deepRoot.functionalRoots
      : [];

  return roots.some(
    (row: unknown) => {
      if (
        !row ||
        typeof row !== "object" ||
        Array.isArray(row)
      ) {
        return false;
      }

      const record =
        row as
          Record<string, unknown>;

      const value =
        record["vowelPath"] ??
        record["vowel_path"];

      if (
        Array.isArray(value)
      ) {
        return value.length > 0;
      }

      return (
        typeof value === "string" &&
        value.trim().length > 0
      );
    },
  );
}

async function applyAutomaticFunctionalVoiceNormalizationV0_1(
  args: {
    final: any;
    word: string;
    mode:
      | "strict"
      | "open";
    ipa:
      string;
    manualLanguageHint:
      string;
    providerExecution:
      AnalyzeV1ProviderExecution;
  },
): Promise<void> {
  const {
    final,
    word,
    mode,
    ipa,
    manualLanguageHint,
    providerExecution,
  } = args;

  if (
    !final ||
    typeof final !== "object"
  ) {
    return;
  }

  // Existing deterministic DeepRoot functional truth remains
  // the higher functional authority. Crucially, we do NOT
  // rewrite Heart/evidence to it.
  if (
    hasDeepRootFunctionalPathV0_1(
      final,
    )
  ) {
    return;
  }

  const pronunciation =
    await runAutomaticCarrierPronunciationV0_1({
      word,
      mode,
      manualIpa:
        ipa || null,
      manualLanguageHint:
        manualLanguageHint ||
        null,
      providerExecution,
    });

  // Always expose the bounded pronunciation stage result.
  //
  // Skipped states are diagnostics, not pronunciation truth.
  // Keeping them visible prevents configuration/provider
  // failures from silently looking like "the stage did not run".
  final
    .automaticCarrierPronunciationV0_1 =
    pronunciation;

  if (
    !pronunciation.ipa ||
    !pronunciation.language
  ) {
    return;
  }

  const normalization =
    buildFunctionalVoiceNormalizationV0_1({
      word,
      language:
        pronunciation.language,
      ipa:
        pronunciation.ipa,
    });

  // Separate truth channel.
  //
  // DO NOT mutate:
  // - primaryPath
  // - heart.math7.primary
  // - heartInstrumentV1
  // - evidence.surfaceVowels
  // - evidence.surfaceVowelsRaw
  // - evidence.vowelPath
  // - evidence.normalizationSteps
  final
    .functionalVoiceNormalizationV0_1 =
    normalization;
}

type AnalyzeV1OrchestrationInput = {
  word: string;
  albanianSourceRecordId?: string;
  targetLexicalSenseId?: string;
  targetLexicalGloss?: string;
  engineMode: "strict" | "open" | undefined;
  engineAlphabet: string | undefined;
  payloadMode: string;
  payloadAlphabet: string;
  includeIpaInPayload: boolean;
  evidencePackageMode: string | undefined;
  ipa: string;
  language: string;
  targetSenseId: string;
  targetSenseLabel: string;
  providerExecution: AnalyzeV1ProviderExecution;
  publicBetaDeterministicOnly: boolean;
  seedFallbackEnabled: boolean;
  gatesOn: boolean | null;
  preserveMalformedEvidencePackageFallback: boolean;
  deprecatedAlias: boolean;
};

async function runAnalyzeV1Orchestration(
  input: AnalyzeV1OrchestrationInput,
): Promise<NextResponse> {
  const {
    word,
    albanianSourceRecordId,
    targetLexicalSenseId,
    targetLexicalGloss,
    engineMode,
    engineAlphabet,
    payloadMode,
    payloadAlphabet,
    includeIpaInPayload,
    evidencePackageMode,
    ipa,
    language,
    targetSenseId,
    targetSenseLabel,
    providerExecution,
    publicBetaDeterministicOnly,
    seedFallbackEnabled,
    gatesOn,
    preserveMalformedEvidencePackageFallback,
    deprecatedAlias,
  } = input;

  try {
    const rawHeartInstrumentV1 = buildHeartInstrumentV1(word);
    const heartInstrumentV1 = isAlbanianAnalysisInputV0_1({
      language,
      alphabet: payloadAlphabet,
    }) && rawHeartInstrumentV1.spokenPronunciation.status === "defined"
      ? {
          ...rawHeartInstrumentV1,
          // CMUdict is an English spoken source. It remains available for
          // non-Albanian modes, but cannot become Albanian pronunciation
          // authority merely because the input has Albanian alphabet/profile
          // metadata. Preserve orthographic surface vowels separately.
          canonicalSpokenVoicePath: null,
          spokenPronunciation: {
            ...rawHeartInstrumentV1.spokenPronunciation,
            status: "null" as const,
            reasonCode: "PRONUNCIATION_SOURCE_UNSUPPORTED" as const,
            variants: [],
            canonicalSpokenVoicePath: null,
          },
          spokenPrinciplesPath: [],
          spokenMath7: null,
        }
      : rawHeartInstrumentV1;
    const doctrineProjection = projectDoctrineReadingV1(
      heartInstrumentV1.canonicalSpokenVoicePath,
    );
    if (!doctrineProjection.ok) {
      throw new Error(
        `doctrine reading projection rejected canonical Heart surface path: ${doctrineProjection.reasonCodes.join(",")}`,
      );
    }

    const rawPayload = await runAnalysisDeterministic(word, {
      mode: engineMode,
      alphabet: engineAlphabet,
    });
    const albanianProfileVoicePath = isAlbanianAnalysisInputV0_1({
      language,
      alphabet: payloadAlphabet,
    }) && Array.isArray((rawPayload as any)?.primaryPath?.voicePath)
      ? (rawPayload as any).primaryPath.voicePath.filter(
          (value: unknown): value is string => typeof value === "string",
        )
      : null;
    // Candidate/status authority is evaluated from the deterministic engine
    // payload exactly as before. The canonical spoken path is projected only
    // after that evaluation, so pronunciation provenance cannot change
    // reviewed/candidate authorization semantics.
    const payload = rawPayload;
    const semanticAlignmentByStructuralHypothesisId =
      await buildSemanticAlignmentMapV0_1({
        word,
        targetSenseId,
        targetSenseLabel,
        providerExecution,
      });

    // Attach request-ish inputs so downstream (OriginClaim) can see seedFallbackEnabled.
    (payload as any).inputs = {
      word,
      mode: payloadMode,
      alphabet: payloadAlphabet,
      ...(includeIpaInPayload
        ? { ipa: ipa || undefined }
        : {}),
      language: language || undefined,
      targetSenseId: targetSenseId || undefined,
      targetSenseLabel: targetSenseLabel || undefined,
      ...(Object.keys(semanticAlignmentByStructuralHypothesisId).length > 0
        ? { semanticAlignmentByStructuralHypothesisId }
        : {}),
      brainCandidatesSeedFallback: seedFallbackEnabled,
    };

    const out = applyCanonicalSpokenVoiceAnalysisV0_1(
      enginePayloadToAnalysisResult(payload),
      heartInstrumentV1.canonicalSpokenVoicePath,
    );
    const ui = adaptAnalyzeV1ToUI(out as any);

    // EvidencePackage is optional and must never break /api/analyze-v1.
    // Build it ONLY from Telemetry VM (VM-only) and swallow errors defensively.
    let evidencePackage: any = {
      version: "evidence_package.v0.1",
      sevenPrinciplesSpectrum: null,
    };
    try {
      const telemetryVm = buildTelemetryVmForEvidencePackage({
        word,
        mode: evidencePackageMode,
        out,
        heartInstrumentV1,
      });
      const phoneticIpaForPkg = ipa
        ? extractCarrierVoicesFromIpaV0_1(ipa)
        : null;
      if (
        ipa &&
        phoneticIpaForPkg &&
        telemetryVm &&
        typeof telemetryVm === "object"
      ) {
        (telemetryVm as any).readout =
          (telemetryVm as any).readout ?? {};
        (telemetryVm as any).readout.phoneticIpaV0_1 = {
          kind: "present",
          value: {
            ipa,
            voices: (phoneticIpaForPkg as any).voices,
          },
        };
      }

      evidencePackage = buildEvidencePackageFromVM(telemetryVm as any, {
        ledgerModel: (ui as any)?.ledgerModel ?? undefined,
      });

      // Backfill: ensure sevenPrinciplesSpectrum is always present (null allowed)
      if (
        (evidencePackage as any)?.sevenPrinciplesSpectrum ===
        undefined
      ) {
        const tvm: any = telemetryVm as any;
        (evidencePackage as any).sevenPrinciplesSpectrum =
          tvm?.sevenPrinciplesSpectrum ??
          tvm?.readout?.sevenPrinciplesSpectrum ??
          null;
      }

      // Preserve the existing GET-only fallback for malformed adapter output.
      if (
        preserveMalformedEvidencePackageFallback &&
        (!evidencePackage || typeof evidencePackage !== "object")
      ) {
        evidencePackage = {
          version: "evidence_package.v0.1",
          sevenPrinciplesSpectrum: null,
          signals: ["EVIDENCE_PACKAGE_MALFORMED"],
        };
      }
    } catch (_e) {
      evidencePackage = {
        version: "evidence_package.v0.1",
        sevenPrinciplesSpectrum: null,
        signals: ["EVIDENCE_PACKAGE_BUILD_FAILED"],
      };
    }

    const checked = AnalyzeWordResultV1ContractSchema.safeParse(out);
    if (!checked.success) {
      return contractFailResponse({
        message: "enginePayloadToAnalysisResult produced an off-contract V1 payload",
        issues: checked.error.issues,
        out,
      });
    }

    const ensured = ensurePrimaryAndCandidatePaths(ui);
    if (!heartInstrumentV1.canonicalSpokenVoicePath) {
      // A missing bundled pronunciation is a valid Null. Do not let the
      // legacy candidate fallback recreate an orthographic primary path.
      delete (ensured as any).primaryPath;
    }
    let evidence = buildEvidenceV1FromPayload(payload);
    evidence = backfillEvidenceMath7({
      evidence,
      ensured,
      out,
      heartInstrumentV1,
    });

    // Milestone B — auditable raw vs functional vowel paths (evidence-level truth)
    //
    // Semantics (v0.1.x):
    // - evidence.surfaceVowels = authoritative detected/functional path (what the instrument uses)
    // - evidence.surfaceVowelsRaw = true raw surface (heartInstrumentV1; may differ by layer)
    // - evidence.vowelPath = functional path (duplicate for legacy readers)
    // - normalizationSteps proves SHIFT when raw != functional
    {
      const surfaceRaw = Array.isArray(
        (heartInstrumentV1 as any)?.surfaceVowels,
      )
        ? (heartInstrumentV1 as any).surfaceVowels
        : null;

      const functional = Array.isArray(
        (heartInstrumentV1 as any)?.canonicalSpokenVoicePath,
      )
        ? (heartInstrumentV1 as any).canonicalSpokenVoicePath
        : null;

      // Always emit vowelPath (null allowed)
      (evidence as any).vowelPath = functional ?? null;

      // Authoritative detected path for instrument UI/contract readers
      if (functional) (evidence as any).surfaceVowels = functional;
      else (evidence as any).surfaceVowels = null;

      // Preserve true raw surface separately (never overwrite detected)
      if (surfaceRaw) (evidence as any).surfaceVowelsRaw = surfaceRaw;

      const same =
        Array.isArray(surfaceRaw) &&
        Array.isArray(functional) &&
        surfaceRaw.length === functional.length &&
        surfaceRaw.every(
          (v: any, i: number) => String(v) === String(functional[i]),
        );

      (evidence as any).normalizationSteps =
        surfaceRaw && functional && !same
          ? [
              {
                op: "vowel_normalize",
                from: surfaceRaw.join(""),
                to: functional.join(""),
                reason: "functional_equivalence",
              },
            ]
          : [];
    }

    const finalEvidence = { ...evidence };

    let final: any = {
      ...ensured,
      rootMap: (out as any).rootMap,
      analysisStatusV0_1: (out as any).analysisStatusV0_1,
      analysisStatusV0_2: buildAnalysisStatusV0_2(out),
      originClaim: (out as any).originClaim,
      originClaimGates: { flag: "ocg", active: gatesOn },
      evidence: finalEvidence,
      raw: (ensured as any).raw
        ? { ...((ensured as any).raw as any), evidence: finalEvidence }
        : (ensured as any).raw,
      heartInstrumentV1,
      doctrineReading: doctrineProjection.doctrineReading,
    };

    // ✅ Contract check should validate ONLY the contract-picked projection
    try {
      toAnalyzeWordResultV1Contract(final);
    } catch (e: any) {
      return contractFailResponse({
        message: "final /api/analyze-v1 response failed V1 contract projection",
        issues: e?.issues ?? e?.message ?? String(e),
        out: final,
      });
    }

    const phoneticIpa = ipa
      ? extractCarrierVoicesFromIpaV0_1(ipa)
      : null;

    if (final && typeof final === "object" && ipa && phoneticIpa) {
      (final as any).phoneticIpaV0_1 = { ipa, ...phoneticIpa };
    }

    if (evidencePackage && typeof evidencePackage === "object") {
      const n = Array.isArray((final as any)?.evidence?.signals)
        ? (final as any).evidence.signals.length
        : undefined;

      backfillEvidencePackageSignalsCountV01({
        evidencePackage,
        finalEvidenceSignalsLen: n,
      });
    }
    if (final && typeof final === "object") {
      (final as any).evidencePackage = evidencePackage;
    }

    const normalizationMode =
      engineMode === "open" ? "open" : "strict";
    await applyAutomaticFunctionalVoiceNormalizationV0_1({
      final,
      word,
      mode: normalizationMode,
      ipa,
      manualLanguageHint: language,
      providerExecution,
    });

    refreshEvidencePackageAfterFunctionalNormalizationV0_1({
      final,
      word,
      mode: normalizationMode,
      heartInstrumentV1,
    });

    const exploratoryProposal = isAutomaticFunctionalExplorationSelectedV0_1(
      payloadAlphabet === "albanian" || language === "sq" || language === "albanian", providerExecution,
    );
    const automaticFunctionalProposalV0_1 =
      await runAutomaticFunctionalCandidateProposalV0_1({
        word,
        mode: normalizationMode,
        analysis: final,
        providerExecution: exploratoryProposal ? "disabled" : providerExecution,
      });

    const automaticFunctionalProposalVerificationV0_1 =
      verifyAutomaticFunctionalProposalV0_1({
        analysis: final,
        automaticProposal: automaticFunctionalProposalV0_1,
      });

    if (
      final &&
      typeof final === "object" &&
      automaticFunctionalProposalVerificationV0_1.promotedCandidates.length > 0
    ) {
      const deterministicCandidates = Array.isArray(
        (final as any).candidates,
      )
        ? (final as any).candidates
        : [];

      (final as any).candidates = [
        ...deterministicCandidates,
        ...automaticFunctionalProposalVerificationV0_1.promotedCandidates,
      ];

      // Proposal promotion happens after the deterministic analysis
      // adapter has already emitted analysisStatusV0_1.
      // Reconcile the status from the final candidate set so a
      // verified Proposed result cannot coexist with a stale Null
      // status. Reviewed evidence still wins inside the shared
      // status builder.
      (final as any).analysisStatusV0_1 = buildAnalysisStatusV0_1(
        final,
      );
      (final as any).analysisStatusV0_2 = buildAnalysisStatusV0_2(final);

      try {
        toAnalyzeWordResultV1Contract(final);
      } catch (e: any) {
        return contractFailResponse({
          message: "Slice E candidate promotion failed V1 contract projection",
          issues: e?.issues ?? e?.message ?? String(e),
          out: final,
        });
      }
    }

    if (
      final &&
      typeof final === "object" &&
      (
        automaticFunctionalProposalV0_1.attempted ||
        automaticFunctionalProposalV0_1.status ===
          "skipped_real_provider_not_ready" ||
        automaticFunctionalProposalV0_1.status ===
          "skipped_functional_path_unavailable" ||
        (
          providerExecution === "disabled" &&
          automaticFunctionalProposalV0_1.status === "skipped_disabled"
        )
      )
    ) {
      (final as any).automaticFunctionalProposalV0_1 =
        automaticFunctionalProposalV0_1;
    }

    if (
      final &&
      typeof final === "object" &&
      automaticFunctionalProposalV0_1.realProvider === true &&
      automaticFunctionalProposalV0_1.attempted === true
    ) {
      (final as any).automaticFunctionalProposalVerificationV0_1 =
        automaticFunctionalProposalVerificationV0_1;
    }

    // Additive Discovery Lab projection. This is deliberately attached after
    // the production candidate/status pipeline so exploratory source matches
    // cannot change canonical English analysis semantics or status authority.
    if (final && typeof final === "object") {
      const discoveryInputLanguage =
        language || (payloadAlphabet === "albanian"
          ? "sq"
          : heartInstrumentV1.spokenPronunciation.status === "defined"
            ? "en"
            : "unknown");
      const discoveryInputProfile =
        payloadAlphabet === "albanian"
          ? "albanian"
          : heartInstrumentV1.spokenPronunciation.sourceProfileId || payloadAlphabet;

      const discoveryInput = {
        word,
        albanianSourceRecordId,
        inputLanguage: discoveryInputLanguage,
        inputProfile: discoveryInputProfile,
        analysis: final as any,
        heart: heartInstrumentV1,
        profileDerivedVoicePath: albanianProfileVoicePath,
      };
      const isAlbanianDiscoveryInput = [discoveryInputLanguage, discoveryInputProfile].some((value) =>
        value.normalize("NFC").trim().toLocaleLowerCase("en-US") === "sq" ||
        value.normalize("NFC").trim().toLocaleLowerCase("en-US") === "albanian",
      );
      const useEstablishedProviderFreeDiscovery =
        !publicBetaDeterministicOnly && providerExecution === "disabled" && !isAlbanianDiscoveryInput;
      const discoveryResult = useEstablishedProviderFreeDiscovery
        ? {
            discovery: projectMotivationEngineDiscoverySourceFamiliesV0_1(
              buildMotivationEngineDiscoveryV0_1(discoveryInput),
            ),
            englishProvider: { status: "NOT_QUERIED" as const },
            // Exact local lexical retrieval is independent of AI execution,
            // while the pre-existing candidate-discovery path remains intact.
            targetLexicalSenseLookupV0_1: await lookupEnglishTargetSenseServerOnlyV0_1(discoveryInput),
          }
        : await buildMotivationEngineDiscoveryServerOnlyV0_1(discoveryInput);
      if (discoveryResult.englishProvider.status === "UNAVAILABLE") {
        try {
          console.warn(
            "[analyze-v1] optional English Kaikki Discovery source unavailable",
            discoveryResult.englishProvider,
          );
        } catch {
          // Optional-source diagnostics must not change the API response.
        }
      }
      (final as any).motivationDiscoveryV0_1 = discoveryResult.discovery;
      const targetLexicalSenseAlternatives = buildNativeLexicalTargetSenseAlternativesV0_1({
        inputForm: word,
        lookupStatus: discoveryResult.targetLexicalSenseLookupV0_1.status,
        sourceRecords: discoveryResult.targetLexicalSenseLookupV0_1.sourceRecords,
        reasonCode: discoveryResult.targetLexicalSenseLookupV0_1.reasonCode,
      });
      const targetLexicalSenseSelection = bindNativeLexicalTargetSenseV0_1({
        alternatives: targetLexicalSenseAlternatives,
        requestedSenseId: targetLexicalSenseId,
        requestedGloss: targetLexicalGloss,
      });
      if (targetLexicalSenseId !== undefined) {
        const selectionFailure = {
          SOURCE_LOOKUP_NOT_APPLICABLE: [
            "Target lexical-sense selection requires an English input profile.",
            "TARGET_LEXICAL_SENSE_REQUIRES_ENGLISH_INPUT",
          ],
          SOURCE_LOOKUP_UNAVAILABLE: [
            "The exact English lexical source lookup was unavailable; the source sense cannot be verified.",
            "TARGET_LEXICAL_SENSE_LOOKUP_UNAVAILABLE",
          ],
          SENSE_ID_NOT_FOUND: [
            "The selected source sense does not belong to this exact target word.",
            "TARGET_LEXICAL_SENSE_NOT_FOUND",
          ],
          GLOSS_NOT_FOUND: [
            "The selected gloss is not present in the selected source sense.",
            "TARGET_LEXICAL_GLOSS_NOT_FOUND",
          ],
        } as const;
        const failure = selectionFailure[targetLexicalSenseSelection.status as keyof typeof selectionFailure];
        if (failure) {
          return invalidRequestResponseV0_1(
            failure[0],
            failure[1],
          );
        }
      }
      (final as any).nativeLexicalTargetSensesV0_1 = buildNativeLexicalTargetSenseResultV0_1(
        targetLexicalSenseAlternatives,
        targetLexicalSenseSelection,
      );
      const interpretationTargetSense = targetLexicalSenseSelection.status === "BOUND"
        ? {
            id: targetLexicalSenseSelection.selectedSenseId as string,
            label: targetLexicalSenseSelection.selectedGloss as string,
            authority: "EXPLICIT_USER_OR_AUTHORIZED_SOURCE" as const,
          }
        : targetLexicalSenseId === undefined && targetSenseId && targetSenseLabel
          ? {
              id: targetSenseId,
              label: targetSenseLabel,
              authority: "EXPLICIT_USER_OR_AUTHORIZED_SOURCE" as const,
            }
          : null;
      const functionalMotivationInterpretationV0_2 =
        buildFunctionalMotivationInterpretationV0_2({
          discovery: discoveryResult.discovery,
          targetSense: interpretationTargetSense,
          heart: heartInstrumentV1,
        });
      (final as any).functionalMotivationInterpretationV0_2 =
        functionalMotivationInterpretationV0_2;
      (final as any).functionalMotivationInterpretationV0_3 =
        migrateFunctionalMotivationInterpretationV0_2ToV0_3(
          functionalMotivationInterpretationV0_2,
        );
      if (process.env.OPEN_INSTRUMENT_AUTO_PROPOSER_MODE === "exploratory_partial") {
        const exploration = exploratoryProposal
          ? await investigateAutomaticFunctionalExplorationV0_1(
              word, "albanianLexicalReading" in discoveryResult.discovery
                ? discoveryResult.discovery.albanianLexicalReading : undefined,
            )
          : { status: "NOT_SELECTED" as const };
        if (exploration.status === "RETAINED") {
          (final as Record<string, unknown>).automaticFunctionalExplorationV0_1 = exploration.investigation;
        }
        try {
          console.info("[analyze-v2] automatic functional exploration", exploration.status);
        } catch {
          // Diagnostics do not affect analysis.
        }
      }
    }

    const activeResponse = toAnalyzeWordResultV2Contract(final);
    return analyzeV2JsonResponse(activeResponse, deprecatedAlias);
  } catch (err: any) {
    const details = String(err?.stack ?? err?.message ?? err);
    logInternalFailure({
      kind: "orchestration",
      details,
    });

    if (isProductionEnvironment()) return genericInternalFailureResponse();

    return NextResponse.json(
      {
        error: "analyze-v1 failed",
        details,
      },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  const publicBetaMode = readPublicBetaModeV0_1();
  if (publicBetaMode.status === "INVALID") {
    return publicBetaInvalidConfigurationResponseV0_1();
  }
  const publicBetaDeterministicOnly = publicBetaMode.status === "ENABLED";
  const gatesOn = applyDevOriginClaimGates(req.url);

  let body: unknown;
  let rawBodyText: string | undefined;
  if (req.body === undefined && typeof (req as Request & { json?: unknown }).json === "function") {
    // Preserve compatibility with minimal test doubles; real Request objects
    // use the bounded byte-stream path below.
    try {
      body = await (req as Request & { json: () => Promise<unknown> }).json();
    } catch {
      return invalidRequestResponseV0_1(
        'Invalid JSON body. Expected: { word: string, mode?: "strict"|"open", alphabet?: string }',
        "MALFORMED_JSON",
      );
    }
  } else {
    const boundedBody = await readBoundedRequestBodyV0_1(
      req,
      POST_BODY_MAX_UTF8_BYTES_V0_1,
    );
    if (!boundedBody.ok) {
      return publicBetaRequestTooLargeResponseV0_1(boundedBody.reason);
    }
    try {
      rawBodyText = boundedBody.text;
      body = JSON.parse(boundedBody.text) as unknown;
    } catch {
      return invalidRequestResponseV0_1(
        'Invalid JSON body. Expected: { word: string, mode?: "strict"|"open", alphabet?: string }',
        "MALFORMED_JSON",
      );
    }
  }

  if (
    rawBodyText !== undefined &&
    hasDuplicateTopLevelJsonPropertyV0_1(rawBodyText, "albanianSourceRecordId")
  ) {
    return invalidRequestResponseV0_1(
      'Supply "albanianSourceRecordId" at most once.',
      "DUPLICATE_ALBANIAN_SOURCE_RECORD_ID",
    );
  }
  if (rawBodyText !== undefined && hasDuplicateTopLevelJsonPropertyV0_1(rawBodyText, "targetLexicalSenseId")) {
    return invalidRequestResponseV0_1('Supply "targetLexicalSenseId" at most once.', "DUPLICATE_TARGET_LEXICAL_SENSE_ID");
  }
  if (rawBodyText !== undefined && hasDuplicateTopLevelJsonPropertyV0_1(rawBodyText, "targetLexicalGloss")) {
    return invalidRequestResponseV0_1('Supply "targetLexicalGloss" at most once.', "DUPLICATE_TARGET_LEXICAL_GLOSS");
  }

  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) {
    return invalidRequestResponseV0_1(
      'Missing/invalid "word". Expected: { word: string }',
      classifyPostBodyFailureV0_1(body),
    );
  }

  const {
    word,
    mode,
    alphabet,
    ipa: ipaRaw,
    language: languageRaw,
    targetSenseId: targetSenseIdRaw,
    targetSenseLabel: targetSenseLabelRaw,
    targetLexicalSenseId: targetLexicalSenseIdRaw,
    targetLexicalGloss: targetLexicalGlossRaw,
    providerExecution: providerExecutionRaw,
    albanianSourceRecordId: albanianSourceRecordIdRaw,
  } = parsed.data;

  const nativeSelectionInput = validateNativeTargetSenseSelectionInputV0_1({
    senseId: targetLexicalSenseIdRaw,
    gloss: targetLexicalGlossRaw,
    legacySenseId: targetSenseIdRaw,
    legacySenseLabel: targetSenseLabelRaw,
  });
  if (!nativeSelectionInput.ok) {
    return invalidRequestResponseV0_1("Invalid native lexical target-sense selection.", nativeSelectionInput.reason);
  }

  if (
    albanianSourceRecordIdRaw !== undefined &&
    !isValidAlbanianSourceRecordIdInputV0_1(albanianSourceRecordIdRaw)
  ) {
    return invalidRequestResponseV0_1(
      'Invalid "albanianSourceRecordId". Expected one exact Kaikki Albanian source-record ID.',
      "INVALID_ALBANIAN_SOURCE_RECORD_ID",
    );
  }
  const albanianSourceRecordId = typeof albanianSourceRecordIdRaw === "string"
    ? albanianSourceRecordIdRaw
    : undefined;

  const inputSize = validateAnalyzeInputSizesV0_1({
    word,
    ipa: ipaRaw,
    targetSenseId: targetSenseIdRaw,
    targetSenseLabel: targetSenseLabelRaw,
    language: languageRaw,
  });
  if (!inputSize.ok) {
    return publicBetaRequestTooLargeResponseV0_1(inputSize.reason);
  }

  const ipa =
    typeof ipaRaw === "string"
      ? ipaRaw.trim()
      : "";

  const language =
    typeof languageRaw === "string"
      ? languageRaw.trim()
      : "";

  const targetSenseIdRawTrimmed =
    typeof targetSenseIdRaw === "string"
      ? targetSenseIdRaw.trim()
      : "";
  const targetSenseLabel =
    typeof targetSenseLabelRaw === "string"
      ? targetSenseLabelRaw.trim()
      : "";
  const targetSenseId =
    targetSenseIdRawTrimmed || deriveTargetSenseIdV0_1(targetSenseLabel);

  const normalizedMode = normalizeModeV0_1(mode);
  if (!normalizedMode.ok) {
    return invalidRequestResponseV0_1(
      'Invalid "mode". Expected: "strict" or "open".',
      "INVALID_MODE",
    );
  }
  const modeParsed = normalizedMode.value;

  const normalizedAlphabet = normalizeAlphabetV0_1(alphabet);
  if (!normalizedAlphabet.ok) {
    return invalidRequestResponseV0_1(
      'Invalid "alphabet". Expected one of: "auto", "albanian", "latin", "sanskrit", "ancient_greek", "pie", "turkish", "german".',
      "INVALID_ALPHABET",
    );
  }
  const alphabetParsed = normalizedAlphabet.value;

  if (
    albanianSourceRecordId !== undefined &&
    !isAlbanianSourceRecordSelectionInputV0_1(language, alphabetParsed)
  ) {
    return invalidRequestResponseV0_1(
      '"albanianSourceRecordId" requires a consistent Albanian language and alphabet profile.',
      "ALBANIAN_SOURCE_RECORD_SELECTOR_REQUIRES_ALBANIAN_INPUT",
    );
  }

  const normalizedProviderExecution = normalizeProviderExecutionV0_1(
    providerExecutionRaw,
  );
  if (!normalizedProviderExecution.ok) {
    return invalidRequestResponseV0_1(
      'Invalid "providerExecution". Expected: "automatic" or "disabled".',
      "INVALID_PROVIDER_EXECUTION",
    );
  }
  const providerExecution = publicBetaDeterministicOnly
    ? "disabled"
    : normalizedProviderExecution.value;



    // Seed fallback flag (BRAIN-0.2)
    // Accept via POST body opts (preferred) and also via query params for dev testing.
    let seedFallbackEnabled = false;
    try {
      const url = new URL(req.url, "http://localhost");
      const qSeed = url.searchParams.get("seed");
      const qSeedBrain = url.searchParams.get("seedBrainCandidates");
      const qSeedFallback = url.searchParams.get("brainCandidatesSeedFallback");
      seedFallbackEnabled =
        qSeed === "1" ||
        qSeedBrain === "1" ||
        qSeedFallback === "1";
    } catch (_e) {}

    const bodyAny: any = parsed.data as any;
    const bodyOpts: any = bodyAny?.opts && typeof bodyAny.opts === "object" ? bodyAny.opts : null;
    if (bodyOpts) {
      seedFallbackEnabled =
        !!(bodyOpts.brainCandidatesSeedFallback || bodyOpts.seedBrainCandidates) ||
        seedFallbackEnabled;
    }
  return runAnalyzeV1Orchestration({
    word,
    albanianSourceRecordId,
    targetLexicalSenseId: nativeSelectionInput.senseId,
    targetLexicalGloss: nativeSelectionInput.gloss,
    engineMode: modeParsed,
    engineAlphabet: alphabetParsed,
    payloadMode: modeParsed ?? "strict",
    payloadAlphabet: alphabetParsed ?? "auto",
    includeIpaInPayload: false,
    evidencePackageMode: modeParsed ?? "strict",
    ipa,
    language,
    targetSenseId,
    targetSenseLabel,
    providerExecution,
    publicBetaDeterministicOnly,
    seedFallbackEnabled,
    gatesOn,
    preserveMalformedEvidencePackageFallback: false,
    deprecatedAlias: new URL(req.url, "http://localhost").pathname === "/api/analyze-v1",
  });
}

export async function GET(req: Request) {
  const publicBetaMode = readPublicBetaModeV0_1();
  if (publicBetaMode.status === "INVALID") {
    return publicBetaInvalidConfigurationResponseV0_1();
  }
  const publicBetaDeterministicOnly = publicBetaMode.status === "ENABLED";
  if (requestTargetUtf8ByteLengthV0_1(req.url) > GET_REQUEST_TARGET_MAX_UTF8_BYTES_V0_1) {
    return publicBetaRequestTooLargeResponseV0_1("REQUEST_TOO_LARGE");
  }
  const gatesOn = applyDevOriginClaimGates(req.url);

  const url = new URL(req.url);
  const wordRaw = url.searchParams.get("word") ?? "";
  const word = wordRaw.trim();
  const mode = (url.searchParams.get("mode") ?? "").trim();
  const alphabet = (url.searchParams.get("alphabet") ?? "").trim();
  const sourceRecordSelectors = url.searchParams.getAll("albanianSourceRecordId");
  if (sourceRecordSelectors.length > 1) {
    return invalidRequestResponseV0_1(
      'Supply "albanianSourceRecordId" at most once.',
      "DUPLICATE_ALBANIAN_SOURCE_RECORD_ID",
    );
  }
  const albanianSourceRecordId = sourceRecordSelectors[0];
  if (
    albanianSourceRecordId !== undefined &&
    !isValidAlbanianSourceRecordIdInputV0_1(albanianSourceRecordId)
  ) {
    return invalidRequestResponseV0_1(
      'Invalid "albanianSourceRecordId". Expected one exact Kaikki Albanian source-record ID.',
      "INVALID_ALBANIAN_SOURCE_RECORD_ID",
    );
  }

  const targetLexicalSenseSelectors = url.searchParams.getAll("targetLexicalSenseId");
  if (targetLexicalSenseSelectors.length > 1) {
    return invalidRequestResponseV0_1('Supply "targetLexicalSenseId" at most once.', "DUPLICATE_TARGET_LEXICAL_SENSE_ID");
  }
  const targetLexicalGlossSelectors = url.searchParams.getAll("targetLexicalGloss");
  if (targetLexicalGlossSelectors.length > 1) {
    return invalidRequestResponseV0_1('Supply "targetLexicalGloss" at most once.', "DUPLICATE_TARGET_LEXICAL_GLOSS");
  }



    const ipa = (url.searchParams.get("ipa") ?? "").trim();
    const language =
      (url.searchParams.get("language") ?? "").trim();
    const targetSenseIdRaw =
      (url.searchParams.get("targetSenseId") ?? "").trim();
    const targetSenseLabel =
      (url.searchParams.get("targetSenseLabel") ?? "").trim();
    const targetLexicalSenseIdRaw = targetLexicalSenseSelectors[0];
    const targetLexicalGlossRaw = targetLexicalGlossSelectors[0];
    const providerExecutionRaw =
      url.searchParams.get("providerExecution") ?? "";

  const nativeSelectionInput = validateNativeTargetSenseSelectionInputV0_1({
    senseId: targetLexicalSenseIdRaw,
    gloss: targetLexicalGlossRaw,
    legacySenseId: targetSenseIdRaw,
    legacySenseLabel: targetSenseLabel,
  });
  if (!nativeSelectionInput.ok) {
    return invalidRequestResponseV0_1("Invalid native lexical target-sense selection.", nativeSelectionInput.reason);
  }

    const targetSenseId =
      targetSenseIdRaw || deriveTargetSenseIdV0_1(targetSenseLabel);

  const inputSize = validateAnalyzeInputSizesV0_1({
    word: wordRaw,
    ipa,
    targetSenseId: targetSenseIdRaw,
    targetSenseLabel,
    language,
  });
  if (!inputSize.ok) {
    return publicBetaRequestTooLargeResponseV0_1(inputSize.reason);
  }
// Seed fallback flag (BRAIN-0.2)
    const seedFallbackEnabled =
      url.searchParams.get("seed") === "1" ||
      url.searchParams.get("seedBrainCandidates") === "1" ||
      url.searchParams.get("brainCandidatesSeedFallback") === "1";
if (!word) {
    return invalidRequestResponseV0_1(
      'Missing "word" query param. Use: /api/analyze-v1?word=study',
      "MISSING_WORD",
    );
  }

  const normalizedMode = normalizeModeV0_1(mode);
  if (!normalizedMode.ok) {
    return invalidRequestResponseV0_1(
      'Invalid "mode". Expected: "strict" or "open".',
      "INVALID_MODE",
    );
  }
  const modeParsed = normalizedMode.value;

  const normalizedAlphabet = normalizeAlphabetV0_1(alphabet);
  if (!normalizedAlphabet.ok) {
    return invalidRequestResponseV0_1(
      'Invalid "alphabet". Expected one of: "auto", "albanian", "latin", "sanskrit", "ancient_greek", "pie", "turkish", "german".',
      "INVALID_ALPHABET",
    );
  }
  const alphabetParsed = normalizedAlphabet.value;

  if (
    albanianSourceRecordId !== undefined &&
    !isAlbanianSourceRecordSelectionInputV0_1(language, alphabetParsed)
  ) {
    return invalidRequestResponseV0_1(
      '"albanianSourceRecordId" requires a consistent Albanian language and alphabet profile.',
      "ALBANIAN_SOURCE_RECORD_SELECTOR_REQUIRES_ALBANIAN_INPUT",
    );
  }

  const normalizedProviderExecution = normalizeProviderExecutionV0_1(
    providerExecutionRaw,
  );
  if (!normalizedProviderExecution.ok) {
    return invalidRequestResponseV0_1(
      'Invalid "providerExecution". Expected: "automatic" or "disabled".',
      "INVALID_PROVIDER_EXECUTION",
    );
  }
  const providerExecution = publicBetaDeterministicOnly
    ? "disabled"
    : normalizedProviderExecution.value;

  return runAnalyzeV1Orchestration({
    word,
    albanianSourceRecordId,
    targetLexicalSenseId: nativeSelectionInput.senseId,
    targetLexicalGloss: nativeSelectionInput.gloss,
    engineMode: modeParsed,
    engineAlphabet: alphabetParsed,
    payloadMode: modeParsed ?? "strict",
    payloadAlphabet: alphabetParsed ?? "auto",
    includeIpaInPayload: true,
    evidencePackageMode: modeParsed ?? "strict",
    ipa,
    language,
    targetSenseId,
    targetSenseLabel,
    providerExecution,
    publicBetaDeterministicOnly,
    seedFallbackEnabled,
    gatesOn,
    preserveMalformedEvidencePackageFallback: true,
    deprecatedAlias: new URL(req.url, "http://localhost").pathname === "/api/analyze-v1",
  });
}
