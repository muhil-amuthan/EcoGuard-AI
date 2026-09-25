from typing import List, Optional

from fastapi import APIRouter, Query

from app.schemas.recommendation import RecommendationResponse
from app.services.recommendation_engine import RecommendationEngine

router = APIRouter(
    prefix="/recommendations",
    tags=["Recommendations"]
)


@router.get(
    "",
    response_model=List[RecommendationResponse]
)
def get_recommendations(
    scope: Optional[str] = Query(None),
    max_cost: Optional[float] = Query(None),
    max_payback_years: Optional[float] = Query(None)
):

    return RecommendationEngine.filter_actions(
        scope=scope,
        max_cost=max_cost,
        max_payback_years=max_payback_years
    )