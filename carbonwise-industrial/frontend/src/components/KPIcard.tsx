import React from 'react';
import { LucideIcon } from 'lucide-react';

interface KPIcardProps {
  title: string;
  value: string;
  subtitle?: string;
  change?: string;
  isPositive?: boolean;
  icon: LucideIcon;
  color?: 'emerald' | 'cyan' | 'purple' | 'amber';
}

export const KPIcard: React.FC<KPIcardProps> = ({
  title,
  value,
  subtitle,
  change,
  isPositive = true,
  icon: Icon,
  color = 'emerald',
}) => {
  const colorStyles = {
    emerald: 'from-emerald-500/10 to-teal-500/5 border-emerald-500/20 text-emerald-400',
    cyan: 'from-cyan-500/10 to-blue-500/5 border-cyan-500/20 text-cyan-400',
    purple: 'from-purple-500/10 to-pink-500/5 border-purple-500/20 text-purple-400',
    amber: 'from-amber-500/10 to-orange-500/5 border-amber-500/20 text-amber-400',
  }[color];

  return (
    <div className={`p-5 rounded-2xl bg-gradient-to-br ${colorStyles} border glass-card glass-card-hover relative overflow-hidden`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</span>
        <div className={`p-2.5 rounded-xl bg-slate-900/60 border border-white/5`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="mt-4">
        <h3 className="text-2xl font-extrabold tracking-tight text-white">{value}</h3>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </div>

      {change && (
        <div className="mt-3 flex items-center space-x-1.5 text-xs font-medium">
          <span className={`px-2 py-0.5 rounded-md ${isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
            {change}
          </span>
          <span className="text-slate-500">vs last month</span>
        </div>
      )}
    </div>
  );
};
