import React from 'react';
import EmissionCards from '../components/EmissionCards';
import EmissionPieChart from '../components/EmissionPieChart';
import EmissionTrendChart from '../components/EmissionTrendChart';
import AnomalyAlert from '../components/AnomalyAlert';
import { useEmissions } from '../hooks/useEmissions';
import { BarChart3, RefreshCw } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { summary, forecast, anomalies, loading, error } = useEmissions();

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 size={16} className="text-emerald-400" />
            <p className="metric-label">Overview</p>
          </div>
          <h1 className="text-2xl font-bold text-slate-50 tracking-tight">
            Emission Dashboard
          </h1>
          <p className="text-slate-400 text-sm mt-0.5">
            Real-time carbon emission monitoring &amp; analytics
          </p>
        </div>
        <div className="flex items-center gap-2">
          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <RefreshCw size={12} className="animate-spin" />
              Refreshing...
            </div>
          )}
          <span className="badge-emerald">Live</span>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
          <div className="w-2 h-2 rounded-full bg-rose-500 flex-shrink-0" />
          <p className="text-rose-400 text-sm">{error}</p>
        </div>
      )}

      <EmissionCards summary={summary} loading={loading} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <EmissionPieChart breakdown={summary?.breakdown || []} />
        <EmissionTrendChart data={forecast} />
      </div>

      <AnomalyAlert anomalies={anomalies} />
    </div>
  );
};

export default Dashboard;
