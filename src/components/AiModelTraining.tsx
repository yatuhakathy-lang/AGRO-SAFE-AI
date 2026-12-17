import React, { useMemo, useState } from 'react';

const EPOCHS = [1, 5, 10, 15, 20, 25, 30, 35, 40];
const TRAIN_ACC = [0.58, 0.69, 0.77, 0.82, 0.86, 0.89, 0.91, 0.92, 0.93];
const VAL_ACC = [0.56, 0.66, 0.74, 0.79, 0.83, 0.85, 0.86, 0.87, 0.87];

export const AiModelTraining: React.FC = () => {
  // Interactive classification operating threshold (illustrates precision-recall & FN tradeoff)
  const [threshold, setThreshold] = useState<number>(0.42);
  const [validationSplit, setValidationSplit] = useState<'in-region' | 'cross-region'>('cross-region');

  // Compute strictly illustrative confusion matrix & metrics from threshold
  const metrics = useMemo(() => {
    const totalPos = 120; // Illustrative positive samples (>10 ppb EAS threshold)
    const totalNeg = 180; // Illustrative negative/low samples
    const baseShift = validationSplit === 'cross-region' ? -0.04 : 0.02;

    // Lower threshold => higher Recall (fewer false negatives), slightly more false positives
    const recallRaw = Math.min(0.97, Math.max(0.68, 0.96 - (threshold - 0.3) * 0.52 + baseShift));
    const specRaw = Math.min(0.96, Math.max(0.64, 0.74 + (threshold - 0.3) * 0.48 + baseShift));

    const tp = Math.round(totalPos * recallRaw);
    const fn = totalPos - tp;
    const tn = Math.round(totalNeg * specRaw);
    const fp = totalNeg - tn;

    const precision = tp / (tp + fp);
    const recall = tp / (tp + fn);
    const f1 = (2 * precision * recall) / (precision + recall);
    const accuracy = (tp + tn) / (totalPos + totalNeg);
    const fpr = fp / (fp + tn);
    const fnr = fn / (fn + tp);

    return {
      tp,
      fn,
      tn,
      fp,
      precision: (precision * 100).toFixed(1),
      recall: (recall * 100).toFixed(1),
      f1: (f1 * 100).toFixed(1),
      accuracy: (accuracy * 100).toFixed(1),
      fpr: (fpr * 100).toFixed(1),
      fnr: (fnr * 100).toFixed(1),
    };
  }, [threshold, validationSplit]);

  // SVG chart coordinates
  const w = 520;
  const h = 210;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toX = (idx: number) => padL + (idx / (EPOCHS.length - 1)) * plotW;
  const toY = (val: number) => padT + (1 - (val - 0.5) / 0.5) * plotH;

  const trainPath = TRAIN_ACC.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(v)}`).join(' ');
  const valPath = VAL_ACC.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(i)} ${toY(v)}`).join(' ');

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9D7320]">
            <span>Section 04</span>
            <span aria-hidden="true">·</span>
            <span>Dataset Curation, Laboratory Labeling &amp; CNN Pipeline</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F18] text-balance">
            AI Model Development &amp; Validation Architecture
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            How AgroSafe AI’s proposed computer vision classifier is built from stratified Ugandan maize samples, paired with HPLC/ELISA laboratory ground truth, and audited for false-negative safety before deployment.
          </p>
        </div>

        <div className="bg-[#F9F3E3] border border-[#D4A843]/50 rounded-lg px-4 py-2.5 text-xs font-mono text-[#785412] shrink-0">
          Notice: Metrics below are illustrative design targets, not measured field performance.
        </div>
      </div>

      {/* 3-Stage Data & Training Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="text-xs font-mono text-[#9D7320]">01 · Data Collection</div>
          <h2 className="font-display text-lg font-bold text-[#0F1F18]">
            Stratified Uganda Maize Sampling
          </h2>
          <ul className="text-sm text-slate-600 space-y-2 leading-relaxed">
            <li>· Collect samples across 5 agro-ecological districts (Masindi, Soroti, Mityana, Iganga, Lira).</li>
            <li>· Span clean, borderline, and heavily contaminated storage lots across wet &amp; dry seasons.</li>
            <li>· Capture raw 365 nm UV and 5000K white-light frames inside identical optical chambers.</li>
            <li>· Log maize variety, moisture %, storage duration, and district metadata.</li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="text-xs font-mono text-[#9D7320]">02 · Data Labeling</div>
          <h2 className="font-display text-lg font-bold text-[#0F1F18]">
            Laboratory-Confirmed Ground Truth
          </h2>
          <ul className="text-sm text-slate-600 space-y-2 leading-relaxed">
            <li>· Imaged 50 g trays are milled, homogenized, and assayed at accredited partner laboratories.</li>
            <li>· Quantitative Total Aflatoxin &amp; AFB1 measurements obtained via <strong>HPLC</strong> or validated <strong>ELISA</strong>.</li>
            <li>· Images labeled against East African Community threshold bands (&lt; 10 ppb vs. ≥ 10 ppb) plus high-risk bands.</li>
            <li>· No image is self-labeled by visual appearance alone.</li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="text-xs font-mono text-[#9D7320]">03 · Model Training</div>
          <h2 className="font-display text-lg font-bold text-[#0F1F18]">
            Proposed CNN Classification Pipeline
          </h2>
          <ul className="text-sm text-slate-600 space-y-2 leading-relaxed">
            <li>· Multi-branch architecture fusing full-tray spatial context with segmented kernel patches.</li>
            <li>· Orientation-invariant augmentations (90°/180°/270° flips, slight radiometric jitter).</li>
            <li>· Asymmetric focal loss penalizing <strong>false negatives</strong> more heavily than false positives for food safety.</li>
            <li>· Quantized INT8 export for offline edge execution + cloud ensemble audit.</li>
          </ul>
        </div>
      </div>

      {/* Proposed CNN Architecture Flow Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-[#0F1F18]">
            Proposed CNN Inference &amp; Uncertainty Routing Pipeline
          </h3>
          <span className="text-xs font-mono text-slate-500">Input: 512 × 512 Normalized Radiometric Tensor</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          {[
            {
              stage: 'Stage A',
              title: 'Normalized UV Input',
              desc: '3-channel fluorescence + blue/green ratio map',
            },
            {
              stage: 'Stage B',
              title: 'Backbone Feature Extractor',
              desc: 'Depthwise-separable Conv blocks (MobileNetV3-class)',
            },
            {
              stage: 'Stage C',
              title: 'Spatial Attention Pooling',
              desc: 'Highlights localized BGYF & fungal colony hotspots',
            },
            {
              stage: 'Stage D',
              title: 'Calibrated Head + OOD',
              desc: 'Temperature-scaled score + Mahalanobis anomaly check',
            },
            {
              stage: 'Stage E',
              title: '3-Class Triage Output',
              desc: 'Indicator Detected / No Significant / Inconclusive',
            },
          ].map((item) => (
            <div
              key={item.stage}
              className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-3.5 space-y-1"
            >
              <div className="font-mono text-[11px] text-[#9D7320] font-semibold">
                {item.stage}
              </div>
              <div className="font-semibold text-[#0F1F18]">{item.title}</div>
              <div className="text-slate-600 leading-snug">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Illustrative Model Evaluation Dashboard */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="text-xs font-mono text-[#9D7320]">
              Illustrative Simulation Dashboard · Simulated Target Benchmark
            </div>
            <h2 className="font-display text-xl font-bold text-[#0F1F18] mt-1">
              Model Evaluation &amp; Operating Threshold Explorer
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Validation Split Toggle */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => setValidationSplit('in-region')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  validationSplit === 'in-region'
                    ? 'bg-white text-[#0F3D2E] font-semibold shadow-xs'
                    : 'text-slate-600'
                }`}
              >
                In-Region Split
              </button>
              <button
                type="button"
                onClick={() => setValidationSplit('cross-region')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  validationSplit === 'cross-region'
                    ? 'bg-white text-[#0F3D2E] font-semibold shadow-xs'
                    : 'text-slate-600'
                }`}
              >
                Held-Out District Split
              </button>
            </div>
          </div>
        </div>

        {/* Threshold Scrubber */}
        <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <label htmlFor="threshold-slider" className="text-xs font-semibold text-[#0F1F18]">
              Decision Probability Threshold (τ = {threshold.toFixed(2)})
            </label>
            <p className="text-xs text-slate-600">
              Adjust τ to observe the critical food-safety trade-off between lowering False Negative Rate (missed contamination) and controlling False Positive lab referrals.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[11px] font-mono text-slate-500">Sensitive (0.25)</span>
            <input
              id="threshold-slider"
              type="range"
              min={0.25}
              max={0.75}
              step={0.01}
              value={threshold}
              onChange={(e) => setThreshold(parseFloat(e.target.value))}
              className="w-36 accent-[#14533C] cursor-pointer"
            />
            <span className="text-[11px] font-mono text-slate-500">Strict (0.75)</span>
          </div>
        </div>

        {/* 6 Tabular Evaluation Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Training Acc (Illustrative)', val: '93.0%', sub: 'Epoch 40 target' },
            { label: 'Validation Acc (Simulated)', val: `${metrics.accuracy}%`, sub: validationSplit },
            { label: 'Precision', val: `${metrics.precision}%`, sub: 'Positive predictive' },
            { label: 'Recall (Sensitivity)', val: `${metrics.recall}%`, sub: 'Indicator capture' },
            { label: 'F1 Score', val: `${metrics.f1}%`, sub: 'Harmonic mean' },
            {
              label: 'False Neg / False Pos',
              val: `${metrics.fnr}% / ${metrics.fpr}%`,
              sub: 'Safety vs. referral',
            },
          ].map((m) => (
            <div
              key={m.label}
              className="border border-slate-200 rounded-lg p-4 bg-white space-y-1"
            >
              <div className="text-[11px] font-mono text-slate-500">{m.label}</div>
              <div className="text-xl font-mono font-bold text-[#0F3D2E] tabular-nums">
                {m.val}
              </div>
              <div className="text-[11px] text-slate-400">{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Training Curve + 2x2 Confusion Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* SVG Training vs Validation Accuracy Chart */}
          <div className="lg:col-span-7 border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0F1F18]">
                Illustrative Convergence Curve (Training vs. Validation Accuracy)
              </h3>
              <div className="flex items-center gap-4 text-[11px] font-mono">
                <span className="flex items-center gap-1.5 text-[#14533C]">
                  <span className="w-3 h-0.5 bg-[#14533C] inline-block" /> Train
                </span>
                <span className="flex items-center gap-1.5 text-[#B88A2E]">
                  <span className="w-3 h-0.5 border-t-2 border-dashed border-[#B88A2E] inline-block" /> Validation
                </span>
              </div>
            </div>

            <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
              {/* Grid lines */}
              {[0.5, 0.6, 0.7, 0.8, 0.9, 1.0].map((tick) => {
                const y = toY(tick);
                return (
                  <g key={tick}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={w - padR}
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 8}
                      y={y + 3.5}
                      textAnchor="end"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                      fill="#64748B"
                    >
                      {Math.round(tick * 100)}%
                    </text>
                  </g>
                );
              })}

              {/* X Axis Labels */}
              {EPOCHS.map((ep, i) => (
                <text
                  key={ep}
                  x={toX(i)}
                  y={h - 8}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#64748B"
                >
                  E{ep}
                </text>
              ))}

              <path d={trainPath} fill="none" stroke="#14533C" strokeWidth="2.5" />
              <path
                d={valPath}
                fill="none"
                stroke="#B88A2E"
                strokeWidth="2.5"
                strokeDasharray="6 4"
              />
              {TRAIN_ACC.map((v, i) => (
                <circle key={`t-${i}`} cx={toX(i)} cy={toY(v)} r="3.5" fill="#14533C" />
              ))}
              {VAL_ACC.map((v, i) => (
                <circle key={`v-${i}`} cx={toX(i)} cy={toY(v)} r="3.5" fill="#B88A2E" />
              ))}
            </svg>
          </div>

          {/* 2x2 Confusion Matrix */}
          <div className="lg:col-span-5 border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0F1F18]">
                Illustrative Confusion Matrix (n = 300)
              </h3>
              <span className="text-[11px] font-mono text-slate-500">τ = {threshold.toFixed(2)}</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div />
              <div className="font-mono text-[11px] text-slate-500 py-1">Pred: Indicator</div>
              <div className="font-mono text-[11px] text-slate-500 py-1">Pred: Baseline</div>

              <div className="font-mono text-[11px] text-slate-500 flex items-center justify-end pr-2">
                Lab: ≥10 ppb
              </div>
              <div className="bg-[#E7F0EC] border border-[#14533C]/30 rounded-lg p-3">
                <div className="text-lg font-mono font-bold text-[#0F3D2E] tabular-nums">
                  {metrics.tp}
                </div>
                <div className="text-[10px] font-mono text-[#14533C]">True Positive</div>
              </div>
              <div className="bg-rose-50 border border-rose-200 rounded-lg p-3">
                <div className="text-lg font-mono font-bold text-rose-700 tabular-nums">
                  {metrics.fn}
                </div>
                <div className="text-[10px] font-mono text-rose-600">False Negative</div>
              </div>

              <div className="font-mono text-[11px] text-slate-500 flex items-center justify-end pr-2">
                Lab: &lt;10 ppb
              </div>
              <div className="bg-[#F9F3E3] border border-[#D4A843]/40 rounded-lg p-3">
                <div className="text-lg font-mono font-bold text-[#9D7320] tabular-nums">
                  {metrics.fp}
                </div>
                <div className="text-[10px] font-mono text-[#9D7320]">False Positive</div>
              </div>
              <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-3">
                <div className="text-lg font-mono font-bold text-slate-800 tabular-nums">
                  {metrics.tn}
                </div>
                <div className="text-[10px] font-mono text-slate-500">True Negative</div>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed pt-1">
              <strong>Cross-Regional Generalization Requirement:</strong> Final validation must evaluate held-out samples from independent Ugandan districts, maize hybrids/landraces, and post-harvest storage conditions before field release.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
