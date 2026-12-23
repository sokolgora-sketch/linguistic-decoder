import { createHash } from "node:crypto";
import { createAlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1 } from "../openInstrument/albanianKaikkiServerOnlyExactLexicalSource.v0_1";
import { discoverTemplateNominations } from "../openInstrument/motivationEngineDiscoveryServerOnly.v0_1";
import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
} from "../openInstrument/albanianKaikkiExactLexicalSourceIdentity.v0_1";
import {
  generalizedPluralLemmaV0_1,
  planGeneralizedFunctionalDiscoveryV0_1,
  type GeneralizedFunctionalDiscoveryV0_1,
  type GeneralizedSourceSenseV0_1,
} from "../openInstrument/generalizedFunctionalDiscovery.v0_1";
import { reviewedSeparativeEmbryosV0_1 } from "../openInstrument/nativeSeparativeEventToState.v0_1";
import { publicBetaModelExecutionBlockReasonV0_1 } from "../openInstrument/publicBetaSafety.v0_1";
import {
  planRecursiveFunctionalEmbryoDiscoveryV0_1,
  type RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  type RecursiveFunctionalEmbryoDiscoveryV0_1,
  type RecursiveFunctionalSourceReferenceV0_1,
} from "../openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";
import {
  automaticFunctionalExplorationResultSchemaV0_1,
  type AutomaticFunctionalExplorationResultV0_1,
} from "./automaticFunctionalExploration.contract.v0_1";
import { runProposerV0_2, type ProposerProviderTokenUsageV0_1 } from "../llm/providers/proposerProvider.v0.2";
import {
  AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1,
  identifyAutomaticFunctionalPartialEvidenceV0_1,
  validateAutomaticFunctionalPartialInvestigationV0_1,
  type AutomaticFunctionalPartialEvidenceV0_1,
} from "./automaticFunctionalPartialInvestigation.v0_1";

const MAX_COMPONENT_EVIDENCE_BYTES = 16 * 1024;
const MAX_RESPONSE_BYTES = 32 * 1024;
const DEFAULT_TIMEOUT_MS = 8000;
const MAX_TIMEOUT_MS = 90000;
const TIMEOUT_ENV = "OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS";
const normalize = (s: string) => s.normalize("NFC").toLocaleLowerCase("sq-AL");
type Evidence = AutomaticFunctionalPartialEvidenceV0_1["components"][number];
type Reading = {
  recursiveFunctionalEmbryoDiscovery?: {
    input: RecursiveFunctionalEmbryoDiscoveryInputV0_1;
    result: RecursiveFunctionalEmbryoDiscoveryV0_1;
  };
  generalizedFunctionalDiscovery?: GeneralizedFunctionalDiscoveryV0_1;
};

export function isAutomaticFunctionalExplorationSelectedV0_1(
  albanian: boolean, providerExecution: string,
): boolean {
  return albanian && providerExecution === "automatic" &&
    !publicBetaModelExecutionBlockReasonV0_1() &&
    process.env.OPEN_INSTRUMENT_AUTO_PROPOSER === "1" &&
    process.env.OPEN_INSTRUMENT_AUTO_PROPOSER_MODE === "exploratory_partial";
}

function providerEndpoint(): URL | null {
  if (process.env.PROPOSER_PROVIDER?.trim() !== "openai_compat" ||
      !process.env.OPENAI_API_KEY?.trim() || !process.env.OPENAI_MODEL?.trim()) return null;
  try {
    const url = new URL(process.env.OPENAI_BASE_URL?.trim() ?? "");
    const loopback = ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname);
    return !url.username && !url.password && !url.search && !url.hash &&
      (url.protocol === "https:" || (url.protocol === "http:" && loopback)) ? url : null;
  } catch {
    return null;
  }
}

export function automaticFunctionalExplorationTimeoutMsV0_1(): number | null {
  const configured = process.env[TIMEOUT_ENV];
  if (typeof configured === "undefined") return DEFAULT_TIMEOUT_MS;
  if (!/^[1-9]\d*$/u.test(configured)) return null;
  const timeoutMs = Number(configured);
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs > MAX_TIMEOUT_MS) return null;
  if (timeoutMs > DEFAULT_TIMEOUT_MS) {
    const endpoint = providerEndpoint();
    if (!endpoint || !["127.0.0.1", "localhost", "[::1]"].includes(endpoint.hostname)) return null;
  }
  return timeoutMs;
}

