import { z } from "zod";
import { analyzeStructuralInputV0_2 } from "../structuralHypothesisDiscovery.v0_2";
import { ALBANET_SOURCE_FAMILY_ID_V0_1, ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1 } from "./albanetSourceIdentity.v0_1";
import { INTERPRETATION_DECISION_POLICY_V0_1 } from "./interpretationDecisionPolicy.v0_1";

const MAX_FORMS = 64;
export const MAX_GENERALIZED_SENSES_PER_FORM_V0_1 = 12;
export const MAX_GENERALIZED_COMPARISON_LEMMAS_V0_1 = 16;
const MAX_ALTERNATIVES = 8;
const MAX_PARTIAL_ALTERNATIVES = 2;
const text = z.string().min(1).max(1200);
const n = z.number().int().nonnegative();

export const generalizedSourceSenseSchemaV0_1 = z.object({
  family: z.enum(["Kaikki", "AlbaNet", "OEWN"]),
  form: text,
  partOfSpeech: z.string().max(32).nullable(),
  recordId: text,
  locator: text,
  senseId: text.nullable(),
  senseOrdinal: n,
  glossOrdinal: n,
  gloss: text,
}).strict();

export type GeneralizedSourceSenseV0_1 = z.infer<typeof generalizedSourceSenseSchemaV0_1>;

export const generalizedDiscoveryInputSchemaV0_1 = z.object({
  word: z.string().min(4).max(24),
  components: z.array(generalizedSourceSenseSchemaV0_1).max(MAX_FORMS * MAX_GENERALIZED_SENSES_PER_FORM_V0_1),
  targets: z.array(generalizedSourceSenseSchemaV0_1).max(MAX_GENERALIZED_SENSES_PER_FORM_V0_1),
  comparisons: z.array(generalizedSourceSenseSchemaV0_1).max(MAX_GENERALIZED_COMPARISON_LEMMAS_V0_1 * 8),
  sourceLimitsReached: z.boolean(),
}).strict();

export type GeneralizedDiscoveryInputV0_1 = z.infer<typeof generalizedDiscoveryInputSchemaV0_1>;
export const generalizedFormKeyV0_1 = (text: string) => text.normalize("NFC").trim().toLocaleLowerCase("sq-AL");

type Span = Readonly<{ surface: string; start: number; end: number; reductionIds: readonly string[] }>;
type Part = Readonly<{ span: Span; forms: readonly string[]; smaller: readonly Span[]; smallerCapped: boolean }>;
type Split = readonly [Part, Part];

export function planGeneralizedFunctionalDiscoveryV0_1(word: string) {
  if (word.length < 4 || word.length > 24 || !/^\p{Script=Latin}+$/u.test(word.normalize("NFC"))) return null;
  const points = Array.from(word.normalize("NFC"));
  const structural = analyzeStructuralInputV0_2(word);
  if (structural.analysisStatus !== "analyzed") return null;
  const boundaries = [0, ...structural.inputGraphemes.map(({ sourceSpan }) => sourceSpan.end)];
  if (boundaries.at(-1) !== points.length || boundaries.length < 5) return null;
  const spanKey = (start: number, end: number) => `${start}:${end}`;
  const reductions = new Map<string, Set<string>>();
  for (const hypothesis of structural.hypotheses) {
    for (const { sourceSpan, operationId } of hypothesis.losslessDecomposition.components) {
      if (!operationId) continue;
      const key = spanKey(sourceSpan.start, sourceSpan.end);
      const ids = reductions.get(key) ?? new Set();
      ids.add(operationId);
      reductions.set(key, ids);
    }
  }
  const span = (start: number, end: number): Span => ({
    surface: points.slice(start, end).join(""), start, end,
    reductionIds: [...(reductions.get(spanKey(start, end)) ?? [])].sort(),
  });
  const part = (from: number, to: number): Part => {
    const full = span(boundaries[from], boundaries[to]);
    const smaller: Span[] = [];
    for (let middle = from + 2; middle < to; middle++) smaller.push(span(boundaries[from], boundaries[middle]));
    for (let middle = to - 2; middle > from; middle--) smaller.push(span(boundaries[middle], boundaries[to]));
    smaller.sort((a, b) => Number(b.reductionIds.length > 0) - Number(a.reductionIds.length > 0) ||
      (b.end - b.start) - (a.end - a.start) || a.start - b.start);
    return {
      span: full, forms: [generalizedFormKeyV0_1(full.surface), generalizedFormKeyV0_1(
        from === 0 ? full.surface + "-" : "-" + full.surface,
      )], smaller: smaller.slice(0, 4), smallerCapped: smaller.length > 4,
    };
  };
  const splits: Split[] = boundaries.slice(2, -2).map((_, index) => [
    part(0, index + 2), part(index + 2, boundaries.length - 1),
  ]);
  splits.sort((a, b) => b.flatMap((p) => p.span.reductionIds).length - a.flatMap((p) => p.span.reductionIds).length ||
    a[0].span.end - b[0].span.end);
  const parts = splits.flat();
  const forms = [...new Set([
    ...parts.map(({ forms }) => forms[0]),
    ...parts.map(({ forms }) => forms[1]),
    ...parts.flatMap(({ smaller }) => smaller.map(({ surface }) => generalizedFormKeyV0_1(surface))),
  ])];
  return {
    splits,
    boundaries,
    lookups: forms.slice(0, MAX_FORMS),
    capped: forms.length > MAX_FORMS || parts.some(({ smallerCapped }) => smallerCapped),
    writtenVoices: structural.inputVoiceEvents.map(({ voice, sourcePosition }) => ({ voice, position: sourcePosition })),
  };
}

