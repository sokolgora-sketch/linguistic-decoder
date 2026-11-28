import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_PATH_ENV_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  createAlbanianKaikkiSourceDiagnosticContextV0_1,
  createAlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1,
  createAlbanianKaikkiServerOnlyUnavailableProviderV0_1,
  type AlbanianKaikkiExactLexicalSourceLookupResultV0_1,
  type AlbanianKaikkiSourceDiagnosticContextV0_1,
  type AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1,
} from "@/shared/openInstrument/albanianKaikkiServerOnlyExactLexicalSource.v0_1";

export const ALBANIAN_KAIKKI_GCS_BUCKET_ENV_V0_1 =
  "OPEN_INSTRUMENT_ALBANIAN_KAIKKI_GCS_BUCKET" as const;
export const ALBANIAN_KAIKKI_GCS_OBJECT_ENV_V0_1 =
  "OPEN_INSTRUMENT_ALBANIAN_KAIKKI_GCS_OBJECT" as const;
export const ALBANIAN_KAIKKI_GCS_GENERATION_ENV_V0_1 =
  "OPEN_INSTRUMENT_ALBANIAN_KAIKKI_GCS_GENERATION" as const;
export const ALBANIAN_KAIKKI_MATERIALIZED_ROOT_ENV_V0_1 =
  "OPEN_INSTRUMENT_ALBANIAN_KAIKKI_MATERIALIZED_ROOT" as const;

import {
  materializePinnedGcsSourceV0_1,
  readPinnedGcsSourceConfigV0_1,
  type PinnedGcsMaterializationOptionsV0_1,
  type PinnedGcsSourceDeliveryConfigV0_1,
  type PinnedGcsSourceObjectReaderV0_1,
  type PinnedGcsSourceObjectReaderFactoryV0_1,
  type PinnedGcsSourceFileHandleV0_1,
  type PinnedGcsSourceFileHandleFactoryV0_1,
} from "./pinnedGcsSourceMaterializer.v0_1";

export type AlbanianKaikkiGcsSourceDeliveryConfigV0_1 = PinnedGcsSourceDeliveryConfigV0_1;
export type AlbanianKaikkiSourceObjectReaderV0_1 = PinnedGcsSourceObjectReaderV0_1;
export type AlbanianKaikkiSourceObjectReaderFactoryV0_1 = PinnedGcsSourceObjectReaderFactoryV0_1;
export type AlbanianKaikkiSourceFileHandleV0_1 = PinnedGcsSourceFileHandleV0_1;
export type AlbanianKaikkiSourceFileHandleFactoryV0_1 = PinnedGcsSourceFileHandleFactoryV0_1;

type SourceUnavailableReasonCodeV0_1 = Extract<
  AlbanianKaikkiExactLexicalSourceLookupResultV0_1,
  { status: "UNAVAILABLE" }
>["reasonCode"];

export type MaterializationOptionsV0_1 = Partial<Omit<
  PinnedGcsMaterializationOptionsV0_1, "fileName" | "diagnosticContext"
>> & Readonly<{ diagnosticContext?: AlbanianKaikkiSourceDiagnosticContextV0_1 }>;

export async function materializeAlbanianKaikkiSourceV0_1(
  config: AlbanianKaikkiGcsSourceDeliveryConfigV0_1,
  options: MaterializationOptionsV0_1 = {},
) {
  const result = await materializePinnedGcsSourceV0_1(config, {
    ...options,
    fileName: "open-instrument-albanian-kaikki-v0.1.jsonl",
    expectedBytes: options.expectedBytes ?? ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
    expectedSha256: options.expectedSha256 ?? ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  });
  if (result.status === "MATERIALIZED") return result;
  const reasonCode: SourceUnavailableReasonCodeV0_1 = `ALBANIAN_SOURCE_${result.reasonCode}`;
  return Object.freeze({ status: "UNAVAILABLE" as const, reasonCode });
}

export async function createAlbanianKaikkiServerOnlyProductionProviderV0_1(
  options: MaterializationOptionsV0_1 = {},
): Promise<AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1> {
  const diagnosticContext = createAlbanianKaikkiSourceDiagnosticContextV0_1();
  const localSourcePath = (process.env[ALBANIAN_KAIKKI_LEXICAL_SOURCE_PATH_ENV_V0_1] ?? "").normalize("NFC").trim();
  if (localSourcePath) {
    return createAlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1(
      localSourcePath,
      diagnosticContext,
    );
  }

  const delivery = readPinnedGcsSourceConfigV0_1("OPEN_INSTRUMENT_ALBANIAN_KAIKKI");
  if (delivery.invalid) {
    const reasonCode = "ALBANIAN_SOURCE_DELIVERY_CONFIGURATION_INVALID";
    diagnosticContext?.emit("UNAVAILABLE", reasonCode);
    return createAlbanianKaikkiServerOnlyUnavailableProviderV0_1(reasonCode);
  }
  if (!delivery.config) {
    diagnosticContext?.emit("UNAVAILABLE", "ALBANIAN_SOURCE_PATH_NOT_CONFIGURED");
    return createAlbanianKaikkiServerOnlyUnavailableProviderV0_1(
      "ALBANIAN_SOURCE_PATH_NOT_CONFIGURED",
    );
  }

  const materialized = await materializeAlbanianKaikkiSourceV0_1(delivery.config, {
    ...options,
    diagnosticContext,
  });
  if (materialized.status !== "MATERIALIZED") {
    diagnosticContext?.emit("UNAVAILABLE", materialized.reasonCode);
    return createAlbanianKaikkiServerOnlyUnavailableProviderV0_1(materialized.reasonCode);
  }

  return createAlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1(
    materialized.sourcePath,
    diagnosticContext,
  );
}