function providerReady(): boolean {
  return providerEndpoint() !== null;
}

function collectComponentEvidence(word: string, reading: Reading | undefined) {
  const points = [...word];
  const target = normalize(word);
  const rows = new Map<string, Evidence>();
  const recursive = reading?.recursiveFunctionalEmbryoDiscovery;
  const generalized = reading?.generalizedFunctionalDiscovery?.input;
  const spansByForm = new Map<string, Evidence["span"][]>();
  for (let start = 0; start < points.length; start++) {
    for (let end = start + 1; end <= points.length; end++) {
      if (end - start === points.length || /^\p{M}$/u.test(points[start]!) ||
          /^\p{M}$/u.test(points[end] ?? "")) continue;
      const surface = points.slice(start, end).join("");
      const key = normalize(surface);
      const spans = spansByForm.get(key) ?? [];
      spans.push({ surface, start, end });
      spansByForm.set(key, spans);
    }
  }
  const independent = (form: string, gloss: string) => normalize(form) !== target &&
    !normalize(gloss).match(/[\p{L}\p{M}]+/gu)?.includes(target);
  const add = (row: Omit<Evidence, "ref">) => {
    if (!independent(row.lexicalForm, row.source.standaloneMeaning)) return;
    const identity = JSON.stringify(row);
    if (!rows.has(identity)) rows.set(identity, { ref: `component-${rows.size + 1}`, ...row });
  };
  const eligibleKaikki = (source: RecursiveFunctionalSourceReferenceV0_1) => {
    const form = encodeURIComponent(source.form);
    const prefix = `kaikki-albanian-jsonl:word=${form}:ordinal=`;
    const ordinal = source.recordId.slice(prefix.length);
    return source.family === "Kaikki" && independent(source.form, source.gloss) &&
      source.recordId.startsWith(prefix) && /^(0|[1-9]\d*)$/u.test(ordinal) &&
      source.locator === `jsonl://word/${form}/match/${ordinal}`;
  };
  const addKaikki = (source: RecursiveFunctionalSourceReferenceV0_1, span: Evidence["span"], binding: Evidence["binding"]) => {
    if (!eligibleKaikki(source)) return;
    add({ span, lexicalForm: source.form, binding, source: {
      family: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
      snapshotSha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
      recordId: source.recordId, senseId: source.senseId, senseOrdinal: source.senseOrdinal,
      locator: source.locator, status: "SOURCE_REPORTED", standaloneMeaning: source.gloss,
    } });
  };

  // Reuse reviewed standalone facts and the native engine's actual nearby bindings.
  // No native contribution, comparison, or whole-word reasoning goes into the packet.
  for (const embryo of reviewedSeparativeEmbryosV0_1()) {
    for (const span of spansByForm.get(normalize(embryo.form)) ?? []) {
      add({ span, lexicalForm: embryo.form, binding: "EXACT_WRITTEN_FORM", source: {
        family: "reviewed_dictionary_source", snapshotSha256: null, recordId: embryo.sourceId,
        senseId: null, locator: `${embryo.citationUrl} · ${embryo.locator}`,
        citationId: embryo.citationId, status: "reviewed_accepted", standaloneMeaning: embryo.lexicalFunction,
      } });
    }
  }
  for (const partial of recursive?.result.integratedFunctionalReasoning?.partialInvestigations ?? []) {
    for (const { span: { surface, start, end }, sourceReference, binding } of partial.components) {
      if (sourceReference && binding === "NEARBY_LEXICAL_PROBE") {
        addKaikki(sourceReference, { surface, start, end }, binding);
      }
    }
  }
  const sourceOrder = (a: GeneralizedSourceSenseV0_1, b: GeneralizedSourceSenseV0_1) =>
    a.senseOrdinal - b.senseOrdinal || a.glossOrdinal - b.glossOrdinal;
  const sources = [...(recursive?.input.sourceSenses ?? []), ...(generalized?.components ?? [])]
    .filter(eligibleKaikki).sort(sourceOrder);
  const nounsByForm = new Map<string, GeneralizedSourceSenseV0_1[]>();
  for (const source of [...sources, ...(generalized?.componentLemmas ?? [])].sort(sourceOrder)) {
    if (!eligibleKaikki(source) || source.partOfSpeech !== "noun" || generalizedPluralLemmaV0_1(source)) continue;
    const key = normalize(source.form);
    const nouns = nounsByForm.get(key) ?? [];
    nouns.push(source);
    nounsByForm.set(key, nouns);
  }

  // The source's affix marker is lookup notation. Bind only at the marked edge.
  // A plural pointer is evidence for a lemma form, not for any particular sense.
  for (const source of sources) {
    const form = normalize(source.form);
    const suffix = form.startsWith("-");
    if (suffix !== form.endsWith("-")) {
      const written = suffix ? form.slice(1) : form.slice(0, -1);
      for (const span of spansByForm.get(written) ?? []) {
        if (suffix ? span.end === points.length : span.start === 0) {
          addKaikki(source, span, "NEARBY_LEXICAL_PROBE");
        }
      }
    }
    const lemma = generalizedPluralLemmaV0_1(source);
    const bases = lemma ? nounsByForm.get(lemma) : undefined;
    if (!bases?.length) continue;
    for (const span of spansByForm.get(form) ?? []) {
      addKaikki(source, span, "EXACT_WRITTEN_FORM");
      for (const base of bases) addKaikki(base, span, "NEARBY_LEXICAL_PROBE");
    }
  }
  for (const source of sources) {
    for (const span of spansByForm.get(normalize(source.form)) ?? []) {
      addKaikki(source, span, "EXACT_WRITTEN_FORM");
    }
  }

  const components: Evidence[] = [];
  let bytes = 0;
  for (const row of rows.values()) {
    const size = Buffer.byteLength(JSON.stringify(row)) + 1;
    if (components.length === 64 || bytes + size > MAX_COMPONENT_EVIDENCE_BYTES) break;
    components.push(row);
    bytes += size;
  }
  return {
    evidence: { word, language: "sq", components },
    evidenceLimitsReached: components.length < rows.size ||
      recursive?.input.sourceLimitsReached === true || generalized?.sourceLimitsReached === true,
  };
}

