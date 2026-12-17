import React, { useEffect, useRef, useState } from 'react';
import {
  PREPROCESSING_STAGES,
  SAMPLE_IMAGES,
  ScreeningReport,
} from '../data/agrosafeData';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FolderOpen,
  Play,
  RotateCcw,
  Upload,
} from 'lucide-react';

interface InteractiveSimulatorProps {
  onSaveReport: (report: ScreeningReport) => void;
  onViewInResults: (reportId: string) => void;
}

type SamplePresetId = 'uv-bgyf' | 'clean-white' | 'mixed-defects' | 'uploaded';
type ImagingMode = 'uv' | 'white';

const SCAN_STAGES = [
  'Verifying Hall-effect drawer interlock & 0-lux chamber seal',
  'Energizing 365 nm UV-A / 5000K illumination ring (350 ms stabilize)',
  'Capturing uncompressed 12 MP CMOS frame through >400 nm barrier',
  'Preprocessing: cropping ROI, removing tray background, normalizing contrast',
  'Segmenting maize kernels & extracting spatial-spectral features',
  'Running illustrative CNN classification & generating triage indicator',
];

export const InteractiveSimulator: React.FC<InteractiveSimulatorProps> = ({
  onSaveReport,
  onViewInResults,
}) => {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(true);
  const [samplePreset, setSamplePreset] = useState<SamplePresetId>('uv-bgyf');
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>('');
  const [imagingMode, setImagingMode] = useState<ImagingMode>('uv');
  const [district, setDistrict] = useState<string>('Masindi');
  const [coopName, setCoopName] = useState<string>('Kiryandongo-Masindi Growers Coop');
  const [offlineMode, setOfflineMode] = useState<boolean>(false);

  const [scanning, setScanning] = useState<boolean>(false);
  const [scanStageIdx, setScanStageIdx] = useState<number>(-1);
  const [prepVisualIdx, setPrepVisualIdx] = useState<number>(0);
  const [generatedReport, setGeneratedReport] = useState<ScreeningReport | null>(null);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  const activeImageSrc =
    samplePreset === 'uploaded' && uploadedUrl
      ? uploadedUrl
      : samplePreset === 'uv-bgyf'
      ? SAMPLE_IMAGES.uvFluorescence
      : samplePreset === 'mixed-defects'
      ? SAMPLE_IMAGES.physicalDefects
      : SAMPLE_IMAGES.healthyWhite;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedUrl(reader.result);
        setUploadedName(file.name);
        setSamplePreset('uploaded');
        setGeneratedReport(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const buildSimulatedReport = (): ScreeningReport => {
    const id = `rep-sim-${Date.now()}`;
    const sampleCode = `AGS-DEMO-${district.slice(0, 3).toUpperCase()}-${String(
      Math.floor(100 + Math.random() * 899)
    )}`;
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' · ') + ' UTC (Simulated)';

    let indicator: ScreeningReport['aflatoxinIndicator'] =
      'Inconclusive result: further laboratory testing required';
    let grainObs = '';
    let nextAction = '';

    if (samplePreset === 'uploaded') {
      indicator = 'Inconclusive result: further laboratory testing required';
      grainObs = `User-uploaded image ("${uploadedName || 'custom-photo'}") processed for workflow demonstration only. Uncontrolled ambient lighting prevents calibrated optical scoring.`;
      nextAction =
        'Uploaded photographs are NOT screened for actual aflatoxin contamination. Real testing requires standardized 365 nm chamber capture and laboratory HPLC/ELISA confirmation.';
    } else if (imagingMode === 'white') {
      if (samplePreset === 'mixed-defects') {
        indicator = 'Inconclusive result: further laboratory testing required';
        grainObs =
          'White-light inspection (5000K) detected elevated broken kernels (~6.4%), discolouration (~10.8%), insect bore holes (~4.1%), and shrivelled grains (~5.2%).';
        nextAction =
          'Sort out physically damaged/discoloured kernels and run a paired 365 nm UV chamber pre-screen, followed by accredited laboratory ELISA/HPLC testing.';
      } else {
        indicator = 'Inconclusive result: further laboratory testing required';
        grainObs =
          'White-light inspection (5000K) shows uniform kernel morphology with minimal visible defects (< 2.5%).';
        nextAction =
          'White-light inspection alone evaluates physical defects only and cannot screen for fungal fluorescence. Run 365 nm UV mode and verify critical lots via HPLC/ELISA.';
      }
    } else {
      // UV Fluorescence mode with calibration samples
      if (samplePreset === 'uv-bgyf') {
        indicator = 'Potential contamination indicators detected';
        grainObs =
          'Localized bright greenish-yellow fluorescence (BGYF) clusters observed across multiple kernels on calibration tray (demonstration sample).';
        nextAction =
          'Quarantine lot from clean food-grade maize. Submit a homogenized composite sample to an accredited Ugandan laboratory (UNBS / Makerere / NARO) for quantitative HPLC or ELISA assay.';
      } else if (samplePreset === 'mixed-defects') {
        indicator = 'Inconclusive result: further laboratory testing required';
        grainObs =
          'High physical defect density (broken endosperm & dark pericarp) produces mixed scatter under simulated UV excitation.';
        nextAction =
          'Re-screen intact kernels, verify moisture content (< 13.5%), and refer subsample to reference laboratory for ELISA/HPLC verification.';
      } else {
        indicator = 'No significant indicators detected in this screening';
        grainObs =
          'Calibration clean maize lot exhibits minimal localized fluorescence hotspots under simulated 365 nm excitation.';
        nextAction =
          'Continue dry hermetic storage (< 13.5% moisture). Remember: absence of surface fluorescence indicators does not certify food safety without periodic laboratory validation.';
      }
    }

    return {
      id,
      sampleId: sampleCode,
      farmerOrCoop: coopName.trim() || 'Demonstration Cooperative Sample',
      district,
      testingDate: nowStr,
      imagingMode:
        imagingMode === 'uv'
          ? 'UV Fluorescence (365 nm)'
          : 'White-Light Inspection',
      imageCaptureStatus: offlineMode
        ? 'Captured & encrypted in local offline SQLite buffer (pending sync)'
        : 'Captured in simulated chamber & synced to cloud pipeline',
      screeningStatus: 'Simulated Prototype Workflow Complete (Demonstration Data)',
      grainQualityObservations: grainObs,
      aflatoxinIndicator: indicator,
      labConfirmationStatus: 'Required — Simulated output only; not lab-validated',
      recommendedAction: nextAction,
      isSimulatedDemo: true,
    };
  };

  const handleStartScan = () => {
    clearTimers();
    setSavedNotice(false);
    setGeneratedReport(null);
    setDrawerOpen(false); // Automatically close drawer for chamber interlock
    setScanning(true);
    setScanStageIdx(0);
    setPrepVisualIdx(0);

    SCAN_STAGES.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setScanStageIdx(idx);
        if (idx >= 3) {
          setPrepVisualIdx(Math.min(5, (idx - 3) * 2 + 1));
        }
        if (idx === SCAN_STAGES.length - 1) {
          const doneTimer = window.setTimeout(() => {
            setScanning(false);
            const report = buildSimulatedReport();
            setGeneratedReport(report);
          }, 700);
          timersRef.current.push(doneTimer);
        }
      }, idx * 650);
      timersRef.current.push(t);
    });
  };

  const handleReset = () => {
    clearTimers();
    setScanning(false);
    setScanStageIdx(-1);
    setPrepVisualIdx(0);
    setGeneratedReport(null);
    setSavedNotice(false);
    setDrawerOpen(true);
  };

  const handleDownloadDemoReport = () => {
    if (!generatedReport) return;
    const text = [
      'AGROSAFE AI — PROTOTYPE SIMULATION REPORT (DEMONSTRATION ONLY)',
      '==============================================================',
      `Sample ID          : ${generatedReport.sampleId}`,
      `Cooperative/Farmer : ${generatedReport.farmerOrCoop}`,
      `District           : ${generatedReport.district}, Uganda`,
      `Date               : ${generatedReport.testingDate}`,
      `Imaging Mode       : ${generatedReport.imagingMode}`,
      `Capture Status     : ${generatedReport.imageCaptureStatus}`,
      `Observations       : ${generatedReport.grainQualityObservations}`,
      `Indicator          : ${generatedReport.aflatoxinIndicator}`,
      `Lab Confirmation   : ${generatedReport.labConfirmationStatus}`,
      `Recommended Action : ${generatedReport.recommendedAction}`,
      '',
      'DISCLAIMER: Simulated prototype workflow only. Optical screening and',
      'uploaded photographs do not measure or confirm actual aflatoxin levels.',
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generatedReport.sampleId.toLowerCase()}-sim-report.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      id="interactive-simulator"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs"
    >
      {/* Simulator Top Banner */}
      <div className="bg-[#0F3D2E] text-white px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono text-[#D4A843]">
            Section 09 · Interactive Engineering Prototype Bench
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold">
            Portable Screening Workflow Simulator
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl">
            Operate the sample drawer, select a calibration sample or upload a maize photo, choose UV or white-light inspection, and watch the simulated preprocessing and reporting pipeline.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setDrawerOpen((d) => !d)}
            disabled={scanning}
            className="px-3.5 py-2 text-xs font-semibold rounded-md bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            <FolderOpen className="w-3.5 h-3.5 inline mr-1.5" />
            {drawerOpen ? 'Close Sample Drawer' : 'Open Sample Drawer'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 text-xs font-medium rounded-md bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 inline mr-1" />
            Reset
          </button>
        </div>
      </div>

      {/* Explicit Scientific Disclaimer Strip */}
      <div className="bg-[#F9F3E3] border-b border-[#D4A843]/40 px-6 py-2.5 flex items-center gap-2.5 text-xs text-[#785412]">
        <AlertCircle className="w-4 h-4 shrink-0" />
        <span>
          <strong>Demonstration Simulation Notice:</strong> Because physical hardware and trained laboratory CNN weights are in development, this simulator demonstrates the imaging and triage workflow using illustrative data. Uploaded photos are not analysed for actual aflatoxin contamination.
        </span>
      </div>

      {/* Main Simulator 12-Col Bench */}
      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls Column (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Step 1: Sample Selection / Upload */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-[#0F3D2E]">
                1. Load Maize Sample into Tray
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                Drawer: {drawerOpen ? 'OPEN' : 'LOCKED'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(
                [
                  { id: 'uv-bgyf', label: 'UV BGYF Demo' },
                  { id: 'clean-white', label: 'Clean Maize Demo' },
                  { id: 'mixed-defects', label: 'Defects Demo' },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  disabled={scanning}
                  onClick={() => {
                    setSamplePreset(preset.id);
                    if (preset.id === 'uv-bgyf') setImagingMode('uv');
                    if (preset.id === 'mixed-defects') setImagingMode('white');
                    setGeneratedReport(null);
                  }}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer disabled:opacity-50 ${
                    samplePreset === preset.id
                      ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                      : 'bg-[#F6F8F7] text-slate-700 border-slate-200 hover:border-[#14533C]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* File Upload */}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={scanning}
                onClick={() => fileInputRef.current?.click()}
                className={`w-full px-3.5 py-2.5 text-xs font-medium rounded-lg border border-dashed transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                  samplePreset === 'uploaded'
                    ? 'bg-[#E7F0EC] border-[#14533C] text-[#0F3D2E]'
                    : 'bg-white border-slate-300 text-slate-600 hover:border-[#14533C] hover:text-[#0F3D2E]'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                {samplePreset === 'uploaded' && uploadedName
                  ? `Uploaded: ${uploadedName} (Workflow Demo Only)`
                  : 'Upload Maize Photograph (Workflow Simulation Only)'}
              </button>
            </div>
          </div>

          {/* Step 2: Imaging Mode */}
          <div className="space-y-2">
            <span className="text-xs font-mono font-semibold text-[#0F3D2E]">
              2. Select Optical Imaging Mode
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={scanning}
                onClick={() => setImagingMode('uv')}
                className={`px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  imagingMode === 'uv'
                    ? 'bg-[#5B21B6] text-white border-[#5B21B6]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                UV Fluorescence (365 nm)
              </button>
              <button
                type="button"
                disabled={scanning}
                onClick={() => setImagingMode('white')}
                className={`px-3 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  imagingMode === 'white'
                    ? 'bg-[#14533C] text-white border-[#14533C]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                White-Light Inspection
              </button>
            </div>
          </div>

          {/* Step 3: Cooperative & Connectivity Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="sim-district" className="text-[11px] font-mono text-slate-500">
                Uganda District
              </label>
              <select
                id="sim-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                disabled={scanning}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-[#0F1F18]"
              >
                {['Masindi', 'Soroti', 'Mityana', 'Iganga', 'Lira'].map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="sim-coop" className="text-[11px] font-mono text-slate-500">
                Farmer / Cooperative
              </label>
              <input
                id="sim-coop"
                type="text"
                value={coopName}
                onChange={(e) => setCoopName(e.target.value)}
                disabled={scanning}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-[#0F1F18]"
              />
            </div>
          </div>

          {/* Offline Field Toggle */}
          <label className="flex items-center justify-between bg-[#F6F8F7] border border-slate-200 rounded-lg px-3.5 py-2.5 cursor-pointer">
            <span className="text-xs text-slate-700">
              Simulate <strong>Offline Field Mode</strong> (Local SQLite Buffer)
            </span>
            <input
              type="checkbox"
              checked={offlineMode}
              onChange={(e) => setOfflineMode(e.target.checked)}
              className="accent-[#14533C] w-4 h-4 cursor-pointer"
            />
          </label>

          {/* START SCAN CTA */}
          <button
            type="button"
            disabled={scanning}
            onClick={handleStartScan}
            className="w-full py-3 px-4 bg-[#14533C] hover:bg-[#0F3D2E] disabled:bg-slate-400 text-white font-display font-bold text-sm rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            {scanning ? 'Scanning & Preprocessing Sample...' : 'START SCAN'}
          </button>
        </div>

        {/* Right Optical Chamber Stage & Live Output (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Simulated Optical Chamber + Live Preprocessing Viewport */}
          <div className="bg-[#091A14] rounded-xl p-5 text-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[#D4A843]">
                OPTICAL CHAMBER VIEWPORT · {imagingMode === 'uv' ? '365 nm UV-A' : '5000K WHITE LED'}
              </span>
              <span className="text-emerald-200">
                {drawerOpen
                  ? 'DRAWER EXTENDED — INTERLOCK OPEN'
                  : scanning
                  ? 'CHAMBER SEALED — ACQUIRING'
                  : 'CHAMBER SEALED — READY'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              {/* Animated Drawer / Tray Camera Preview */}
              <div className="sm:col-span-6 relative aspect-square rounded-lg overflow-hidden border border-white/15 bg-black">
                <div
                  className="w-full h-full transition-transform duration-500 ease-out"
                  style={{
                    transform: drawerOpen
                      ? 'translateY(14%) scale(0.92)'
                      : 'translateY(0%) scale(1)',
                  }}
                >
                  <img
                    src={activeImageSrc}
                    alt="Simulated maize sample inside AgroSafe AI optical tray"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-all duration-300"
                    style={{
                      filter:
                        imagingMode === 'uv' && samplePreset !== 'uv-bgyf'
                          ? 'brightness(0.75) contrast(1.25) hue-rotate(210deg) saturate(1.15)'
                          : prepVisualIdx >= 3
                          ? 'contrast(1.22) brightness(1.06)'
                          : 'none',
                    }}
                  />
                </div>

                {/* Drawer Open Label Overlay */}
                {drawerOpen && (
                  <div className="absolute inset-x-0 bottom-0 bg-black/80 px-3 py-2 text-[11px] font-mono text-[#FCD34D] text-center">
                    Drawer Open — Press START SCAN to latch &amp; scan
                  </div>
                )}

                {/* Animated Laser/Optical Scan Sweep Bar */}
                {scanning && (
                  <div
                    className="absolute inset-x-0 h-1 bg-[#D4A843] shadow-[0_0_14px_#D4A843] transition-transform duration-500"
                    style={{
                      top: `${15 + ((scanStageIdx * 16) % 75)}%`,
                    }}
                  />
                )}

                {/* Post-scan Segmentation Overlay */}
                {generatedReport && imagingMode === 'uv' && samplePreset === 'uv-bgyf' && (
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                    <rect x="13" y="34" width="14" height="14" fill="none" stroke="#A3E635" strokeWidth="1.5" />
                    <rect x="55" y="34" width="15" height="14" fill="none" stroke="#A3E635" strokeWidth="1.5" />
                    <rect x="76" y="57" width="14" height="14" fill="none" stroke="#A3E635" strokeWidth="1.5" />
                  </svg>
                )}
              </div>

              {/* Pipeline Execution Stepper */}
              <div className="sm:col-span-6 space-y-2">
                <div className="text-[11px] font-mono text-slate-300 uppercase tracking-wider">
                  Execution Pipeline
                </div>
                <div className="space-y-1.5">
                  {SCAN_STAGES.map((stageLabel, idx) => {
                    const completed =
                      (!scanning && generatedReport !== null) || scanStageIdx > idx;
                    const active = scanning && scanStageIdx === idx;
                    return (
                      <div
                        key={stageLabel}
                        className={`px-3 py-2 rounded-md text-xs border transition-colors flex items-center gap-2 ${
                          active
                            ? 'bg-[#14533C] border-[#D4A843] text-white'
                            : completed
                            ? 'bg-white/10 border-emerald-500/40 text-emerald-200'
                            : 'bg-white/5 border-white/10 text-slate-400'
                        }`}
                      >
                        <span className="font-mono text-[10px] shrink-0">
                          {completed ? '✓' : active ? '►' : `0${idx + 1}`}
                        </span>
                        <span className="leading-snug">{stageLabel}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Preprocessing Sub-stage Pill */}
                {(scanning || generatedReport) && (
                  <div className="bg-black/40 border border-white/10 rounded-md px-3 py-2 text-[11px] font-mono text-[#D4A843]">
                    Preprocessing Stage: {PREPROCESSING_STAGES[prepVisualIdx]?.name}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Generated Screening Output Card */}
          {generatedReport && (
            <div className="bg-[#F6F8F7] border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <div className="text-[11px] font-mono text-[#9D7320]">
                    SIMULATED SCREENING RESULT · {generatedReport.sampleId}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0F1F18]">
                    {generatedReport.aflatoxinIndicator}
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-500">
                  {generatedReport.district} · {generatedReport.imagingMode}
                </span>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Observations:</strong> {generatedReport.grainQualityObservations}
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Recommended Action:</strong> {generatedReport.recommendedAction}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onSaveReport(generatedReport);
                    setSavedNotice(true);
                  }}
                  disabled={savedNotice}
                  className="px-3.5 py-2 text-xs font-semibold bg-[#0F3D2E] text-white hover:bg-[#14533C] rounded-md cursor-pointer disabled:opacity-70 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {savedNotice ? 'Saved to Results Log' : 'Save to Results Log'}
                </button>

                {savedNotice && (
                  <button
                    type="button"
                    onClick={() => onViewInResults(generatedReport.id)}
                    className="px-3.5 py-2 text-xs font-semibold bg-white border border-[#14533C] text-[#0F3D2E] hover:bg-[#E7F0EC] rounded-md cursor-pointer"
                  >
                    Open in Results Tab
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleDownloadDemoReport}
                  className="px-3.5 py-2 text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-md cursor-pointer flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Report (.txt)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
