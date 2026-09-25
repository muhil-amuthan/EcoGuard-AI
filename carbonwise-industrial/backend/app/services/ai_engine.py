import numpy as np
from typing import List, Dict
from datetime import date, timedelta

from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.emission_result import EmissionResult


def forecast_emissions(db: Session, periods: int = 6) -> List[Dict]:
    """Simple linear regression forecast for future emissions."""
    history = (
        db.query(
            EmissionResult.date,
            func.sum(EmissionResult.co2_tons).label("total_tons"),
        )
        .group_by(EmissionResult.date)
        .order_by(EmissionResult.date)
        .all()
    )

    if len(history) < 2:
        return []

    # Build arrays
    dates = [r.date for r in history]
    values = [float(r.total_tons) for r in history]

    # Convert dates to numeric (days from first date)
    x = np.array([(d - dates[0]).days for d in dates], dtype=float)
    y = np.array(values, dtype=float)

    # Simple linear regression
    n = len(x)
    sum_x = np.sum(x)
    sum_y = np.sum(y)
    sum_xy = np.sum(x * y)
    sum_x2 = np.sum(x ** 2)

    denominator = n * sum_x2 - sum_x ** 2
    if denominator == 0:
        slope = 0
        intercept = np.mean(y)
    else:
        slope = (n * sum_xy - sum_x * sum_y) / denominator
        intercept = (sum_y - slope * sum_x) / n

    # Historical points
    result = []
    for d, v in zip(dates, values):
        result.append({
            "date": d.isoformat(),
            "co2_tons": round(v, 2),
            "is_forecast": False,
        })

    # Forecast points
    last_date = dates[-1]
    avg_gap = max(1, (dates[-1] - dates[0]).days // max(len(dates) - 1, 1))
    last_x = x[-1]

    for i in range(1, periods + 1):
        future_x = last_x + avg_gap * i
        future_val = max(0, slope * future_x + intercept)
        future_date = last_date + timedelta(days=avg_gap * i)
        result.append({
            "date": future_date.isoformat(),
            "co2_tons": round(future_val, 2),
            "is_forecast": True,
        })

    return result


def detect_anomalies(db: Session, threshold: float = 1.5) -> List[Dict]:
    """Detect anomalous emission days using z-score like approach."""
    history = (
        db.query(
            EmissionResult.date,
            EmissionResult.source,
            func.sum(EmissionResult.co2_tons).label("total_tons"),
        )
        .group_by(EmissionResult.date, EmissionResult.source)
        .order_by(EmissionResult.date)
        .all()
    )

    if not history:
        return []

    # Group by source
    source_data: Dict[str, List] = {}
    for r in history:
        source_data.setdefault(r.source, []).append({
            "date": r.date,
            "co2_tons": float(r.total_tons),
        })

    anomalies = []
    for source, data_points in source_data.items():
        values = [dp["co2_tons"] for dp in data_points]
        mean_val = np.mean(values)
        std_val = np.std(values)

        if std_val == 0:
            continue

        for dp in data_points:
            z_score = abs(dp["co2_tons"] - mean_val) / std_val
            if z_score > threshold:
                deviation_pct = ((dp["co2_tons"] - mean_val) / mean_val) * 100
                anomalies.append({
                    "date": dp["date"],
                    "source": source,
                    "co2_tons": round(dp["co2_tons"], 2),
                    "expected": round(mean_val, 2),
                    "deviation_pct": round(deviation_pct, 1),
                    "message": f"⚠️ {source} emissions on {dp['date']} are {abs(deviation_pct):.0f}% {'above' if deviation_pct > 0 else 'below'} average",
                })

    return anomalies


def identify_hotspots(db: Session) -> List[Dict]:
    """Identify emission hotspots and trends."""
    history = (
        db.query(
            EmissionResult.date,
            EmissionResult.source,
            func.sum(EmissionResult.co2_tons).label("total_tons"),
        )
        .group_by(EmissionResult.date, EmissionResult.source)
        .order_by(EmissionResult.date)
        .all()
    )

    if not history:
        return []

    # Group by source
    source_data: Dict[str, List] = {}
    for r in history:
        source_data.setdefault(r.source, []).append(float(r.total_tons))

    hotspots = []
    recommendations = {
        "electricity": "Consider solar panels, VFDs, LED lighting, and shifting loads to low-carbon grid hours",
        "natural_gas": "Explore waste heat recovery, insulation upgrades, or green hydrogen alternatives",
        "diesel": "Switch to electric vehicles, optimize logistics routes",
        "water": "Install water recycling systems, fix leaks, rainwater harvesting",
        "waste": "Implement waste segregation, composting, and biogas conversion",
        "transport": "Route optimization, fleet electrification, modal shift to rail",
        "steam": "Improve boiler efficiency, recover condensate, optimize steam traps",
        "refrigerant": "Switch to low-GWP refrigerants, improve leak detection",
    }

    for source, values in source_data.items():
        total = sum(values)
        # Determine trend
        if len(values) >= 3:
            first_half = np.mean(values[: len(values) // 2])
            second_half = np.mean(values[len(values) // 2:])
            if second_half > first_half * 1.1:
                trend = "increasing"
            elif second_half < first_half * 0.9:
                trend = "decreasing"
            else:
                trend = "stable"
        else:
            trend = "stable"

        hotspots.append({
            "source": source,
            "co2_tons": round(total, 2),
            "trend": trend,
            "recommendation": recommendations.get(source, "Review and optimize this emission source"),
        })

    hotspots.sort(key=lambda x: x["co2_tons"], reverse=True)
    return hotspots
