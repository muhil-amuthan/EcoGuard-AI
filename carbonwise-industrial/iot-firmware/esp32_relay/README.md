# CarbonWise ESP32 Relay Controller

## Hardware Requirements
- ESP32 Development Board
- 5V Relay Module
- Jumper Wires

## Wiring
| ESP32 Pin | Relay Module |
|-----------|-------------|
| GPIO 26   | IN (Signal) |
| 5V        | VCC         |
| GND       | GND         |

## Setup
1. Install Arduino IDE with ESP32 board support
2. Install libraries:
   - PubSubClient (MQTT)
   - ArduinoJson
3. Edit `config.h` with your WiFi and MQTT settings
4. Upload to ESP32

## MQTT Topics
- **Subscribe**: `carbonwise/relay/relay-1` (receives ON/OFF commands)
- **Publish**: `carbonwise/status/relay-1` (confirms state changes)
- **Publish**: `carbonwise/heartbeat` (periodic heartbeat)

## Command Format (JSON)
```json
{
  "device_id": "relay-1",
  "state": "ON",
  "source": "carbonwise-backend"
}
```
