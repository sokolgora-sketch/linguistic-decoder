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

export const MAX_NATIVE_USAGE_BINDINGS_V0_1 = 8;
const usageBindingSchema = z.object({
  action: generalizedSourceSenseSchemaV0_1,
  writtenNoun: text,
  usedNoun: generalizedSourceSenseSchemaV0_1,
  nounSenseId: text,
  exampleOrdinal: n.max(7),
  role: z.enum(["object", "noun complement"]),
}).strict();

export type NativeUsageBindingV0_1 = z.infer<typeof usageBindingSchema>;

export const generalizedDiscoveryInputSchemaV0_1 = z.object({
  word: z.string().min(4).max(24),
  components: z.array(generalizedSourceSenseSchemaV0_1).max(MAX_FORMS * MAX_GENERALIZED_SENSES_PER_FORM_V0_1),
  componentLemmas: z.array(generalizedSourceSenseSchemaV0_1).max(8 * MAX_GENERALIZED_SENSES_PER_FORM_V0_1).optional(),
  nativeUsage: z.array(usageBindingSchema).max(MAX_NATIVE_USAGE_BINDINGS_V0_1).optional(),
  nativeUsageSenses: z.array(generalizedSourceSenseSchemaV0_1).max(2 * MAX_NATIVE_USAGE_BINDINGS_V0_1).optional(),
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

export function sameGeneralizedSourceSenseV0_1(a: GeneralizedSourceSenseV0_1, b: GeneralizedSourceSenseV0_1) {
  return sourceKey(a) === sourceKey(b) && a.form === b.form && a.partOfSpeech === b.partOfSpeech &&
    a.locator === b.locator && a.gloss === b.gloss;
}

function validUnique(rows: readonly GeneralizedSourceSenseV0_1[]) {
  return rows.every(validReference) && new Set(rows.map(sourceKey)).size === rows.length;
}

// The written plural attests a link to a form. Its noun senses remain separate.
export function generalizedPluralLemmaV0_1(source: GeneralizedSourceSenseV0_1) {
  if (source.family !== "Kaikki" || source.partOfSpeech !== "noun") return null;
  const lemma = /^(?:(?:in)?definite )?(?:(?:nominative|accusative|dative|ablative|genitive)(?:\/(?:nominative|accusative|dative|ablative|genitive))* )?plural of ([\p{L}-]+)$/iu.exec(source.gloss.trim())?.[1];
  return lemma ? generalizedFormKeyV0_1(lemma) : null;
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

// Read compact lexical senses only. A collocation such as "strike a bargain"
// does not independently license a physical impact, even though it contains "strike".
const contactVerbs = /^(?:hit|strike|clap|tap|knock|beat|bang)$/iu;
function contactAction(source: GeneralizedSourceSenseV0_1) {
  if (source.family !== "Kaikki" || source.partOfSpeech !== "verb" ||
    /\b(?:never|not|without|no)\b/iu.test(source.gloss)) return null;
  return source.gloss.split(/[,;]/u).map((term) => term.trim().replace(/^to\s+/iu, ""))
    .find((term) => contactVerbs.test(term))?.toLowerCase() ?? null;
}

// A movable physical participant can deliver an impact. When several such
// participants are present they can also be brought into mutual contact.
function contactParticipant(source: GeneralizedSourceSenseV0_1) {
  if (source.family !== "Kaikki" || source.partOfSpeech !== "noun") return null;
  const term = /^(?:an? |the )?(hand|palm|stick|stone|hammer|mallet|drumstick|pebble)(s?)$/iu.exec(source.gloss.trim());
  return term ? { noun: term[1]!.toLowerCase(), plural: Boolean(term[2]) } : null;
}

type ResolvedComponent = Readonly<{ span: Span; source: GeneralizedSourceSenseV0_1; inflectionSource?: GeneralizedSourceSenseV0_1; contribution: string }>;
type Interaction = Readonly<{
  components: readonly [ResolvedComponent | null, ResolvedComponent | null];
  spans: readonly [Span, Span];
  direction: Readonly<{ from: 0 | 1; to: 0 | 1 }> | null;
  feature: string;
  roleTerm: string | null;
  predicateConcept: string | null;
  nativeUsage?: NativeUsageBindingV0_1;
  functionalStatement: string | null;
  result: string;
}>;

type ComponentReading = Readonly<{ source: GeneralizedSourceSenseV0_1; inflectionSource?: GeneralizedSourceSenseV0_1 }>;

function compose(split: Split, readings: readonly [ComponentReading, ComponentReading]) {
  return ([0, 1] as const).flatMap((from): Interaction[] => {
    const to = from === 0 ? 1 : 0;
    const modifier = readings[from].source;
    const head = readings[to].source;
    const components = (operand: string, action: string): [ResolvedComponent, ResolvedComponent] => {
      const resolved = (i: 0 | 1) => ({ ...readings[i], span: split[i].span, contribution: i === from ? operand : action });
      return [resolved(0), resolved(1)];
    };
    const contact = contactAction(head);
    const participant = contactParticipant(modifier);
    const interactions: Interaction[] = [];
    if (participant && contact) {
      const plural = participant.plural || Boolean(readings[from].inflectionSource);
      const term = participant.noun + (plural ? "s" : "");
      const external = `strike another surface with ${plural ? "the" : "a"} ${term}, possibly producing a sound at contact`;
      const mutual = `bring the ${term} together in a strike, possibly producing a sound as they meet`;
      const interpretations = [
        ...(plural ? [{ feature: "mutual impact", result: mutual }] : []),
        { feature: "impact against another surface", result: external },
      ];
      for (const { feature, result } of interpretations) interactions.push({
        components: components(term, contact), spans: [split[0].span, split[1].span],
        direction: { from, to }, feature, roleTerm: participant.noun, predicateConcept: "impact",
        functionalStatement: `“${split[from].span.surface}” supplies ${plural ? "multiple movable participants" : "a movable participant"} (${term}). “${split[to].span.surface}” supplies the contact action (${contact}). One possible development is to ${result}.`,
        result,
      });
    }
    const qualifier = qualifierFor(modifier);
    const role = roleFor(modifier);
    const predicate = predicateFor(head);
    if (!predicate) return interactions;
    const canUseMeans = predicate.kind === "action" && (
      predicate.concept === "write" || predicate.concept === "build" ||
      /\b(cut|draw|carry|hold|shape|carve|work|make|paint|sew|using an? instrument)\b/iu.test(head.gloss)
    );
    const feature = qualifier && predicate.kind === "action" ? qualifier.feature
      : role?.feature === "means" && canUseMeans ? role.feature
      : role?.feature === "material" && predicate.kind === "entity" ? role.feature : null;
    if (!feature) return interactions;
    const contribution = qualifier?.feature === feature ? qualifier.feature : role?.term;
    if (!contribution) return interactions;
    const result = qualifier?.feature === feature ? `${predicate.phrase} ${qualifier.result}`
      : feature === "means" ? `${predicate.phrase} by ${contribution}`
      : `${predicate.phrase} using ${contribution} as a material`;
    return [...interactions, {
      components: components(contribution, predicate.phrase), spans: [split[0].span, split[1].span],
      direction: { from, to }, feature, roleTerm: qualifier?.feature === feature ? null : contribution, predicateConcept: predicate.concept,
      functionalStatement: `“${split[from].span.surface}” contributes ${contribution} to “${split[to].span.surface}” (${predicate.phrase}), suggesting ${result}.`,
      result,
    }];
  });
}

function usableLocalContribution(source: GeneralizedSourceSenseV0_1) {
  return qualifierFor(source)?.feature ?? roleFor(source)?.feature ?? predicateFor(source)?.phrase ?? contactParticipant(source)?.noun ?? null;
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
  if (interaction.predicateConcept === "impact" && interaction.roleTerm) {
    const noun = interaction.roleTerm; // selected from the closed physical-participant vocabulary
    const det = "(?:(?:one['’]s|your|their|the|a|an|both|two) )?";
    const participant = det + noun + "s?\\b";
    const blows = "(?:strike|hit|tap|beat|knock|bang)";
    const mutual = blows + " " + det + noun + "s (?:together|against each other)";
    const clap = noun === "hand" || noun === "palm" ? "|(?:clap|clapping) " + det + noun + "s\\b" : "";
    const surface = "(?:surface|door|wall|ground|drum|table|object|something)";
    const external = blows + " (?:" + det + surface + " )?(?:with|using) " + participant;
    const positive = new RegExp("\\b(?:" + (interaction.feature === "mutual impact" ? mutual + clap : external) + ")", "iu");
    const polarity = cuePolarity(text, positive);
    if (polarity === "negated") return "conflicting" as const;
    return polarity === "affirmed" ? "compatible" as const : "unresolved" as const;
  }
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
  const clauses = interaction.predicateConcept === "impact" ? text.split(/[;.!?,]|\s+(?:or|but)\s+/iu) : text.split(/[;.!?]/u);
  const findings = clauses.map((clause) => assessClauseFit(interaction, clause));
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
      const status = interaction.nativeUsage ? "unresolved" : assessFit(interaction, comparison?.gloss ?? target.gloss);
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

type ComponentInput = Pick<GeneralizedDiscoveryInputV0_1,
  "word" | "components" | "componentLemmas" | "nativeUsage" | "nativeUsageSenses" | "sourceLimitsReached">;

// A direct reference to the whole word can leak its definition into component
// proposals. Keep other source-backed component references available.
function independentComponentSense(source: GeneralizedSourceSenseV0_1, word: string) {
  const glossTokens: readonly string[] = generalizedFormKeyV0_1(source.gloss).match(/[\p{L}]+/gu) ?? [];
  return !glossTokens.includes(word);
}

export function proposeGeneralizedFunctionalDiscoveryV0_1(input: ComponentInput) {
  const plan = planGeneralizedFunctionalDiscoveryV0_1(input.word);
  if (!plan) return null;
  const wordKey = generalizedFormKeyV0_1(input.word);
  if (!validUnique(input.components) || input.components.some((source) => source.family === "OEWN" ||
    !plan.lookups.includes(generalizedFormKeyV0_1(source.form)))) return null;
  const direct = input.components.filter((source) => independentComponentSense(source, wordKey));
  const componentLemmas = input.componentLemmas ?? [];
  const referencedLemmas = new Set(direct.map(generalizedPluralLemmaV0_1));
  if (!validUnique(componentLemmas) || componentLemmas.some((source) => source.family !== "Kaikki" ||
    source.partOfSpeech !== "noun" || generalizedFormKeyV0_1(source.form) === wordKey ||
    !referencedLemmas.has(generalizedFormKeyV0_1(source.form)))) return null;

  const indexed = new Map<string, ComponentReading[]>();
  for (const source of direct) {
    const key = generalizedFormKeyV0_1(source.form);
    const rows = indexed.get(key) ?? [];
    rows.push({ source });
    const lemma = generalizedPluralLemmaV0_1(source);
    if (lemma) {
      // A referenced base may already be a planned span. Prefer that exact
      // record and avoid requiring a duplicate auxiliary lookup.
      for (const base of [...direct, ...componentLemmas]) {
        if (base.family === "Kaikki" && base.partOfSpeech === "noun" && generalizedFormKeyV0_1(base.form) === lemma &&
          !generalizedPluralLemmaV0_1(base) && independentComponentSense(base, wordKey) &&
          !rows.some((r) => r.inflectionSource === source && sourceKey(r.source) === sourceKey(base))) {
          rows.push({ source: base, inflectionSource: source });
        }
      }
    }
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
    // An inflection pointer without an interpretable base is locally unknown.
    // Keep an independently understood sibling, even when this pointer exists.
    const hasMeaning = (readings: ComponentReading[]) => readings.some(({ source }) => !generalizedPluralLemmaV0_1(source));
    const leftKnown = hasMeaning(left);
    if (leftKnown && hasMeaning(right)) continue;
    const i = leftKnown ? 0 : 1;
    const known = i === 0 ? left : right;
    const shortSpan = split[i].span.end - split[i].span.start < Math.max(3, Math.ceil(Array.from(input.word).length / 2));
    for (const reading of known) {
      if (shortSpan && !contactAction(reading.source) && !contactParticipant(reading.source)) continue;
      const contribution = usableLocalContribution(reading.source);
      if (!contribution) continue;
      const component = { span: split[i].span, ...reading, contribution };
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
  const native: typeof full = [];
  const usageSenses = input.nativeUsageSenses ?? [];
  const retainedUsageSenses = [...direct, ...componentLemmas, ...usageSenses];
  const retainsExactSense = (ref: GeneralizedSourceSenseV0_1) => {
    const sameSlot = retainedUsageSenses.filter((row) => row.family === ref.family && row.recordId === ref.recordId &&
      row.senseOrdinal === ref.senseOrdinal && row.glossOrdinal === ref.glossOrdinal);
    return sameSlot.length > 0 && sameSlot.every((row) => sameGeneralizedSourceSenseV0_1(row, ref));
  };
  if (input.word === input.word.normalize("NFC") && validUnique(usageSenses)) for (const usage of input.nativeUsage ?? []) {
    const { action, usedNoun, nounSenseId, role } = usage;
    if (action.family !== "Kaikki" || action.partOfSpeech !== "verb" || !action.senseId ||
      !validReference(action) || !independentComponentSense(action, wordKey) ||
      usedNoun.family !== "Kaikki" || usedNoun.partOfSpeech !== "noun" || !usedNoun.senseId ||
      !validReference(usedNoun) || !independentComponentSense(usedNoun, wordKey) ||
      !retainsExactSense(action) || !retainsExactSense(usedNoun)) continue;
    for (const split of plan.splits) for (const from of [0, 1] as const) {
      const to = from === 0 ? 1 : 0;
      if (generalizedFormKeyV0_1(split[from].span.surface) !== usage.writtenNoun) continue;
      const verbSpan = [split[to].span, ...split[to].smaller].find((span) =>
        span.start === split[to].span.start &&
        generalizedFormKeyV0_1(span.surface) === generalizedFormKeyV0_1(action.form));
      if (!verbSpan) continue;
      const nouns = forPart(split[from]).filter(({ source }) =>
        source.family === "Kaikki" && source.partOfSpeech === "noun" && source.senseId === nounSenseId &&
        (sameGeneralizedSourceSenseV0_1(source, usedNoun) || (!!generalizedPluralLemmaV0_1(usedNoun) &&
          generalizedPluralLemmaV0_1(usedNoun) === generalizedFormKeyV0_1(source.form))));
      const [noun] = nouns;
      if (!noun || nouns.length !== 1) continue;
      const nounSpan = split[from].span;
      const operand = { ...noun, span: nounSpan, contribution: role };
      const predicate = { span: verbSpan, source: action, contribution: action.gloss };
      const description = role === "object" ? "the grammatical object" : "the noun complement";
      const remainder = Array.from(input.word).slice(verbSpan.end, split[to].span.end).join("");
      const result = `“${nounSpan.surface}” (${noun.source.gloss}) can supply ${description} in the reported use of “${verbSpan.surface}” (${action.gloss}).` +
        (remainder ? ` The contribution of “${remainder}” remains unresolved in this investigation.` : "");
      native.push({ split, interaction: {
        components: from === 0 ? [operand, predicate] : [predicate, operand],
        spans: from === 0 ? [nounSpan, verbSpan] : [verbSpan, nounSpan],
        direction: { from, to }, feature: "native usage", roleTerm: null, predicateConcept: null,
        nativeUsage: usage, functionalStatement: result, result,
      } });
    }
  }
  const nativeAlternatives = [...new Map(native.map((row) =>
    [JSON.stringify([row.interaction.spans, row.interaction.nativeUsage]), row])).values()];
  const incomplete = dedupe(partial);
  if (!complete.length && !incomplete.length && !nativeAlternatives.length && !plan.capped && !input.sourceLimitsReached) return null;
  const selected = complete.slice(0, MAX_ALTERNATIVES);
  if (!selected.length) selected.push(...incomplete.slice(0, MAX_PARTIAL_ALTERNATIVES));
  selected.push(...nativeAlternatives.slice(0, MAX_NATIVE_USAGE_BINDINGS_V0_1));

  return {
    schemaVersion: "open-instrument.generalized-functional-discovery.v0_1" as const,
    inputForm: input.word,
    claimStatus: "exploratory_hypothesis" as const,
    historicalOrigin: "not_claimed" as const,
    positionUnit: "unicode_code_point_in_nfc_input" as const,
    writtenVoices: plan.writtenVoices,
    lookupCount: plan.lookups.length,
    searchLimitReached: plan.capped || input.sourceLimitsReached || complete.length > MAX_ALTERNATIVES ||
      nativeAlternatives.length > MAX_NATIVE_USAGE_BINDINGS_V0_1 ||
      (!complete.length && incomplete.length > MAX_PARTIAL_ALTERNATIVES),
    alternatives: selected.map(({ split, interaction }) => ({
      ...interaction,
      otherComponentSenses: split.map((part, i) => forPart(part).map(({ source }) => source).filter((sense) =>
        sourceKey(sense) !== (interaction.components[i] ? sourceKey(interaction.components[i].source) : null))),
      smallerUnits: split.flatMap((part, i) => part.smaller.flatMap((span) => {
        const readings = indexed.get(generalizedFormKeyV0_1(span.surface)) ?? [];
        const outer = interaction.components[i];
        return readings.map((reading) => {
          const candidateFunction = outer && contactAction(outer.source) && contactAction(reading.source) ? "physical impact"
            : outer && sameLocalFunction(outer.source, reading.source) ? usableLocalContribution(reading.source) : null;
          // Test a local contrast: is the function still available in a
          // source-matched shorter span that omits a particular written Voice?
          const omittedWrittenVoices = plan.writtenVoices.filter(({ position }) =>
            position >= part.span.start && position < part.span.end && (position < span.start || position >= span.end));
          const voiceContrast = candidateFunction && omittedWrittenVoices.length ? {
            omittedWrittenVoices,
            observation: `“${span.surface}” still offers ${candidateFunction} with ${omittedWrittenVoices.map(({ voice, position }) =>
              `${voice} at ${position}`).join(", ")} absent from this shorter span of “${part.span.surface}”. The written contrast leaves the individual Voice function unresolved.`,
          } : null;
          return { span, ...reading, candidateFunction, ...(voiceContrast ? { voiceContrast } : {}) };
        });
      })),
    })),
    userDecisionPosture: "user_decides" as const,
    interpretationDecisionPolicy: INTERPRETATION_DECISION_POLICY_V0_1,
  };
}

export function compareGeneralizedFunctionalProposalsV0_1(
  proposals: NonNullable<ReturnType<typeof proposeGeneralizedFunctionalDiscoveryV0_1>>,
  targets: readonly GeneralizedSourceSenseV0_1[],
  comparisons: readonly GeneralizedSourceSenseV0_1[],
  sourceLimitsReached: boolean,
) {
  const wordKey = generalizedFormKeyV0_1(proposals.inputForm);
  if (!validUnique(targets) || targets.some((source) => source.family === "OEWN" ||
      generalizedFormKeyV0_1(source.form) !== wordKey) ||
    !validUnique(comparisons) || comparisons.some((source) => source.family !== "OEWN" ||
      !targets.some(({ gloss }) => generalizedComparisonLemmasV0_1(gloss).includes(source.form)))) return null;
  return {
    ...proposals,
    searchLimitReached: proposals.searchLimitReached || sourceLimitsReached,
    alternatives: proposals.alternatives.map((proposal) => ({
      ...proposal,
      targetComparisons: compareTargets(proposal, targets, comparisons),
    })),
  };
}

export function buildGeneralizedFunctionalDiscoveryV0_1(input: GeneralizedDiscoveryInputV0_1) {
  const proposals = proposeGeneralizedFunctionalDiscoveryV0_1(input);
  return proposals ? compareGeneralizedFunctionalProposalsV0_1(proposals, input.targets, input.comparisons, input.sourceLimitsReached) : null;
}

export type GeneralizedFunctionalDiscoveryV0_1 = Readonly<{
  input: GeneralizedDiscoveryInputV0_1;
  result: NonNullable<ReturnType<typeof buildGeneralizedFunctionalDiscoveryV0_1>>;
}>;
