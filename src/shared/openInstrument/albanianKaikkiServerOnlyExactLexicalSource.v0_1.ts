import { createHash } from "node:crypto";
import { createReadStream, readFileSync } from "node:fs";
import { open, stat, type FileHandle } from "node:fs/promises";
import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
} from "./albanianKaikkiExactLexicalSourceIdentity.v0_1";

export {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
} from "./albanianKaikkiExactLexicalSourceIdentity.v0_1";

export const ALBANIAN_KAIKKI_SERVER_ONLY_EXACT_LEXICAL_SOURCE_PROVIDER_ID_V0_1 =
  "open-instrument.albanian-kaikki-server-only-exact-lexical-source.v0.1" as const;
export const ALBANIAN_KAIKKI_LEXICAL_SOURCE_PATH_ENV_V0_1 =
  "OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH" as const;
export const ALBANIAN_KAIKKI_LEXICAL_PRONUNCIATION_AUTHORITY_V0_1 =
  "CURRENT_KAIKKI_RECORD_ONLY_UNBOUND_TO_FROZEN_PROFILE" as const;
export const ALBANIAN_KAIKKI_COLD_START_DIAGNOSTICS_ENV_V0_1 =
  "OPEN_INSTRUMENT_ALBANIAN_COLD_START_DIAGNOSTICS" as const;

export type AlbanianKaikkiSourceDiagnosticPhaseV0_1 =
  | "metadata_verification"
  | "download_hash_and_temporary_write"
  | "file_synchronization"
  | "disk_sha256_verification"
  | "lexical_index_construction";

type AlbanianKaikkiSourceDiagnosticMemoryV0_1 = Readonly<{
  rssBytes: number;
  linuxHighWaterRssBytes: number | null;
}>;

type AlbanianKaikkiSourceDiagnosticPhaseResultV0_1 = Readonly<{
  durationMs: number;
  endRssBytes: number;
  endLinuxHighWaterRssBytes: number | null;
}>;

export type AlbanianKaikkiSourceDiagnosticContextV0_1 = Readonly<{
  beginPhase: (phase: AlbanianKaikkiSourceDiagnosticPhaseV0_1) => bigint;
  endPhase: (
    phase: AlbanianKaikkiSourceDiagnosticPhaseV0_1,
    startedAtNs: bigint,
  ) => void;
  emit: (
    status: "MATERIALIZED" | "UNAVAILABLE",
    reasonCode: string | null,
  ) => void;
}>;

function diagnosticMemoryV0_1(): AlbanianKaikkiSourceDiagnosticMemoryV0_1 {
  let linuxHighWaterRssBytes: number | null = null;
  if (process.platform === "linux") {
    try {
      const status = readFileSync("/proc/self/status", "utf8");
      const match = /^VmHWM:\s+(\d+)\s+kB$/mu.exec(status);
      linuxHighWaterRssBytes = match ? Number(match[1]) * 1024 : null;
    } catch {
      try {
        // Node reports resourceUsage().maxRSS in KiB on Linux.
        const maxRss = process.resourceUsage().maxRSS;
        linuxHighWaterRssBytes = Number.isFinite(maxRss) ? maxRss * 1024 : null;
      } catch {
        linuxHighWaterRssBytes = null;
      }
    }
  }

  return Object.freeze({
    rssBytes: process.memoryUsage().rss,
    linuxHighWaterRssBytes,
  });
}

function diagnosticDurationMsV0_1(startedAtNs: bigint): number {
  return Number(process.hrtime.bigint() - startedAtNs) / 1_000_000;
}

export function createAlbanianKaikkiSourceDiagnosticContextV0_1():
  AlbanianKaikkiSourceDiagnosticContextV0_1 | undefined {
  if (process.env[ALBANIAN_KAIKKI_COLD_START_DIAGNOSTICS_ENV_V0_1] !== "staging") {
    return undefined;
  }

  const startedAtNs = process.hrtime.bigint();
  const startMemory = diagnosticMemoryV0_1();
  const phaseResults = new Map<
    AlbanianKaikkiSourceDiagnosticPhaseV0_1,
    AlbanianKaikkiSourceDiagnosticPhaseResultV0_1
  >();
  let maxObservedRssBytes = startMemory.rssBytes;
  let maxObservedLinuxHighWaterRssBytes = startMemory.linuxHighWaterRssBytes;
  let emitted = false;

  const recordMemory = (memory: AlbanianKaikkiSourceDiagnosticMemoryV0_1): void => {
    maxObservedRssBytes = Math.max(maxObservedRssBytes, memory.rssBytes);
    if (memory.linuxHighWaterRssBytes !== null) {
      maxObservedLinuxHighWaterRssBytes = maxObservedLinuxHighWaterRssBytes === null
        ? memory.linuxHighWaterRssBytes
        : Math.max(maxObservedLinuxHighWaterRssBytes, memory.linuxHighWaterRssBytes);
    }
  };

  return Object.freeze({
    beginPhase: () => process.hrtime.bigint(),
    endPhase: (phase, phaseStartedAtNs) => {
      const memory = diagnosticMemoryV0_1();
      recordMemory(memory);
      phaseResults.set(phase, Object.freeze({
        durationMs: diagnosticDurationMsV0_1(phaseStartedAtNs),
        endRssBytes: memory.rssBytes,
        endLinuxHighWaterRssBytes: memory.linuxHighWaterRssBytes,
      }));
    },
    emit: (status, reasonCode) => {
      if (emitted) return;
      emitted = true;
      const endMemory = diagnosticMemoryV0_1();
      recordMemory(endMemory);
      const phase = (name: AlbanianKaikkiSourceDiagnosticPhaseV0_1) =>
        phaseResults.get(name) ?? null;
      console.info(JSON.stringify({
        schemaVersion: "open-instrument.albanian-source-initialization-diagnostic.v0_1",
        event: "open_instrument.albanian_source_initialization",
        optIn: "staging",
        status,
        reasonCode,
        overallDurationMs: diagnosticDurationMsV0_1(startedAtNs),
        phases: {
          metadataVerification: phase("metadata_verification"),
          downloadHashAndTemporaryWrite: phase("download_hash_and_temporary_write"),
          fileSynchronization: phase("file_synchronization"),
          diskSha256Verification: phase("disk_sha256_verification"),
          lexicalIndexConstruction: phase("lexical_index_construction"),
        },
        memory: {
          scope: "process_only",
          rssUnit: "bytes",
          linuxHighWaterRssUnit: "bytes",
          startRssBytes: startMemory.rssBytes,
          endRssBytes: endMemory.rssBytes,
          maxObservedRssBytes,
          startLinuxHighWaterRssBytes: startMemory.linuxHighWaterRssBytes,
          endLinuxHighWaterRssBytes: endMemory.linuxHighWaterRssBytes,
          maxObservedLinuxHighWaterRssBytes,
        },
      }));
    },
  });
}

type SourceInflection = Readonly<{
  form: string;
  tags: readonly string[];
  rawTags: readonly string[];
  headNumber: number | null;
  sourceOrdinal: number;
}>;

type SourceAntonym = Readonly<{
  form: string;
  qualifier: string | null;
  tags: readonly string[];
  sourceOrdinal: number;
}>;

