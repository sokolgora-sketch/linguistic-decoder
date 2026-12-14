import { bindAcquiredCausalRoleV0_1, type AcquiredCausalEvidenceV0_1, type CausalCrosswalkV0_1 } from "./acquiredFunctionalRelationship.v0_1";
import type { ContextualConsequenceV0_1, ExpansionRoleRelationV0_1 } from "./recursiveFunctionalEmbryoDiscovery.v0_1";
import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import { isAbsolute } from "node:path";
import JSZip from "jszip";
import {
  materializePinnedGcsSourceV0_1,
  readPinnedGcsSourceConfigV0_1,
} from "./pinnedGcsSourceMaterializer.v0_1";
import {
  domainToAgentGlossTermsV0_1,
  NATIVE_AGENT_OEWN_SHA256_V0_1,
  type OewnAgentFrameV0_1,
} from "./albanianNativeDomainToAgent.v0_1";
import {
  NATIVE_COGNITIVE_STATE_OEWN_SENSE_ID_BY_LEMMA_V0_1,
  type OewnCognitiveStateFrameV0_1,
} from "./nativeCognitiveStateToContent.v0_1";
import type { GeneralizedSourceSenseV0_1 } from "./generalizedFunctionalDiscovery.v0_1";
import type { IndependentCompositionComparisonV0_1 } from "./independentFunctionalComposition.v0_1";

export const OEWN_AGENT_ARCHIVE_PATH_ENV_V0_1 = "OPEN_INSTRUMENT_OEWN_2025_ARCHIVE_PATH";
const OEWN_ARCHIVE_BYTES = 9_986_555;

export async function resolveOewnArchivePathServerOnlyV0_1(): Promise<string | null> {
  const localPath = process.env[OEWN_AGENT_ARCHIVE_PATH_ENV_V0_1];
  if (localPath) return localPath;

  const { config } = readPinnedGcsSourceConfigV0_1("OPEN_INSTRUMENT_OEWN_2025");
  if (!config) return null;
  const result = await materializePinnedGcsSourceV0_1(config, {
    expectedBytes: OEWN_ARCHIVE_BYTES,
    expectedSha256: NATIVE_AGENT_OEWN_SHA256_V0_1,
    fileName: "english-wordnet-2025-json.zip",
  });
  return result.status === "MATERIALIZED" ? result.sourcePath : null;
}

type VerbSense = { id: string; synset: string; sent?: string[]; subcat?: string[]; event?: string[]; by_means_of?: string[] };
type LexicalEntries = Record<string, {
  n?: { sense?: { id: string; synset: string }[] };
  v?: { sense?: VerbSense[]; form?: string[] };
}>;
type DefinitionSynsets = Record<string, { definition?: string[]; hypernym?: string[]; members?: string[]; causes?: string[]; ili?: string }>;
type FrameLookup = (glosses: readonly string[]) => Promise<OewnAgentFrameV0_1[]>;
type CognitiveFrameLookup = (glosses: readonly string[]) => Promise<OewnCognitiveStateFrameV0_1[]>;
type CompositionLookup = (lemmas: readonly string[]) => Promise<IndependentCompositionComparisonV0_1[]>;
type OewnDefinitionComparisons = Readonly<{
  senses: GeneralizedSourceSenseV0_1[];
  capped: boolean;
  contextualConsequences?: ContextualConsequenceV0_1[];
  expansionRoleRelations?: ExpansionRoleRelationV0_1[];
}>;
export type OewnVerbFormV0_1 = Readonly<{
  family: "OEWN";
  lemma: string;
  form: string;
  formOrdinal: number;
  locator: string;
}>;
type OewnLookups = Readonly<{
  agent: FrameLookup;
  cognitive: CognitiveFrameLookup;
  composition: CompositionLookup;
  definitions: (lemmas: readonly string[], contextualLemmas?: readonly string[]) => Promise<OewnDefinitionComparisons>;
  causalRoles: (lemmas: readonly string[], crosswalk?: CausalCrosswalkV0_1) => Promise<AcquiredCausalEvidenceV0_1[]>;
  verbForms: (lemma: string) => Promise<OewnVerbFormV0_1[]>;
}>;