async function collectFamilyEvidence(word: string) {
  const provider = await createAlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1();
  const lookup = await provider.queryWithinExpansionBudget?.(word, { records: 24, bytes: 65536 }, 65536);
  const target = normalize(word);
  const owners = lookup?.status === "MATCHES_FOUND" ? lookup.facts.filter((fact) =>
    fact.partOfSpeech === "noun" && normalize(fact.form) === target) : [];
  if (owners.length !== 1) return { rows: [], limited: false };
  const nominations = await discoverTemplateNominations(owners[0]!, provider);
  const rows: NonNullable<AutomaticFunctionalPartialEvidenceV0_1["familyEvidence"]> = [];
  const seen = new Set<string>();
  let bytes = 0;
  for (const { senses, ...nomination } of nominations) {
    for (const sense of senses) {
      if (!sense.senseId || normalize(sense.form) === target ||
        normalize(sense.gloss).match(/[\p{L}\p{M}]+/gu)?.includes(target)) continue;
      const key = JSON.stringify([nomination, sense.recordId, sense.senseId, sense.glossOrdinal]);
      if (seen.has(key)) continue;
      const row = {
        ref: `family-${rows.length + 1}`, lexicalForm: sense.form, ownerRecordId: nomination.owner,
        nominationSha256: createHash("sha256").update(key).digest("hex"),
        source: {
          family: ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
          snapshotSha256: ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
          recordId: sense.recordId, senseId: sense.senseId, senseOrdinal: sense.senseOrdinal,
          locator: sense.locator, status: "SOURCE_REPORTED" as const, standaloneMeaning: sense.gloss,
        },
      };
      bytes += Buffer.byteLength(JSON.stringify(row)) + 1;
      if (rows.length === 12 || bytes > 4096) return { rows, limited: true };
      seen.add(key);
      rows.push(row);
    }
  }
  return { rows, limited: false };
}

