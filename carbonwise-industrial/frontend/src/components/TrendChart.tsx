import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { MonthlyTrendItem } from '../types/emission';
import { customTooltipStyle } from '../utils/chartConfig';

interface TrendChartProps {
  trendData: MonthlyTrendItem[];
}

export const TrendChart: React.FC<TrendChartProps> = ({ trendData }) => {
  return (
    <div className="p-6 rounded-2xl glass-card border border-white/10 h-96 flex flex-col justify-between">
      <div>
        <h3 className="text-sm font-bold text-slate-100">Monthly Emission Trend Breakdown</h3>
        <p className="text-xs text-slate-400">Historical Scope 1, Scope 2, and Scope 3 trajectory</p>
      </div>

      <div className="h-72 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="colorS1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorS2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorS3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} />
            <Tooltip contentStyle={customTooltipStyle} />
            <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
            <Area type="monotone" dataKey="scope_1_tons" name="Scope 1 (Direct)" stroke="#ef4444" fillOpacity={1} fill="url(#colorS1)" stackId="1" />
            <Area type="monotone" dataKey="scope_2_tons" name="Scope 2 (Electricity)" stroke="#10b981" fillOpacity={1} fill="url(#colorS2)" stackId="1" />
            <Area type="monotone" dataKey="scope_3_tons" name="Scope 3 (Supply Chain)" stroke="#06b6d4" fillOpacity={1} fill="url(#colorS3)" stackId="1" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
