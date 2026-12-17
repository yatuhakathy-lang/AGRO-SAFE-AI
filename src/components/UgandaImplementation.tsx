import React, { useState } from 'react';
import { SAMPLE_IMAGES, UGANDA_PILOT_DISTRICTS } from '../data/agrosafeData';
import { MapPin } from 'lucide-react';

export const UgandaImplementation: React.FC = () => {
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('masindi');

  const selectedDistrict =
    UGANDA_PILOT_DISTRICTS.find((d) => d.id === selectedDistrictId) ||
    UGANDA_PILOT_DISTRICTS[0];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9D7320]">
            <span>Section 08</span>
            <span aria-hidden="true">·</span>
            <span>Targeted Maize-Producing Corridors &amp; Institutional Ecosystem</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F18] text-balance">
            Uganda Field Implementation Strategy
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Proposed pilot operations focus on five strategic Ugandan maize districts—spanning western, central, eastern, and northern agro-ecologies—to capture storage diversity, test off-grid durability, and build laboratory-paired datasets.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-500 shrink-0">
          5 Pilot Districts · Kampala Lab Verification Link
        </div>
      </div>

      {/* Interactive Uganda Map + District Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Custom SVG Cartographic Map of Uganda */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-display text-sm font-semibold text-[#0F1F18]">
              Proposed Pilot District Network
            </h2>
            <span className="text-xs font-mono text-slate-500">
              Select a node to inspect role
            </span>
          </div>

          <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-3">
            <svg
              viewBox="0 0 500 470"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Interactive map of proposed Uganda pilot districts for AgroSafe AI"
            >
              {/* Coordinate Grid Lines */}
              <g stroke="#CBD5E1" strokeWidth="0.6" strokeDasharray="3 3">
                <line x1="0" y1="120" x2="500" y2="120" />
                <line x1="0" y1="240" x2="500" y2="240" />
                <line x1="0" y1="360" x2="500" y2="360" />
                <line x1="125" y1="0" x2="125" y2="470" />
                <line x1="250" y1="0" x2="250" y2="470" />
                <line x1="375" y1="0" x2="375" y2="470" />
              </g>

              {/* Stylized Uganda Territorial Outline */}
              <path
                d="M 155 56 L 235 45 L 335 55 L 392 92 L 420 175 L 408 265 L 385 338 L 348 352 L 298 345 L 250 368 L 210 412 L 152 435 L 112 405 L 106 345 L 122 272 L 146 218 L 136 140 Z"
                fill="#E7F0EC"
                stroke="#14533C"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Major Water Bodies for Geographic Orientation */}
              {/* Lake Victoria (South-East) */}
              <path
                d="M 235 375 C 265 348, 338 342, 378 360 C 392 385, 375 432, 325 438 C 275 442, 232 415, 235 375 Z"
                fill="#BFDBFE"
                stroke="#60A5FA"
                strokeWidth="1.2"
              />
              <text x="305" y="405" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#1D4ED8" textAnchor="middle">
                Lake Victoria
              </text>

              {/* Lake Kyoga (Central) */}
              <path
                d="M 255 245 C 285 235, 322 242, 332 256 C 318 268, 275 268, 255 245 Z"
                fill="#BFDBFE"
                stroke="#60A5FA"
                strokeWidth="1"
              />
              <text x="292" y="255" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fill="#1D4ED8" textAnchor="middle">
                L. Kyoga
              </text>

              {/* Lake Albert (West Rift) */}
              <path
                d="M 122 245 C 138 205, 162 195, 165 215 C 160 250, 142 280, 122 245 Z"
                fill="#BFDBFE"
                stroke="#60A5FA"
                strokeWidth="1"
              />

              {/* Courier / Data Link lines from Pilot Districts to Kampala Lab Hub (268, 332) */}
              {UGANDA_PILOT_DISTRICTS.map((dist) => {
                const active = dist.id === selectedDistrictId;
                return (
                  <line
                    key={`link-${dist.id}`}
                    x1={dist.svgX}
                    y1={dist.svgY}
                    x2={268}
                    y2={332}
                    stroke={active ? '#B88A2E' : '#94A3B8'}
                    strokeWidth={active ? 2 : 1}
                    strokeDasharray="4 4"
                  />
                );
              })}

              {/* Kampala Reference Lab Hub */}
              <g>
                <rect
                  x="261"
                  y="325"
                  width="14"
                  height="14"
                  rx="2"
                  fill="#0F3D2E"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <text
                  x="268"
                  y="353"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="600"
                  fill="#0F3D2E"
                >
                  Kampala (Ref. Labs)
                </text>
              </g>

              {/* 5 Pilot District Nodes */}
              {UGANDA_PILOT_DISTRICTS.map((dist) => {
                const active = dist.id === selectedDistrictId;
                return (
                  <g
                    key={dist.id}
                    onClick={() => setSelectedDistrictId(dist.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedDistrictId(dist.id);
                      }
                    }}
                  >
                    {active && (
                      <circle
                        cx={dist.svgX}
                        cy={dist.svgY}
                        r="16"
                        fill="rgba(184, 138, 46, 0.22)"
                        stroke="#B88A2E"
                        strokeWidth="1.2"
                      />
                    )}
                    <circle
                      cx={dist.svgX}
                      cy={dist.svgY}
                      r={active ? 8 : 6.5}
                      fill={active ? '#B88A2E' : '#14533C'}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                    <text
                      x={dist.svgX}
                      y={dist.svgY - 13}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="700"
                      fill="#0F1F18"
                    >
                      {dist.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {UGANDA_PILOT_DISTRICTS.map((dist) => (
              <button
                key={dist.id}
                type="button"
                onClick={() => setSelectedDistrictId(dist.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                  dist.id === selectedDistrictId
                    ? 'bg-[#0F3D2E] text-white border-[#0F3D2E]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#14533C]'
                }`}
              >
                {dist.name}
              </button>
            ))}
          </div>
        </div>

        {/* Right: District Field Role + Documentary Context Photo */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#9D7320]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selectedDistrict.region}</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0F1F18]">
                  {selectedDistrict.name} Pilot Node
                </h2>
              </div>
              <div className="text-right font-mono text-xs text-slate-500">
                <div>Elev. {selectedDistrict.elevation}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-3.5">
                <div className="font-mono text-slate-500">Agro-Ecological Profile</div>
                <div className="font-medium text-[#0F1F18] mt-1">
                  {selectedDistrict.rainPattern}
                </div>
              </div>
              <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-3.5">
                <div className="font-mono text-slate-500">Local Stakeholders</div>
                <div className="font-medium text-[#0F1F18] mt-1">
                  {selectedDistrict.partners}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono text-[#0F3D2E] font-semibold">
                Field Testing &amp; Farmer Engagement Focus
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedDistrict.pilotFocus}
              </p>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4">
              <div className="text-xs font-mono text-[#9D7320] font-semibold">
                Sample Collection &amp; Model Training Contribution
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedDistrict.samplingRole}
              </p>
            </div>
          </div>

          {/* Documentary Field Context */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="aspect-video bg-slate-100">
              <img
                src={SAMPLE_IMAGES.ugandaField}
                alt="Ugandan smallholder maize cooperative aggregation store"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 text-xs text-slate-600 leading-relaxed">
              <strong className="text-[#0F1F18]">Field Deployment Context:</strong>{' '}
              Designed for cooperative intake tables and rural maize storage depots where portable battery power, dust-sealed optical chambers, and offline queuing allow pre-screening before grain enters bulk aggregation.
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Partnership Ecosystem */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <div className="text-xs font-mono text-[#9D7320]">
            Proposed Multi-Stakeholder Collaboration Framework
          </div>
          <h2 className="font-display text-xl font-bold text-[#0F1F18]">
            Target Partnership Categories in Uganda
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
          {[
            {
              group: 'Agricultural Cooperatives',
              role: 'Aggregation-point testing, farmer awareness, and multi-season sample sourcing across Masindi, Lira, and Soroti.',
            },
            {
              group: 'Universities',
              role: 'Joint optical engineering, computer vision research, and student field validation (e.g., Makerere & regional agritech faculties).',
            },
            {
              group: 'Agricultural Research Institutions',
              role: 'Access to reference mycotoxin laboratories, ELISA/HPLC ground-truth assays, and maize pathology expertise (e.g., NARO).',
            },
            {
              group: 'Grain Processors & Millers',
              role: 'High-throughput intake screening trials and commercial feedback on sorting and lot segregation workflows.',
            },
            {
              group: 'Government & Standards Agencies',
              role: 'Alignment with East African grain quality standards, biosafety protocols, and national food-safety surveillance (e.g., UNBS / MAAIF).',
            },
          ].map((partner) => (
            <div
              key={partner.group}
              className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-4 space-y-1.5"
            >
              <div className="font-display font-bold text-sm text-[#0F3D2E]">
                {partner.group}
              </div>
              <p className="text-slate-600 leading-relaxed">{partner.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
