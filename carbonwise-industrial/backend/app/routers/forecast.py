from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.operational_data import OperationalData
from app.schemas.forecast import ForecastRequest, ForecastPointResponse, SimulatorRequest, SimulatorResponse
from app.services.forecast_engine import ForecastEngine
from app.services.simulator_engine import SimulatorEngine
from app.services.carbon_calculator import CarbonCalculator

router = APIRouter(prefix="/forecast", tags=["Emissions Forecasting & What-If Simulator"])

@router.post("/project", response_model=List[ForecastPointResponse])
def project_future_emissions(
    req: ForecastRequest,
    db: Session = Depends(get_db)
):
    """Generate predictive future emission trajectories over 3 to 36 months."""
    records = db.query(OperationalData).order_by(OperationalData.month.asc()).all()
    hist_months = []
    for r in records:
        res = CarbonCalculator.calculate_emissions(r)
        hist_months.append({"month": r.month, "total_co2e_tons": res.total_co2e_tons})
        
    return ForecastEngine.generate_forecast(req, hist_months)

@router.post("/simulator", response_model=SimulatorResponse)
def run_what_if_simulation(
    req: SimulatorRequest,
    db: Session = Depends(get_db)
):
    """Simulate custom renewable energy adoption, efficiency, and fleet electrification."""
    records = db.query(OperationalData).all()
    return SimulatorEngine.run_simulation(req, records)
