"""
Run this script to seed the database with demo reduction actions.
Usage: python -m app.seed.seed_actions
"""

import json
import sys
import os

# Add project root to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", ".."))

from app.database import SessionLocal, engine, Base
from app.models.reduction_action import ReductionAction


def seed_actions():
    """Insert demo reduction actions into database."""
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Check if already seeded
    existing = db.query(ReductionAction).count()
    if existing > 0:
        print(f"Database already has {existing} actions. Skipping seed.")
        db.close()
        return

    actions = [
        {
            "name": "LED Lighting Retrofit",
            "category": "electricity",
            "co2_reduction_tons": 12.5,
            "cost_inr": 150000,
            "timeline": "NOW",
            "description": "Replace all factory floor lighting with LED",
        },
        {
            "name": "VFD on Cooling Pumps",
            "category": "electricity",
            "co2_reduction_tons": 18.0,
            "cost_inr": 300000,
            "timeline": "NOW",
            "description": "Install variable frequency drives on cooling water pumps",
        },
        {
            "name": "Solar Rooftop 100kW",
            "category": "electricity",
            "co2_reduction_tons": 55.0,
            "cost_inr": 5000000,
            "timeline": "NEAR",
            "description": "Install 100kW rooftop solar PV system",
        },
        {
            "name": "Waste Heat Recovery",
            "category": "natural_gas",
            "co2_reduction_tons": 30.0,
            "cost_inr": 800000,
            "timeline": "NEAR",
            "description": "Recover exhaust heat from furnace for preheating",
        },
        {
            "name": "Compressed Air Leak Fix",
            "category": "electricity",
            "co2_reduction_tons": 8.0,
            "cost_inr": 50000,
            "timeline": "NOW",
            "description": "Audit and fix compressed air leaks across plant",
        },
        {
            "name": "EV Fleet Conversion",
            "category": "transport",
            "co2_reduction_tons": 25.0,
            "cost_inr": 2000000,
            "timeline": "LONG",
            "description": "Replace diesel forklifts with electric",
        },
        {
            "name": "Rainwater Harvesting",
            "category": "water",
            "co2_reduction_tons": 3.0,
            "cost_inr": 200000,
            "timeline": "NEAR",
            "description": "Install rainwater collection and treatment",
        },
        {
            "name": "Smart BMS System",
            "category": "electricity",
            "co2_reduction_tons": 15.0,
            "cost_inr": 400000,
            "timeline": "NOW",
            "description": "Building management system for HVAC optimization",
        },
        {
            "name": "Biogas from Waste",
            "category": "waste",
            "co2_reduction_tons": 20.0,
            "cost_inr": 1500000,
            "timeline": "LONG",
            "description": "Convert organic waste to biogas for heating",
        },
        {
            "name": "Green Hydrogen Boiler",
            "category": "natural_gas",
            "co2_reduction_tons": 60.0,
            "cost_inr": 10000000,
            "timeline": "LONG",
            "description": "Replace natural gas boiler with green hydrogen",
        },
    ]

    for action_data in actions:
        action = ReductionAction(**action_data)
        db.add(action)

    db.commit()
    print(f"✅ Seeded {len(actions)} reduction actions")
    db.close()


if __name__ == "__main__":
    seed_actions()
