from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.carbon_calculator import get_total_emissions, get_breakdown, get_history
from app.schemas.emission import EmissionSummary, EmissionBreakdown, EmissionHistory

router = APIRouter()

# Default annual budget (can be made configurable)
DEFAULT_BUDGET_TONS = 500.0


@router.get("/summary", response_model=EmissionSummary)
def get_emission_summary(budget: float = DEFAULT_BUDGET_TONS, db: Session = Depends(get_db)):
    """Get emission summary with total, budget, saved."""
    total = get_total_emissions(db)
    saved = max(0, budget - total)
    breakdown_data = get_breakdown(db)

    breakdown = [
        EmissionBreakdown(
            source=b["source"],
            co2_tons=b["co2_tons"],
            percentage=b["percentage"],
        )
        for b in breakdown_data
    ]

    return EmissionSummary(
        total_co2_tons=total,
        budget_tons=budget,
        saved_tons=round(saved, 2),
        breakdown=breakdown,
    )


@router.get("/breakdown", response_model=List[EmissionBreakdown])
def get_emission_breakdown(db: Session = Depends(get_db)):
    """Get emissions breakdown by source."""
    breakdown_data = get_breakdown(db)
    return [
        EmissionBreakdown(
            source=b["source"],
            co2_tons=b["co2_tons"],
            percentage=b["percentage"],
        )
        for b in breakdown_data
    ]


@router.get("/history", response_model=List[EmissionHistory])
def get_emission_history(db: Session = Depends(get_db)):
    """Get emissions history over time."""
    history_data = get_history(db)
    return [
        EmissionHistory(date=h["date"], co2_tons=h["co2_tons"])
        for h in history_data
    ]