export function generalizedComparisonLemmasV0_1(gloss: string) {
  return gloss.toLowerCase().split(/[,;]/u).map((part) => part.trim().replace(/^to /u, "").replace(/\s*\([^)]*\)\s*$/u, ""))
    .filter((part) => /^[a-z]+(?:[ -][a-z]+){0,2}$/u.test(part));
}

function validReference(source: GeneralizedSourceSenseV0_1) {
  const quoted = encodeURIComponent(source.form);
  if (source.family === "Kaikki") {
    const prefix = `kaikki-albanian-jsonl:word=${quoted}:ordinal=`;
    const ordinal = source.recordId.slice(prefix.length);
    return source.recordId.startsWith(prefix) && /^(0|[1-9]\d*)$/u.test(ordinal) &&
      source.locator === `jsonl://word/${quoted}/match/${ordinal}`;
  }
  if (source.family === "AlbaNet") {
    return source.senseId !== null && /^\d{8}-[nvars]$/u.test(source.senseId) &&
      source.recordId === `${ALBANET_SOURCE_FAMILY_ID_V0_1}:${source.senseId}:lemma=${quoted}` &&
      source.locator === `${ALBANET_SOURCE_FILE_RELATIVE_PATH_V0_1}#synset=${source.senseId};lemma=${quoted}`;
  }
  const pos = source.partOfSpeech === "noun" ? "1" : "2";
  const suffix = pos === "1" ? "n" : "v";
  return (source.partOfSpeech === "noun" || source.partOfSpeech === "verb") &&
    source.senseId !== null && source.senseId.startsWith(source.form.replace(/[ -]/gu, "_") + "%" + pos + ":") &&
    new RegExp(`^\\d{8}-${suffix}$`, "u").test(source.recordId) &&
    source.locator === `oewn:2025:${source.recordId}#${source.senseId}`;
}

function sourceKey(s: GeneralizedSourceSenseV0_1) {
  return [s.family, s.recordId, s.senseId, s.senseOrdinal, s.glossOrdinal].join("|");
}

