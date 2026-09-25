from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.operational_data import OperationalData
from app.routers.emissions import get_emission_summary
from app.services.hotspot_analyzer import HotspotAnalyzer
from app.services.recommendation_engine import RecommendationEngine
from app.services.report_generator import ReportGenerator

router = APIRouter(prefix="/reports", tags=["Executive PDF Reports"])

@router.get("/pdf")
def download_pdf_sustainability_report(db: Session = Depends(get_db)):
    """Generate and download executive PDF sustainability report."""
    summary = get_emission_summary(db).model_dump()
    records = db.query(OperationalData).all()
    hotspots = [h.model_dump() for h in HotspotAnalyzer.analyze_hotspots(records)]
    actions = [a.model_dump() for a in RecommendationEngine.get_all_actions()]

    pdf_bytes = ReportGenerator.generate_pdf_report(summary, hotspots, actions)

    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={
            "Content-Disposition": "attachment; filename=CarbonWise_Sustainability_Report.pdf"
        }
    )
