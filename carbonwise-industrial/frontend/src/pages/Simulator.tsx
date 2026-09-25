import React from 'react';
import SimulatorSlider from '../components/SimulatorSlider';
import { useOptimize } from '../hooks/useOptimize';
import { Sliders, AlertCircle, Info } from 'lucide-react';

const Simulator: React.FC = () => {
  const { simulation, loading, error, simulate } = useOptimize();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Sliders size={16} className="text-cyan-400" />
          <p className="metric-label">Scenario Planning</p>
        </div>
        <h1 className="text-2xl font-bold text-slate-50 tracking-tight">What-If Simulator</h1>
        <p className="text-slate-400 text-sm mt-0.5">
          Explore budget scenarios and their projected impact on CO₂ emissions
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
          <AlertCircle size={16} className="text-rose-400 flex-shrink-0" />
          <p className="text-rose-400 text-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 max-w-2xl">
          <SimulatorSlider
            onSimulate={simulate}
            simulation={simulation}
            loading={loading}
          />
        </div>
        {/* Info side panel */}
        <div className="glass-card p-5 h-fit">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-lg bg-cyan-500/20">
              <Info size={14} className="text-cyan-400" />
            </div>
            <p className="text-sm font-semibold text-slate-200">How It Works</p>
          </div>
          <div className="space-y-3 text-xs text-slate-400 leading-relaxed">
            <p>
              The simulator uses our <span className="text-slate-200 font-medium">Knapsack optimization</span> model
              to select the best combination of reduction actions within your chosen budget.
            </p>
            <p>
              Drag the slider to explore different budget levels and instantly see the projected
              CO₂ reduction, remaining emissions, and how many actions can be implemented.
            </p>
            <div className="pt-2 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>CO₂ Reduced — tons avoided per period</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                <span>Reduction % — vs baseline emissions</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                <span>Progress gauge — distance to carbon neutral</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
