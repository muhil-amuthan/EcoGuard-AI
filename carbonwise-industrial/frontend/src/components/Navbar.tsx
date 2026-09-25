import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BarChart3, Upload, Calculator, Sliders, Cpu, Leaf, Zap, Menu, X } from 'lucide-react';
import { getGridIntensity } from '../api/gridApi';

const navItems = [
  { path: '/', label: 'Dashboard', icon: BarChart3 },
  { path: '/data', label: 'Data Input', icon: Upload },
  { path: '/optimize', label: 'Optimizer', icon: Calculator },
  { path: '/simulator', label: 'Simulator', icon: Sliders },
  { path: '/automation', label: 'Automation', icon: Cpu },
];

const Navbar: React.FC = () => {
  const location = useLocation();
  const [gridIntensity, setGridIntensity] = useState<number | null>(null);
  const [gridStatus, setGridStatus] = useState<string>('green');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fetchGrid = async () => {
      try {
        const data = await getGridIntensity();
        setGridIntensity(data.grid_intensity);
        setGridStatus(data.status);
      } catch {
        // silently fail
      }
    };
    fetchGrid();
  }, []);

  const statusColors: Record<string, string> = {
    green: 'text-emerald-400 bg-emerald-500',
    moderate: 'text-amber-400 bg-amber-500',
    high: 'text-rose-400 bg-rose-500',
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b border-slate-800/80"
      style={{
        background: 'rgba(2, 6, 23, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center relative"
              style={{
                background: 'linear-gradient(135deg, #10b981, #06b6d4)',
                boxShadow: '0 0 16px rgba(16,185,129,0.5)',
              }}
            >
              <Leaf size={18} className="text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold text-slate-50 leading-none tracking-tight">
                CarbonWise
              </span>
              <span className="text-[10px] font-semibold tracking-widest uppercase text-emerald-400 leading-none">
                Industrial
              </span>
            </div>
            {/* System online indicator */}
            <div className="hidden sm:flex items-center gap-1.5 ml-2 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] font-semibold tracking-widest uppercase text-emerald-400">
                System Online
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-emerald-400 bg-emerald-500/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-0.5 rounded-full bg-emerald-400"
                      style={{ boxShadow: '0 0 8px rgba(16,185,129,0.8)' }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Grid Status Chip */}
          <div className="hidden lg:flex items-center gap-2">
            {gridIntensity !== null && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/60 border border-slate-700/60">
                <Zap size={13} className="text-amber-400" />
                <span className="text-xs text-slate-400">Grid:</span>
                <span
                  className={`text-xs font-bold ${statusColors[gridStatus]?.split(' ')[0] ?? 'text-slate-300'}`}
                >
                  {gridIntensity.toFixed(2)} kg CO₂/kWh
                </span>
                <span className="relative flex h-2 w-2">
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${statusColors[gridStatus]?.split(' ')[1] ?? 'bg-slate-500'}`}
                  ></span>
                  <span
                    className={`relative inline-flex rounded-full h-2 w-2 ${statusColors[gridStatus]?.split(' ')[1] ?? 'bg-slate-500'}`}
                  ></span>
                </span>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800 px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-emerald-400 bg-emerald-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
