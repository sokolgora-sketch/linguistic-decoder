import { existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { POST } from "@/app/api/analyze-v2/route";
import {
  buildGeneralizedFunctionalDiscoveryV0_1,
  planGeneralizedFunctionalDiscoveryV0_1,
  type GeneralizedSourceSenseV0_1,
} from "@/shared/openInstrument/generalizedFunctionalDiscovery.v0_1";
import {
  buildRecursiveFunctionalEmbryoDiscoveryV0_1,
  planRecursiveFunctionalEmbryoDiscoveryV0_1,
} from "@/shared/openInstrument/recursiveFunctionalEmbryoDiscovery.v0_1";
import {
  automaticFunctionalExplorationTimeoutMsV0_1,
  investigateAutomaticFunctionalExplorationV0_1,
} from "@/shared/orchestrator/automaticFunctionalExplorationServerOnly.v0_1";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import { PrimaryAlbanianReadingCardV0_1 } from "@/ui/instrument/sections/PrimaryAlbanianReadingCard.v0_1";

const pinned = existsSync(process.env.OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH ?? "") &&
  existsSync(process.env.OPEN_INSTRUMENT_ALBANET_SOURCE_PATH ?? "");
const describeWithPins = pinned ? describe : describe.skip;

describe("automatic exploratory functional reasoning through Analyze V2", () => {
  const config = {
    OPEN_INSTRUMENT_AUTO_PROPOSER: "1",
    OPEN_INSTRUMENT_AUTO_PROPOSER_MODE: "exploratory_partial",
    OPEN_INSTRUMENT_PARTIAL_COMPONENT_TRANSFER: "1",
    OPEN_INSTRUMENT_AUTO_PROPOSER_TEST_PROVIDER: "openai_compat",
    PROPOSER_PROVIDER: "openai_compat",
    OPENAI_API_KEY: "synthetic-test",
    OPENAI_MODEL: "synthetic-test",
    OPENAI_BASE_URL: "https://synthetic.invalid/v1",
    OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS: undefined,
    OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION: undefined,
    OPEN_INSTRUMENT_LOCAL_FAMILY_EVIDENCE: undefined,
    OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS: undefined,
    OPEN_INSTRUMENT_SEMANTIC_ALIGNMENT: "0",
    OPEN_INSTRUMENT_AUTO_CARRIER: "0",
    OPEN_INSTRUMENT_PUBLIC_BETA_MODE: undefined,
    OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH: process.env.OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH,
    OPEN_INSTRUMENT_ALBANET_SOURCE_PATH: process.env.OPEN_INSTRUMENT_ALBANET_SOURCE_PATH,
  };
  const saved = Object.fromEntries(Object.keys(config).map((key) => [key, process.env[key]]));
  const apply = (env: Record<string, string | undefined>) => {
    for (const [key, value] of Object.entries(env)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  };

  beforeEach(() => apply(config));
  afterEach(() => {
    jest.restoreAllMocks();
    apply(saved);
  });

  async function analyze(providerExecution = "automatic", word = "NDARJE") {
    const response = await POST(new Request("http://localhost/api/analyze-v2", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ word, language: "sq", alphabet: "albanian", mode: "strict", providerExecution }),
    }));
    expect(response.status).toBe(200);
    return response.json();
  }

  const native = (result: Awaited<ReturnType<typeof analyze>>) =>
    result.motivationDiscoveryV0_2.albanianLexicalReading.recursiveFunctionalEmbryoDiscovery.result.integratedFunctionalReasoning;

  function bindDa(packet: { components: Array<{ ref: string; span: { surface: string; start: number; end: number } }> }) {
    const da = packet.components.find((row) => row.span.surface === "DA")!;
    return {
      components: [{ span: da.span, evidenceRef: da.ref, hypothesizedFunction: "Mark an internal boundary." }],
      interaction: "A boundary could make portions independently identifiable.",
      affectedEntities: [{ role: "undergoer", entity: "a whole" }],
      changedState: "Distinguishable portions.",
    };
  }

  function synthesize(
    kind: "valid" | "malformed" | "mismatch" | "forged" | "authority",
    requirePinnedSource = true,
    endpoint = "https://synthetic.invalid/v1",
  ) {
    return jest.spyOn(globalThis, "fetch").mockImplementation(async (url, options) => {
      expect(url).toBe(`${endpoint}/chat/completions`);
      expect(options?.redirect).toBe("error");
      const request = JSON.parse(String(options?.body));
      const packet = JSON.parse(request.messages[1].content);
      expect(request.max_tokens).toBe(2048);
      expect(packet.word).toBe("NDARJE");
      expect(packet.components).toContainEqual(expect.objectContaining({
        span: { surface: "DA", start: 1, end: 3 },
        source: expect.objectContaining({ status: "reviewed_accepted" }),
      }));
      if (requirePinnedSource) {
        expect(packet.components.some((row: { source: { status: string } }) => row.source.status === "SOURCE_REPORTED")).toBe(true);
      }
      expect(packet.components.every((row: { lexicalForm: string }) => row.lexicalForm.toUpperCase() !== "NDARJE")).toBe(true);
      expect(Object.keys(packet).sort()).toEqual([
        "attribution", "components", "evidenceLimitsReached", "evidenceSha256", "language", "schemaVersion", "word",
      ]);
      const row = bindDa(packet);
      const invalidRow = { ...row, wholeWordStatus: "VERIFIED" };
      const alternatives = kind === "authority" ? [invalidRow] :
        kind === "forged" ? [{
          ...row, components: [{ ...row.components[0], evidenceRef: "invented" }],
        }] : [invalidRow, row];
      const { word, language, schemaVersion, evidenceSha256 } = packet;
      const content = kind === "malformed" ? "{broken" : JSON.stringify({
        word, language, schemaVersion, evidenceSha256: kind === "mismatch" ? "0".repeat(64) : evidenceSha256,
        alternatives,
      });
      return Response.json({ choices: [{ finish_reason: "stop", message: { content } }] });
    });
  }

  describeWithPins("pinned source integration", () => {
    it("retains separately cited family evidence from automatic local discovery", async () => {
      apply({
        OPENAI_BASE_URL: "http://127.0.0.1:11434/v1",
        OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION: "1",
        OPEN_INSTRUMENT_LOCAL_FAMILY_EVIDENCE: "1",
      });
      const transport = jest.spyOn(globalThis, "fetch").mockImplementation(async (url, options) => {
        expect(url).toBe("http://127.0.0.1:11434/v1/chat/completions");
        expect(options?.redirect).toBe("error");
        const request = JSON.parse(String(options?.body));
        const packet = JSON.parse(request.messages[1].content);
        const family = packet.familyEvidence.find((row: { lexicalForm: string }) => row.lexicalForm === "punoj");
        expect(family).toBeDefined();
        expect(Object.keys(family).sort()).toEqual(["lexicalForm", "ref", "source"]);
        expect(packet.familyEvidence.every((row: { lexicalForm: string }) => row.lexicalForm !== "bashkëpunim")).toBe(true);
        const component = packet.components.find((row: { span: { surface: string } }) => row.span.surface === "BASHKË");
        const row = {
          components: [{ span: component.span, evidenceRef: component.ref, hypothesizedFunction: "Coordinate contributions." }],
          familyEvidenceRefs: [family.ref],
          interaction: "Separate contributions may become coordinated work.",
          affectedEntities: [{ role: "participants", entity: null }],
          changedState: "Contributions may form a shared activity.",
        };
        return Response.json({ choices: [{ finish_reason: "stop", message: { content: JSON.stringify({
          alternatives: [
            { ...row, familyEvidenceRefs: ["family-999"] },
            { ...row, components: [{ ...row.components[0], evidenceRef: family.ref }] },
            row,
          ],
        }) } }] });
      });
      const raw = await analyze("automatic", "BASHKËPUNIM");
      expect(transport).toHaveBeenCalledTimes(1);
      const vm = adaptAnalysisToTelemetryVM(raw);
      expect(vm.automaticFunctionalExplorationV0_1?.alternatives).toEqual([expect.objectContaining({
        familyEvidence: [expect.objectContaining({
          lexicalForm: "punoj",
          source: expect.objectContaining({ senseId: "en-punoj-sq-verb-HOHGnaBv" }),
          ownerRecordId: expect.stringContaining("bashk%C3%ABpunoj"),
        })],
        unresolvedComponents: [expect.objectContaining({ meaning: null })],
      })]);
      const html = renderToStaticMarkup(createElement(PrimaryAlbanianReadingCardV0_1, {
        discovery: vm.motivationDiscoveryV0_2, analysisStatus: vm.analysisStatusV0_2,
        exploration: vm.automaticFunctionalExplorationV0_1,
      }));
      expect(html).toContain("Lexical-family evidence");
      expect(html).toContain("Separate contributions may become coordinated work.");
    }, 30_000);

    it("keeps family evidence out of the external provider packet even when the local opt-in is set", async () => {
      process.env.OPEN_INSTRUMENT_LOCAL_FAMILY_EVIDENCE = "1";
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      const transport = jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        const packet = JSON.parse(JSON.parse(String(options?.body)).messages[1].content);
        expect(packet.word).toBe("BASHKËPUNIM");
        expect(packet.familyEvidence).toBeUndefined();
        const { word, language, schemaVersion, evidenceSha256 } = packet;
        const row = {
          components: [{ span: { surface: "BASHKË", start: 0, end: 6 }, hypothesizedFunction: "Coordinate." }],
          interaction: "Work could be coordinated.", affectedEntities: [], changedState: null,
        };
        return Response.json({ choices: [{ message: { content: JSON.stringify({
          word, language, schemaVersion, evidenceSha256, alternatives: [row],
        }) } }] });
      });
      const body = await analyze("automatic", "BASHKËPUNIM");
      expect(transport).toHaveBeenCalledTimes(1);
      expect(body.automaticFunctionalExplorationV0_1).toBeDefined();
    }, 30_000);

    it("reuses component evidence, calls once, and presents only the retained partial beside native reasoning", async () => {
      const fetchMock = synthesize("valid");
      const disabled = await analyze("disabled");
      expect(fetchMock).not.toHaveBeenCalled();
      const body = await analyze();
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(body.candidates).toEqual(disabled.candidates);
      expect(native(body)).toEqual(native(disabled));
      expect(native(body).partialInvestigations).toBeDefined();
      expect(body.automaticFunctionalProposalV0_1).toBeUndefined();
      const output = body.automaticFunctionalExplorationV0_1;
      expect(output).toMatchObject({
        wholeWordStatus: "UNRESOLVED", origin: "AI_GENERATED", claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
        userDecisionPosture: "user_decides", interpretationDecisionPolicy: { automaticInterpretationSelection: "DISABLED" },
        writtenVoices: [{ voice: "A", position: 2 }, { voice: "E", position: 5 }],
      });
      expect(output.alternatives).toHaveLength(1);
      expect(output.alternatives[0].unresolvedComponents.map((row: { span: { surface: string } }) => row.span.surface))
        .toEqual(["N", "RJE"]);
      const vm = adaptAnalysisToTelemetryVM(body);
      expect(vm.automaticFunctionalExplorationV0_1).toBeDefined();
      const markup = renderToStaticMarkup(createElement(PrimaryAlbanianReadingCardV0_1, {
        discovery: vm.motivationDiscoveryV0_2, analysisStatus: vm.analysisStatusV0_2,
        exploration: vm.automaticFunctionalExplorationV0_1,
      }));
      expect(markup).toContain("AI-assisted functional investigations");
      expect(markup).toContain("Mark an internal boundary");
      expect(markup).toContain("Meaning remains unverified");
      expect(markup).toContain("Unresolved spans");
      expect(adaptAnalysisToTelemetryVM({
        ...body, automaticFunctionalExplorationV0_1: { ...output, claimStatus: "VERIFIED" },
      }).automaticFunctionalExplorationV0_1).toBeUndefined();
    });

    it("keeps a nearby lexical probe separate from the written span", async () => {
      const fetchMock = jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        const request = JSON.parse(String(options?.body));
        const packet = JSON.parse(request.messages[1].content);
        const { word, language, schemaVersion, evidenceSha256 } = packet;
        const pun = packet.components.find((row: { binding: string; span: { surface: string } }) =>
          row.binding === "NEARBY_LEXICAL_PROBE" && row.span.surface === "PUN");
        expect(pun).toMatchObject({ lexicalForm: "punë", span: { surface: "PUN", start: 6, end: 9 } });
        const content = JSON.stringify({ word, language, schemaVersion, evidenceSha256, alternatives: [{
          components: [{ span: pun.span, evidenceRef: pun.ref, hypothesizedFunction: "May identify an activity." }],
          interaction: "The rest of the word may qualify the activity.",
          affectedEntities: [], changedState: null,
        }] });
        return Response.json({ choices: [{ finish_reason: "stop", message: { content } }] });
      });
      const body = await analyze("automatic", "BASHKËPUNIM");
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(body.automaticFunctionalExplorationV0_1.alternatives[0].components[0]).toMatchObject({
        span: { surface: "PUN", start: 6, end: 9 }, evidence: { lexicalForm: "punë" },
      });
    });

    it.each(["malformed", "mismatch", "forged", "authority"] as const)(
      "preserves native results for a %s response",
      async (kind) => {
        const fetchMock = synthesize(kind);
        const result = await analyze();
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(result.automaticFunctionalExplorationV0_1).toBeUndefined();
        expect(native(result).partialInvestigations).toBeDefined();
        expect(result.automaticFunctionalProposalV0_1).toBeUndefined();
      },
    );

    it("preserves native results when transport reports a timeout", async () => {
      const fetchMock = jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        expect(options?.signal).toBeInstanceOf(AbortSignal);
        throw new DOMException("Synthetic deadline", "TimeoutError");
      });
      const result = await analyze();
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(result.automaticFunctionalExplorationV0_1).toBeUndefined();
      expect(native(result).partialInvestigations).toBeDefined();
    });

    it.each(["transfer approval missing", "deterministic public beta", "provider unavailable"])(
      "uses native reasoning without transferring evidence when %s",
      async (condition) => {
        if (condition === "transfer approval missing") delete process.env.OPEN_INSTRUMENT_PARTIAL_COMPONENT_TRANSFER;
        if (condition === "deterministic public beta") process.env.OPEN_INSTRUMENT_PUBLIC_BETA_MODE = "deterministic_only";
        if (condition === "provider unavailable") delete process.env.OPENAI_MODEL;
        const fetchMock = jest.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Unexpected provider call"));
        const result = await analyze();
        expect(fetchMock).not.toHaveBeenCalled();
        expect(result.automaticFunctionalExplorationV0_1).toBeUndefined();
        expect(native(result).partialInvestigations).toBeDefined();
      },
    );
  });

  describe("synthetic safeguards independent of installed artifacts", () => {
    const diagnostic = "[analyze-v2] automatic functional exploration";
    beforeEach(() => {
      process.env.OPEN_INSTRUMENT_ALBANIAN_LEXICAL_SOURCE_PATH = "/nonexistent/synthetic-kaikki.jsonl";
      process.env.OPEN_INSTRUMENT_ALBANET_SOURCE_PATH = "/nonexistent/synthetic-albanet.tab";
      jest.spyOn(console, "info").mockImplementation(() => {});
    });
    afterEach(() => apply(saved));

    it.each([
      ["provider disabled", {}, "disabled", "NOT_SELECTED"],
      ["transfer not authorized", { OPEN_INSTRUMENT_PARTIAL_COMPONENT_TRANSFER: undefined }, "automatic", "TRANSFER_NOT_AUTHORIZED"],
      ["public beta", { OPEN_INSTRUMENT_PUBLIC_BETA_MODE: "deterministic_only" }, "automatic", "NOT_SELECTED"],
      ["unconfigured endpoint", { OPENAI_BASE_URL: undefined }, "automatic", "PROVIDER_UNAVAILABLE"],
      ["remote plaintext endpoint", { OPENAI_BASE_URL: "http://synthetic.invalid/v1" }, "automatic", "PROVIDER_UNAVAILABLE"],
      ["endpoint with embedded credentials", { OPENAI_BASE_URL: "https://synthetic-test@synthetic.invalid/v1" }, "automatic", "PROVIDER_UNAVAILABLE"],
      ["deadline above limit", { OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS: "90001" }, "automatic", "PROVIDER_UNAVAILABLE"],
      ["long remote deadline", { OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS: "90000" }, "automatic", "PROVIDER_UNAVAILABLE"],
    ] as const)("does not transfer evidence when %s", async (_label, override, execution, status) => {
      apply(override);
      const fetchMock = jest.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Unexpected provider call"));
      const body = await analyze(execution);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(console.info).toHaveBeenCalledWith(diagnostic, status);
      expect(body.automaticFunctionalExplorationV0_1).toBeUndefined();
    });

    it("keeps the default deadline and permits a bounded longer deadline only for loopback", () => {
      delete process.env.OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS;
      expect(automaticFunctionalExplorationTimeoutMsV0_1()).toBe(8000);
      process.env.OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS = "8000";
      expect(automaticFunctionalExplorationTimeoutMsV0_1()).toBe(8000);
      process.env.OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS = "90000";
      expect(automaticFunctionalExplorationTimeoutMsV0_1()).toBeNull();
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      expect(automaticFunctionalExplorationTimeoutMsV0_1()).toBe(90000);
      process.env.OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS = "90001";
      expect(automaticFunctionalExplorationTimeoutMsV0_1()).toBeNull();
      process.env.OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS = "1e4";
      expect(automaticFunctionalExplorationTimeoutMsV0_1()).toBeNull();
    });

    it("passes the configured loopback deadline to the single provider call", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_AUTO_FUNCTIONAL_EXPLORATION_TIMEOUT_MS = "60000";
      const timeoutSpy = jest.spyOn(AbortSignal, "timeout").mockImplementation(() => new AbortController().signal);
      const fetchMock = synthesize("valid", false, "http://127.0.0.1:11434/v1");
      await analyze();
      expect(timeoutSpy).toHaveBeenCalledTimes(1);
      expect(timeoutSpy).toHaveBeenCalledWith(60000);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it.each(["malformed", "mismatch", "forged", "authority", "valid"] as const)(
      "validates %s provider output using trusted component evidence",
      async (kind) => {
        const fetchMock = synthesize(kind, false);
        const body = await analyze();
        expect(fetchMock).toHaveBeenCalledTimes(1);
        if (kind === "valid") {
          expect(console.info).toHaveBeenCalledWith(diagnostic, "RETAINED");
          expect(body.automaticFunctionalExplorationV0_1).toMatchObject({
            wholeWordStatus: "UNRESOLVED",
            claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
            alternatives: [{ components: [{ span: { surface: "DA", start: 1, end: 3 } }] }],
          });
        } else {
          expect(console.info).toHaveBeenCalledWith(diagnostic, "REJECTED_OUTPUT");
          expect(body.automaticFunctionalExplorationV0_1).toBeUndefined();
        }
      },
    );

    it("uses the Stage A alternative shape locally and supplies trusted identity", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      process.env.OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS = "1";
      const info = jest.spyOn(console, "info").mockImplementation(() => {});
      const fetchMock = jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        const request = JSON.parse(String(options?.body));
        expect(request.response_format.type).toBe("json_schema");
        expect(request.response_format.json_schema.schema.required).toEqual(["alternatives"]);
        expect(options?.redirect).toBe("error");
        const packet = JSON.parse(request.messages[1].content);
        const { spans, expansions } = packet.investigationPaths;
        expect(spans["1:3"].span).toEqual({ surface: "DA", start: 1, end: 3 });
        const unboundExpansion = expansions.find(([from, to]: string[]) =>
          from === "1:3" && to !== "0:6" && spans[to].evidenceRefs.length === 0);
        expect(unboundExpansion).toBeDefined();
        expect(spans[unboundExpansion[1]]).toMatchObject({ evidenceRefs: [], meaning: null });
        expect(Buffer.byteLength(JSON.stringify({ investigationPaths: packet.investigationPaths })))
          .toBeLessThanOrEqual(4096);
        return Response.json({ choices: [{ finish_reason: "stop", message: {
          content: JSON.stringify({ alternatives: [bindDa(packet)] }),
        } }], usage: { prompt_tokens: 500, completion_tokens: 100, total_tokens: 600 } });
      });
      const body = await analyze();
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(body.automaticFunctionalExplorationV0_1).toMatchObject({
        origin: "AI_GENERATED", wholeWordStatus: "UNRESOLVED",
        alternatives: [{ components: [{ span: { surface: "DA", start: 1, end: 3 } }] }],
      });
      const diagnostics = info.mock.calls.filter(([message]) => message === "[analyze-v2] local functional exploration diagnostic");
      expect(diagnostics).toHaveLength(1);
      expect(diagnostics[0]?.[1]).toMatchObject({
        reason: "RETAINED", providerDurationMs: expect.any(Number),
        usage: { promptTokens: 500, completionTokens: 100, totalTokens: 600 }, completionReason: "stop",
      });
    });

    it("does not let nested investigation hints bypass Stage A nonoverlap", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        const packet = JSON.parse(JSON.parse(String(options?.body)).messages[1].content);
        const alternative = bindDa(packet);
        const { spans, expansions } = packet.investigationPaths;
        const [, expanded] = expansions.find(([from, to]: string[]) => from === "1:3" && to !== "0:6");
        return Response.json({ choices: [{ message: { content: JSON.stringify({ alternatives: [{
          ...alternative,
          components: [...alternative.components, { span: spans[expanded].span, hypothesizedFunction: "Expanded division." }],
        }] }) } }] });
      });
      expect((await analyze()).automaticFunctionalExplorationV0_1).toBeUndefined();
    });

    it("records malformed JSON without retaining it", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      process.env.OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS = "1";
      const info = jest.spyOn(console, "info").mockImplementation(() => {});
      jest.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({
        choices: [{ finish_reason: "length", message: { content: "{truncated" } }],
        usage: { prompt_tokens: 40, completion_tokens: 8, total_tokens: 48 },
      }));
      const body = await analyze();
      expect(body.automaticFunctionalExplorationV0_1).toBeUndefined();
      const diagnostic = info.mock.calls.find(([message]) => message === "[analyze-v2] local functional exploration diagnostic");
      expect(diagnostic?.[1]).toMatchObject({
        reason: "MALFORMED_OR_TRUNCATED_JSON", usage: { promptTokens: 40, completionTokens: 8, totalTokens: 48 },
        completionReason: "length",
      });
    });

    it("rejects extra local envelope fields and logs only bounded diagnostic metadata", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      process.env.OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS = "1";
      const info = jest.spyOn(console, "info").mockImplementation(() => {});
      const fetchMock = jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        const request = JSON.parse(String(options?.body));
        const packet = JSON.parse(request.messages[1].content);
        return Response.json({ choices: [{ finish_reason: "stop", message: { content: JSON.stringify({ alternatives: [bindDa(packet)], unexpected: "private" }) } }],
          usage: { prompt_tokens: 21, completion_tokens: 9, total_tokens: 30 } });
      });
      const body = await analyze();
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(body.automaticFunctionalExplorationV0_1).toBeUndefined();
      const diagnostic = info.mock.calls.find(([message]) => message === "[analyze-v2] local functional exploration diagnostic");
      expect(diagnostic?.[1]).toMatchObject({ reason: "INVALID_PROPOSAL_ENVELOPE", usage: { promptTokens: 21, completionTokens: 9, totalTokens: 30 }, completionReason: "stop" });
      expect(JSON.stringify(diagnostic)).not.toContain("NDARJE");
      expect(JSON.stringify(diagnostic)).not.toContain("private");
    });

    it("records no valid alternatives after Stage A rejects every candidate", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      process.env.OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS = "1";
      const info = jest.spyOn(console, "info").mockImplementation(() => {});
      jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        const request = JSON.parse(String(options?.body));
        const packet = JSON.parse(request.messages[1].content);
        const alternative = bindDa(packet);
        alternative.components[0]!.evidenceRef = "untrusted-reference";
        return Response.json({ choices: [{ finish_reason: "stop", message: {
          content: JSON.stringify({ alternatives: [alternative] }),
        } }] });
      });
      const body = await analyze();
      expect(body.automaticFunctionalExplorationV0_1).toBeUndefined();
      const diagnostic = info.mock.calls.find(([message]) => message === "[analyze-v2] local functional exploration diagnostic");
      expect(diagnostic?.[1]).toMatchObject({ reason: "NO_VALID_ALTERNATIVES" });
    });

    it("records an invalid legacy proposal as a validator rejection", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS = "1";
      const info = jest.spyOn(console, "info").mockImplementation(() => {});
      jest.spyOn(globalThis, "fetch").mockResolvedValue(Response.json({
        choices: [{ finish_reason: "stop", message: { content: JSON.stringify({ alternatives: [] }) } }],
      }));
      const body = await analyze();
      expect(body.automaticFunctionalExplorationV0_1).toBeUndefined();
      const diagnostic = info.mock.calls.find(([message]) => message === "[analyze-v2] local functional exploration diagnostic");
      expect(diagnostic?.[1]).toMatchObject({ reason: "VALIDATOR_REJECTED" });
    });

    it("records a fixed timeout diagnostic without returning provider details", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS = "1";
      const fetchMock = jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        expect(options?.signal).toBeInstanceOf(AbortSignal);
        throw new DOMException("synthetic private error", "TimeoutError");
      });
      const body = await analyze();
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(console.info).toHaveBeenCalledWith(diagnostic, "TIMEOUT");
      expect(JSON.stringify(body)).not.toContain("synthetic private error");
      expect(body.automaticFunctionalExplorationV0_1).toBeUndefined();
      const details = jest.mocked(console.info).mock.calls.find(([message]) => message === "[analyze-v2] local functional exploration diagnostic");
      expect(details?.[1]).toMatchObject({ reason: "TIMEOUT", providerDurationMs: expect.any(Number) });
    });

    it("records provider failure without logging the private error", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS = "1";
      const info = jest.spyOn(console, "info").mockImplementation(() => {});
      jest.spyOn(globalThis, "fetch").mockRejectedValue(new Error("private provider body NDARJE"));
      const body = await analyze();
      expect(body.automaticFunctionalExplorationV0_1).toBeUndefined();
      const diagnostic = info.mock.calls.find(([message]) => message === "[analyze-v2] local functional exploration diagnostic");
      expect(diagnostic?.[1]).toMatchObject({ reason: "PROVIDER_ERROR", providerDurationMs: expect.any(Number) });
      expect(JSON.stringify(diagnostic)).not.toContain("private provider body");
      expect(JSON.stringify(diagnostic)).not.toContain("NDARJE");
    });

    it("keeps Analyze intact if local diagnostic logging fails", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      process.env.OPEN_INSTRUMENT_LOCAL_EXPLORATION_DIAGNOSTICS = "1";
      jest.spyOn(console, "info").mockImplementation(() => { throw new Error("diagnostic unavailable"); });
      jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        const request = JSON.parse(String(options?.body));
        const packet = JSON.parse(request.messages[1].content);
        return Response.json({ choices: [{ finish_reason: "stop", message: {
          content: JSON.stringify({ alternatives: [bindDa(packet)] }),
        } }] });
      });
      const body = await analyze();
      expect(body.automaticFunctionalExplorationV0_1).toMatchObject({
        wholeWordStatus: "UNRESOLVED", claimStatus: "EXPLORATORY_FUNCTIONAL_HYPOTHESIS",
      });
    });

    it("bounds the serialized hints without changing the trusted evidence", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      const word = "DABCEFGHIJKLMNOPQRSTUVXY";
      const [left, right] = planGeneralizedFunctionalDiscoveryV0_1(word)!.splits[0]!;
      const components = [...new Set([left.span.surface, right.span.surface,
        ...Array.from({ length: word.length - 1 }, (_, i) => word.slice(i, i + 2)),
      ].map((form) => form.toLowerCase()))]
        .map((form): GeneralizedSourceSenseV0_1 => ({
          family: "Kaikki", form, gloss: "Synthetic component sense", partOfSpeech: "noun",
          recordId: `kaikki-albanian-jsonl:word=${form}:ordinal=0`,
          locator: `jsonl://word/${form}/match/0`, senseId: null, senseOrdinal: 0, glossOrdinal: 0,
        }));
      const input = { word, components, targets: [], comparisons: [], sourceLimitsReached: false };
      const reading = { generalizedFunctionalDiscovery: { input, result: buildGeneralizedFunctionalDiscoveryV0_1(input) } };
      const packets: string[] = [];
      jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        packets.push(JSON.parse(String(options?.body)).messages[1].content);
        return Response.json({ choices: [{ message: { content: '{"alternatives":[]}' } }] });
      });
      await investigateAutomaticFunctionalExplorationV0_1(word, reading);
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      await investigateAutomaticFunctionalExplorationV0_1(word, reading);
      await investigateAutomaticFunctionalExplorationV0_1(word, reading);
      const { investigationPaths, ...trusted } = JSON.parse(packets[1]!);
      expect(trusted).toEqual(JSON.parse(packets[0]!));
      expect(packets[2]).toBe(packets[1]);
      expect(investigationPaths.omitted).toBe(true);
      expect(investigationPaths.combinations).toContainEqual([
        `${left.span.start}:${left.span.end}`, `${right.span.start}:${right.span.end}`,
      ]);
      const bytes = Buffer.byteLength(JSON.stringify({ investigationPaths }));
      expect(bytes).toBeLessThanOrEqual(4096);
      expect(bytes).toBeGreaterThan(3950);
      for (const { span, evidenceRefs } of Object.values(investigationPaths.spans) as { span: unknown; evidenceRefs: string[] }[]) {
        for (const ref of evidenceRefs) expect(trusted.components).toContainEqual(expect.objectContaining({ ref, span }));
      }
      for (const [from, to] of [...investigationPaths.expansions, ...investigationPaths.combinations]) {
        expect(investigationPaths.spans[from]).toBeDefined();
        expect(investigationPaths.spans[to]).toBeDefined();
      }
    });

    it("excludes planner edges that do not align with the original Unicode coordinates", async () => {
      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      const word = "DARE\u0308JE";
      const edges = planRecursiveFunctionalEmbryoDiscoveryV0_1(word)!.edges;
      const mismatched = edges.find(({ base, expanded }) => base.surface === "DA" &&
        [...word].slice(expanded.start, expanded.end).join("") !== expanded.surface)!;
      expect(mismatched).toBeDefined();
      const fetchMock = jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        const packet = JSON.parse(JSON.parse(String(options?.body)).messages[1].content);
        expect(packet.word).toBe(word);
        const { spans, expansions } = packet.investigationPaths;
        expect(spans["0:2"].evidenceRefs.length).toBeGreaterThan(0);
        expect(expansions.length).toBeGreaterThan(0);
        expect(expansions).not.toContainEqual(["0:2", `${mismatched.expanded.start}:${mismatched.expanded.end}`]);
        for (const [, to] of expansions) {
          const { start, end, surface } = spans[to].span;
          expect([...word].slice(start, end).join("")).toBe(surface);
        }
        return Response.json({ choices: [{ message: { content: JSON.stringify({ alternatives: [bindDa(packet)] }) } }] });
      });
      expect((await investigateAutomaticFunctionalExplorationV0_1(word, undefined)).status).toBe("RETAINED");
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("projects only positional affixes and explicitly linked retained lemma senses", async () => {
      const word = "DUARJEDUARJE";
      const sense = (form: string, gloss: string, partOfSpeech: string, senseOrdinal = 0): GeneralizedSourceSenseV0_1 => ({
        family: "Kaikki", form, gloss, partOfSpeech,
        recordId: `kaikki-albanian-jsonl:word=${form}:ordinal=0`,
        locator: `jsonl://word/${form}/match/0`,
        senseId: null, senseOrdinal, glossOrdinal: 0,
      });
      const pointer = sense("duar", "plural of dorë", "noun");
      const generalizedInput = {
        word, components: [pointer, sense("duar-", "prefix fixture", "prefix")],
        componentLemmas: [{ ...sense("dorë", "hand", "noun"), recordId: "kaikki-albanian-jsonl:word=dor%C3%AB:ordinal=0",
          locator: "jsonl://word/dor%C3%AB/match/0" }],
        targets: [], comparisons: [], sourceLimitsReached: false,
      };
      const recursiveInput = {
        word, spans: [...planRecursiveFunctionalEmbryoDiscoveryV0_1(word)!.spans],
        sourceSenses: [sense("-je", "suffix fixture", "suffix"), sense("duaj", "unrelated noun fixture", "noun")]
          .map((row) => ({ ...row, synonyms: [], relatedForms: [] })),
        sourceLimitsReached: false,
      };
      const generalized = buildGeneralizedFunctionalDiscoveryV0_1(generalizedInput)!;
      const recursive = buildRecursiveFunctionalEmbryoDiscoveryV0_1(recursiveInput)!;
      expect(generalized).not.toBeNull();
      expect(recursive).not.toBeNull();

      process.env.OPENAI_BASE_URL = "http://127.0.0.1:11434/v1";
      process.env.OPEN_INSTRUMENT_LOCAL_STRUCTURED_EXPLORATION = "1";
      const fetchMock = jest.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
        const request = JSON.parse(String(options?.body));
        const packet = JSON.parse(request.messages[1].content);
        expect(packet.components.map(({ span, lexicalForm, binding, source }: {
          span: unknown; lexicalForm: string; binding: string; source: { standaloneMeaning: string };
        }) => [span, lexicalForm, binding, source.standaloneMeaning])).toEqual([
          [{ surface: "JE", start: 10, end: 12 }, "-je", "NEARBY_LEXICAL_PROBE", "suffix fixture"],
          [{ surface: "DUAR", start: 0, end: 4 }, "duar", "EXACT_WRITTEN_FORM", "plural of dorë"],
          [{ surface: "DUAR", start: 0, end: 4 }, "dorë", "NEARBY_LEXICAL_PROBE", "hand"],
          [{ surface: "DUAR", start: 6, end: 10 }, "duar", "EXACT_WRITTEN_FORM", "plural of dorë"],
          [{ surface: "DUAR", start: 6, end: 10 }, "dorë", "NEARBY_LEXICAL_PROBE", "hand"],
          [{ surface: "DUAR", start: 0, end: 4 }, "duar-", "NEARBY_LEXICAL_PROBE", "prefix fixture"],
        ]);
        const { spans, combinations, expansions } = packet.investigationPaths;
        expect(spans["0:4"].evidenceRefs).toEqual(packet.components.filter(
          ({ span }: { span: { start: number } }) => span.start === 0,
        ).map(({ ref }: { ref: string }) => ref));
        expect(spans["6:10"].evidenceRefs).toHaveLength(2);
        for (const [left, right] of combinations) expect(spans[left].span.end).toBeLessThanOrEqual(spans[right].span.start);
        for (const [from, to] of expansions) {
          expect(spans[from].evidenceRefs.length).toBeGreaterThan(0);
          expect(spans[to].span.surface).toBe(word.slice(spans[to].span.start, spans[to].span.end));
        }
        for (const group of Object.values(spans) as { span: unknown; evidenceRefs: string[] }[]) {
          for (const ref of group.evidenceRefs) expect(packet.components).toContainEqual(
            expect.objectContaining({ ref, span: group.span }),
          );
        }
        const [affix, , lemma] = packet.components;
        const content = JSON.stringify({ alternatives: [{
          components: [
            { span: lemma.span, evidenceRef: lemma.ref, hypothesizedFunction: "Possible participant." },
            { span: affix.span, evidenceRef: affix.ref, hypothesizedFunction: null },
          ],
          interaction: "A possible participant with unresolved ending.",
          affectedEntities: [], changedState: null,
        }] });
        return Response.json({ choices: [{ message: { content } }] });
      });
      const outcome = await investigateAutomaticFunctionalExplorationV0_1(word, {
        generalizedFunctionalDiscovery: { input: generalizedInput, result: generalized },
        recursiveFunctionalEmbryoDiscovery: { input: recursiveInput, result: recursive },
      });
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(outcome).toMatchObject({
        status: "RETAINED",
        investigation: { alternatives: [{ components: [
          { evidence: { lexicalForm: "dorë", span: { surface: "DUAR", start: 0, end: 4 } } },
          { evidence: { lexicalForm: "-je", span: { surface: "JE", start: 10, end: 12 } } },
        ] }] },
      });
    });
  });
});
