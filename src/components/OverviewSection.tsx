import React, { useState } from 'react';
import { SAMPLE_IMAGES, ScreeningReport, TabId } from '../data/agrosafeData';
import { InteractiveSimulator } from './InteractiveSimulator';
import { ArrowRight, Wifi, WifiOff } from 'lucide-react';

interface OverviewSectionProps {
  onSelectTab: (tab: TabId) => void;
  onSaveReport: (report: ScreeningReport) => void;
  onViewInResults: (reportId: string) => void;
}

const ARCH_STAGES = [
  {
    id: 'sample',
    step: '01',
    title: 'Maize Sample',
    layer: 'Field Intake',
    detail: '~50 g composite monolayer loaded into anodized 80 × 80 mm calibration tray.',
  },
  {
    id: 'chamber',
    step: '02',
    title: 'UV Illumination Chamber',
    layer: 'Hardware / Optics',
    detail: 'Hall-interlocked matte-black cavity with 365 nm UV-A & 5000K white LED ring.',
  },
  {
    id: 'camera',
    step: '03',
    title: 'Camera Image Capture',
    layer: 'Hardware / Sensor',
    detail: '12 MP CMOS sensor behind >400 nm long-pass barrier filter via MIPI CSI-2.',
  },
  {
    id: 'preprocess',
    step: '04',
    title: 'Image Preprocessing',
    layer: 'Embedded Software',
    detail: 'Fiducial crop, background mask, bilateral denoise, flat-field normalization, segmentation.',
  },
  {
    id: 'ai',
    step: '05',
    title: 'AI / Computer Vision Model',
    layer: 'Edge / Cloud Inference',
    detail: 'CNN pattern analysis + anomaly scoring; separate white-light defect grading.',
  },
  {
    id: 'cloud',
    step: '06',
    title: 'Cloud Data Processing',
    layer: 'Cloud Backend',
    detail: 'Centralized calibration audit, district surveillance aggregation, lab assay pairing.',
  },
  {
    id: 'results',
    step: '07',
    title: 'Screening Results',
    layer: 'Device Display & API',
    detail: '3-tier triage indicator + physical defect profile + mandatory lab confirmation tag.',
  },
  {
    id: 'report',
    step: '08',
    title: 'Farmer Digital Report',
    layer: 'Cooperative Output',
    detail: 'Traceable sample record exportable for cooperatives, millers, and extension officers.',
  },
];

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  onSelectTab,
  onSaveReport,
  onViewInResults,
}) => {
  const [connectivityMode, setConnectivityMode] = useState<'online' | 'offline'>('online');
  const [activeArchId, setActiveArchId] = useState<string>('chamber');

  const activeStage =
    ARCH_STAGES.find((s) => s.id === activeArchId) || ARCH_STAGES[1];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Executive Engineering Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#9D7320]">
              <span>Engineering Prototype Concept</span>
              <span aria-hidden="true">·</span>
              <span>Target Market: Uganda Maize Value Chain</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1F18] text-balance leading-[1.15]">
              Portable UV Fluorescence &amp; Computer Vision Maize Screening System
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              AgroSafe AI is a proposed portable screening instrument designed to help Ugandan smallholder farmers, cooperatives, and grain traders triage maize lots for potential aflatoxin indicators and visible grain defects before aggregation and storage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-5">
            <div>
              <div className="text-[11px] font-mono text-slate-500">Primary Excitation</div>
              <div className="font-mono text-lg font-bold text-[#0F3D2E] mt-0.5">
                365 nm UV-A
              </div>
              <div className="text-xs text-slate-500">Sealed 0-lux optical chamber</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-500">Secondary Optics</div>
              <div className="font-mono text-lg font-bold text-[#0F3D2E] mt-0.5">
                5000K White LED
              </div>
              <div className="text-xs text-slate-500">Separate visible defect grading</div>
            </div>
            <div>
              <div className="text-[11px] font-mono text-slate-500">Validation Standard</div>
              <div className="font-mono text-lg font-bold text-[#0F3D2E] mt-0.5">
                HPLC / ELISA
              </div>
              <div className="text-xs text-slate-500">Required laboratory ground truth</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onSelectTab('device-design')}
              className="px-4 py-2.5 text-xs sm:text-sm font-semibold bg-[#0F3D2E] hover:bg-[#14533C] text-white rounded-lg transition-colors cursor-pointer flex items-center gap-2"
            >
              Inspect 3D Portable Device
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('interactive-simulator')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2.5 text-xs sm:text-sm font-semibold bg-white border border-slate-300 hover:border-[#14533C] text-[#0F1F18] rounded-lg transition-colors cursor-pointer"
            >
              Jump to Scan Simulator
            </button>
          </div>
        </div>

        {/* Right: Field Context Photo & Problem Statement */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
          <div className="relative h-56 sm:h-64 lg:flex-1 bg-slate-100">
            <img
              src={SAMPLE_IMAGES.ugandaField}
              alt="Maize grain bags inside a smallholder cooperative depot in Uganda"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 space-y-2 border-t border-slate-100">
            <div className="text-xs font-mono text-[#9D7320]">
              Why Uganda · Post-Harvest Food Safety Challenge
            </div>
            <h2 className="font-display text-lg font-bold text-[#0F1F18]">
              Bridging the Gap Between Field Aggregation &amp; Lab Assays
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              In warm, humid post-harvest conditions, <em>Aspergillus</em> fungi can contaminate poorly dried maize with toxic aflatoxins. Because centralized HPLC and ELISA lab testing is costly and distant from rural buying centers, AgroSafe AI proposes an affordable cooperative-level pre-screening device to flag suspect lots early for laboratory confirmation.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 7: TECHNICAL SYSTEM ARCHITECTURE */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="text-xs font-mono text-[#9D7320]">
              Section 07 · End-to-End Hardware, Software, AI &amp; Cloud Pipeline
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F1F18]">
              Technical System Architecture &amp; Offline Field Mode
            </h2>
          </div>

          {/* Online vs Offline Mode Selector */}
          <div className="flex items-center gap-1 bg-[#F6F8F7] border border-slate-200 p-1 rounded-lg shrink-0">
            <button
              type="button"
              onClick={() => setConnectivityMode('online')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
                connectivityMode === 'online'
                  ? 'bg-[#0F3D2E] text-white'
                  : 'text-slate-600 hover:text-[#0F3D2E]'
              }`}
            >
              <Wifi className="w-3.5 h-3.5" />
              Connected Cloud Sync
            </button>
            <button
              type="button"
              onClick={() => setConnectivityMode('offline')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
                connectivityMode === 'offline'
                  ? 'bg-[#9D7320] text-white'
                  : 'text-slate-600 hover:text-[#0F3D2E]'
              }`}
            >
              <WifiOff className="w-3.5 h-3.5" />
              Offline Field Buffer
            </button>
          </div>
        </div>

        {/* 4 Architectural Domain Swimlanes + 8-Node Pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="bg-[#F8F7FC] border border-[#DDD6FE] rounded-lg p-3.5">
            <div className="font-mono font-semibold text-[#5B21B6]">1. Hardware Layer</div>
            <div className="text-slate-600 mt-1">
              Sample tray, sealed UV chamber, 365 nm / 5000K LEDs, CMOS camera, MCU, LiFePO4 pack.
            </div>
          </div>
          <div className="bg-[#F4F8F6] border border-[#CBE0D5] rounded-lg p-3.5">
            <div className="font-mono font-semibold text-[#0F3D2E]">2. Embedded Software</div>
            <div className="text-slate-600 mt-1">
              Drawer interlock check, radiometric capture, fiducial crop, flat-field normalization, SQLite offline queue.
            </div>
          </div>
          <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-3.5">
            <div className="font-mono font-semibold text-[#0369A1]">3. AI Processing Layer</div>
            <div className="text-slate-600 mt-1">
              Quantized edge CNN pre-screener + white-light defect detector; confidence-gated triage output.
            </div>
          </div>
          <div className="bg-[#F9F3E3] border border-[#D4A843]/50 rounded-lg p-3.5">
            <div className="font-mono font-semibold text-[#785412]">4. Cloud &amp; Reporting</div>
            <div className="text-slate-600 mt-1">
              Store-and-forward telemetry sync, HPLC lab pairing, regional analytics, farmer digital PDF/SMS report.
            </div>
          </div>
        </div>

        {/* Interactive 8-Step Flow Diagram */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {ARCH_STAGES.map((stage) => {
            const isCloudStep = stage.id === 'cloud';
            const isOfflinePaused = connectivityMode === 'offline' && isCloudStep;
            const active = activeArchId === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveArchId(stage.id)}
                className={`text-left p-4 rounded-lg border transition-colors cursor-pointer space-y-1.5 ${
                  active
                    ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                    : isOfflinePaused
                    ? 'bg-[#F9F3E3] border-[#D4A843] text-[#785412]'
                    : 'bg-white border-slate-200 hover:border-[#14533C] text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className={active ? 'text-[#D4A843]' : 'text-[#9D7320]'}>
                    Step {stage.step}
                  </span>
                  <span className={active ? 'text-emerald-200' : 'text-slate-400'}>
                    {isOfflinePaused ? 'Queued Locally' : stage.layer}
                  </span>
                </div>
                <div className="font-display font-bold text-sm">{stage.title}</div>
                <div
                  className={`text-xs leading-snug ${
                    active ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {isOfflinePaused
                    ? 'No cellular signal: compressed raw frames & edge pre-screen stored in encrypted 32 GB eMMC buffer until sync.'
                    : stage.detail}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Architecture Note */}
        <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg px-4 py-3 text-xs text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <strong className="text-[#0F3D2E]">
              {activeStage.step}. {activeStage.title} ({activeStage.layer}):
            </strong>{' '}
            {activeStage.detail}
          </div>
          <span className="font-mono text-[11px] text-slate-500 shrink-0">
            {connectivityMode === 'offline'
              ? 'Offline Mode: Edge capture continues uninterrupted'
              : 'Online Mode: TLS sync active'}
          </span>
        </div>
      </div>

      {/* SECTION 9: INTERACTIVE PROTOTYPE SIMULATOR */}
      <InteractiveSimulator
        onSaveReport={onSaveReport}
        onViewInResults={onViewInResults}
      />
    </section>
  );
};
