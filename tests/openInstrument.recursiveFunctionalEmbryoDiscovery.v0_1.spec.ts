import {
  buildRecursiveFunctionalEmbryoDiscoveryV0_1,
  planRecursiveFunctionalEmbryoDiscoveryV0_1,
  type RecursiveFunctionalEmbryoDiscoveryInputV0_1,
  type RecursiveFunctionalSourceSenseV0_1,
} from "../src/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";

function sourceSense(
  form: string,
  partOfSpeech: string,
  gloss: string,
  senseOrdinal = 0,
  glossOrdinal = 0,
  relatedForms: RecursiveFunctionalSourceSenseV0_1["relatedForms"] = [],
): RecursiveFunctionalSourceSenseV0_1 {
  const encoded = encodeURIComponent(form);
  return {
    family: "Kaikki",
    form,
    partOfSpeech,
    recordId: `kaikki-albanian-jsonl:word=${encoded}:ordinal=0`,
    locator: `jsonl://word/${encoded}/match/0`,
    senseId: `${form}-${senseOrdinal}`,
    senseOrdinal,
    glossOrdinal,
    gloss,
    synonyms: [],
    relatedForms,
  };
}

function input(word: string, sourceSenses: RecursiveFunctionalSourceSenseV0_1[]): RecursiveFunctionalEmbryoDiscoveryInputV0_1 {
  const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1(word);
  if (!plan) throw new Error(`No bounded structural plan for ${word}`);
  return { word, spans: [...plan.spans], sourceSenses, sourceLimitsReached: false };
}

