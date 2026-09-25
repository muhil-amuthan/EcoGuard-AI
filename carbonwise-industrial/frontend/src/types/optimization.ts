import { DecarbonizationAction } from './action';

export interface SelectedActionDetail extends DecarbonizationAction {
  allocated_cost: number;
  reduction_achieved: number;
  savings_achieved: number;
}

export interface OptimizationResult {
  budget_usd: number;
  total_cost_usd: number;
  remaining_budget_usd: number;
  total_co2_reduction_tons: number;
  total_annual_savings_usd: number;
  overall_roi_pct: number;
  average_payback_years: number;
  selected_actions: SelectedActionDetail[];
}

export interface SimulatorParams {
  solar_capacity_kw: number;
  energy_efficiency_pct: number;
  fleet_electrification_pct: number;
  waste_recycling_pct: number;
}

export interface SimulatorResult {
  baseline_total_co2e_tons: number;
  simulated_total_co2e_tons: number;
  co2e_reduction_tons: number;
  reduction_pct: number;
  estimated_annual_cost_savings_usd: number;
  scope_1_before: number;
  scope_1_after: number;
  scope_2_before: number;
  scope_2_after: number;
  scope_3_before: number;
  scope_3_after: number;
}

export interface ForecastPoint {
  month: string;
  baseline_co2e_tons: number;
  target_reduction_co2e_tons: number;
  projected_with_actions_co2e_tons: number;
}
