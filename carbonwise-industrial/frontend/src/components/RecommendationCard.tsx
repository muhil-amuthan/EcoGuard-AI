import React from 'react';
import { Lightbulb, DollarSign, Leaf, Clock, TrendingUp } from 'lucide-react';
import { DecarbonizationAction } from '../types/action';
import { formatCurrency, formatTons } from '../utils/formatter';

interface RecommendationCardProps {
  action: DecarbonizationAction;
  isSelected?: boolean;
  onToggleSelect?: (action: DecarbonizationAction) => void;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  action,
  isSelected = false,
  onToggleSelect,
}) => {
  return (
    <div className={`p-5 rounded-2xl glass-card border glass-card-hover transition-all flex flex-col justify-between ${
      isSelected ? 'border-emerald-500/50 bg-emerald-950/20' : 'border-white/10'
    }`}>
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20 flex items-center space-x-1">
            <Leaf className="w-3.5 h-3.5" />
            <span>{action.category}</span>
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-400 border border-white/5">
            {action.scope_target}
          </span>
        </div>

        <h4 className="text-base font-bold text-slate-100 mb-2">{action.name}</h4>
        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">{action.description}</p>
      </div>

      <div className="space-y-3 pt-3 border-t border-white/5">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <span className="text-slate-500 text-[10px] uppercase font-semibold">CAPEX Cost</span>
            <p className="font-extrabold text-white mt-0.5">{formatCurrency(action.cost)}</p>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <span className="text-emerald-400 text-[10px] uppercase font-semibold">Annual CO₂ Saved</span>
            <p className="font-extrabold text-emerald-300 mt-0.5">{formatTons(action.co2_reduction_tons)}</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
            <span>Savings: <strong className="text-slate-200">{formatCurrency(action.annual_savings_usd)}/yr</strong></span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Payback: <strong className="text-slate-200">{action.payback_period_years} yrs</strong></span>
          </div>
        </div>

        {onToggleSelect && (
          <button
            onClick={() => onToggleSelect(action)}
            className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
              isSelected
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30'
            }`}
          >
            {isSelected ? 'Remove from Plan' : 'Select Project'}
          </button>
        )}
      </div>
    </div>
  );
};
