from typing import List, Dict
from datetime import date

from sqlalchemy.orm import Session

from app.models.operational_data import OperationalData
from app.models.emission_result import EmissionResult
from app.utils.emission_factors import EMISSION_FACTORS, get_factor, get_source


def calculate_emissions_for_record(record: OperationalData) -> List[Dict]:
    """Calculate CO2 emissions for a single operational data record."""
    results = []
    record_dict = {
        "electricity_kwh": record.electricity_kwh or 0,
        "natural_gas_m3": record.natural_gas_m3 or 0,
        "diesel_liters": record.diesel_liters or 0,
        "water_kl": record.water_kl or 0,
        "waste_tons": record.waste_tons or 0,
        "transport_km": record.transport_km or 0,
        "steam_tons": record.steam_tons or 0,
        "refrigerant_kg": record.refrigerant_kg or 0,
    }

    for field_name, activity_value in record_dict.items():
        factor = get_factor(field_name)
        source = get_source(field_name)
        co2_kg = activity_value * factor
        co2_tons = co2_kg / 1000.0

        results.append({
            "date": record.date,
            "source": source,
            "activity_value": activity_value,
            "emission_factor": factor,
            "co2_kg": round(co2_kg, 2),
            "co2_tons": round(co2_tons, 4),
        })

    return results


def calculate_and_store(db: Session, record: OperationalData) -> List[EmissionResult]:
    """Calculate emissions and store in database."""
    emission_dicts = calculate_emissions_for_record(record)
    stored = []

    for ed in emission_dicts:
        emission = EmissionResult(
            date=ed["date"],
            source=ed["source"],
            activity_value=ed["activity_value"],
            emission_factor=ed["emission_factor"],
            co2_kg=ed["co2_kg"],
            co2_tons=ed["co2_tons"],
        )
        db.add(emission)
        stored.append(emission)

    db.commit()
    return stored


def get_total_emissions(db: Session) -> float:
    """Get total CO2 in tons across all records."""
    from sqlalchemy import func
    result = db.query(func.sum(EmissionResult.co2_tons)).scalar()
    return round(result or 0.0, 2)


def get_breakdown(db: Session) -> List[Dict]:
    """Get emissions breakdown by source."""
    from sqlalchemy import func
    results = (
        db.query(
            EmissionResult.source,
            func.sum(EmissionResult.co2_tons).label("total_tons"),
        )
        .group_by(EmissionResult.source)
        .all()
    )

    total = sum(r.total_tons for r in results) or 1.0
    breakdown = []
    for r in results:
        breakdown.append({
            "source": r.source,
            "co2_tons": round(r.total_tons, 2),
            "percentage": round((r.total_tons / total) * 100, 1),
        })

    breakdown.sort(key=lambda x: x["co2_tons"], reverse=True)
    return breakdown


def get_history(db: Session) -> List[Dict]:
    """Get emissions history grouped by date."""
    from sqlalchemy import func
    results = (
        db.query(
            EmissionResult.date,
            func.sum(EmissionResult.co2_tons).label("total_tons"),
        )
        .group_by(EmissionResult.date)
        .order_by(EmissionResult.date)
        .all()
    )

    return [
        {"date": r.date, "co2_tons": round(r.total_tons, 2)}
        for r in results
    ]
