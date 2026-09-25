import React from 'react';
import { TrendingDown, TrendingUp, Target, Leaf, Activity } from 'lucide-react';
import { formatTons } from '../utils/formatters';
import type { EmissionSummary } from '../types';

interface Props {
  summary: EmissionSummary | null;
  loading: boolean;
}

const EmissionCards: React.FC<Props> = ({ summary, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass-card p-6 animate-pulse">
            <div className="h-3 bg-slate-800 rounded w-1/3 mb-4"></div>
            <div className="h-8 bg-slate-800 rounded w-2/3 mb-3"></div>
            <div className="h-3 bg-slate-800 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!summary) return null;

  const cards = [
    {
      label: 'Total CO₂ Emissions',
      value: formatTons(summary.total_co2_tons),
      subLabel: 'Current Period',
      trend: '+3.2%',
      trendUp: true,
      icon: Activity,
      gradient: 'from-rose-500/20 to-rose-600/10',
      iconBg: 'bg-rose-500/20',
      iconColor: 'text-rose-400',
      borderAccent: 'border-rose-500/20',
      trendClass: 'badge-rose',
      glowClass: 'glow-rose',
    },
    {
      label: 'Carbon Budget',
      value: formatTons(summary.budget_tons),
      subLabel: 'Annual Target',
      trend: 'On Track',
      trendUp: false,
      icon: Target,
      gradient: 'from-cyan-500/20 to-cyan-600/10',
      iconBg: 'bg-cyan-500/20',
      iconColor: 'text-cyan-400',
      borderAccent: 'border-cyan-500/20',
      trendClass: 'badge-cyan',
      glowClass: 'glow-cyan',
    },
    {
      label: 'Budget Remaining',
      value: formatTons(summary.saved_tons),
      subLabel: 'Available to spend',
      trend: '-8.1%',
      trendUp: false,
      icon: Leaf,
      gradient: 'from-emerald-500/20 to-emerald-600/10',
      iconBg: 'bg-emerald-500/20',
      iconColor: 'text-emerald-400',
      borderAccent: 'border-emerald-500/20',
      trendClass: 'badge-emerald',
      glowClass: 'glow-emerald',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className={`glass-card-hover p-6 ${card.borderAccent} group cursor-default animate-fade-in`}
          >
            <div className="flex items-start justify-between mb-5">
              <div
                className={`p-3 rounded-xl ${card.iconBg} bg-gradient-to-br ${card.gradient} transition-all duration-300 group-hover:scale-110`}
              >
                <Icon className={card.iconColor} size={22} />
              </div>
              <span className={`${card.trendClass} flex items-center gap-1`}>
                {card.trendUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {card.trend}
              </span>
            </div>
            <div>
              <p className="metric-label mb-1">{card.label}</p>
              <p className={`text-3xl font-bold text-slate-50 tracking-tight mb-1`}>
                {card.value}
              </p>
              <p className="text-xs text-slate-500">{card.subLabel}</p>
            </div>
            {/* Subtle bottom bar accent */}
            <div
              className={`mt-4 h-0.5 w-full rounded-full opacity-30 bg-gradient-to-r ${card.gradient}`}
            />
          </div>
        );
      })}
    </div>
  );
};

export default EmissionCards;
