import React, { useState } from 'react';
import { HARDWARE_BLOCKS, HardwareBlock } from '../data/agrosafeData';

const GROUP_STYLES: Record<
  HardwareBlock['group'],
  { label: string; border: string; badge: string; dot: string }
> = {
  optics: {
    label: 'Optical & Chamber Subsystem',
    border: 'border-[#6D28D9]/40',
    badge: 'text-[#5B21B6]',
    dot: 'bg-[#6D28D9]',
  },
  control: {
    label: 'Deterministic Control',
    border: 'border-[#14533C]/40',
    badge: 'text-[#0F3D2E]',
    dot: 'bg-[#14533C]',
  },
  compute: {
    label: 'Embedded Compute & UI',
    border: 'border-[#0369A1]/40',
    badge: 'text-[#0369A1]',
    dot: 'bg-[#0369A1]',
  },
  power: {
    label: 'Power & Cloud Telemetry',
    border: 'border-[#B88A2E]/50',
    badge: 'text-[#9D7320]',
    dot: 'bg-[#B88A2E]',
  },
};

// Positions inside a 920 x 470 SVG engineering schematic
const NODE_POSITIONS: Record<string, { x: number; y: number; w: number; h: number }> = {
  'uv-module': { x: 40, y: 40, w: 220, h: 78 },
  chamber: { x: 40, y: 185, w: 220, h: 78 },
  tray: { x: 40, y: 335, w: 220, h: 78 },
  'camera-module': { x: 350, y: 40, w: 220, h: 78 },
  mcu: { x: 350, y: 185, w: 220, h: 78 },
  battery: { x: 350, y: 335, w: 220, h: 78 },
  compute: { x: 660, y: 185, w: 220, h: 78 },
  display: { x: 660, y: 40, w: 220, h: 78 },
  comms: { x: 660, y: 335, w: 220, h: 78 },
};

interface ConnectionDef {
  from: string;
  to: string;
  label: string;
  type: 'optical' | 'control' | 'data' | 'power';
}

const CONNECTIONS: ConnectionDef[] = [
  { from: 'uv-module', to: 'chamber', label: '365 nm / 5000K Beam', type: 'optical' },
  { from: 'tray', to: 'chamber', label: '145 mm Monolayer Plane', type: 'optical' },
  { from: 'chamber', to: 'camera-module', label: '>400 nm Fluorescence', type: 'optical' },
  { from: 'mcu', to: 'uv-module', label: 'PWM + PD Feedback', type: 'control' },
  { from: 'mcu', to: 'chamber', label: 'Hall Interlock', type: 'control' },
  { from: 'mcu', to: 'camera-module', label: 'Sync Trigger', type: 'control' },
  { from: 'camera-module', to: 'compute', label: 'MIPI CSI-2 Raw', type: 'data' },
  { from: 'mcu', to: 'compute', label: 'UART Telemetry', type: 'control' },
  { from: 'compute', to: 'display', label: 'DSI Framebuffer', type: 'data' },
  { from: 'compute', to: 'comms', label: 'HTTPS / MQTT Queue', type: 'data' },
  { from: 'battery', to: 'mcu', label: '3.3V / 12V Rail', type: 'power' },
  { from: 'battery', to: 'compute', label: '5V Regulated', type: 'power' },
  { from: 'battery', to: 'comms', label: '3.3V Modem', type: 'power' },
];

const BUS_COLORS: Record<ConnectionDef['type'], string> = {
  optical: '#6D28D9',
  control: '#14533C',
  data: '#0369A1',
  power: '#B88A2E',
};