// WordNet lexicographer file numbers 03–43, in sense-key order.
const DEFINITION_FILES = [
  "noun.Tops", "noun.act", "noun.animal", "noun.artifact", "noun.attribute", "noun.body",
  "noun.cognition", "noun.communication", "noun.event", "noun.feeling", "noun.food", "noun.group",
  "noun.location", "noun.motive", "noun.object", "noun.person", "noun.phenomenon", "noun.plant",
  "noun.possession", "noun.process", "noun.quantity", "noun.relation", "noun.shape", "noun.state",
  "noun.substance", "noun.time", "verb.body", "verb.change", "verb.cognition", "verb.communication",
  "verb.competition", "verb.consumption", "verb.contact", "verb.creation", "verb.emotion", "verb.motion",
  "verb.perception", "verb.possession", "verb.social", "verb.stative", "verb.weather",
] as const;

const COMPOSITION_SYNSET_FILES: Readonly<Record<string, string>> = {
  "04": "noun.act.json",
  "11": "noun.event.json",
  "22": "noun.process.json",
  "24": "noun.relation.json",
  "26": "noun.state.json",
};

let cached: { path: string; lookup: Promise<OewnLookups | null> } | undefined;

async function openFrameLookup(path: string): Promise<OewnLookups | null> {
  try {
    const info = await stat(path);
    if (!info.isFile() || info.size !== OEWN_ARCHIVE_BYTES) return null;
    const bytes = await readFile(path);
    if (bytes.length !== OEWN_ARCHIVE_BYTES ||
      createHash("sha256").update(bytes).digest("hex") !== NATIVE_AGENT_OEWN_SHA256_V0_1) return null;
    const zip = await JSZip.loadAsync(bytes);
    const persons = zip.file("noun.person.json");
    const cognition = zip.file("verb.cognition.json");
    if (!persons || !cognition) return null;
    const synsets = JSON.parse(await persons.async("string")) as DefinitionSynsets;
    const cognitiveSynsets = JSON.parse(await cognition.async("string")) as DefinitionSynsets;
    const files = new Map<string, Promise<LexicalEntries>>();
    const lexicalEntry = async (lemma: string, initial: string) => {
      const member = zip.file(`entries-${initial}.json`);
      if (!member) return undefined;
      let table = files.get(initial);
      if (!table) {
        table = member.async("string").then((data) => JSON.parse(data) as LexicalEntries);
        files.set(initial, table);
      }
      const entries = await table;
      return Object.prototype.hasOwnProperty.call(entries, lemma) ? entries[lemma] : undefined;
    };
    const agent: FrameLookup = async (glosses) => {
      const lemmas = [...new Set(domainToAgentGlossTermsV0_1(glosses).map((gloss) => gloss.toLowerCase()))];
      const results = await Promise.all(lemmas.map(async (lemma) => {
        const initial = lemma[0];
        if (!initial || !/^[a-z]$/u.test(initial)) return [];
        const entry = await lexicalEntry(lemma, initial);
        if (!entry) return [];
        return (entry.n?.sense ?? []).flatMap(({ id, synset }) => {
          const definition = synsets[synset]?.definition?.join("; ");
          return definition ? [{ lemma, senseId: id, synsetId: synset, definition, semanticCategory: "noun.person" as const }] : [];
        });
      }));
      return results.flat();
    };
    const cognitive: CognitiveFrameLookup = async (glosses) => {
      const lemmas = [...new Set(glosses.flatMap((gloss) =>
        (gloss.match(/[a-z]+/giu) ?? []).map((token) => token.toLowerCase()),
      ).filter((lemma) => lemma !== "to"))];
      const results = await Promise.all(lemmas.map(async (lemma) => {
        const initial = lemma[0];
        if (!initial || !/^[a-z]$/u.test(initial)) return [];
        const entry = await lexicalEntry(lemma, initial);
        if (!entry) return [];
        const selectedSenseId = NATIVE_COGNITIVE_STATE_OEWN_SENSE_ID_BY_LEMMA_V0_1[lemma];
        if (!selectedSenseId) return [];
        return (entry.v?.sense ?? []).flatMap(({ id, synset }) => {
          if (id !== selectedSenseId) return [];
          const definition = cognitiveSynsets[synset]?.definition?.join("; ");
          return definition
            ? [{ lemma, senseId: id, synsetId: synset, definition, semanticCategory: "verb.cognition" as const }]
            : [];
        });
      }));
      return results.flat();
    };
    const compositionSynsets = new Map<string, Promise<DefinitionSynsets>>();
    const composition: CompositionLookup = async (lemmas) => {
      const comparisons = await Promise.all([...new Set(lemmas)].map(async (lemma) => {
        const initial = lemma[0];
        if (!initial || !/^[a-z]+(?:[ -][a-z]+)*$/u.test(lemma)) return [];
        const entry = await lexicalEntry(lemma, initial);
        if (!entry) return [];
        return (await Promise.all((entry.n?.sense ?? []).map(async ({ id, synset }) => {
          const lexicalFile = COMPOSITION_SYNSET_FILES[id.split(":")[1] ?? ""];
          if (!lexicalFile) return [];
          const file = zip.file(lexicalFile);
          if (!file) return [];
          let records = compositionSynsets.get(lexicalFile);
          if (!records) {
            records = file.async("string").then((data) => JSON.parse(data) as DefinitionSynsets);
            compositionSynsets.set(lexicalFile, records);
          }
          const definition = (await records)[synset]?.definition?.join("; ");
          return definition ? [{ lemma, senseId: id, synsetId: synset, definition }] : [];
        }))).flat();
      }));
      return comparisons.flat();
    };
    const generalizedDefinitionCache = new Map<string, Promise<DefinitionSynsets>>();
    const generalizedDefinitionsFor = (lexicalFile: string) => {
      const existing = compositionSynsets.get(lexicalFile);
      if (existing) return existing;
      const file = zip.file(lexicalFile);
      if (!file) return undefined;
      const records = generalizedDefinitionCache.get(lexicalFile) ??
        file.async("string").then((data) => JSON.parse(data) as DefinitionSynsets);
      generalizedDefinitionCache.delete(lexicalFile);
      generalizedDefinitionCache.set(lexicalFile, records);
      if (generalizedDefinitionCache.size > 4) {
        const oldest = generalizedDefinitionCache.keys().next().value;
        if (oldest !== undefined) generalizedDefinitionCache.delete(oldest);
      }
      return records;
    };
    const definitions: OewnLookups["definitions"] = async (lemmas, contextualLemmas) => {
      let capped = false;
      const entries = await Promise.all([...new Set(lemmas)].map(async (lemma) => {
        const initial = lemma[0];
        if (!initial || !/^[a-z]+(?:[ -][a-z]+){0,2}$/u.test(lemma)) return [];
        const entry = await lexicalEntry(lemma, initial);
        if (!entry) return [];
        const senses = (["n", "v"] as const).flatMap((pos) =>
          (entry[pos]?.sense ?? []).map((sense, senseOrdinal) => ({ ...sense, lemma, senseOrdinal, pos })),
        );
        if (senses.length > 8) capped = true;
        return senses.slice(0, 8);
      }));
      const results: GeneralizedSourceSenseV0_1[] = [];
      const contextualConsequences: ContextualConsequenceV0_1[] = [];
      // Load one category at a time per request. Keep the legacy lookups and
      // their resident category cache separate from the broader comparisons.
      for (const { id, synset, lemma, senseOrdinal, pos } of entries.flat()) {
        const lexicalFile = DEFINITION_FILES[Number(id.split(":")[1]) - 3];
        if (!lexicalFile?.startsWith(pos === "n" ? "noun." : "verb.")) continue;
        const table = generalizedDefinitionsFor(lexicalFile + ".json");
        const records = table ? await table : undefined;
        const record = records?.[synset];
        const gloss = record?.definition?.join("; ");
        if (!record || !gloss) continue;
        const source: GeneralizedSourceSenseV0_1 = {
          family: "OEWN", form: lemma, partOfSpeech: pos === "n" ? "noun" : "verb",
          recordId: synset, locator: `oewn:2025:${synset}#${id}`,
          senseId: id, senseOrdinal, glossOrdinal: 0, gloss,
        };
        results.push(source);
        if (pos !== "n" || !contextualLemmas?.includes(lemma) || gloss.length > 1200) continue;
        // Keep the optional comparison tied to an actual direct parent in the
        // category already read. The child itself remains a usable witness.
        const parents = (record.hypernym ?? []).slice(0, 4).flatMap((parent) => {
          if (!/^\d{8}-n$/u.test(parent) || parent === synset) return [];
          const parentRecord = records?.[parent];
          const form = parentRecord?.members?.[0];
          const definition = parentRecord?.definition?.join("; ");
          if (!form || form.length > 80 || !definition || definition.length > 1200 ||
            !/\bleads to\b/iu.test(definition)) return [];
          return [{ recordId: parent, form, locator: `oewn:2025:${synset}#hypernym/${parent}`, gloss: definition }];
        });
        if (contextualConsequences.length < 16) {
          contextualConsequences.push(...(parents.length
            ? parents.map((parent) => ({ child: source, parent })) : [{ child: source }]).slice(0, 16 - contextualConsequences.length));
        }
      }
      // Project only endpoints in this bounded comparison read. Neither a
      // spelling match nor a newly queried endpoint can replace the sense key.
      const nounIds = new Set(results.filter(({ partOfSpeech }) => partOfSpeech === "noun").map(({ senseId }) => senseId));
      const verbIds = new Set(results.filter(({ partOfSpeech }) => partOfSpeech === "verb").map(({ senseId }) => senseId));
      const expansionRoleRelations = entries.flat().flatMap((entry) => {
        if (entry.pos !== "v" || !verbIds.has(entry.id)) return [];
        const sense: VerbSense = entry;
        return (["event", "by_means_of"] as const).flatMap((field) =>
          (sense[field] ?? []).slice(0, 8).flatMap((endpointSenseId, ordinal) => nounIds.has(endpointSenseId) ? [{
            field, ownerSenseId: sense.id, endpointSenseId, ordinal,
          }] : []));
      }).slice(0, 16);
      return { senses: results, capped, ...(contextualConsequences.length ? { contextualConsequences } : {}),
        ...(expansionRoleRelations.length ? { expansionRoleRelations } : {}) };
    };
    let mappedVerbCategories: Promise<Map<string, DefinitionSynsets | undefined>> | undefined;
    const loadMappedVerbCategories = () => mappedVerbCategories ??= (async () => {
      const categories = new Map<string, DefinitionSynsets | undefined>();
      for (const category of DEFINITION_FILES.filter((name) => name.startsWith("verb."))) {
        categories.set(category, await generalizedDefinitionsFor(category + ".json"));
      }
      return categories;
    })();
    const causalRoles: OewnLookups["causalRoles"] = async (lemmas, crosswalk) => {
      const results: AcquiredCausalEvidenceV0_1[] = [];
      const categories = crosswalk ? await loadMappedVerbCategories() : new Map<string, DefinitionSynsets | undefined>();
      const readSense = async (sense: VerbSense) => {
        const category = DEFINITION_FILES[Number(sense.id.split(":")[1]) - 3];
        if (!category?.startsWith("verb.")) return undefined;
        return (categories.has(category) ? categories.get(category) : await generalizedDefinitionsFor(category + ".json"))?.[sense.synset];
      };
      // Destination IDs are supplied by the pinned graph. Search verb
      // categories only until the destination is found, once per request.
      const destinations = new Map<string, DefinitionSynsets[string] | undefined>();
      let mappedSynset: string | undefined;
      if (crosswalk) {
        const matches = [...categories.values()].flatMap((rows) => Object.entries(rows ?? {})
          .filter(([, row]) => row.ili === crosswalk.ili));
        if (matches.length !== 1 || !matches[0]?.[1].causes?.length) return [];
        mappedSynset = matches[0][0];
        lemmas = (matches[0][1].members ?? []).filter((lemma) => /^[a-z]{2,32}$/u.test(lemma));
      }
      for (const lemma of lemmas.slice(0, 2)) {
        if (!/^[a-z]{2,32}$/u.test(lemma)) continue;
        const sources = (await lexicalEntry(lemma, lemma[0]!))?.v?.sense?.slice(0, 8) ?? [];
        for (const source of sources) {
          if (mappedSynset && source.synset !== mappedSynset) continue;
          const frame = source.subcat?.includes("vtai") ? "vtai" : source.subcat?.includes("vtii") ? "vtii" : null;
          if (!frame || !source.sent?.length) continue;
          const owner = await readSense(source);
          const definition = owner?.definition?.[0];
          if (!definition) continue;
          for (const synset of owner.causes?.slice(0, 2) ?? []) {
            if (!destinations.has(synset)) {
              if (destinations.size === 4) continue;
              for (const category of DEFINITION_FILES.filter((name) => name.startsWith("verb."))) {
                if (!categories.has(category)) categories.set(category, await generalizedDefinitionsFor(category + ".json"));
                const destination = categories.get(category)?.[synset];
                if (destination) {
                  destinations.set(synset, destination);
                  break;
                }
              }
              if (!destinations.has(synset)) destinations.set(synset, undefined);
            }
            const destination = destinations.get(synset);
            const resultDefinition = destination?.definition?.[0];
            if (!resultDefinition) continue;
            for (const target of destination.members?.slice(0, 8) ?? []) {
              const senses = (await lexicalEntry(target, target[0]!))?.v?.sense?.slice(0, 8) ?? [];
              for (const result of senses.filter((sense) => sense.synset === synset && sense.subcat?.includes("vii"))) {
                for (const [exampleOrdinal, example] of source.sent.slice(0, 8).entries()) {
                  for (const [resultOrdinal, resultExample] of (result.sent ?? []).slice(0, 8).entries()) {
                    const candidate: AcquiredCausalEvidenceV0_1 = {
                      ...(crosswalk ? { crosswalk } : {}),
                      cause: { lemma, senseId: source.id, synset: source.synset, definition, frame, example, exampleOrdinal },
                      consequence: { lemma: target, senseId: result.id, synset, definition: resultDefinition,
                        frame: "vii", example: resultExample, exampleOrdinal: resultOrdinal },
                    };
                    if (bindAcquiredCausalRoleV0_1(candidate)) results.push(candidate);
                    if (results.length === 4) return results;
                  }
                }
              }
            }
          }
        }
      }
      return results;
    };
    const verbForms: OewnLookups["verbForms"] = async (lemma) => {
      if (!/^[a-z]{2,32}$/u.test(lemma)) return [];
      const initial = lemma[0]!;
      const forms = (await lexicalEntry(lemma, initial))?.v?.form;
      if (!Array.isArray(forms) || forms.length > 8) return [];
      return forms.flatMap((form, formOrdinal) => typeof form === "string" && /^[a-z]{2,32}$/u.test(form)
        ? [{ family: "OEWN", lemma, form, formOrdinal,
          locator: `oewn:2025:entries-${initial}.json#/${lemma}/v/form/${formOrdinal}` }]
        : []);
    };
    return { agent, cognitive, composition, definitions, verbForms, causalRoles };
  } catch {
    return null;
  }
}

