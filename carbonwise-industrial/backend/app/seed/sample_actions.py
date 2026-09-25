from sqlalchemy.orm import Session
from app.models.recommendation import RecommendationAction
from app.services.recommendation_engine import RecommendationEngine

def seed_recommendation_actions(db: Session):
    existing = db.query(RecommendationAction).first()
    if existing:
        return

    actions = RecommendationEngine.get_all_actions()
    for act in actions:
        rec_db = RecommendationAction(**act.model_dump())
        db.add(rec_db)
    db.commit()
    print("[INFO] Seeded reduction actions catalog into database.")
