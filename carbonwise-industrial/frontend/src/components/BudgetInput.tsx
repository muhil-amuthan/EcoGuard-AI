import React, { useState } from 'react';
import { DollarSign, Sliders, Zap } from 'lucide-react';
import { formatCurrency } from '../utils/formatter';

interface BudgetInputProps {
  initialBudget?: number;
  onOptimize: (budget: number, minRoi: number) => void;
  loading?: boolean;
}

export const BudgetInput: React.FC<BudgetInputProps> = ({
  initialBudget = 250000,
  onOptimize,
  loading = false,
}) => {
  const [budget, setBudget] = useState<number>(initialBudget);
  const [minRoi, setMinRoi] = useState<number>(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOptimize(budget, minRoi);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 rounded-2xl glass-card border border-white/10 space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <DollarSign className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-100">Decarbonization Budget Allocator</h3>
          <p className="text-xs text-slate-400">Set CAPEX constraints to solve 0-1 Knapsack optimal action portfolio</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-300 mb-2">
            <span>Enterprise Sustainability Budget</span>
            <span className="text-emerald-400 font-extrabold">{formatCurrency(budget)}</span>
          </div>
          <input
            type="range"
            min={20000}
            max={600000}
            step={10000}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono-code">
            <span>$20,000</span>
            <span>$300,000</span>
            <span>$600,000</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-semibold text-slate-300 mb-2">
            <span>Minimum ROI Threshold (%)</span>
            <span className="text-cyan-400 font-extrabold">{minRoi}% ROI</span>
          </div>
          <input
            type="range"
            min={0}
            max={35}
            step={1}
            value={minRoi}
            onChange={(e) => setMinRoi(Number(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider hover:brightness-110 disabled:opacity-50 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20"
      >
        <Zap className="w-4 h-4 fill-slate-950" />
        <span>{loading ? 'Solving Knapsack Optimization...' : 'Run Budget Knapsack Optimization'}</span>
      </button>
    </form>
  );
};
