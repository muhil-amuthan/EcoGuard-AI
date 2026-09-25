export interface DecarbonizationAction {
  id: string;
  name: string;
  category: string;
  description: string;
  cost: number;
  co2_reduction_tons: number;
  annual_savings_usd: number;
  payback_period_years: number;
  scope_target: string;
  implementation_time_months: number;
}
