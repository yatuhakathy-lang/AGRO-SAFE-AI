import React, { useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { OverviewSection } from './components/OverviewSection';
import { DeviceDesign3D } from './components/DeviceDesign3D';
import { HardwareArchitecture } from './components/HardwareArchitecture';
import { HowItWorks } from './components/HowItWorks';
import { AiModelTraining } from './components/AiModelTraining';
import { GrainQualityAnalysis } from './components/GrainQualityAnalysis';
import { ResultsReporting } from './components/ResultsReporting';
import { UgandaImplementation } from './components/UgandaImplementation';
import { DevelopmentRoadmap } from './components/DevelopmentRoadmap';
import { INITIAL_REPORTS, ScreeningReport, TabId } from './data/agrosafeData';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [reports, setReports] = useState<ScreeningReport[]>(INITIAL_REPORTS);
  const [selectedReportId, setSelectedReportId] = useState<string>(INITIAL_REPORTS[0].id);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSimulator = () => {
    if (activeTab !== 'overview') {
      setActiveTab('overview');
      window.setTimeout(() => {
        document
          .getElementById('interactive-simulator')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document
        .getElementById('interactive-simulator')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSaveReport = (newReport: ScreeningReport) => {
    setReports((prev) => {
      if (prev.some((r) => r.id === newReport.id)) return prev;
      return [newReport, ...prev];
    });
    setSelectedReportId(newReport.id);
  };

  const handleViewInResults = (reportId: string) => {
    setSelectedReportId(reportId);
    setActiveTab('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F7] text-[#0F1F18] bg-engineering-grid">
      <HeaderNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenSimulator={handleOpenSimulator}
      />

      <main className="flex-1">
        {activeTab === 'overview' && (
          <OverviewSection
            onSelectTab={handleSelectTab}
            onSaveReport={handleSaveReport}
            onViewInResults={handleViewInResults}
          />
        )}
        {activeTab === 'device-design' && <DeviceDesign3D />}
        {activeTab === 'hardware-architecture' && <HardwareArchitecture />}
        {activeTab === 'how-it-works' && (
          <HowItWorks onOpenSimulator={handleOpenSimulator} />
        )}
        {activeTab === 'ai-model' && <AiModelTraining />}
        {activeTab === 'grain-quality' && <GrainQualityAnalysis />}
        {activeTab === 'results' && (
          <ResultsReporting
            reports={reports}
            selectedReportId={selectedReportId}
            onSelectReport={setSelectedReportId}
            onOpenSimulator={handleOpenSimulator}
          />
        )}
        {activeTab === 'uganda-implementation' && <UgandaImplementation />}
        {activeTab === 'roadmap' && <DevelopmentRoadmap />}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-display font-bold text-[#0F3D2E] mr-2">AgroSafe AI</span>
            <span>
              Proposed Portable Maize Aflatoxin Screening &amp; Grain Quality Engineering Prototype · Uganda
            </span>
          </div>
          <div className="font-mono text-[11px] text-slate-500">
            Early-Stage Engineering Concept · Optical Pre-Screening Requires HPLC/ELISA Validation
          </div>
        </div>
      </footer>
    </div>
  );
}
