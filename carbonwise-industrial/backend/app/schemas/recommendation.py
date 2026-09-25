from pydantic import BaseModel
from typing import Optional

class RecommendationResponse(BaseModel):
    title: str
    description: str
    estimated_cost: float
    carbon_reduction: float
    payback_years: Optional[float] = None