function cuePolarity(text: string, cue: RegExp) {
  // Scope a negator to nearby words before the cue. Punctuation and conjunctions
  // end that scope, and additive phrases such as "not only" affirm the cue.
  const negatedPrefix = /(?:\b(?:not(?!\s+(?:only|just|merely)\b)|never|no|without)\b|n['’]t\b)(?:[\s-]+(?!(?:and|or|but)\b)[a-z]+){0,4}[\s-]+$/iu;
  let affirmed = false;
  let negated = false;
  for (const match of text.matchAll(new RegExp(cue.source, cue.flags + "g"))) {
    if (negatedPrefix.test(text.slice(0, match.index))) negated = true;
    else affirmed = true;
  }
  return affirmed ? (negated ? "mixed" : "affirmed") : negated ? "negated" : null;
}

const qualifierRules = [
  { feature: "prior timing", pattern: /^(before|in advance|beforehand|prior to)(?:\b|$)/iu, result: "in advance" },
  { feature: "repetition", pattern: /\b(repetition|again|repeatedly|repeated)\b/iu, result: "again" },
  { feature: "poor or incorrect manner", pattern: /^(poorly|badly|wrongly|incorrectly|bad)(?:\b|$)/iu, result: "incorrectly" },
  { feature: "correct manner", pattern: /^(correctly|correct|right|properly|proper|regular)(?:\b|$)/iu, result: "according to a standard" },
] as const;
const roleRules = [
  { feature: "means", pattern: /^(?:by )?(hand|(?:a |an )?(?:hand )?(?:tool|instrument))(?:\b|$)/iu },
  { feature: "material", pattern: /^(?:a |an )?(metal|iron\b(?!\s+for)|wood|stone|steel|clay|glass)(?:\b|$)/iu },
] as const;

function roleFor(source: GeneralizedSourceSenseV0_1) {
  for (const { feature, pattern } of roleRules) {
    const term = pattern.exec(source.gloss)?.[1];
    if (term && source.partOfSpeech === "noun") return { feature, term: term.toLowerCase() };
  }
  return undefined;
}

function qualifierFor(source: GeneralizedSourceSenseV0_1) {
  const gloss = source.gloss.trim();
  const spatialRight = /^right(?:[-\s]+hand\b|\b[^;.!?]*\b(?:side|left|rightwards?|direction)\b)/iu.test(gloss);
  return qualifierRules.find(({ pattern, feature }) =>
    cuePolarity(gloss, pattern) === "affirmed" && !(feature === "correct manner" && spatialRight) && (
      source.partOfSpeech === "adv" || source.partOfSpeech === "prefix" ||
      source.partOfSpeech === "suffix" || source.partOfSpeech === "prep" ||
      (source.partOfSpeech === "adj" && feature.includes("manner"))
    ),
  );
}

const predicateConcepts = [
  { concept: "notify", pattern: /\b(?:notif\w*|inform(?:s|ed|ing)?|announc\w*|njoft\w*)\b/iu },
  { concept: "interpret", pattern: /\b(?:understand\w*|misunderstand\w*|interpret\w*|kupt\w*)\b/iu },
  { concept: "write", pattern: /\b(?:writ\w*|handwrit\w*|spell(?:ing|ed|s)?|shkr\w*)\b/iu },
  { concept: "build", pattern: /\b(?:build\w*|rebuil\w*|construct\w*|ndërt\w*)\b/iu },
  { concept: "route", pattern: /\b(?:road|way|path|track|railroad|railway|udhë|rrugë)\b/iu },
] as const;
function conceptFor(text: string) {
  return predicateConcepts.find(({ pattern }) => pattern.test(text))?.concept ?? null;
}

function predicateFor(source: GeneralizedSourceSenseV0_1) {
  const gloss = source.gloss.trim().replace(/^to\s+/iu, "");
  const concept = conceptFor(gloss);
  const kind = source.partOfSpeech === "verb" || (source.partOfSpeech === "noun" &&
      /^(?:[a-z]+ing|(?:the )?(?:act|action|process|practice) of\b)/iu.test(gloss)) ? "action"
    : source.partOfSpeech === "noun" && (concept === "route" || /\b(?:tool|object|vessel|structure|machine|surface)\b/iu.test(gloss))
      ? "entity" : null;
  if (!kind || qualifierFor(source)) return null;
  // Only render a gloss as an operand when it is a compact lexical description.
  // Longer definitions are still retained as evidence and inspected for known predicates.
  const compact = source.family === "Kaikki" ? gloss.split(/[,;(]/u)[0].trim() : null;
  const phrase = kind === "entity" && concept === "route" ? "a route or track"
    : kind === "action" && concept && concept !== "route" ? concept
    : compact && /^[a-z]+(?: [a-z]+){0,3}$/iu.test(compact) ? compact : null;
  return phrase ? { kind, concept, phrase } as const : null;
}

type ResolvedComponent = Readonly<{ span: Span; source: GeneralizedSourceSenseV0_1; contribution: string }>;
type Interaction = Readonly<{
  components: readonly [ResolvedComponent | null, ResolvedComponent | null];
  spans: readonly [Span, Span];
  direction: Readonly<{ from: 0 | 1; to: 0 | 1 }> | null;
  feature: string;
  roleTerm: string | null;
  predicateConcept: string | null;
  functionalStatement: string | null;
  result: string;
}>;

function compose(split: Split, sources: readonly [GeneralizedSourceSenseV0_1, GeneralizedSourceSenseV0_1]) {
  return ([0, 1] as const).flatMap((from): Interaction[] => {
    const to = from === 0 ? 1 : 0;
    const modifier = sources[from];
    const head = sources[to];
    const qualifier = qualifierFor(modifier);
    const role = roleFor(modifier);
    const predicate = predicateFor(head);
    if (!predicate) return [];
    const canUseMeans = predicate.kind === "action" && (
      predicate.concept === "write" || predicate.concept === "build" ||
      /\b(cut|draw|carry|hold|shape|carve|work|make|paint|sew|using an? instrument)\b/iu.test(head.gloss)
    );
    const feature = qualifier && predicate.kind === "action" ? qualifier.feature
      : role?.feature === "means" && canUseMeans ? role.feature
      : role?.feature === "material" && predicate.kind === "entity" ? role.feature : null;
    if (!feature) return [];
    const contribution = qualifier?.feature === feature ? qualifier.feature : role?.term;
    if (!contribution) return [];
    const result = qualifier?.feature === feature ? `${predicate.phrase} ${qualifier.result}`
      : feature === "means" ? `${predicate.phrase} by ${contribution}`
      : `${predicate.phrase} using ${contribution} as a material`;
    const resolved = (i: 0 | 1) => ({
      span: split[i].span, source: sources[i],
      contribution: i === from ? contribution : predicate.phrase,
    });
    return [{
      components: [resolved(0), resolved(1)], spans: [split[0].span, split[1].span],
      direction: { from, to }, feature, roleTerm: qualifier?.feature === feature ? null : contribution, predicateConcept: predicate.concept,
      functionalStatement: `“${split[from].span.surface}” contributes ${contribution} to “${split[to].span.surface}” (${predicate.phrase}), suggesting ${result}.`,
      result,
    }];
  });
}

function usableLocalContribution(source: GeneralizedSourceSenseV0_1) {
  return qualifierFor(source)?.feature ?? roleFor(source)?.feature ?? predicateFor(source)?.phrase ?? null;
}

function sameLocalFunction(outer: GeneralizedSourceSenseV0_1, inner: GeneralizedSourceSenseV0_1) {
  const a = usableLocalContribution(outer);
  const b = usableLocalContribution(inner);
  return a !== null && a === b &&
    (qualifierFor(outer) !== undefined || Boolean(predicateFor(outer)?.concept) ||
      generalizedFormKeyV0_1(outer.gloss) === generalizedFormKeyV0_1(inner.gloss));
}

const comparisonFeatures: Readonly<Record<string, RegExp>> = {
  "prior timing": /\b(before|in advance|beforehand|prior)\b/iu,
  repetition: /\b(again|repeat\w*|rebuild\w*)\b/iu,
  "poor or incorrect manner": /\b(wrong\w*|incorrect\w*|misunderstand\w*|not correct|poorly)\b/iu,
  "correct manner": /\b(correct\w*|norms|conventions|standard\w*)\b/iu,
  means: /\b(by hand|hand[ -]?writ\w*|with (?:a |an )?(?:hand|tool|instrument))\b/iu,
  material: /\b(made of|made from|built of|made with|material)\b/iu,
};

function assessClauseFit(interaction: Interaction, text: string) {
  const topic = conceptFor(text);
  const featureCue = comparisonFeatures[interaction.feature];
  const featurePolarity = featureCue ? cuePolarity(text, featureCue) : null;
  const signal = featurePolarity === "affirmed";
  const headPhrase = interaction.direction ? interaction.components[interaction.direction.to]?.contribution : null;
  const targetPhrase = text.toLowerCase().trim().replace(/^to\s+/u, "");
  const samePredicate = interaction.predicateConcept !== null
    ? topic === interaction.predicateConcept
    : headPhrase && (targetPhrase === headPhrase || targetPhrase.startsWith(headPhrase + " "));
  const predicateCue = interaction.predicateConcept !== null
    ? predicateConcepts.find(({ concept }) => concept === interaction.predicateConcept)?.pattern
    : headPhrase ? new RegExp("\\b" + headPhrase + "\\b", "iu") : undefined;
  const predicatePolarity = predicateCue ? cuePolarity(text, predicateCue) : null;
  if ((samePredicate || predicatePolarity === "negated") && featurePolarity !== null) {
    if (predicatePolarity === "mixed" || featurePolarity === "mixed") return "unresolved" as const;
    if (predicatePolarity === "negated" || featurePolarity === "negated") return "conflicting" as const;
  }
  const words: readonly string[] = text.toLowerCase().match(/[a-z]+/gu) ?? [];
  const matchesRole = interaction.roleTerm === null || words.includes(interaction.roleTerm) ||
    interaction.roleTerm === "hand" && /\bhand[ -]?writ/iu.test(text);
  const contradictsMaterial = interaction.feature === "material" && signal && !matchesRole &&
    words.some((word) => /^(metal|iron|wood|stone|steel|clay|glass)$/u.test(word));
  const conflict = contradictsMaterial || (interaction.feature === "repetition" && /\b(for the first time|never before)\b/iu.test(text)) ||
    (interaction.feature === "correct manner" && comparisonFeatures["poor or incorrect manner"].test(text)) ||
    (interaction.feature === "poor or incorrect manner" && !signal && comparisonFeatures["correct manner"].test(text)) ||
    (interaction.feature === "prior timing" && /\b(afterward|after the event|ask to go away)\b/iu.test(text)) ||
    (interaction.feature === "means" && /\b(machine[- ]written|typed by machine)\b/iu.test(text)) ||
    (interaction.feature === "material" && /\b(commercial organization|company)\b/iu.test(text));
  if (conflict) return "conflicting" as const;
  if (signal && matchesRole && samePredicate) return "compatible" as const;
  return "unresolved" as const;
}

function assessFit(interaction: Interaction, text: string) {
  const findings = text.split(/[;.!?]/u).map((clause) => assessClauseFit(interaction, clause));
  const compatible = findings.includes("compatible");
  const conflicting = findings.includes("conflicting");
  return compatible === conflicting ? "unresolved" : compatible ? "compatible" : "conflicting";
}

function compareTargets(interaction: Interaction, targets: readonly GeneralizedSourceSenseV0_1[],
  comparisons: readonly GeneralizedSourceSenseV0_1[]) {
  if (!interaction.direction) return [];
  return targets.flatMap((target) => {
    const lemmas = generalizedComparisonLemmasV0_1(target.gloss);
    const candidates = comparisons.filter(({ form, partOfSpeech }) =>
      target.family === "Kaikki" && lemmas.includes(form) &&
      (!target.partOfSpeech || target.partOfSpeech === partOfSpeech),
    );
    return [null, ...candidates].map((comparison) => {
      const status = assessFit(interaction, comparison?.gloss ?? target.gloss);
      return {
        target, comparison, status,
        semanticBridge: status === "compatible"
          ? `The proposed result, ${interaction.result}, fits the target sense “${target.gloss}” because ${comparison
            ? `the comparison sense describes “${comparison.gloss}”`
            : "the source meaning contains the same action and functional contribution"}.`
          : null,
      };
    });
  });
}

export function buildGeneralizedFunctionalDiscoveryV0_1(input: GeneralizedDiscoveryInputV0_1) {
  const plan = planGeneralizedFunctionalDiscoveryV0_1(input.word);
  if (!plan) return null;
  const key = generalizedFormKeyV0_1(input.word);
  const validUnique = (rows: readonly GeneralizedSourceSenseV0_1[]) =>
    rows.every(validReference) && new Set(rows.map(sourceKey)).size === rows.length;
  if (![input.components, input.targets, input.comparisons].every(validUnique) ||
    input.components.some((source) => source.family === "OEWN" ||
      !plan.lookups.includes(generalizedFormKeyV0_1(source.form))) ||
    input.targets.some((source) => source.family === "OEWN" || generalizedFormKeyV0_1(source.form) !== key) ||
    input.comparisons.some((source) => source.family !== "OEWN" ||
      !input.targets.some(({ gloss }) => generalizedComparisonLemmasV0_1(gloss).includes(source.form)))) return null;

  const indexed = new Map<string, GeneralizedSourceSenseV0_1[]>();
  for (const source of input.components) {
    const key = generalizedFormKeyV0_1(source.form);
    const rows = indexed.get(key) ?? [];
    rows.push(source);
    indexed.set(key, rows);
  }
  const forPart = (part: Part) => part.forms.flatMap((form) => indexed.get(form) ?? []);
  const full: { split: Split; interaction: Interaction }[] = [];
  const partial: { split: Split; interaction: Interaction }[] = [];
  for (const split of plan.splits) {
    const [left, right] = split.map(forPart);
    for (const a of left) for (const b of right) {
      for (const interaction of compose(split, [a, b])) full.push({ split, interaction });
    }
    if (left.length && right.length) continue;
    const i = left.length ? 0 : 1;
    const known = i === 0 ? left : right;
    if (split[i].span.end - split[i].span.start < Math.max(3, Math.ceil(Array.from(input.word).length / 2))) continue;
    for (const source of known) {
      const contribution = usableLocalContribution(source);
      if (!contribution) continue;
      const component = { span: split[i].span, source, contribution };
      partial.push({ split, interaction: {
        components: i === 0 ? [component, null] : [null, component],
        spans: [split[0].span, split[1].span], direction: null,
        feature: "local contribution", roleTerm: null, predicateConcept: null, functionalStatement: null,
        result: `“${component.span.surface}” could contribute ${contribution}.`,
      } });
    }
  }
  const dedupe = (rows: typeof full) => {
    const seen = new Set<string>();
    return rows.filter(({ interaction }) => {
      const key = JSON.stringify([interaction.spans, interaction.feature, interaction.direction, interaction.result]);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };
  const complete = dedupe(full);
  const incomplete = dedupe(partial);
  if (!complete.length && !incomplete.length && !plan.capped && !input.sourceLimitsReached) return null;
  const selected = complete.slice(0, MAX_ALTERNATIVES);
  if (!selected.length) selected.push(...incomplete.slice(0, MAX_PARTIAL_ALTERNATIVES));

  return {
    schemaVersion: "open-instrument.generalized-functional-discovery.v0_1" as const,
    inputForm: input.word,
    claimStatus: "exploratory_hypothesis" as const,
    historicalOrigin: "not_claimed" as const,
    positionUnit: "unicode_code_point_in_nfc_input" as const,
    writtenVoices: plan.writtenVoices,
    lookupCount: plan.lookups.length,
    searchLimitReached: plan.capped || input.sourceLimitsReached || complete.length > MAX_ALTERNATIVES ||
      (!complete.length && incomplete.length > MAX_PARTIAL_ALTERNATIVES),
    alternatives: selected.map(({ split, interaction }) => ({
      ...interaction,
      targetComparisons: compareTargets(interaction, input.targets, input.comparisons),
      otherComponentSenses: split.map((part, i) => forPart(part).filter((sense) =>
        sourceKey(sense) !== (interaction.components[i] ? sourceKey(interaction.components[i].source) : null))),
      smallerUnits: split.flatMap((part, i) => part.smaller.flatMap((span) => {
        const sources = indexed.get(generalizedFormKeyV0_1(span.surface)) ?? [];
        const outer = interaction.components[i];
        return sources.map((source) => ({
          span, source,
          candidateFunction: outer && sameLocalFunction(outer.source, source)
            ? usableLocalContribution(source) : null,
        }));
      })),
    })),
    userDecisionPosture: "user_decides" as const,
    interpretationDecisionPolicy: INTERPRETATION_DECISION_POLICY_V0_1,
  };
}

export type GeneralizedFunctionalDiscoveryV0_1 = Readonly<{
  input: GeneralizedDiscoveryInputV0_1;
  result: NonNullable<ReturnType<typeof buildGeneralizedFunctionalDiscoveryV0_1>>;
}>;
