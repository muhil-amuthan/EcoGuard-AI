export const EMISSION_COLORS: Record<string, string> = {
  electricity: '#3b82f6',
  natural_gas: '#ef4444',
  diesel: '#f97316',
  water: '#06b6d4',
  waste: '#8b5cf6',
  transport: '#eab308',
  steam: '#ec4899',
  refrigerant: '#14b8a6',
};

export const EMISSION_LABELS: Record<string, string> = {
  electricity: 'Electricity',
  natural_gas: 'Natural Gas',
  diesel: 'Diesel',
  water: 'Water',
  waste: 'Waste',
  transport: 'Transport',
  steam: 'Steam',
  refrigerant: 'Refrigerant',
};

export const TIMELINE_LABELS: Record<string, string> = {
  NOW: '⚡ Quick Wins (0-3 months)',
  NEAR: '🔧 Medium Term (3-12 months)',
  LONG: '🏗️ Long Term (1-3 years)',
};

export const TIMELINE_COLORS: Record<string, string> = {
  NOW: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  NEAR: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
  LONG: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
};

// Used by EmissionBarChart for category bar fill colors
export const CATEGORY_COLORS: string[] = [
  '#3b82f6',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#8b5cf6',
  '#06b6d4',
  '#ec4899',
  '#14b8a6',
];
