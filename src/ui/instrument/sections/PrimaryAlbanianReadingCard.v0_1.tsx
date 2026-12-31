"use client";

import type { AutomaticFunctionalExplorationResultV0_1 } from "@/shared/orchestrator/automaticFunctionalExploration.contract.v0_1";

import type {
  AnalysisStatusV0_2VM,
  MotivationDiscoveryV0_2VM,
  PresentOrMissing,
} from "@/ui/telemetry/types";
import { isInterpretationDecisionPolicyV0_1 } from "@/shared/openInstrument/interpretationDecisionPolicy.v0_1";
import { humanReadableStatusLabelV0_1, humanReadableStatusTextV0_1 } from "@/ui/instrument/sections/humanReadableStatusLabel.v0_1";

const wholeWordKindLabels: Readonly<Record<string, string>> = {
  HUMAN_AGENT_ROLE: "Person in a role",
  ACTIVITY_OR_PROCESS: "Activity or process",
  INSTRUMENT_OR_TOOL: "Instrument or tool",
  ANIMAL_OR_BIOLOGICAL: "Animal or biological entity",
  DEMONYM_OR_NATIONALITY: "Nationality or demonym",
  ADJECTIVE_OR_PROPERTY: "Property or relation",
  VERBAL_PREDICATE: "Verb sense",
  NOMINAL_SENSE: "Noun sense",
};

function dictionaryAntonymText({ form, qualifier, tags }: {
  form: string;
  qualifier: string | null;
  tags: readonly string[];
}) {
  const notes = [qualifier, ...tags].filter(Boolean);
  return notes.length ? form + " (" + notes.join(", ") + ")" : form;
}

const KAIKKI_ALBANIAN_URL =
  "https://kaikki.org/dictionary/Albanian/kaikki.org-dictionary-Albanian.jsonl";

function sameWord(left: string, right: string): boolean {
  return left.normalize("NFC").trim().toLocaleLowerCase("sq-AL") ===
    right.normalize("NFC").trim().toLocaleLowerCase("sq-AL");
}

function exactSourceStatusLabel(status: string): string {
  switch (status) {
    case "MATCHES_FOUND": return "Exact source record available";
    case "SOURCE_NOT_FOUND": return "No exact source record returned";
    case "UNAVAILABLE": return "Exact source could not be reached";
    case "NOT_QUERIED": return "Exact source not checked";
    default: return "Exact source status unavailable";
  }
}

