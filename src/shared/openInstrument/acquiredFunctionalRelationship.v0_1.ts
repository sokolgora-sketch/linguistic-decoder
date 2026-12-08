import { z } from "zod";

const endpoint = z.object({
  lemma: z.string().regex(/^[a-z]+(?:[ -][a-z]+){0,2}$/u),
  senseId: z.string().regex(/^[a-z][a-z_-]*%2:\d{2}:\d{2}::$/u),
  synset: z.string().regex(/^\d{8}-v$/u),
  definition: z.string().min(1).max(500),
  example: z.string().min(1).max(250),
  exampleOrdinal: z.number().int().min(0).max(7),
  frame: z.enum(["vtai", "vtii", "vii"]),
}).strict().refine(({ senseId, lemma }) => senseId.startsWith(lemma.replaceAll(" ", "_") + "%"));

export const acquiredCausalEvidenceSchemaV0_1 = z.object({
  cause: endpoint,
  consequence: endpoint,
}).strict();

export type AcquiredCausalEvidenceV0_1 = z.infer<typeof acquiredCausalEvidenceSchemaV0_1>;

function phrase(value: string) {
  return value.toLowerCase().replace(/^(?:the|a|an) /u, "");
}

export function bindAcquiredCausalRoleV0_1(value: unknown) {
  const parsed = acquiredCausalEvidenceSchemaV0_1.safeParse(value);
  if (!parsed.success) return null;
  const { cause, consequence } = parsed.data;
  if (cause.frame === "vii" || consequence.frame !== "vii" || cause.synset === consequence.synset) return null;
  const head = cause.lemma.toLowerCase();
  // Match the transitive object and the intransitive subject from the actual
  // examples. An overlapping syntactic frame alone supplies no continuity.
  const object = new RegExp(
    "\\b" + head + " ((?:(?:the|a|an) )?[a-z]+)(?: (?:into|onto|in|out of|from) .+)?[.!]?$", "iu",
  ).exec(cause.example)?.[1];
  const subject = new RegExp(
    "^((?:(?:the|a|an) )?[a-z]+(?: and [a-z]+)?) " + consequence.lemma + "\\b", "iu",
  ).exec(consequence.example)?.[1];
  if (!object || !subject || !phrase(subject).split(" and ").includes(phrase(object))) return null;
  return {
    ...parsed.data,
    relation: "causes" as const,
    locator: `oewn:2025:${cause.synset}#causes/${consequence.synset}`,
    exampleParticipant: phrase(object),
    participantIdentity: null,
    initialState: null,
    resultingState: /^become ([a-z]+)$/u.exec(consequence.definition)?.[1] ?? null,
  };
}
