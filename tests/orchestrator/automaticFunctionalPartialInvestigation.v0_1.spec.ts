import {
  AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1,
  identifyAutomaticFunctionalPartialEvidenceV0_1,
  validateAutomaticFunctionalPartialInvestigationV0_1 as validate,
  type AutomaticFunctionalPartialEvidenceV0_1,
} from "@/shared/orchestrator/automaticFunctionalPartialInvestigation.v0_1";

type Evidence = AutomaticFunctionalPartialEvidenceV0_1;
type EvidenceRow = Evidence["components"][number];

const span = (surface: string, start: number) => ({ surface, start, end: start + [...surface].length });
const unresolved = (surface: string, start: number) => ({ span: span(surface, start), meaning: null });
const component = (written: ReturnType<typeof span>, hypothesizedFunction: string | null, evidenceRef?: string) =>
  ({ span: written, hypothesizedFunction, ...(evidenceRef === undefined ? {} : { evidenceRef }) });

const da = span("DA", 1);
const bashke = span("BASHKË", 0);
const pun = span("PUN", 6);
const duar = span("DUAR", 0);
const trokas = span("TROKAS", 4);

// Retained targeted evidence manifest for DA and punë, and the retained
// subscription packet for bashkë, duar and trokas. The prose below is fixture hypothesis text.
const divisionEvidence: Evidence = {
  word: "NDARJE", language: "sq", components: [{
    ref: "division", span: da, lexicalForm: "da", binding: "EXACT_WRITTEN_FORM",
    source: {
      family: "reviewed_dictionary_source", snapshotSha256: null,
      recordId: "reviewed.external.gheg-da.damage.candidate.v0_1", senseId: null,
      citationId: "reviewed.external.gheg-da.damage.candidate.citation.v0_1",
      locator: "https://doi.org/10.3765/plsa.v8i1.5501 · Example (4), page 3; footnote 1",
      status: "reviewed_accepted", standaloneMeaning: "split / divide",
    },
  }],
};

const snapshotSha256 = "7a84eca776ebfac752e7251bb0822edc9cd1701d1d58060d4f8ef4b76a208fcc";
function kaikki(
  ref: string, written: ReturnType<typeof span>, lexicalForm: string, line: number, recordSha256: string,
  senseId: string, senseOrdinal: number, standaloneMeaning: string,
  binding: EvidenceRow["binding"] = "EXACT_WRITTEN_FORM",
): EvidenceRow {
  return {
    ref, span: written, lexicalForm, binding,
    source: {
      family: "kaikki-albanian-jsonl-v0.1", snapshotSha256,
      recordId: `kaikki-albanian-jsonl-v0.1:line=${line}:sha256=${recordSha256}`,
      locator: `https://kaikki.org/dictionary/Albanian/kaikki.org-dictionary-Albanian.jsonl · line ${line}`,
      senseId, senseOrdinal, status: "SOURCE_REPORTED", standaloneMeaning,
    },
  };
}

const togetherRecord = "faa0ebf57b1266aba5c8a02a3f588581b8b45b5fedb40d9022997467acff3d05";
const activityEvidence: Evidence = {
  word: "BASHKËPUNIM", language: "sq", components: [
    kaikki("joint", bashke, "bashkë", 3895, togetherRecord, "en-bashkë-sq-adv-DCRzTXv1", 1, "together"),
    kaikki("temporal", bashke, "bashkë", 3895, togetherRecord, "en-bashkë-sq-adv-mTvEtiw2", 2, "simultaneously"),
    kaikki("work", pun, "punë", 4494, "0933b2537abf4416c1427e508f0f41a300f974db79ab9f69ed12fca7095fe866",
      "en-punë-sq-noun-A9IRBUBQ", 1, "work; labour; job", "NEARBY_LEXICAL_PROBE"),
  ],
};
const contactEvidence: Evidence = {
  word: "DUARTROKAS", language: "sq", components: [
    kaikki("hands", duar, "duar", 1202, "d8ce22f18c43c65d07788943aec06ff62efa6f6de06c3df895ae7417948a2a4f",
      "en-duar-sq-noun-b~KR9sdS", 1, "indefinite nominative/accusative plural of dorë"),
    kaikki("strike", trokas, "trokas", 11747, "92c2faebb4a63e10aee6c93ff9923281980ac0571c13fba2300c2e6981cf371d",
      "en-trokas-sq-verb-GfXuXMMN", 2, "to hit, strike, clap, tap"),
  ],
};

