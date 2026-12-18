'use client';

import React from "react";
import { Moon, Sun } from "lucide-react";
import { ResonancePanelV01 } from "./ResonancePanel.v0.1";
import { VowelPathTimeline } from "./VowelPathTimeline";
import { SevenPrinciplesSpectrumCard } from "./sections/SevenPrinciplesSpectrumCard";
import { adaptAnalysisToTelemetryVM } from "@/ui/instrument/contractAdapter";
import { RootMapCard } from "@/ui/instrument/RootMapCard";
import { SoundRootsCard } from "@/ui/instrument/SoundRootsCard";
import { useToast } from '@/hooks/use-toast';
import { toPrettyJson } from "@/ui/instrument/prettyJson";
import { downloadText } from "@/lib/downloadJson";
import {
  buildEvidencePackageExportV0_2,
  serializeEvidencePackageExportV0_2,
} from "@/shared/openInstrument/evidencePackageExport.v0_2";
import { buildEvidencePackageFromVM } from "@/ui/telemetry/buildEvidencePackageFromVM";
import { buildEvidenceSummaryTextFromVM } from "@/ui/telemetry/buildEvidenceSummaryTextFromVM";
import type { MissingState, PresentOrMissing, ResonanceProfileV1VM, RootMapVM, SoundRootsVM, TelemetryViewModel, Vowel } from "@/ui/telemetry/types";
import { ReadoutCard } from './sections/ReadoutCard';
import { AnalysisStatusCardV0_1 } from "./sections/AnalysisStatusCard.v0.1";
import { MaskCarrierCard } from "@/ui/instrument/sections/MaskCarrierCard.v0.1";
import { CountsRatiosCard } from './sections/CountsRatiosCard';
import { RawJsonCard } from './sections/RawJsonCard';
import { EvidencePackageCard } from './sections/EvidencePackageCard';
import { HonestContractCard } from "./sections/HonestContractCard";
import { OracleProposeWithEngineOracleCardV01 } from "./sections/OracleProposeWithEngineOracleCard.v0.1";
import { EvidenceTraceCard } from "./sections/EvidenceTraceCard";
import { ToolBoundaryCard } from "./sections/ToolBoundaryCard";
import { WorldLanguageTreeCard } from './sections/WorldLanguageTreeCard';
import { OriginClaimGatesCard } from "./sections/OriginClaimGatesCard";
import { buildRootLightMapV01 } from '@/shared/rootLightMap.v0.1';
import MeaningPanel from './MeaningPanel';
import { buildEvidenceLedgerModelFromVM } from '../ledger/ledgerModel';
import { EvidenceLedgerCard } from '../ledger/EvidenceLedgerCard';
import { buildCandidateRowsFromVM } from '../candidates/candidateModel';
import { CandidatesAccordion } from '../candidates/CandidatesAccordion';
import { DeepRootHeartGateSummaryCard } from "./DeepRootHeartGateSummaryCard";
import { EmbryoExpansionContextCardV0_1 } from "./sections/EmbryoExpansionContextCard.v0_1";
import { DoctrineReadingCard } from "./sections/DoctrineReadingCard.v0.1";
import { PrimaryReadingOrientationCardV0_1 } from "./sections/PrimaryReadingOrientationCard.v0_1";
import { SpokenPronunciationOverviewCardV0_1 } from "./sections/SpokenPronunciationOverviewCard.v0_1";
import { SpokenResultCompositionSummaryV0_1 } from "./sections/SpokenResultCompositionSummary.v0_1";
import { PrimaryAlbanianReadingCardV0_1 } from "./sections/PrimaryAlbanianReadingCard.v0_1";
import { MotivationDiscoveryCardV0_1 } from "./sections/MotivationDiscoveryCard.v0_1";
import { SingleWordMotivationWorkbenchV0_1 } from "./sections/SingleWordMotivationWorkbenchV0_1";
import type {
  CurrentWordFunctionalReasoningProjectionV0_1,
  RuntimeAlbanianSourceSenseSelectionV0_1,
  RuntimeFjaloriSourceResponseV0_1,
} from "./sections/currentWordSourceFunctionalSuggestionAdapter.v0_1";
import { buildCurrentWordFunctionalReasoningV0_1 } from "./sections/currentWordSourceFunctionalSuggestionAdapter.v0_1";
import type { GenericFunctionalWitnessV1 } from "@/shared/openInstrument/genericFunctionalWitnessDiscovery.v1";
import { OriginClaimCard } from '@/components/OriginClaimCard';
import { cn } from "@/lib/utils";
import { safeText } from "./safeText";
import { MT } from "@/ui/typography/marketingType.v0.1";
import { adaptAlbanianStructuralEvidenceToVMV0_1 } from "./albanianStructuralEvidenceAdapter.v0_1";
import { AlbanianStructuralEvidenceCardV0_1 } from "./sections/AlbanianStructuralEvidenceCard.v0_1";
import { buildHumanReadingSummaryV0_1 } from "./sections/humanReadingSummaryAdapter.v0_1";
import { HumanReadingSummaryCardV0_1 } from "./sections/HumanReadingSummaryCardV0_1";

