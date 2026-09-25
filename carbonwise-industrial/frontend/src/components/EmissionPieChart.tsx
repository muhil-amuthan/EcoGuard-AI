import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { EMISSION_COLORS, EMISSION_LABELS } from '../utils/constants';
import type { EmissionBreakdown } from '../types';

interface Props {
  breakdown: EmissionBreakdown[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div
        className="glass-card border border-slate-700 px-4 py-3 text-sm shadow-xl"
        style={{ boxShadow: '0 0 24px rgba(0,0,0,0.6)' }}
      >
        <p className="font-semibold text-slate-100 mb-1">{d.name}</p>
        <p className="text-slate-400">
          <span className="text-emerald-400 font-bold">{d.value.toFixed(2)}</span> tons CO₂
        </p>
        <p className="text-slate-500 text-xs">{d.percentage.toFixed(1)}% of total</p>
      </div>
    );
  }
  return null;
};

const EmissionPieChart: React.FC<Props> = ({ breakdown }) => {
  if (!breakdown || breakdown.length === 0) {
    return (
      <div className="glass-card p-6 flex flex-col items-center justify-center min-h-[320px]">
        <p className="metric-label mb-2">Emission Breakdown</p>
        <p className="text-slate-500 text-sm">No emission data available</p>
      </div>
    );
  }

  const data = breakdown.map((b) => ({
    name: EMISSION_LABELS[b.source] || b.source,
    value: b.co2_tons,
    percentage: b.percentage,
    color: EMISSION_COLORS[b.source] || '#64748b',
  }));

  const total = data.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="glass-card-hover p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="metric-label mb-1">Emission Breakdown</p>
          <h3 className="text-lg font-semibold text-slate-100">By Source</h3>
        </div>
        <span className="badge-rose">Live Data</span>
      </div>

      <div className="relative flex items-center justify-center" style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={105}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  opacity={0.9}
                  style={{ filter: `drop-shadow(0 0 6px ${entry.color}55)` }}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-2xl font-bold text-slate-50">{total.toFixed(1)}</p>
          <p className="text-[10px] font-semibold tracking-widest uppercase text-slate-500">Tons CO₂</p>
        </div>
      </div>

      {/* Custom legend */}
      <div className="mt-5 space-y-2">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: entry.color, boxShadow: `0 0 6px ${entry.color}88` }}
              />
              <span className="text-xs text-slate-400">{entry.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-300">
                {entry.value.toFixed(1)}t
              </span>
              <span
                className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${entry.color}18`,
                  color: entry.color,
                  border: `1px solid ${entry.color}33`,
                }}
              >
                {entry.percentage.toFixed(0)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmissionPieChart;
