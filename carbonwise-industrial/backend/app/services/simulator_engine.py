from app.schemas.forecast import SimulatorRequest, SimulatorResponse
from app.utils.emission_factors import get_factor_value

class SimulatorEngine:
    @staticmethod
    def run_simulation(req: SimulatorRequest, baseline_records) -> SimulatorResponse:
        """
        Simulates custom operational parameters (Solar kW, EV Fleet %, Energy Efficiency %, Waste Recycling %)
        against historical activity data to compute baseline vs simulated CO2e.
        """
        # Calculate baseline Scope 1, 2, 3 emissions in tons
        base_elec = sum(r.electricity_kwh for r in baseline_records) if baseline_records else 430000 * 6
        base_fuel = sum(r.fuel_liters for r in baseline_records) if baseline_records else 18500 * 6
        base_gas = sum(r.natural_gas_m3 for r in baseline_records) if baseline_records else 33000 * 6
        base_transport = sum(r.transport_tkm for r in baseline_records) if baseline_records else 145000 * 6
        base_waste = sum(r.waste_kg for r in baseline_records) if baseline_records else 28500 * 6

        # Baseline Emissions (tons)
        scope_1_before = ((base_fuel * 2.68) + (base_gas * 2.02)) / 1000.0
        scope_2_before = (base_elec * 0.708) / 1000.0
        scope_3_before = ((base_transport * 0.162) + (base_waste * 0.520)) / 1000.0
        baseline_total = scope_1_before + scope_2_before + scope_3_before

        # Apply Simulation Parameters
        # 1. Solar Capacity (1 kWp generates approx 1,400 kWh / year)
        solar_generation_kwh = req.solar_capacity_kw * (1400.0 / 2.0)  # for 6 month scope
        sim_elec = max(0.0, base_elec - solar_generation_kwh)
        # 2. Energy Efficiency % (reduces remaining grid electricity and natural gas)
        eff_mult = 1.0 - (req.energy_efficiency_pct / 100.0)
        sim_elec = sim_elec * eff_mult
        sim_gas = base_gas * eff_mult

        # 3. Fleet Electrification % (replaces diesel with lower emission EV transport/forklifts)
        sim_fuel = base_fuel * (1.0 - (req.fleet_electrification_pct / 100.0))

        # 4. Waste Recycling % (diverts landfill waste to recycling)
        sim_waste = base_waste * (1.0 - (req.waste_recycling_pct / 100.0))

        # Simulated Emissions (tons)
        scope_1_after = ((sim_fuel * 2.68) + (sim_gas * 2.02)) / 1000.0
        scope_2_after = (sim_elec * 0.708) / 1000.0
        scope_3_after = ((base_transport * 0.162) + (sim_waste * 0.520)) / 1000.0
        simulated_total = scope_1_after + scope_2_after + scope_3_after

        reduction_tons = max(0.0, baseline_total - simulated_total)
        reduction_pct = round((reduction_tons / baseline_total * 100.0), 2) if baseline_total > 0 else 0.0

        # Estimated Annual Financial Cost Savings ($0.12/kWh electricity, $1.10/L fuel)
        elec_saved_kwh = base_elec - sim_elec
        fuel_saved_liters = base_fuel - sim_fuel
        annual_savings = (elec_saved_kwh * 0.12) + (fuel_saved_liters * 1.10)

        return SimulatorResponse(
            baseline_total_co2e_tons=round(baseline_total, 2),
            simulated_total_co2e_tons=round(simulated_total, 2),
            co2e_reduction_tons=round(reduction_tons, 2),
            reduction_pct=reduction_pct,
            estimated_annual_cost_savings_usd=round(annual_savings * 2.0, 2), # annualized
            scope_1_before=round(scope_1_before, 2),
            scope_1_after=round(scope_1_after, 2),
            scope_2_before=round(scope_2_before, 2),
            scope_2_after=round(scope_2_after, 2),
            scope_3_before=round(scope_3_before, 2),
            scope_3_after=round(scope_3_after, 2)
        )
