import React from 'react';
import { Flame } from 'lucide-react';
import { useEmissions } from '../hooks/useEmissions';
import EmissionPieChart from '../components/EmissionPieChart';

const CarbonAnalysis: React.FC = () => {
  const { summary, loading } = useEmissions();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Flame size={16} className="text-rose-400" />
          <p className="metric-label">Pareto Analysis</p>
        </div>
        <h1 className="text-2xl font-bold text-slate-50 tracking-tight">
          Carbon Hotspot Analysis
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">
          Identify top emission drivers and percentage contribution
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <EmissionPieChart breakdown={summary?.breakdown || []} />
      </div>
    </div>
  );
};

export default CarbonAnalysis;