export async function lookupOewnAgentFramesServerOnlyV0_1(
  glosses: readonly string[],
  archivePath?: string,
): Promise<OewnAgentFrameV0_1[]> {
  const path = archivePath ?? await resolveOewnArchivePathServerOnlyV0_1();
  if (!path || !isAbsolute(path)) return [];
  if (cached?.path !== path) cached = { path, lookup: openFrameLookup(path) };
  const entry = cached;
  try {
    const lookups = await entry.lookup;
    if (lookups) return await lookups.agent(glosses);
  } catch {
    // Unavailable optional source evidence leaves existing readings intact.
  }
  if (cached === entry) cached = undefined;
  return [];
}

export async function lookupOewnCognitiveStateFramesServerOnlyV0_1(
  glosses: readonly string[],
  archivePath?: string,
): Promise<OewnCognitiveStateFrameV0_1[]> {
  const path = archivePath ?? await resolveOewnArchivePathServerOnlyV0_1();
  if (!path || !isAbsolute(path)) return [];
  if (cached?.path !== path) cached = { path, lookup: openFrameLookup(path) };
  const entry = cached;
  try {
    const lookups = await entry.lookup;
    if (lookups) return await lookups.cognitive(glosses);
  } catch {
    // Unavailable optional cognitive evidence leaves the lexical reading intact.
  }
  if (cached === entry) cached = undefined;
  return [];
}