type SourceFormLink = Readonly<{
  form: string;
  relation: "INFLECTED_FORM_OF" | "ALTERNATIVE_FORM_OF";
  note: string | null;
  sourceOrdinal: number;
}>;

export type AlbanianKaikkiExactLexicalSourceSenseV0_1 = Readonly<{
  senseId: string | null;
  glosses: readonly string[];
  qualifiedGlosses?: readonly string[];
  antonyms?: readonly SourceAntonym[];
  formLinks?: readonly SourceFormLink[];
  participleOf?: string;
  alternativeVerbForm?: Readonly<{ form: string; sourceAssertionOrdinal: 0 }>;
  /** Source-authored synonym forms, retained under this exact source sense. */
  synonyms?: readonly string[];
  /** Source-authored categories kept at sense scope; never promoted to entry scope. */
  categories?: readonly AlbanianKaikkiExactLexicalSourceCategoryV0_1[];
}>;

export type AlbanianKaikkiExactLexicalSourceCategoryV0_1 = Readonly<{
  name: string;
  kind: string | null;
  parents: readonly string[];
  source: string | null;
  orig: string | null;
  langcode: string | null;
  _dis: string | null;
}>;

export type AlbanianKaikkiExactLexicalSourceIpaObservationV0_1 = Readonly<{
  soundIndex: number;
  ipa: string | null;
  tags: readonly string[];
}>;

export type AlbanianKaikkiSourceRelationAssertionV0_1 = Readonly<{
  assertionScope: "SOURCE_RECORD" | "SOURCE_SENSE" | "UNKNOWN_OR_NULL";
  sourceSenseId: string | null;
  sourceSenseOrdinal: number | null;
  sourceSenseIdentityStatus: "VERIFIED" | "UNKNOWN_OR_NULL" | "NOT_APPLICABLE";
  /** Zero-based position in this owner's source `related` or `derived` array. */
  sourceAssertionOrdinal: number | null;
  reasonCodes: readonly string[];
}>;

const derivativeDescriptors = new WeakMap<AlbanianKaikkiExactLexicalSourceRelatedFormV0_1, string>();

export function getAlbanianKaikkiDerivativeDescriptorServerOnlyV0_1(assertion: AlbanianKaikkiExactLexicalSourceRelatedFormV0_1) {
  return derivativeDescriptors.get(assertion);
}

export type AlbanianKaikkiExactLexicalSourceRelatedFormV0_1 = Readonly<{
  form: string;
  relation: "SOURCE_RELATED_FORM" | "SOURCE_DERIVED_FORM";
  entryLocator: string;
  sourceRelationAssertion: AlbanianKaikkiSourceRelationAssertionV0_1;
}>;

export type AlbanianKaikkiExactLexicalSourceEtymologyLinkV0_1 = Readonly<{
  sourceForm: string;
  reference: string;
}>;

export type AlbanianKaikkiExactLexicalSourceEtymologyTemplateV0_1 = Readonly<{
  name: string;
  args: Readonly<Record<string, string>>;
  expansion: string;
}>;

export type AlbanianKaikkiExactLexicalSourceFactV0_1 = Readonly<{
  sourceRecordId: string;
  entryLocator: string;
  physicalRecordOrdinal: number;
  language: "Albanian";
  languageCode: "sq";
  form: string;
  partOfSpeech: string | null;
  senses: readonly AlbanianKaikkiExactLexicalSourceSenseV0_1[];
  ipaObservations: readonly AlbanianKaikkiExactLexicalSourceIpaObservationV0_1[];
  inflections?: readonly SourceInflection[];
  formLinks?: readonly SourceFormLink[];
  antonyms?: readonly SourceAntonym[];
  /** Source-authored etymology text; descriptive evidence, not a derived claim. */
  etymologyText?: string | null;
  /** Source-authored structured references; descriptive evidence, not a derived claim. */
  etymologyLinks?: readonly AlbanianKaikkiExactLexicalSourceEtymologyLinkV0_1[];
  etymologyTemplates?: readonly AlbanianKaikkiExactLexicalSourceEtymologyTemplateV0_1[];
  relatedForms?: readonly AlbanianKaikkiExactLexicalSourceRelatedFormV0_1[];
  sourceStatus: "observed_external_snapshot";
  attestationTruth: "fact";
  pronunciationAuthority: typeof ALBANIAN_KAIKKI_LEXICAL_PRONUNCIATION_AUTHORITY_V0_1;
  sourceSnapshot: Readonly<{
    sourceFamilyId: string;
    sourceUrl: string;
    sha256: string;
    bytes: number;
  }>;
}>;

export type AlbanianKaikkiExactLexicalSourceStatusV0_1 = Readonly<{
  status: "MATCHES_FOUND" | "SOURCE_NOT_FOUND" | "UNAVAILABLE" | "NOT_QUERIED";
  queryForm: string | null;
  reasonCode: string | null;
}>;

export type AlbanianKaikkiExactLexicalSourceLookupResultV0_1 = Readonly<
  | {
      status: "MATCHES_FOUND";
      queryForm: string;
      facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[];
      reasonCode: null;
    }
  | {
      status: "SOURCE_NOT_FOUND";
      queryForm: string | null;
      facts: readonly [];
      reasonCode: "ALBANIAN_EXACT_FORM_NOT_FOUND" | "ALBANIAN_EXACT_FORM_INVALID_QUERY";
    }
  | {
      status: "UNAVAILABLE";
      queryForm: string | null;
      facts: readonly [];
      reasonCode:
        | "ALBANIAN_SOURCE_PATH_NOT_CONFIGURED"
        | "ALBANIAN_SOURCE_DELIVERY_CONFIGURATION_INVALID"
        | "ALBANIAN_SOURCE_OBJECT_ACCESS_FAILURE"
        | "ALBANIAN_SOURCE_OBJECT_GENERATION_MISMATCH"
        | "ALBANIAN_SOURCE_DOWNLOAD_FAILURE"
        | "ALBANIAN_SOURCE_MATERIALIZATION_FAILURE"
        | "ALBANIAN_SOURCE_IDENTITY_MISMATCH"
        | "ALBANIAN_SOURCE_READ_FAILURE"
        | "ALBANIAN_SOURCE_RECORD_FAILURE";
  }
>;

export type AlbanianKaikkiServerOnlyExactLexicalSourceLookupMetricsV0_1 = Readonly<{
  indexInitializationCount: number;
  fullSourceScanCount: number;
  fullSourceBytesScanned: number;
  indexedLookupBytesRead: number;
}>;

type ExpansionPair = Readonly<{ base: string; expanded: string }>;

