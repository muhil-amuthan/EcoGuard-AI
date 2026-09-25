import unittest
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../backend")))

try:
    from app.schemas.optimize import OptimizeRequest
    from app.services.optimizer import BudgetOptimizer
    HAS_DEPS = True
except ImportError:
    HAS_DEPS = False

class TestOptimizer(unittest.TestCase):
    @unittest.skipUnless(HAS_DEPS, "Requires pydantic dependencies")
    def test_knapsack_budget_optimizer(self):
        req = OptimizeRequest(budget_usd=100000.0, min_roi_pct=5.0)
        result = BudgetOptimizer.optimize_budget(req)
        
        self.assertLessEqual(result.total_cost_usd, 100000.0)
        self.assertGreater(result.total_co2_reduction_tons, 0)
        self.assertGreaterEqual(result.remaining_budget_usd, 0)
        self.assertGreater(len(result.selected_actions), 0)

if __name__ == "__main__":
    unittest.main()
