import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { ForecastPoint } from '../types/optimization';
import { customTooltipStyle } from '../utils/chartConfig';

interface ForecastChartProps {
  forecastData: ForecastPoint[];
}

export const ForecastChart: React.FC<ForecastChartProps> = ({ forecastData }) => {
  return (
    <div className="p-6 rounded-2xl glass-card border border-white/10 h-96 flex flex-col justify-between">
      <div>
        <h3 className="text-sm font-bold text-slate-100">Predictive Decarbonization Trajectory (2026-2027)</h3>
        <p className="text-xs text-slate-400">Baseline BAU projection vs Target trajectory & Planned actions</p>
      </div>

      <div className="h-72 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={forecastData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} />
            <Tooltip contentStyle={customTooltipStyle} />
            <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
            
            <Line type="monotone" dataKey="baseline_co2e_tons" name="Business As Usual (BAU)" stroke="#94a3b8" strokeDasharray="5 5" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="target_reduction_co2e_tons" name="SBTi Target Trajectory" stroke="#06b6d4" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="projected_with_actions_co2e_tons" name="Projected Trajectory (With Actions)" stroke="#10b981" strokeWidth={3} dot={{ r: 3, fill: '#10b981' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