// Additional wire bytes only. Never evict trusted evidence to fit a hint.
const MAX_INVESTIGATION_HINT_BYTES = 4096;

function projectInvestigationPaths({ word, components }: AutomaticFunctionalPartialEvidenceV0_1) {
  const points = [...word];
  const key = ({ start, end }: Evidence["span"]) => start + ":" + end;
  const grouped = new Map<string, { span: Evidence["span"]; evidenceRefs: string[] }>();
  for (const { ref, span } of components) {
    const id = key(span);
    const group = grouped.get(id);
    if (group) group.evidenceRefs.push(ref);
    else grouped.set(id, { span, evidenceRefs: [ref] });
  }
  const spans: Record<string, { span: Evidence["span"]; evidenceRefs: string[]; meaning?: null }> = {};
  const combinations: [string, string][] = [];
  const expansions: [string, string][] = [];
  const hints = { spans, combinations, expansions, omitted: false };
  const fits = () => Buffer.byteLength(JSON.stringify({ investigationPaths: { ...hints, omitted: false } }))
    <= MAX_INVESTIGATION_HINT_BYTES;
  const exact = ({ start, end, surface }: Evidence["span"]) =>
    points.slice(start, end).join("") === surface && end <= points.length &&
    !/^\p{M}$/u.test(points[start] ?? "") && !/^\p{M}$/u.test(points[end] ?? "");

  for (const [id, group] of grouped) {
    spans[id] = group;
    if (!fits()) {
      delete spans[id];
      hints.omitted = true;
      break;
    }
  }
  const generalized = planGeneralizedFunctionalDiscoveryV0_1(word);
  const recursive = planRecursiveFunctionalEmbryoDiscoveryV0_1(word);
  hints.omitted ||= recursive?.capped === true;
  const seenCombinations = new Set<string>();
  splits: for (const [left, right] of generalized?.splits ?? []) {
    for (const leftSpan of [left.span, ...left.smaller]) {
      for (const rightSpan of [right.span, ...right.smaller]) {
        const a = key(leftSpan);
        const b = key(rightSpan);
        if (!exact(leftSpan) || !exact(rightSpan) || !spans[a] || !spans[b] ||
            leftSpan.end > rightSpan.start || seenCombinations.has(a + "/" + b)) continue;
        combinations.push([a, b]);
        if (!fits()) {
          combinations.pop();
          hints.omitted = true;
          break splits;
        }
        seenCombinations.add(a + "/" + b);
      }
    }
  }
  for (const { base, expanded } of recursive?.edges ?? []) {
    const from = key(base);
    const to = key(expanded);
    if (!spans[from]?.evidenceRefs.length || !exact(base) || !exact(expanded)) continue;
    const isNew = !spans[to];
    if (isNew) {
      const { start, end, surface } = expanded;
      spans[to] = { span: { start, end, surface }, evidenceRefs: [], meaning: null };
    }
    expansions.push([from, to]);
    if (!fits()) {
      expansions.pop();
      if (isNew) delete spans[to];
      hints.omitted = true;
    }
  }
  return hints;
}

const PROMPT = `Investigate the smallest plausible meaningful units in the exact spelling, then compare smaller spans with their expansions. Explain what function is kept, added or changed, how components interact, what they affect, and what state or relationship could result. Compare competing senses and boundaries. Leave unresolved parts local and preserve useful partial reasoning. Do not assume a complete word meaning, a closed list of operations, historical proof, an established Voice function, or a winning reading. Source records report standalone facts; any role in this word is a hypothesis. If no evidence matches a plausible span, leave it unresolved or make a clearly uncited exploratory proposal. A nearby lexical lookup supplies no extra written letters. Affix markers are source notation. A written inflection may point to a lemma, without selecting any one of its senses.
Return only JSON. Copy schemaVersion, word, language and evidenceSha256. The only other key is alternatives (zero to 24). Each alternative contains components, interaction, affectedEntities, changedState. Each component contains span {surface,start,end}, hypothesizedFunction (text or null), and optional evidenceRef (exact matching ref, omitted when uncited). Use nonoverlapping proper exact written spans and zero-based half-open Unicode code point positions. Each alternative needs at least one hypothesized function. affectedEntities contains {role,entity} rows, with entity text or null. changedState is text or null. Omitted spans remain unresolved. Do not emit authority fields, new source metadata, or invented transformations.`;

