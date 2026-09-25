from typing import List


class RecommendationEngine:

    actions = [
        {
            "title": "LED Lighting Upgrade",
            "description": "Replace conventional lights with LED lights.",
            "estimated_cost": 50000,
            "carbon_reduction": 12.5,
            "payback_years": 2,
            "category": "Energy Efficiency"
        },
        {
            "title": "Solar Rooftop Installation",
            "description": "Install rooftop solar panels.",
            "estimated_cost": 500000,
            "carbon_reduction": 40,
            "payback_years": 5,
            "category": "Renewable Energy"
        },
        {
            "title": "Motor Efficiency Upgrade",
            "description": "Replace old motors with IE3 motors.",
            "estimated_cost": 120000,
            "carbon_reduction": 18,
            "payback_years": 3,
            "category": "Equipment"
        }
    ]

    @staticmethod
    def filter_actions(
        scope=None,
        max_cost=None,
        max_payback_years=None
    ):

        results = RecommendationEngine.actions

        if max_cost is not None:
            results = [
                x for x in results
                if x["estimated_cost"] <= max_cost
            ]

        if max_payback_years is not None:
            results = [
                x for x in results
                if x["payback_years"] <= max_payback_years
            ]

        return results