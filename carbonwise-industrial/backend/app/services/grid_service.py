from typing import List, Dict, Optional
from datetime import datetime
from sqlalchemy.orm import Session
from sqlalchemy import desc

from app.models.grid_data import GridData


def get_current_intensity(db: Session) -> Dict:
    """Get latest grid intensity data."""
    latest = db.query(GridData).order_by(desc(GridData.timestamp)).first()

    if not latest:
        return {
            "timestamp": datetime.utcnow().isoformat(),
            "grid_intensity": 0.82,
            "demand_mw": 0,
            "generation_mw": 0,
            "solar_mw": 0,
            "wind_mw": 0,
            "thermal_mw": 0,
            "status": "unknown",
            "recommendation": "No grid data available. Using default intensity.",
        }

    intensity = latest.grid_intensity
    if intensity < 0.55:
        status = "green"
        recommendation = "🟢 Low carbon grid! Run high-energy processes NOW."
    elif intensity < 0.75:
        status = "moderate"
        recommendation = "🟡 Moderate grid intensity. Normal operations OK."
    else:
        status = "high"
        recommendation = "🔴 High carbon grid! Defer non-critical loads if possible."

    return {
        "timestamp": latest.timestamp.isoformat() if latest.timestamp else datetime.utcnow().isoformat(),
        "grid_intensity": round(intensity, 3),
        "demand_mw": latest.demand_mw,
        "generation_mw": latest.generation_mw,
        "solar_mw": latest.solar_mw,
        "wind_mw": latest.wind_mw,
        "thermal_mw": latest.thermal_mw,
        "status": status,
        "recommendation": recommendation,
    }


def get_low_carbon_windows(db: Session, threshold: float = 0.6) -> List[Dict]:
    """Find time windows where grid intensity is below threshold."""
    records = (
        db.query(GridData)
        .filter(GridData.grid_intensity <= threshold)
        .order_by(GridData.timestamp)
        .all()
    )

    windows = []
    for r in records:
        windows.append({
            "timestamp": r.timestamp.isoformat() if r.timestamp else "",
            "grid_intensity": round(r.grid_intensity, 3),
            "solar_mw": r.solar_mw,
            "wind_mw": r.wind_mw,
        })

    return windows
