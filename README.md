# AquaAir Tracker - React Dashboard

A modern React-based environmental monitoring dashboard that displays real-time air quality, water quality, and weather data from Arduino sensors.

## 🚀 Features

- **Real-time Data Monitoring**: Live sensor data from Arduino via Socket.IO
- **Modern UI**: Built with React, Tailwind CSS, and Framer Motion
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Dark Mode**: Toggle between light and dark themes
- **Weather Integration**: Connect with weather APIs for location-based data
- **Air Quality Monitoring**: Track LPG, CO, smoke, temperature, and humidity
- **Water Quality Analysis**: TDS (Total Dissolved Solids) monitoring with safety indicators
- **Offline Support**: Displays simulated data when sensors are disconnected

## 🔧 Hardware Requirements

### Arduino Components

- **Arduino Uno R3**
- **DHT11 Temperature & Humidity Sensor**
- **MQ-2 Gas Sensor** (for LPG, CO, Smoke detection)
- **TDS Sensor** (for water quality)
- **16x2 LCD Display with I2C Module**
- **Breadboard and Jumper Wires**
- **Resistors (10kΩ for pull-up)**

### Wiring Diagram

```
DHT11:
- VCC → 5V
- GND → GND
- DATA → Digital Pin 2

MQ-2:
- VCC → 5V
- GND → GND
- AO → Analog Pin A0

TDS Sensor:
- VCC → 5V
- GND → GND
- A → Analog Pin A1

LCD (I2C):
- VCC → 5V
- GND → GND
- SDA → A4
- SCL → A5
```
