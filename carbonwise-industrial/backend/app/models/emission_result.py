from sqlalchemy import Column, Integer, Float, Date, DateTime, String
from sqlalchemy.sql import func
from app.database import Base


class EmissionResult(Base):
    __tablename__ = "emission_results"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    date = Column(Date, nullable=False)
    source = Column(String(50), nullable=False)
    activity_value = Column(Float, default=0.0)
    emission_factor = Column(Float, default=0.0)
    co2_kg = Column(Float, default=0.0)
    co2_tons = Column(Float, default=0.0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
