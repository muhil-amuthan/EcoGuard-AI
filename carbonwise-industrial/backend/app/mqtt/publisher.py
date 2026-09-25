import json
import logging
from app.mqtt.client import get_mqtt_client
from app.config import get_settings

logger = logging.getLogger(__name__)


def publish_relay_command(device_id: str, state: str) -> bool:
    """
    Publish ON/OFF command to ESP32 via MQTT.
    state: "ON" or "OFF"
    """
    settings = get_settings()
    client = get_mqtt_client()

    if client is None:
        logger.error("MQTT client not available")
        return False

    topic = f"{settings.MQTT_TOPIC}/{device_id}"
    payload = json.dumps({
        "device_id": device_id,
        "state": state.upper(),
        "source": "carbonwise-backend",
    })

    try:
        result = client.publish(topic, payload, qos=1)
        if result.rc == 0:
            logger.info(f"Published {state} to {topic}")
            return True
        else:
            logger.error(f"MQTT publish failed: rc={result.rc}")
            return False
    except Exception as e:
        logger.error(f"MQTT publish error: {e}")
        return False
