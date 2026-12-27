"""Public portfolio deployment wrapper. Never used with a real database or broker."""
import os
from fastapi import Request
from fastapi.responses import JSONResponse
if os.environ.get("PUBLIC_DEMO") != "1" or os.environ.get("DATABASE_URL") != "sqlite:////tmp/ecoguard-demo.db":
    raise RuntimeError("Public demo requires a dedicated synthetic SQLite database")
from app.main import app

@app.middleware("http")
async def demo_guard(request: Request, call_next):
    path = request.url.path
    if request.method not in ("GET", "HEAD", "OPTIONS") and not (request.method == "POST" and path in ("/api/optimize/plan", "/api/optimize/simulate")):
        return JSONResponse({"detail":"Public demo: uploads, changes and physical device controls disabled"}, status_code=403)
    if path == "/api/ai/forecast":
        try:
            if not 1 <= int(request.query_params.get("periods", "6")) <= 24:
                raise ValueError()
        except ValueError:
            return JSONResponse({"detail":"Forecast periods must be 1–24"}, status_code=422)
    if request.method == "POST" and int(request.headers.get("content-length", "0") or "0") > 2048:
        return JSONResponse({"detail":"Request too large"}, status_code=413)
    return await call_next(request)
