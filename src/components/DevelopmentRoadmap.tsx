import React, { useState } from 'react';
import { DEVELOPMENT_ROADMAP } from '../data/agrosafeData';

export const DevelopmentRoadmap: React.FC = () => {
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState<number>(0);

  const activePhase = DEVELOPMENT_ROADMAP[selectedPhaseIdx];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9D7320]">
            <span>Section 10</span>
            <span aria-hidden="true">·</span>
            <span>24-Month Engineering, Validation &amp; Deployment Progression</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F18] text-balance">
            Proposed Development Roadmap
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A disciplined six-phase engineering plan advancing from optical feasibility and bench hardware assembly to laboratory-paired Ugandan dataset collection, external model validation, cooperative field trials, and affordable regional manufacturing.
          </p>
        </div>

        <div className="text-xs font-mono text-[#0F3D2E] bg-[#E7F0EC] border border-[#14533C]/20 px-3.5 py-2 rounded-lg shrink-0">
          Current Stage: Phase 1 — Research &amp; Technical Design
        </div>
      </div>

      {/* 6-Phase Horizontal Progression Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        {DEVELOPMENT_ROADMAP.map((phase, idx) => {
          const active = idx === selectedPhaseIdx;
          return (
            <button
              key={phase.phase}
              type="button"
              onClick={() => setSelectedPhaseIdx(idx)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between space-y-3 ${
                active
                  ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-[#14533C]'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className={active ? 'text-[#D4A843]' : 'text-[#9D7320]'}>
                    {phase.phase}
                  </span>
                  <span className={active ? 'text-emerald-200' : 'text-slate-400'}>
                    {phase.horizon}
                  </span>
                </div>
                <div className="font-display font-bold text-xs sm:text-sm leading-snug">
                  {phase.title}
                </div>
              </div>
              <div
                className={`text-[11px] font-mono pt-2 border-t ${
                  active
                    ? 'border-white/15 text-emerald-100'
                    : 'border-slate-100 text-slate-500'
                }`}
              >
                {phase.status}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Phase Detailed Technical Gate */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#9D7320]">
            <span>{activePhase.phase}</span>
            <span aria-hidden="true">·</span>
            <span>{activePhase.horizon}</span>
            <span aria-hidden="true">·</span>
            <span>{activePhase.status}</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0F1F18]">
            {activePhase.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {activePhase.objective}
          </p>

          <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-4 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#0F3D2E] font-semibold">
              Phase Exit Validation Gate
            </div>
            <div className="text-sm font-medium text-[#0F1F18]">
              {activePhase.validationGate}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#F6F8F7] border border-slate-200 rounded-xl p-5 space-y-3">
          <h3 className="font-display text-sm font-bold text-[#0F1F18]">
            Key Engineering &amp; Research Deliverables
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {activePhase.deliverables.map((item) => (
              <li
                key={item}
                className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Affordability & Scientific Integrity Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <div className="text-xs font-mono text-[#9D7320]">Design Principle 01</div>
          <h3 className="font-display text-base font-bold text-[#0F1F18]">
            Cooperative-Scale Affordability
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Rather than requiring individual subsistence farmers to purchase diagnostic hardware, AgroSafe AI targets shared deployment at village aggregation hubs, cooperatives, and regional grain traders.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <div className="text-xs font-mono text-[#9D7320]">Design Principle 02</div>
          <h3 className="font-display text-base font-bold text-[#0F1F18]">
            Empirical Validation Before Claims
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            No performance accuracy or sensitivity claims will be published until Phase 3–4 paired ELISA/HPLC laboratory benchmarking across multi-district Ugandan maize lots is completed.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <div className="text-xs font-mono text-[#9D7320]">Design Principle 03</div>
          <h3 className="font-display text-base font-bold text-[#0F1F18]">
            Offline-First Ugandan Field Resilience
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            LiFePO4 battery autonomy, USB-C solar compatibility, dust-sealed optical chambers, and encrypted local SQLite scan queuing ensure reliability in off-grid rural markets.
          </p>
        </div>
      </div>
    </section>
  );
};