const division = {
  components: [component(da, "Divide a connected whole.", "division")],
  interaction: "Division can introduce a boundary in a connected whole.",
  affectedEntities: [{ role: "patient", entity: "connected whole" }],
  changedState: "Distinguishable portions",
};
const coordination = {
  components: [component(bashke, "Link participants by what they do.", "joint"), component(pun, "Supply an activity.", "work")],
  interaction: "Participants may coordinate activities so one contribution works with another.",
  affectedEntities: [{ role: "participants", entity: null }],
  changedState: "Potentially shared activity",
};
const simultaneity = {
  ...coordination,
  components: [component(bashke, "Relate activities by time.", "temporal"), component(pun, "Supply an activity.", "work")],
  interaction: "Activities may overlap in time while remaining independent.",
  changedState: null,
};

function proposal(evidence: Evidence, alternatives: unknown[]) {
  const evidenceSha256 = identifyAutomaticFunctionalPartialEvidenceV0_1(evidence);
  if (!evidenceSha256) throw new Error("Invalid fixture packet");
  return {
    schemaVersion: AUTOMATIC_FUNCTIONAL_PARTIAL_INVESTIGATION_SCHEMA_V0_1,
    word: evidence.word, language: evidence.language, evidenceSha256, alternatives,
  };
}