export type AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1 = Readonly<{
  providerId: typeof ALBANIAN_KAIKKI_SERVER_ONLY_EXACT_LEXICAL_SOURCE_PROVIDER_ID_V0_1;
  runtimeBoundary: "SERVER_ONLY";
  query: (query: unknown) => Promise<AlbanianKaikkiExactLexicalSourceLookupResultV0_1>;
  findExpansionPairs?: (unit: string, position: "prefix" | "suffix") => Promise<readonly ExpansionPair[]>;
  continueExpansionPairs?: (unit: string, position: "prefix" | "suffix", maxKeys: number) =>
    Promise<Readonly<{ pairs: readonly ExpansionPair[]; examined: number; limited: boolean }>>;
  queryWithinExpansionBudget?: (
    form: string,
    budget: { records: number; bytes: number },
    maxFormBytes: number,
  ) => Promise<AlbanianKaikkiExactLexicalSourceLookupResultV0_1 | null>;
  queryWithMetrics: (
    query: unknown,
  ) => Promise<Readonly<{
    result: AlbanianKaikkiExactLexicalSourceLookupResultV0_1;
    metrics: AlbanianKaikkiServerOnlyExactLexicalSourceLookupMetricsV0_1;
  }>>;
}>;

type SourceSnapshotV0_1 = Readonly<{
  sourceFamilyId: string;
  sourceUrl: string;
  sha256: string;
  bytes: number;
}>;

type SourceIdentityV0_1 = Readonly<{
  sourceSnapshot: SourceSnapshotV0_1;
}>;

type SourceRecordRangeV0_1 = Readonly<{
  physicalRecordOrdinal: number;
  matchOrdinal: number;
  recordByteOffset: number;
  recordByteLength: number;
  recordSha256: string;
}>;

type SourceFileFingerprintV0_1 = Readonly<{
  size: number;
  mtimeMs: number;
  ctimeMs: number;
  dev: number;
  ino: number;
}>;

type SourceIndexStateV0_1 = Readonly<{
  sourcePath: string;
  sourceIdentity: SourceIdentityV0_1;
  sourceFileFingerprint: SourceFileFingerprintV0_1;
  byLookupKey: ReadonlyMap<string, readonly SourceRecordRangeV0_1[]>;
  indexInitializationCount: number;
  fullSourceScanCount: number;
  fullSourceBytesScanned: number;
}>;

const productionSourceIdentityV0_1: SourceIdentityV0_1 = Object.freeze({
  sourceSnapshot: Object.freeze({
    sourceFamilyId: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
    sourceUrl: ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
    sha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
    bytes: ALBANIAN_KAIKKI_LEXICAL_SOURCE_BYTES_V0_1,
  }),
});

const sourceIndexPromisesV0_1 = new Map<string, Promise<SourceIndexStateV0_1>>();
const sourceIndexInitializationCountsV0_1 = new Map<string, number>();

// Both arrays reuse keys from the verified exact index. They are built once on demand.
type ExpansionKeyOrder = { prefix?: string[]; suffix?: string[] };
const expansionKeyOrders = new WeakMap<SourceIndexStateV0_1, ExpansionKeyOrder>();
const MAX_EXPANSION_KEYS_EXAMINED = 64;
const MAX_EXPANSION_PAIRS = 12;

function compareExpansionKey(left: string, right: string, position: "prefix" | "suffix", partial = false) {
  const length = Math.min(left.length, right.length);
  for (let i = 0; i < length; i++) {
    const a = left.charCodeAt(position === "prefix" ? i : left.length - i - 1);
    const b = right.charCodeAt(position === "prefix" ? i : right.length - i - 1);
    if (a !== b) return a - b;
  }
  return partial && left.length >= right.length ? 0 : left.length - right.length;
}