// Generation shape mirrors Stage A; the unchanged validator remains authoritative.
const stringOrNull = { type: ["string", "null"] };
const proposalShape = {
  type: "object", additionalProperties: false,
  required: ["alternatives"], properties: { alternatives: {
    type: "array", maxItems: 24, items: {
      type: "object", additionalProperties: false,
      required: ["components", "interaction", "affectedEntities", "changedState"],
      properties: {
        components: { type: "array", minItems: 1, maxItems: 16, items: {
          type: "object", additionalProperties: false,
          required: ["span", "hypothesizedFunction"], properties: {
            span: { type: "object", additionalProperties: false, required: ["surface", "start", "end"], properties: {
              surface: { type: "string", minLength: 1, maxLength: 128 },
              start: { type: "integer", minimum: 0 }, end: { type: "integer", minimum: 1 },
            } },
            evidenceRef: { type: "string", minLength: 1, maxLength: 128 },
            hypothesizedFunction: { ...stringOrNull, maxLength: 600 },
          },
        } },
        interaction: { type: "string", minLength: 1, maxLength: 1000 },
        affectedEntities: { type: "array", maxItems: 12, items: {
          type: "object", additionalProperties: false, required: ["role", "entity"], properties: {
            role: { type: "string", minLength: 1, maxLength: 128 }, entity: { ...stringOrNull, maxLength: 400 },
          },
        } },
        changedState: { ...stringOrNull, maxLength: 600 },
      },
    },
  } },
};
const familyProposalShape = {
  ...proposalShape,
  properties: { alternatives: {
    ...proposalShape.properties.alternatives,
    items: {
      ...proposalShape.properties.alternatives.items,
      properties: {
        ...proposalShape.properties.alternatives.items.properties,
        familyEvidenceRefs: { type: "array", maxItems: 12, items: { type: "string", pattern: "^family-[1-9][0-9]*$" } },
      },
    },
  } },
};
const FAMILY_PROMPT = " Family evidence contains standalone lexical facts selected for local investigation. Their functions in this word remain hypotheses. Cite relevant familyEvidenceRefs on the alternative. Explain how the related sense may clarify expansion, interaction, action or result. Never use a family reference as component evidence or assign it a written span.";
const LOCAL_PROMPT = `Investigate small meaningful written spans and their expansions using the supplied component facts. Propose specific functions, interactions, participants and resulting states. Preserve alternatives and unresolved parts. Standalone source meanings are facts; their roles here are exploratory hypotheses. Nearby lookups add no written letters; affix markers are notation. Use exact nonoverlapping proper spans with zero-based half-open Unicode positions. Cite evidenceRef only for a matching supplied span. Do not invent source facts, transforms, authority or individual Voice functions. Return only the schema's alternatives object; trusted identity is supplied by the server. Uncited hypotheses are allowed; no complete interpretation is required. Use investigationPaths to compare competing senses at the same span in separate readings, try single spans or nonoverlapping combinations, and investigate embryo-to-expansion paths. An expansion with no references has unresolved meaning. In interaction, explain what the expansion retains, adds or changes and how it might contribute to the word. Identify the affected entity, property or relationship and the action or resulting state. Describe nesting in the explanation or in separate alternatives; never submit overlapping components or the whole word as a component.`;

export type AutomaticFunctionalExplorationOutcomeV0_1 =
  | { status: "RETAINED"; investigation: AutomaticFunctionalExplorationResultV0_1; diagnostic?: SafeExplorationDiagnosticV0_1 }
  | { status: "NOT_SELECTED" | "TRANSFER_NOT_AUTHORIZED" | "PROVIDER_UNAVAILABLE" | "TIMEOUT" | "REJECTED_OUTPUT"; diagnostic?: SafeExplorationDiagnosticV0_1 };

