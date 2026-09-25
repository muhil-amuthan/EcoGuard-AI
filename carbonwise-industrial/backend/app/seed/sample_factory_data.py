from sqlalchemy.orm import Session
from app.models.operational_data import OperationalData
from app.services.carbon_calculator import CarbonCalculator

SAMPLE_DATA = [
    {"month": "2026-01", "facility_name": "Plant Alpha - Detroit", "electricity_kwh": 420000.0, "fuel_liters": 18500.0, "natural_gas_m3": 32000.0, "transport_tkm": 145000.0, "waste_kg": 28500.0, "production_units": 12500.0},
    {"month": "2026-02", "facility_name": "Plant Alpha - Detroit", "electricity_kwh": 410000.0, "fuel_liters": 17900.0, "natural_gas_m3": 31500.0, "transport_tkm": 138000.0, "waste_kg": 27200.0, "production_units": 12100.0},
    {"month": "2026-03", "facility_name": "Plant Alpha - Detroit", "electricity_kwh": 435000.0, "fuel_liters": 19200.0, "natural_gas_m3": 34000.0, "transport_tkm": 152000.0, "waste_kg": 29800.0, "production_units": 13000.0},
    {"month": "2026-04", "facility_name": "Plant Alpha - Detroit", "electricity_kwh": 428000.0, "fuel_liters": 18800.0, "natural_gas_m3": 33200.0, "transport_tkm": 149000.0, "waste_kg": 29000.0, "production_units": 12800.0},
    {"month": "2026-05", "facility_name": "Plant Alpha - Detroit", "electricity_kwh": 442000.0, "fuel_liters": 19600.0, "natural_gas_m3": 35100.0, "transport_tkm": 156000.0, "waste_kg": 30500.0, "production_units": 13400.0},
    {"month": "2026-06", "facility_name": "Plant Alpha - Detroit", "electricity_kwh": 455000.0, "fuel_liters": 20100.0, "natural_gas_m3": 36200.0, "transport_tkm": 161000.0, "waste_kg": 31400.0, "production_units": 13900.0}
]

def seed_operational_data(db: Session):
    existing = db.query(OperationalData).first()
    if existing:
        return

    for item in SAMPLE_DATA:
        rec = OperationalData(**item)
        db.add(rec)
        db.commit()
        db.refresh(rec)

        res = CarbonCalculator.calculate_emissions(rec)
        db.add(res)
        db.commit()

    print("[INFO] Seeded sample factory operational activity data into database.")