export async function lookupOewnCompositionComparisonsServerOnlyV0_1(
  lemmas: readonly string[],
  archivePath?: string,
): Promise<IndependentCompositionComparisonV0_1[]> {
  const path = archivePath ?? await resolveOewnArchivePathServerOnlyV0_1();
  if (!path || !isAbsolute(path)) return [];
  if (cached?.path !== path) cached = { path, lookup: openFrameLookup(path) };
  const entry = cached;
  try {
    const lookups = await entry.lookup;
    if (lookups) return await lookups.composition(lemmas);
  } catch {
    // A missing comparison leaves the existing lexical reading available.
  }
  if (cached === entry) cached = undefined;
  return [];
}

export async function lookupOewnDefinitionComparisonsServerOnlyV0_1(
  lemmas: readonly string[],
  archivePath: string,
  contextualLemmas?: readonly string[],
): Promise<OewnDefinitionComparisons> {
  const unavailable = { senses: [], capped: false };
  if (!isAbsolute(archivePath) || !lemmas.length) return unavailable;
  if (cached?.path !== archivePath) cached = { path: archivePath, lookup: openFrameLookup(archivePath) };
  try {
    const lookups = await cached.lookup;
    return lookups ? await lookups.definitions(lemmas, contextualLemmas) : unavailable;
  } catch {
    return unavailable;
  }
}

export async function lookupOewnVerbFormsServerOnlyV0_1(
  lemma: string,
  archivePath: string,
): Promise<OewnVerbFormV0_1[]> {
  if (!isAbsolute(archivePath) || !/^[a-z]{2,32}$/u.test(lemma)) return [];
  if (cached?.path !== archivePath) cached = { path: archivePath, lookup: openFrameLookup(archivePath) };
  try {
    return await (await cached.lookup)?.verbForms(lemma) ?? [];
  } catch {
    return [];
  }
}

export async function lookupOewnAcquiredCausalRolesV0_1(
  lemmas: readonly string[], archivePath: string, crosswalk?: CausalCrosswalkV0_1,
): Promise<AcquiredCausalEvidenceV0_1[]> {
  if (!isAbsolute(archivePath) || (!lemmas.length && !crosswalk)) return [];
  if (cached?.path !== archivePath) cached = { path: archivePath, lookup: openFrameLookup(archivePath) };
  try {
    return await (await cached.lookup)?.causalRoles(lemmas, crosswalk) ?? [];
  } catch {
    return [];
  }
}