type SafeExplorationDiagnosticV0_1 = {
  reason: "RETAINED" | "MALFORMED_OR_TRUNCATED_JSON" | "INVALID_PROPOSAL_ENVELOPE" | "EVIDENCE_IDENTITY_MISMATCH" | "VALIDATOR_REJECTED" | "REJECTED_COMPONENTS" | "NO_VALID_ALTERNATIVES" | "OUTPUT_TOO_LARGE" | "TIMEOUT" | "PROVIDER_ERROR";
  providerDurationMs: number | null;
  usage: ProposerProviderTokenUsageV0_1 | null;
  completionReason: string | null;
};

function localExplorationDiagnosticV0_1(
  local: boolean,
  reason: SafeExplorationDiagnosticV0_1["reason"],
  providerDurationMs: number | null = null,
  usage: ProposerProviderTokenUsageV0_1 | null = null,
  completionReason: string | null = null,
): SafeExplorationDiagnosticV0_1 | undefined {
  try {
    if (!local || process.env.OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS !== "1") return undefined;
    const boundedDuration = typeof providerDurationMs === "number" && Number.isFinite(providerDurationMs)
      ? Math.max(0, Math.min(90000, Math.round(providerDurationMs)))
      : null;
    const safeUsage = usage && [usage.promptTokens, usage.completionTokens, usage.totalTokens]
      .every((n) => Number.isSafeInteger(n) && n >= 0 && n <= 1_000_000) ? usage : null;
    const safeCompletionReason = ["stop", "length", "tool_calls", "content_filter"].includes(completionReason ?? "") ? completionReason : null;
    const detail = { reason, providerDurationMs: boundedDuration, usage: safeUsage, completionReason: safeCompletionReason };
    console.info("[analyze-v2] local functional exploration diagnostic", detail);
    return detail;
  } catch {
    // Local diagnostics must never affect the Analyze result.
    return undefined;
  }
}

