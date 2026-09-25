import React from 'react';
import { Clock, Wrench, Building2, TrendingDown, Banknote } from 'lucide-react';
import { formatTons, formatINR } from '../utils/formatters';
import { TIMELINE_LABELS } from '../utils/constants';
import type { TimelineResponse } from '../types';

interface Props {
  timeline: TimelineResponse | null;
}

const phaseConfig = [
  {
    key: 'now' as const,
    icon: Clock,
    label: TIMELINE_LABELS.NOW,
    accent: 'emerald',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/25',
    iconBg: 'bg-emerald-500/20',
    iconColor: 'text-emerald-400',
    badgeCls: 'badge-emerald',
    dotColor: '#10b981',
  },
  {
    key: 'near' as const,
    icon: Wrench,
    label: TIMELINE_LABELS.NEAR,
    accent: 'amber',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/25',
    iconBg: 'bg-amber-500/20',
    iconColor: 'text-amber-400',
    badgeCls: 'badge-amber',
    dotColor: '#f59e0b',
  },
  {
    key: 'long' as const,
    icon: Building2,
    label: TIMELINE_LABELS.LONG,
    accent: 'cyan',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/25',
    iconBg: 'bg-cyan-500/20',
    iconColor: 'text-cyan-400',
    badgeCls: 'badge-cyan',
    dotColor: '#06b6d4',
  },
];

const TimelineView: React.FC<Props> = ({ timeline }) => {
  if (!timeline) {
    return (
      <div className="glass-card p-8 flex flex-col items-center justify-center">
        <Clock size={28} className="text-slate-600 mb-2" />
        <p className="text-slate-500 text-sm">No timeline data — run the optimizer first</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="metric-label mb-1">Roadmap</p>
        <h3 className="text-base font-semibold text-slate-100">Implementation Timeline</h3>
      </div>

      {phaseConfig.map(({ key, icon: Icon, label, bg, border, iconBg, iconColor, badgeCls, dotColor }) => {
        const actions = timeline[key];
        const totalCo2 = actions.reduce((sum, a) => sum + a.co2_reduction_tons, 0);
        const totalCost = actions.reduce((sum, a) => sum + a.cost_inr, 0);

        return (
          <div key={key} className={`rounded-2xl border ${bg} ${border} p-4`}>
            {/* Phase header */}
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-1.5 rounded-xl ${iconBg}`}>
                <Icon size={16} className={iconColor} />
              </div>
              <div className="flex-1">
                <h4 className={`text-sm font-semibold ${iconColor}`}>{label}</h4>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={badgeCls}>{actions.length} actions</span>
                {totalCo2 > 0 && (
                  <span className="text-xs text-slate-400 font-medium">
                    {formatTons(totalCo2)} · {formatINR(totalCost)}
                  </span>
                )}
              </div>
            </div>

            {actions.length === 0 ? (
              <p className="text-xs text-slate-600 pl-9">No actions planned for this phase</p>
            ) : (
              <div className="space-y-2 pl-9">
                {actions.map((action, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl p-3 bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div className="flex items-start gap-2">
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                          style={{ backgroundColor: dotColor, boxShadow: `0 0 6px ${dotColor}88` }}
                        />
                        <div>
                          <p className="text-sm font-semibold text-slate-200">{action.name}</p>
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{action.description}</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs font-semibold text-emerald-400 flex items-center gap-0.5 justify-end">
                          <TrendingDown size={10} />
                          {action.co2_reduction_tons}t
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-0.5 justify-end">
                          <Banknote size={9} />
                          {formatINR(action.cost_inr)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TimelineView;
