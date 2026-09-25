import React, { useState, useEffect } from 'react';
import { Sliders, TrendingDown, Target, Zap } from 'lucide-react';
import { formatINR, formatTons, formatPercentage } from '../utils/formatters';
import type { SimulateResponse } from '../types';

interface Props {
  onSimulate: (budget: number) => void;
  simulation: SimulateResponse | null;
  loading: boolean;
}

const SimulatorSlider: React.FC<Props> = ({ onSimulate, simulation, loading }) => {
  const [budget, setBudget] = useState(500000);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSimulate(budget);
    }, 500);
    return () => clearTimeout(timer);
  }, [budget]);

  const pct = simulation ? Math.min(simulation.reduction_pct, 100) : 0;
  const targetReached = simulation && simulation.reduction_pct >= 100;

  const sliderFillStyle = {
    background: `linear-gradient(to right, #10b981 0%, #06b6d4 ${pct}%, #1e293b ${pct}%, #1e293b 100%)`,
  };

  return (
    <div className="glass-card-hover p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-xl bg-cyan-500/20">
          <Sliders size={18} className="text-cyan-400" />
        </div>
        <div>
          <p className="metric-label">What-If Scenario</p>
          <h3 className="text-base font-semibold text-slate-100">Budget Simulator</h3>
        </div>
      </div>

      {/* Budget slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            Investment Budget
          </label>
          <span
            className="text-lg font-bold text-emerald-400"
            style={{ textShadow: '0 0 12px rgba(16,185,129,0.5)' }}
          >
            {formatINR(budget)}
          </span>
        </div>
        <input
          type="range"
          min={50000}
          max={20000000}
          step={50000}
          value={budget}
          onChange={(e) => setBudget(parseInt(e.target.value))}
          style={sliderFillStyle}
          className="w-full"
        />
        <div className="flex justify-between text-[10px] text-slate-600 mt-2 font-medium">
          <span>₹50K</span>
          <span>₹5L</span>
          <span>₹50L</span>
          <span>₹1Cr</span>
          <span>₹2Cr</span>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-8">
          <div
            className="w-8 h-8 rounded-full border-2 border-emerald-500/30 border-t-emerald-500 animate-spin"
          />
        </div>
      )}

      {simulation && !loading && (
        <div className="space-y-4 animate-fade-in">
          {/* Key metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl p-4 text-center bg-emerald-500/10 border border-emerald-500/20">
              <TrendingDown className="mx-auto text-emerald-400 mb-2" size={22} />
              <p className="text-2xl font-bold text-emerald-400">
                {formatTons(simulation.co2_reduced_tons)}
              </p>
              <p className="metric-label text-[10px] mt-1">CO₂ Reduced</p>
            </div>
            <div className="rounded-xl p-4 text-center bg-cyan-500/10 border border-cyan-500/20">
              <Target className="mx-auto text-cyan-400 mb-2" size={22} />
              <p className="text-2xl font-bold text-cyan-400">
                {formatPercentage(simulation.reduction_pct)}
              </p>
              <p className="metric-label text-[10px] mt-1">Reduction</p>
            </div>
          </div>

          {/* Stats row */}
          <div className="rounded-xl p-3 bg-slate-800/50 border border-slate-700/60 flex justify-between">
            <div className="text-center">
              <p className="metric-label text-[9px]">Remaining</p>
              <p className="text-sm font-bold text-slate-200">
                {formatTons(simulation.remaining_emissions_tons)}
              </p>
            </div>
            <div className="w-px bg-slate-700" />
            <div className="text-center">
              <p className="metric-label text-[9px]">Actions</p>
              <p className="text-sm font-bold text-slate-200">{simulation.actions_count}</p>
            </div>
            <div className="w-px bg-slate-700" />
            <div className="text-center">
              <p className="metric-label text-[9px]">Progress</p>
              <p className="text-sm font-bold text-slate-200">{pct.toFixed(1)}%</p>
            </div>
          </div>

          {/* Progress gauge bar */}
          <div>
            <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="absolute h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${pct}%`,
                  background: 'linear-gradient(to right, #10b981, #06b6d4)',
                  boxShadow: '0 0 10px rgba(16,185,129,0.5)',
                }}
              />
            </div>
            <div className="flex items-center justify-center mt-2">
              {targetReached ? (
                <span className="badge-emerald flex items-center gap-1">
                  <Zap size={10} />
                  🎯 Carbon Neutral Target Reached!
                </span>
              ) : (
                <span className="text-xs text-slate-500">
                  {(100 - simulation.reduction_pct).toFixed(1)}% remaining to carbon neutral
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SimulatorSlider;
