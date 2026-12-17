import React, { useState } from 'react';
import {
  PREPROCESSING_STAGES,
  SAMPLE_IMAGES,
  SCREENING_STEPS,
} from '../data/agrosafeData';
import { AlertTriangle, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onOpenSimulator: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenSimulator }) => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [activePreprocessIdx, setActivePreprocessIdx] = useState<number>(3);
  const [patternView, setPatternView] = useState<'raw' | 'heatmap' | 'kernels'>('heatmap');

  const currentStep =
    SCREENING_STEPS.find((s) => s.step === activeStep) || SCREENING_STEPS[0];
  const currentPrep = PREPROCESSING_STAGES[activePreprocessIdx];

  // Visual CSS/SVG transformation matching each preprocessing stage
  const getStageImageStyle = (idx: number): React.CSSProperties => {
    switch (idx) {
      case 0: // Cropping
        return { transform: 'scale(1.06)', filter: 'contrast(1.02)' };
      case 1: // Background Removal
        return { filter: 'contrast(1.45) brightness(0.92)' };
      case 2: // Noise Reduction
        return { filter: 'contrast(1.15) saturate(1.15) blur(0.4px)' };
      case 3: // Brightness & Contrast Norm
        return { filter: 'contrast(1.28) brightness(1.1) saturate(1.2)' };
      case 4: // Segmentation
        return { filter: 'contrast(1.32) brightness(1.05)' };
      case 5: // Feature Extraction
        return { filter: 'contrast(1.38) hue-rotate(-6deg) saturate(1.4)' };
      default:
        return {};
    }
  };

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9D7320]">
            <span>Section 03</span>
            <span aria-hidden="true">·</span>
            <span>Optical Physics &amp; Computer Vision Detection Pipeline</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F18] text-balance">
            How the Aflatoxin Screening Technology Works
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Step through the five proposed operational stages—from composite maize sampling and 365 nm ultraviolet excitation to multi-stage image preprocessing and convolutional neural network pattern screening.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenSimulator}
          className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#14533C] hover:bg-[#0F3D2E] rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
        >
          Try Interactive Scan Simulator
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 5-Step Interactive Process Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-2.5">
          {SCREENING_STEPS.map((s) => {
            const active = s.step === activeStep;
            return (
              <button
                key={s.step}
                type="button"
                onClick={() => setActiveStep(s.step)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#14533C]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`text-xs font-mono font-semibold ${
                      active ? 'text-[#D4A843]' : 'text-[#9D7320]'
                    }`}
                  >
                    Step 0{s.step}
                  </span>
                  <span
                    className={`text-[11px] font-mono ${
                      active ? 'text-emerald-200' : 'text-slate-400'
                    }`}
                  >
                    {s.subtitle}
                  </span>
                </div>
                <div className="font-display text-base font-bold mt-1">{s.title}</div>
              </button>
            );
          })}
        </div>

        {/* Active Step Technical Deep-Dive */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-100 pb-5">
            <div className="text-xs font-mono text-[#9D7320]">
              Step 0{currentStep.step} · {currentStep.subtitle}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0F1F18]">
              {currentStep.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {currentStep.description}
            </p>
          </div>

          <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-5 space-y-2">
            <div className="text-xs font-mono text-[#0F3D2E] font-semibold">
              Scientific &amp; Optical Mechanism
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {currentStep.technicalDetail}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {currentStep.parameters.map((p) => (
              <div
                key={p.label}
                className="border border-slate-200 rounded-lg p-4 bg-white"
              >
                <div className="text-[11px] font-mono text-slate-500">{p.label}</div>
                <div className="text-sm font-mono font-semibold text-[#0F1F18] mt-1">
                  {p.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step 4 & Step 5 Interactive Visual Lab: Image Preprocessing + CNN Fluorescence Pattern Discrimination */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Step 4: 6-Stage Image Preprocessing Explorer */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#9D7320]">
              Step 04 Interactive Stage · Computer Vision Pipeline
            </div>
            <h3 className="font-display text-xl font-bold text-[#0F1F18]">
              Image Preprocessing Pipeline
            </h3>
            <p className="text-sm text-slate-600">
              Inspect how raw 365 nm chamber frames are standardized prior to neural network inference.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {PREPROCESSING_STAGES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setActivePreprocessIdx(idx)}
                className={`px-3 py-2 text-left text-xs rounded-lg border transition-colors cursor-pointer ${
                  activePreprocessIdx === idx
                    ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                    : 'bg-[#F6F8F7] text-slate-700 border-slate-200 hover:border-[#14533C]'
                }`}
              >
                <div className="font-medium truncate">{st.name}</div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#091A14] rounded-xl p-4 text-white">
            <div className="sm:col-span-5 relative aspect-square rounded-lg overflow-hidden border border-white/15 bg-black">
              <img
                src={SAMPLE_IMAGES.uvFluorescence}
                alt="365 nm UV fluorescence preprocessing demonstration on maize kernels"
                referrerPolicy="no-referrer"
                style={getStageImageStyle(activePreprocessIdx)}
                className="w-full h-full object-cover transition-all duration-300"
              />
              {/* Stage-specific optical overlay */}
              {activePreprocessIdx === 0 && (
                <div className="absolute inset-3 border-2 border-[#D4A843] border-dashed pointer-events-none" />
              )}
              {activePreprocessIdx === 4 && (
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <circle cx="31" cy="24" r="8" fill="none" stroke="#38BDF8" strokeWidth="1" />
                  <circle cx="37" cy="30" r="8" fill="none" stroke="#38BDF8" strokeWidth="1" />
                  <circle cx="19" cy="40" r="9" fill="none" stroke="#4ADE80" strokeWidth="1.2" />
                  <circle cx="43" cy="42" r="9" fill="none" stroke="#4ADE80" strokeWidth="1.2" />
                  <circle cx="62" cy="41" r="9" fill="none" stroke="#4ADE80" strokeWidth="1.2" />
                  <circle cx="83" cy="64" r="9" fill="none" stroke="#4ADE80" strokeWidth="1.2" />
                </svg>
              )}
              {activePreprocessIdx === 5 && (
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <rect x="12" y="32" width="16" height="16" fill="rgba(163,230,53,0.28)" stroke="#A3E635" strokeWidth="1" />
                  <rect x="54" y="33" width="16" height="16" fill="rgba(163,230,53,0.28)" stroke="#A3E635" strokeWidth="1" />
                  <rect x="75" y="55" width="16" height="17" fill="rgba(163,230,53,0.28)" stroke="#A3E635" strokeWidth="1" />
                </svg>
              )}
            </div>
            <div className="sm:col-span-7 space-y-2.5">
              <div className="text-xs font-mono text-[#D4A843]">{currentPrep.name}</div>
              <div className="text-sm font-medium text-white leading-relaxed">
                {currentPrep.detail}
              </div>
              <div className="text-xs font-mono text-emerald-300 bg-white/5 border border-white/10 rounded px-3 py-2">
                {currentPrep.filterDesc}
              </div>
            </div>
          </div>
        </div>

        {/* Step 5: CNN Fluorescence Pattern Analysis */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#9D7320]">
              Step 05 Illustrative Model Behavior · Pattern Recognition &amp; Anomaly Detection
            </div>
            <h3 className="font-display text-xl font-bold text-[#0F1F18]">
              AI / CNN Fluorescence Pattern Discrimination
            </h3>
            <p className="text-sm text-slate-600">
              How a convolutional neural network distinguishes localized BGYF hotspots from diffuse pericarp autofluorescence.
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg w-fit">
            {(
              [
                { id: 'raw', label: '365 nm Capture' },
                { id: 'heatmap', label: 'CNN Activation Map' },
                { id: 'kernels', label: 'Anomaly Regions' },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setPatternView(mode.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  patternView === mode.id
                    ? 'bg-white text-[#0F3D2E] font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-[#0F3D2E]'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#F6F8F7] border border-slate-200 rounded-xl p-4">
            <div className="sm:col-span-5 relative aspect-square rounded-lg overflow-hidden bg-black border border-slate-300">
              <img
                src={SAMPLE_IMAGES.uvFluorescence}
                alt="Illustrative CNN fluorescence activation map"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {patternView === 'heatmap' && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 20% 41%, rgba(239,68,68,0.58) 0%, transparent 18%), radial-gradient(circle at 42% 41%, rgba(245,158,11,0.5) 0%, transparent 16%), radial-gradient(circle at 61% 41%, rgba(239,68,68,0.58) 0%, transparent 17%), radial-gradient(circle at 83% 63%, rgba(239,68,68,0.6) 0%, transparent 17%), radial-gradient(circle at 57% 72%, rgba(245,158,11,0.5) 0%, transparent 16%)',
                  }}
                />
              )}
              {patternView === 'kernels' && (
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                  <rect x="13" y="34" width="14" height="14" fill="none" stroke="#EF4444" strokeWidth="1.5" />
                  <text x="13" y="32" fontSize="4.2" fill="#FCA5A5" fontFamily="monospace">BGYF-A</text>
                  <rect x="55" y="34" width="15" height="14" fill="none" stroke="#EF4444" strokeWidth="1.5" />
                  <text x="55" y="32" fontSize="4.2" fill="#FCA5A5" fontFamily="monospace">BGYF-B</text>
                  <rect x="76" y="57" width="14" height="14" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
                  <text x="76" y="55" fontSize="4.2" fill="#FDE68A" fontFamily="monospace">ANOM</text>
                </svg>
              )}
            </div>

            <div className="sm:col-span-7 space-y-3 text-xs">
              <div className="space-y-1.5">
                <div className="font-semibold text-[#0F1F18]">
                  6 Analytical Capabilities in Proposed Model
                </div>
                <ul className="space-y-1 text-slate-600">
                  <li>· <strong className="text-slate-800">CNN Spatial Encoders:</strong> Multi-scale kernels capture localized bright greenish-yellow (490–540 nm) emission clusters.</li>
                  <li>· <strong className="text-slate-800">Image Classification:</strong> Separates non-fluorescing grain from potential indicator lots.</li>
                  <li>· <strong className="text-slate-800">Anomaly Detection:</strong> Flags unusual surface sheen, mould haze, or crushed-endosperm scatter.</li>
                  <li>· <strong className="text-slate-800">Confidence Scoring:</strong> Calibrated probability outputs route uncertain samples to “Inconclusive” rather than guessing.</li>
                </ul>
              </div>
              <div className="text-[11px] font-mono text-slate-500 border-t border-slate-200 pt-2">
                Illustrative demonstration visualization — requires paired Ugandan lab training data before field inference.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Scientific Rigor & Confounder Matrix */}
      <div className="bg-[#F9F3E3] border border-[#D4A843]/50 rounded-xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#9D7320] shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-[#0F1F18]">
              Scientific Constraint: Why Fluorescence Screening Is Not Definitive Quantification
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
              Ultraviolet fluorescence alone <strong>cannot definitively identify or quantify aflatoxin concentration (ppb)</strong>. Bright Greenish-Yellow Fluorescence (BGYF) originates primarily from kojic acid produced by <em>Aspergillus flavus</em> reacting with kernel peroxidases—not solely from aflatoxin molecules themselves—and non-toxigenic strains, damaged hulls, moisture films, or foreign seed coats can also fluoresce under 365 nm UV.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-white border border-[#D4A843]/30 rounded-lg p-4 space-y-1">
            <div className="text-xs font-mono font-semibold text-[#785412]">Confounder 1 · Biological Variance</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Non-aflatoxigenic <em>Aspergillus</em> isolates can trigger BGYF, while internal kernel contamination with intact pericarp may show weak surface fluorescence.
            </p>
          </div>
          <div className="bg-white border border-[#D4A843]/30 rounded-lg p-4 space-y-1">
            <div className="text-xs font-mono font-semibold text-[#785412]">Confounder 2 · Moisture &amp; Variety</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Yellow vs. white Ugandan maize varieties, starch exposure on broken kernels, and high surface moisture shift baseline autofluorescence spectra.
            </p>
          </div>
          <div className="bg-white border border-[#D4A843]/30 rounded-lg p-4 space-y-1">
            <div className="text-xs font-mono font-semibold text-[#785412]">Required Solution · HPLC / ELISA Calibration</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              AgroSafe AI is designed strictly as a <strong>pre-screening triage tool</strong> whose CNN must be trained and externally validated against laboratory-confirmed HPLC or ELISA assays.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
