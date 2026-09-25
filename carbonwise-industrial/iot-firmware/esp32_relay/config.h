#ifndef CONFIG_H
#define CONFIG_H

// WiFi Configuration
#define WIFI_SSID "your-wifi-ssid"
#define WIFI_PASSWORD "your-wifi-password"

// MQTT Configuration
#define MQTT_BROKER "192.168.1.100"  // Your server IP
#define MQTT_PORT 1883
#define MQTT_CLIENT_ID "esp32-relay-1"
#define MQTT_TOPIC "carbonwise/relay/relay-1"

// Hardware Pins
#define RELAY_PIN 26
#define LED_PIN 2  // Built-in LED

// Timing
#define RECONNECT_DELAY 5000  // ms
#define HEARTBEAT_INTERVAL 30000  // ms

#endif