export function PrimaryAlbanianReadingCardV0_1({
  discovery,
  analysisStatus,
  exploration,
}: {
  exploration?: AutomaticFunctionalExplorationResultV0_1;
  discovery: PresentOrMissing<MotivationDiscoveryV0_2VM> | undefined;
  analysisStatus: PresentOrMissing<AnalysisStatusV0_2VM> | undefined;
}) {
  if (discovery?.kind !== "present") return null;

  const value = discovery.value;
  if (value.inputLanguage !== "sq" && value.inputProfile !== "albanian") return null;

  const reading = value.albanianLexicalReading;
  const independentComposition = reading?.independentFunctionalComposition;
  const generalized = reading?.generalizedFunctionalDiscovery?.result;
  const recursiveDiscovery = reading?.recursiveFunctionalEmbryoDiscovery?.result;
  const integratedReasoning = recursiveDiscovery?.integratedFunctionalReasoning;
  const partials = integratedReasoning?.partialInvestigations ?? [];
  const instrumentActionSpan = (partial: typeof partials[number]) => {
    if (partial.operation !== "EXPANSION_INSTRUMENT" || partial.components.length !== 1) return null;
    const { surface, start, end } = partial.components[0].span;
    return JSON.stringify([surface, start, end]);
  };
  const comparativeParents = partials.map((partial) => {
    const span = instrumentActionSpan(partial);
    if (!partial.expansionInstrument || partial.nativeInstrumentPurpose || span === null) return -1;
    return partials.findIndex((native) => native.nativeInstrumentPurpose && instrumentActionSpan(native) === span);
  });

  const recursiveVoiceEvidence = (reading?.recursiveFunctionalEmbryoDiscovery as NonNullable<typeof reading>["recursiveFunctionalEmbryoDiscovery"] & {
    voiceEvidence?: readonly Readonly<{ sourceRecordId: string; soundIndex: number; rawIpa: string | null;
      status: "SUPPORTED" | "NULL"; voicePath: readonly string[]; reasonCodes: readonly string[] }>[];
  } | undefined)?.voiceEvidence;
  const exactSourceStatus = value.exactLexicalSourceStatus?.status ?? "NOT_EMITTED";
  const records = (value.exactLexicalSourceFacts ?? []).filter((fact) =>
    fact.languageCode === "sq" && sameWord(fact.form, value.inputWord),
  );
  const nativeSeparativeReading = reading?.nativeSeparativeEventToState?.inputForm === value.inputWord
    ? reading.nativeSeparativeEventToState
    : null;
  const nativeSeparativeSourceAlternatives = nativeSeparativeReading
    ? [...new Map(nativeSeparativeReading.alternatives.map((alternative) =>
        [alternative.target.sourceRecordId, alternative] as const,
      )).values()]
    : [];
  const bridge = reading?.functionalMeaningBridge;
  const hypothesis = bridge?.functionalHypothesis;
  const primarySourceFact = reading?.primarySourceFact ?? null;
  const bridgePrimary = bridge?.sourceFacts?.primary ?? null;
  const bridgeRelated = bridge?.sourceFacts?.related ?? null;
  const sameSourceRecord = (
    left: { sourceRecordId: string; entryLocator: string; form: string } | null | undefined,
    right: { sourceRecordId: string; entryLocator: string; form: string } | null | undefined,
  ): boolean => left != null && right != null &&
    left.sourceRecordId === right.sourceRecordId &&
    left.entryLocator === right.entryLocator &&
    sameWord(left.form, right.form);
  const queriedSourceIdentityIsUnique = primarySourceFact !== null &&
    sameWord(primarySourceFact.form, value.inputWord) &&
    records.filter((record) => sameSourceRecord(record, primarySourceFact)).length === 1;
  const sourcePrimaryBinding = queriedSourceIdentityIsUnique &&
    sameSourceRecord(bridgePrimary, primarySourceFact);
  const relatedTargetBinding = (() => {
    if (!queriedSourceIdentityIsUnique || !reading || !bridge || !bridgePrimary || !bridgeRelated ||
      !sameSourceRecord(bridgeRelated, primarySourceFact) ||
      !sameWord(bridge.relatedForm ?? "", primarySourceFact?.form ?? "") ||
      records.filter((record) => sameSourceRecord(record, bridgeRelated)).length !== 1) return false;

    const structuredReference = bridge.sourceFacts?.structuredReference;
    if (!structuredReference || !structuredReference.referencedForm || !structuredReference.reference) return false;

    const matchingTargetAuthoredRelations = reading.relatedCandidateEvaluations.filter((candidate) => {
      const comparison = candidate.sourceLinkedComparison;
      const relation = comparison.relation;
      const candidateBridge = candidate.functionalMeaningBridge;
      const candidateBridgeFacts = candidateBridge.sourceFacts;
      const candidatePrimary = candidateBridgeFacts?.primary;
      const candidateRelated = candidateBridgeFacts?.related;
      const comparisonRelated = comparison.related;
      const comparisonPrimary = comparison.primary;
      const sameHypothesis = candidateBridge.functionalHypothesis.status === hypothesis?.status &&
        candidateBridge.functionalHypothesis.functionalOperation === hypothesis?.functionalOperation &&
        candidateBridge.functionalHypothesis.statement === hypothesis?.statement;

      const checks = {
        resolution: candidate.resolution === "RESOLVED",
        sourceRelation: candidate.sourceRelation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE",
        sourceRelationAssertion: candidate.sourceRelationAssertion === null,
        candidateRelatedForm: sameWord(candidate.relatedForm, primarySourceFact?.form ?? ""),
        comparisonStatus: comparison.status === "SUPPORTED",
        comparisonRelation: relation.relation === "TARGET_AUTHORED_ETYMOLOGY_REFERENCE",
        direction: relation.direction === "RELATED_FORM_TO_PRIMARY_ETYMLOGY_REFERENCE",
        comparisonRelationAssertion: relation.sourceRelationAssertion === null,
        relationPrimaryId: relation.primarySourceRecordId === bridgePrimary.sourceRecordId,
        relationPrimaryLocator: relation.primaryEntryLocator === bridgePrimary.entryLocator,
        relationRelatedId: relation.relatedSourceRecordId === bridgeRelated.sourceRecordId,
        relationRelatedLocator: relation.relatedEntryLocator === bridgeRelated.entryLocator,
        relationRelatedForm: sameWord(relation.relatedForm, bridgeRelated.form),
        referencedForm: sameWord(relation.referencedForm ?? "", bridgePrimary.form),
        reference: relation.reference === structuredReference.reference,
        structuredReferenceForm: sameWord(structuredReference.referencedForm ?? "", bridgePrimary.form),
        comparisonPrimary: sameSourceRecord(comparisonPrimary, bridgePrimary),
        comparisonRelated: sameSourceRecord(comparisonRelated, bridgeRelated),
        candidateBridgeStatus: candidateBridge.status === "SUPPORTED",
        candidateBridgeRelatedForm: sameWord(candidateBridge.relatedForm ?? "", bridge.relatedForm ?? ""),
        candidateBridgePrimary: sameSourceRecord(candidatePrimary, bridgePrimary),
        candidateBridgeRelated: sameSourceRecord(candidateRelated, bridgeRelated),
        candidateBridgeReference: candidateBridgeFacts?.structuredReference?.reference === structuredReference.reference,
        candidateBridgeReferenceForm: sameWord(candidateBridgeFacts?.structuredReference?.referencedForm ?? "", bridgePrimary.form),
        sameHypothesis,
      };
      return Object.values(checks).every(Boolean);
    });

    return matchingTargetAuthoredRelations.length === 1;
  })();
  const bridgeMatchesQueriedSource = reading?.status === "SUPPORTED" &&
    exactSourceStatus === "MATCHES_FOUND" &&
    (sourcePrimaryBinding || relatedTargetBinding);
  const supportedHypothesis = bridgeMatchesQueriedSource &&
    bridge?.status === "SUPPORTED" &&
    hypothesis?.status === "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" &&
    (hypothesis.functionalOperation === "AGENT" || hypothesis.functionalOperation === "ENABLE_PASSAGE") &&
    typeof hypothesis.statement === "string" &&
    hypothesis.statement.trim().length > 0;
  const sourceComponentReading = reading?.sourceLinkedComponentReading ?? null;
  const sourceComponentHypothesis = sourceComponentReading?.functionalHypothesis;
  const sourceComponentPrimary = sourceComponentReading?.primary;
  const sourceComponentTargetIsBound = sourceComponentReading?.status === "SUPPORTED" &&
    sourceComponentPrimary != null &&
    sameWord(sourceComponentPrimary.form, value.inputWord) &&
    sourceComponentReading.relation.primarySourceRecordId === sourceComponentPrimary.sourceRecordId &&
    sourceComponentReading.relation.primaryEntryLocator === sourceComponentPrimary.entryLocator &&
    records.some((record) =>
      record.sourceRecordId === sourceComponentPrimary.sourceRecordId &&
      record.entryLocator === sourceComponentPrimary.entryLocator &&
      sameWord(record.form, sourceComponentPrimary.form),
    );
  const supportedSourceComponentHypothesis = exactSourceStatus === "MATCHES_FOUND" &&
    sourceComponentTargetIsBound &&
    sourceComponentReading?.relation.relation !== "SOURCE_COMPOUND_ARITY_UNSUPPORTED" &&
    sourceComponentReading?.relation.references.length > 0 &&
    sourceComponentHypothesis?.status === "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" &&
    sourceComponentHypothesis.functionalOperation === null &&
    typeof sourceComponentHypothesis.statement === "string" &&
    sourceComponentHypothesis.statement.trim().length > 0 &&
    sourceComponentHypothesis.evidenceRefs.length > 0 &&
    sourceComponentHypothesis.reasonCodes.length === 0 &&
    sourceComponentHypothesis.claimBoundary.trim().length > 0 &&
    sourceComponentReading.reasonCodes.length === 0 &&
    sourceComponentReading.claimBoundary.trim().length > 0 &&
    isInterpretationDecisionPolicyV0_1(sourceComponentHypothesis.interpretationDecisionPolicy) &&
    sourceComponentHypothesis.userDecisionPosture === "user_decides";
  const nativeSourceDerivedInput = reading?.nativeDomainToAgentSourceDerivedInput;
  const nativeReading = exactSourceStatus === "MATCHES_FOUND" &&
    reading?.nativeDomainToAgent?.inputForm === value.inputWord &&
    reading.nativeDomainToAgent.alternatives.every((alternative) =>
      records.some((record) => record.sourceRecordId === alternative.target.sourceRecordId &&
        sameWord(record.form, alternative.target.form)),
    )
    ? reading.nativeDomainToAgent
    : null;
  const nativeCognitiveReading = exactSourceStatus === "MATCHES_FOUND" &&
    reading?.nativeCognitiveStateToContent?.inputForm === value.inputWord &&
    reading.nativeCognitiveStateToContent.alternatives.every((alternative) =>
      records.some((record) => record.sourceRecordId === alternative.target.sourceRecordId &&
        sameWord(record.form, alternative.target.form)),
    )
    ? reading.nativeCognitiveStateToContent
    : null;
  const sourceUnavailable = exactSourceStatus === "UNAVAILABLE";

  return (
    <section
      aria-label="Albanian word reading"
      data-testid="primary-albanian-reading"
      className="min-w-0 rounded-xl border border-[#355a7a] bg-[#111a24] p-4 shadow-[0_12px_32px_rgba(0,0,0,0.16)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 className="text-base font-semibold text-[#f5f7fb]">Albanian source reading</h2>
        <span className="rounded-full border border-[#355a7a] px-2.5 py-1 text-[11px] font-semibold text-[#cfe6ff]">
          {reading?.wholeWordContext ? "Kaikki · " : ""}{exactSourceStatusLabel(exactSourceStatus)}
        </span>
      </div>

      {reading?.wholeWordContext ? (
        <section aria-label="Whole-word meaning" data-testid="primary-albanian-whole-word"
          className="mt-3 min-w-0 rounded-lg border border-[#355a7a] p-3 text-sm leading-5 text-[#dbe7f2] [overflow-wrap:anywhere]">
          <h3 className="text-base font-semibold text-[#f5f7fb]">Whole-word meaning</h3>
          <p className="mt-1 font-semibold">{reading.wholeWordContext.inputForm} · Albanian</p>
          {reading.wholeWordContext.entries.length ? (
            <ul className="mt-2 space-y-2" aria-label="Dictionary headwords">
              {reading.wholeWordContext.entries.map((entry) => (
                <li key={entry.recordId} className="min-w-0">
                  <p>
                    {entry.headword} · {entry.partOfSpeech ?? "Grammatical category unresolved"}
                    {" · "}
                    {entry.pronunciation.length ? (
                      <span aria-label="Source-reported IPA">
                        {entry.pronunciation.map(({ soundIndex, ipa, tags }, index) => (
                          <span key={soundIndex}>{index > 0 ? " · " : ""}{ipa}{tags.length ? " (" + tags.join(", ") + ")" : ""}</span>
                        ))}
                      </span>
                    ) : "Pronunciation unresolved"}
                  </p>
                  <details className="text-xs">
                    <summary className="cursor-pointer">Forms and word history</summary>
                    {entry.inflections.length ? (
                      <ul aria-label="Source-reported grammatical forms">
                        {entry.inflections.map(({ form, tags, rawTags, headNumber, sourceOrdinal }) => (
                          <li key={sourceOrdinal}>
                            {[form, ...tags, ...rawTags, headNumber === null ? null : "Headword " + headNumber]
                              .filter(Boolean).join(" · ")}
                          </li>
                        ))}
                      </ul>
                    ) : <p>No grammatical forms reported for this entry.</p>}
                    {entry.formLinks.map(({ form, relation, sourceOrdinal, note }) => (
                      <p key={relation + ":" + sourceOrdinal}>{relation === "INFLECTED_FORM_OF"
                        ? "Entry inflected form of" : "Entry alternative form of"} · {form}{note ? " · " + note : ""}</p>
                    ))}
                    {entry.antonyms.length ? <p>Entry antonyms · {entry.antonyms.map(dictionaryAntonymText).join(", ")}</p> : null}
                    {entry.etymology ? (
                      <div className="mt-2">
                        <p className="font-semibold">Source-reported etymology</p>
                        {entry.etymology.text ? <p className="whitespace-pre-line">{entry.etymology.text}</p> : null}
                        {entry.etymology.links.length ? (
                          <p>Cited forms · {entry.etymology.links.map(({ sourceForm, reference }) =>
                            sourceForm + " (" + reference + ")").join(", ")}</p>
                        ) : null}
                        {entry.etymology.templates.filter(({ expansion }) => expansion).map(({ name, expansion }, index) => (
                          <p key={index}>{name} · {expansion}</p>
                        ))}
                      </div>
                    ) : <p>Etymology unresolved.</p>}
                    <p>{entry.locator}</p>
                    <a className="underline" href={entry.provenance.sourceUrl}>Kaikki · English Wiktionary source</a>
                  </details>
                </li>
              ))}
            </ul>
          ) : <p className="text-xs">Pronunciation and grammatical forms unresolved in the available entries.</p>}
          {!reading.wholeWordContext.senses.length ? <p>Meaning unresolved.</p> : null}
          <ol className="mt-2 space-y-3">
            {reading.wholeWordContext.senses.map(({ evidence, definitionReadings, provenance, hypotheses }, index) => (
              <li key={JSON.stringify([evidence.family, evidence.recordId, evidence.senseOrdinal])}
                className="min-w-0 rounded border border-[#2e465c] p-2">
                <p className="font-semibold">Sense {index + 1} · {evidence.form} · {evidence.family}{evidence.partOfSpeech ? ` · ${evidence.partOfSpeech}` : ""}</p>
                {evidence.formLinks.map(({ form, relation, sourceOrdinal, note }) => (
                  <p key={relation + ":" + sourceOrdinal}>{relation === "INFLECTED_FORM_OF"
                    ? "Inflected form of" : "Alternative form of"} · {form}{note ? " · " + note : ""}</p>
                ))}
                {evidence.usage.tags.length ? <p className="text-xs">Usage · {evidence.usage.tags.join(", ")}</p> : null}
                {definitionReadings.map(({ glossOrdinal, understanding, functionalRelationship, comparativePurpose }) => (
                  <div key={glossOrdinal} className="mt-1">
                    <p>{evidence.definitions[glossOrdinal]}</p>
                    {understanding.kind && understanding.kind !== "NOMINAL_SENSE" ? (
                      <p className="text-[#c0ddf3]">
                        {wholeWordKindLabels[understanding.kind]} · {understanding.basis === "DEFINITION_ANALYSIS"
                          ? "Inferred from the definition" : "From the grammatical category"}
                      </p>
                    ) : null}
                    {functionalRelationship ? (
                      <div className="mt-1 text-[#c0ddf3]" data-testid="whole-word-definition-relationship">
                        <p className="font-semibold">Relationship inferred from the definition</p>
                        {functionalRelationship.interpretation === "RESULT_OF" ? (
                          <>
                            <p>Originating factor · {functionalRelationship.originatingFactor.text}</p>
                            <p>→ Described outcome · {functionalRelationship.describedOutcome.text}</p>
                          </>
                        ) : functionalRelationship.describedResult ? (
                          <>
                            <p>Entity · {functionalRelationship.subject.text}</p>
                            <p>What it does · {functionalRelationship.predicate.text}</p>
                            <p>Described result · {functionalRelationship.describedResult.text}</p>
                          </>
                        ) : (
                          <p>{functionalRelationship.subject.text} · {functionalRelationship.negation?.text}
                            {functionalRelationship.negation && !/['’]$/u.test(functionalRelationship.negation.text) ? " " : ""}
                            {functionalRelationship.predicate.text} {functionalRelationship.complement.text}</p>
                        )}
                      </div>
                    ) : null}
                    {understanding.activity ? <p>Activity described · {understanding.activity}</p> : null}
                    {understanding.role ? <p>Role described · {understanding.role}</p> : null}
                    {understanding.relation ? <p>Relationship described · {understanding.description} → {understanding.relation}</p> : null}
                    {comparativePurpose ? (
                      <div className="mt-1 min-w-0 [overflow-wrap:anywhere]" data-testid="comparative-purpose">
                        <p>Exploratory comparison · OEWN 2025</p>
                        <p>{comparativePurpose.subject.text} {comparativePurpose.purpose}</p>
                        <p>{comparativePurpose.material ? "Operator and power source unresolved."
                          : "User, contents and consequence unresolved."}</p>
                        <p className="text-xs">{comparativePurpose.comparison.locator} · {comparativePurpose.comparison.gloss}</p>
                      </div>
                    ) : null}
                    {understanding.instrumentPurpose ? (
                      <p>Inferred purpose · {understanding.instrumentPurpose.purposes.map(({ predicate, object }) =>
                        object ? `${predicate} ${object}` : predicate).join(" / ")}</p>
                    ) : null}
                    {understanding.condition ? <p>Context · {understanding.condition}</p> : null}
                    {understanding.resultDescription && functionalRelationship?.interpretation !== "RESULT_OF" ? (
                      <p>Result described · {understanding.resultDescription}</p>
                    ) : null}
                  </div>
                ))}
                {!definitionReadings.length ? <p>Meaning unresolved.</p> : null}
                {hypotheses.map(({ comparisonAction, patient, possibleResult }, i) => (
                  <p key={i} className="mt-1 text-[#c0ddf3]">
                    Functional hypothesis · The action “{comparisonAction.text}” could affect {patient.description.text} and leave {possibleResult.text}.
                  </p>
                ))}
                <details className="mt-1 text-xs">
                  <summary className="cursor-pointer">Sense evidence</summary>
                  {!hypotheses.length && definitionReadings.every(({ understanding, functionalRelationship, comparativePurpose }) =>
                    !comparativePurpose && !functionalRelationship && !understanding.activity && !understanding.relation && !understanding.instrumentPurpose &&
                    !understanding.resultDescription && understanding.kind === "NOMINAL_SENSE") ? (
                    <p>Specific function unresolved.</p>
                  ) : null}
                  <p>{evidence.locator} · {evidence.senseId ?? "Source sense ID unresolved"}</p>
                  <p><a className="underline" href={provenance.sourceUrl}>{provenance.family}</a> · SHA-256 {provenance.sha256}
                    {"license" in provenance ? " · " + provenance.license : ""}
                  </p>
                  {hypotheses.map(({ possibleResult }, i) => <p key={i}>Hypothesis evidence · {possibleResult.evidenceRefs.join(" · ")}</p>)}
                  {evidence.usage.exampleOrdinals.length ? (
                    <p>Source example indices · {evidence.usage.exampleOrdinals.join(", ")}</p>
                  ) : null}
                  {evidence.sourceExamples.length ? (
                    <ul aria-label="Source examples">
                      {evidence.sourceExamples.map((example, i) => <li key={i}>{example}</li>)}
                    </ul>
                  ) : null}
                  {evidence.qualifiedGlosses.filter((gloss) => !evidence.definitions.includes(gloss)).map((gloss, i) => (
                    <p key={i}>Source wording with qualifiers · {gloss}</p>
                  ))}
                  {evidence.antonyms.length ? <p>Sense antonyms · {evidence.antonyms.map(dictionaryAntonymText).join(", ")}</p> : null}
                  {evidence.synsetLemmas.length ? <p>Same AlbaNet synset · {evidence.synsetLemmas.join(", ")}</p> : null}
                  {evidence.synonyms.length ? <p>Source synonyms · {evidence.synonyms.join(", ")}</p> : null}
                  {evidence.grammaticalRelations.participleOf ? (
                    <p>Participle of · {evidence.grammaticalRelations.participleOf}</p>
                  ) : null}
                  {evidence.grammaticalRelations.alternativeVerbForm ? (
                    <p>Alternative verb form · {evidence.grammaticalRelations.alternativeVerbForm.form}</p>
                  ) : null}
                  {evidence.relatedForms.map((relation, i) => (
                    <p key={i}>{relation.relation === "SOURCE_DERIVED_FORM" ? "Derived" : "Related"} · {relation.form} · {relation.sourceRelationAssertion.assertionScope === "SOURCE_SENSE"
                      ? "Source sense" : "Source entry"}</p>
                  ))}
                  {definitionReadings.map(({ glossOrdinal, understanding }) => (
                    <div key={glossOrdinal}>
                      {understanding.instrumentPurpose?.unresolvedContinuation ? <p>Unresolved purpose · {understanding.instrumentPurpose?.unresolvedContinuation}</p> : null}
                      {understanding.evidenceSpan && understanding.evidenceSpan.text !== evidence.definitions[glossOrdinal] ? (
                        <p>Definition evidence · {understanding.evidenceSpan.text}</p>
                      ) : null}
                    </div>
                  ))}
                </details>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {generalized ? (
        <section
          aria-label="Exploratory functional explanation"
          data-testid="primary-albanian-generalized-discovery"
          className="mt-3 min-w-0 rounded-lg border border-[#5e4b22] bg-[#19140d] p-3 text-sm leading-5 text-[#f0ddb0] [overflow-wrap:anywhere]"
        >
          <h3 className="text-base font-semibold text-[#f5e8c8]">Exploratory functional explanation</h3>
          <ol className="mt-2 space-y-3">
            {generalized.alternatives.map((alternative, index) => (
              <li key={index} className="min-w-0 rounded border border-[#40361f] p-2">
                <p className="font-semibold">
                  {alternative.spans.map((span) => span.surface).join(" + ")}
                </p>
                <p className="mt-1">{alternative.functionalStatement ?? alternative.result}</p>
                {alternative.spans.map((span, i) => alternative.components[i] === null ? (
                  <p key={span.start}>{span.surface} · Functional contribution unknown</p>
                ) : null)}
                {alternative.targetComparisons.filter(({ status }) => status === "compatible")
                  .map(({ semanticBridge }, i) => <p key={i} className="mt-1">{semanticBridge}</p>)}
                {!alternative.targetComparisons.some(({ status }) => status === "compatible") ? (
                  <p className="mt-1">Whole-word connection unresolved.</p>
                ) : null}
                <details className="mt-2 text-xs">
                  <summary className="cursor-pointer">Source meanings, other senses, and smaller units</summary>
                  {alternative.components.map((component) => component ? (
                    <p key={component.span.start}>
                      {component.span.surface} · {component.source.family} · {component.source.form} · {component.source.gloss}
                      {" · "}{component.source.recordId} · {component.source.locator}
                    </p>
                  ) : null)}
                  {alternative.otherComponentSenses.map((senses, i) =>
                    senses.map((sense, k) => (
                      <p key={`${i}:${k}`}>
                        Other sense of {alternative.spans[i].surface} · {sense.family} · {sense.gloss} · {sense.locator}
                      </p>
                    )),
                  )}
                  {alternative.smallerUnits.map(({ span, source, candidateFunction }, i) => (
                    <p key={i}>
                      Smaller span {span.surface} · {candidateFunction ?? "function unresolved"}
                      {" · "}{source.family} · {source.gloss} · {source.locator}
                    </p>
                  ))}
                  {alternative.targetComparisons.map(({ target, comparison, status }, i) => (
                    <p key={i}>
                      Target {target.gloss} · {target.family} · {target.locator} · {status}
                      {comparison ? <> · OEWN · {comparison.gloss} · {comparison.locator}</> : null}
                    </p>
                  ))}
                </details>
              </li>
            ))}
          </ol>
          {generalized.searchLimitReached ? <p className="mt-2">The search reached its limit. More alternatives may exist.</p> : null}
        </section>
      ) : null}

      {exploration?.word === value.inputWord ? (
        <section aria-label="AI-assisted functional investigations"
          className="mt-3 min-w-0 rounded-lg border border-[#5e4b22] bg-[#19140d] p-3 text-sm leading-5 text-[#f0ddb0] [overflow-wrap:anywhere]">
          <h3 className="text-base font-semibold text-[#f5e8c8]">AI-assisted functional investigations</h3>
          <p className="mt-1 text-xs">Exploratory hypotheses. Structure and evidence references checked. Meaning remains unverified. You decide among the alternatives.</p>
          <p className="text-xs">Written Voices: {exploration.writtenVoices.map(({ voice }) => voice).join(" ") || "None"}.</p>
          {exploration.evidenceLimitsReached ? <p className="text-xs">Only part of the component evidence could be considered.</p> : null}
          {exploration.alternatives.map((alternative, index) => (
            <article key={index} className="mt-2 min-w-0 rounded border border-[#5e4b22] p-2">
              <h4 className="font-semibold">Alternative {index + 1}</h4>
              <p>{alternative.interaction}</p>
              {alternative.changedState ? <p>Possible result: {alternative.changedState}</p> : null}
              {alternative.affectedEntities.length ? (
                <ul className="text-xs">{alternative.affectedEntities.map(({ role, entity }, entityIndex) =>
                  <li key={entityIndex}>{role}: {entity ?? "Unresolved"}</li>)}</ul>
              ) : null}
              <ul className="mt-1 space-y-1 text-xs">
                {alternative.components.map(({ span, evidence, hypothesizedFunction }) => (
                  <li key={span.start}>
                    Written “{span.surface}” [{span.start}, {span.end}).
                    {evidence ? <> {evidence.binding === "NEARBY_LEXICAL_PROBE" ? "Nearby lookup" : "Source form"} “{evidence.lexicalForm}”: {evidence.source.standaloneMeaning}.
                      <details><summary>Source reference</summary>{evidence.source.family} · {evidence.source.recordId} · {evidence.source.senseId ?? "Unknown sense"} · {evidence.source.locator}</details>
                    </> : null}
                    Hypothesized function: {hypothesizedFunction ?? "Unresolved"}.
                  </li>
                ))}
              </ul>
              {alternative.familyEvidence?.length ? (
                <details className="mt-1 text-xs">
                  <summary>Lexical-family evidence</summary>
                  <ul>{alternative.familyEvidence.map(({ ref, lexicalForm, source, ownerRecordId }) => (
                    <li key={ref}>“{lexicalForm}” · {source.standaloneMeaning} · {source.recordId}
                      {" · "}{source.senseId} · {source.locator} · Nominated by {ownerRecordId}</li>
                  ))}</ul>
                </details>
              ) : null}
              {alternative.unresolvedComponents.length ? (
                <p className="text-xs">Unresolved spans: {alternative.unresolvedComponents.map(({ span }) =>
                  `“${span.surface}” [${span.start}, ${span.end})`).join(", ")}.</p>
              ) : null}
            </article>
          ))}
        </section>
      ) : null}

      {recursiveDiscovery && (recursiveDiscovery.alternatives.length || recursiveDiscovery.contributionInvestigations?.length ||
        recursiveDiscovery.voiceInvestigations?.length || integratedReasoning?.connections.length ||
        integratedReasoning?.smallerUnitInvestigations.length || integratedReasoning?.partialInvestigations?.length) ? (
        <section
          aria-label="Recursive functional development hypotheses"
          data-testid="primary-albanian-recursive-functional-discovery"
          className="mt-3 min-w-0 rounded-lg border border-[#5e4b22] bg-[#19140d] p-3 text-sm leading-5 text-[#f0ddb0] [overflow-wrap:anywhere]"
        >
          <h3 className="text-base font-semibold text-[#f5e8c8]">How functions may develop through expansion</h3>
          <p className="mt-1 text-xs text-[#d8bb7a]">
            These are exploratory functional hypotheses. The user decides among the alternatives.
          </p>
          {integratedReasoning?.partialInvestigations?.length ? (
            <div data-testid="primary-albanian-partial-functional-investigations" className="mt-3 space-y-2">
              <h4 className="font-semibold">Functional investigations with an unresolved whole word</h4>
              {partials.map((primary, index) => comparativeParents[index] >= 0 ? null : (
                <section key={index} className="rounded border border-[#5e4b22] p-2">
                  {[primary, ...partials.filter((_, child) => comparativeParents[child] === index)].map((partial, reading) => {
                    const comparative = reading > 0;
                    const Container = comparative ? "details" : "article";
                    return (
                <Container key={reading} className={comparative ? "mt-2 min-w-0 [overflow-wrap:anywhere]" : undefined}>
                  {comparative ? (
                    <summary>Comparative instrument investigation · {partial.expansionInstrument?.noun.gloss}
                      {" "}· {partial.components[0]?.sourceMeaning}</summary>
                  ) : null}
                  {!comparative || partial.interaction !== primary.interaction || partial.changedState !== primary.changedState
                    ? <p>{partial.interaction} {partial.changedState}</p> : null}
                  <ul className="mt-1 space-y-1 text-xs">
                    {partial.components.map((component) => (
                      <li key={component.span.start}>
                        Written “{component.span.surface}” [{component.span.start}, {component.span.end}) ·{" "}
                        {component.binding === "NEARBY_LEXICAL_PROBE" ? "Nearby lexical lookup" :
                          component.binding === "CITED_COMPARATIVE_FORM" ? "Cited form with comparative evidence" :
                          (component.sourceReference?.partOfSpeech === "suffix" || partial.activityFamily) ? "Exact written affix" : "Standalone form"}{" "}
                        “{component.sourceForm}”: {component.sourceMeaning}. {component.contributionHypothesis}{" "}
                        {component.sourceReference
                          ? `Source: ${component.sourceReference.recordId} · ${component.sourceReference.locator} · ${component.sourceReference.senseId ?? "Unknown sense"}.`
                          : component.evidenceReference}
                      </li>
                    ))}
                  </ul>
                  {partial.activityFamily ? (
                    <details className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      <summary>Lexical evidence for the activity family</summary>
                      <p>Kaikki · record-level suffix template[{partial.activityFamily.templateOrdinal}] ·{" "}
                        {partial.activityFamily.target.locator}.</p>
                      <ul>
                        {[partial.activityFamily.target, partial.activityFamily.action, partial.activityFamily.affix].map((source) => (
                          <li key={`${source.recordId}:${source.senseOrdinal}:${source.glossOrdinal}`}>
                            “{source.form}” · {source.gloss} · {source.locator} · {source.senseId} · gloss {source.glossOrdinal}.
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : null}
                  {partial.derivativeRoleComparison ? (
                    <p className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      A {partial.derivativeRoleComparison.assertion.sourceRelationAssertion.assertionScope === "SOURCE_RECORD"
                        ? "record-level" : "sense-level"} derivative descriptor provisionally supports both roles.
                      {" "}Contextual applicability and whole-word alignment remain unresolved.
                      {" "}Kaikki · {partial.derivativeRoleComparison.ownerLocator} · derived[
                      {partial.derivativeRoleComparison.assertion.sourceRelationAssertion.sourceAssertionOrdinal}] ·{" "}
                      {partial.derivativeRoleComparison.assertion.entryLocator}.
                    </p>
                  ) : null}
                  {partial.roleBindingComparisons ? (
                    <details className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      <summary>Whole-word comparison after role binding</summary>
                      <p>Functional knowledge record {partial.knowledgeRecordId}.</p>
                      {partial.roleBindingComparisons.length ? (
                        <ul>{partial.roleBindingComparisons.map(({ target, lexicalRelations }, index) => (
                          <li key={index}>{target.gloss} · {target.locator} · {target.senseId ?? "Unknown sense"}.
                            {" "}Functional alignment remains unresolved.
                            {lexicalRelations.length ? (
                              <ul>{lexicalRelations.map(({ component, owner, assertion }, relationIndex) => (
                                <li key={relationIndex}>Source-reported {assertion.sourceRelationAssertion.assertionScope === "SOURCE_SENSE"
                                  ? "sense-level" : assertion.sourceRelationAssertion.assertionScope === "SOURCE_RECORD"
                                    ? "record-level" : "scope-unresolved"} lexical link · {component.form} ·{" "}
                                  {owner === "COMPONENT" ? component.locator : target.locator} · {assertion.entryLocator}.</li>
                              ))}</ul>
                            ) : null}
                          </li>
                        ))}</ul>
                      ) : <p>Whole-word evidence remains unavailable.</p>}
                    </details>
                  ) : null}
                  {partial.actionKnowledgeWitness ? (
                    <details className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      <summary>Comparative evidence for the conditional action</summary>
                      <p>Open English WordNet 2025 (CC BY 4.0) · {partial.actionKnowledgeWitness.gloss}
                        {" "}· {partial.actionKnowledgeWitness.locator}.</p>
                      <p>Functional knowledge record {partial.knowledgeRecordId}.</p>
                    </details>
                  ) : null}
                  {partial.contextualConsequence ? (
                    <details className="mt-1 text-xs">
                      <summary>Comparative evidence for the conditional result</summary>
                      <p>{partial.contextualConsequence.child.gloss} · {partial.contextualConsequence.child.locator}</p>
                      {partial.contextualConsequence.parent ? <p>{partial.contextualConsequence.parent.gloss} · {partial.contextualConsequence.parent.locator}</p> : null}
                      {partial.knowledgeRecordId ? <p>Functional knowledge record {partial.knowledgeRecordId}</p> : null}
                    </details>
                  ) : null}
                  {partial.mappedCausalAnchor && partial.acquiredCausalRole?.crosswalk ? (
                    <p className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      Kaikki record-level derivative: {partial.mappedCausalAnchor.ownerLocator}
                      {" "}· assertion #{partial.mappedCausalAnchor.assertion.sourceRelationAssertion?.sourceAssertionOrdinal}
                      {" "}→ {partial.mappedCausalAnchor.assertion.entryLocator}.
                      {" "}AlbaNet/FjalNet (CC BY 3.0) · PWN 3.0 {partial.acquiredCausalRole.crosswalk.pwnSynset}
                      {" "}→ Collaborative Interlingual Index (Francis Bond, CC BY 4.0 or later) {partial.acquiredCausalRole.crosswalk.ili}.
                      {" "}The mapping identifies a source sense. Its function in this word is conditional.
                    </p>
                  ) : null}
                  {partial.instrumentPurposeParticipant ? (
                    <details className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      <summary>Lexical evidence supplied by the analysis</summary>
                      <p>AlbaNet · {partial.instrumentPurposeParticipant.noun.recordId}
                        {" "}· {partial.instrumentPurposeParticipant.noun.locator}
                        {" "}· sense {partial.instrumentPurposeParticipant.noun.senseId}
                        {" "}· definition {partial.instrumentPurposeParticipant.noun.glossOrdinal}.</p>
                      <p>Explicit object · {partial.instrumentPurposeParticipant.objectSpan.text}
                        {" "}[{partial.instrumentPurposeParticipant.objectSpan.start}, {partial.instrumentPurposeParticipant.objectSpan.end})</p>
                      <p>Kaikki inflected noun · {partial.instrumentPurposeParticipant.inflectedNoun.gloss}
                        {" "}· {partial.instrumentPurposeParticipant.inflectedNoun.recordId}
                        {" "}· {partial.instrumentPurposeParticipant.inflectedNoun.senseId}
                        {" "}· {partial.instrumentPurposeParticipant.inflectedNoun.locator}.</p>
                      <p>Kaikki lemma · {partial.instrumentPurposeParticipant.lemma.form}
                        {" "}· {partial.instrumentPurposeParticipant.lemma.gloss}
                        {" "}· {partial.instrumentPurposeParticipant.lemma.recordId}
                        {" "}· {partial.instrumentPurposeParticipant.lemma.senseId}
                        {" "}· {partial.instrumentPurposeParticipant.lemma.locator}.</p>
                    </details>
                  ) : null}
                  {partial.nativeInstrumentPurpose ? (
                    <details className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      <summary>Albanian evidence for the expansion’s instrument role</summary>
                      <p>AlbaNet (CC BY 3.0) · {partial.nativeInstrumentPurpose.noun.gloss}
                        {" "}· {partial.nativeInstrumentPurpose.noun.senseId} · definition {partial.nativeInstrumentPurpose.noun.glossOrdinal}
                        {" "}· {partial.nativeInstrumentPurpose.noun.locator}.</p>
                      <p>Purpose: {partial.nativeInstrumentPurpose.purpose.span.text}</p>
                      <p>Kaikki participle: {partial.nativeInstrumentPurpose.inflection.form}
                        {" "}· {partial.nativeInstrumentPurpose.inflection.senseId} · {partial.nativeInstrumentPurpose.inflection.locator}.</p>
                      <ul>{partial.nativeInstrumentPurpose.actions.map((action) => (
                        <li key={`${action.senseId}:${action.glossOrdinal}`}>{action.gloss} · {action.senseId} · {action.locator}</li>
                      ))}</ul>
                    </details>
                  ) : null}
                  {partial.expansionInstrument ? (
                    <details className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      <summary>Comparative evidence for the expansion’s instrument role</summary>
                      <p>Albanian noun sense: {partial.expansionInstrument.noun.gloss} · {partial.expansionInstrument.noun.senseId} · {partial.expansionInstrument.noun.locator}.</p>
                      <p>English Wiktionary contributors via Kaikki and Wiktextract (CC BY-SA 4.0) · {partial.expansionInstrument.comparison.gloss}
                        {" "}· {partial.expansionInstrument.comparison.senseId} · {partial.expansionInstrument.comparison.locator}.</p>
                      {partial.expansionInstrument.actionComparison ? <p>{partial.expansionInstrument.actionComparison.gloss}
                        {" "}· {partial.expansionInstrument.actionComparison.senseId} · {partial.expansionInstrument.actionComparison.locator}.</p> : null}
                    </details>
                  ) : null}
                  {partial.acquiredCausalRole ? (
                    <details className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      <summary>OEWN causal relationship and affected role</summary>
                      <p>Open English WordNet 2025 (CC BY 4.0) · {partial.acquiredCausalRole.locator}</p>
                      <p>Action: {partial.acquiredCausalRole.cause.definition} · {partial.acquiredCausalRole.cause.senseId}
                        {" "}· example #{partial.acquiredCausalRole.cause.exampleOrdinal} “{partial.acquiredCausalRole.cause.example}”</p>
                      <p>Consequence: {partial.acquiredCausalRole.consequence.definition} · {partial.acquiredCausalRole.consequence.senseId}
                        {" "}· example #{partial.acquiredCausalRole.consequence.exampleOrdinal} “{partial.acquiredCausalRole.consequence.example}”</p>
                      <p>Shared affected role in the examples: “{partial.acquiredCausalRole.exampleParticipant}”.
                        {" "}Albanian applicability remains conditional.</p>
                    </details>
                  ) : null}
                  {partial.reciprocalExchange ? (
                    <details className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      <summary>Comparative evidence for reciprocal exchange</summary>
                      <p>Open English WordNet 2025 (CC BY 4.0) · {partial.reciprocalExchange.comparedAction.gloss}
                        {" "}· {partial.reciprocalExchange.comparedAction.locator}.</p>
                      <p>{partial.reciprocalExchange.exchange.gloss} · {partial.reciprocalExchange.exchange.locator}.</p>
                      <p>Applicability to the Albanian action remains conditional.</p>
                    </details>
                  ) : null}
                  {partial.linkedActivityEvidence ? (
                    <p className="mt-1 text-xs [overflow-wrap:anywhere]">
                      Nearby activity noun: “{partial.linkedActivityEvidence.noun.form}”
                      {" "}· {partial.linkedActivityEvidence.noun.locator} · {partial.linkedActivityEvidence.noun.senseId}.
                      Source relation: {partial.linkedActivityEvidence.assertion.relation} ·
                      {" "}{partial.linkedActivityEvidence.assertion.sourceRelationAssertion.assertionScope === "SOURCE_RECORD"
                        ? "record-level (sense alignment unresolved)" : "verified sense-owned"}
                      {" "}· assertion #{partial.linkedActivityEvidence.assertion.sourceRelationAssertion.sourceAssertionOrdinal}
                      {" "}→ {partial.linkedActivityEvidence.assertion.entryLocator}.
                      Related verb: “{partial.linkedActivityEvidence.verb.form}” · {partial.linkedActivityEvidence.verb.gloss}
                      {" "}· {partial.linkedActivityEvidence.verb.locator} · {partial.linkedActivityEvidence.verb.senseId}.
                    </p>
                  ) : null}
                  {partial.relatedPropertyBridge ? (
                    <details className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      <summary>Evidence for the related property change</summary>
                      <p>Related action outside the written spans: “{partial.relatedPropertyBridge.action.form}” · AlbaNet (CC BY 3.0)
                        {" "}· {partial.relatedPropertyBridge.action.gloss} · {partial.relatedPropertyBridge.action.senseId}
                        {" "}· {partial.relatedPropertyBridge.action.locator}.</p>
                      <p>Target sense: {partial.relatedPropertyBridge.target.gloss} · {partial.relatedPropertyBridge.target.senseId}
                        {" "}· {partial.relatedPropertyBridge.target.locator}.</p>
                      <p>Kaikki relationship: {partial.relatedPropertyBridge.assertion.sourceRelationAssertion.assertionScope}
                        {" "}· assertion #{partial.relatedPropertyBridge.assertion.sourceRelationAssertion.sourceAssertionOrdinal}
                        {" "}→ {partial.relatedPropertyBridge.assertion.entryLocator}.</p>
                    </details>
                  ) : null}
                  {partial.relationalPointerEvidence ? (
                    <p className="mt-1 min-w-0 text-xs [overflow-wrap:anywhere]">
                      Written action span “{partial.relationalPointerEvidence.writtenAction.surface}”
                      {" "}[{partial.relationalPointerEvidence.writtenAction.start}, {partial.relationalPointerEvidence.writtenAction.end}).
                      Source-owned alternative form: {partial.relationalPointerEvidence.owner.senseId}
                      {" "}· {partial.relationalPointerEvidence.owner.locator}
                      {" "}· assertion #{partial.relationalPointerEvidence.assertion.sourceRelationAssertion.sourceAssertionOrdinal}
                      {" "}→ {partial.relationalPointerEvidence.assertion.entryLocator}.
                      Referenced action: “{partial.relationalPointerEvidence.action.form}”
                      {" "}· {partial.relationalPointerEvidence.action.senseId} · {partial.relationalPointerEvidence.action.locator}.
                      Expansion sense: “{partial.relationalPointerEvidence.target.gloss}”
                      {" "}· {partial.relationalPointerEvidence.target.senseId} · {partial.relationalPointerEvidence.target.locator}.
                      Comparative witness: “{partial.relationalPointerEvidence.comparison.gloss}”
                      {" "}· {partial.relationalPointerEvidence.comparison.locator}.
                    </p>
                  ) : null}
                  {partial.relatedActionEvidence ? (
                    <p className="mt-1 text-xs [overflow-wrap:anywhere]">
                      Nearby action: “{partial.relatedActionEvidence.verb.form}” · {partial.relatedActionEvidence.verb.gloss}
                      {" "}({partial.relatedActionEvidence.verb.locator} · {partial.relatedActionEvidence.verb.senseId}).
                      Relation owner: “{partial.relatedActionEvidence.owner.form}”
                      {" "}({partial.relatedActionEvidence.owner.locator} · {partial.relatedActionEvidence.owner.senseId}).
                      Assertion: {partial.relatedActionEvidence.assertion.relation} · sense-owned ·
                      {" "}#{partial.relatedActionEvidence.assertion.sourceRelationAssertion.sourceAssertionOrdinal}
                      {" "}→ {partial.relatedActionEvidence.assertion.entryLocator}.
                    </p>
                  ) : null}
                  {partial.relatedPossibilityEvidence ? (
                    <p className="mt-1 text-xs [overflow-wrap:anywhere]">
                      Related evidence: the action record lists “{partial.relatedPossibilityEvidence.derivedForm.form}”
                      {" "}({partial.relatedPossibilityEvidence.derivedForm.entryLocator}).
                      The noun record cites “{partial.relatedPossibilityEvidence.citedForm}”
                      {" "}({partial.relatedPossibilityEvidence.citations.map(({ locator, senseId }) =>
                        `${locator} · ${senseId}`).join("; ")}).
                      The affix “{partial.relatedPossibilityEvidence.affix.form}” supports possibility
                      {" "}({partial.relatedPossibilityEvidence.affix.locator} · {partial.relatedPossibilityEvidence.affix.senseId}).
                    </p>
                  ) : null}
                  <p className="mt-1 text-xs">Written Voice path: {partial.writtenVoices.map(({ voice }) => voice).join(" ")}. Individual Voice functions remain unresolved.</p>
                  {partial.unresolvedComponents.length ? (
                    <p className="text-xs">Unresolved spans: {partial.unresolvedComponents.map(({ span }) =>
                      `“${span.surface}” [${span.start}, ${span.end})`).join(", ")}.</p>
                  ) : null}
                </Container>
                    );
                  })}
                </section>
              ))}
            </div>
          ) : null}
          {integratedReasoning?.connections.length ? (
            <div data-testid="primary-albanian-integrated-functional-reasoning" className="mt-3 space-y-2">
              <h4 className="font-semibold text-[#f5e8c8]">Connected component functions and whole-word meanings</h4>
              {integratedReasoning.connections.map((connection, index) => (
                <article key={`${connection.operation}:${connection.target.recordId}:${connection.target.senseOrdinal}:${connection.target.glossOrdinal}:${index}`}
                  className="min-w-0 rounded border border-[#514126] bg-[#211a10] p-2">
                  <p className="font-semibold">{connection.target.form} · “{connection.target.gloss}”</p>
                  <p className="mt-1">{connection.explanation}</p>
                  <ul className="mt-1 space-y-1 text-xs">
                    {connection.components.map((component, componentIndex) => (
                      <li key={`${component.span.start}:${component.span.end}:${component.sourceReference?.recordId ?? component.evidenceReference ?? "unbound"}:${componentIndex}`}>
                        {component.sourceReference ? "Source-reported component" : "Exploratory functional candidate"} · written span “{component.span.surface}” ({component.span.start}–{component.span.end}) · {component.sourceReference ? `source form “${component.sourceForm}” · “${component.sourceMeaning}” · ` : ""}{component.role}.
                        {component.contributionHypothesis ? ` Functional inference: ${component.contributionHypothesis}` : " Contribution remains unresolved."}
                        {component.sourceReference ? <span> Source identity: {component.sourceReference.recordId} · {component.sourceReference.locator} · sense {component.sourceReference.senseOrdinal + 1}, gloss {component.sourceReference.glossOrdinal + 1}.</span> :
                          <span> Evidence reference: {component.evidenceReference ?? "Unknown"}.</span>}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1 text-xs">Recursive comparison: {connection.recursiveRelationship.toLocaleLowerCase("en").replaceAll("_", " ")}.</p>
                  {connection.voiceHypotheses.length ? (
                    <details className="mt-1 text-xs"><summary className="cursor-pointer">Contextual Voice hypotheses</summary>
                      {connection.voiceHypotheses.map((candidate, voiceIndex) => (
                        <p key={`${candidate.voice}:${candidate.sourcePosition}:${voiceIndex}`}>{candidate.voice} at written position {candidate.sourcePosition + 1}: {candidate.explanation}</p>
                      ))}
                    </details>
                  ) : null}
                  <details className="mt-1 text-xs"><summary className="cursor-pointer">Alternatives and comparison evidence</summary>
                    {connection.alternatives.map((alternative, alternativeIndex) => <p key={alternativeIndex}>{alternative}</p>)}
                  </details>
                </article>
              ))}
            </div>
          ) : null}
          {integratedReasoning?.smallerUnitInvestigations.length ? (
            <details data-testid="primary-albanian-smaller-functional-units" className="mt-3 min-w-0 [overflow-wrap:anywhere]">
              <summary className="cursor-pointer font-semibold">Smaller functional unit investigations</summary>
              <ul className="mt-2 space-y-2 text-xs">
                {integratedReasoning.smallerUnitInvestigations.map((candidate, index) => (
                  <li key={`${candidate.span.start}:${candidate.span.end}:${candidate.role}:${index}`}>
                    <p><span className="font-semibold">“{candidate.span.surface}”</span> · {candidate.role} · {candidate.evidenceScope.toLocaleLowerCase("en").replaceAll("_", " ")}.</p>
                    {candidate.sourceReference ? <p>Source form “{candidate.sourceForm}” reports “{candidate.sourceMeaning ?? "Unknown"}”.</p> : <p>Independent source meaning: Unknown or unresolved.</p>}
                    {candidate.evidenceReference ? <p>Evidence reference: {candidate.evidenceReference}.</p> : null}
                    <p>{candidate.contributionHypothesis ?? "A functional contribution has not been resolved."}</p>
                    {candidate.alternatives.map((alternative, alternativeIndex) => <p key={alternativeIndex}>{alternative}</p>)}
                    <p>Smaller than the whole word; minimality is unresolved.</p>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
          {recursiveDiscovery.contributionInvestigations?.length ? (
            <ul data-testid="primary-albanian-functional-contributions" className="mt-2 space-y-2">
              {recursiveDiscovery.contributionInvestigations.map((candidate, index) => (
                <li key={`${candidate.unit.start}:${candidate.unit.end}:${index}`} className="min-w-0 rounded border border-[#40361f] p-2">
                  <p className="font-semibold">{candidate.unit.surface} · Possible functional contribution</p>
                  <p>{candidate.explanation}</p>
                  <p className="mt-1 text-xs">
                    {candidate.applicability === "SPECULATIVE_ANALOGY" ? "Speculative analogy. " : "Context supported. "}
                    {candidate.observedTargetContrast ? "The target has a compatible source meaning." :
                      "The proposed development remains open for comparison."} Independent meaning unresolved.
                  </p>
                  <details className="mt-1 text-xs">
                    <summary className="cursor-pointer">Compare source meanings and alternatives</summary>
                    {candidate.supportingComparisons.map(({ base, expanded, functionalChange, agentFrames }, comparisonIndex) => (
                      <p key={`support:${comparisonIndex}`}>
                        {base.form} “{base.gloss}” → {expanded.form} “{expanded.gloss}”. {functionalChange}. {base.locator} · {expanded.locator}
                        {agentFrames?.map((frame) => <span key={frame.senseId}> · OEWN {frame.synsetId} ({frame.senseId}): {frame.definition}</span>)}
                      </p>
                    ))}
                    {candidate.competingComparisons.map(({ base, expanded, functionalChange }, comparisonIndex) => (
                      <p key={`competing:${comparisonIndex}`}>
                        Other possible use: {base.form} “{base.gloss}” → {expanded.form} “{expanded.gloss}”. {functionalChange}. {base.locator} · {expanded.locator}
                      </p>
                    ))}
                    {candidate.targetComparisons.map(({ sense, compatibility }, senseIndex) => (
                      <p key={`target:${senseIndex}`}>
                        Target sense · {compatibility.toLocaleLowerCase("en")} · “{sense.gloss}” · {sense.family} · {sense.locator}
                      </p>
                    ))}
                    <p>Base source · {candidate.baseMeaning.family} · {candidate.baseMeaning.locator}</p>
                  </details>
                </li>
              ))}
            </ul>
          ) : null}
          {recursiveDiscovery.voiceInvestigations?.length ? (
            <details data-testid="primary-albanian-contextual-voices" className="mt-3 min-w-0 [overflow-wrap:anywhere]">
              <summary className="cursor-pointer font-semibold">How Voices may participate in this development</summary>
              <ul className="mt-2 space-y-2">
                {recursiveDiscovery.voiceInvestigations.map((candidate, index) => (
                  <li key={`${candidate.event.eventId}:${index}`} className="min-w-0 rounded border border-[#40361f] p-2">
                    <p>{candidate.explanation}</p>
                    {candidate.comparisons.map((comparison, i) => <p key={i} className="text-xs">
                      {comparison.classification === "SUPPORTING" ? "Supporting comparison" : "Competing comparison"} · {comparison.base} → {comparison.expanded}: {comparison.change ?? "relationship unresolved"}.
                      Evidence scope: {comparison.scopes.map((scope) => scope.toLocaleLowerCase("en").replaceAll("_", " ")).join(", ") || "unresolved"}.
                      {comparison.voiceContext ? " Matching written Voice context; this does not establish individual causality." : ""}
                    </p>)}
                    <details className="text-xs"><summary>Alternatives and evidence</summary>
                      {candidate.alternatives.map((alternative, i) => <p key={i}>{alternative}</p>)}
                      {candidate.sourceReferences.map((source, i) => <p key={`source:${i}`}>{source.family} · {source.gloss} · {source.locator}</p>)}
                      {candidate.property?.sourceRefs.map((source, i) => <p key={`doctrine:${i}`}>{candidate.property?.sourceClass} · {source.sourceId} · {source.locator}</p>)}
                      {candidate.pronunciationEvidenceRefs.map((reference, i) => {
                        const source = recursiveVoiceEvidence?.[reference.evidenceIndex];
                        return source ? <p key={"ipa-" + i}>
                          Source pronunciation for {reference.formRole.toLocaleLowerCase("en")} form “{reference.form}” · {source.sourceRecordId} · sound {source.soundIndex + 1} · IPA {source.rawIpa ?? "Unknown"} · {source.status} · {source.voicePath.join(" → ") || "Voice path unresolved"} · {source.reasonCodes.join(", ") || "no additional reason code"}
                        </p> : null;
                      })}
                    </details>
                  </li>
                ))}
              </ul>
            </details>
          ) : null}
          {recursiveDiscovery.voiceInvestigationsTruncated ? (
            <p className="mt-2 text-xs">The bounded contextual Voice search omitted additional candidates; the displayed alternatives are not exhaustive.</p>
          ) : null}
          <ol className="mt-2 space-y-3">
            {recursiveDiscovery.alternatives.map((alternative, index) => (
              <li key={`${alternative.status}:${index}`} className="min-w-0 rounded border border-[#40361f] p-2">
                <p className="font-semibold">
                  {[alternative.steps[0]?.from.surface, ...alternative.steps.map(({ to }) => to.surface)]
                    .filter((surface): surface is string => Boolean(surface)).join(" → ")}
                  {alternative.status === "PARTIAL_CHAIN" ? " · partial" : " · complete candidate chain"}
                </p>
                <ol className="mt-2 space-y-2">
                  {alternative.steps.map((step, stepIndex) => (
                    <li key={`${step.from.start}:${step.to.end}:${stepIndex}`} className="min-w-0 border-l border-[#66502b] pl-2">
                      <p>
                        “{step.baseSense.gloss}” → “{step.expandedSense.gloss}”.
                        {step.senseRelationshipStatus === "UNRESOLVED" ? " Open question: " : " This suggests "}
                        {step.transformation}.
                      </p>
                      {step.addedComponents.map((component, componentIndex) => (
                        <div key={`${component.span.start}:${component.span.end}:${componentIndex}`} className="mt-1">
                          {component.contributionHypothesis ? (
                            <p><span className="font-semibold">Possible contribution · inferred:</span> {component.span.surface} — {component.contributionHypothesis}.</p>
                          ) : null}
                          {component.sourceMeaningMatch !== "EXACT_FORM" || !component.contributionHypothesis ? (
                            <p><span className="font-semibold">{component.span.surface}:</span>{" "}
                              {component.contributionHypothesis ? "Independent meaning unresolved." : "Functional contribution unresolved."}
                            </p>
                          ) : null}
                        </div>
                      ))}
                      <details className="mt-1 text-xs">
                        <summary className="cursor-pointer">Reasoning trace and source evidence</summary>
                        <p>{step.explanation}</p>
                        {step.sourceReferences.map((source, sourceIndex) => (
                          <p key={`${source.recordId}:${source.senseOrdinal}:${source.glossOrdinal}:${sourceIndex}`}>
                            {source.family === "OEWN" ? "Comparative definition" : "Source-reported meaning"}
                            {" "}· {source.family} · {source.form} · {source.gloss} · {source.recordId} · {source.locator}
                          </p>
                        ))}
                        {step.comparativeGrammarEvidence ? (
                          <p className="[overflow-wrap:anywhere]">
                            Comparative verb form · {step.comparativeGrammarEvidence.lemma} → {step.comparativeGrammarEvidence.form}
                            {" "}· {step.comparativeGrammarEvidence.locator}
                          </p>
                        ) : null}
                        {step.sourceRelationEvidence.map((relation, relationIndex) => (
                          <p key={`${relation.sourceRecordId}:${relation.sourceAssertionOrdinal}:${relationIndex}`}>
                            Source relation · {relation.assertionScope.toLocaleLowerCase("en").replaceAll("_", " ")} · {relation.sourceForm} · {relation.relation.toLocaleLowerCase("en").replaceAll("_", " ")} · {relation.targetForm} · {relation.sourceRecordId} · {relation.sourceLocator} · {relation.targetLocator}
                          </p>
                        ))}
                      </details>
                    </li>
                  ))}
                </ol>
                {alternative.unresolvedTransitions.map((transition, transitionIndex) => (
                  <p key={`${transition.from.start}:${transition.to.end}:${transitionIndex}`} className="mt-1 text-xs">
                    Transition {transition.from.surface} → {transition.to.surface} remains unresolved: {transition.reason}
                  </p>
                ))}
                {alternative.wholeWordSenses.length ? (
                  <details className="mt-2 text-xs">
                    <summary className="cursor-pointer">Whole-word source meanings</summary>
                    {alternative.wholeWordSenses.map((source, sourceIndex) => (
                      <p key={`${source.recordId}:${source.senseOrdinal}:${source.glossOrdinal}:${sourceIndex}`}>
                        {source.family} · {source.gloss} · {source.recordId} · {source.locator}
                      </p>
                    ))}
                  </details>
                ) : <p className="mt-2 text-xs">Whole-word source meaning unavailable; this remains a partial hypothesis.</p>}
              </li>
            ))}
          </ol>
          {recursiveDiscovery.metrics.sourceLimitsReached ? (
            <p className="mt-2 text-xs">The bounded source or search limit was reached; additional alternatives may exist.</p>
          ) : null}
        </section>
      ) : null}

      {independentComposition ? (
        <section
          aria-label="Exploratory functional composition"
          data-testid="primary-albanian-independent-composition"
          className="mt-3 min-w-0 rounded-lg border border-[#5e4b22] bg-[#19140d] p-3 text-sm leading-5 text-[#f0ddb0] [overflow-wrap:anywhere]"
        >
          <h3 className="text-base font-semibold text-[#f5e8c8]">How the word could express a shared activity or state</h3>
          <ol className="mt-2 space-y-3">
            {independentComposition.alternatives.map((alternative, index) => (
              <li key={index} className="min-w-0 rounded border border-[#40361f] p-2">
                <p className="font-semibold">
                  {alternative.modifier.surface} + {alternative.activity.surface}
                  {alternative.unresolved.map(({ surface, start }) => (
                    <span key={start}> + {surface} (unresolved)</span>
                  ))}
                </p>
                <p className="mt-1">{alternative.explanation}</p>
                <details className="mt-2 text-xs">
                  <summary className="cursor-pointer">Source senses and smaller units</summary>
                  {[alternative.modifier, alternative.activity].map(({ surface, start, end, record, senseOrdinal }) => (
                    <p key={start} className="mt-1">
                      Written {surface}, letters {start + 1}–{end} · Kaikki {record.form}, sense {senseOrdinal + 1}: {record.senses[senseOrdinal]?.glosses.join("; ")}
                      {" · "}{record.sourceRecordId} · {record.entryLocator}
                    </p>
                  ))}
                  <p className="mt-1">
                    English comparison · OEWN 2025 {alternative.comparison.lemma}: {alternative.comparison.definition}
                    {" · "}{alternative.comparison.senseId} · {alternative.comparison.synsetId}
                  </p>
                  <p className="mt-1">Whole word · Kaikki sense {alternative.targetSenseOrdinal + 1}</p>
                  {alternative.smallerProbes.length > 0 ? (
                    <ul className="mt-1">
                      {alternative.smallerProbes.map((probe) => (
                        <li key={`${probe.start}:${probe.end}`}>
                          {probe.form} ({probe.start + 1}–{probe.end}) · function unresolved
                          {probe.records.map((record) => (
                            <p key={record.sourceRecordId}>
                              Kaikki {record.form}: {record.senses.flatMap(({ glosses }) => glosses).join("; ") || "meaning unavailable"}
                              {" · "}{record.entryLocator}
                            </p>
                          ))}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </details>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-xs">
            Smallest functional unit unresolved. Written Voices: {independentComposition.writtenVoices.map(({ voice, position }) => `${voice}@${position + 1}`).join(" → ") || "Unknown/Null"} · interpretation remains with the user.
          </p>
        </section>
      ) : null}

      {nativeSeparativeReading ? (
        <section
          aria-label="Native separative functional reasoning"
          data-testid="primary-albanian-native-separative"
          className="mt-3 min-w-0 rounded-lg border border-[#5e4b22] bg-[#19140d] p-3 text-sm leading-5 text-[#f0ddb0] [overflow-wrap:anywhere]"
        >
          <h3 className="text-base font-semibold text-[#f5e8c8]">Functional event to changed state · exploratory</h3>
          <p className="mt-1 text-xs text-[#d8bb7a]">Source meanings remain separate from the proposed functional bridge.</p>
          <div className="mt-3 space-y-3">
            {nativeSeparativeReading.alternatives.filter((alternative) =>
              alternative.compatibility === "COMPATIBLE_FUNCTION_FAMILY" && alternative.explanation,
            ).map((alternative) => (
              <article
                key={`${alternative.target.sourceRecordId}:${alternative.functionalEmbryo?.sourceId ?? "no-bridge"}`}
                className="min-w-0 rounded border border-[#40361f] p-2"
              >
                <p className="font-semibold">{alternative.functionalEmbryo?.form} → division / separation → changed state</p>
                <p className="mt-1"><span className="font-semibold">Action · source-reported:</span> {alternative.action.text}</p>
                <p><span className="font-semibold">Affected entity · inferred:</span> {alternative.patient.description.text}; identity Unknown/Null</p>
                <p><span className="font-semibold">Initial state · inferred:</span> {alternative.initialState.text}</p>
                <p><span className="font-semibold">Changed state · inferred:</span> {alternative.changedState.text}</p>
                <p><span className="font-semibold">Target meaning · AlbaNet source-reported:</span> {alternative.wholeWordMeaning.text}</p>
                <p className="mt-1">{alternative.explanation}</p>
                <details className="mt-2 text-xs">
                  <summary className="cursor-pointer">Source records and retained alternatives</summary>
                  <p className="mt-1">DA source row {alternative.functionalEmbryo?.sourceId}: {alternative.functionalEmbryo?.lexicalFunction}</p>
                  <p>{alternative.functionalEmbryo?.sourceTitle} · {alternative.functionalEmbryo?.citationId} · {alternative.functionalEmbryo?.locator}</p>
                  <a className="underline" href={alternative.functionalEmbryo?.citationUrl} target="_blank" rel="noreferrer">Open DA source citation</a>
                  <p className="mt-1">AlbaNet {alternative.target.synsetId} · {alternative.target.sourceRecordId} · {alternative.target.entryLocator}</p>
                  <p>Source revision {nativeSeparativeReading.albanetSource.revision} · SHA-256 {nativeSeparativeReading.albanetSource.sha256} · target status: {alternative.target.sourceStatus}</p>
                  <p>Functional compatibility is a hypothesis; no source relation or historical origin is claimed.</p>
                </details>
              </article>
            ))}
          </div>
          <details className="mt-3 text-xs">
            <summary className="cursor-pointer">All {nativeSeparativeSourceAlternatives.length} source senses, including those without a bridge</summary>
            <ul className="mt-1 space-y-1">
              {nativeSeparativeSourceAlternatives.map((alternative) => (
                <li key={alternative.target.sourceRecordId}>
                  {alternative.target.synsetId} · {alternative.target.definitions.join("; ") || "Definition unavailable"} · {alternative.compatibility === "COMPATIBLE_FUNCTION_FAMILY" ? "hypothesis available" : "no bridge produced"} · {alternative.target.entryLocator}
                </li>
              ))}
            </ul>
          </details>
          <p className="mt-2 text-xs">Written Voices: {nativeSeparativeReading.writtenVoices.map(({ voice, position }) => `${voice}@${position + 1}`).join(" → ") || "Unknown/Null"} · orthographic only · interpretation remains with the user.</p>
        </section>
      ) : null}

      <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
        <section
          aria-label="Source fact"
          data-testid="primary-albanian-source-fact"
          className="min-w-0 rounded-lg border border-[#273f55] bg-[#0d1117] p-3 text-sm leading-5 text-[#d7dde7]"
        >
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8fc6ef]">
            Source fact
          </h3>
          {records.length > 0 ? (
            <div className="mt-2 space-y-3">
              {records.map((record, recordIndex) => (
                <div
                  key={`${record.sourceRecordId}:${recordIndex}`}
                  className="min-w-0 border-t border-[#27313d] pt-2 first:border-0 first:pt-0"
                >
                  <p className="font-semibold">Kaikki Albanian · {record.form} · {record.partOfSpeech ?? "part of speech unavailable"}</p>
                  <details className="mt-1 text-xs text-[#aeb7c5]" data-testid="primary-albanian-source-record-details">
                    <summary className="cursor-pointer">Source record and citation details</summary>
                    <div className="mt-1 break-words">Record {record.sourceRecordId} · entry {record.entryLocator}{record.sourceSnapshot?.sourceFamilyId ? ` · source family ${record.sourceSnapshot.sourceFamilyId}` : ""}</div>
                    {record.sourceSnapshot ? (
                      <div className="break-words">Snapshot SHA-256 {record.sourceSnapshot.sha256} · {record.sourceStatus} · attestation {record.attestationTruth} · pronunciation authority {record.pronunciationAuthority}</div>
                    ) : null}
                    {record.sourceSnapshot?.sourceUrl ? (
                      <a className="break-all underline" href={record.sourceSnapshot.sourceUrl} target="_blank" rel="noreferrer">Open source record</a>
                    ) : null}
                    {record.senses.some((sense) => sense.senseId) ? (
                      <div className="mt-1 break-words">Source sense IDs: {record.senses.map((sense, senseIndex) => sense.senseId ? `Sense ${senseIndex + 1} · ${sense.senseId}` : null).filter(Boolean).join(" · ")}</div>
                    ) : null}
                  </details>
                  {record.senses.length > 0 ? (
                    <ol className="mt-2 space-y-2">
                      {record.senses.map((sense, senseIndex) => (
                        <li
                          key={`${sense.senseId ?? "sense"}:${senseIndex}`}
                          className="rounded-md border border-[#27313d] bg-[#11161c] p-2"
                        >
                          <p className="text-[11px] font-semibold text-[#aeb7c5]">
                            Source sense {senseIndex + 1}
                          </p>
                          <p className="mt-1">Source meaning: {sense.glosses.join("; ") || "not supplied"}</p>
                          <p className="mt-1 text-xs text-[#aeb7c5]">
                            Categories: {(sense.categories ?? []).length > 0
                              ? (sense.categories ?? []).map((category, categoryIndex) => (
                                  <span key={`${category.name}:${categoryIndex}`}>
                                    {categoryIndex > 0 ? "; " : ""}
                                    {category.name}{category.orig ? ` · ${category.orig}` : ""}{category.source ? ` · source ${category.source}` : ""}
                                  </span>
                                ))
                              : "none recorded"}
                          </p>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="mt-2">No source senses were emitted.</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2">
              {sourceUnavailable
                ? "The exact source is unavailable. No lexical meaning is inferred."
                : exactSourceStatus === "SOURCE_NOT_FOUND"
                  ? "This exact source query returned no record; this does not establish absence from Albanian."
                  : "No exact source record details were emitted; no lexical meaning is inferred."}
            </p>
          )}
        </section>

        <section
          aria-label="Exploratory functional interpretation"
          data-testid="primary-albanian-functional-reading"
          className="min-w-0 rounded-lg border border-[#5e4b22] bg-[#19140d] p-3 text-sm leading-5 text-[#f0ddb0]"
        >
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d8bb7a]">
            Exploratory functional interpretation
          </h3>
          {nativeCognitiveReading ? (
            <div className="mt-2 min-w-0 space-y-2" data-testid="primary-albanian-native-cognitive-state-to-content">
              <p className="font-semibold">Cognitive state to content · exploratory</p>
              {nativeCognitiveReading.alternatives.map((alternative) => (
                <div
                  key={JSON.stringify([alternative.base.sourceRecordId, alternative.base.senseId,
                    alternative.target.sourceRecordId, alternative.target.senseId, alternative.frame.senseId])}
                  className="min-w-0 space-y-1 [overflow-wrap:anywhere]"
                >
                  <p data-testid="primary-albanian-native-cognitive-explanation">{alternative.explanation}</p>
                  <p><span className="font-semibold">State of knowing (inferred):</span> {alternative.stateOfKnowing.text}</p>
                  <p><span className="font-semibold">Known content (inferred):</span> {alternative.knownContent.text}</p>
                  <p><span className="font-semibold">Acquisition · Unknown/Null:</span> {alternative.acquisition.reason}</p>
                  <p><span className="font-semibold">Unknown-to-known transition · Unknown/Null:</span> {alternative.unknownToKnownTransition.reason}</p>
                  <details className="mt-2 text-xs [overflow-wrap:anywhere]">
                    <summary className="cursor-pointer">Sources and unresolved parts</summary>
                    <p className="mt-1">Kaikki reports: {alternative.sourceRelation.sourceText}</p>
                    <p>Source record {alternative.sourceRelation.targetSourceRecordId} · {alternative.sourceRelation.targetEntryLocator}</p>
                    <p>Base record {alternative.sourceRelation.baseSourceRecordId} · {alternative.sourceRelation.baseEntryLocator}</p>
                    <p>Linked form {alternative.sourceRelation.sourceForm} · {alternative.sourceRelation.reference}</p>
                    <p>Kaikki source SHA-256 {alternative.sourceRelation.albanianSourceSha256}</p>
                    <p>Reviewed candidate: {alternative.sourceRelation.reviewedCandidateDisplayForm} · {alternative.sourceRelation.reviewedCandidateSourceId}</p>
                    <p>Base sense {alternative.base.senseId} · {alternative.base.entryLocator}</p>
                    <p>Target sense {alternative.target.senseId} · {alternative.target.entryLocator}</p>
                    <p>
                      Approximate English comparison ·{" "}
                      <a className="underline" href="https://en-word.net/" target="_blank" rel="noreferrer">Open English WordNet 2025</a>
                      {" "}· CC BY 4.0 · Princeton WordNet and Open English WordNet Community
                    </p>
                    <p>OEWN verb.cognition sense {alternative.frame.senseId} · {alternative.frame.synsetId}</p>
                    <p>Approximate definition: {alternative.frame.definition}</p>
                    <p>Archive SHA-256 {nativeCognitiveReading.oewnArtifactSha256}</p>
                    <p>{alternative.unresolved.join(" ")}</p>
                  </details>
                </div>
              ))}
            </div>
          ) : null}
          {nativeReading && (sourceComponentReading || nativeSourceDerivedInput) ? (
            <div className="mt-2 space-y-2" data-testid="primary-albanian-native-agent">
              <p className="font-semibold">Domain to agent role · exploratory</p>
              {nativeReading.alternatives.map(({ base, target, frames, explanation }) => (
                <div key={JSON.stringify([base.sourceRecordId, base.senseId, target.sourceRecordId, target.senseId])}>
                  <p data-testid="primary-albanian-native-agent-explanation">{explanation}</p>
                  <details className="mt-2 text-xs [overflow-wrap:anywhere]">
                    <summary className="cursor-pointer">Sources and alternatives</summary>
                    {sourceComponentReading
                      ? <p>Kaikki reports: {sourceComponentReading.relation.sourceAuthoredExplanation}</p>
                      : <p>
                          Source-reported relation: {nativeSourceDerivedInput?.bases.map(({ base, relation }) =>
                            `${base.form} record ${relation.sourceRelationAssertion.assertionScope === "SOURCE_SENSE"
                              ? `sense ${relation.sourceRelationAssertion.sourceSenseId}`
                              : ""} lists ${relation.form} as a derived form`,
                          ).join(" / ")}. Suffix function remains unresolved.
                        </p>}
                    <p>Base sense {base.senseId} · {base.entryLocator}</p>
                    <p>Target sense {target.senseId} · {target.entryLocator}</p>
                    <p>
                      Approximate English comparison ·{" "}
                      <a className="underline" href="https://en-word.net/" target="_blank" rel="noreferrer">Open English WordNet 2025</a>
                      {" "}·{" "}
                      <a className="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
                      {" "}· Princeton WordNet and Open English WordNet Community
                    </p>
                    <p>Archive SHA-256 {nativeReading.oewnArtifactSha256}</p>
                    <ul>
                      {frames.map(({ senseId, synsetId }) => <li key={senseId}>{senseId} · {synsetId}</li>)}
                    </ul>
                    <p>Source meanings retained</p>
                    <ul>
                      {(sourceComponentReading
                        ? [sourceComponentReading.primary, ...sourceComponentReading.components]
                        : nativeSourceDerivedInput
                          ? [nativeSourceDerivedInput.target, ...nativeSourceDerivedInput.bases.map(({ base }) => base)]
                          : []).flatMap((record) =>
                        (record.sourceSenses ?? []).map((sense) => (
                          <li key={JSON.stringify([record.sourceRecordId, sense.sourceSenseOrdinal])}>
                            {record.form} · {sense.glosses.join(" / ")} · {sense.senseId ?? "Sense ID unavailable"} · {record.entryLocator}
                          </li>
                        )))}
                    </ul>
                    <p>Written Voices {nativeReading.writtenVoices.map(({ voice, position }) => `${voice}@${position}`).join(" → ")}</p>
                    <p>Suffix function, minimal embryo status, and functional Voice roles remain unresolved.</p>
                  </details>
                </div>
              ))}
            </div>
          ) : supportedHypothesis ? (
            <>
              <p className="mt-2 font-semibold">
                Functional role: {humanReadableStatusLabelV0_1(hypothesis.functionalOperation)} · exploratory
              </p>
              <p
                className="mt-2 break-words"
                data-testid="primary-albanian-functional-hypothesis-statement"
              >
                Word-specific explanation: {hypothesis.statement}
              </p>
              <p className="mt-2 break-words">
                {hypothesis.functionalOperation === "AGENT"
                  ? "Source evidence for this exact reading supports this exploratory classification. It does not establish morphology, historical derivation, or embryo meaning."
                  : "This exploratory interpretation is bounded to the exact source evidence and sense above. It does not establish morphology, historical derivation, or embryo meaning."}
              </p>
            </>
          ) : supportedSourceComponentHypothesis ? (
            <p className="mt-2">
              No functional operation is classified for this source reading. A separate source-linked conditional component proposal appears below; its component meaning remains unestablished.
            </p>
          ) : (
            <p className="mt-2">
              No supported functional interpretation is available for this exact source reading.
            </p>
          )}
        </section>

        {supportedSourceComponentHypothesis && sourceComponentReading && sourceComponentHypothesis ? (
          <section
            aria-label="Source-linked conditional component reading"
            data-testid="primary-albanian-source-component-hypothesis"
            className="min-w-0 rounded-lg border border-[#66532e] bg-[#1b180f] p-3 text-sm leading-5 text-[#f0ddb0]"
          >
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d8bb7a]">
              Source-linked conditional component reading
            </h3>
            <p className="mt-2 font-semibold">Exploratory functional proposal</p>
            <p className="mt-1 break-words">
              Source-attributed component forms (source order): {sourceComponentReading.relation.references
                .map((reference) => reference.sourceForm)
                .join(" + ")}
            </p>
            {sourceComponentReading.relation.sourceAuthoredExplanation ? (
              <p className="mt-1 break-words">
                Source-authored account (attributed): {sourceComponentReading.relation.sourceAuthoredExplanation}
              </p>
            ) : null}
            <p className="mt-2 break-words">{sourceComponentHypothesis.statement}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#d5c28f]">
              <li>Grammatical role: unclassified by this component hypothesis.</li>
              <li>Component meaning is not established; more than one reading may be possible, and you decide.</li>
              <li>Functional operation: Null — none is classified by this hypothesis.</li>
            </ul>
            {sourceComponentHypothesis.alternatives.length > 0 ? (
              <div className="mt-2 break-words text-xs">
                Alternatives: {sourceComponentHypothesis.alternatives.join(" ")}
              </div>
            ) : null}
            <details className="mt-2 break-words text-xs">
              <summary className="cursor-pointer">Source record references</summary>
              {sourceComponentHypothesis.evidenceRefs
                .map((reference) => `${reference.sourceRecordId} · ${reference.entryLocator} · senses ${reference.senseIds.join(", ") || "UNKNOWN_OR_NULL"}`)
                .join(" | ")}
            </details>
            <p className="mt-2 break-words text-xs text-[#d5c28f]">
              Source-linked reading boundary: {humanReadableStatusTextV0_1(sourceComponentReading.claimBoundary)}
            </p>
            <p className="mt-1 break-words text-xs text-[#d5c28f]">
              Functional hypothesis boundary: {humanReadableStatusTextV0_1(sourceComponentHypothesis.claimBoundary)}
            </p>
            <details className="mt-1 text-xs">
              <summary className="cursor-pointer">Exact claim classifications</summary>
              Source boundary: {sourceComponentReading.claimBoundary} · functional boundary: {sourceComponentHypothesis.claimBoundary}
            </details>
            <p className="mt-1 text-xs text-[#aeb7c5]">
              Attributed source components do not independently prove morphology, derivation, historical origin, or embryo meaning.
            </p>
          </section>
        ) : null}

        <section
          aria-label="Canonical and structural candidate status"
          data-testid="primary-albanian-structural-status"
          className="min-w-0 rounded-lg border border-[#3b434d] bg-[#171c22] p-3 text-sm leading-5 text-[#d7dce3]"
        >
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#aeb7c5]">
            Canonical / structural candidate status
          </h3>
          {analysisStatus?.kind === "present" ? (
            <>
              <p className="mt-2 text-xs">{humanReadableStatusLabelV0_1(analysisStatus.value.status)}</p>
              <p className="mt-1">{humanReadableStatusTextV0_1(analysisStatus.value.summary)}</p>
              <details className="mt-1 text-xs">
                <summary className="cursor-pointer">Exact status details</summary>
                {analysisStatus.value.status}
              </details>
              <p className="mt-2 text-xs text-[#aeb7c5]">
                This status describes canonical candidates and reviewed evidence; it does not cancel the separate source fact or exploratory reading above.
              </p>
            </>
          ) : (
            <p className="mt-2">Canonical / structural candidate status was not emitted.</p>
          )}
        </section>

        <section
          aria-label="Unknown and Null boundaries"
          data-testid="primary-albanian-unknown-null"
          className="min-w-0 rounded-lg border border-[#493d59] bg-[#17131d] p-3 text-sm leading-5 text-[#d9c9ea]"
        >
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#c5a9df]">
            Unknown / Null
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Morphological decomposition: not established.</li>
            <li>Historical derivation: not established by these source facts.</li>
            <li>
              Source pronunciation: {reading?.sourcePronunciation?.status === "SUPPORTED" && reading.sourcePronunciation.rawIpa
                ? `${reading.sourcePronunciation.rawIpa} · current Kaikki record only, not frozen spoken authority.`
                : "Null / unavailable."}
            </li>
            <li>{nativeReading
              ? "Smallest functional embryo and suffix contribution remain unresolved."
              : "Independent component meaning or function: not established."}</li>
          </ul>
        </section>
      </div>
    </section>
  );
}
