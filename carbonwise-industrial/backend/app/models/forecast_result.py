import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime
from app.database import Base

class ForecastResult(Base):
    __tablename__ = "forecast_results"

    id = Column(Integer, primary_key=True, index=True)
    month = Column(String, index=True)
    baseline_co2e_tons = Column(Float, nullable=False)
    target_reduction_co2e_tons = Column(Float, nullable=False)
    projected_with_actions_co2e_tons = Column(Float, nullable=False)
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
