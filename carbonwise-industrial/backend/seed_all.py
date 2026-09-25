import sys
import os
from datetime import date, datetime, timedelta

sys.path.insert(0, os.path.dirname(__file__))
if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    except Exception:
        pass

from app.database import SessionLocal, engine, Base
from app.models.reduction_action import ReductionAction
from app.models.operational_data import OperationalData
from app.models.grid_data import GridData
from app.models.emission_result import EmissionResult
from app.services.carbon_calculator import calculate_and_store

def seed_everything():
    print("🌱 Re-creating database and seeding fresh data...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Clear existing to ensure clean state
    db.query(EmissionResult).delete()
    db.query(OperationalData).delete()
    db.query(ReductionAction).delete()
    db.query(GridData).delete()
    db.commit()

    # 1. Seed Reduction Actions
    actions = [
        {"name": "LED Lighting Retrofit", "category": "electricity", "co2_reduction_tons": 12.5, "cost_inr": 150000, "timeline": "NOW", "description": "Replace all factory floor lighting with LED"},
        {"name": "VFD on Cooling Pumps", "category": "electricity", "co2_reduction_tons": 18.0, "cost_inr": 300000, "timeline": "NOW", "description": "Install VFDs on cooling water pumps"},
        {"name": "Solar Rooftop 100kW", "category": "electricity", "co2_reduction_tons": 55.0, "cost_inr": 5000000, "timeline": "NEAR", "description": "Install 100kW rooftop solar PV system"},
        {"name": "Waste Heat Recovery", "category": "natural_gas", "co2_reduction_tons": 30.0, "cost_inr": 800000, "timeline": "NEAR", "description": "Recover exhaust heat from furnace"},
        {"name": "Compressed Air Leak Fix", "category": "electricity", "co2_reduction_tons": 8.0, "cost_inr": 50000, "timeline": "NOW", "description": "Audit and fix compressed air leaks"},
        {"name": "EV Fleet Conversion", "category": "transport", "co2_reduction_tons": 25.0, "cost_inr": 2000000, "timeline": "LONG", "description": "Replace diesel forklifts with electric"},
        {"name": "Rainwater Harvesting", "category": "water", "co2_reduction_tons": 3.0, "cost_inr": 200000, "timeline": "NEAR", "description": "Install rainwater collection system"},
        {"name": "Smart BMS System", "category": "electricity", "co2_reduction_tons": 15.0, "cost_inr": 400000, "timeline": "NOW", "description": "BMS system for HVAC optimization"},
        {"name": "Biogas from Waste", "category": "waste", "co2_reduction_tons": 20.0, "cost_inr": 1500000, "timeline": "LONG", "description": "Convert organic waste to biogas"},
        {"name": "Green Hydrogen Boiler", "category": "natural_gas", "co2_reduction_tons": 60.0, "cost_inr": 10000000, "timeline": "LONG", "description": "Replace natural gas boiler with green hydrogen"},
    ]
    for a in actions:
        db.add(ReductionAction(**a))
    print("  [1/3] ✅ 10 Reduction Actions created")

    # 2. Seed Factory Operational Data
    sample_rows = [
        {"date": date(2024, 1, 15), "electricity_kwh": 45000, "natural_gas_m3": 1200, "diesel_liters": 350, "water_kl": 180, "waste_tons": 12, "transport_km": 2500, "steam_tons": 45, "refrigerant_kg": 0.5},
        {"date": date(2024, 2, 15), "electricity_kwh": 44000, "natural_gas_m3": 1150, "diesel_liters": 340, "water_kl": 175, "waste_tons": 11, "transport_km": 2400, "steam_tons": 43, "refrigerant_kg": 0.4},
        {"date": date(2024, 3, 15), "electricity_kwh": 48000, "natural_gas_m3": 1350, "diesel_liters": 390, "water_kl": 195, "waste_tons": 15, "transport_km": 2700, "steam_tons": 50, "refrigerant_kg": 0.6},
        {"date": date(2024, 4, 15), "electricity_kwh": 52000, "natural_gas_m3": 1100, "diesel_liters": 300, "water_kl": 210, "waste_tons": 14, "transport_km": 2300, "steam_tons": 40, "refrigerant_kg": 0.3},
        {"date": date(2024, 5, 15), "electricity_kwh": 55000, "natural_gas_m3": 1000, "diesel_liters": 270, "water_kl": 225, "waste_tons": 12, "transport_km": 2100, "steam_tons": 36, "refrigerant_kg": 0.2},
        {"date": date(2024, 6, 15), "electricity_kwh": 58000, "natural_gas_m3": 900, "diesel_liters": 250, "water_kl": 235, "waste_tons": 10, "transport_km": 1900, "steam_tons": 32, "refrigerant_kg": 0.3},
    ]
    for row in sample_rows:
        rec = OperationalData(**row)
        db.add(rec)
        db.flush()
        calculate_and_store(db, rec)
    print("  [2/3] ✅ 6 Months Factory Operational Data created")

    # 3. Seed Grid Data
    base_time = datetime.now().replace(minute=0, second=0, microsecond=0)
    grid_samples = [
        {"offset_h": 0, "demand": 12000, "gen": 12500, "solar": 1200, "wind": 800, "thermal": 9500, "intensity": 0.53},
        {"offset_h": -1, "demand": 14000, "gen": 14500, "solar": 2000, "wind": 800, "thermal": 8000, "intensity": 0.63},
        {"offset_h": -2, "demand": 16000, "gen": 16500, "solar": 3500, "wind": 850, "thermal": 7500, "intensity": 0.53},
        {"offset_h": -3, "demand": 15500, "gen": 16000, "solar": 2500, "wind": 950, "thermal": 7800, "intensity": 0.58},
    ]
    for g in grid_samples:
        dt = base_time + timedelta(hours=g["offset_h"])
        gd = GridData(
            timestamp=dt, demand_mw=g["demand"], generation_mw=g["gen"],
            solar_mw=g["solar"], wind_mw=g["wind"], thermal_mw=g["thermal"],
            grid_intensity=g["intensity"]
        )
        db.add(gd)
    print("  [3/3] ✅ Grid Carbon Intensity Data created")

    db.commit()
    db.close()
    print("✨ Seed completed!")

if __name__ == "__main__":
    seed_everything()