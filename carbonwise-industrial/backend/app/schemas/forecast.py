from pydantic import BaseModel, Field
from typing import List, Optional

class ForecastRequest(BaseModel):
    horizon_months: int = Field(default=12, ge=3, le=36, description="Forecast horizon in months")
    target_annual_reduction_pct: float = Field(default=15.0, ge=0.0, le=100.0, description="Annual target reduction %")

class SimulatorRequest(BaseModel):
    solar_capacity_kw: float = Field(default=0.0, ge=0.0)
    energy_efficiency_pct: float = Field(default=0.0, ge=0.0, le=50.0)
    fleet_electrification_pct: float = Field(default=0.0, ge=0.0, le=100.0)
    waste_recycling_pct: float = Field(default=0.0, ge=0.0, le=100.0)

class SimulatorResponse(BaseModel):
    baseline_total_co2e_tons: float
    simulated_total_co2e_tons: float
    co2e_reduction_tons: float
    reduction_pct: float
    estimated_annual_cost_savings_usd: float
    scope_1_before: float
    scope_1_after: float
    scope_2_before: float
    scope_2_after: float
    scope_3_before: float
    scope_3_after: float

class ForecastPointResponse(BaseModel):
    month: str
    baseline_co2e_tons: float
    target_reduction_co2e_tons: float
    projected_with_actions_co2e_tons: float