export async function investigateAutomaticFunctionalExplorationV0_1(
  word: string, reading: Reading | undefined,
): Promise<AutomaticFunctionalExplorationOutcomeV0_1> {
  if (word.length > 128 || [...word].length < 2 || !/^(?:\p{L}\p{M}*)+$/u.test(word) ||
      !isAutomaticFunctionalExplorationSelectedV0_1(true, "automatic")) return { status: "NOT_SELECTED" };
  // Explicit approval covers the component-only projection sent to the configured provider.
  if (process.env.OPEN_INSTRUMENT_PARTIAL_COMPONENT_TRANSFER !== "1") return { status: "TRANSFER_NOT_AUTHORIZED" };
  if (!providerReady()) return { status: "PROVIDER_UNAVAILABLE" };
  const timeoutMs = automaticFunctionalExplorationTimeoutMsV0_1();
  if (timeoutMs === null) return { status: "PROVIDER_UNAVAILABLE" };

  const endpoint = providerEndpoint()!;
  const local = ["127.0.0.1", "localhost", "[::1]"].includes(endpoint.hostname);
  const structured = local && process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION === "1";
  const signal = AbortSignal.timeout(timeoutMs);
  let startedAt: number | null = null;
  let providerDurationMs: number | null = null;
  let responseMeta: { usage: ProposerProviderTokenUsageV0_1 | null; completionReason: string | null } = { usage: null, completionReason: null };
  try {
    const { evidence: componentsOnly, evidenceLimitsReached } = collectComponentEvidence(word, reading);
    // The existing component opt-in never authorizes additional family evidence.
    // Numeric loopback avoids DNS without changing the ordinary provider lane.
    const familyAllowed = structured && ["127.0.0.1", "[::1]"].includes(endpoint.hostname) &&
      process.env.OPEN_INSTRUMENT_LOCAL_FAMILY_EVIDENCE === "1";
    const family = familyAllowed ? await collectFamilyEvidence(word).catch(() => ({ rows: [], limited: true })) :
      { rows: [], limited: false };
    const evidence = family.rows.length ? { ...componentsOnly, familyEvidence: family.rows } : componentsOnly;
    const evidenceSha256 = identifyAutomaticFunctionalPartialEvidenceV0_1(evidence);
    if (!evidenceSha256) return { status: "REJECTED_OUTPUT" };
    const investigationPaths = structured ? projectInvestigationPaths(componentsOnly) : null;
    startedAt = performance.now();
    const response = await runProposerV0_2({
      word, mode: "open", systemPrompt: structured ? LOCAL_PROMPT + (family.rows.length ? FAMILY_PROMPT : "") : PROMPT,
      ...(structured ? { responseFormat: { type: "json_schema" as const, json_schema: { name: "functional_partial", strict: true, schema: family.rows.length ? familyProposalShape : proposalShape } } } : {}),
      userPayload: {
        schemaVersion: AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1,
        ...componentsOnly, evidenceSha256, evidenceLimitsReached: evidenceLimitsReached || family.limited,
        ...(family.rows.length ? { familyEvidence: family.rows.map(({ ref, lexicalForm, source }) =>
          ({ ref, lexicalForm, source })) } : {}),
        ...(investigationPaths ? { investigationPaths } : {}),
        attribution: `Kaikki.org Albanian dictionary data projected from ${ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1} (Wiktionary via Wiktextract; see https://kaikki.org/dictionary/#copyright-and-license). Reviewed citations apply to standalone meanings only.`,
      },
      maximumOutputTokens: 2048,
      signal,
      rejectRedirects: true,
    }, "openai_compat");
    providerDurationMs = performance.now() - startedAt;
    responseMeta = { usage: response.usage ?? null, completionReason: typeof response.meta?.completionReason === "string" ? response.meta.completionReason : null };
    const diag = (reason: SafeExplorationDiagnosticV0_1["reason"]) => localExplorationDiagnosticV0_1(local, reason, providerDurationMs, responseMeta.usage, responseMeta.completionReason);
    if (Buffer.byteLength(response.rawText) > MAX_RESPONSE_BYTES) return { status: "REJECTED_OUTPUT", diagnostic: diag("OUTPUT_TOO_LARGE") };
    const generated = JSON.parse(response.rawText);
    if (structured && (!generated || typeof generated !== "object" || Array.isArray(generated) || Object.keys(generated).length !== 1 || !Array.isArray(generated.alternatives))) return { status: "REJECTED_OUTPUT", diagnostic: diag("INVALID_PROPOSAL_ENVELOPE") };
    const proposal = structured ? { schemaVersion: AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1, word, language: evidence.language, evidenceSha256, alternatives: generated.alternatives } : generated;
    const validated = validateAutomaticFunctionalPartialInvestigationV0_1(proposal, evidence);
    if (!validated.result) {
      const reason = validated.status === "EVIDENCE_MISMATCH" ? "EVIDENCE_IDENTITY_MISMATCH" : validated.status === "NO_VALID_ALTERNATIVES" ? "NO_VALID_ALTERNATIVES" : "VALIDATOR_REJECTED";
      return { status: "REJECTED_OUTPUT", diagnostic: diag(reason) };
    }
    const output = automaticFunctionalExplorationResultSchemaV0_1.safeParse({
      ...validated.result, evidenceLimitsReached: evidenceLimitsReached || family.limited,
    });
    if (!output.success) return { status: "REJECTED_OUTPUT", diagnostic: diag("REJECTED_COMPONENTS") };
    const diagnostic = diag("RETAINED");
    return { status: "RETAINED", investigation: output.data, ...(diagnostic ? { diagnostic } : {}) };
  } catch (error) {
    const isTimeout = signal.aborted || (error instanceof DOMException && error.name === "TimeoutError");
    const reason = error instanceof SyntaxError ? "MALFORMED_OR_TRUNCATED_JSON" : isTimeout ? "TIMEOUT" : "PROVIDER_ERROR";
    providerDurationMs ??= startedAt === null ? null : performance.now() - startedAt;
    const diagnostic = localExplorationDiagnosticV0_1(local, reason, providerDurationMs, responseMeta.usage, responseMeta.completionReason);

    if (isTimeout) {
      return { status: "TIMEOUT", ...(diagnostic ? { diagnostic } : {}) };
    }
    return { status: error instanceof SyntaxError ? "REJECTED_OUTPUT" : "PROVIDER_UNAVAILABLE", ...(diagnostic ? { diagnostic } : {}) };
  }
}
