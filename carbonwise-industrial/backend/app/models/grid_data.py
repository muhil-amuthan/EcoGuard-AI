from sqlalchemy import Column, Integer, Float, DateTime, String
from sqlalchemy.sql import func
from app.database import Base


class GridData(Base):
    __tablename__ = "grid_data"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    timestamp = Column(DateTime, nullable=False)
    demand_mw = Column(Float, default=0.0)
    generation_mw = Column(Float, default=0.0)
    solar_mw = Column(Float, default=0.0)
    wind_mw = Column(Float, default=0.0)
    thermal_mw = Column(Float, default=0.0)
    grid_intensity = Column(Float, default=0.82)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
