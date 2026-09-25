# CarbonWise Industrial API Specification

## Overview
The CarbonWise Industrial REST API provides services for carbon accounting, Scope 1/2/3 emission calculations, knapsack budget optimization, what-if simulations, forecasting, and automated executive report PDF downloads.

Base URL: `http://localhost:8000/api/v1`

---

## Endpoint Summary

### 1. Data Ingestion & Storage (`/data`)
- `POST /api/v1/data/entry`: Add manual operational data entry.
- `POST /api/v1/data/upload-csv`: Bulk import operational activity metrics from CSV.
- `GET /api/v1/data/records`: Retrieve all historical facility records.

### 2. Emissions & Hotspots (`/emissions`)
- `GET /api/v1/emissions/summary`: Get overall CO₂ totals, Scope 1/2/3 breakdown, intensity.
- `GET /api/v1/emissions/monthly-trend`: Get monthly historical CO₂ trends.
- `GET /api/v1/emissions/hotspots`: Get identified emission hotspots with percentage contribution.
- `GET /api/v1/emissions/factors`: Get current emission factors.

### 3. Decarbonization Recommendations (`/recommendations`)
- `GET /api/v1/recommendations`: Retrieve all active carbon reduction actions.
- `POST /api/v1/recommendations/filter`: Filter actions by scope, max payback, or category.

### 4. Sustainability Budget Optimizer (`/optimize`)
- `POST /api/v1/optimize/knapsack`: Run 0-1 Knapsack budget optimizer.
  - **Payload**: `{ "budget_usd": 250000, "min_roi_pct": 10.0 }`
  - **Returns**: Selected optimal actions, total CO₂ reduced (tCO₂e), total cost ($), net annual savings ($), ROI (%).

### 5. What-If Simulator & Forecast (`/forecast`, `/simulator`)
- `POST /api/v1/simulator/simulate`: Simulate customized scenarios (Solar kW, Fleet EV %, Efficiency %).
- `GET /api/v1/forecast/project`: Generate 6 to 24-month predictive emission projections.

### 6. Reports (`/reports`)
- `POST /api/v1/reports/pdf`: Generate and download a formatted PDF executive report.
