import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';
import type { ForecastPoint } from '../types';

interface Props {
  data: ForecastPoint[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="glass-card border border-slate-700 px-4 py-3 text-sm"
        style={{ boxShadow: '0 0 24px rgba(0,0,0,0.7)' }}
      >
        <p className="text-slate-400 mb-2 text-xs font-semibold">
          {new Date(label).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
        </p>
        {payload.map((p: any) => (
          <p key={p.dataKey} className="font-semibold" style={{ color: p.color }}>
            {p.name}:{' '}
            <span className="text-slate-200">
              {p.value != null ? `${Number(p.value).toFixed(2)} tons` : '—'}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const EmissionTrendChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="glass-card p-6 flex flex-col items-center justify-center min-h-[320px]">
        <p className="metric-label mb-2">Emission Trend & Forecast</p>
        <p className="text-slate-500 text-sm">No forecast data available</p>
      </div>
    );
  }

  const chartData = data.map((d) => ({
    date: d.date,
    actual: d.is_forecast ? null : d.co2_tons,
    forecast: d.is_forecast ? d.co2_tons : null,
  }));

  // Bridge gap between actual and forecast
  const lastActualIndex = data.findIndex((d) => d.is_forecast) - 1;
  if (lastActualIndex >= 0 && lastActualIndex + 1 < chartData.length) {
    chartData[lastActualIndex + 1].actual = chartData[lastActualIndex].actual;
  }

  return (
    <div className="glass-card-hover p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="metric-label mb-1">Emission Trend</p>
          <h3 className="text-lg font-semibold text-slate-100">Historical & Forecast</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="badge-emerald">Actual</span>
          <span className="badge-amber">Forecast</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <AreaChart data={chartData} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="gradActual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradForecast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.25} />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(148,163,184,0.08)"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => {
              const d = new Date(val);
              return `${d.getDate()}/${d.getMonth() + 1}`;
            }}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#64748b' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="actual"
            name="Actual"
            stroke="#10b981"
            strokeWidth={2.5}
            fill="url(#gradActual)"
            dot={false}
            activeDot={{ r: 5, fill: '#10b981', strokeWidth: 0 }}
            connectNulls={false}
          />
          <Area
            type="monotone"
            dataKey="forecast"
            name="Forecast"
            stroke="#f59e0b"
            strokeWidth={2}
            strokeDasharray="6 4"
            fill="url(#gradForecast)"
            dot={false}
            activeDot={{ r: 5, fill: '#f59e0b', strokeWidth: 0 }}
            connectNulls={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmissionTrendChart;
