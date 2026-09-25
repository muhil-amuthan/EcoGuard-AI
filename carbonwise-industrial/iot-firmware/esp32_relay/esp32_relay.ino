#include <WiFi.h>
#include <PubSubClient.h>
#include <ArduinoJson.h>
#include "config.h"

WiFiClient espClient;
PubSubClient mqttClient(espClient);

bool relayState = false;
unsigned long lastHeartbeat = 0;
unsigned long lastReconnectAttempt = 0;

void setup() {
  Serial.begin(115200);
  Serial.println("\n=== CarbonWise ESP32 Relay Controller ===");

  // Initialize pins
  pinMode(RELAY_PIN, OUTPUT);
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, LOW);
  digitalWrite(LED_PIN, LOW);

  // Connect WiFi
  connectWiFi();

  // Setup MQTT
  mqttClient.setServer(MQTT_BROKER, MQTT_PORT);
  mqttClient.setCallback(mqttCallback);
  mqttClient.setBufferSize(512);
}

void loop() {
  if (WiFi.status() != WL_CONNECTED) {
    connectWiFi();
  }

  if (!mqttClient.connected()) {
    unsigned long now = millis();
    if (now - lastReconnectAttempt > RECONNECT_DELAY) {
      lastReconnectAttempt = now;
      connectMQTT();
    }
  } else {
    mqttClient.loop();
  }

  // Heartbeat
  if (millis() - lastHeartbeat > HEARTBEAT_INTERVAL) {
    sendHeartbeat();
    lastHeartbeat = millis();
  }
}

void connectWiFi() {
  Serial.print("Connecting to WiFi: ");
  Serial.println(WIFI_SSID);

  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
  }

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\nWiFi connected!");
    Serial.print("IP: ");
    Serial.println(WiFi.localIP());
    digitalWrite(LED_PIN, HIGH);
  } else {
    Serial.println("\nWiFi connection failed!");
    digitalWrite(LED_PIN, LOW);
  }
}

void connectMQTT() {
  Serial.print("Connecting to MQTT broker...");

  if (mqttClient.connect(MQTT_CLIENT_ID)) {
    Serial.println("connected!");
    mqttClient.subscribe(MQTT_TOPIC);
    Serial.print("Subscribed to: ");
    Serial.println(MQTT_TOPIC);

    // Publish online status
    StaticJsonDocument<200> doc;
    doc["device_id"] = MQTT_CLIENT_ID;
    doc["status"] = "online";
    doc["relay_state"] = relayState ? "ON" : "OFF";

    char buffer[200];
    serializeJson(doc, buffer);
    mqttClient.publish("carbonwise/status", buffer);
  } else {
    Serial.print("failed, rc=");
    Serial.println(mqttClient.state());
  }
}

void mqttCallback(char* topic, byte* payload, unsigned int length) {
  Serial.print("Message received on topic: ");
  Serial.println(topic);

  // Parse JSON payload
  StaticJsonDocument<256> doc;
  DeserializationError error = deserializeJson(doc, payload, length);

  if (error) {
    Serial.print("JSON parse error: ");
    Serial.println(error.c_str());
    return;
  }

  const char* state = doc["state"];
  const char* deviceId = doc["device_id"];

  Serial.print("Device: ");
  Serial.print(deviceId ? deviceId : "unknown");
  Serial.print(" | State: ");
  Serial.println(state ? state : "unknown");

  if (state) {
    if (strcmp(state, "ON") == 0) {
      setRelay(true);
    } else if (strcmp(state, "OFF") == 0) {
      setRelay(false);
    }
  }
}

void setRelay(bool on) {
  relayState = on;
  digitalWrite(RELAY_PIN, on ? HIGH : LOW);

  Serial.print("Relay set to: ");
  Serial.println(on ? "ON" : "OFF");

  // Publish confirmation
  StaticJsonDocument<200> doc;
  doc["device_id"] = MQTT_CLIENT_ID;
  doc["relay_state"] = on ? "ON" : "OFF";
  doc["timestamp"] = millis();

  char buffer[200];
  serializeJson(doc, buffer);
  mqttClient.publish("carbonwise/status/relay-1", buffer);
}

void sendHeartbeat() {
  if (!mqttClient.connected()) return;

  StaticJsonDocument<200> doc;
  doc["device_id"] = MQTT_CLIENT_ID;
  doc["status"] = "alive";
  doc["relay_state"] = relayState ? "ON" : "OFF";
  doc["uptime_ms"] = millis();
  doc["wifi_rssi"] = WiFi.RSSI();

  char buffer[200];
  serializeJson(doc, buffer);
  mqttClient.publish("carbonwise/heartbeat", buffer);
}
