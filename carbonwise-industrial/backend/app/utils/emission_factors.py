EMISSION_FACTORS = {
    "electricity_kwh": {
        "source": "electricity",
        "factor": 0.82,
        "unit": "kWh",
    },
    "natural_gas_m3": {
        "source": "natural_gas",
        "factor": 2.68,
        "unit": "m3",
    },
    "diesel_liters": {
        "source": "diesel",
        "factor": 2.68,
        "unit": "liters",
    },
    "water_kl": {
        "source": "water",
        "factor": 0.15,
        "unit": "kL",
    },
    "waste_tons": {
        "source": "waste",
        "factor": 450.0,
        "unit": "tons",
    },
    "transport_km": {
        "source": "transport",
        "factor": 0.21,
        "unit": "km",
    },
    "steam_tons": {
        "source": "steam",
        "factor": 72.0,
        "unit": "tons",
    },
    "refrigerant_kg": {
        "source": "refrigerant",
        "factor": 1430.0,
        "unit": "kg",
    },
}


def get_factor(field_name: str) -> float:
    """Get emission factor for a given operational data field."""
    info = EMISSION_FACTORS.get(field_name)
    if info:
        return info["factor"]
    return 0.0


def get_source(field_name: str) -> str:
    """Get source label for a given operational data field."""
    info = EMISSION_FACTORS.get(field_name)
    if info:
        return info["source"]
    return field_name
