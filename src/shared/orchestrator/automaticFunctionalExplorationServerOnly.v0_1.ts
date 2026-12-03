import {
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_FAMILY_ID_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_SHA256_V0_1,
  ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1,
} from "../openInstrument/albanianKaikkiExactLexicalSourceIdentity.v0_1";
import {
  generalizedPluralLemmaV0_1,
  type GeneralizedFunctionalDiscoveryV0_1,
  type GeneralizedSourceSenseV0_1,
} from "../openInstrument/generalizedFunctionalDiscovery.v0_1";
import { reviewedSeparativeEmbryosV0_1 } from "../openInstrument/nativeSeparativeEventToState.v0_1";
import { publicBetaModelExecutionBlockReasonV0_1 } from "../openInstrument/publicBetaSafety.v0_1";
import type {
  RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  RecursiveFunctionalEmbryoDiscoveryV0_1,
  RecursiveFunctionalSourceReferenceV0_1,
} from "../openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";
import {
  automaticFunctionalExplorationResultSchemaV0_1,
  type AutomaticFunctionalExplorationResultV0_1,
} from "./automaticFunctionalExploration.contract.v0_1";
import { runProposerV0_2 } from "../llm/providers/proposerProvider.v0.2";
import {
  AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1,
  identifyAutomaticFunctionalPartialEvidenceV0_1,
  validateAutomaticFunctionalPartialInvestigationV0_1,
  type AutomaticFunctionalPartialEvidenceV0_1,
} from "./automaticFunctionalPartialInvestigation.v0_1";

const MAX_COMPONENT_EVIDENCE_BYTES = 16 * 1024;
const MAX_RESPONSE_BYTES = 32 * 1024;
const TIMEOUT_MS = 8000;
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

function providerReady(): boolean {
  if (process.env.PROPOSER_PROVIDER?.trim() !== "openai_compat" ||
      !process.env.OPENAI_API_KEY?.trim() || !process.env.OPENAI_MODEL?.trim()) return false;
  try {
    const url = new URL(process.env.OPENAI_BASE_URL?.trim() ?? "");
    return !url.username && !url.password && !url.search && !url.hash &&
      (url.protocol === "https:" ||
        (url.protocol === "http:" && ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname)));
  } catch {
    return false;
  }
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

const PROMPT = `Investigate the smallest plausible meaningful units in the exact spelling, then compare smaller spans with their expansions. Explain what function is kept, added or changed, how components interact, what they affect, and what state or relationship could result. Compare competing senses and boundaries. Leave unresolved parts local and preserve useful partial reasoning. Do not assume a complete word meaning, a closed list of operations, historical proof, an established Voice function, or a winning reading. Source records report standalone facts; any role in this word is a hypothesis. If no evidence matches a plausible span, leave it unresolved or make a clearly uncited exploratory proposal. A nearby lexical lookup supplies no extra written letters. Affix markers are source notation. A written inflection may point to a lemma, without selecting any one of its senses.
Return only JSON. Copy schemaVersion, word, language and evidenceSha256. The only other key is alternatives (zero to 24). Each alternative contains components, interaction, affectedEntities, changedState. Each component contains span {surface,start,end}, hypothesizedFunction (text or null), and optional evidenceRef (exact matching ref, omitted when uncited). Use nonoverlapping proper exact written spans and zero-based half-open Unicode code point positions. Each alternative needs at least one hypothesized function. affectedEntities contains {role,entity} rows, with entity text or null. changedState is text or null. Omitted spans remain unresolved. Do not emit authority fields, new source metadata, or invented transformations.`;

export type AutomaticFunctionalExplorationOutcomeV0_1 =
  | { status: "RETAINED"; investigation: AutomaticFunctionalExplorationResultV0_1 }
  | { status: "NOT_SELECTED" | "TRANSFER_NOT_AUTHORIZED" | "PROVIDER_UNAVAILABLE" | "TIMEOUT" | "REJECTED_OUTPUT" };

export async function investigateAutomaticFunctionalExplorationV0_1(
  word: string, reading: Reading | undefined,
): Promise<AutomaticFunctionalExplorationOutcomeV0_1> {
  if (word.length > 128 || [...word].length < 2 || !/^(?:\p{L}\p{M}*)+$/u.test(word) ||
      !isAutomaticFunctionalExplorationSelectedV0_1(true, "automatic")) return { status: "NOT_SELECTED" };
  // Explicit approval covers the component-only projection sent to the configured provider.
  if (process.env.OPEN_INSTRUMENT_PARTIAL_COMPONENT_TRANSFER !== "1") return { status: "TRANSFER_NOT_AUTHORIZED" };
  if (!providerReady()) return { status: "PROVIDER_UNAVAILABLE" };

  const signal = AbortSignal.timeout(TIMEOUT_MS);
  try {
    const { evidence, evidenceLimitsReached } = collectComponentEvidence(word, reading);
    const evidenceSha256 = identifyAutomaticFunctionalPartialEvidenceV0_1(evidence);
    if (!evidenceSha256) return { status: "REJECTED_OUTPUT" };
    const response = await runProposerV0_2({
      word, mode: "open", systemPrompt: PROMPT,
      userPayload: {
        schemaVersion: AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1,
        ...evidence, evidenceSha256, evidenceLimitsReached,
        attribution: `Kaikki.org Albanian dictionary data projected from ${ALBANIAN_KAIKKI_LEXICAL_SOURCE_URL_V0_1} (Wiktionary via Wiktextract; see https://kaikki.org/dictionary/#copyright-and-license). Reviewed citations apply to standalone meanings only.`,
      },
      maximumOutputTokens: 2048,
      signal,
      rejectRedirects: true,
    }, "openai_compat");
    if (Buffer.byteLength(response.rawText) > MAX_RESPONSE_BYTES) return { status: "REJECTED_OUTPUT" };
    const validated = validateAutomaticFunctionalPartialInvestigationV0_1(JSON.parse(response.rawText), evidence);
    if (!validated.result) return { status: "REJECTED_OUTPUT" };
    const output = automaticFunctionalExplorationResultSchemaV0_1.safeParse({
      ...validated.result, evidenceLimitsReached,
    });
    return output.success ? { status: "RETAINED", investigation: output.data } : { status: "REJECTED_OUTPUT" };
  } catch (error) {
    if (signal.aborted || (error instanceof DOMException && error.name === "TimeoutError")) {
      return { status: "TIMEOUT" };
    }
    return { status: error instanceof SyntaxError ? "REJECTED_OUTPUT" : "PROVIDER_UNAVAILABLE" };
  }
}
