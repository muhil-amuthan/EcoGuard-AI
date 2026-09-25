from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

from app.mqtt.publisher import publish_relay_command

router = APIRouter()

# In-memory device status (in production, use Redis or DB)
device_status = {}


class ControlRequest(BaseModel):
    device_id: str
    state: str  # "ON" or "OFF"
    reason: Optional[str] = None


class DeviceStatus(BaseModel):
    device_id: str
    state: str
    last_updated: Optional[str] = None
    reason: Optional[str] = None


@router.post("/control")
def control_device(request: ControlRequest):
    """Send ON/OFF command to ESP32 relay via MQTT."""
    state = request.state.upper()
    if state not in ("ON", "OFF"):
        return {"error": "State must be ON or OFF"}

    success = publish_relay_command(request.device_id, state)

    if success:
        from datetime import datetime
        device_status[request.device_id] = {
            "device_id": request.device_id,
            "state": state,
            "last_updated": datetime.utcnow().isoformat(),
            "reason": request.reason,
        }
        return {
            "message": f"Command {state} sent to {request.device_id}",
            "success": True,
        }
    else:
        return {
            "message": f"Failed to send command to {request.device_id}. MQTT may be unavailable.",
            "success": False,
        }


@router.get("/status")
def get_device_status(device_id: Optional[str] = None):
    """Get status of IoT devices."""
    if device_id:
        status = device_status.get(device_id)
        if status:
            return status
        return {"device_id": device_id, "state": "UNKNOWN", "last_updated": None}

    return {"devices": list(device_status.values())}
