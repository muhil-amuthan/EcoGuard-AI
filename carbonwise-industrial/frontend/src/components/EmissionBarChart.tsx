import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { CategoryBreakdown } from '../types/emission';
import { CATEGORY_COLORS } from '../utils/constants';
import { customTooltipStyle } from '../utils/chartConfig';

interface EmissionBarChartProps {
  categoryBreakdown?: CategoryBreakdown;
}

export const EmissionBarChart: React.FC<EmissionBarChartProps> = ({ categoryBreakdown }) => {
  const data = categoryBreakdown ? [
    { category: 'Grid Electricity', tons: categoryBreakdown.electricity_tons },
    { category: 'Natural Gas', tons: categoryBreakdown.natural_gas_tons },
    { category: 'Diesel Fuel', tons: categoryBreakdown.fuel_tons },
    { category: 'Logistics Freight', tons: categoryBreakdown.transport_tons },
    { category: 'Solid Waste', tons: categoryBreakdown.waste_tons },
  ] : [
    { category: 'Grid Electricity', tons: 1785.16 },
    { category: 'Natural Gas', tons: 301.92 },
    { category: 'Diesel Fuel', tons: 308.20 },
    { category: 'Logistics Freight', tons: 140.94 },
    { category: 'Solid Waste', tons: 44.23 },
  ];

  return (
    <div className="p-6 rounded-2xl glass-card border border-white/10 h-80 flex flex-col justify-between">
      <div>
        <h3 className="text-sm font-bold text-slate-100">Category-wise Emission Totals</h3>
        <p className="text-xs text-slate-400">Total metric tons CO₂e by energy vector & activity</p>
      </div>

      <div className="h-60 w-full mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="category" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} />
            <Tooltip contentStyle={customTooltipStyle} formatter={(val: any) => [`${val} tCO₂e`, 'CO₂e Tons']} />
            <Bar dataKey="tons" radius={[6, 6, 0, 0]}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
