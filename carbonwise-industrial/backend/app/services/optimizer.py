import os
from typing import List, Dict, Optional
from sqlalchemy.orm import Session

from app.models.reduction_action import ReductionAction
from app.models.optimization_history import OptimizationHistory


def knapsack_optimize(
    actions: List[Dict],
    budget: float,
    target_co2: Optional[float] = None,
) -> Dict:
    """
    0/1 Knapsack optimization: maximize CO2 reduction within budget.
    Uses dynamic programming approach with integer budget steps.
    """
    if not actions:
        return {
            "selected": [],
            "total_co2_reduced": 0,
            "total_cost": 0,
        }

    n = len(actions)

    # Scale budget to integer (in thousands of INR for DP)
    scale = 1000
    budget_scaled = int(budget / scale)

    if budget_scaled <= 0:
        return {
            "selected": [],
            "total_co2_reduced": 0,
            "total_cost": 0,
        }

    # DP table
    dp = [[0.0] * (budget_scaled + 1) for _ in range(n + 1)]

    costs_scaled = [max(1, int(a["cost_inr"] / scale)) for a in actions]
    co2_values = [a["co2_reduction_tons"] for a in actions]

    for i in range(1, n + 1):
        for w in range(budget_scaled + 1):
            dp[i][w] = dp[i - 1][w]
            if costs_scaled[i - 1] <= w:
                val = dp[i - 1][w - costs_scaled[i - 1]] + co2_values[i - 1]
                if val > dp[i][w]:
                    dp[i][w] = val

    # Backtrack to find selected items
    selected_indices = []
    w = budget_scaled
    for i in range(n, 0, -1):
        if dp[i][w] != dp[i - 1][w]:
            selected_indices.append(i - 1)
            w -= costs_scaled[i - 1]

    selected = [actions[i] for i in selected_indices]
    total_co2 = sum(a["co2_reduction_tons"] for a in selected)
    total_cost = sum(a["cost_inr"] for a in selected)

    return {
        "selected": selected,
        "total_co2_reduced": round(total_co2, 2),
        "total_cost": round(total_cost, 2),
    }


def optimize_plan(db: Session, budget: float, target_co2: Optional[float] = None) -> Dict:
    """Run optimization and save result."""
    # Fetch all actions
    db_actions = db.query(ReductionAction).all()

    if not db_actions:
        return {
            "budget_inr": budget,
            "total_co2_reduced": 0,
            "total_cost": 0,
            "efficiency": 0,
            "selected_actions": [],
            "all_actions": [],
        }

    actions = [
        {
            "name": a.name,
            "category": a.category,
            "co2_reduction_tons": a.co2_reduction_tons,
            "cost_inr": a.cost_inr,
            "timeline": a.timeline,
            "description": a.description,
        }
        for a in db_actions
    ]

    result = knapsack_optimize(actions, budget, target_co2)

    selected_names = {a["name"] for a in result["selected"]}

    # Build response
    selected_actions = [
        {**a, "selected": True} for a in result["selected"]
    ]
    all_actions = [
        {**a, "selected": a["name"] in selected_names} for a in actions
    ]

    efficiency = 0
    if result["total_cost"] > 0:
        efficiency = round(result["total_co2_reduced"] / (result["total_cost"] / 100000), 2)

    # Save optimization history
    history = OptimizationHistory(
        budget_inr=budget,
        target_co2_tons=target_co2 or 0,
        total_co2_reduced=result["total_co2_reduced"],
        total_cost=result["total_cost"],
        selected_actions=[a["name"] for a in result["selected"]],
    )
    if os.environ.get('PUBLIC_DEMO') != '1':
        db.add(history)
        db.commit()

    return {
        "budget_inr": budget,
        "total_co2_reduced": result["total_co2_reduced"],
        "total_cost": result["total_cost"],
        "efficiency": efficiency,
        "selected_actions": selected_actions,
        "all_actions": all_actions,
    }


def simulate(db: Session, budget: float) -> Dict:
    """Simulate what-if scenario without saving."""
    db_actions = db.query(ReductionAction).all()
    if not db_actions:
        return {
            "budget_inr": budget,
            "co2_reduced_tons": 0,
            "remaining_emissions_tons": 0,
            "reduction_pct": 0,
            "actions_count": 0,
        }

    actions = [
        {
            "name": a.name,
            "category": a.category,
            "co2_reduction_tons": a.co2_reduction_tons,
            "cost_inr": a.cost_inr,
            "timeline": a.timeline,
            "description": a.description,
        }
        for a in db_actions
    ]

    result = knapsack_optimize(actions, budget)

    # Get current total emissions
    from app.services.carbon_calculator import get_total_emissions
    current_total = get_total_emissions(db)
    remaining = max(0, current_total - result["total_co2_reduced"])
    reduction_pct = (result["total_co2_reduced"] / current_total * 100) if current_total > 0 else 0

    return {
        "budget_inr": budget,
        "co2_reduced_tons": result["total_co2_reduced"],
        "remaining_emissions_tons": round(remaining, 2),
        "reduction_pct": round(reduction_pct, 1),
        "actions_count": len(result["selected"]),
    }
