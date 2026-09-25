import React, { useState } from 'react';
import { Calculator, Zap } from 'lucide-react';
import { formatINR } from '../utils/formatters';

interface Props {
  onOptimize: (budget: number) => void;
  loading: boolean;
}

const BudgetPlanner: React.FC<Props> = ({ onOptimize, loading }) => {
  const [budget, setBudget] = useState(1000000);

  const presets = [
    { label: '₹5L', value: 500000 },
    { label: '₹10L', value: 1000000 },
    { label: '₹50L', value: 5000000 },
    { label: '₹1Cr', value: 10000000 },
  ];

  return (
    <div className="glass-card-hover p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-2 rounded-xl bg-emerald-500/20">
          <Calculator size={18} className="text-emerald-400" />
        </div>
        <div>
          <p className="metric-label">Knapsack AI</p>
          <h3 className="text-base font-semibold text-slate-100">Budget Planner</h3>
        </div>
      </div>

      <div className="space-y-5">
        {/* Budget display */}
        <div className="rounded-xl p-4 text-center bg-emerald-500/10 border border-emerald-500/20">
          <p className="metric-label mb-1">Selected Budget</p>
          <p
            className="text-3xl font-bold text-emerald-400"
            style={{ textShadow: '0 0 20px rgba(16,185,129,0.4)' }}
          >
            {formatINR(budget)}
          </p>
        </div>

        {/* Slider */}
        <div>
          <input
            type="range"
            min={50000}
            max={20000000}
            step={50000}
            value={budget}
            onChange={(e) => setBudget(parseInt(e.target.value))}
            style={{
              background: `linear-gradient(to right, #10b981 0%, #10b981 ${
                ((budget - 50000) / (20000000 - 50000)) * 100
              }%, #1e293b ${
                ((budget - 50000) / (20000000 - 50000)) * 100
              }%, #1e293b 100%)`,
            }}
            className="w-full"
          />
          <div className="flex justify-between text-[10px] text-slate-600 mt-2 font-medium">
            <span>₹50K</span>
            <span>₹50L</span>
            <span>₹1Cr</span>
            <span>₹2Cr</span>
          </div>
        </div>

        {/* Quick presets */}
        <div>
          <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider font-semibold">Quick Presets</p>
          <div className="grid grid-cols-4 gap-2">
            {presets.map((p) => (
              <button
                key={p.value}
                onClick={() => setBudget(p.value)}
                className={`py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${
                  budget === p.value
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : 'border-slate-700 text-slate-500 hover:border-slate-600 hover:text-slate-300'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom input */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Custom Amount (₹)
          </label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(parseInt(e.target.value) || 0)}
            className="dark-input"
            min={0}
            placeholder="Enter budget in ₹"
          />
        </div>

        {/* Run optimization */}
        <button
          onClick={() => onOptimize(budget)}
          disabled={loading || budget <= 0}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Optimizing...
            </>
          ) : (
            <>
              <Zap size={15} />
              Run AI Optimizer
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default BudgetPlanner;
