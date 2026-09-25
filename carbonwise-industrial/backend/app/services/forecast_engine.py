from typing import List
import datetime
from app.schemas.forecast import ForecastRequest, ForecastPointResponse

class ForecastEngine:
    @staticmethod
    def generate_forecast(req: ForecastRequest, historical_months: List[dict]) -> List[ForecastPointResponse]:
        """
        Generates predictive future emissions trajectory based on historical trend modeling.
        Applies target annual reduction % and planned decarbonization projects.
        """
        if not historical_months:
            # Generate fallback 6 month historical baseline reference
            avg_monthly_co2 = 385.0
        else:
            avg_monthly_co2 = sum(m["total_co2e_tons"] for m in historical_months) / len(historical_months)

        horizon = req.horizon_months
        target_pct = req.target_annual_reduction_pct / 100.0

        # Growth rate (business as usual 2% annual expansion)
        monthly_growth = 0.002
        
        # Monthly decarbonization ramp rate to hit annual target
        monthly_reduction_ramp = target_pct / 12.0

        current_date = datetime.date.today()
        forecast_points = []

        for m in range(1, horizon + 1):
            # Advance month
            future_month_num = (current_date.month + m - 1) % 12 + 1
            future_year = current_date.year + ((current_date.month + m - 1) // 12)
            month_str = f"{future_year}-{future_month_num:02d}"

            # Baseline BAU projection with slight seasonal variation
            seasonal_factor = 1.0 + (0.05 if future_month_num in [6, 7, 8, 12] else -0.03)
            bau_co2 = avg_monthly_co2 * ((1.0 + monthly_growth) ** m) * seasonal_factor

            # Target reduction line
            target_co2 = bau_co2 * (1.0 - (monthly_reduction_ramp * m))

            # Projected trajectory with decarbonization actions
            projected_co2 = bau_co2 * (1.0 - (monthly_reduction_ramp * m * 1.15))

            forecast_points.append(
                ForecastPointResponse(
                    month=month_str,
                    baseline_co2e_tons=round(bau_co2, 2),
                    target_reduction_co2e_tons=round(target_co2, 2),
                    projected_with_actions_co2e_tons=round(max(0.0, projected_co2), 2)
                )
            )

        return forecast_points
