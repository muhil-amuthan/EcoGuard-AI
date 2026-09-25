export interface OperationalData {
  id: number;
  date: string;
  electricity_kwh: number;
  natural_gas_m3: number;
  diesel_liters: number;
  water_kl: number;
  waste_tons: number;
  transport_km: number;
  steam_tons: number;
  refrigerant_kg: number;
}

export interface EmissionBreakdown {
  source: string;
  co2_tons: number;
  percentage: number;
}

export interface EmissionSummary {
  total_co2_tons: number;
  budget_tons: number;
  saved_tons: number;
  breakdown: EmissionBreakdown[];
}

export interface EmissionHistory {
  date: string;
  co2_tons: number;
}

export interface ForecastPoint {
  date: string;
  co2_tons: number;
  is_forecast: boolean;
}

export interface Anomaly {
  date: string;
  source: string;
  co2_tons: number;
  expected: number;
  deviation_pct: number;
  message: string;
}

export interface Hotspot {
  source: string;
  co2_tons: number;
  trend: string;
  recommendation: string;
}

export interface ActionResult {
  name: string;
  category: string;
  co2_reduction_tons: number;
  cost_inr: number;
  timeline: string;
  description: string;
  selected: boolean;
}

export interface OptimizeResponse {
  budget_inr: number;
  total_co2_reduced: number;
  total_cost: number;
  efficiency: number;
  selected_actions: ActionResult[];
  all_actions: ActionResult[];
}

export interface SimulateResponse {
  budget_inr: number;
  co2_reduced_tons: number;
  remaining_emissions_tons: number;
  reduction_pct: number;
  actions_count: number;
}

export interface TimelineAction {
  name: string;
  co2_reduction_tons: number;
  cost_inr: number;
  timeline: string;
  description: string;
}

export interface TimelineResponse {
  now: TimelineAction[];
  near: TimelineAction[];
  long: TimelineAction[];
}

export interface GridIntensity {
  timestamp: string;
  grid_intensity: number;
  demand_mw: number;
  generation_mw: number;
  solar_mw: number;
  wind_mw: number;
  thermal_mw: number;
  status: string;
  recommendation: string;
}

export interface DeviceControl {
  device_id: string;
  state: string;
  reason?: string;
}

export interface DeviceStatus {
  device_id: string;
  state: string;
  last_updated?: string;
  reason?: string;
}
