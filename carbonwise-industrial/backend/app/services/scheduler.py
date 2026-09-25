from typing import List, Dict
from sqlalchemy.orm import Session
from app.models.reduction_action import ReductionAction


def get_timeline_plan(db: Session) -> Dict[str, List[Dict]]:
    """Group actions into NOW / NEAR / LONG timeline phases."""
    actions = db.query(ReductionAction).all()

    plan = {
        "now": [],
        "near": [],
        "long": [],
    }

    for action in actions:
        item = {
            "name": action.name,
            "co2_reduction_tons": action.co2_reduction_tons,
            "cost_inr": action.cost_inr,
            "timeline": action.timeline,
            "description": action.description,
        }

        timeline_key = action.timeline.lower()
        if timeline_key in plan:
            plan[timeline_key].append(item)
        else:
            plan["long"].append(item)

    # Sort each phase by efficiency (CO2/cost ratio)
    for key in plan:
        plan[key].sort(
            key=lambda x: x["co2_reduction_tons"] / max(x["cost_inr"], 1),
            reverse=True,
        )

    return plan
