import React, { useState } from 'react';
import { Sliders, Sun, Truck, Zap, Recycle, RefreshCw } from 'lucide-react';
import { SimulatorParams, SimulatorResult } from '../types/optimization';
import { formatCurrency, formatTons } from '../utils/formatter';

interface SimulatorPanelProps {
  onSimulate: (params: SimulatorParams) => void;
  result: SimulatorResult | null;
  loading?: boolean;
}

export const SimulatorPanel: React.FC<SimulatorPanelProps> = ({
  onSimulate,
  result,
  loading = false,
}) => {
  const [params, setParams] = useState<SimulatorParams>({
    solar_capacity_kw: 250,
    energy_efficiency_pct: 15,
    fleet_electrification_pct: 40,
    waste_recycling_pct: 60,
  });

  const handleChange = (key: keyof SimulatorParams, val: number) => {
    const updated = { ...params, [key]: val };
    setParams(updated);
    onSimulate(updated);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Controls */}
      <div className="lg:col-span-6 p-6 rounded-2xl glass-card border border-white/10 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Sliders className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">Interactive What-If Scenario Builder</h3>
            <p className="text-xs text-slate-400">Simulate decarbonization levers & real-time emissions impact</p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Solar Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center space-x-2 text-amber-400">
                <Sun className="w-4 h-4" />
                <span>Rooftop Solar PV Installation (kWp)</span>
              </div>
              <span className="text-white font-bold">{params.solar_capacity_kw} kWp</span>
            </div>
            <input
              type="range"
              min={0}
              max={1000}
              step={25}
              value={params.solar_capacity_kw}
              onChange={(e) => handleChange('solar_capacity_kw', Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
          </div>

          {/* Energy Efficiency Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center space-x-2 text-emerald-400">
                <Zap className="w-4 h-4" />
                <span>HVAC & Process Energy Efficiency (%)</span>
              </div>
              <span className="text-white font-bold">{params.energy_efficiency_pct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={40}
              step={1}
              value={params.energy_efficiency_pct}
              onChange={(e) => handleChange('energy_efficiency_pct', Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
            />
          </div>

          {/* Fleet Electrification Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center space-x-2 text-cyan-400">
                <Truck className="w-4 h-4" />
                <span>Fleet & Yard Vehicle Electrification (%)</span>
              </div>
              <span className="text-white font-bold">{params.fleet_electrification_pct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={params.fleet_electrification_pct}
              onChange={(e) => handleChange('fleet_electrification_pct', Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Waste Diversion Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center space-x-2 text-purple-400">
                <Recycle className="w-4 h-4" />
                <span>Waste Landfill Diversion & Recycling (%)</span>
              </div>
              <span className="text-white font-bold">{params.waste_recycling_pct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={params.waste_recycling_pct}
              onChange={(e) => handleChange('waste_recycling_pct', Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
            />
          </div>
        </div>
      </div>

      {/* Results Comparison */}
      <div className="lg:col-span-6 p-6 rounded-2xl glass-card border border-white/10 flex flex-col justify-between space-y-6">
        <div>
          <h3 className="text-base font-bold text-slate-100">Simulated Before & After Footprint</h3>
          <p className="text-xs text-slate-400">Calculated emission reduction vs baseline operations</p>
        </div>

        {result ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 text-center">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Baseline Footprint</span>
                <p className="text-xl font-extrabold text-slate-300 mt-1">{formatTons(result.baseline_total_co2e_tons)}</p>
              </div>
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                <span className="text-[10px] text-emerald-400 uppercase font-semibold">Simulated Footprint</span>
                <p className="text-xl font-extrabold text-emerald-300 mt-1">{formatTons(result.simulated_total_co2e_tons)}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-400">Total Net Reduction</span>
                <p className="text-2xl font-extrabold text-white">{formatTons(result.co2e_reduction_tons)}</p>
              </div>
              <div className="text-right">
                <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 text-xs font-extrabold">
                  -{result.reduction_pct}% CO₂e
                </span>
                <p className="text-xs text-emerald-300 font-semibold mt-1">
                  Est. {formatCurrency(result.estimated_annual_cost_savings_usd)}/yr savings
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2 rounded bg-slate-900/40">
                <span className="text-slate-400">Scope 1 (Direct Fuel & Gas)</span>
                <span className="font-semibold text-slate-200">{result.scope_1_before} t → <strong className="text-emerald-400">{result.scope_1_after} t</strong></span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-900/40">
                <span className="text-slate-400">Scope 2 (Electricity Grid)</span>
                <span className="font-semibold text-slate-200">{result.scope_2_before} t → <strong className="text-emerald-400">{result.scope_2_after} t</strong></span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-900/40">
                <span className="text-slate-400">Scope 3 (Waste & Logistics)</span>
                <span className="font-semibold text-slate-200">{result.scope_3_before} t → <strong className="text-emerald-400">{result.scope_3_after} t</strong></span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-400 text-sm">
            Adjust sliders to run real-time what-if simulation.
          </div>
        )}
      </div>
    </div>
  );
};
