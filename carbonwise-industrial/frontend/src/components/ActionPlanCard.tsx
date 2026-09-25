import React from 'react';
import { CheckCircle2, Circle, Zap, Clock, TrendingDown, Banknote } from 'lucide-react';
import { formatTons, formatINR } from '../utils/formatters';
import type { ActionResult } from '../types';

interface Props {
  actions: ActionResult[];
  totalCo2Reduced: number;
  totalCost: number;
  efficiency: number;
}

const timelineMeta: Record<string, { label: string; cls: string }> = {
  NOW: { label: 'Immediate', cls: 'badge-emerald' },
  NEAR: { label: 'Near-term', cls: 'badge-cyan' },
  LONG: { label: 'Long-term', cls: 'badge-amber' },
};

const ActionPlanCard: React.FC<Props> = ({ actions, totalCo2Reduced, totalCost, efficiency }) => {
  if (!actions || actions.length === 0) {
    return (
      <div className="glass-card p-8 flex flex-col items-center justify-center min-h-[280px]">
        <Zap size={32} className="text-slate-600 mb-3" />
        <p className="text-slate-500 text-sm">Run the optimizer to generate an action plan</p>
      </div>
    );
  }

  return (
    <div className="glass-card-hover p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-2 rounded-xl bg-amber-500/20">
          <Zap className="text-amber-400" size={18} />
        </div>
        <div>
          <p className="metric-label">Optimizer Output</p>
          <h3 className="text-base font-semibold text-slate-100">Optimized Action Plan</h3>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="rounded-xl p-3 text-center bg-emerald-500/10 border border-emerald-500/20">
          <TrendingDown size={14} className="mx-auto text-emerald-400 mb-1" />
          <p className="text-lg font-bold text-emerald-400">{formatTons(totalCo2Reduced)}</p>
          <p className="metric-label text-[9px]">CO₂ Reduced</p>
        </div>
        <div className="rounded-xl p-3 text-center bg-cyan-500/10 border border-cyan-500/20">
          <Banknote size={14} className="mx-auto text-cyan-400 mb-1" />
          <p className="text-lg font-bold text-cyan-400">{formatINR(totalCost)}</p>
          <p className="metric-label text-[9px]">Total Cost</p>
        </div>
        <div className="rounded-xl p-3 text-center bg-amber-500/10 border border-amber-500/20">
          <Zap size={14} className="mx-auto text-amber-400 mb-1" />
          <p className="text-lg font-bold text-amber-400">{efficiency}</p>
          <p className="metric-label text-[9px]">t/₹L ROI</p>
        </div>
      </div>

      {/* Action list */}
      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {actions.map((action, idx) => {
          const tm = timelineMeta[action.timeline] || { label: action.timeline, cls: 'badge-slate' };
          return (
            <div
              key={idx}
              className={`rounded-xl p-4 border transition-all duration-200 animate-slide-in ${
                action.selected
                  ? 'border-emerald-500/30 bg-emerald-500/8'
                  : 'border-slate-700/60 bg-slate-800/30'
              }`}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {action.selected ? (
                    <CheckCircle2 size={18} className="text-emerald-400" />
                  ) : (
                    <Circle size={18} className="text-slate-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-slate-100 truncate">
                      {action.name}
                    </span>
                    <span className={tm.cls}>{tm.label}</span>
                    {action.selected && (
                      <span className="badge-emerald flex items-center gap-1">
                        <CheckCircle2 size={9} /> Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mb-2 line-clamp-2">{action.description}</p>
                  <div className="flex flex-wrap gap-3">
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <TrendingDown size={11} className="text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">
                        {action.co2_reduction_tons}t
                      </span>{' '}
                      CO₂
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Banknote size={11} className="text-cyan-400" />
                      <span className="text-cyan-400 font-semibold">
                        {formatINR(action.cost_inr)}
                      </span>
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={11} />
                      {action.timeline}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActionPlanCard;
