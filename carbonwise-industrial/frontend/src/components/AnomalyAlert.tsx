import React from 'react';
import { AlertTriangle, TrendingUp, TrendingDown, ShieldCheck } from 'lucide-react';
import type { Anomaly } from '../types';

interface Props {
  anomalies: Anomaly[];
}

const AnomalyAlert: React.FC<Props> = ({ anomalies }) => {
  if (!anomalies || anomalies.length === 0) {
    return (
      <div className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
        <ShieldCheck size={18} className="text-emerald-400 flex-shrink-0" />
        <p className="text-emerald-400 text-sm font-medium">
          No anomalies detected — All emission metrics within normal parameters
        </p>
        <span className="ml-auto badge-emerald">All Clear</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <AlertTriangle className="text-amber-400" size={18} />
        <h3 className="text-sm font-semibold text-slate-300 tracking-wide uppercase">
          Anomaly Alerts
        </h3>
        <span className="badge-amber">{anomalies.length} detected</span>
      </div>
      {anomalies.map((anomaly, idx) => (
        <div
          key={idx}
          className="glass-card border-amber-500/20 p-4 flex items-start gap-3 animate-slide-in"
          style={{ animationDelay: `${idx * 60}ms` }}
        >
          {anomaly.deviation_pct > 0 ? (
            <div className="p-1.5 rounded-lg bg-rose-500/20 flex-shrink-0">
              <TrendingUp className="text-rose-400" size={16} />
            </div>
          ) : (
            <div className="p-1.5 rounded-lg bg-cyan-500/20 flex-shrink-0">
              <TrendingDown className="text-cyan-400" size={16} />
            </div>
          )}
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-200">{anomaly.message}</p>
            <div className="flex flex-wrap gap-3 mt-2">
              <span className="text-xs text-slate-500">
                Actual: <span className="text-slate-300 font-medium">{anomaly.co2_tons} t</span>
              </span>
              <span className="text-xs text-slate-500">
                Expected: <span className="text-slate-300 font-medium">{anomaly.expected} t</span>
              </span>
              <span
                className={`text-xs font-semibold ${
                  anomaly.deviation_pct > 0 ? 'text-rose-400' : 'text-cyan-400'
                }`}
              >
                {anomaly.deviation_pct > 0 ? '+' : ''}
                {anomaly.deviation_pct}% deviation
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnomalyAlert;
