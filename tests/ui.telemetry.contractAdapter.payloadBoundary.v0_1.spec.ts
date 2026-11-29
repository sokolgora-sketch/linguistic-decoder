import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";

describe("contractAdapter payload boundary v0.1", () => {
  it("does not depend on arguments[0] tricks and remains stable on unknown input shapes", () => {
    const vm = adaptAnalysisToTelemetryVM({
      word: "study",
      primaryPath: { voicePath: ["U", "I"] },
      heartPrimaryPath: ["U", "I"],
      heartInstrumentV1: { surfaceVowels: ["U", "Y"] },
      evidence: { surfaceVowels: ["U", "I"], surfaceVowelsRaw: ["U", "Y"] },
      raw: { evidence: { vowelPath: ["U", "I"] } },
    });

    expect(vm.readout.word).toBe("study");
    expect(vm.readout.voicePath.kind).toBe("present");
    expect(vm.readout.voicePathSurface?.kind).toBe("present");
    expect(vm.readout.voicePathFunctional?.kind).toBe("present");

    if (vm.readout.voicePath.kind === "present") {
      expect(vm.readout.voicePath.value).toEqual(["U", "I"]);
    }
    if (vm.readout.voicePathSurface?.kind === "present") {
      expect(vm.readout.voicePathSurface.value).toEqual(["U", "Y"]);
    }
    if (vm.readout.voicePathFunctional?.kind === "present") {
      expect(vm.readout.voicePathFunctional.value).toEqual(["U", "I"]);
    }
  });

  it("isolates malformed optional Voice output without mutating a frozen caller payload", () => {
    const result = Object.freeze({ voiceInvestigations: [{ explanation: "forged" }], status: "REVIEWED" });
    const recursive = Object.freeze({ input: {}, result, voiceEvidence: "invalid" });
    const payload = Object.freeze({ word: "DIJE", motivationDiscoveryV0_2: Object.freeze({
      inputWord: "DIJE", inputLanguage: "sq", albanianLexicalReading: Object.freeze({ recursiveFunctionalEmbryoDiscovery: recursive }),
    }) });
    expect(() => adaptAnalysisToTelemetryVM(payload)).not.toThrow();
    expect(recursive.result).toBe(result);
    expect(recursive.result.voiceInvestigations[0]?.explanation).toBe("forged");
  });

  it("keeps missing states stable when payload is nullish or malformed", () => {
    const vm = adaptAnalysisToTelemetryVM(null);

    expect(vm.readout.voicePath.kind).toBe("missing");
    expect(vm.readout.engineVersion.kind).toBe("missing");
    expect(vm.rootMap.kind).toBe("missing");
  });
});
