import React, { useState, useEffect } from 'react';
import { Zap, Sun, Wind, Power, Activity, Thermometer, RefreshCw } from 'lucide-react';
import { getGridIntensity, controlDevice, getDeviceStatus } from '../api/gridApi';
import type { GridIntensity } from '../types';

const GridStatusCard: React.FC = () => {
  const [grid, setGrid] = useState<GridIntensity | null>(null);
  const [deviceOn, setDeviceOn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [controlling, setControlling] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchGrid();
    fetchDeviceState();
  }, []);

  const fetchGrid = async () => {
    try {
      const data = await getGridIntensity();
      setGrid(data);
    } catch (err) {
      console.error('Failed to fetch grid data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchGrid();
    setRefreshing(false);
  };

  const fetchDeviceState = async () => {
    try {
      const status = await getDeviceStatus('relay-1');
      setDeviceOn(status.state === 'ON');
    } catch {
      // Device status unknown
    }
  };

  const toggleDevice = async () => {
    setControlling(true);
    try {
      const newState = deviceOn ? 'OFF' : 'ON';
      await controlDevice({
        device_id: 'relay-1',
        state: newState,
        reason: deviceOn ? 'Manual shutdown' : 'Manual start',
      });
      setDeviceOn(!deviceOn);
    } catch (err) {
      console.error('Failed to control device:', err);
    } finally {
      setControlling(false);
    }
  };

  const statusConfig: Record<string, { label: string; color: string; glow: string; bg: string; border: string }> = {
    green: {
      label: 'Low Carbon',
      color: 'text-emerald-400',
      glow: '0 0 20px rgba(16,185,129,0.4)',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30',
    },
    moderate: {
      label: 'Moderate',
      color: 'text-amber-400',
      glow: '0 0 20px rgba(245,158,11,0.4)',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/30',
    },
    high: {
      label: 'High Carbon',
      color: 'text-rose-400',
      glow: '0 0 20px rgba(239,68,68,0.4)',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/30',
    },
  };

  if (loading) {
    return (
      <div className="glass-card p-6 animate-pulse">
        <div className="h-5 bg-slate-800 rounded w-1/3 mb-5" />
        <div className="h-24 bg-slate-800 rounded-xl mb-4" />
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-slate-800 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  const sc = grid ? (statusConfig[grid.status] ?? statusConfig['green']) : statusConfig['green'];

  return (
    <div className="glass-card-hover p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/20">
            <Zap size={18} className="text-amber-400" />
          </div>
          <div>
            <p className="metric-label">IoT & Grid</p>
            <h3 className="text-base font-semibold text-slate-100">Grid Status & Automation</h3>
          </div>
        </div>
        <button
          onClick={handleRefresh}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-all"
        >
          <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
        </button>
      </div>

      {grid && (
        <div className="space-y-4">
          {/* Grid intensity card */}
          <div
            className={`rounded-xl p-4 border ${sc.bg} ${sc.border}`}
            style={{ boxShadow: sc.glow }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="metric-label mb-1">Grid Carbon Intensity</p>
                <p className={`text-3xl font-bold ${sc.color} tracking-tight`}>
                  {grid.grid_intensity}
                  <span className="text-base font-medium text-slate-400 ml-1">kg CO₂/kWh</span>
                </p>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: sc.bg.replace('bg-', '') }}
              >
                <span className={`relative flex h-2.5 w-2.5`}>
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
                    style={{ backgroundColor: sc.color.includes('emerald') ? '#10b981' : sc.color.includes('amber') ? '#f59e0b' : '#ef4444' }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2.5 w-2.5"
                    style={{ backgroundColor: sc.color.includes('emerald') ? '#10b981' : sc.color.includes('amber') ? '#f59e0b' : '#ef4444' }}
                  />
                </span>
                <span className={`text-xs font-semibold ${sc.color}`}>{sc.label}</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">{grid.recommendation}</p>
          </div>

          {/* Power breakdown */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl p-3 text-center bg-slate-800/50 border border-slate-700/60 hover:border-slate-600 transition-colors">
              <Activity size={15} className="mx-auto text-slate-400 mb-1.5" />
              <p className="text-base font-bold text-slate-200">{grid.demand_mw}</p>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">MW Demand</p>
            </div>
            <div className="rounded-xl p-3 text-center bg-amber-500/10 border border-amber-500/20 hover:border-amber-500/30 transition-colors">
              <Sun size={15} className="mx-auto text-amber-400 mb-1.5" />
              <p className="text-base font-bold text-amber-400">{grid.solar_mw}</p>
              <p className="text-[10px] text-amber-500/70 font-semibold uppercase tracking-wider">MW Solar</p>
            </div>
            <div className="rounded-xl p-3 text-center bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-500/30 transition-colors">
              <Wind size={15} className="mx-auto text-cyan-400 mb-1.5" />
              <p className="text-base font-bold text-cyan-400">{grid.wind_mw}</p>
              <p className="text-[10px] text-cyan-500/70 font-semibold uppercase tracking-wider">MW Wind</p>
            </div>
          </div>

          {/* ESP32 Relay Toggle */}
          <div className="rounded-xl p-4 border border-slate-700/60 bg-slate-800/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-xl transition-all duration-300 ${
                    deviceOn ? 'bg-emerald-500/20' : 'bg-slate-700/60'
                  }`}
                >
                  <Power
                    size={18}
                    className={`transition-colors duration-300 ${
                      deviceOn ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-200">ESP32 Relay</p>
                  <p className="text-xs text-slate-500">Device ID: relay-1</p>
                </div>
              </div>

              {/* Custom toggle switch */}
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                    deviceOn ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                >
                  {deviceOn ? 'ON' : 'OFF'}
                </span>
                <button
                  onClick={toggleDevice}
                  disabled={controlling || window.location.hostname.endsWith('.vercel.app')}
                  className={`relative w-12 h-6 rounded-full transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 ${
                    deviceOn ? 'bg-emerald-500' : 'bg-slate-700'
                  } ${controlling ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
                  style={deviceOn ? { boxShadow: '0 0 12px rgba(16,185,129,0.5)' } : {}}
                  aria-label="Toggle relay device"
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
                      deviceOn ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                  {controlling && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-3 h-3 rounded-full border border-white border-t-transparent animate-spin" />
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Live status bar */}
            <div className="mt-3 flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                {deviceOn && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                    deviceOn ? 'bg-emerald-500' : 'bg-slate-600'
                  }`}
                />
              </span>
              <span className={`text-xs ${deviceOn ? 'text-emerald-400' : 'text-slate-500'}`}>
                {deviceOn ? 'Device active — MQTT command sent' : 'Device offline'}
              </span>
            </div>
          </div>
        </div>
      )}

      {!grid && (
        <div className="text-center py-8">
          <Thermometer size={32} className="mx-auto text-slate-600 mb-2" />
          <p className="text-slate-500 text-sm">Unable to reach grid API</p>
        </div>
      )}
    </div>
  );
};

export default GridStatusCard;