type Props =
  | {
      /** Raw /api/analyze-v2 payload (unknown shape). We adapt it, never trust it. */
      payload: unknown;
      vm?: never;
        wordForMask?: string;
        carrierIpa?: string;
        targetSenseLabel?: string | null;
      onAnalyzeAlbanianSourceRecord?: (sourceRecordId: string) => void;
      sourceRecordSelectionDisabled?: boolean;
      onMobileComposerJump?: () => void;
      debug?: boolean;
      onCopyFullJson?: () => void;
    }
  | {
      /** Telemetry VM (already adapted). VM-only boundary for callers like ZroChatPage. */
      vm: TelemetryViewModel;
      payload?: never;
        wordForMask?: string;
        carrierIpa?: string;
        targetSenseLabel?: string | null;
      onAnalyzeAlbanianSourceRecord?: (sourceRecordId: string) => void;
      sourceRecordSelectionDisabled?: boolean;
      onMobileComposerJump?: () => void;
      debug?: boolean;
      onCopyFullJson?: () => void;
    };

function fmt<T>(x: { kind: 'present'; value: T } | { kind: 'missing'; missing: string; note?: string }) {
  return x.kind === 'present' ? String(x.value) : 'not_emitted';
}

type InstrumentSectionKey = "overview" | "my-interpretation" | "evidence" | "candidates" | "roots" | "advanced";

const INSTRUMENT_SECTIONS: Array<{
  id: InstrumentSectionKey;
  label: string;
}> = [
  { id: "overview", label: "Overview" },
  { id: "my-interpretation", label: "My Interpretation" },
  { id: "evidence", label: "Evidence" },
  { id: "candidates", label: "Candidates" },
  { id: "roots", label: "Roots / Meaning" },
  { id: "advanced", label: "Advanced" },
];

function pomValue(x: any, fallback = "not emitted"): string {
  if (!x || typeof x !== "object") return fallback;
  if (x.kind === "present") return String(x.value);
  return fallback;
}

function voicePathValue(x: any): string {
  if (x?.kind === "present" && Array.isArray(x.value) && x.value.length) {
    return x.value.join("-");
  }
  return "not emitted";
}

