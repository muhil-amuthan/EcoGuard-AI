# EcoGuard AI · Industrial emissions dashboard

Explore a factory’s electricity, fuel, water, waste and transport records, estimate emissions and compare reduction plans under a budget. The application lives in [carbonwise-industrial/](carbonwise-industrial/) and uses the name **CarbonWise Industrial** in its code and interface.

[Backend routes](carbonwise-industrial/backend/app/main.py) · [Dashboard routes](carbonwise-industrial/frontend/src/App.tsx) · [Project notes](carbonwise-industrial/README.md) · [API notes](carbonwise-industrial/docs/api_documentation.md)

## Start the local project

Use Python 3.11, Node.js and npm. The commands below use a macOS or Linux shell. Start the API from its backend directory so relative paths resolve correctly. The example selects a separate SQLite database for local experiments.

```bash
git clone https://github.com/muhil-amuthan/EcoGuard-AI.git
cd EcoGuard-AI/carbonwise-industrial/backend
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
DATABASE_URL=sqlite:///./local-demo.db python run_backend.py
```

Check [API health](http://127.0.0.1:8000/health) and open the [interactive endpoint list](http://127.0.0.1:8000/docs). In a second terminal at the repository root, start the React client.

```bash
cd carbonwise-industrial/frontend
npm ci
npm run dev -- --host 127.0.0.1
```

Open http://127.0.0.1:5173/. The [Vite configuration](carbonwise-industrial/frontend/vite.config.ts) sends `/api` requests to port 8000. The client uses a synthetic demonstration mode on `.vercel.app` hosts and disables uploads there.

## Try one day of data

Save the following fictional record as `example.csv`. In the local API docs, expand `POST /api/data/upload` and submit the file. Check the returned counts, then use `GET /api/data/records` to inspect saved records.

```csv
date,electricity_kwh,natural_gas_m3,diesel_liters,water_kl,waste_tons,transport_km,steam_tons,refrigerant_kg
2026-01-15,1250,30,15,8,0.2,120,0.4,0
```

Use all nine headers required by the [CSV validator](carbonwise-industrial/backend/app/utils/validators.py). The [six-month](carbonwise-industrial/data/sample_factory_6months.csv) and [twelve-month](carbonwise-industrial/data/sample_factory_12months.csv) examples use a different monthly format. Check units and definitions before importing other data. For example, tonne-kilometres cannot be read directly as kilometres.

## Explore the code

| Area | Entry point |
| --- | --- |
| Import and manual entry | [Data routes](carbonwise-industrial/backend/app/routers/data.py) |
| Emission estimates | [Calculator](carbonwise-industrial/backend/app/services/carbon_calculator.py) and [factors](carbonwise-industrial/data/emission_factors.json) |
| Budget planning | [Optimizer](carbonwise-industrial/backend/app/services/optimizer.py) and [candidate actions](carbonwise-industrial/data/reduction_actions.json) |
| Scenarios | [Simulator page](carbonwise-industrial/frontend/src/pages/Simulator.tsx) |
| Optional hardware | [ESP32 relay notes](carbonwise-industrial/iot-firmware/esp32_relay/README.md) |

The local API registers data, emissions, AI, optimization, grid and IoT routes. Consult the running API docs for enabled endpoints. Some additional modules in the source tree are outside the default app. Use synthetic inputs for the demo and keep physical actuators disconnected while exploring scenarios.

[Muhil Amuthan M](https://github.com/muhil-amuthan) · [Portfolio](https://muhil-dev.vercel.app/)
