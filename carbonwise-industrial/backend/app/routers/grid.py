import io
import pandas as pd
from datetime import datetime
from typing import List

from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.grid_data import GridData
from app.services.grid_service import get_current_intensity, get_low_carbon_windows

router = APIRouter()


@router.get("/intensity")
def get_grid_intensity(db: Session = Depends(get_db)):
    """Get current grid carbon intensity."""
    return get_current_intensity(db)


@router.get("/low-carbon-windows")
def get_windows(threshold: float = 0.6, db: Session = Depends(get_db)):
    """Get time windows with low carbon intensity."""
    return get_low_carbon_windows(db, threshold)


@router.post("/upload")
async def upload_grid_data(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """Upload NPP grid data CSV."""
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are supported")

    try:
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading CSV: {str(e)}")

    required = ["timestamp", "demand_mw", "generation_mw", "grid_intensity_kgco2_kwh"]
    missing = [c for c in required if c not in df.columns]
    if missing:
        raise HTTPException(status_code=400, detail=f"Missing columns: {', '.join(missing)}")

    records_created = 0
    for _, row in df.iterrows():
        try:
            record = GridData(
                timestamp=pd.to_datetime(row["timestamp"]),
                demand_mw=float(row.get("demand_mw", 0)),
                generation_mw=float(row.get("generation_mw", 0)),
                solar_mw=float(row.get("solar_mw", 0)),
                wind_mw=float(row.get("wind_mw", 0)),
                thermal_mw=float(row.get("thermal_mw", 0)),
                grid_intensity=float(row.get("grid_intensity_kgco2_kwh", 0.82)),
            )
            db.add(record)
            records_created += 1
        except Exception as e:
            continue

    db.commit()
    return {"message": "Grid data uploaded", "records_created": records_created}