function ShellSection({
  title,
  children,
  subtitle,
}: {
  title: string;
  children: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="rounded-[12px] border border-[#303030] bg-[#151515] shadow-[0_16px_40px_rgba(0,0,0,0.18)] dark:border-[#303030] dark:bg-[#151515]">
      <div className="border-b border-[#262626] px-4 py-3 dark:border-[#262626]">
        <h2 className={`${MT.sectionLabel} text-[#f5f7fb] dark:text-[#f5f7fb]`}>{title}</h2>
        {subtitle ? <div className="mt-1 text-[12px] leading-5 text-[#9fb1bf] dark:text-[#9fb1bf]">{subtitle}</div> : null}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

function SectionTabs({
  active,
  onChange,
}: {
  active: InstrumentSectionKey;
  onChange: (next: InstrumentSectionKey) => void;
}) {
  return (
    <div className="max-w-full overflow-hidden rounded-[12px] border border-[#2f3742] bg-[#10161e] p-1.5 dark:border-[#2f3742] dark:bg-[#10161e]">
      <div className="flex max-w-full flex-wrap gap-1.5" role="tablist" aria-label="Instrument sections">
        {INSTRUMENT_SECTIONS.map((section) => (
          <button
            key={section.id}
            type="button"
            role="tab"
            aria-selected={active === section.id}
            className={cn(
              `${MT.actionSm} min-h-10 max-w-full rounded-[8px] border px-3 transition-colors`,
              active === section.id
                ? "border-[#355a7a] bg-[#111a24] text-[#cfe6ff] shadow-[inset_0_0_0_1px_rgba(142,164,186,0.16)] dark:border-[#355a7a] dark:bg-[#111a24] dark:text-[#cfe6ff]"
                : "border-transparent bg-transparent text-[#aeb7c5] hover:border-[#303a45] hover:bg-[#151515] hover:text-white dark:text-[#aeb7c5] dark:hover:border-[#303a45] dark:hover:bg-[#151515] dark:hover:text-white"
            )}
            onClick={() => onChange(section.id)}
          >
            {section.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function TabPanel({
  id,
  active,
  children,
}: {
  id: InstrumentSectionKey;
  active: InstrumentSectionKey;
  children: React.ReactNode;
}) {
  return (
    <div role="tabpanel" hidden={active !== id}>
      {children}
    </div>
  );
}

function TabContentDisclosure({
  id,
  label,
  activeSection,
  children,
}: {
  id: InstrumentSectionKey;
  label: string;
  activeSection: InstrumentSectionKey;
  children: React.ReactNode;
}) {
  return (
    <details
      data-testid={`instrument-tab-details-${id}`}
      open={id !== "overview" && activeSection === id}
      className="min-w-0 rounded-xl border border-[#303a45] bg-[#10151c]"
    >
      <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-[#cfe6ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8bb7a] [&::-webkit-details-marker]:hidden">
        {label}
      </summary>
      <div className="min-w-0 border-t border-[#303a45] p-4 [overflow-wrap:anywhere]">{children}</div>
    </details>
  );
}

function isTelemetryVm(vm: unknown): vm is TelemetryViewModel {
  return !!vm && typeof vm === "object" && "readout" in vm && !!(vm as { readout?: unknown }).readout;
}

function missingRootMap(): PresentOrMissing<RootMapVM> {
  return { kind: "missing", missing: "not_emitted", note: "rootMap" };
}

function missingSoundRoots(): PresentOrMissing<SoundRootsVM> {
  return { kind: "missing", missing: "not_emitted", note: "soundRoots" };
}

function normalizePanelMissingState(
  missing: MissingState
): "not_emitted" | "malformed" | "unknown" {
  return missing === "none" ? "not_emitted" : missing;
}

function resonancePanelProfile(
  value: PresentOrMissing<ResonanceProfileV1VM> | undefined
):
  | { kind: "present"; value: ResonanceProfileV1VM }
  | { kind: "missing"; missing: "not_emitted" | "malformed" | "unknown"; note?: string } {
  if (!value) {
    return { kind: "missing", missing: "not_emitted", note: "resonanceProfileV1" };
  }
  if (value.kind === "present") return value;
  return {
    kind: "missing",
    missing: normalizePanelMissingState(value.missing),
    note: value.note,
  };
}

function soundRootsPanelValue(
  value: PresentOrMissing<SoundRootsVM> | undefined
):
  | { kind: "present"; value: SoundRootsVM }
  | { kind: "missing"; missing: "not_emitted" | "malformed" | "unknown"; note?: string } {
  if (!value) {
    return { kind: "missing", missing: "not_emitted", note: "soundRoots" };
  }
  if (value.kind === "present") return value;
  return {
    kind: "missing",
    missing: normalizePanelMissingState(value.missing),
    note: value.note,
  };
}

function rootMapPanelValue(
  value: PresentOrMissing<RootMapVM> | undefined
):
  | { kind: "present"; value: RootMapVM }
  | { kind: "missing"; missing: "not_emitted" | "malformed" | "unknown"; note?: string } {
  if (!value) {
    return { kind: "missing", missing: "not_emitted", note: "rootMap" };
  }
  if (value.kind === "present") return value;
  return {
    kind: "missing",
    missing: normalizePanelMissingState(value.missing),
    note: value.note,
  };
}

export function InstrumentPanel(props: Props) {
  const { toast } = useToast();
  const targetSenseLabel =
    typeof props.targetSenseLabel === "string" &&
    props.targetSenseLabel.trim().length > 0
      ? props.targetSenseLabel
      : null;
  const [activeSection, setActiveSection] = React.useState<InstrumentSectionKey>("overview");
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [candidateRecordsOpen, setCandidateRecordsOpen] = React.useState(false);
  const [candidateNavigation, setCandidateNavigation] = React.useState<{
    candidateId: string;
    requestId: number;
  } | null>(null);
  const [selectedSourceSense, setSelectedSourceSense] = React.useState<Readonly<{
    analysisIdentity: string;
    selection: RuntimeAlbanianSourceSenseSelectionV0_1;
  }> | null>(null);
  const [runtimeFjaloriSource, setRuntimeFjaloriSource] = React.useState<Readonly<{
    analysisIdentity: string;
    response: RuntimeFjaloriSourceResponseV0_1;
  }> | null>(null);

  const inputVm = "vm" in props ? props.vm : undefined;
  const inputPayload = "payload" in props ? props.payload : undefined;

  const vm = React.useMemo(() => {
    if (inputVm) return inputVm;
    return adaptAnalysisToTelemetryVM(inputPayload);
  }, [inputVm, inputPayload]);

  const isValidVm = isTelemetryVm(vm);
  const sourceSenseAnalysisIdentity = isValidVm
    ? JSON.stringify([
        vm.readout.word,
        vm.motivationDiscoveryV0_2?.kind === "present" ? vm.motivationDiscoveryV0_2.value.inputWord : null,
        vm.motivationDiscoveryV0_2?.kind === "present" ? vm.motivationDiscoveryV0_2.value.inputLanguage : null,
        vm.motivationDiscoveryV0_2?.kind === "present" ? vm.motivationDiscoveryV0_2.value.inputProfile : null,
      ])
    : null;
  const selectedSourceSenseForCurrentAnalysis = selectedSourceSense?.analysisIdentity === sourceSenseAnalysisIdentity
    ? selectedSourceSense.selection
    : null;
  const runtimeFjaloriSourceForCurrentAnalysis = runtimeFjaloriSource?.analysisIdentity === sourceSenseAnalysisIdentity
    ? runtimeFjaloriSource.response
    : null;
  const automaticFunctionalReasoning: CurrentWordFunctionalReasoningProjectionV0_1 | null = React.useMemo(() => {
    if (!isValidVm || vm.motivationDiscoveryV0_2?.kind !== "present") return null;
    const discovery = vm.motivationDiscoveryV0_2.value;
    const candidateOnlyOperators = vm.analysisStatusV0_2.kind === "present"
      ? vm.analysisStatusV0_2.value.candidateOnlyOperators
      : [];
    const projection = buildCurrentWordFunctionalReasoningV0_1({
      analyzedWord: vm.readout.word,
      draftTargetWord: vm.readout.word,
      identityMatches: discovery.inputWord === vm.readout.word && sourceSenseAnalysisIdentity !== null,
      language: discovery.inputLanguage,
      variety: discovery.inputProfile,
      exactSourceFacts: discovery.exactLexicalSourceFacts ?? [],
      fjaloriSourceResponse: runtimeFjaloriSourceForCurrentAnalysis,
      candidateOnlyOperators,
    });
    return projection.candidates.length ? projection : null;
  }, [isValidVm, vm, sourceSenseAnalysisIdentity, runtimeFjaloriSourceForCurrentAnalysis]);
  const humanReadingSummary = React.useMemo(() => isValidVm
    ? buildHumanReadingSummaryV0_1({
        word: vm.readout.word,
        discovery: vm.motivationDiscoveryV0_2,
        functionalReasoning: automaticFunctionalReasoning,
        runtimeSourceResponse: runtimeFjaloriSourceForCurrentAnalysis,
        candidateRows: vm.candidates,
        rootMap: vm.rootMap,
        reviewedOperators: vm.analysisStatusV0_2?.kind === "present"
          ? vm.analysisStatusV0_2.value.reviewedOperators
          : [],
      })
    : null,
  [isValidVm, vm, automaticFunctionalReasoning, runtimeFjaloriSourceForCurrentAnalysis]);
  const handleSourceSenseSelection = (selection: RuntimeAlbanianSourceSenseSelectionV0_1 | null) => {
    if (!selection || !sourceSenseAnalysisIdentity) {
      setSelectedSourceSense(null);
      return;
    }
    setSelectedSourceSense({ analysisIdentity: sourceSenseAnalysisIdentity, selection });
  };
  const handleRuntimeFjaloriSourceResponse = React.useCallback((response: RuntimeFjaloriSourceResponseV0_1) => {
    if (!sourceSenseAnalysisIdentity) {
      setRuntimeFjaloriSource(null);
      return;
    }
    setRuntimeFjaloriSource({ analysisIdentity: sourceSenseAnalysisIdentity, response });
  }, [sourceSenseAnalysisIdentity]);

  React.useEffect(() => {
    setSelectedSourceSense((current) =>
      current && current.analysisIdentity !== sourceSenseAnalysisIdentity ? null : current,
    );
  }, [sourceSenseAnalysisIdentity]);
  React.useEffect(() => {
    setRuntimeFjaloriSource((current) =>
      current && current.analysisIdentity !== sourceSenseAnalysisIdentity ? null : current,
    );
  }, [sourceSenseAnalysisIdentity]);

  const structuralInput = props.wordForMask ?? (isValidVm ? vm.readout?.word : "");
  const albanianStructuralEvidence = React.useMemo(
    () => adaptAlbanianStructuralEvidenceToVMV0_1(structuralInput),
    [structuralInput],
  );

  const analysisStatusForUi = isValidVm
    ? vm.analysisStatusV0_2
    : undefined;
  const exploration = isValidVm ? vm.automaticFunctionalExplorationV0_1 : undefined;
  const hasNativeAlbanianReading = isValidVm &&
    vm.motivationDiscoveryV0_2?.kind === "present" &&
    Boolean(
      vm.motivationDiscoveryV0_2.value.albanianLexicalReading?.wholeWordContext ||
      vm.motivationDiscoveryV0_2.value.albanianLexicalReading?.generalizedFunctionalDiscovery?.result.alternatives.length ||
      vm.motivationDiscoveryV0_2.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.alternatives.length ||
      vm.motivationDiscoveryV0_2.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.contributionInvestigations?.length ||
      vm.motivationDiscoveryV0_2.value.albanianLexicalReading?.recursiveFunctionalEmbryoDiscovery?.result.integratedFunctionalReasoning?.partialInvestigations?.length ||
      vm.motivationDiscoveryV0_2.value.albanianLexicalReading?.independentFunctionalComposition ||
      vm.motivationDiscoveryV0_2.value.albanianLexicalReading?.nativeDomainToAgent ||
      vm.motivationDiscoveryV0_2.value.albanianLexicalReading?.nativeCognitiveStateToContent ||
      vm.motivationDiscoveryV0_2.value.albanianLexicalReading?.nativeSeparativeEventToState,
    );
  const primaryNullStatus =
    isValidVm &&
    analysisStatusForUi?.kind === "present" &&
    analysisStatusForUi.value.status ===
      "null_no_supported_candidate"
      ? analysisStatusForUi
      : null;

  const primaryAnalysisStatus =
    isValidVm &&
    analysisStatusForUi?.kind === "present"
      ? analysisStatusForUi
      : null;

  React.useEffect(() => {
    if (primaryNullStatus) {
      setActiveSection("overview");
    }
  }, [primaryNullStatus]);

  React.useEffect(() => {
    setCandidateRecordsOpen(false);
    setCandidateNavigation(null);
  }, [vm]);

  function handleViewCandidateRecord(candidateId: string) {
    if (!candidateId.trim()) return;

    setCandidateNavigation((current) => ({
      candidateId,
      requestId: (current?.requestId ?? 0) + 1,
    }));
    setCandidateRecordsOpen(true);
    setActiveSection("candidates");
  }

  const lightMap = React.useMemo(() => {
    try {
      // VM-only for v0.1 (taxonomy scaffold)
      return buildRootLightMapV01(vm);
    } catch {
      return null;
    }
  }, [vm]);

  const ledgerModel = React.useMemo(() => {
    if (!isValidVm) return null;
    return buildEvidenceLedgerModelFromVM(vm);
  }, [isValidVm, vm]);

  const candidateRows = React.useMemo(() => {
    if (!isValidVm) return null;
    return buildCandidateRowsFromVM(vm);
  }, [isValidVm, vm]);

  const crossLanguageSourceWitnesses = React.useMemo(() => {
    if (!isValidVm || !Array.isArray(vm.candidates)) return [];
    const records = new Map<string, GenericFunctionalWitnessV1>();
    for (const candidate of vm.candidates) {
      const projection = candidate.genericFunctionalWitnessRuntimeProjectionV1;
      if (projection?.kind !== "present" || projection.value.targetWord !== vm.readout.word) continue;
      for (const witness of projection.value.discovery.matches) records.set(witness.witnessId, witness);
    }
    return [...records.values()];
  }, [isValidVm, vm]);

  async function copyText(label: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      toast({ title: 'Copied', description: label });
    } catch {
      toast({ title: 'Copy failed', description: 'Clipboard not available.', variant: 'destructive' });
    }
  }

  function downloadEvidencePackage() {
    const projected = buildEvidencePackageExportV0_2(vm, ledgerModel ?? undefined);
    if (!projected.ok) {
      toast({
        title: "Download failed",
        description: "The durable evidence package could not be built.",
        variant: "destructive",
      });
      return;
    }

    const serialized = serializeEvidencePackageExportV0_2(projected.value);
    if (!serialized.ok) {
      toast({
        title: "Download failed",
        description: "The durable evidence package could not be serialized.",
        variant: "destructive",
      });
      return;
    }

    const filenameWord = (normalizedWord || vm.readout.word)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "analysis";
    downloadText(`open-instrument-evidence-package-${filenameWord}.json`, serialized.value, "application/json");
  }

  const evidenceSummaryText = React.useMemo(() => {
    if (!isValidVm) return "";
    return buildEvidenceSummaryTextFromVM(vm, { ledgerModel, candidateRows });
  }, [candidateRows, isValidVm, ledgerModel, vm]);

  const resonanceProfileForPanel = React.useMemo(
    () => resonancePanelProfile(isValidVm ? vm.resonanceProfileV1 : undefined),
    [isValidVm, vm]
  );

  const soundRootsForPanel = React.useMemo(
    () => soundRootsPanelValue(isValidVm ? vm.soundRoots : undefined),
    [isValidVm, vm]
  );

  const rootMapForPanel = React.useMemo(
    () => rootMapPanelValue(isValidVm ? vm.rootMap : undefined),
    [isValidVm, vm]
  );

  const engineVersion =
    isValidVm && vm.readout.engineVersion.kind === "present"
      ? vm.readout.engineVersion.value
      : undefined;

    const normalizedWord =
  isValidVm && vm.readout.normalizedWord && vm.readout.normalizedWord.kind === "present"
    ? vm.readout.normalizedWord.value
    : "";

  const rawPretty = React.useMemo(() => {
    // Only pretty-print the raw payload when it is actually provided.
    // If the caller passes VM-only, Raw JSON is explicitly "not available".
    if (!inputPayload) return null;
    try {
      return toPrettyJson(inputPayload);
    } catch {
      return null;
    }
  }, [inputPayload]);

  const handleCopyFullJson =
    props.onCopyFullJson
      ? () => void props.onCopyFullJson!()
      : inputPayload
        ? () => void copyText("Full JSON copied.", toPrettyJson(inputPayload))
        : undefined;

  if (!isValidVm) {
    return (
      <div className="rounded-lg border border-red-500/40 bg-red-950/20 p-4 text-sm">
        <div className="font-semibold text-red-200">
          InstrumentPanel blocked: invalid Telemetry VM
        </div>
        <div className="mt-2 text-red-100/90">
          Fail-visible guard. The panel refused to render because the Telemetry VM shape is invalid.
          Fix the VM adapter or payload wiring (do not silence this).
        </div>
      </div>
    );
  }

  const modeText = pomValue(vm.readout?.mode);
  const readout = isValidVm ? vm.readout : null;
  const pathText = voicePathValue(readout?.voicePath);
  const surfaceVoicePath: PresentOrMissing<Vowel[]> =
    readout?.voicePathSurface ?? { kind: "missing", missing: "not_emitted", note: "voicePathSurface" };
  const functionalVoicePath: PresentOrMissing<Vowel[]> =
    readout?.voicePathFunctional ?? { kind: "missing", missing: "not_emitted", note: "voicePathFunctional" };

  return (
      <div
        className={cn(
          "space-y-4 rounded-[14px] border p-4 shadow-[0_16px_40px_rgba(0,0,0,0.24)] transition-colors sm:p-5",
          "max-w-full overflow-hidden",
          isDarkMode
            ? "dark border-[#2f3742] bg-[#13171d] text-[#f5f7fb]"
            : "border-[#d5d5d5] bg-[#f5f5f5] text-[#111111]"
        )}
        data-testid="open-instrument-shell"
      >
        {props.debug ? (
          <section
            aria-label="InstrumentPanel debug"
            className="mb-4 rounded-[10px] border border-emerald-400/40 bg-black/35 p-3 text-xs text-emerald-100 shadow-[0_10px_30px_rgba(0,0,0,0.22)]"
          >
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide">
                InstrumentPanel ACTIVE
              </span>
              <span className="font-mono text-emerald-300/80">debug telemetry</span>
            </div>
            <div className="grid gap-1 break-all font-mono text-emerald-200/90 sm:grid-cols-2 lg:grid-cols-3">
              <div>word: {safeText(vm.readout?.word)}</div>
              <div>engine: {safeText(engineVersion ?? "not_emitted")}</div>
              <div>mode: {safeText(modeText)}</div>
              <div>vowelPath: {safeText(pathText)}</div>
              <div>signals: {fmt(vm.readout.counts.signals)}</div>
            </div>
          </section>
        ) : null}

        <div className="rounded-[12px] border border-[#2c3540] bg-[#10161e] p-4 dark:border-[#2c3540] dark:bg-[#10161e] sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className={`${MT.fieldLabel} text-[11px] text-[#8ea4ba]`}>
                Word
              </div>

              <div
                data-testid="instrument-word"
                className="mt-2 break-words text-[30px] font-semibold leading-tight text-[#f5f7fb] sm:text-[36px]"
              >
                {String(vm.readout.word ?? "not emitted")}
              </div>

              {normalizedWord &&
              normalizedWord !==
                String(vm.readout.word ?? "")
                  .trim()
                  .toLowerCase() ? (
                <div className="mt-2 font-mono text-[12px] text-[#8ea4ba]">
                  {`normalized: ${normalizedWord}`}
                </div>
              ) : null}

              {targetSenseLabel ? (
                <div
                  data-testid="instrument-target-sense"
                  className="mt-3 max-w-3xl break-words text-sm leading-6 text-[#c5ced8]"
                >
                  <span className="font-semibold text-[#8ea4ba]">
                    Intended sense (request context):
                  </span>{" "}
                  <span>{targetSenseLabel}</span>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              aria-pressed={isDarkMode}
              className={`${MT.actionSm} inline-flex min-h-9 shrink-0 items-center gap-2 rounded-[8px] border border-[#303a45] bg-[#151515] px-3 text-[#c6d0dc] transition hover:border-[#4d5f72] hover:text-white`}
              onClick={() => setIsDarkMode((next) => !next)}
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
              {isDarkMode ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </div>

        {hasNativeAlbanianReading || exploration ? (
          <div data-testid="primary-reading-scroll-target" className="min-w-0 scroll-mt-24 [overflow-wrap:anywhere] sm:scroll-mt-0">
            <PrimaryAlbanianReadingCardV0_1
              discovery={vm.motivationDiscoveryV0_2}
              analysisStatus={analysisStatusForUi}
              exploration={exploration}
            />
          </div>
        ) : null}
        {humanReadingSummary ? <HumanReadingSummaryCardV0_1 summary={humanReadingSummary} /> : null}

        <SectionTabs
          active={activeSection}
          onChange={setActiveSection}
        />

        <div className="space-y-4">
          <TabPanel id="overview" active={activeSection}>
            <div className="min-w-0 space-y-4 [overflow-wrap:anywhere]">
              {props.onMobileComposerJump ? (
                <button
                  type="button"
                  data-testid="mobile-composer-jump"
                  onClick={props.onMobileComposerJump}
                  className="inline-flex min-h-10 w-full items-center justify-center rounded-lg border border-[#355a7a] bg-[#111a24] px-3 text-sm font-semibold text-[#cfe6ff] sm:hidden"
                >
                  Analyze another word
                </button>
              ) : null}
              <TabContentDisclosure id="overview" activeSection={activeSection} label="Technical source and analysis details">
              <div className="space-y-4">
              {!hasNativeAlbanianReading && !exploration ? (
                <div
                  data-testid="primary-reading-scroll-target"
                  className="scroll-mt-24 sm:scroll-mt-0"
                >
                  <PrimaryAlbanianReadingCardV0_1
                    discovery={vm.motivationDiscoveryV0_2}
                    analysisStatus={analysisStatusForUi}
                  />
                </div>
              ) : null}

              <SpokenPronunciationOverviewCardV0_1 readout={vm.readout} />

              <SpokenResultCompositionSummaryV0_1 readout={vm.readout} />

              <MotivationDiscoveryCardV0_1
                discovery={vm.motivationDiscoveryV0_2}
                interpretation={vm.functionalMotivationInterpretationV0_3}
                functionalReasoning={automaticFunctionalReasoning}
                onAnalyzeAlbanianSourceRecord={props.onAnalyzeAlbanianSourceRecord}
                onSelectSourceSenseForMotivation={handleSourceSenseSelection}
                onRuntimeSourceResponse={handleRuntimeFjaloriSourceResponse}
                sourceRecordSelectionDisabled={props.sourceRecordSelectionDisabled}
              />

              {primaryNullStatus ? (
                <AnalysisStatusCardV0_1
                  status={primaryNullStatus}
                  scopeLabel="Canonical candidate / reviewed evidence status"
                />
              ) : primaryAnalysisStatus ? (
                <AnalysisStatusCardV0_1
                  status={primaryAnalysisStatus}
                  variant="primary"
                  scopeLabel="Canonical candidate / reviewed evidence status"
                />
              ) : null}

              <PrimaryReadingOrientationCardV0_1 vm={vm} />

              {albanianStructuralEvidence ? (
                <AlbanianStructuralEvidenceCardV0_1
                  evidence={albanianStructuralEvidence}
                />
              ) : null}

              <DoctrineReadingCard doctrineReading={vm.doctrineReading} />

              <EmbryoExpansionContextCardV0_1
                vm={vm}
                onViewCandidateRecord={handleViewCandidateRecord}
                showPrimaryEvidence
              />

              <VowelPathTimeline
                detected={vm.readout.voicePath}
                surface={surfaceVoicePath}
                functional={functionalVoicePath}
                delta={vm.readout.voicePathDelta}
                normalizationSteps={vm.evidence?.normalizationSteps}
              />

              <details
                data-testid="deterministic-details"
                className="rounded-xl border border-[#303a45] bg-[#10151c]"
              >
                <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-[#c6d0dc] [&::-webkit-details-marker]:hidden">
                  Deterministic details
                </summary>

                <div className="border-t border-[#303a45] p-4">
                  <ReadoutCard
                    readout={vm.readout}
                    onCopySummary={() =>
                      void copyText(
                        "Summary copied.",
                        evidenceSummaryText,
                      )
                    }
                    onCopyFullJson={
                      handleCopyFullJson
                    }
                  />
                </div>
              </details>
              </div>
              </TabContentDisclosure>
            </div>
          </TabPanel>

          <TabPanel id="my-interpretation" active={activeSection}>
            <TabContentDisclosure id="my-interpretation" activeSection={activeSection} label="Open interpretation tools">
            <div className="space-y-4">
              <SingleWordMotivationWorkbenchV0_1
                key={vm.readout.word}
                initialTargetWord={vm.readout.word}
                currentWordEvidence={isValidVm
                  ? {
                      analyzedWord: vm.readout.word,
                      discovery: vm.motivationDiscoveryV0_2,
                      sourceWitnesses: crossLanguageSourceWitnesses,
                    }
                  : undefined}
                selectedSourceSense={selectedSourceSenseForCurrentAnalysis}
                runtimeFjaloriSourceResponse={runtimeFjaloriSourceForCurrentAnalysis}
              />
            </div>
            </TabContentDisclosure>
          </TabPanel>

          <TabPanel id="evidence" active={activeSection}>
            <TabContentDisclosure id="evidence" activeSection={activeSection} label="View evidence records and exports">
            <div className="grid min-w-0 gap-4 xl:grid-cols-12">
              <div className="min-w-0 space-y-4 xl:col-span-5">
                <EvidenceTraceCard
                  readout={vm.readout}
                  ledgerModel={ledgerModel}
                  candidateRows={candidateRows}
                  rootMap={vm.rootMap}
                />
                <EvidencePackageCard
                  engineVersion={engineVersion ?? null}
                  onCopyEvidenceSummary={() => {
                    void copyText("Evidence summary copied.", evidenceSummaryText);
                  }}
                  onCopyEvidencePackage={() => {
                    const pkg = buildEvidencePackageFromVM(vm, { ledgerModel });
                    void copyText("Evidence package copied.", toPrettyJson(pkg));
                  }}
                  onDownloadEvidencePackage={downloadEvidencePackage}
                />
              </div>
              <div className="min-w-0 space-y-4 xl:col-span-7">
                {ledgerModel ? <EvidenceLedgerCard model={ledgerModel} engineVersion={engineVersion} /> : null}
                <CountsRatiosCard readout={vm.readout} engineVersion={engineVersion} />
              </div>
            </div>
            </TabContentDisclosure>
          </TabPanel>

          <TabPanel id="candidates" active={activeSection}>
            <TabContentDisclosure id="candidates" activeSection={activeSection} label="View candidates and source records">
            <div className="space-y-4">
              <EmbryoExpansionContextCardV0_1
                vm={vm}
              />

              {candidateRows ? (
                <details
                  open={candidateRecordsOpen}
                  onToggle={(event) => setCandidateRecordsOpen(event.currentTarget.open)}
                  className="rounded-xl border border-[#303a45] bg-[#10151c]"
                >
                  <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-[#c6d0dc] [&::-webkit-details-marker]:hidden">
                    All candidate records
                  </summary>

                  <div className="border-t border-[#303a45] p-4">
                    <CandidatesAccordion
                      rows={candidateRows}
                      targetCandidateId={candidateNavigation?.candidateId}
                      targetRequestId={candidateNavigation?.requestId ?? null}
                    />
                  </div>
                </details>
              ) : null}
            </div>
            </TabContentDisclosure>
          </TabPanel>

          <TabPanel id="roots" active={activeSection}>
            <TabContentDisclosure id="roots" activeSection={activeSection} label="View roots, structure, and meaning tools">
            <div className="grid min-w-0 gap-4 xl:grid-cols-12">
              <div className="min-w-0 space-y-4 xl:col-span-5">
                <VowelPathTimeline
                  detected={vm.readout.voicePath}
                  surface={surfaceVoicePath}
                  functional={functionalVoicePath}
                  delta={vm.readout.voicePathDelta}
                />
                {(() => {
                  const spectrum = vm.readout.sevenPrinciplesSpectrum ?? null;
                  return spectrum ? <SevenPrinciplesSpectrumCard spectrum={spectrum} /> : null;
                })()}
                <ResonancePanelV01 resonanceProfileV1={resonanceProfileForPanel} />
              </div>
              <div className="min-w-0 space-y-4 xl:col-span-7">
                <div data-testid="roots-meaning-reading">
                  <ShellSection
                    title="Structure"
                    subtitle="Written and spoken paths from this analysis."
                  >
                    <MeaningPanel vm={vm} />
                  </ShellSection>
                </div>

                <WorldLanguageTreeCard lightMap={lightMap} />
                <SoundRootsCard
                  soundRoots={soundRootsForPanel}
                  word={String(vm.readout.word ?? "")}
                  normalizedWord={normalizedWord}
                />
                <RootMapCard
                  rootMap={rootMapForPanel}
                  word={String(vm.readout.word ?? "")}
                  normalizedWord={normalizedWord}
                />
              </div>
            </div>
            </TabContentDisclosure>
          </TabPanel>

          <TabPanel id="advanced" active={activeSection}>
            <TabContentDisclosure id="advanced" activeSection={activeSection} label="Open technical and diagnostic tools">
            <div className="grid gap-4 xl:grid-cols-12">
              <div className="space-y-4 xl:col-span-5">
                <div data-testid="advanced-boundary">
                  <HonestContractCard />
                </div>

                {!primaryNullStatus ? (
                  <AnalysisStatusCardV0_1
                    status={
                      analysisStatusForUi ?? {
                        kind: "missing",
                        missing: "not_emitted",
                        note: "analysisStatusV0_2",
                      }
                    }
                  />
                ) : null}

                <MaskCarrierCard
                  word={String(
                    props.wordForMask ??
                      vm.readout?.word ??
                      "",
                  ).trim()}
                  ipa={props.carrierIpa}
                />

                <OracleProposeWithEngineOracleCardV01
                  word={String(
                    vm.readout.word ?? "",
                  ).trim()}
                  mode={
                    vm.readout.mode &&
                    vm.readout.mode.kind ===
                      "present" &&
                    vm.readout.mode.value ===
                      "open"
                      ? "open"
                      : "strict"
                  }
                  onCopy={copyText}
                />

                <ToolBoundaryCard />
              </div>

              <div className="space-y-4 xl:col-span-7">
                {candidateRows ? (
                  <DeepRootHeartGateSummaryCard
                    rows={candidateRows as any}
                  />
                ) : null}

                <OriginClaimGatesCard
                  gates={vm.originClaimGates}
                />

                <OriginClaimCard
                  originClaim={
                    vm.originClaim?.kind ===
                    "present"
                      ? vm.originClaim.value
                      : null
                  }
                />

                <RawJsonCard
                  pretty={rawPretty}
                  onCopyFullJson={
                    handleCopyFullJson
                  }
                  engineVersion={
                    engineVersion ?? null
                  }
                />
              </div>
            </div>
            </TabContentDisclosure>
          </TabPanel>
        </div>
      </div>
    );
  }
