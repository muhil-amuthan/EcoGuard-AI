import pandas as pd
from typing import Dict, Any, List


EXPECTED_COLUMNS = [
    "date",
    "electricity_kwh",
    "natural_gas_m3",
    "diesel_liters",
    "water_kl",
    "waste_tons",
    "transport_km",
    "steam_tons",
    "refrigerant_kg",
]


def clean_value(value: Any) -> float:
    """Clean a single value: replace None, NaN, negative with 0."""
    if value is None:
        return 0.0
    try:
        val = float(value)
        if pd.isna(val) or val < 0:
            return 0.0
        return val
    except (ValueError, TypeError):
        return 0.0


def validate_csv_columns(df: pd.DataFrame) -> List[str]:
    """Check that required columns exist. Return list of missing columns."""
    missing = []
    for col in EXPECTED_COLUMNS:
        if col not in df.columns:
            missing.append(col)
    return missing


def clean_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    """Clean entire DataFrame: fill nulls, fix negatives."""
    numeric_cols = [c for c in EXPECTED_COLUMNS if c != "date"]
    for col in numeric_cols:
        if col in df.columns:
            df[col] = df[col].apply(clean_value)
    return df
