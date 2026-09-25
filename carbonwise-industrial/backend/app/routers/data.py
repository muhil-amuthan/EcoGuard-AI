import io
import pandas as pd
from datetime import date
from typing import List

from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.operational_data import OperationalData
from app.schemas.data import OperationalDataCreate, OperationalDataResponse
from app.services.carbon_calculator import calculate_and_store
from app.utils.validators import validate_csv_columns, clean_dataframe

router = APIRouter()


@router.post("/upload", response_model=dict)
async def upload_csv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """Upload CSV file with factory operational data."""
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Only CSV files are supported")

    try:
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading CSV: {str(e)}")

    # Validate columns
    missing = validate_csv_columns(df)
    if missing:
        raise HTTPException(
            status_code=400,
            detail=f"Missing required columns: {', '.join(missing)}",
        )

    # Clean data
    df = clean_dataframe(df)

    records_created = 0
    emissions_created = 0

    for _, row in df.iterrows():
        try:
            record = OperationalData(
                date=pd.to_datetime(row["date"]).date(),
                electricity_kwh=float(row.get("electricity_kwh", 0)),
                natural_gas_m3=float(row.get("natural_gas_m3", 0)),
                diesel_liters=float(row.get("diesel_liters", 0)),
                water_kl=float(row.get("water_kl", 0)),
                waste_tons=float(row.get("waste_tons", 0)),
                transport_km=float(row.get("transport_km", 0)),
                steam_tons=float(row.get("steam_tons", 0)),
                refrigerant_kg=float(row.get("refrigerant_kg", 0)),
            )
            db.add(record)
            db.flush()  # Get ID without committing

            # Calculate emissions
            emissions = calculate_and_store(db, record)
            emissions_created += len(emissions)
            records_created += 1
        except Exception as e:
            db.rollback()
            raise HTTPException(status_code=400, detail=f"Error processing row: {str(e)}")

    db.commit()

    return {
        "message": "Data uploaded successfully",
        "records_created": records_created,
        "emissions_calculated": emissions_created,
    }


@router.post("/manual", response_model=dict)
def add_manual_data(data: OperationalDataCreate, db: Session = Depends(get_db)):
    """Add a single operational data record manually."""
    record = OperationalData(
        date=data.date,
        electricity_kwh=data.electricity_kwh,
        natural_gas_m3=data.natural_gas_m3,
        diesel_liters=data.diesel_liters,
        water_kl=data.water_kl,
        waste_tons=data.waste_tons,
        transport_km=data.transport_km,
        steam_tons=data.steam_tons,
        refrigerant_kg=data.refrigerant_kg,
    )
    db.add(record)
    db.flush()

    emissions = calculate_and_store(db, record)

    return {
        "message": "Data added successfully",
        "record_id": record.id,
        "emissions_calculated": len(emissions),
    }


@router.get("/records", response_model=List[OperationalDataResponse])
def get_all_records(db: Session = Depends(get_db)):
    """Get all operational data records."""
    records = db.query(OperationalData).order_by(OperationalData.date).all()
    return records
