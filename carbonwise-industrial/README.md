# 🌿 CarbonWise Industrial

AI-powered carbon emission tracking and optimization platform for industrial facilities.

## Features
- 📊 **Dashboard** — Real-time emission monitoring with charts
- 📁 **Data Input** — CSV upload + manual data entry
- 🤖 **AI Engine** — Forecast, anomaly detection, hotspot analysis
- 💰 **Budget Optimizer** — Knapsack algorithm for max CO₂ reduction per ₹
- 🎛️ **What-If Simulator** — Explore budget scenarios interactively
- ⚡ **Grid Automation** — Real-time grid intensity + ESP32 IoT control via MQTT

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React + TypeScript + Tailwind CSS + Recharts |
| Backend | FastAPI + Python + SQLAlchemy |
| Database | PostgreSQL |
| AI/ML | scikit-learn + NumPy + PuLP (optimization) |
| IoT | ESP32 + MQTT (Mosquitto) |
| Deploy | Docker Compose |

## Project Structure
```
carbonwise-industrial/
├── backend/                  # FastAPI + SQLAlchemy + Python
│   ├── app/
│   │   ├── main.py           # FastAPI entrypoint & router registry
│   │   ├── models/           # SQLAlchemy DeclarativeBase models
│   │   ├── schemas/          # Pydantic v2 validation models
│   │   ├── routers/          # Data, emissions, AI, optimize, grid, IoT routes
│   │   ├── services/         # Carbon calculator, AI engine, knapsack optimizer, grid
│   │   ├── mqtt/             # Paho-MQTT client singleton & device publisher
│   │   ├── seed/             # Demo reduction action database seeder
│   │   └── utils/            # Emission factors & CSV validators
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/                 # React 18 + TypeScript + Vite + Tailwind CSS
│   ├── src/
│   │   ├── pages/            # Dashboard, DataInput, BudgetOptimizer, Simulator, Automation
│   │   ├── components/       # EmissionCards, Charts, DataUpload, Sliders, IoT toggles
│   │   ├── hooks/            # Custom React hooks (useEmissions, useOptimize)
│   │   ├── api/              # Axios HTTP client endpoints
│   │   ├── types/            # TypeScript data contracts
│   │   └── utils/            # INR/Tons formatters & UI constants
│   ├── package.json
│   └── vite.config.ts
├── iot-firmware/
│   └── esp32_relay/          # Arduino C++ firmware for ESP32 MQTT relay control
├── data/                     # Sample industrial activity CSVs & grid data
├── docker-compose.yml        # Multi-container orchestration (DB, API, MQTT, UI)
└── mosquitto.conf            # Mosquitto MQTT broker configuration
```

## Quick Start

### 1. Clone & Start Services with Docker
```bash
git clone <repo-url>
cd carbonwise-industrial
docker-compose up --build
```
- **Frontend Dashboard**: `http://localhost:5173` (or `http://localhost:3000`)
- **Backend API Docs**: `http://localhost:8000/docs`
- **MQTT Broker**: `localhost:1883` (Websockets: `localhost:9001`)
- **PostgreSQL**: `localhost:5432`

### 2. Manual Local Development

#### Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
python -m app.seed.seed_actions
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. ESP32 Firmware
1. Open `iot-firmware/esp32_relay/esp32_relay.ino` in Arduino IDE.
2. Edit `config.h` with your local WiFi credentials and MQTT host IP.
3. Flash to the ESP32 board.