function expansionKeyRange(index: SourceIndexStateV0_1, unit: string, position: "prefix" | "suffix") {
  if (!/^\p{L}{1,6}$/u.test(unit)) return null;
  const orders = expansionKeyOrders.get(index) ?? {};
  expansionKeyOrders.set(index, orders);
  const keys = orders[position] ??= [...index.byLookupKey.keys()]
    .filter((key) => /^\p{L}{3,24}$/u.test(key))
    .sort((a, b) => compareExpansionKey(a, b, position));
  const bound = (upper: boolean) => {
    let low = 0;
    let high = keys.length;
    while (low < high) {
      const mid = low + Math.floor((high - low) / 2);
      const comparison = compareExpansionKey(keys[mid]!, unit, position, true);
      if (comparison < 0 || (upper && comparison === 0)) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  const start = bound(false);
  const size = bound(true) - start;
  return { keys, start, size, count: Math.min(size, MAX_EXPANSION_KEYS_EXAMINED) };
}

function expansionPair(index: SourceIndexStateV0_1, expanded: string, unit: string, position: "prefix" | "suffix") {
  const base = position === "prefix" ? expanded.slice(unit.length) : expanded.slice(0, -unit.length);
  return base.length >= 2 && index.byLookupKey.has(base) ? { base, expanded } : null;
}

function findExpansionPairs(index: SourceIndexStateV0_1, unit: string, position: "prefix" | "suffix") {
  const range = expansionKeyRange(index, unit, position);
  if (!range) return [];
  const { keys, start, size, count } = range;
  const pairs: ExpansionPair[] = [];
  for (let i = 0; i < count; i++) {
    const pair = expansionPair(index, keys[start + Math.floor(i * size / count)]!, unit, position);
    if (pair) pairs.push(pair);
  }
  // Sample the full matched range before capping, so its first subfamily cannot fill the result.
  return pairs.length <= MAX_EXPANSION_PAIRS ? pairs : Array.from({ length: MAX_EXPANSION_PAIRS }, (_, i) =>
    pairs[Math.floor(i * pairs.length / MAX_EXPANSION_PAIRS)]!);
}

type RawRecordV0_1 = Readonly<Record<string, unknown>>;

function isRecordV0_1(value: unknown): value is RawRecordV0_1 {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function textV0_1(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.normalize("NFC").trim();
  return normalized || null;
}

function lookupKeyV0_1(value: string): string {
  return value.normalize("NFC").trim().toLocaleLowerCase("sq-AL");
}

function queryFormV0_1(value: unknown): string | null {
  return typeof value === "string" && value.normalize("NFC").trim()
    ? value.normalize("NFC").trim()
    : null;
}

function stringArrayV0_1(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? Object.freeze(value.flatMap((item) => {
        const text = textV0_1(item);
        return text ? [text] : [];
      }))
    : Object.freeze([]);
}

function synonymArrayV0_1(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? Object.freeze(value.flatMap((item) => {
        const synonymWord = isRecordV0_1(item) ? item.word : item;
        const text = textV0_1(synonymWord);
        return text ? [text] : [];
      }))
    : Object.freeze([]);
}

function stringRecordV0_1(value: unknown): Readonly<Record<string, string>> {
  if (!isRecordV0_1(value)) return Object.freeze({});
  const entries = Object.entries(value).flatMap(([key, item]) => {
    const text = textV0_1(item);
    return text === null ? [] : [[key, text] as const];
  });
  return Object.freeze(Object.fromEntries(entries));
}

// Raw examples are local to this reader and are never serialized with lexical facts.
const usageBySense = new WeakMap<AlbanianKaikkiExactLexicalSourceSenseV0_1, Readonly<{
  tags: readonly string[];
  examples: readonly Readonly<{ ordinal: number; text: string; tags: readonly string[] }>[];
}>>();

// The whole-word view retains sense-owned qualifiers and usage locators without exposing example text.
const wholeWordUsageBySense = new WeakMap<AlbanianKaikkiExactLexicalSourceSenseV0_1, Readonly<{
  tags: readonly string[];
  exampleOrdinals: readonly number[];
}>>();

export function getAlbanianKaikkiWholeWordUsageServerOnlyV0_1(sense: AlbanianKaikkiExactLexicalSourceSenseV0_1) {
  return wholeWordUsageBySense.get(sense);
}

type NounRoleTag = "countable" | "uncountable" | "plural-only" | "form-of" | "alt-of";
const nounRoleTagsBySense = new WeakMap<AlbanianKaikkiExactLexicalSourceSenseV0_1, readonly NounRoleTag[]>();

export function getAlbanianKaikkiNounRoleTagsServerOnlyV0_1(sense: AlbanianKaikkiExactLexicalSourceSenseV0_1) {
  return nounRoleTagsBySense.get(sense) ?? [];
}

export function getAlbanianKaikkiSenseUsageServerOnlyV0_1(sense: AlbanianKaikkiExactLexicalSourceSenseV0_1) {
  return usageBySense.get(sense);
}

function projectAntonyms(value: unknown): SourceAntonym[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((row, sourceOrdinal) => {
    const record = isRecordV0_1(row) ? row : null;
    const form = textV0_1(record ? record.word : row);
    return form ? [{
      form, sourceOrdinal, qualifier: textV0_1(record?.sense), tags: stringArrayV0_1(record?.tags),
    }] : [];
  });
}

function sourceFormLinks(value: unknown, relation: SourceFormLink["relation"]): SourceFormLink[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((row, sourceOrdinal) => {
    if (!isRecordV0_1(row)) return [];
    const form = textV0_1(row.word);
    return form ? [{ form, relation, note: textV0_1(row.extra), sourceOrdinal }] : [];
  });
}

function projectInflections(value: unknown): SourceInflection[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((row, sourceOrdinal) => {
    if (!isRecordV0_1(row)) return [];
    const form = textV0_1(row.form);
    const tags = stringArrayV0_1(row.tags);
    // Wiktextract embeds table metadata and absent cells alongside form rows.
    if (!form || /^[-—–]+$/u.test(form) || tags.includes("table-tags") || tags.includes("inflection-template")) return [];
    const headNumber = typeof row.head_nr === "number" && Number.isInteger(row.head_nr) && row.head_nr >= 0
      ? row.head_nr : null;
    return [{ form, tags, rawTags: stringArrayV0_1(row.raw_tags), headNumber, sourceOrdinal }];
  });
}

function projectSenseV0_1(value: unknown): AlbanianKaikkiExactLexicalSourceSenseV0_1 {
  const sense = isRecordV0_1(value) ? value : {};
  const qualifiedGlosses = stringArrayV0_1(sense.raw_glosses);
  const antonyms = projectAntonyms(sense.antonyms);
  const formLinks = [
    ...sourceFormLinks(sense.form_of, "INFLECTED_FORM_OF"),
    ...sourceFormLinks(sense.alt_of, "ALTERNATIVE_FORM_OF"),
  ];
  return Object.freeze({
    ...(qualifiedGlosses.length ? { qualifiedGlosses } : {}),
    ...(antonyms.length ? { antonyms } : {}),
    ...(formLinks.length ? { formLinks: Object.freeze(formLinks) } : {}),
    senseId: textV0_1(sense.id),
    glosses: stringArrayV0_1(sense.glosses),
    synonyms: synonymArrayV0_1(sense.synonyms),
    categories: Array.isArray(sense.categories)
      ? Object.freeze(sense.categories.map((value) => {
          const category = isRecordV0_1(value) ? value : {};
          return Object.freeze({
            name: textV0_1(category.name) ?? "",
            kind: textV0_1(category.kind),
            parents: stringArrayV0_1(category.parents),
            source: textV0_1(category.source),
            orig: textV0_1(category.orig),
            langcode: textV0_1(category.langcode),
            _dis: textV0_1(category._dis),
          });
        }))
      : Object.freeze([]),
  });
}

function projectSoundV0_1(
  value: unknown,
  soundIndex: number,
): AlbanianKaikkiExactLexicalSourceIpaObservationV0_1 {
  const sound = isRecordV0_1(value) ? value : {};
  return Object.freeze({
    soundIndex,
    ipa: textV0_1(sound.ipa),
    tags: stringArrayV0_1(sound.tags),
  });
}

function sourceFactV0_1(
  record: RawRecordV0_1,
  physicalRecordOrdinal: number,
  matchOrdinal: number,
  sourceIdentity: SourceIdentityV0_1,
): AlbanianKaikkiExactLexicalSourceFactV0_1 | null {
  const form = textV0_1(record.word);
  if (!form || record.lang_code !== "sq") return null;

  const rawSenses = Array.isArray(record.senses) ? record.senses : [];
  const rawSenseIds = rawSenses.map((value) =>
    isRecordV0_1(value) ? textV0_1(value.id) : null,
  );
  const senses = Object.freeze(rawSenses.map((value, ordinal) => {
    const sense = projectSenseV0_1(value);
    if (record.pos === "noun" && isRecordV0_1(value) && sense.senseId &&
      rawSenseIds.indexOf(sense.senseId) === ordinal && rawSenseIds.lastIndexOf(sense.senseId) === ordinal) {
      const tags = stringArrayV0_1(value.tags).filter((tag): tag is NounRoleTag =>
        tag === "countable" || tag === "uncountable" || tag === "plural-only" || tag === "form-of" || tag === "alt-of");
      if (tags.length) nounRoleTagsBySense.set(sense, Object.freeze([...new Set(tags)]));
    }
    if (record.pos === "verb" && isRecordV0_1(value) && Array.isArray(value.examples) &&
      sense.senseId && rawSenseIds.indexOf(sense.senseId) === ordinal && rawSenseIds.lastIndexOf(sense.senseId) === ordinal) {
      const examples = value.examples.slice(0, 8).flatMap((example, exampleOrdinal) =>
        isRecordV0_1(example) && typeof example.text === "string" && example.text.length > 0 &&
        example.text.length <= 240 ? [{ ordinal: exampleOrdinal, text: example.text,
          tags: stringArrayV0_1(example.tags).slice(0, 8) }] : []);
      if (examples.length) usageBySense.set(sense, { tags: stringArrayV0_1(value.tags).slice(0, 8), examples });
    }
    if (record.pos !== "verb" || !sense.senseId || rawSenseIds.indexOf(sense.senseId) !== ordinal ||
      rawSenseIds.lastIndexOf(sense.senseId) !== ordinal || !isRecordV0_1(value)) return sense;
    if (Array.isArray(value.tags) && value.tags.includes("participle") && value.tags.includes("form-of") &&
      Array.isArray(value.form_of) && value.form_of.length === 1 && isRecordV0_1(value.form_of[0])) {
      const lemma = textV0_1(value.form_of[0].word);
      if (lemma && /^\p{L}{2,24}$/u.test(lemma) && lookupKeyV0_1(lemma) !== lookupKeyV0_1(form)) {
        return Object.freeze({ ...sense, participleOf: lemma });
      }
    }
    if (!Array.isArray(value.alt_of) || value.alt_of.length !== 1 || !isRecordV0_1(value.alt_of[0])) return sense;
    const alternate = textV0_1(value.alt_of[0].word);
    if (!alternate || !/^\p{L}{2,24}$/u.test(alternate) || lookupKeyV0_1(alternate) === lookupKeyV0_1(form)) return sense;
    return Object.freeze({
      ...sense, alternativeVerbForm: Object.freeze({ form: alternate, sourceAssertionOrdinal: 0 as const }),
    });
  }));

  // Bind by record and ordinal after any participle or alternative-form upgrade.
  // A missing sense ID does not erase qualifiers attached to that exact row.
  senses.forEach((sense, ordinal) => {
    const value = rawSenses[ordinal];
    if (!isRecordV0_1(value)) return;
    const tags = stringArrayV0_1(value.tags);
    const exampleOrdinals = Array.isArray(value.examples) ? value.examples.flatMap((example, index) =>
      isRecordV0_1(example) && typeof example.text === "string" && example.text.trim() ? [index] : []) : [];
    if (tags.length || exampleOrdinals.length) wholeWordUsageBySense.set(sense, { tags, exampleOrdinals });
  });

  const ipaObservations = Array.isArray(record.sounds)
    ? Object.freeze(record.sounds.map(projectSoundV0_1))
    : Object.freeze([]);
  const inflections = projectInflections(record.forms);
  const formLinks = [
    ...sourceFormLinks(record.form_of, "INFLECTED_FORM_OF"),
    ...sourceFormLinks(record.alt_of, "ALTERNATIVE_FORM_OF"),
  ];
  const antonyms = projectAntonyms(record.antonyms);
  const etymologyText = textV0_1(record.etymology_text);
  const etymologyLinks = Array.isArray(record.etymology_links)
    ? Object.freeze(record.etymology_links.flatMap((value) => {
        if (!Array.isArray(value) || value.length < 2) return [];
        const sourceForm = textV0_1(value[0]);
        const reference = textV0_1(value[1]);
        return sourceForm && reference ? [{ sourceForm, reference }] : [];
      }))
    : undefined;
  const etymologyTemplates = Array.isArray(record.etymology_templates)
    ? Object.freeze(record.etymology_templates.flatMap((value) => {
        if (!isRecordV0_1(value)) return [];
        const name = textV0_1(value.name);
        const expansion = textV0_1(value.expansion) ?? "";
        if (!name) return [];
        return [{ name, args: stringRecordV0_1(value.args), expansion }];
      }))
    : undefined;
  const sourceFormLinksV0_1 = (
    value: unknown,
    relation: AlbanianKaikkiExactLexicalSourceRelatedFormV0_1["relation"],
    assertionScope: "SOURCE_RECORD" | "SOURCE_SENSE",
    sourceSenseOrdinal: number | null = null,
  ) => Array.isArray(value)
    ? value.flatMap((item, sourceAssertionOrdinal) => {
        const relatedRecord = isRecordV0_1(item) ? item : null;
        const relatedForm = relatedRecord ? textV0_1(relatedRecord.word) : null;
        if (!relatedForm) return [];
        const relatedEncodedForm = encodeURIComponent(relatedForm);
        const sourceSenseId = sourceSenseOrdinal === null
          ? null
          : rawSenseIds[sourceSenseOrdinal] ?? null;
        const sourceSenseIdCount = sourceSenseId === null
          ? 0
          : rawSenseIds.filter((senseId) => senseId === sourceSenseId).length;
        const sourceSenseIdentityStatus = assertionScope === "SOURCE_RECORD"
          ? "NOT_APPLICABLE" as const
          : sourceSenseId !== null && sourceSenseIdCount === 1
            ? "VERIFIED" as const
            : "UNKNOWN_OR_NULL" as const;
        const sourceSenseIdentityReasonCodes = assertionScope === "SOURCE_RECORD"
          ? Object.freeze([])
          : sourceSenseId === null
            ? Object.freeze(["SOURCE_SENSE_ID_MISSING"])
            : sourceSenseIdCount !== 1
              ? Object.freeze(["SOURCE_SENSE_ID_DUPLICATE"])
              : Object.freeze([]);
        const assertion = Object.freeze({
          form: relatedForm,
          relation,
          entryLocator: `jsonl://word/${relatedEncodedForm}`,
          sourceRelationAssertion: Object.freeze({
            assertionScope,
            sourceSenseId,
            sourceSenseOrdinal,
            sourceSenseIdentityStatus,
            sourceAssertionOrdinal,
            reasonCodes: sourceSenseIdentityReasonCodes,
          }),
        });
        if (relation === "SOURCE_DERIVED_FORM" && sourceSenseIdentityStatus !== "UNKNOWN_OR_NULL") {
          const english = textV0_1(relatedRecord?.english);
          const translation = textV0_1(relatedRecord?.translation);
          const descriptor = english ?? translation;
          if (descriptor && descriptor.length <= 120 && (!english || !translation || english === translation)) {
            derivativeDescriptors.set(assertion, descriptor);
          }
        }
        return [assertion];
      })
    : [];
  const senseDerivedForms = rawSenses.flatMap((value, sourceSenseOrdinal) => {
    if (!isRecordV0_1(value)) return [];
    return sourceFormLinksV0_1(value.derived, "SOURCE_DERIVED_FORM", "SOURCE_SENSE", sourceSenseOrdinal);
  });
  const senseRelatedForms = rawSenses.flatMap((value, sourceSenseOrdinal) => {
    if (!isRecordV0_1(value)) return [];
    return sourceFormLinksV0_1(value.related, "SOURCE_RELATED_FORM", "SOURCE_SENSE", sourceSenseOrdinal);
  });
  const relatedForms = Array.isArray(record.related) || Array.isArray(record.derived) || senseRelatedForms.length > 0 || senseDerivedForms.length > 0
    ? Object.freeze([
        ...sourceFormLinksV0_1(record.related, "SOURCE_RELATED_FORM", "SOURCE_RECORD"),
        ...sourceFormLinksV0_1(record.derived, "SOURCE_DERIVED_FORM", "SOURCE_RECORD"),
        ...senseRelatedForms,
        ...senseDerivedForms,
      ])
    : undefined;
  const encodedForm = encodeURIComponent(form);

  return Object.freeze({
    sourceRecordId: `kaikki-albanian-jsonl:word=${encodedForm}:ordinal=${matchOrdinal}`,
    entryLocator: `jsonl://word/${encodedForm}/match/${matchOrdinal}`,
    physicalRecordOrdinal,
    language: "Albanian",
    languageCode: "sq",
    form,
    partOfSpeech: textV0_1(record.pos),
    senses,
    ipaObservations,
    ...(inflections.length ? { inflections: Object.freeze(inflections) } : {}),
    ...(formLinks.length ? { formLinks: Object.freeze(formLinks) } : {}),
    ...(antonyms.length ? { antonyms } : {}),
    etymologyText,
    ...(etymologyLinks ? { etymologyLinks } : {}),
    ...(etymologyTemplates ? { etymologyTemplates } : {}),
    ...(relatedForms ? { relatedForms } : {}),
    sourceStatus: "observed_external_snapshot",
    attestationTruth: "fact",
    pronunciationAuthority: ALBANIAN_KAIKKI_LEXICAL_PRONUNCIATION_AUTHORITY_V0_1,
    sourceSnapshot: sourceIdentity.sourceSnapshot,
  });
}

export function createAlbanianKaikkiServerOnlyUnavailableProviderV0_1(
  reasonCode: Extract<
    AlbanianKaikkiExactLexicalSourceLookupResultV0_1,
    { status: "UNAVAILABLE" }
  >["reasonCode"],
): AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1 {
  const queryWithMetrics = async (): Promise<Readonly<{
    result: AlbanianKaikkiExactLexicalSourceLookupResultV0_1;
    metrics: AlbanianKaikkiServerOnlyExactLexicalSourceLookupMetricsV0_1;
  }>> => Object.freeze({
    result: unavailableV0_1(reasonCode),
    metrics: zeroLookupMetricsV0_1(),
  });

  return Object.freeze({
    providerId: ALBANIAN_KAIKKI_SERVER_ONLY_EXACT_LEXICAL_SOURCE_PROVIDER_ID_V0_1,
    runtimeBoundary: "SERVER_ONLY" as const,
    query: async () => unavailableV0_1(reasonCode),
    queryWithMetrics,
  });
}

function unavailableV0_1(
  reasonCode: Extract<
    AlbanianKaikkiExactLexicalSourceLookupResultV0_1,
    { status: "UNAVAILABLE" }
  >["reasonCode"],
): AlbanianKaikkiExactLexicalSourceLookupResultV0_1 {
  return Object.freeze({
    status: "UNAVAILABLE",
    queryForm: null,
    facts: Object.freeze([]) as readonly [],
    reasonCode,
  });
}

function providerFromFactsV0_1(
  facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[],
): AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1 {
  const byKey = new Map<string, AlbanianKaikkiExactLexicalSourceFactV0_1[]>();
  for (const fact of facts) {
    const key = lookupKeyV0_1(fact.form);
    const values = byKey.get(key) ?? [];
    values.push(fact);
    byKey.set(key, values);
  }

  const query = async (
    query: unknown,
  ): Promise<AlbanianKaikkiExactLexicalSourceLookupResultV0_1> => {
    const queryForm = queryFormV0_1(query);
    if (!queryForm) {
      return Object.freeze({
        status: "SOURCE_NOT_FOUND" as const,
        queryForm: null,
        facts: Object.freeze([]) as readonly [],
        reasonCode: "ALBANIAN_EXACT_FORM_INVALID_QUERY" as const,
      });
    }

    const factsForKey = byKey.get(lookupKeyV0_1(queryForm)) ?? [];
    if (factsForKey.length === 0) {
      return Object.freeze({
        status: "SOURCE_NOT_FOUND" as const,
        queryForm,
        facts: Object.freeze([]) as readonly [],
        reasonCode: "ALBANIAN_EXACT_FORM_NOT_FOUND" as const,
      });
    }

    return Object.freeze({
      status: "MATCHES_FOUND" as const,
      queryForm,
      facts: Object.freeze([...factsForKey]),
      reasonCode: null,
    });
  };

  return Object.freeze({
    providerId: ALBANIAN_KAIKKI_SERVER_ONLY_EXACT_LEXICAL_SOURCE_PROVIDER_ID_V0_1,
    runtimeBoundary: "SERVER_ONLY",
    query,
    queryWithMetrics: async (value: unknown) => Object.freeze({
      result: await query(value),
      metrics: Object.freeze({
        indexInitializationCount: 0,
        fullSourceScanCount: 0,
        fullSourceBytesScanned: 0,
        indexedLookupBytesRead: 0,
      }),
    }),
  });
}

function sourceFileFingerprintV0_1(fileStat: {
  size: number;
  mtimeMs: number;
  ctimeMs: number;
  dev: number;
  ino: number;
}): SourceFileFingerprintV0_1 {
  return Object.freeze({
    size: fileStat.size,
    mtimeMs: fileStat.mtimeMs,
    ctimeMs: fileStat.ctimeMs,
    dev: fileStat.dev,
    ino: fileStat.ino,
  });
}

function sameSourceFileFingerprintV0_1(
  left: SourceFileFingerprintV0_1,
  right: SourceFileFingerprintV0_1,
): boolean {
  return left.size === right.size &&
    left.mtimeMs === right.mtimeMs &&
    left.ctimeMs === right.ctimeMs &&
    left.dev === right.dev &&
    left.ino === right.ino;
}

function metricsForIndexV0_1(
  index: SourceIndexStateV0_1,
  indexedLookupBytesRead: number,
): AlbanianKaikkiServerOnlyExactLexicalSourceLookupMetricsV0_1 {
  return Object.freeze({
    indexInitializationCount: index.indexInitializationCount,
    fullSourceScanCount: index.fullSourceScanCount,
    fullSourceBytesScanned: index.fullSourceBytesScanned,
    indexedLookupBytesRead,
  });
}

async function buildSourceIndexV0_1(
  sourcePath: string,
  sourceIdentity: SourceIdentityV0_1,
  diagnosticContext?: AlbanianKaikkiSourceDiagnosticContextV0_1,
): Promise<SourceIndexStateV0_1> {
  const phaseStartedAtNs = diagnosticContext?.beginPhase("lexical_index_construction");
  try {
    return await buildSourceIndexBodyV0_1(sourcePath, sourceIdentity);
  } finally {
    if (phaseStartedAtNs !== undefined) {
      diagnosticContext?.endPhase("lexical_index_construction", phaseStartedAtNs);
    }
  }
}

async function buildSourceIndexBodyV0_1(
  sourcePath: string,
  sourceIdentity: SourceIdentityV0_1,
): Promise<SourceIndexStateV0_1> {
  const expectedSnapshot = sourceIdentity.sourceSnapshot;
  const byLookupKey = new Map<string, SourceRecordRangeV0_1[]>();
  const hash = createHash("sha256");
  const stream = createReadStream(sourcePath, { highWaterMark: 1024 * 1024 });
  let byteCount = 0;
  let pending = Buffer.alloc(0);
  let pendingOffset = 0;
  let physicalRecordOrdinal = 0;

  const processLine = (rawLine: Buffer, recordByteOffset: number): void => {
    const currentPhysicalRecordOrdinal = physicalRecordOrdinal;
    physicalRecordOrdinal += 1;
    const jsonBytes = rawLine.length > 0 && rawLine[rawLine.length - 1] === 0x0d
      ? rawLine.subarray(0, -1)
      : rawLine;
    if (jsonBytes.length === 0) return;

    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonBytes.toString("utf8")) as unknown;
    } catch {
      throw new Error("ALBANIAN_SOURCE_RECORD_FAILURE");
    }
    if (!isRecordV0_1(parsed)) throw new Error("ALBANIAN_SOURCE_RECORD_FAILURE");
    const form = textV0_1(parsed.word);
    if (!form || parsed.lang_code !== "sq") return;

    const lookupKey = lookupKeyV0_1(form);
    const entries = byLookupKey.get(lookupKey) ?? [];
    entries.push(Object.freeze({
      physicalRecordOrdinal: currentPhysicalRecordOrdinal,
      matchOrdinal: entries.length,
      recordByteOffset,
      recordByteLength: jsonBytes.byteLength,
      recordSha256: createHash("sha256").update(jsonBytes).digest("hex"),
    }));
    byLookupKey.set(lookupKey, entries);
  };

  for await (const chunk of stream) {
    const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    hash.update(bytes);
    byteCount += bytes.byteLength;

    const combined = pending.length > 0 ? Buffer.concat([pending, bytes]) : bytes;
    let scanOffset = 0;
    while (true) {
      const lineFeedOffset = combined.indexOf(0x0a, scanOffset);
      if (lineFeedOffset < 0) break;
      processLine(combined.subarray(scanOffset, lineFeedOffset), pendingOffset + scanOffset);
      scanOffset = lineFeedOffset + 1;
    }

    pendingOffset += scanOffset;
    pending = scanOffset === combined.length
      ? Buffer.alloc(0)
      : Buffer.from(combined.subarray(scanOffset));
  }
  if (pending.length > 0) processLine(pending, pendingOffset);

  const sha256 = hash.digest("hex");
  if (byteCount !== expectedSnapshot.bytes || sha256 !== expectedSnapshot.sha256) {
    throw new Error("ALBANIAN_SOURCE_IDENTITY_MISMATCH");
  }

  const sourceFileFingerprint = sourceFileFingerprintV0_1(await stat(sourcePath));
  if (sourceFileFingerprint.size !== byteCount) {
    throw new Error("ALBANIAN_SOURCE_IDENTITY_MISMATCH");
  }

  const frozenEntries = new Map<string, readonly SourceRecordRangeV0_1[]>();
  for (const [lookupKey, entries] of byLookupKey) {
    frozenEntries.set(lookupKey, Object.freeze([...entries]));
  }

  return Object.freeze({
    sourcePath,
    sourceIdentity,
    sourceFileFingerprint,
    byLookupKey: frozenEntries,
    indexInitializationCount: 0,
    fullSourceScanCount: 1,
    fullSourceBytesScanned: byteCount,
  });
}

function sourceIndexCacheKeyV0_1(
  sourcePath: string,
  sourceIdentity: SourceIdentityV0_1,
): string {
  const snapshot = sourceIdentity.sourceSnapshot;
  return `${sourcePath}\u0000${snapshot.sha256}\u0000${snapshot.bytes}`;
}

function getSourceIndexV0_1(
  sourcePath: string,
  sourceIdentity: SourceIdentityV0_1,
  diagnosticContext?: AlbanianKaikkiSourceDiagnosticContextV0_1,
): Promise<SourceIndexStateV0_1> {
  const cacheKey = sourceIndexCacheKeyV0_1(sourcePath, sourceIdentity);
  const existing = sourceIndexPromisesV0_1.get(cacheKey);
  if (existing) return existing;

  const indexInitializationCount = (sourceIndexInitializationCountsV0_1.get(cacheKey) ?? 0) + 1;
  sourceIndexInitializationCountsV0_1.set(cacheKey, indexInitializationCount);
  const indexPromise = buildSourceIndexV0_1(sourcePath, sourceIdentity, diagnosticContext).then((index) => Object.freeze({
    ...index,
    indexInitializationCount,
  }));
  sourceIndexPromisesV0_1.set(cacheKey, indexPromise);
  return indexPromise;
}

async function readSourceRecordRangeV0_1(
  handle: FileHandle,
  entry: SourceRecordRangeV0_1,
): Promise<Buffer> {
  const bytes = Buffer.alloc(entry.recordByteLength);
  let bytesReadTotal = 0;
  while (bytesReadTotal < bytes.byteLength) {
    const result = await handle.read(
      bytes,
      bytesReadTotal,
      bytes.byteLength - bytesReadTotal,
      entry.recordByteOffset + bytesReadTotal,
    );
    if (result.bytesRead === 0) throw new Error("ALBANIAN_SOURCE_READ_FAILURE");
    bytesReadTotal += result.bytesRead;
  }
  return bytes;
}

async function lookupIndexedSourceFileV0_1(
  index: SourceIndexStateV0_1,
  queryForm: string,
): Promise<Readonly<{
  result: AlbanianKaikkiExactLexicalSourceLookupResultV0_1;
  metrics: AlbanianKaikkiServerOnlyExactLexicalSourceLookupMetricsV0_1;
}>> {
  const currentFingerprint = sourceFileFingerprintV0_1(await stat(index.sourcePath));
  if (!sameSourceFileFingerprintV0_1(index.sourceFileFingerprint, currentFingerprint)) {
    throw new Error("ALBANIAN_SOURCE_IDENTITY_MISMATCH");
  }

  const entries = index.byLookupKey.get(lookupKeyV0_1(queryForm)) ?? [];
  if (entries.length === 0) {
    return Object.freeze({
      result: Object.freeze({
        status: "SOURCE_NOT_FOUND" as const,
        queryForm,
        facts: Object.freeze([]) as readonly [],
        reasonCode: "ALBANIAN_EXACT_FORM_NOT_FOUND" as const,
      }),
      metrics: metricsForIndexV0_1(index, 0),
    });
  }

  const handle = await open(index.sourcePath, "r");
  const facts: AlbanianKaikkiExactLexicalSourceFactV0_1[] = [];
  let indexedLookupBytesRead = 0;
  try {
    for (const entry of entries) {
      const recordBytes = await readSourceRecordRangeV0_1(handle, entry);
      indexedLookupBytesRead += recordBytes.byteLength;
      const recordSha256 = createHash("sha256").update(recordBytes).digest("hex");
      if (recordSha256 !== entry.recordSha256) {
        throw new Error("ALBANIAN_SOURCE_IDENTITY_MISMATCH");
      }

      let parsed: unknown;
      try {
        parsed = JSON.parse(recordBytes.toString("utf8")) as unknown;
      } catch {
        throw new Error("ALBANIAN_SOURCE_RECORD_FAILURE");
      }
      if (!isRecordV0_1(parsed)) throw new Error("ALBANIAN_SOURCE_RECORD_FAILURE");
      const form = textV0_1(parsed.word);
      if (!form || parsed.lang_code !== "sq" || lookupKeyV0_1(form) !== lookupKeyV0_1(queryForm)) {
        throw new Error("ALBANIAN_SOURCE_IDENTITY_MISMATCH");
      }
      const fact = sourceFactV0_1(
        parsed,
        entry.physicalRecordOrdinal,
        entry.matchOrdinal,
        index.sourceIdentity,
      );
      if (!fact) throw new Error("ALBANIAN_SOURCE_RECORD_FAILURE");
      facts.push(fact);
    }
  } finally {
    await handle.close();
  }

  return Object.freeze({
    result: Object.freeze({
      status: "MATCHES_FOUND" as const,
      queryForm,
      facts: Object.freeze(facts),
      reasonCode: null,
    }),
    metrics: metricsForIndexV0_1(index, indexedLookupBytesRead),
  });
}

function zeroLookupMetricsV0_1(): AlbanianKaikkiServerOnlyExactLexicalSourceLookupMetricsV0_1 {
  return Object.freeze({
    indexInitializationCount: 0,
    fullSourceScanCount: 0,
    fullSourceBytesScanned: 0,
    indexedLookupBytesRead: 0,
  });
}

function indexedProviderV0_1(
  sourcePath: string,
  sourceIdentity: SourceIdentityV0_1,
  diagnosticContext?: AlbanianKaikkiSourceDiagnosticContextV0_1,
): AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1 {
  const queryWithMetrics = async (
    query: unknown,
  ): Promise<Readonly<{
    result: AlbanianKaikkiExactLexicalSourceLookupResultV0_1;
    metrics: AlbanianKaikkiServerOnlyExactLexicalSourceLookupMetricsV0_1;
  }>> => {
    const queryForm = queryFormV0_1(query);
    if (!queryForm) {
      return Object.freeze({
        result: Object.freeze({
          status: "SOURCE_NOT_FOUND" as const,
          queryForm: null,
          facts: Object.freeze([]) as readonly [],
          reasonCode: "ALBANIAN_EXACT_FORM_INVALID_QUERY" as const,
        }),
        metrics: zeroLookupMetricsV0_1(),
      });
    }

    try {
      const index = await getSourceIndexV0_1(sourcePath, sourceIdentity, diagnosticContext);
      diagnosticContext?.emit("MATERIALIZED", null);
      return await lookupIndexedSourceFileV0_1(index, queryForm);
    } catch (error) {
      const reasonCode = error instanceof Error &&
          (error.message === "ALBANIAN_SOURCE_IDENTITY_MISMATCH" ||
            error.message === "ALBANIAN_SOURCE_READ_FAILURE" ||
            error.message === "ALBANIAN_SOURCE_RECORD_FAILURE")
        ? error.message
        : "ALBANIAN_SOURCE_READ_FAILURE";
      const result = Object.freeze({
        result: unavailableV0_1(reasonCode),
        metrics: zeroLookupMetricsV0_1(),
      });
      diagnosticContext?.emit("UNAVAILABLE", reasonCode);
      return result;
    }
  };

  return Object.freeze({
    providerId: ALBANIAN_KAIKKI_SERVER_ONLY_EXACT_LEXICAL_SOURCE_PROVIDER_ID_V0_1,
    runtimeBoundary: "SERVER_ONLY" as const,
    query: async (query: unknown) => (await queryWithMetrics(query)).result,
    queryWithMetrics,
    async findExpansionPairs(unit: string, position: "prefix" | "suffix") {
      const index = await getSourceIndexV0_1(sourcePath, sourceIdentity, diagnosticContext);
      if (!sameSourceFileFingerprintV0_1(index.sourceFileFingerprint,
        sourceFileFingerprintV0_1(await stat(sourcePath)))) return [];
      return findExpansionPairs(index, lookupKeyV0_1(unit), position);
    },
    async continueExpansionPairs(unit: string, position: "prefix" | "suffix", maxKeys: number) {
      const index = await getSourceIndexV0_1(sourcePath, sourceIdentity, diagnosticContext);
      if (!sameSourceFileFingerprintV0_1(index.sourceFileFingerprint,
        sourceFileFingerprintV0_1(await stat(sourcePath)))) throw new Error("ALBANIAN_SOURCE_IDENTITY_MISMATCH");
      const lookupUnit = lookupKeyV0_1(unit);
      const range = expansionKeyRange(index, lookupUnit, position);
      const pairs: ExpansionPair[] = [];
      if (!range) return { pairs, examined: 0, limited: false };
      const { keys, start, size, count } = range;
      const sampled = new Set(Array.from({ length: count }, (_, i) => Math.floor(i * size / count)));
      let examined = 0;
      for (let i = 0; i < size; i++) {
        if (sampled.has(i)) continue;
        if (examined >= maxKeys) return { pairs, examined, limited: true };
        examined++;
        const pair = expansionPair(index, keys[start + i]!, lookupUnit, position);
        if (pair) pairs.push(pair);
      }
      return { pairs, examined, limited: false };
    },
    async queryWithinExpansionBudget(form: string, budget: { records: number; bytes: number }, maxFormBytes: number) {
      const index = await getSourceIndexV0_1(sourcePath, sourceIdentity, diagnosticContext);
      const entries = index.byLookupKey.get(lookupKeyV0_1(form)) ?? [];
      const bytes = entries.reduce((total, entry) => total + entry.recordByteLength, 0);
      if (entries.length > budget.records || bytes > budget.bytes || bytes > maxFormBytes) return null;
      // Reserve before opening the source. Failed or partial reads keep their reservation.
      budget.records -= entries.length;
      budget.bytes -= bytes;
      return (await lookupIndexedSourceFileV0_1(index, form)).result;
    },
  });
}

export async function createAlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1(
  sourcePath = process.env[ALBANIAN_KAIKKI_LEXICAL_SOURCE_PATH_ENV_V0_1],
  diagnosticContext?: AlbanianKaikkiSourceDiagnosticContextV0_1,
): Promise<AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1> {
  if (!sourcePath) {
    const queryWithMetrics = async (): Promise<Readonly<{
      result: AlbanianKaikkiExactLexicalSourceLookupResultV0_1;
      metrics: AlbanianKaikkiServerOnlyExactLexicalSourceLookupMetricsV0_1;
    }>> => Object.freeze({
      result: unavailableV0_1("ALBANIAN_SOURCE_PATH_NOT_CONFIGURED"),
      metrics: zeroLookupMetricsV0_1(),
    });
    return Object.freeze({
      providerId: ALBANIAN_KAIKKI_SERVER_ONLY_EXACT_LEXICAL_SOURCE_PROVIDER_ID_V0_1,
      runtimeBoundary: "SERVER_ONLY" as const,
      query: async () => unavailableV0_1("ALBANIAN_SOURCE_PATH_NOT_CONFIGURED"),
      queryWithMetrics,
    });
  }

  return indexedProviderV0_1(sourcePath, productionSourceIdentityV0_1, diagnosticContext);
}

export function createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticSourceFileV0_1(
  input: Readonly<{
    sourcePath: string;
    sourceSha256: string;
    sourceBytes: number;
    sourceFamilyId?: string;
    sourceUrl?: string;
  }>,
  diagnosticContext?: AlbanianKaikkiSourceDiagnosticContextV0_1,
): AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1 {
  return indexedProviderV0_1(
    input.sourcePath,
    Object.freeze({
      sourceSnapshot: Object.freeze({
        sourceFamilyId: input.sourceFamilyId ?? "synthetic-albanian-jsonl-fixture-v0.1",
        sourceUrl: input.sourceUrl ?? "synthetic://albanian-jsonl-fixture-v0.1",
        sha256: input.sourceSha256,
        bytes: input.sourceBytes,
      }),
    }),
    diagnosticContext,
  );
}

export function createAlbanianKaikkiServerOnlyExactLexicalSourceProviderForSyntheticFixtureV0_1(
  input: Readonly<{ facts: readonly AlbanianKaikkiExactLexicalSourceFactV0_1[] }>,
): AlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1 {
  return providerFromFactsV0_1(input.facts);
}
