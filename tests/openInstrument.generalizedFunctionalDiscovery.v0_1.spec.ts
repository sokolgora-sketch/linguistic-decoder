import {
  buildGeneralizedFunctionalDiscoveryV0_1,
  compareGeneralizedFunctionalProposalsV0_1,
  proposeGeneralizedFunctionalDiscoveryV0_1,
  planGeneralizedFunctionalDiscoveryV0_1,
  type GeneralizedDiscoveryInputV0_1,
  type GeneralizedSourceSenseV0_1,
} from "@/shared/openInstrument/generalizedFunctionalDiscovery.v0_1";

function sense(form: string, gloss: string, partOfSpeech: string, senseOrdinal = 0): GeneralizedSourceSenseV0_1 {
  const encoded = encodeURIComponent(form);
  return {
    family: "Kaikki", form, gloss, partOfSpeech, senseId: null, senseOrdinal, glossOrdinal: 0,
    recordId: `kaikki-albanian-jsonl:word=${encoded}:ordinal=0`,
    locator: `jsonl://word/${encoded}/match/0`,
  };
}

const input: GeneralizedDiscoveryInputV0_1 = {
  word: "RIPUNOJ", targets: [], comparisons: [], sourceLimitsReached: false,
  components: [
    sense("ri-", "denotes repetition. re-, again", "prefix"),
    sense("punoj", "to work", "verb"),
    sense("puno", "to work", "verb"),
    sense("ri", "new", "adj"),
  ],
};

