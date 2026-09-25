from sqlalchemy import Column, Integer, Float, String, DateTime
from sqlalchemy.sql import func
from app.database import Base


class ReductionAction(Base):
    __tablename__ = "reduction_actions"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(200), nullable=False)
    category = Column(String(50), nullable=False)
    co2_reduction_tons = Column(Float, default=0.0)
    cost_inr = Column(Float, default=0.0)
    timeline = Column(String(10), default="NOW")  # NOW, NEAR, LONG
    description = Column(String(500), default="")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
