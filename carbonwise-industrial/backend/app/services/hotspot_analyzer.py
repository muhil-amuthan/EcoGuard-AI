from typing import List
from app.models.operational_data import OperationalData
from app.schemas.emission import HotspotItem
from app.utils.emission_factors import get_factor_value

class HotspotAnalyzer:
    @staticmethod
    def analyze_hotspots(data_records: List[OperationalData]) -> List[HotspotItem]:
        """
        Analyzes activity data across facilities to pinpoint top emission sources (hotspots).
        Uses Pareto 80/20 analysis logic.
        """
        if not data_records:
            return []

        # Sum total activity metrics
        total_elec = sum(r.electricity_kwh for r in data_records)
        total_fuel = sum(r.fuel_liters for r in data_records)
        total_gas = sum(r.natural_gas_m3 for r in data_records)
        total_transport = sum(r.transport_tkm for r in data_records)
        total_waste = sum(r.waste_kg for r in data_records)

        # Calculate CO2e in tons for each category
        elec_tons = (total_elec * get_factor_value("electricity", "grid_default", 0.708)) / 1000.0
        fuel_tons = (total_fuel * get_factor_value("fuels", "diesel", 2.68)) / 1000.0
        gas_tons = (total_gas * get_factor_value("fuels", "natural_gas", 2.02)) / 1000.0
        transport_tons = (total_transport * get_factor_value("transportation", "heavy_truck_diesel", 0.162)) / 1000.0
        waste_tons = (total_waste * get_factor_value("waste", "landfill_general", 0.520)) / 1000.0

        sources = [
            {
                "name": "Purchased Electricity (Grid)",
                "scope": "Scope 2",
                "tons": elec_tons,
                "recommended_action_id": "act_solar_100kw"
            },
            {
                "name": "Natural Gas Thermal Boilers",
                "scope": "Scope 1",
                "tons": gas_tons,
                "recommended_action_id": "act_waste_heat_recovery"
            },
            {
                "name": "Diesel Fuel Combustion",
                "scope": "Scope 1",
                "tons": fuel_tons,
                "recommended_action_id": "act_fleet_electrification"
            },
            {
                "name": "Freight & Truck Logistics",
                "scope": "Scope 3",
                "tons": transport_tons,
                "recommended_action_id": "act_logistics_route_opt"
            },
            {
                "name": "Solid Waste Landfill Disposal",
                "scope": "Scope 3",
                "tons": waste_tons,
                "recommended_action_id": "act_waste_diversion"
            }
        ]

        # Sort descending by emissions
        sources.sort(key=lambda x: x["tons"], reverse=True)
        grand_total = sum(s["tons"] for s in sources) or 1.0

        hotspots = []
        for rank, item in enumerate(sources, start=1):
            pct = round((item["tons"] / grand_total) * 100.0, 2)
            impact = "High" if pct >= 35.0 else ("Medium" if pct >= 15.0 else "Low")
            hotspots.append(
                HotspotItem(
                    rank=rank,
                    source_name=item["name"],
                    scope=item["scope"],
                    co2e_tons=round(item["tons"], 2),
                    percentage_contribution=pct,
                    impact_level=impact,
                    recommended_action_id=item["recommended_action_id"]
                )
            )

        return hotspots
