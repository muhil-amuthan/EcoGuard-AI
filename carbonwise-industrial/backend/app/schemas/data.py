from pydantic import BaseModel, Field
from datetime import date
from typing import Optional


class OperationalDataCreate(BaseModel):
    date: date
    electricity_kwh: float = Field(default=0.0, ge=0)
    natural_gas_m3: float = Field(default=0.0, ge=0)
    diesel_liters: float = Field(default=0.0, ge=0)
    water_kl: float = Field(default=0.0, ge=0)
    waste_tons: float = Field(default=0.0, ge=0)
    transport_km: float = Field(default=0.0, ge=0)
    steam_tons: float = Field(default=0.0, ge=0)
    refrigerant_kg: float = Field(default=0.0, ge=0)


class OperationalDataResponse(OperationalDataCreate):
    id: int

    class Config:
        from_attributes = True
