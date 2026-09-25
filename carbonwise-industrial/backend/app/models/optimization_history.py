from sqlalchemy import Column, Integer, Float, DateTime, String, JSON
from sqlalchemy.sql import func
from app.database import Base


class OptimizationHistory(Base):
    __tablename__ = "optimization_history"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    budget_inr = Column(Float, nullable=False)
    target_co2_tons = Column(Float, default=0.0)
    total_co2_reduced = Column(Float, default=0.0)
    total_cost = Column(Float, default=0.0)
    selected_actions = Column(JSON, default=[])
    created_at = Column(DateTime(timezone=True), server_default=func.now())
