import unittest
import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../backend")))

try:
    from app.services.recommendation_engine import RecommendationEngine
    HAS_DEPS = True
except ImportError:
    HAS_DEPS = False

class TestRecommendations(unittest.TestCase):
    @unittest.skipUnless(HAS_DEPS, "Requires dependencies")
    def test_recommendation_filtering(self):
        all_actions = RecommendationEngine.get_all_actions()
        self.assertGreaterEqual(len(all_actions), 5)
        
        scope_1_actions = RecommendationEngine.filter_actions(scope="Scope 1")
        for act in scope_1_actions:
            self.assertEqual(act.scope_target.lower(), "scope 1")

if __name__ == "__main__":
    unittest.main()
