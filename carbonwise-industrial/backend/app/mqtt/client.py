import paho.mqtt.client as mqtt
from app.config import get_settings
import logging

logger = logging.getLogger(__name__)

_mqtt_client: mqtt.Client = None


def get_mqtt_client() -> mqtt.Client:
    """Get or create MQTT client singleton."""
    global _mqtt_client
    if _mqtt_client is None:
        settings = get_settings()
        _mqtt_client = mqtt.Client(client_id="carbonwise-backend")

        def on_connect(client, userdata, flags, rc):
            if rc == 0:
                logger.info("Connected to MQTT broker")
            else:
                logger.error(f"MQTT connection failed with code {rc}")

        def on_disconnect(client, userdata, rc):
            logger.warning(f"Disconnected from MQTT broker (rc={rc})")

        _mqtt_client.on_connect = on_connect
        _mqtt_client.on_disconnect = on_disconnect

        try:
            _mqtt_client.connect(settings.MQTT_BROKER, settings.MQTT_PORT, 60)
            _mqtt_client.loop_start()
        except Exception as e:
            logger.error(f"Failed to connect to MQTT: {e}")
            _mqtt_client = None

    return _mqtt_client
