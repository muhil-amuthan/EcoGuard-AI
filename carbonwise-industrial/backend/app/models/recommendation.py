import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime
from app.database import Base

class RecommendationAction(Base):
    __tablename__ = "recommendation_actions"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    description = Column(String)
    cost = Column(Float, nullable=False)                      # CAPEX in USD
    co2_reduction_tons = Column(Float, nullable=False)        # Annual reduction in tCO2e
    annual_savings_usd = Column(Float, nullable=False)        # Annual OPEX savings in USD
    payback_period_years = Column(Float, nullable=False)      # Payback in years
    scope_target = Column(String, default="Scope 2")
    implementation_time_months = Column(Integer, default=3)
    
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
