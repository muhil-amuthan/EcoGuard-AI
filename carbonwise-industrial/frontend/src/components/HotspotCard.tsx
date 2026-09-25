import React from 'react';
import { Flame, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { HotspotItem } from '../types/emission';

interface HotspotCardProps {
  hotspots: HotspotItem[];
  onSelectAction?: (actionId: string) => void;
}

export const HotspotCard: React.FC<HotspotCardProps> = ({ hotspots, onSelectAction }) => {
  return (
    <div className="p-6 rounded-2xl glass-card border border-white/10 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100">Top Carbon Emission Hotspots</h3>
            <p className="text-xs text-slate-400">Pareto 80/20 breakdown of major facility emission drivers</p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 text-xs font-semibold border border-rose-500/30 flex items-center space-x-1">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Priority Decarbonization Focus</span>
        </span>
      </div>

      <div className="space-y-3">
        {hotspots.map((item) => (
          <div
            key={item.rank}
            className="p-4 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between hover:border-emerald-500/30 transition-all group"
          >
            <div className="flex items-center space-x-3">
              <span className="w-7 h-7 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center text-xs font-extrabold border border-white/10">
                #{item.rank}
              </span>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="text-sm font-bold text-slate-200">{item.source_name}</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-800 text-slate-400 border border-white/5">
                    {item.scope}
                  </span>
                </div>
                <div className="w-48 bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-rose-500 to-amber-500 h-full rounded-full"
                    style={{ width: `${Math.min(100, item.percentage_contribution)}%` }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <span className="text-base font-extrabold text-white">{item.co2e_tons.toFixed(1)} tCO₂e</span>
                <p className="text-xs text-rose-400 font-semibold">{item.percentage_contribution}% of total</p>
              </div>

              {onSelectAction && (
                <button
                  onClick={() => onSelectAction(item.recommended_action_id)}
                  className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-all"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
