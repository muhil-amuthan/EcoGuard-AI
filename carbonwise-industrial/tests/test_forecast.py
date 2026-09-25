import unittest
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../backend")))

try:
    from app.schemas.forecast import ForecastRequest, SimulatorRequest
    from app.services.forecast_engine import ForecastEngine
    from app.services.simulator_engine import SimulatorEngine
    HAS_DEPS = True
except ImportError:
    HAS_DEPS = False

class TestForecast(unittest.TestCase):
    @unittest.skipUnless(HAS_DEPS, "Requires dependencies")
    def test_forecast_engine(self):
        req = ForecastRequest(horizon_months=12, target_annual_reduction_pct=20.0)
        points = ForecastEngine.generate_forecast(req, [{"month": "2026-01", "total_co2e_tons": 400.0}])
        
        self.assertEqual(len(points), 12)
        self.assertGreater(points[0].baseline_co2e_tons, 0)
        self.assertLess(points[-1].projected_with_actions_co2e_tons, points[-1].baseline_co2e_tons)

    @unittest.skipUnless(HAS_DEPS, "Requires dependencies")
    def test_simulator_engine(self):
        sim_req = SimulatorRequest(solar_capacity_kw=200.0, energy_efficiency_pct=10.0, fleet_electrification_pct=50.0, waste_recycling_pct=30.0)
        res = SimulatorEngine.run_simulation(sim_req, [])
        
        self.assertLess(res.simulated_total_co2e_tons, res.baseline_total_co2e_tons)
        self.assertGreater(res.co2e_reduction_tons, 0)
        self.assertGreater(res.reduction_pct, 0)

if __name__ == "__main__":
    unittest.main()
