from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.database import engine, Base
from app.routers import data, emissions, ai, optimize, grid, iot


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create all tables on startup
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="CarbonWise Industrial API",
    description="AI-powered carbon emission tracking and optimization",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(data.router, prefix="/api/data", tags=["Data"])
app.include_router(emissions.router, prefix="/api/emissions", tags=["Emissions"])
app.include_router(ai.router, prefix="/api/ai", tags=["AI"])
app.include_router(optimize.router, prefix="/api/optimize", tags=["Optimize"])
app.include_router(grid.router, prefix="/api/grid", tags=["Grid"])
app.include_router(iot.router, prefix="/api/iot", tags=["IoT"])


@app.get("/")
def root():
    return {"message": "CarbonWise Industrial API is running"}


@app.get("/health")
def health():
    return {"status": "healthy"}