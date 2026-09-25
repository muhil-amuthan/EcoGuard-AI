import unittest
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../backend")))

try:
    from app.models.operational_data import OperationalData
    from app.services.carbon_calculator import CarbonCalculator
    HAS_DEPS = True
except ImportError:
    HAS_DEPS = False

class TestEmissions(unittest.TestCase):
    @unittest.skipUnless(HAS_DEPS, "Requires sqlalchemy dependencies")
    def test_carbon_calculator_scope1_and_scope2(self):
        data = OperationalData(
            facility_name="Test Plant",
            month="2026-01",
            electricity_kwh=100000.0,
            fuel_liters=1000.0,
            natural_gas_m3=5000.0,
            transport_tkm=10000.0,
            waste_kg=2000.0,
            production_units=5000.0
        )
        result = CarbonCalculator.calculate_emissions(data)
        
        self.assertGreater(result.scope_1_co2e_tons, 0)
        self.assertGreater(result.scope_2_co2e_tons, 0)
        self.assertGreater(result.scope_3_co2e_tons, 0)
        self.assertEqual(
            result.total_co2e_tons,
            round(result.scope_1_co2e_tons + result.scope_2_co2e_tons + result.scope_3_co2e_tons, 3)
        )
        self.assertGreater(result.carbon_intensity, 0)

if __name__ == "__main__":
    unittest.main()
