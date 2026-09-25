from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.optimizer import optimize_plan, simulate
from app.services.scheduler import get_timeline_plan
from app.schemas.optimize import (
    OptimizeRequest,
    OptimizeResponse,
    ActionResult,
    SimulateRequest,
    SimulateResponse,
    TimelineAction,
    TimelineResponse,
)

router = APIRouter()


@router.post("/plan", response_model=OptimizeResponse)
def create_optimization_plan(request: OptimizeRequest, db: Session = Depends(get_db)):
    """Create optimized action plan within budget."""
    result = optimize_plan(db, request.budget_inr, request.target_co2_tons)

    selected = [
        ActionResult(
            name=a["name"],
            category=a["category"],
            co2_reduction_tons=a["co2_reduction_tons"],
            cost_inr=a["cost_inr"],
            timeline=a["timeline"],
            description=a["description"],
            selected=a.get("selected", True),
        )
        for a in result["selected_actions"]
    ]

    all_acts = [
        ActionResult(
            name=a["name"],
            category=a["category"],
            co2_reduction_tons=a["co2_reduction_tons"],
            cost_inr=a["cost_inr"],
            timeline=a["timeline"],
            description=a["description"],
            selected=a.get("selected", False),
        )
        for a in result["all_actions"]
    ]

    return OptimizeResponse(
        budget_inr=result["budget_inr"],
        total_co2_reduced=result["total_co2_reduced"],
        total_cost=result["total_cost"],
        efficiency=result["efficiency"],
        selected_actions=selected,
        all_actions=all_acts,
    )


@router.post("/simulate", response_model=SimulateResponse)
def simulate_budget(request: SimulateRequest, db: Session = Depends(get_db)):
    """Simulate what-if budget scenarios."""
    result = simulate(db, request.budget_inr)

    return SimulateResponse(
        budget_inr=result["budget_inr"],
        co2_reduced_tons=result["co2_reduced_tons"],
        remaining_emissions_tons=result["remaining_emissions_tons"],
        reduction_pct=result["reduction_pct"],
        actions_count=result["actions_count"],
    )


@router.get("/timeline", response_model=TimelineResponse)
def get_timeline(db: Session = Depends(get_db)):
    """Get phased implementation timeline."""
    plan = get_timeline_plan(db)

    def to_timeline_actions(items):
        return [
            TimelineAction(
                name=i["name"],
                co2_reduction_tons=i["co2_reduction_tons"],
                cost_inr=i["cost_inr"],
                timeline=i["timeline"],
                description=i["description"],
            )
            for i in items
        ]

    return TimelineResponse(
        now=to_timeline_actions(plan["now"]),
        near=to_timeline_actions(plan["near"]),
        long=to_timeline_actions(plan["long"]),
    )
