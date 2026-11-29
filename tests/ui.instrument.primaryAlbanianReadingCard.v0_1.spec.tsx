/** @jest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { runAnalysisDeterministic } from "@/lib/runAnalysisDeterministic";
import { enginePayloadToAnalysisResult } from "@/shared/analysisAdapter";
import {
  buildMotivationEngineDiscoveryServerOnlyV0_1,
} from "@/shared/openInstrument/motivationEngineDiscoveryServerOnly.v0_1";
import {
  createAlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1,
} from "@/shared/openInstrument/albanianKaikkiServerOnlyExactLexicalSource.v0_1";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import { PrimaryAlbanianReadingCardV0_1 } from "@/ui/instrument/sections/PrimaryAlbanianReadingCard.v0_1";
import { toMotivationEngineDiscoveryV0_2 } from "@/shared/openInstrument/motivationEngineDiscovery.v0_2";
import type { MotivationDiscoveryV0_1VM, MotivationDiscoveryV0_2VM, PresentOrMissing } from "@/ui/telemetry/types";
import { buildHeartInstrumentV1 } from "@/v1/heartInstrument.v1";
import {
  buildRecursiveFunctionalEmbryoDiscoveryV0_1,
  investigateRecursiveVoicesV0_1,
  planRecursiveFunctionalEmbryoDiscoveryV0_1,
  type RecursiveFunctionalSourceSenseV0_1,
} from "@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";

afterEach(cleanup);

const TARGET = "zjarrfikës";
const TARGET_RECORD_ID = "synthetic-kaikki:word=zjarrfik%C3%ABs:ordinal=0";
const TARGET_ENTRY_LOCATOR = "synthetic://word/zjarrfik%C3%ABs/0";
const TARGET_SENSE_ID = "synthetic-zjarrfikës-sense";
const PINNED_SOURCE_PATH = process.env.OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH;

type FixtureOptions = Readonly<{
  inputWord?: string;
  sourceStatus?: string;
  includeComponentReading?: boolean;
  componentStatus?: "SUPPORTED" | "NULL";
  componentHypothesisStatus?: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" | "UNKNOWN_OR_NULL";
  primaryForm?: string;
  primarySourceRecordId?: string;
  relationSourceRecordId?: string;
  relationKind?: string;
  classifiedOperation?: string | null;
  functionalStatement?: string | null;
  bridgeStatus?: "SUPPORTED" | "NULL";
  bridgeSourceRecordId?: string;
  bridgeEntryLocator?: string;
  bridgeForm?: string;
  includeBridgeSourceFacts?: boolean;
  readingStatus?: "SUPPORTED" | "NULL";
  exactSourceRecordId?: string;
  exactSourceEntryLocator?: string;
  exactSourceForm?: string;
  targetGloss?: string;
}>;

function sourceRecord(sourceForm: string, sourceRecordId: string, entryLocator: string, senseId: string) {
  const sourceGloss = sourceForm === "zjarr"
    ? "fire"
    : sourceForm === "fik"
      ? "extinguish; fig"
      : sourceForm === "peshk"
        ? "fish"
        : sourceForm === "dritë"
          ? "light"
          : "suffix";
  return {
    sourceRecordId,
    entryLocator,
    physicalRecordOrdinal: 0,
    form: sourceForm,
    partOfSpeech: "noun",
    meaningGlosses: [sourceGloss],
    sourceSenses: [{ sourceSenseOrdinal: 0, senseId, glosses: [sourceGloss], categories: [] }],
    etymologyText: null,
    etymologyLinks: [],
    etymologyTemplates: [],
    pronunciationVariants: [],
  };
}

function makeDiscovery(options: FixtureOptions = {}): PresentOrMissing<MotivationDiscoveryV0_2VM> {
  const inputWord = options.inputWord ?? TARGET;
  const defaultTargetRecordId = inputWord === TARGET
    ? TARGET_RECORD_ID
    : "synthetic-kaikki:word=" + encodeURIComponent(inputWord) + ":ordinal=0";
  const targetRecordId = options.primarySourceRecordId ?? defaultTargetRecordId;
  const targetEntryLocator = inputWord === TARGET
    ? TARGET_ENTRY_LOCATOR
    : "synthetic://word/" + encodeURIComponent(inputWord) + "/0";
  const targetSenseId = inputWord === TARGET ? TARGET_SENSE_ID : "synthetic-" + inputWord + "-sense";
  const targetGloss = options.targetGloss ?? (
    inputWord === "peshk" ? "fish" : inputWord === "dritë" ? "light" : "firefighter"
  );
  const exactSourceRecordId = options.exactSourceRecordId ?? defaultTargetRecordId;
  const exactSourceEntryLocator = options.exactSourceEntryLocator ?? targetEntryLocator;
  const exactSourceForm = options.exactSourceForm ?? inputWord;
  const bridgeSourceRecordId = options.bridgeSourceRecordId ?? targetRecordId;
  const bridgeEntryLocator = options.bridgeEntryLocator ?? targetEntryLocator;
  const bridgeForm = options.bridgeForm ?? inputWord;
  const componentRecords = [
    sourceRecord("zjarr", "synthetic-kaikki:word=zjarr:ordinal=0", "synthetic://word/zjarr/0", "synthetic-zjarr-sense"),
    sourceRecord("fik", "synthetic-kaikki:word=fik:ordinal=0", "synthetic://word/fik/0", "synthetic-fik-noun-sense"),
    sourceRecord("fik", "synthetic-kaikki:word=fik:ordinal=1", "synthetic://word/fik/1", "synthetic-fik-verb-sense"),
    sourceRecord("-ës", "synthetic-kaikki:word=-%C3%ABs:ordinal=0", "synthetic://word/-%C3%ABs/0", "synthetic-agent-suffix-sense"),
  ];
  const references = [
    { sourceForm: "zjarr", reference: "zjarr#Albanian" },
    { sourceForm: "fik", reference: "fik#Albanian" },
    { sourceForm: "-ës", reference: "-ës#Albanian" },
  ];
  const hypothesisStatus = options.componentHypothesisStatus ?? "EXPLORATORY_FUNCTIONAL_HYPOTHESIS";
  const componentStatus = options.componentStatus ?? "SUPPORTED";
  const componentReading = options.includeComponentReading === false ? null : {
    status: componentStatus,
    reasonCodes: componentStatus === "SUPPORTED" ? [] : ["SYNTHETIC_NULL_CONTROL"],
    relation: {
      relation: options.relationKind ?? "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND",
      primarySourceRecordId: options.relationSourceRecordId ?? targetRecordId,
      primaryEntryLocator: targetEntryLocator,
      sourceAuthoredExplanation: "From zjarr + fik + -ës.",
      references,
    },
    primary: sourceRecord(options.primaryForm ?? inputWord, targetRecordId, targetEntryLocator, targetSenseId),
    components: componentRecords,
    componentResolutions: [
      { sourceForm: "zjarr", reference: "zjarr#Albanian", status: "RESOLVED", sourceRecordIds: [componentRecords[0]!.sourceRecordId], reasonCodes: [] },
      { sourceForm: "fik", reference: "fik#Albanian", status: "AMBIGUOUS", sourceRecordIds: [componentRecords[1]!.sourceRecordId, componentRecords[2]!.sourceRecordId], reasonCodes: ["SOURCE_COMPONENT_RECORD_AMBIGUOUS"] },
      { sourceForm: "-ës", reference: "-ës#Albanian", status: "RESOLVED", sourceRecordIds: [componentRecords[3]!.sourceRecordId], reasonCodes: [] },
    ],
    exploratoryRelationship: {
      status: "EXPLORATORY_SOURCE_COMPONENT_RELATION",
      statement: "Source-attributed component relationship retained as an exploratory reading.",
      alternatives: ["Source senses remain alternatives."],
      claimBoundary: "No exact component-to-target sense crosswalk is established.",
    },
    functionalHypothesis: {
      status: hypothesisStatus,
      functionalOperation: null,
      statement: hypothesisStatus === "EXPLORATORY_FUNCTIONAL_HYPOTHESIS"
        ? "If the source-reported component readings apply to this attributed formation, they are consistent with the recorded firefighter meaning."
        : null,
      basis: hypothesisStatus === "EXPLORATORY_FUNCTIONAL_HYPOTHESIS" ? ["SYNTHETIC_SOURCE_LINKED_COMPONENT_FIXTURE"] : [],
      alternatives: ["The component source senses are alternatives; no canonical crosswalk is selected."],
      evidenceRefs: [
        { sourceRecordId: targetRecordId, entryLocator: targetEntryLocator, senseIds: [targetSenseId] },
        ...componentRecords.map((record) => ({ sourceRecordId: record.sourceRecordId, entryLocator: record.entryLocator, senseIds: record.sourceSenses.map((sense) => sense.senseId ?? "") })),
      ],
      reasonCodes: [],
      claimBoundary: "Conditional functional motivation only; no grammatical-role proof, canonical sense selection, operation, derivation, or embryo meaning.",
      noSingleWinner: true,
      userDecisionPosture: "user_decides",
    },
    claimBoundary: "Source-attributed components do not establish independent morphology or a target-sense crosswalk.",
  };
  const classifiedOperation = options.classifiedOperation;
  const discovery = {
    schemaVersion: "open-instrument.motivation-engine-discovery.v0_1",
    status: "NO_MATCHES",
    inputWord,
    inputLanguage: "sq",
    inputProfile: "albanian",
    sourceFact: {
      layer: "SOURCE_FACT",
      language: "Albanian",
      profile: "albanian",
      representation: "albanian_profile",
      sourceStatus: options.sourceStatus ?? "MATCHES_FOUND",
      authorityBoundary: "Synthetic UI fixture only.",
    },
    exactLexicalSourceStatus: { status: options.sourceStatus ?? "MATCHES_FOUND" },
    exactLexicalSourceFacts: options.sourceStatus === "UNAVAILABLE" || options.sourceStatus === "SOURCE_NOT_FOUND"
      ? []
      : [{
          sourceRecordId: exactSourceRecordId,
          entryLocator: exactSourceEntryLocator,
          form: exactSourceForm,
          languageCode: "sq",
          partOfSpeech: "noun",
          senses: [{ senseId: targetSenseId, glosses: [targetGloss], categories: [] }],
        }],
    albanianLexicalReading: {
      status: options.readingStatus ?? "SUPPORTED",
      primarySourceFact: {
        sourceRecordId: targetRecordId,
        entryLocator: targetEntryLocator,
        form: inputWord,
        partOfSpeech: "noun",
        meaningGlosses: [targetGloss],
        etymologyText: inputWord === TARGET ? "From zjarr + fik + -ës." : null,
      },
      sourcePronunciation: null,
      relatedForms: [],
      relatedCandidateEvaluations: [],
      functionalFamilyReading: null,
      sourceLinkedComponentReading: componentReading,
      functionalMeaningBridge: classifiedOperation
        ? {
            status: options.bridgeStatus ?? "SUPPORTED",
            truthLayers: ["SOURCE_FACT", "EXPLORATORY_FUNCTIONAL_HYPOTHESIS"],
            relatedForm: null,
            sourceFacts: options.includeBridgeSourceFacts === false
              ? null
              : {
                  primary: sourceRecord(
                    bridgeForm,
                    bridgeSourceRecordId,
                    bridgeEntryLocator,
                    targetSenseId,
                  ),
                  related: null,
                  structuredReference: { referencedForm: null, reference: null },
                },
            derivedStructure: null,
            functionalHypothesis: {
              status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
              functionalOperation: classifiedOperation,
              statement: options.functionalStatement === undefined
                ? "A separate classified functional bridge remains available."
                : options.functionalStatement,
              alternatives: [],
              basis: ["SYNTHETIC_BOUND_FUNCTIONAL_BRIDGE_FIXTURE"],
              claimBoundary: "Synthetic UI fixture; no additional authority is implied.",
            },
            reasonCodes: [],
            claimBoundary: "Synthetic UI fixture; no additional authority is implied.",
          }
        : {
            status: "NULL",
            truthLayers: ["UNKNOWN_OR_NULL"],
            relatedForm: null,
            sourceFacts: null,
            derivedStructure: null,
            functionalHypothesis: {
              status: "UNKNOWN_OR_NULL",
              functionalOperation: null,
              statement: null,
              alternatives: [],
              basis: [],
              claimBoundary: "Null.",
            },
            reasonCodes: ["SYNTHETIC_NULL_CONTROL"],
            claimBoundary: "Null.",
          },
      composition: { status: "NULL" },
      interpretation: { status: "UNKNOWN_OR_NULL", statement: null, alternatives: [], basis: [], claimBoundary: "Null." },
    },
    derivedStructure: {
      layer: "DERIVED_STRUCTURE",
      voicePath: ["A", "I", "Ë"],
      voicePathSource: "albanian_profile",
      math7: { basis: null, totalMod7: null, principlesPath: [] },
      gamma: { status: "NULL", orderedUnits: [], reason: "Synthetic UI fixture." },
      zeroConsonantalStructuralComposition: { status: "NULL", variants: [], reason: "Synthetic UI fixture." },
      structuralHypotheses: [],
    },
    candidates: [],
    interpretation: { layer: "ZË-RO_INTERPRETATION_OR_HYPOTHESIS", status: "UNKNOWN_OR_NULL", note: "Synthetic UI fixture." },
    unknownOrNull: { layer: "UNKNOWN_OR_NULL", reason: "Synthetic UI fixture." },
    userDecisionPosture: "user_decides",
    noSingleWinner: true,
  } as unknown as MotivationDiscoveryV0_1VM;

  const neutral = toMotivationEngineDiscoveryV0_2(discovery as unknown as Record<string, unknown>);
  if (!neutral) throw new Error("Synthetic discovery fixture failed neutral migration.");
  return { kind: "present", value: neutral as MotivationDiscoveryV0_2VM };
}

describe("primary Albanian conditional component reading", () => {
  it("keeps raw source and sense IDs in the collapsed source-record details", () => {
    render(<PrimaryAlbanianReadingCardV0_1 discovery={makeDiscovery()} analysisStatus={undefined} />);

    const sourceFact = screen.getByTestId("primary-albanian-source-fact");
    const visibleSourceFact = sourceFact.cloneNode(true) as HTMLElement;
    visibleSourceFact.querySelectorAll("details:not([open])").forEach((details) => details.remove());
    expect(visibleSourceFact.textContent).not.toContain(TARGET_RECORD_ID);
    expect(visibleSourceFact.textContent).not.toContain(TARGET_SENSE_ID);

    const details = screen.getAllByTestId("primary-albanian-source-record-details")[0]!;
    expect(details).not.toHaveAttribute("open");
    fireEvent.click(details.querySelector("summary")!);
    expect(details).toHaveAttribute("open");
    expect(details).toHaveTextContent(TARGET_RECORD_ID);
    expect(details).toHaveTextContent(TARGET_ENTRY_LOCATOR);
    expect(details).toHaveTextContent(TARGET_SENSE_ID);
  });

  it("shows the ordered source-linked exploratory hypothesis without promoting operation or sense identity", () => {
    render(<PrimaryAlbanianReadingCardV0_1 discovery={makeDiscovery()} analysisStatus={undefined} />);

    const primary = screen.getByTestId("primary-albanian-reading");
    const componentHypothesis = screen.getByTestId("primary-albanian-source-component-hypothesis");
    expect(componentHypothesis).toHaveTextContent("Exploratory functional proposal");
    expect(componentHypothesis).not.toHaveTextContent("EXPLORATORY_FUNCTIONAL_HYPOTHESIS");
    expect(componentHypothesis).toHaveTextContent("Source-attributed component forms (source order): zjarr + fik + -ës");
    expect(componentHypothesis).toHaveTextContent("If the source-reported component readings apply to this attributed formation");
    const visibleComponentHypothesis = componentHypothesis.cloneNode(true) as HTMLElement;
    visibleComponentHypothesis.querySelectorAll("details:not([open])").forEach((details) => details.remove());
    expect(visibleComponentHypothesis.textContent).not.toContain("synthetic-kaikki:word=zjarrfik%C3%ABs:ordinal=0");
    expect(visibleComponentHypothesis.textContent).not.toContain("synthetic-zjarrfikës-sense");
    fireEvent.click(screen.getByText("Source record references"));
    expect(componentHypothesis).toHaveTextContent("synthetic-kaikki:word=zjarrfik%C3%ABs:ordinal=0");
    expect(componentHypothesis).toHaveTextContent("synthetic-zjarrfikës-sense");
    expect(componentHypothesis).toHaveTextContent("Functional operation: Null — none is classified by this hypothesis.");
    expect(componentHypothesis).toHaveTextContent("canonical sense selection");
    expect(componentHypothesis).not.toHaveTextContent("UNKNOWN_OR_NULL");
    expect(primary).not.toHaveTextContent(/\b(?:winner|winning|ranking|ranked)\b/i);
    expect(componentHypothesis).toHaveTextContent("Grammatical role: unclassified");
    expect(componentHypothesis).toHaveTextContent("do not establish independent morphology");
    const functionalReading = screen.getByTestId("primary-albanian-functional-reading");
    expect(functionalReading).toHaveTextContent("No functional operation is classified for this source reading.");
    expect(functionalReading).toHaveTextContent("A separate source-linked conditional component proposal appears below");
    expect(functionalReading).toHaveTextContent("component meaning remains unestablished.");
    expect(functionalReading).not.toHaveTextContent("no supported functional interpretation is emitted");
    expect(primary).toHaveTextContent("Independent component meaning or function: not established.");
    expect(primary).not.toHaveTextContent("Functional role: AGENT");
  });

  it("keeps a separately supported classified bridge visible alongside the conditional component reading", () => {
    render(<PrimaryAlbanianReadingCardV0_1 discovery={makeDiscovery({ classifiedOperation: "AGENT" })} analysisStatus={undefined} />);

    expect(screen.getByTestId("primary-albanian-reading")).toHaveTextContent("Functional role: Agent · exploratory");
    expect(screen.getByTestId("primary-albanian-functional-hypothesis-statement")).toHaveTextContent(
      "A separate classified functional bridge remains available.",
    );
    expect(screen.getByTestId("primary-albanian-source-component-hypothesis")).toHaveTextContent("Exploratory functional proposal");
    expect(screen.getByTestId("primary-albanian-unknown-null")).toHaveTextContent("Independent component meaning or function: not established.");
  });

  it.each([
    [
      "peshk",
      "AGENT",
      "Source-bounded functional operation AGENT (exploratory): the source lists peshkatar as a derived form of peshk; its glosses identify peshk as “fish” and peshkatar as “fisherman”.",
      "fish",
    ],
    [
      "dritë",
      "ENABLE_PASSAGE",
      "Directional functional interpretation (exploratory): the source relates dritë (“light”) to dritare (“window”) and describes letting light through.",
      "light",
    ],
  ] as const)("shows the existing source-bound %s %s statement in the primary reading", (inputWord, operation, statement, targetGloss) => {
    render(<PrimaryAlbanianReadingCardV0_1 discovery={makeDiscovery({
      inputWord,
      targetGloss,
      includeComponentReading: false,
      classifiedOperation: operation,
      functionalStatement: statement,
    })} analysisStatus={undefined} />);

    const primary = screen.getByTestId("primary-albanian-reading");
    expect(primary).toHaveTextContent(inputWord);
    expect(screen.getByTestId("primary-albanian-source-fact")).toHaveTextContent(targetGloss);
    const readableOperation = operation === "AGENT" ? "Agent" : "Enable passage";
    expect(primary).toHaveTextContent("Functional role: " + readableOperation + " · exploratory");
    expect(screen.getByTestId("primary-albanian-functional-hypothesis-statement"))
      .toHaveTextContent("Word-specific explanation: " + statement);
    expect(screen.getByTestId("primary-albanian-functional-reading")).toHaveTextContent(
      "It does not establish morphology, historical derivation, or embryo meaning.",
    );
    expect(screen.getByTestId("primary-albanian-unknown-null")).toHaveTextContent(
      "Independent component meaning or function: not established.",
    );
    expect(primary).not.toHaveTextContent("Evidence references:");
  });

  it.each([
    ["no source-linked relation", { includeComponentReading: false }],
    ["unavailable exact source", { sourceStatus: "UNAVAILABLE" }],
    ["source record not found", { sourceStatus: "SOURCE_NOT_FOUND" }],
    ["Null component hypothesis", { componentHypothesisStatus: "UNKNOWN_OR_NULL" }],
    ["Null component relation", { componentStatus: "NULL" }],
    ["unsupported component relation", { relationKind: "SOURCE_COMPOUND_ARITY_UNSUPPORTED" }],
  ] as const)("keeps %s at Unknown/Null", (_label, options) => {
    render(<PrimaryAlbanianReadingCardV0_1 discovery={makeDiscovery(options)} analysisStatus={undefined} />);
    expect(screen.queryByTestId("primary-albanian-source-component-hypothesis")).not.toBeInTheDocument();
    expect(screen.getByTestId("primary-albanian-functional-reading")).toHaveTextContent(
      "No supported functional interpretation is available for this exact source reading.",
    );
  });

  it.each([
    ["a source-record mismatch", { primarySourceRecordId: "synthetic-kaikki:word=other:ordinal=0" }],
    ["a query/form mismatch", { primaryForm: "another-word" }],
    ["a relation-to-primary mismatch", { relationSourceRecordId: "unbound-source-record" }],
  ] as const)("withholds the component hypothesis for %s", (_label, options) => {
    render(<PrimaryAlbanianReadingCardV0_1 discovery={makeDiscovery(options)} analysisStatus={undefined} />);
    expect(screen.queryByTestId("primary-albanian-source-component-hypothesis")).not.toBeInTheDocument();
  });

  it("preserves other classified functional readings when no component hypothesis is available", () => {
    render(<PrimaryAlbanianReadingCardV0_1 discovery={makeDiscovery({
      includeComponentReading: false,
      classifiedOperation: "ENABLE_PASSAGE",
    })} analysisStatus={undefined} />);

    expect(screen.getByTestId("primary-albanian-reading")).toHaveTextContent("Functional role: Enable passage · exploratory");
    expect(screen.getByTestId("primary-albanian-functional-hypothesis-statement")).toHaveTextContent(
      "A separate classified functional bridge remains available.",
    );
    expect(screen.queryByTestId("primary-albanian-source-component-hypothesis")).not.toBeInTheDocument();
  });

  it.each([
    ["bridge source record mismatch", { bridgeSourceRecordId: "synthetic-kaikki:word=other:ordinal=0" }],
    ["bridge entry locator mismatch", { bridgeEntryLocator: "synthetic://word/other/0" }],
    ["bridge form mismatch", { bridgeForm: "another-word" }],
    ["source facts do not contain the bridge record", { exactSourceRecordId: "synthetic-kaikki:word=other:ordinal=0" }],
    ["missing bridge source facts", { includeBridgeSourceFacts: false }],
    ["Null lexical reading", { readingStatus: "NULL" }],
    ["unsupported operation", { classifiedOperation: "UNSUPPORTED_OPERATION" }],
    ["empty statement", { functionalStatement: "   " }],
    ["Null bridge", { bridgeStatus: "NULL" }],
    ["unavailable exact source", { sourceStatus: "UNAVAILABLE" }],
  ] as const)("withholds a classified statement for %s", (_label, options) => {
    render(<PrimaryAlbanianReadingCardV0_1 discovery={makeDiscovery({
      includeComponentReading: false,
      classifiedOperation: "AGENT",
      ...options,
    })} analysisStatus={undefined} />);

    expect(screen.queryByTestId("primary-albanian-functional-hypothesis-statement")).not.toBeInTheDocument();
    expect(screen.getByTestId("primary-albanian-functional-reading")).toHaveTextContent(
      "No supported functional interpretation is available for this exact source reading.",
    );
  });

  (PINNED_SOURCE_PATH ? it : it.skip)("renders the existing conditional hypothesis from the pinned zjarrfikës source record", async () => {
    if (!PINNED_SOURCE_PATH) throw new Error("Pinned Albanian Kaikki source path was not supplied.");
    const word = "zjarrfikës";
    const provider = await createAlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1(PINNED_SOURCE_PATH);
    const analysis = await runAnalysisDeterministic(word, { mode: "strict", alphabet: "albanian" });
    const result = await buildMotivationEngineDiscoveryServerOnlyV0_1({
      word,
      inputLanguage: "sq",
      inputProfile: "albanian",
      analysis: enginePayloadToAnalysisResult(analysis),
      heart: buildHeartInstrumentV1(word),
      albanianLexicalSourceProvider: provider,
    });
    const sourceComponentReading = result.discovery.albanianLexicalReading.sourceLinkedComponentReading;
    expect(sourceComponentReading).toMatchObject({
      status: "SUPPORTED",
      relation: {
        relation: "SOURCE_EXPLICIT_THREE_COMPONENT_COMPOUND",
        primarySourceRecordId: "kaikki-albanian-jsonl:word=zjarrfik%C3%ABs:ordinal=0",
        references: [
          { sourceForm: "zjarr", reference: "zjarr#Albanian" },
          { sourceForm: "fik", reference: "fik#Albanian" },
          { sourceForm: "-ës", reference: "-ës#Albanian" },
        ],
      },
      functionalHypothesis: {
        status: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        functionalOperation: null,
      },
    });

    const vm = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: result.discovery });
    expect(vm.motivationDiscoveryV0_2?.kind).toBe("present");
    if (vm.motivationDiscoveryV0_2?.kind !== "present") throw new Error("Pinned-source discovery did not adapt to the UI model.");
    render(<PrimaryAlbanianReadingCardV0_1 discovery={vm.motivationDiscoveryV0_2} analysisStatus={undefined} />);

    const componentHypothesis = screen.getByTestId("primary-albanian-source-component-hypothesis");
    expect(componentHypothesis).toHaveTextContent("Source-attributed component forms (source order): zjarr + fik + -ës");
    expect(componentHypothesis).toHaveTextContent("Exploratory functional proposal");
    expect(componentHypothesis).not.toHaveTextContent("EXPLORATORY_FUNCTIONAL_HYPOTHESIS");
    expect(componentHypothesis).not.toHaveTextContent("Evidence references:");
    const visibleComponentHypothesis = componentHypothesis.cloneNode(true) as HTMLElement;
    visibleComponentHypothesis.querySelectorAll("details:not([open])").forEach((details) => details.remove());
    expect(visibleComponentHypothesis.textContent).not.toContain("en-fik-sq-verb-3UhMn1WK");
    fireEvent.click(screen.getByText("Source record references"));
    fireEvent.click(screen.getByText("Exact claim classifications"));
    expect(componentHypothesis).toHaveTextContent("Evidence references:");
    expect(componentHypothesis).toHaveTextContent("en-fik-sq-verb-3UhMn1WK");
    expect(componentHypothesis).toHaveTextContent("canonical sense selection");
    expect(componentHypothesis).toHaveTextContent("functionalOperation, composition, embryo function, and independent historical claims remain Null.");
    expect(componentHypothesis).toHaveTextContent("Functional operation: Null — none is classified by this hypothesis.");
    expect(screen.getByTestId("primary-albanian-unknown-null")).toHaveTextContent("Independent component meaning or function: not established.");
  });
});


(PINNED_SOURCE_PATH ? it : it.skip)("renders independent exploratory reasoning even for a source template with unsupported arity", async () => {
  if (!PINNED_SOURCE_PATH) throw new Error("Pinned Albanian Kaikki source path was not supplied.");
  const word = "PARALAJMËROJ";
  const provider = await createAlbanianKaikkiServerOnlyExactLexicalSourceProviderV0_1(PINNED_SOURCE_PATH);
  const analysis = await runAnalysisDeterministic(word, { mode: "strict", alphabet: "albanian" });
  const { discovery } = await buildMotivationEngineDiscoveryServerOnlyV0_1({
    word, inputLanguage: "sq", inputProfile: "albanian",
    analysis: enginePayloadToAnalysisResult(analysis), heart: buildHeartInstrumentV1(word),
    albanianLexicalSourceProvider: provider, albanetSourceAdapter: null, lexinSourceAdapter: null,
  });
  expect(discovery.albanianLexicalReading.sourceLinkedComponentReading).toMatchObject({
    status: "NULL", reasonCodes: expect.arrayContaining(["SOURCE_COMPOUND_ARITY_UNSUPPORTED"]),
  });
  const vm = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: discovery });
  const rendered = render(<PrimaryAlbanianReadingCardV0_1 discovery={vm.motivationDiscoveryV0_2} analysisStatus={undefined} />);
  expect(screen.getByTestId("primary-albanian-generalized-discovery")).toHaveTextContent("notify in advance");
  expect(screen.getByText("Other sense of PARA · Kaikki · money", { exact: false })).toBeInTheDocument();

  const malformed = adaptAnalysisToTelemetryVM({ motivationDiscoveryV0_1: {
    ...discovery, albanianLexicalReading: {
      ...discovery.albanianLexicalReading,
      generalizedFunctionalDiscovery: {
        ...discovery.albanianLexicalReading.generalizedFunctionalDiscovery,
        result: { winnerClaim: true },
      },
    },
  } });
  expect(malformed.motivationDiscoveryV0_2?.kind).toBe("present");
  rendered.rerender(<PrimaryAlbanianReadingCardV0_1 discovery={malformed.motivationDiscoveryV0_2} analysisStatus={undefined} />);
  expect(screen.queryByTestId("primary-albanian-generalized-discovery")).not.toBeInTheDocument();
  expect(screen.getByTestId("primary-albanian-source-fact")).toHaveTextContent("to warn");
}, 30_000);

it("renders recursive functional steps, source senses, and unresolved component meanings without selecting a winner", () => {
  const word = "vendosje";
  const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1(word);
  if (!plan) throw new Error("Expected structural candidates for the synthetic UI fixture.");
  const unit = plan.spans.find(({ surface }) => surface === "je");
  if (!unit) throw new Error("Expected the written contribution span.");
  const sense = (form: string, partOfSpeech: string, gloss: string): RecursiveFunctionalSourceSenseV0_1 => {
    const encoded = encodeURIComponent(form);
    return {
      family: "Kaikki", form, partOfSpeech,
      recordId: `kaikki-albanian-jsonl:word=${encoded}:ordinal=0`,
      locator: `jsonl://word/${encoded}/match/0`,
      senseId: `${form}-synthetic-sense`, senseOrdinal: 0, glossOrdinal: 0, gloss,
      synonyms: [], relatedForms: [],
    };
  };
  const recursiveInput = {
    word,
    spans: [...plan.spans],
    sourceSenses: [
      sense("vend", "noun", "a place or location"),
      sense("vendos", "verb", "to put something into a particular place"),
      sense("vendosje", "noun", "the act of putting something in a certain place"),
    ],
    sourceLimitsReached: false,
    familyComparisons: [{ unit, pairs: [{
      base: [sense("hap", "verb", "to open")],
      expanded: [sense("hapje", "noun", "opening"),
        { ...sense("hapje", "verb", "to spread over a wide area"), senseId: "hapje-spread", senseOrdinal: 1 }],
    }] }],
  };
  const recursiveResult = buildRecursiveFunctionalEmbryoDiscoveryV0_1(recursiveInput);
  if (!recursiveResult) throw new Error("Expected a replayable recursive reasoning result.");
  const voiceEvidence = [{ sourceRecordId: recursiveInput.sourceSenses[2]!.recordId, soundIndex: 0, rawIpa: "/vɛndosjɛ/",
    status: "SUPPORTED" as const, voicePath: ["E" as const], reasonCodes: ["NUCLEUS_MAP_SUPPORTED"] }];
  const voiceInvestigations = investigateRecursiveVoicesV0_1(recursiveInput, recursiveResult, voiceEvidence);
  Object.assign(recursiveResult, { voiceInvestigations: voiceInvestigations.investigations,
    voiceInvestigationsTruncated: voiceInvestigations.truncated });
  const original = makeDiscovery({ inputWord: word });
  if (original.kind !== "present") throw new Error("Expected a present synthetic discovery.");
  const discovery: PresentOrMissing<MotivationDiscoveryV0_2VM> = {
    kind: "present",
    value: {
      ...original.value,
      albanianLexicalReading: {
        ...original.value.albanianLexicalReading,
        recursiveFunctionalEmbryoDiscovery: { input: recursiveInput, result: recursiveResult, voiceEvidence },
      },
    },
  };

  render(<PrimaryAlbanianReadingCardV0_1 discovery={discovery} analysisStatus={undefined} />);
  const section = screen.getByTestId("primary-albanian-recursive-functional-discovery");
  expect(section).toHaveTextContent("vend → vendos → vendosje");
  expect(section).toHaveTextContent("Possible contribution · inferred");
  expect(section).toHaveTextContent("Source-reported meaning");
  expect(section).toHaveTextContent("Independent meaning unresolved.");
  expect(section).toHaveTextContent("The user decides among the alternatives.");
  const disclosure = screen.getAllByText("Reasoning trace and source evidence")[0]?.closest("details");
  expect(disclosure).not.toHaveAttribute("open");
  expect(disclosure).toHaveTextContent("jsonl://word/vend/match/0");
  expect(section.querySelector("li > ol > li > p")).toHaveTextContent("a location or destination becomes a role in the action.");
  const contribution = screen.getByTestId("primary-albanian-functional-contributions");
  expect(contribution).toHaveTextContent("je · Possible functional contribution");
  expect(contribution).toHaveTextContent("an event, process, or result of the action");
  expect(contribution).toHaveTextContent("jsonl://word/hapje/match/0");
  const voices = screen.getByTestId("primary-albanian-contextual-voices");
  expect(voices).toHaveTextContent("transformation");
  expect(voices).toHaveTextContent("individual responsibility is unresolved");
  expect(voices).toHaveTextContent("EXPLICIT_DOCTRINE");
  expect(voices).toHaveTextContent("Supporting comparison");
  expect(voices).toHaveTextContent("Competing comparison");
  expect(voices).toHaveTextContent("does not establish individual causality");
  expect(voices).toHaveTextContent("Source pronunciation for expanded form");
  expect(voices).toHaveTextContent("/vɛndosjɛ/");
  expect(voices).toHaveTextContent("NUCLEUS_MAP_SUPPORTED");
});
