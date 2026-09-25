import React, { useEffect } from 'react';
import BudgetPlanner from '../components/BudgetPlanner';
import ActionPlanCard from '../components/ActionPlanCard';
import TimelineView from '../components/TimelineView';
import { useOptimize } from '../hooks/useOptimize';
import { Calculator, AlertCircle } from 'lucide-react';

const BudgetOptimizer: React.FC = () => {
  const { plan, timeline, loading, error, optimize, fetchTimeline } = useOptimize();

  useEffect(() => {
    fetchTimeline();
  }, []);

  const handleOptimize = async (budget: number) => {
    await optimize(budget);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Calculator size={16} className="text-emerald-400" />
          <p className="metric-label">AI Engine</p>
        </div>
        <h1 className="text-2xl font-bold text-slate-50 tracking-tight">Budget Optimizer</h1>
        <p className="text-slate-400 text-sm mt-0.5">
          Knapsack AI — maximize CO₂ reduction per ₹ invested
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
          <AlertCircle size={16} className="text-rose-400 flex-shrink-0" />
          <p className="text-rose-400 text-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div>
          <BudgetPlanner onOptimize={handleOptimize} loading={loading} />
        </div>
        <div className="lg:col-span-2">
          <ActionPlanCard
            actions={plan?.all_actions || []}
            totalCo2Reduced={plan?.total_co2_reduced || 0}
            totalCost={plan?.total_cost || 0}
            efficiency={plan?.efficiency || 0}
          />
        </div>
      </div>

      <TimelineView timeline={timeline} />
    </div>
  );
};

export default BudgetOptimizer;
