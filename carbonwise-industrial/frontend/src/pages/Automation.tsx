import React from 'react';
import GridStatusCard from '../components/GridStatusCard';
import { Cpu, Info } from 'lucide-react';

const Automation: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Cpu size={16} className="text-amber-400" />
          <p className="metric-label">IoT Control</p>
        </div>
        <h1 className="text-2xl font-bold text-slate-50 tracking-tight">
          Grid & Automation
        </h1>
        <p className="text-slate-400 text-sm mt-0.5">
          Live grid carbon intensity monitoring and ESP32 IoT relay control via MQTT
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <GridStatusCard />
        </div>

        {/* MQTT Info Panel */}
        <div className="space-y-4">
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-amber-500/20">
                <Info size={14} className="text-amber-400" />
              </div>
              <p className="text-sm font-semibold text-slate-200">MQTT Topics</p>
            </div>
            <div className="space-y-3 text-xs">
              <div className="rounded-lg p-2.5 bg-slate-800/60 border border-slate-700/60">
                <p className="text-slate-500 mb-0.5 font-semibold uppercase tracking-wider text-[9px]">Subscribe</p>
                <p className="text-emerald-400 font-mono break-all">carbonwise/relay/relay-1</p>
              </div>
              <div className="rounded-lg p-2.5 bg-slate-800/60 border border-slate-700/60">
                <p className="text-slate-500 mb-0.5 font-semibold uppercase tracking-wider text-[9px]">Publish Status</p>
                <p className="text-cyan-400 font-mono break-all">carbonwise/status/relay-1</p>
              </div>
              <div className="rounded-lg p-2.5 bg-slate-800/60 border border-slate-700/60">
                <p className="text-slate-500 mb-0.5 font-semibold uppercase tracking-wider text-[9px]">Heartbeat</p>
                <p className="text-amber-400 font-mono break-all">carbonwise/heartbeat</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-5">
            <p className="text-sm font-semibold text-slate-200 mb-3">Command Format</p>
            <pre className="text-[10px] text-emerald-400 bg-slate-950/60 rounded-lg p-3 overflow-x-auto font-mono leading-relaxed border border-slate-800">
{`{
  "device_id": "relay-1",
  "state": "ON",
  "source": "carbonwise"
}`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Automation;