describe("recursive functional embryo discovery v0.1", () => {
  test("joins two transitions only through the same intermediate sense and keeps alternatives", () => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("vetëvrasje", [
      sourceSense("vras", "verb", "to kill"),
      sourceSense("vrasje", "noun", "the act of killing another person"),
      sourceSense("vetë", "noun", "self, oneself"),
      sourceSense("vetëvrasje", "noun", "the act of killing oneself", 0, 0),
      sourceSense("vetëvrasje", "noun", "suicide, a self-directed act that kills its performer", 0, 1),
    ]));

    expect(result?.status).toBe("SUPPORTED");
    expect(result?.noSingleWinner).toBe(true);
    expect(result?.userDecisionPosture).toBe("user_decides");
    expect(result?.automaticInterpretationSelection).toBe("DISABLED");
    const complete = result?.alternatives.filter(({ status }) => status === "COMPLETE_CHAIN") ?? [];
    expect(complete).toHaveLength(2);
    expect(complete[0]?.steps.map(({ from, to }) => [from.surface, to.surface])).toEqual([
      ["vras", "vrasje"],
      ["vrasje", "vetëvrasje"],
    ]);
    expect(complete[0]?.steps[0]?.expandedSense).toEqual(complete[0]?.steps[1]?.baseSense);
    expect(complete.every(({ explanation }) => explanation.includes("exploratory chain"))).toBe(true);
  });

  test("does not join distinct senses of the same intermediate spelling", () => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("vendosje", [
      sourceSense("vend", "noun", "a place or location"),
      sourceSense("vendos", "verb", "to put something into a particular place", 0),
      sourceSense("vendos", "verb", "to write words or text", 1),
      sourceSense("vendosje", "noun", "the act of writing words or text"),
    ]));

    expect(result?.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(false);
    expect(result?.alternatives.some(({ status, steps }) => status === "PARTIAL_CHAIN" &&
      steps[0]?.from.surface === "vendos" && steps[0]?.to.surface === "vendosje" &&
      steps[0]?.baseSense.senseOrdinal === 1)).toBe(true);
  });

  test("keeps a useful complete chain when added written spans have no independent source meaning", () => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("vendosje", [
      sourceSense("vend", "noun", "a place or location"),
      sourceSense("vendos", "verb", "to put something into a particular place"),
      sourceSense("vendosje", "noun", "the act of putting something in a certain place"),
    ]));

    const complete = result?.alternatives.find(({ status }) => status === "COMPLETE_CHAIN");
    expect(complete).toBeDefined();
    expect(complete?.unresolvedComponents.length).toBeGreaterThan(0);
    expect(complete?.steps.map(({ transformation }) => transformation)).toEqual([
      "a location or destination becomes a role in the action",
      "an action is expressed as an event, process, or result",
    ]);
  });

  test("retains exact Albanian spelling and returns local Null without source meanings", () => {
    const empty = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("mendjemadhësi", []));
    const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1("mendjemadhësi");

    expect(empty).toMatchObject({
      inputForm: "mendjemadhësi",
      status: "NULL",
      alternatives: [],
      noSingleWinner: true,
      userDecisionPosture: "user_decides",
    });
    expect(plan?.spans.some(({ surface }) => surface === "mendjemadhë")).toBe(true);
  });

  test.each([
    {
      word: "vetëvrasje",
      chain: ["vras", "vrasje", "vetëvrasje"],
      senses: [sourceSense("vras", "verb", "to kill"),
        sourceSense("vrasje", "noun", "killing, murder"),
        sourceSense("vetëvrasje", "noun", "suicide")],
    },
    {
      word: "përhapje",
      chain: ["hap", "përhap", "përhapje"],
      senses: [sourceSense("hap", "verb", "to open"),
        sourceSense("përhap", "verb", "to spread, distribute"),
        sourceSense("përhapje", "noun", "spread, dissemination")],
    },
    {
      word: "vendosje",
      chain: ["vend", "vendos", "vendosje"],
      senses: [sourceSense("vend", "noun", "place"),
        sourceSense("vendos", "verb", "to place"),
        sourceSense("vendosje", "noun", "placement"),
        sourceSense("vendosje", "noun", "decision", 0, 1)],
    },
    {
      word: "kryebashkiak",
      chain: ["bashki", "bashkiak", "kryebashkiak"],
      senses: [sourceSense("bashki", "noun", "municipality"),
        sourceSense("bashkiak", "adj", "municipal, of or related to municipalities"),
        sourceSense("krye", "noun", "leader"),
        sourceSense("krye", "noun", "head, cranium", 1),
        sourceSense("kryebashkiak", "noun", "mayor, the head of an Albanian municipality")],
    },
  ])("constructs the exposed $word chain from source-sense contrast", ({ word, chain, senses }) => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input(word, senses));
    const complete = result?.alternatives.find(({ status, steps }) => status === "COMPLETE_CHAIN" &&
      JSON.stringify([steps[0]?.from.surface, ...steps.map(({ to }) => to.surface)]) === JSON.stringify(chain));

    expect(complete).toBeDefined();
    expect(complete?.claimStatus).toBe("EXPLORATORY_FUNCTIONAL_HYPOTHESIS");
    expect(result?.noSingleWinner).toBe(true);
    expect(result?.userDecisionPosture).toBe("user_decides");
    expect(result?.automaticInterpretationSelection).toBe("DISABLED");
  });

  test("a record-level pointer does not bind incompatible senses", () => {
    const related = {
      form: "hapje",
      relation: "SOURCE_DERIVED_FORM" as const,
      entryLocator: "jsonl://word/hapje",
      sourceRelationAssertion: {
        assertionScope: "SOURCE_RECORD" as const,
        sourceSenseId: null,
        sourceSenseOrdinal: null,
        sourceSenseIdentityStatus: "NOT_APPLICABLE" as const,
        sourceAssertionOrdinal: 0,
        reasonCodes: [],
      },
    };
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("hapje", [
      sourceSense("hap", "verb", "to rise (of the sun)", 0, 0, [related]),
      sourceSense("hapje", "noun", "an unrelated object"),
    ]));
    const local = result?.alternatives.find(({ steps }) =>
      steps[0]?.from.surface === "hap" && steps[0]?.to.surface === "hapje");

    expect(local?.status).toBe("PARTIAL_CHAIN");
    expect(local?.steps[0]?.senseRelationshipStatus).toBe("UNRESOLVED");
    expect(local?.steps[0]?.sourceRelationEvidence[0]?.assertionScope).toBe("SOURCE_RECORD");
    expect(result?.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(false);
  });

  test("rejects a source-sense pointer whose owner identity does not match", () => {
    const malformed = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("hapje", [
      sourceSense("hap", "verb", "to rise (of the sun)", 0, 0, [{
        form: "hapje",
        relation: "SOURCE_DERIVED_FORM",
        entryLocator: "jsonl://word/hapje",
        sourceRelationAssertion: {
          assertionScope: "SOURCE_SENSE",
          sourceSenseId: "another-sense",
          sourceSenseOrdinal: 0,
          sourceSenseIdentityStatus: "VERIFIED",
          sourceAssertionOrdinal: 0,
          reasonCodes: [],
        },
      }]),
      sourceSense("hapje", "noun", "an unrelated object"),
    ]));
    expect(malformed).toBeNull();
  });

  test("uses a boundary-marked affix entry as comparative evidence only", () => {
    const plan = planRecursiveFunctionalEmbryoDiscoveryV0_1("mendjemadhësi");
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("mendjemadhësi", [
      sourceSense("mendjemadh", "adj", "arrogant, haughty, big-headed"),
      sourceSense("mendjemadhësi", "noun", "arrogance, haughtiness"),
      sourceSense("-ësi", "suffix", "indicates a state of being: -ism, -ness, -hood, -ity"),
    ]));
    const step = result?.alternatives.find(({ steps }) => steps[0]?.from.surface === "mendjemadh")?.steps[0];

    expect(plan?.lookupForms).toContain("-ësi");
    expect(step?.addedComponents[0]).toMatchObject({
      span: { surface: "ësi" },
      sourceMeaningMatch: "RELATED_AFFIX_FORM",
      independentMeaning: null,
    });
    expect(step?.addedComponents[0]?.sourceMeanings[0]?.form).toBe("-ësi");
  });

  test("keeps a noun-as-means idea as a generic unresolved action expansion", () => {
    const result = buildRecursiveFunctionalEmbryoDiscoveryV0_1(input("duartrokas", [
      sourceSense("trokas", "verb", "to hit, strike, clap, tap"),
      sourceSense("duar", "noun", "hands"),
      sourceSense("duartrokas", "verb", "to applaud"),
    ]));
    const candidate = result?.alternatives.find(({ steps }) =>
      steps[0]?.from.surface === "trokas" && steps[0]?.to.surface === "duartrokas");

    expect(candidate?.status).toBe("PARTIAL_CHAIN");
    expect(candidate?.steps[0]?.senseRelationshipStatus).toBe("UNRESOLVED");
    expect(candidate?.steps[0]?.addedComponents[0]).toMatchObject({
      span: { surface: "duar" },
      contributionHypothesis: "the added noun may specify a participant or means in performing the expanded action",
    });
    expect(result?.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(false);
  });

  test("removing the whole-word source sense removes a complete chain but preserves local evidence", () => {
    const full = input("vendosje", [
      sourceSense("vend", "noun", "place"),
      sourceSense("vendos", "verb", "to place"),
      sourceSense("vendosje", "noun", "placement"),
    ]);
    const withoutWholeWord = buildRecursiveFunctionalEmbryoDiscoveryV0_1({
      ...full,
      sourceSenses: full.sourceSenses.filter(({ form }) => form !== "vendosje"),
    });

    expect(buildRecursiveFunctionalEmbryoDiscoveryV0_1(full)?.alternatives.some(({ status }) =>
      status === "COMPLETE_CHAIN")).toBe(true);
    expect(withoutWholeWord?.alternatives.some(({ status }) => status === "COMPLETE_CHAIN")).toBe(false);
    expect(withoutWholeWord?.alternatives.some(({ status }) => status === "PARTIAL_CHAIN")).toBe(true);
  });
});
