import React, { useState } from 'react';
import { SAMPLE_IMAGES } from '../data/agrosafeData';
import { Eye, Layers } from 'lucide-react';

type DefectClassId = 'all' | 'broken' | 'insect' | 'discoloured' | 'shrivelled' | 'foreign';

interface DefectClass {
  id: Exclude<DefectClassId, 'all'>;
  label: string;
  color: string;
  illustrativePct: string;
  criteria: string;
  boxes: { x: number; y: number; w: number; h: number }[];
}

const DEFECT_CLASSES: DefectClass[] = [
  {
    id: 'broken',
    label: 'Broken Kernels',
    color: '#F59E0B',
    illustrativePct: '6.4%',
    criteria: 'Fragments < 50% intact kernel area or exposed fractured endosperm',
    boxes: [
      { x: 31, y: 20, w: 9, h: 9 },
      { x: 16, y: 36, w: 10, h: 9 },
      { x: 69, y: 31, w: 11, h: 10 },
      { x: 32, y: 63, w: 10, h: 10 },
    ],
  },
  {
    id: 'insect',
    label: 'Insect Damage',
    color: '#06B6D4',
    illustrativePct: '4.1%',
    criteria: 'Circular weevil emergence/bore holes or hollowed germ cavities',
    boxes: [
      { x: 41, y: 21, w: 8, h: 8 },
      { x: 69, y: 31, w: 9, h: 9 },
      { x: 52, y: 54, w: 9, h: 9 },
      { x: 71, y: 56, w: 8, h: 8 },
    ],
  },
  {
    id: 'discoloured',
    label: 'Discolouration',
    color: '#EF4444',
    illustrativePct: '10.8%',
    criteria: 'Darkened, heat-damaged, or visibly mould-stained pericarp surfaces',
    boxes: [
      { x: 56, y: 21, w: 10, h: 10 },
      { x: 41, y: 28, w: 9, h: 9 },
      { x: 59, y: 40, w: 10, h: 10 },
      { x: 31, y: 69, w: 10, h: 10 },
      { x: 58, y: 68, w: 10, h: 10 },
    ],
  },
  {
    id: 'shrivelled',
    label: 'Shrivelled Kernels',
    color: '#A855F7',
    illustrativePct: '5.2%',
    criteria: 'Immature, wrinkled, or low-density collapsed pericarp morphology',
    boxes: [
      { x: 12, y: 14, w: 9, h: 8 },
      { x: 47, y: 29, w: 9, h: 8 },
      { x: 75, y: 42, w: 9, h: 9 },
      { x: 42, y: 80, w: 9, h: 9 },
    ],
  },
  {
    id: 'foreign',
    label: 'Foreign Materials',
    color: '#10B981',
    illustrativePct: '1.7%',
    criteria: 'Non-grain chaff, cob fragments, grit, or dark organic debris',
    boxes: [
      { x: 55, y: 49, w: 7, h: 7 },
      { x: 24, y: 63, w: 7, h: 7 },
      { x: 44, y: 87, w: 7, h: 6 },
    ],
  },
];

