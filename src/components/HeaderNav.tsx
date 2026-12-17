import React from 'react';
import { NAV_TABS, TabId } from '../data/agrosafeData';

interface HeaderNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenSimulator: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenSimulator,
}) => {
  const topLinks: { label: string; target: TabId; groupIds: TabId[] }[] = [
    { label: 'Overview', target: 'overview', groupIds: ['overview'] },
    {
      label: 'Hardware',
      target: 'device-design',
      groupIds: ['device-design', 'hardware-architecture'],
    },
    {
      label: 'Screening AI',
      target: 'how-it-works',
      groupIds: ['how-it-works', 'ai-model', 'grain-quality'],
    },
    {
      label: 'Field Pilot',
      target: 'uganda-implementation',
      groupIds: ['results', 'uganda-implementation'],
    },
    { label: 'Roadmap', target: 'roadmap', groupIds: ['roadmap'] },
  ];

  return (
    <div className="bg-white border-b border-slate-200">
      {/* Top Bar: strict 3-zone contract */}
      <header className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('overview')}
          className="font-display text-lg font-bold tracking-tight text-[#0F3D2E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14533C]"
        >
          AgroSafe AI
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {topLinks.map((link) => {
            const isGroupActive = link.groupIds.includes(activeTab);
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => onSelectTab(link.target)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14533C] ${
                  isGroupActive
                    ? 'border-[#14533C] text-[#0F3D2E] font-semibold'
                    : 'border-transparent hover:text-[#0F3D2E] hover:border-slate-300'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSimulator}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#14533C] hover:bg-[#0F3D2E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A2E]"
          >
            Run Scan Simulator
          </button>
        </div>
      </header>

      {/* 9-Tab Engineering Workspace Rail */}
      <div className="bg-[#F6F8F7] border-t border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Engineering prototype sections"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1.5"
          >
            {NAV_TABS.map((tab, idx) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533C] ${
                    active
                      ? 'bg-[#0F3D2E] text-white'
                      : 'text-slate-600 hover:text-[#0F3D2E] hover:bg-white'
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-70 mr-1.5">
                    0{idx + 1}
                  </span>
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
};