describe("automatic functional partial investigation proof v0.1", () => {
  it("retains NDARJE division with local Nulls and no functional Voice path", () => {
    const checked = validate(proposal(divisionEvidence, [division]), divisionEvidence);
    expect(checked).toMatchObject({
      status: "RETAINED", rejectedRows: [],
      result: {
        word: "NDARJE", language: "sq", wholeWordStatus: "UNRESOLVED",
        origin: "AI_GENERATED", claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        noSingleWinner: true, userDecisionPosture: "user_decides",
        writtenVoices: [{ voice: "A", position: 2 }, { voice: "E", position: 5 }],
        alternatives: [{
          interaction: division.interaction, affectedEntities: division.affectedEntities,
          changedState: "Distinguishable portions",
          components: [{ span: da, evidence: divisionEvidence.components[0], hypothesizedFunction: "Divide a connected whole." }],
          unresolvedComponents: [unresolved("N", 0), unresolved("RJE", 3)],
        }],
      },
    });
  });

  it("keeps BASHKËPUNIM coordination and simultaneity separate and punë outside the written span", () => {
    const checked = validate(proposal(activityEvidence, [coordination, simultaneity]), activityEvidence);
    expect(checked.result?.writtenVoices).toEqual([
      { voice: "A", position: 1 }, { voice: "Ë", position: 5 }, { voice: "U", position: 7 }, { voice: "I", position: 9 },
    ]);
    expect(checked.result?.alternatives).toHaveLength(2);
    for (const reading of [coordination, simultaneity]) {
      expect(checked.result?.alternatives).toContainEqual(expect.objectContaining({
        interaction: reading.interaction, changedState: reading.changedState,
        unresolvedComponents: [unresolved("IM", 9)],
        components: [
          expect.objectContaining({ span: bashke, evidence: activityEvidence.components.find((row) => row.ref === reading.components[0]!.evidenceRef) }),
          expect.objectContaining({ span: pun, evidence: activityEvidence.components[2] }),
        ],
      }));
    }
    expect(checked.result?.alternatives[0]?.components[1]?.evidence).toMatchObject({
      lexicalForm: "punë", binding: "NEARBY_LEXICAL_PROBE", source: { senseId: "en-punë-sq-noun-A9IRBUBQ" },
    });
  });

  it("keeps temporal-only evidence without adding or binding a coordination reading", () => {
    const evidence = { ...activityEvidence, components: activityEvidence.components.filter(({ ref }) => ref !== "joint") };
    const checked = validate(proposal(evidence, [coordination, simultaneity]), evidence);
    expect(checked.result?.alternatives.map(({ interaction }) => interaction)).toEqual([simultaneity.interaction]);
    expect(checked).toMatchObject({ rejectedRows: [{ index: 0, reason: "INVALID_EVIDENCE_REFERENCE" }] });
  });

  it("retains DUARTROKAS contact and instrument roles with a local unknown", () => {
    const readings = [
      {
        components: [component(duar, "Hands act on one another.", "hands"), component(trokas, "Strike in mutual contact.", "strike")],
        interaction: "One hand may strike the other.",
        affectedEntities: [{ role: "contact participants", entity: "hands" }],
        changedState: null,
      },
      {
        components: [component(duar, "Hands may convey the strike.", "hands"), component(trokas, "Strike using a means.", "strike")],
        interaction: "Hands may deliver a strike to an unresolved target.",
        affectedEntities: [{ role: "instrument", entity: "hands" }, { role: "target", entity: null }],
        changedState: null,
      },
    ];
    const checked = validate(proposal(contactEvidence, readings), contactEvidence);
    expect(checked.result?.alternatives).toHaveLength(2);
    for (const reading of readings) {
      expect(checked.result?.alternatives).toContainEqual(expect.objectContaining({
        interaction: reading.interaction, affectedEntities: reading.affectedEntities, changedState: null,
        components: [
          expect.objectContaining({ span: duar, evidence: contactEvidence.components[0] }),
          expect.objectContaining({ span: trokas, evidence: contactEvidence.components[1] }),
        ],
      }));
    }
    expect(checked.result?.wholeWordStatus).toBe("UNRESOLVED");
  });

  it.each([
    ["forged reference", { ...division, components: [component(da, "Divide.", "forged")] }, "INVALID_EVIDENCE_REFERENCE"],
    ["reference on the wrong component", { ...division, components: [component(span("AR", 2), "Divide.", "division")] }, "INVALID_EVIDENCE_REFERENCE"],
    ["incorrect written span", { ...division, components: [component(span("Da", 1), "Divide.")] }, "INVALID_COMPONENT_SPAN"],
    ["overlapping components", { ...division, components: [division.components[0], component(span("AR", 2), "Connect.")] }, "INVALID_COMPONENT_SPAN"],
    ["invented transform", { ...division, requiredTransforms: ["insert vowel"] }, "INVALID_ALTERNATIVE"],
    ["invented source metadata", { ...division, components: [{ ...division.components[0], source: { status: "reviewed_accepted" } }] }, "INVALID_ALTERNATIVE"],
    ["established individual Voice function", { ...division, voiceFunctions: { A: "division" } }, "INVALID_ALTERNATIVE"],
    ["complete-word authority", { ...division, wholeWordStatus: "VERIFIED" }, "INVALID_ALTERNATIVE"],
    ["no component function", { ...division, components: [component(da, null, "division")] }, "NO_COMPONENT_HYPOTHESIS"],
  ])("rejects %s locally and retains a valid sibling", (_, invalid, reason) => {
    expect(validate(proposal(divisionEvidence, [invalid, division]), divisionEvidence)).toMatchObject({
      status: "RETAINED", rejectedRows: [{ index: 0, reason }],
      result: { alternatives: [{ interaction: division.interaction }] },
    });
  });

  it("rejects representing the nearby punë lookup as part of the written word", () => {
    const invalid = { ...coordination, components: [coordination.components[0], component(span("PUNË", 6), "Work.", "work")] };
    expect(validate(proposal(activityEvidence, [invalid]), activityEvidence)).toEqual({
      status: "NO_VALID_ALTERNATIVES", result: null, rejectedRows: [{ index: 0, reason: "INVALID_COMPONENT_SPAN" }],
    });
  });

  it("rejects cross-word, wrong-language and stale evidence bindings", () => {
    const submitted = proposal(activityEvidence, [coordination]);
    const [first, ...rest] = activityEvidence.components;
    const stale = {
      ...activityEvidence,
      components: [{ ...first!, source: { ...first!.source, snapshotSha256: "0".repeat(64) } }, ...rest],
    };
    for (const rejected of [
      validate(submitted, divisionEvidence),
      validate({ ...submitted, word: "bashkëpunim" }, activityEvidence),
      validate({ ...submitted, language: "en" }, activityEvidence),
      validate(submitted, stale),
      validate(submitted, { ...activityEvidence, components: [first!, { ...first!, source: { ...first!.source, senseId: "changed" } }, ...rest] }),
    ]) {
      expect(rejected.result).toBeNull();
      expect(["INVALID_EVIDENCE", "EVIDENCE_MISMATCH"]).toContain(rejected.status);
    }
  });

  it("replays to identical bytes and orders distinct rows independently of evidence and row order", () => {
    const submitted = proposal(activityEvidence, [coordination, simultaneity]);
    const baseline = validate(submitted, activityEvidence);
    expect(baseline.result?.alternatives).toHaveLength(2);
    expect(JSON.stringify(validate(submitted, activityEvidence))).toBe(JSON.stringify(baseline));
    const reversed = { ...activityEvidence, components: [...activityEvidence.components].reverse() };
    const reordered = { ...coordination, components: [...coordination.components].reverse() };
    expect(validate(proposal(reversed, [simultaneity, reordered, coordination]), reversed)).toEqual(baseline);
  });

  it("retains an uncited hypothesis with an unresolved component and exact canonical Y and Ë", () => {
    const evidence: Evidence = { word: "YLLË", language: "sq", components: [] };
    const checked = validate(proposal(evidence, [{
      components: [component(span("YLL", 0), "May supply a point of light."), component(span("Ë", 3), null)],
      interaction: "A point of light may serve as a reference while the rest of the reading remains open.",
      affectedEntities: [{ role: "observer", entity: null }],
      changedState: null,
    }]), evidence);
    expect(checked.result).toMatchObject({
      word: "YLLË", wholeWordStatus: "UNRESOLVED",
      writtenVoices: [{ voice: "Y", position: 0 }, { voice: "Ë", position: 3 }],
      alternatives: [{
        components: [{ evidence: null }, { hypothesizedFunction: null, evidence: null }],
        unresolvedComponents: [unresolved("Ë", 3)],
      }],
    });
  });
});
