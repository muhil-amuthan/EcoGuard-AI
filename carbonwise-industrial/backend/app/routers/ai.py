from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.services.ai_engine import forecast_emissions, detect_anomalies, identify_hotspots
from app.schemas.emission import ForecastPoint, AnomalyResponse, HotspotResponse

router = APIRouter()


@router.get("/forecast", response_model=List[ForecastPoint])
def get_forecast(periods: int = 6, db: Session = Depends(get_db)):
    """Get emission forecast using linear regression."""
    data = forecast_emissions(db, periods)
    return [
        ForecastPoint(
            date=d["date"],
            co2_tons=d["co2_tons"],
            is_forecast=d["is_forecast"],
        )
        for d in data
    ]


@router.get("/anomalies", response_model=List[AnomalyResponse])
def get_anomalies(threshold: float = 1.5, db: Session = Depends(get_db)):
    """Detect anomalous emission spikes."""
    data = detect_anomalies(db, threshold)
    return [
        AnomalyResponse(
            date=d["date"],
            source=d["source"],
            co2_tons=d["co2_tons"],
            expected=d["expected"],
            deviation_pct=d["deviation_pct"],
            message=d["message"],
        )
        for d in data
    ]


@router.get("/hotspots", response_model=List[HotspotResponse])
def get_hotspots(db: Session = Depends(get_db)):
    """Identify top emission hotspots with trends."""
    data = identify_hotspots(db)
    return [
        HotspotResponse(
            source=d["source"],
            co2_tons=d["co2_tons"],
            trend=d["trend"],
            recommendation=d["recommendation"],
        )
        for d in data
    ]
