from sqlalchemy import Column, Integer, Float, Date, DateTime, String
from sqlalchemy.sql import func
from app.database import Base


class OperationalData(Base):
    __tablename__ = "operational_data"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    date = Column(Date, nullable=False)
    electricity_kwh = Column(Float, default=0.0)
    natural_gas_m3 = Column(Float, default=0.0)
    diesel_liters = Column(Float, default=0.0)
    water_kl = Column(Float, default=0.0)
    waste_tons = Column(Float, default=0.0)
    transport_km = Column(Float, default=0.0)
    steam_tons = Column(Float, default=0.0)
    refrigerant_kg = Column(Float, default=0.0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
