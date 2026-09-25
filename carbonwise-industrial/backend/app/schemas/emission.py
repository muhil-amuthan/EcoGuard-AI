from pydantic import BaseModel
from datetime import date
from typing import List, Optional


class EmissionBreakdown(BaseModel):
    source: str
    co2_tons: float
    percentage: float


class EmissionSummary(BaseModel):
    total_co2_tons: float
    budget_tons: float
    saved_tons: float
    breakdown: List[EmissionBreakdown]


class EmissionHistory(BaseModel):
    date: date
    co2_tons: float


class EmissionHistoryResponse(BaseModel):
    history: List[EmissionHistory]


class ForecastPoint(BaseModel):
    date: str
    co2_tons: float
    is_forecast: bool = False


class AnomalyResponse(BaseModel):
    date: date
    source: str
    co2_tons: float
    expected: float
    deviation_pct: float
    message: str


class HotspotResponse(BaseModel):
    source: str
    co2_tons: float
    trend: str  # "increasing", "stable", "decreasing"
    recommendation: str