describe("generalized functional discovery v0.1", () => {
  it("generates the same interaction with a missing, compatible or conflicting target", () => {
    const noTarget = buildGeneralizedFunctionalDiscoveryV0_1(input)!;
    expect(noTarget.alternatives[0]).toMatchObject({
      result: "work again", direction: { from: 0, to: 1 }, targetComparisons: [],
      spans: [{ surface: "RI", start: 0, end: 2 }, { surface: "PUNOJ", start: 2, end: 7 }],
    });
    const withTargets = buildGeneralizedFunctionalDiscoveryV0_1({
      ...input,
      targets: [
        sense("ripunoj", "work again", "verb"),
        sense("ripunoj", "work for the first time", "verb", 1),
        sense("ripunoj", "not to work again", "verb", 2),
      ],
    })!;
    expect(withTargets.alternatives[0].functionalStatement).toBe(noTarget.alternatives[0].functionalStatement);
    expect(withTargets.alternatives[0].targetComparisons.map(({ status }) => status))
      .toEqual(["compatible", "conflicting", "conflicting"]);
    expect(withTargets.writtenVoices).toEqual([{ voice: "I", position: 1 }, { voice: "U", position: 3 }, { voice: "O", position: 5 }]);
    expect(withTargets.interpretationDecisionPolicy.automaticInterpretationSelection).toBe("DISABLED");
    expect(withTargets.userDecisionPosture).toBe("user_decides");
    expect(buildGeneralizedFunctionalDiscoveryV0_1(input)).toEqual(noTarget);
  });

  it("keeps the distinct money sense and distinguishes a smaller lexical match from a functional witness", () => {
    const result = buildGeneralizedFunctionalDiscoveryV0_1({
      ...input, word: "PARAPUNOJ",
      components: [
        sense("para", "before", "prep"),
        sense("para", "money", "noun", 1),
        sense("punoj", "to work", "verb"), sense("puno", "to work", "verb"),
        sense("ara", "field", "noun"),
      ],
    })!;
    const first = result.alternatives.find(({ result }) => result === "work in advance");
    expect(first?.otherComponentSenses[0]).toContainEqual(expect.objectContaining({ gloss: "money" }));
    expect(first?.smallerUnits).toContainEqual(expect.objectContaining({
      span: expect.objectContaining({ surface: "PUNO" }), candidateFunction: "work",
    }));
    expect(first?.smallerUnits).toContainEqual(expect.objectContaining({
      span: expect.objectContaining({ surface: "ARA" }), candidateFunction: null,
    }));
  });

  it("changes the result when a sense changes, and keeps a local contribution when it is removed", () => {
    const removed = buildGeneralizedFunctionalDiscoveryV0_1({
      ...input, components: input.components.filter(({ form }) => form !== "ri-" && form !== "ri"),
    })!;
    expect(removed.alternatives[0]).toMatchObject({
      components: [null, { contribution: "work" }], functionalStatement: null, targetComparisons: [],
    });
    const replaced = buildGeneralizedFunctionalDiscoveryV0_1({
      ...input, components: input.components.map((row) => row.form === "punoj" ? { ...row, gloss: "to rest" } : row),
    })!;
    expect(replaced.alternatives[0].result).toBe("rest again");
    expect(replaced.alternatives[0].smallerUnits.every(({ candidateFunction }) => candidateFunction === null)).toBe(true);
  });

  it.each(["not repeated", "without repetition", "never done again"])(
    "does not turn the negative qualifier %s into repetition",
    (gloss) => {
      const build = (qualifiers: readonly GeneralizedSourceSenseV0_1[]) => buildGeneralizedFunctionalDiscoveryV0_1({
        ...input, components: [sense("punoj", "to work", "verb"), ...qualifiers],
      });
      const negative = sense("ri-", gloss, "prefix", 1);
      expect(build([negative])?.alternatives.filter(({ direction }) => direction) ?? []).toHaveLength(0);
      const alternatives = build([negative, input.components[0]])!.alternatives;
      expect(alternatives).toHaveLength(1);
      expect(alternatives[0].result).toBe("work again");
      expect(alternatives[0].otherComponentSenses[0]).toContainEqual(negative);
    },
  );

  it.each(["right side", "right (opposite of left)", "right-hand direction", "right, toward the left"])(
    "keeps the directional sense %s distinct from correct manner",
    (gloss) => {
      const build = (qualifiers: readonly GeneralizedSourceSenseV0_1[]) => buildGeneralizedFunctionalDiscoveryV0_1({
        ...input, word: "DREJTPUNOJ", components: [sense("punoj", "to work", "verb"), ...qualifiers],
      });
      const spatial = sense("drejt", gloss, "adv", 1);
      expect(build([spatial])?.alternatives.filter(({ direction }) => direction) ?? []).toHaveLength(0);
      const alternatives = build([spatial, sense("drejt", "right", "adv")])!.alternatives;
      expect(alternatives).toHaveLength(1);
      expect(alternatives[0].result).toBe("work according to a standard");
      expect(alternatives[0].otherComponentSenses[0]).toContainEqual(spatial);
    },
  );

  it("marks negated actions and contributions as conflicting while preserving separate positive senses", () => {
    const result = buildGeneralizedFunctionalDiscoveryV0_1({
      ...input, word: "PARANJOFTIM",
      components: [sense("para", "before", "prep"), sense("njoftim", "announcement", "verb")],
      targets: [
        sense("paranjoftim", "not to notify in advance", "verb"),
        sense("paranjoftim", "to notify without giving notice in advance", "verb", 1),
        sense("paranjoftim", "notify, usually in advance", "verb", 2),
        sense("paranjoftim", "notify in advance without using email", "verb", 3),
        sense("paranjoftim", "not only to notify in advance", "verb", 4),
        sense("paranjoftim", "to notify in advance; not to notify in advance", "verb", 5),
      ],
    })!;
    const alternative = result.alternatives[0];
    expect(alternative.result).toBe("notify in advance");
    expect(alternative.targetComparisons.map(({ status }) => status)).toEqual([
      "conflicting", "conflicting", "compatible", "compatible", "compatible", "unresolved",
    ]);
    expect(alternative.targetComparisons.filter(({ semanticBridge }) => semanticBridge)).toHaveLength(3);
  });

  it("does not use a negated OEWN sense as a positive semantic bridge", () => {
    const warn = (gloss: string, ordinal: 1 | 2): GeneralizedSourceSenseV0_1 => {
      const recordId = `0000000${ordinal}-v`;
      const senseId = `warn%2:32:0${ordinal}::`;
      return {
        family: "OEWN", form: "warn", gloss, partOfSpeech: "verb", recordId,
        locator: `oewn:2025:${recordId}#${senseId}`, senseId, senseOrdinal: 0, glossOrdinal: 0,
      };
    };
    const result = buildGeneralizedFunctionalDiscoveryV0_1({
      ...input, word: "PARANJOFTIM",
      components: [sense("para", "before", "prep"), sense("njoftim", "to notify", "verb")],
      targets: [sense("paranjoftim", "to warn", "verb")],
      comparisons: [warn("not to notify in advance", 1), warn("notify, usually in advance", 2)],
    })!;
    expect(result.alternatives[0].targetComparisons.map(({ status }) => status))
      .toEqual(["unresolved", "conflicting", "compatible"]);
    expect(result.alternatives[0].targetComparisons[1].semanticBridge).toBeNull();
  });

  it("binds roles in either direction without treating a shared noun as proof of the role", () => {
    const output = buildGeneralizedFunctionalDiscoveryV0_1({
      ...input, word: "shkrimdorë",
      components: [sense("shkrim", "writing", "noun"), sense("dorë", "hand", "noun")],
      targets: [sense("shkrimdorë", "handwritten writing", "noun"),
        sense("shkrimdorë", "writing about hands", "noun", 1)],
    })!;
    expect(output.alternatives[0]).toMatchObject({ direction: { from: 1, to: 0 }, result: "write by hand" });
    expect(output.alternatives[0].targetComparisons.map(({ status }) => status))
      .toEqual(["compatible", "unresolved"]);
  });

  it("does not treat a different material as corroboration", () => {
    const result = buildGeneralizedFunctionalDiscoveryV0_1({
      ...input, word: "gurudhë", components: [sense("gur", "stone", "noun"), sense("udhë", "road", "noun")],
      targets: [sense("gurudhë", "a road made from wood", "noun")],
    })!;
    expect(result.alternatives[0].targetComparisons[0]).toMatchObject({ status: "conflicting", semanticBridge: null });
  });

  describe("component-first physical interactions with synthetic lexical controls", () => {
    // Invented spellings and locators exercise the mechanism, not Albanian evidence.
    const plural = sense("lum", "indefinite nominative/accusative plural of zal", "noun");
    const base = sense("zal", "stick", "noun");
    const action = sense("tapa", "to hit, strike", "verb");
    const independent = {
      word: "LUMTAPA", components: [plural, action, sense("tap", "to tap", "verb")],
      componentLemmas: [base, sense("zal", "talent", "noun", 1)], sourceLimitsReached: false,
    };
    const propose = () => proposeGeneralizedFunctionalDiscoveryV0_1(independent)!;
    const target = (gloss: string) => sense("lumtapa", gloss, "verb");

    it("constructs mutual and external contact, traces plural provenance and tests a written Voice contrast", () => {
      const proposals = propose();
      expect(proposals.alternatives.map(({ result }) => result)).toEqual([
        "bring the sticks together in a strike, possibly producing a sound as they meet",
        "strike another surface with the sticks, possibly producing a sound at contact",
      ]);
      expect(proposals.alternatives[0]).toMatchObject({
        components: [{ span: { surface: "LUM" }, source: base, inflectionSource: plural }, { source: action }],
        smallerUnits: expect.arrayContaining([expect.objectContaining({
          span: expect.objectContaining({ surface: "TAP" }), candidateFunction: "physical impact",
          voiceContrast: { omittedWrittenVoices: [{ voice: "A", position: 6 }], observation: expect.stringContaining("physical impact") },
        })]),
      });
      expect(proposals.alternatives[0].otherComponentSenses[0]).toContainEqual(independent.componentLemmas[1]);
      expect(proposals.alternatives[0]).not.toHaveProperty("targetComparisons");
      expect(propose()).toEqual(proposals);
    });

    it("compares the same proposals against removed, substituted and mutually opposed targets", () => {
      const proposals = propose();
      const saved = JSON.stringify(proposals);
      for (const [gloss, statuses] of [
        [null, []], ["strike the sticks together", ["compatible", "unresolved"]],
        ["tap the drum with sticks", ["unresolved", "compatible"]],
        ["never strike the sticks together", ["conflicting", "unresolved"]],
        ["to interpret a passage", ["unresolved", "unresolved"]],
      ] as const) {
        const targets = gloss ? [target(gloss)] : [];
        const compared = compareGeneralizedFunctionalProposalsV0_1(proposals, targets, [], false)!;
        const replay = buildGeneralizedFunctionalDiscoveryV0_1({ ...independent, targets, comparisons: [] });
        expect(replay).toEqual(compared);
        expect(compared.alternatives.flatMap(({ targetComparisons }) => targetComparisons.map(({ status }) => status))).toEqual(statuses);
        expect(compared.alternatives.map(({ targetComparisons: comparisons, ...original }) => {
          expect(comparisons).toHaveLength(targets.length);
          return original;
        })).toEqual(proposals.alternatives);
      }
      expect(JSON.stringify(proposals)).toBe(saved);
    });

    it("changes the hypotheses when plurality or physical affordance changes, and keeps missing evidence local", () => {
      const singular = proposeGeneralizedFunctionalDiscoveryV0_1({
        ...independent, components: [sense("lum", "stone", "noun"), action], componentLemmas: [],
      });
      expect(singular?.alternatives.map(({ result }) => result)).toEqual([
        "strike another surface with a stone, possibly producing a sound at contact",
      ]);
      for (const [noun, verb] of [
        ["talent", "to strike"], ["hand of cards", "to strike"], ["stick", "strike a bargain"],
        ["stick", "not to hit, strike"], ["stick", "alternative form of lumtapa, to strike"],
      ]) {
        const rows = [sense("lum", noun!, "noun"), sense("tapa", verb!, "verb")];
        const result = proposeGeneralizedFunctionalDiscoveryV0_1({ ...independent, components: rows, componentLemmas: [] });
        expect(result?.alternatives.filter(({ direction }) => direction) ?? []).toEqual([]);
      }
      const missing = proposeGeneralizedFunctionalDiscoveryV0_1({ ...independent, components: [plural, action], componentLemmas: [] });
      expect(missing?.alternatives[0]).toMatchObject({ components: [null, { source: action }], direction: null });
      expect(proposeGeneralizedFunctionalDiscoveryV0_1({
        ...independent, componentLemmas: [sense("lumtapa", "stick", "noun")],
      })).toBeNull();
    });

    it("uses a directly planned noun base and preserves existing role hypotheses", () => {
      const both = proposeGeneralizedFunctionalDiscoveryV0_1({
        word: "LUMTAPA", components: [sense("lum", "plural of tapa", "noun"), sense("tapa", "hand", "noun", 1),
          sense("tapa", "to hit, work", "verb")], sourceLimitsReached: false,
      });
      expect(both?.alternatives.map(({ feature }) => feature)).toEqual([
        "mutual impact", "impact against another surface", "means",
      ]);
    });

    it("keeps a component reference to another lemma and excludes a direct target reference", () => {
      const otherLemma = sense("rraf", "alternative form of rrah (“to beat”)", "verb");
      const preserved = proposeGeneralizedFunctionalDiscoveryV0_1({
        word: "RRAFSHOJ", components: [otherLemma], sourceLimitsReached: false,
      });
      expect(preserved?.alternatives).toContainEqual(expect.objectContaining({
        direction: null, components: [null, null],
        otherComponentSenses: [expect.arrayContaining([otherLemma]), []],
        result: expect.stringContaining("points to another form"),
      }));

      const targetReference = sense("rraf", "alternative form of rrafshoj (to make flat)", "verb");
      const excluded = proposeGeneralizedFunctionalDiscoveryV0_1({
        word: "RRAFSHOJ", components: [targetReference], sourceLimitsReached: false,
      });
      expect(excluded?.alternatives ?? []).toEqual([]);
    });
  });

  describe("constructing roles from a smaller operand and an affix sense", () => {
    const domain = sense("punë", "work; labour; job", "noun");
    const plural = sense("punët", "definite nominative/accusative plural of punë", "noun");
    const agent = sense("-or", "forms agent nouns", "suffix");
    const relational = sense("-or", "forms relational adjectives and demonyms", "suffix", 1);
    const construct = (components: GeneralizedSourceSenseV0_1[]) =>
      proposeGeneralizedFunctionalDiscoveryV0_1({ word: "PUNËTOR", components, sourceLimitsReached: false });

    it("binds the smaller lexical sense through its exact inflection pointer for each independently described function", () => {
      const components = [domain, plural, agent, relational];
      const proposals = construct(components)!;
      const [participant, affiliation] = proposals.alternatives;
      expect(participant).toMatchObject({
        feature: "agent of a domain", components: [{ source: domain, inflectionSource: plural }, { source: agent }],
        smallerUnits: expect.arrayContaining([expect.objectContaining({ span: expect.objectContaining({ surface: "PUNË" }),
          source: domain, candidateFunction: "work" })]),
        result: "a participant whose activity involves work",
      });
      expect(affiliation).toMatchObject({ feature: "relation to a domain",
        result: "a quality describing how something relates to work" });
      for (const targets of [[], [sense("punëtor", "unrelated stone", "noun")], [sense("punëtor", "worker", "noun")]]) {
        const compared = buildGeneralizedFunctionalDiscoveryV0_1({
          word: "PUNËTOR", components, targets, comparisons: [], sourceLimitsReached: false,
        })!;
        const projection = { ...compared, alternatives: compared.alternatives.map(({ targetComparisons: _compared, ...item }) => item) };
        expect(JSON.stringify(projection)).toBe(JSON.stringify(proposals));
      }
      expect(construct([plural, agent, relational])?.alternatives.some(({ direction }) => direction)).toBeFalsy();
    });

    it("keeps ambiguity, rejects a free homograph or unrelated role mention, and preserves both uncomposed senses", () => {
      const ambiguous = construct([plural, domain, sense("punë", "trouble", "noun", 1), agent]);
      expect(ambiguous?.alternatives.map(({ result }) => result)).toEqual(expect.arrayContaining([
        "a participant whose activity involves work", "a participant whose activity involves trouble",
      ]));
      for (const unrelated of [sense("or", "forms agent nouns", "noun"), sense("-or", "never forms agent nouns", "suffix"),
        sense("-or", "forms place names. Compare agent nouns.", "suffix")]) {
        expect(construct([plural, domain, unrelated])?.alternatives.some(({ direction }) => direction)).toBeFalsy();
      }
      const incompatible = buildGeneralizedFunctionalDiscoveryV0_1({ word: "LUMTAPA", sourceLimitsReached: false,
        components: [sense("lum", "talent", "noun"), sense("tapa", "to strike", "verb")],
        targets: [sense("lumtapa", "to strike", "verb")], comparisons: [] });
      expect(incompatible?.alternatives[0]).toMatchObject({ direction: null, functionalStatement: null, targetComparisons: [],
        components: [{ source: { gloss: "talent" } }, { source: { gloss: "to strike" } }] });
      const innerOnly = construct([domain, relational])!;
      const units = innerOnly.alternatives.flatMap(({ smallerUnits }) => smallerUnits);
      expect(units).toContainEqual(expect.objectContaining({ source: domain, localFunction: "work", candidateFunction: null }));
    });
  });

  it("preserves Albanian digraphs and bounds distinct lookups", () => {
    const plan = planGeneralizedFunctionalDiscoveryV0_1("DREJTSHKRIM")!;
    expect(plan.splits.every((split) => split[0].span.end !== 6)).toBe(true);
    expect(plan.lookups.length).toBe(new Set(plan.lookups).size);
    const longPlan = planGeneralizedFunctionalDiscoveryV0_1("abcdefghijklmnopqrstuvwx")!;
    expect(longPlan.lookups.length).toBeLessThanOrEqual(64);
    expect(longPlan.capped).toBe(true);
  });

  it("rejects false provenance and returns local Null for an opaque control", () => {
    expect(buildGeneralizedFunctionalDiscoveryV0_1({
      ...input,
      components: [{ ...input.components[0], locator: "jsonl://word/other/match/0" }],
    })).toBeNull();
    expect(buildGeneralizedFunctionalDiscoveryV0_1({
      ...input, word: "xyz", components: [],
    })).toBeNull();
    expect(buildGeneralizedFunctionalDiscoveryV0_1({
      ...input, word: "xyzq", components: [],
    })).toBeNull();
  });
});
