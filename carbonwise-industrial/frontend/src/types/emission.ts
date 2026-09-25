export interface ScopeBreakdown {
  scope_1_tons: number;
  scope_2_tons: number;
  scope_3_tons: number;
  scope_1_pct: number;
  scope_2_pct: number;
  scope_3_pct: number;
}

export interface CategoryBreakdown {
  electricity_tons: number;
  fuel_tons: number;
  natural_gas_tons: number;
  transport_tons: number;
  waste_tons: number;
}

export interface EmissionSummary {
  total_co2e_tons: number;
  scope_breakdown: ScopeBreakdown;
  category_breakdown: CategoryBreakdown;
  carbon_intensity_per_unit: number;
  latest_month: string;
  total_production_units: number;
}

export interface HotspotItem {
  rank: number;
  source_name: string;
  scope: string;
  co2e_tons: number;
  percentage_contribution: number;
  impact_level: 'High' | 'Medium' | 'Low';
  recommended_action_id: string;
}

export interface MonthlyTrendItem {
  month: string;
  scope_1_tons: number;
  scope_2_tons: number;
  scope_3_tons: number;
  total_co2e_tons: number;
  production_units: number;
  carbon_intensity: number;
}

export interface OperationalDataRecord {
  id?: number;
  facility_name: string;
  month: string;
  electricity_kwh: number;
  fuel_liters: number;
  natural_gas_m3: number;
  transport_tkm: number;
  waste_kg: number;
  production_units: number;
}