export const HardwareArchitecture: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('compute');
  const [busFilter, setBusFilter] = useState<'all' | ConnectionDef['type']>('all');

  const selectedBlock =
    HARDWARE_BLOCKS.find((b) => b.id === selectedId) || HARDWARE_BLOCKS[0];

  const isHighlighted = (blockId: string) =>
    blockId === selectedId || selectedBlock.connections.includes(blockId);

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#9D7320]">
            <span>Section 02</span>
            <span aria-hidden="true">·</span>
            <span>Electromechanical &amp; Optical Systems Block Diagram</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F18] text-balance">
            Internal Hardware Architecture
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Nine modular subsystems coordinate controlled ultraviolet excitation, zero-ambient optical capture, real-time safety interlocks, edge preprocessing, and resilient cloud synchronization. Select any block or signal bus to inspect its electrical and optical interfaces.
          </p>
        </div>

        {/* Bus Filter Segmented Control */}
        <div className="flex flex-wrap items-center gap-1 bg-white border border-slate-200 p-1 rounded-lg shrink-0">
          {(
            [
              { id: 'all', label: 'All Buses' },
              { id: 'optical', label: 'Optical Path' },
              { id: 'control', label: 'Control / PWM' },
              { id: 'data', label: 'Image & Data' },
              { id: 'power', label: 'Power Rails' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setBusFilter(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                busFilter === item.id
                  ? 'bg-[#0F3D2E] text-white'
                  : 'text-slate-600 hover:text-[#0F3D2E] hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive SVG Engineering Block Schematic */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="text-xs font-mono text-slate-500">
            Interactive Block Schematic — Click any subsystem block to trace active interconnects
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#6D28D9] inline-block" /> Optical
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#14533C] inline-block" /> Control/Interlock
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#0369A1] inline-block" /> Image/Data
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#B88A2E] inline-block" /> Power Bus
            </span>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 920 455"
            className="w-full min-w-[720px] h-auto select-none"
            role="img"
            aria-label="AgroSafe AI internal hardware block diagram"
          >
            {/* Subtle zone background containers */}
            <rect
              x="20"
              y="18"
              width="260"
              height="418"
              rx="10"
              fill="#F8F7FC"
              stroke="#DDD6FE"
              strokeDasharray="4 4"
            />
            <text x="34" y="34" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#5B21B6">
              OPTICAL CAVITY ZONE
            </text>

            <rect
              x="330"
              y="18"
              width="260"
              height="418"
              rx="10"
              fill="#F4F8F6"
              stroke="#CBE0D5"
              strokeDasharray="4 4"
            />
            <text x="344" y="34" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#14533C">
              REAL-TIME CONTROL &amp; POWER
            </text>

            <rect
              x="640"
              y="18"
              width="260"
              height="418"
              rx="10"
              fill="#F5F8FA"
              stroke="#CBD5E1"
              strokeDasharray="4 4"
            />
            <text x="654" y="34" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#0369A1">
              EDGE COMPUTE &amp; TELEMETRY
            </text>

            {/* Interconnect Lines */}
            {CONNECTIONS.map((conn, idx) => {
              if (busFilter !== 'all' && conn.type !== busFilter) return null;
              const p1 = NODE_POSITIONS[conn.from];
              const p2 = NODE_POSITIONS[conn.to];
              const x1 = p1.x + p1.w / 2;
              const y1 = p1.y + p1.h / 2;
              const x2 = p2.x + p2.w / 2;
              const y2 = p2.y + p2.h / 2;
              const active =
                conn.from === selectedId || conn.to === selectedId;
              const strokeColor = BUS_COLORS[conn.type];

              const midX = (x1 + x2) / 2;
              const midY = (y1 + y2) / 2;

              return (
                <g key={`${conn.from}-${conn.to}-${idx}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={strokeColor}
                    strokeWidth={active ? 2.6 : 1.3}
                    strokeOpacity={active ? 0.95 : 0.3}
                    strokeDasharray={conn.type === 'power' ? '5 3' : undefined}
                  />
                  {active && (
                    <g>
                      <rect
                        x={midX - 52}
                        y={midY - 9}
                        width="104"
                        height="18"
                        rx="3"
                        fill="#FFFFFF"
                        stroke={strokeColor}
                        strokeWidth="1"
                      />
                      <text
                        x={midX}
                        y={midY + 3.5}
                        textAnchor="middle"
                        fontSize="9"
                        fontFamily="IBM Plex Mono, monospace"
                        fill="#0F1F18"
                        fontWeight="600"
                      >
                        {conn.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Hardware Block Nodes */}
            {HARDWARE_BLOCKS.map((block) => {
              const pos = NODE_POSITIONS[block.id];
              const isSelected = block.id === selectedId;
              const isNeighbor = isHighlighted(block.id);
              const style = GROUP_STYLES[block.group];

              return (
                <g
                  key={block.id}
                  onClick={() => setSelectedId(block.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(block.id);
                    }
                  }}
                >
                  <rect
                    x={pos.x}
                    y={pos.y}
                    width={pos.w}
                    height={pos.h}
                    rx="8"
                    fill={isSelected ? '#0F3D2E' : '#FFFFFF'}
                    stroke={
                      isSelected
                        ? '#D4A843'
                        : isNeighbor
                        ? '#14533C'
                        : '#CBD5E1'
                    }
                    strokeWidth={isSelected ? 2.5 : isNeighbor ? 1.8 : 1.2}
                    opacity={isNeighbor ? 1 : 0.65}
                  />
                  <text
                    x={pos.x + 12}
                    y={pos.y + 22}
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fill={isSelected ? '#FFFFFF' : '#0F1F18'}
                  >
                    {block.title}
                  </text>
                  <text
                    x={pos.x + 12}
                    y={pos.y + 40}
                    fontSize="10"
                    fontFamily="DM Sans, sans-serif"
                    fill={isSelected ? '#CBD5E1' : '#475569'}
                  >
                    {block.subtitle}
                  </text>
                  <text
                    x={pos.x + 12}
                    y={pos.y + 62}
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono, monospace"
                    fill={isSelected ? '#D4A843' : '#64748B'}
                  >
                    {block.voltage} · {block.protocol}
                  </text>
                  <circle
                    cx={pos.x + pos.w - 14}
                    cy={pos.y + 18}
                    r="4"
                    fill={
                      isSelected
                        ? '#D4A843'
                        : style.dot.includes('6D28D9')
                        ? '#6D28D9'
                        : style.dot.includes('14533C')
                        ? '#14533C'
                        : style.dot.includes('0369A1')
                        ? '#0369A1'
                        : '#B88A2E'
                    }
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Selected Block Detail + All 9 Subsystems Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="space-y-1.5 border-b border-slate-100 pb-4">
            <div className="text-xs font-mono text-[#9D7320]">
              {GROUP_STYLES[selectedBlock.group].label}
            </div>
            <h2 className="font-display text-xl font-bold text-[#0F1F18]">
              {selectedBlock.title}
            </h2>
            <p className="text-xs font-mono text-slate-500">{selectedBlock.subtitle}</p>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {selectedBlock.description}
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-3">
              <div className="text-[11px] font-mono text-slate-500">Power Domain</div>
              <div className="text-xs font-mono font-semibold text-[#0F3D2E] mt-1">
                {selectedBlock.voltage}
              </div>
            </div>
            <div className="bg-[#F6F8F7] border border-slate-200 rounded-lg p-3">
              <div className="text-[11px] font-mono text-slate-500">Bus / Interface</div>
              <div className="text-xs font-mono font-semibold text-[#0F3D2E] mt-1">
                {selectedBlock.protocol}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-mono text-slate-500">
              Directly Coupled Subsystems ({selectedBlock.connections.length})
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedBlock.connections.map((cid) => {
                const target = HARDWARE_BLOCKS.find((b) => b.id === cid);
                if (!target) return null;
                return (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => setSelectedId(cid)}
                    className="px-2.5 py-1 text-xs font-medium bg-[#F3F7F5] text-[#0F3D2E] border border-slate-200 rounded hover:border-[#14533C] cursor-pointer"
                  >
                    {target.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Complete 9-Block Engineering Specification Table */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-display text-sm font-semibold text-[#0F1F18]">
              Subsystem Interface Summary
            </h3>
            <span className="text-xs font-mono text-slate-500">9 Core Modules</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F6F8F7] border-b border-slate-200 text-slate-500 font-mono">
                  <th className="py-3 px-4 font-medium">Subsystem</th>
                  <th className="py-3 px-4 font-medium">Power Rail</th>
                  <th className="py-3 px-4 font-medium">Interface</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {HARDWARE_BLOCKS.map((b) => {
                  const active = b.id === selectedId;
                  return (
                    <tr
                      key={b.id}
                      onClick={() => setSelectedId(b.id)}
                      className={`cursor-pointer transition-colors ${
                        active ? 'bg-[#F3F7F5]' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#0F1F18]">{b.title}</div>
                        <div className="text-slate-500 text-[11px]">{b.subtitle}</div>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-700 whitespace-nowrap">
                        {b.voltage}
                      </td>
                      <td className="py-3 px-4 font-mono text-[#14533C] whitespace-nowrap">
                        {b.protocol}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
