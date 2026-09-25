import React from 'react';
import { 
  LayoutDashboard, 
  UploadCloud, 
  Flame, 
  Lightbulb, 
  Calculator, 
  Sliders, 
  FileText 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
    { id: 'datainput', label: 'Data Input & Upload', icon: UploadCloud },
    { id: 'analysis', label: 'Hotspot Analysis', icon: Flame },
    { id: 'recommendations', label: 'Decarbonization Actions', icon: Lightbulb },
    { id: 'optimizer', label: 'Budget Optimizer', icon: Calculator },
    { id: 'simulator', label: 'What-If Simulator', icon: Sliders },
    { id: 'reports', label: 'PDF Sustainability Reports', icon: FileText },
  ];

  return (
    <aside className="w-64 bg-industrial-800/90 border-r border-white/10 flex flex-col justify-between shrink-0 min-h-[calc(100vh-4rem)] p-4">
      <div className="space-y-1">
        <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-3">
          Core Platform
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 text-emerald-400 border border-emerald-500/30 shadow-lg shadow-emerald-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-3.5 rounded-xl bg-gradient-to-br from-emerald-950/40 to-slate-900 border border-emerald-500/20 text-xs space-y-2">
        <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>Net-Zero Target 2030</span>
        </div>
        <p className="text-slate-400 leading-relaxed">
          50% decarbonization target by 2030 under SBTi industrial guidelines.
        </p>
      </div>
    </aside>
  );
};
