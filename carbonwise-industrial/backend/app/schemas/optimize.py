from pydantic import BaseModel, Field
from typing import List, Optional


class OptimizeRequest(BaseModel):
    budget_inr: float = Field(..., gt=0, le=100000000)
    target_co2_tons: Optional[float] = None


class ActionResult(BaseModel):
    name: str
    category: str
    co2_reduction_tons: float
    cost_inr: float
    timeline: str
    description: str
    selected: bool = False


class OptimizeResponse(BaseModel):
    budget_inr: float
    total_co2_reduced: float
    total_cost: float
    efficiency: float  # CO2 reduced per lakh INR
    selected_actions: List[ActionResult]
    all_actions: List[ActionResult]


class SimulateRequest(BaseModel):
    budget_inr: float = Field(..., gt=0, le=100000000)


class SimulateResponse(BaseModel):
    budget_inr: float
    co2_reduced_tons: float
    remaining_emissions_tons: float
    reduction_pct: float
    actions_count: int


class TimelineAction(BaseModel):
    name: str
    co2_reduction_tons: float
    cost_inr: float
    timeline: str
    description: str


class TimelineResponse(BaseModel):
    now: List[TimelineAction]
    near: List[TimelineAction]
    long: List[TimelineAction]