export const GrainQualityAnalysis: React.FC = () => {
  const [sampleMode, setSampleMode] = useState<'defects' | 'clean'>('defects');
  const [activeDefect, setActiveDefect] = useState<DefectClassId>('all');

  const visibleDefects =
    sampleMode === 'clean'
      ? []
      : activeDefect === 'all'
      ? DEFECT_CLASSES
      : DEFECT_CLASSES.filter((d) => d.id === activeDefect);

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9D7320]">
            <span>Section 05</span>
            <span aria-hidden="true">·</span>
            <span>5000K White-Light Optical Inspection Subsystem</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F18] text-balance">
            Visible Grain Quality Analysis
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            In addition to 365 nm UV fluorescence screening, AgroSafe AI operates a separate diffused 5000K white-light illumination mode to grade physical maize kernel defects aligned with East African grain grading criteria.
          </p>
        </div>

        {/* Sample Switcher */}
        <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => setSampleMode('defects')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              sampleMode === 'defects'
                ? 'bg-[#0F3D2E] text-white'
                : 'text-slate-600 hover:text-[#0F3D2E]'
            }`}
          >
            Mixed Defect Sample
          </button>
          <button
            type="button"
            onClick={() => setSampleMode('clean')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              sampleMode === 'clean'
                ? 'bg-[#0F3D2E] text-white'
                : 'text-slate-600 hover:text-[#0F3D2E]'
            }`}
          >
            Clean Baseline Lot
          </button>
        </div>
      </div>

      {/* Main Inspection Viewport + Defect Class Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Annotated White-Light Tray Capture */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-600">
              <Eye className="w-4 h-4 text-[#14533C]" />
              <span>5000K Diffused White-Light Capture · 80 × 80 mm Tray</span>
            </div>
            <span className="text-[11px] font-mono text-[#9D7320]">
              Illustrative Segmentation Overlay
            </span>
          </div>

          <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
            <img
              src={
                sampleMode === 'defects'
                  ? SAMPLE_IMAGES.physicalDefects
                  : SAMPLE_IMAGES.healthyWhite
              }
              alt={
                sampleMode === 'defects'
                  ? 'White-light inspection of maize kernels showing physical defects'
                  : 'White-light inspection of clean dried Ugandan maize kernels'
              }
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />

            {/* SVG Bounding Box Detection Overlay */}
            {sampleMode === 'defects' && (
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {visibleDefects.map((cls) =>
                  cls.boxes.map((b, i) => (
                    <g key={`${cls.id}-${i}`}>
                      <rect
                        x={b.x}
                        y={b.y}
                        width={b.w}
                        height={b.h}
                        rx="0.8"
                        fill={`${cls.color}26`}
                        stroke={cls.color}
                        strokeWidth="0.65"
                      />
                      <rect
                        x={b.x}
                        y={Math.max(0, b.y - 2.6)}
                        width={b.w}
                        height="2.4"
                        fill={cls.color}
                      />
                      <text
                        x={b.x + 0.6}
                        y={Math.max(1.8, b.y - 0.7)}
                        fontSize="1.9"
                        fontFamily="IBM Plex Mono, monospace"
                        fontWeight="700"
                        fill="#0F1F18"
                      >
                        {cls.id.slice(0, 4).toUpperCase()}
                      </text>
                    </g>
                  ))
                )}
              </svg>
            )}
          </div>

          {/* Filter pills for defect categories */}
          {sampleMode === 'defects' && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => setActiveDefect('all')}
                className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                  activeDefect === 'all'
                    ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                All 5 Classes
              </button>
              {DEFECT_CLASSES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveDefect(d.id)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeDefect === d.id
                      ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-xs inline-block shrink-0"
                    style={{ backgroundColor: d.color }}
                  />
                  {d.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Sample Grain Quality Report & Class Metrics */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-mono text-[#9D7320]">
                  Illustrative White-Light Physical Report
                </div>
                <h2 className="font-display text-xl font-bold text-[#0F1F18]">
                  {sampleMode === 'defects'
                    ? 'Sample Lot: Mixed Physical Defects (Demo)'
                    : 'Sample Lot: Clean Graded Maize (Demo)'}
                </h2>
              </div>
              <div className="text-right font-mono">
                <div className="text-[11px] text-slate-500">Total Defect Mass Est.</div>
                <div className="text-xl font-bold text-[#0F3D2E] tabular-nums">
                  {sampleMode === 'defects' ? '28.2%' : '2.4%'}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {DEFECT_CLASSES.map((d) => {
                const pct =
                  sampleMode === 'defects'
                    ? d.illustrativePct
                    : d.id === 'broken'
                    ? '1.2%'
                    : d.id === 'shrivelled'
                    ? '0.7%'
                    : d.id === 'discoloured'
                    ? '0.3%'
                    : d.id === 'insect'
                    ? '0.1%'
                    : '0.1%';
                const numeric = parseFloat(pct);

                return (
                  <div
                    key={d.id}
                    onClick={() => sampleMode === 'defects' && setActiveDefect(d.id)}
                    className={`p-3 rounded-lg border transition-colors ${
                      sampleMode === 'defects' ? 'cursor-pointer' : ''
                    } ${
                      activeDefect === d.id && sampleMode === 'defects'
                        ? 'border-[#14533C] bg-[#F3F7F5]'
                        : 'border-slate-200 bg-[#F6F8F7]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="flex items-center gap-2 text-[#0F1F18] font-semibold">
                        <span
                          className="w-2.5 h-2.5 rounded-xs inline-block"
                          style={{ backgroundColor: d.color }}
                        />
                        {d.label}
                      </span>
                      <span className="font-mono font-semibold text-[#0F3D2E] tabular-nums">
                        {pct}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden my-2">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.min(100, numeric * 6)}%`,
                          backgroundColor: d.color,
                        }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500">{d.criteria}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Explicit Separation Between Visible Grain Quality and Aflatoxin Screening */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#9D7320]" />
              <h3 className="font-display text-base font-bold text-[#0F1F18]">
                Two Distinct Analytical Processes
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Visible physical grain quality grading and aflatoxin chemical contamination screening address <strong>different risks using different optical modalities</strong>. Visibly clean maize can still harbour elevated aflatoxin, and discoloured maize does not automatically contain aflatoxin.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="font-mono font-semibold text-[#0F3D2E]">
                  1. White-Light Quality Module
                </div>
                <p className="text-slate-600">
                  5000K illumination · Measures morphological defects (broken, insect-bored, discoloured, shrivelled, foreign matter) for commercial EAS grain grading.
                </p>
              </div>
              <div className="bg-[#F8F7FC] border border-[#DDD6FE] rounded-lg p-3.5 space-y-1">
                <div className="font-mono font-semibold text-[#5B21B6]">
                  2. 365 nm UV Screening Module
                </div>
                <p className="text-slate-600">
                  365 nm excitation + &gt;400 nm barrier filter · Screens fluorescence patterns associated with fungal metabolites; requires HPLC/ELISA confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
