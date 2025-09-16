# 🌊💨 AquaAir Tracker

<div align="center">
  <img src="./assets/project.jpeg" alt="Project Banner" width="800" height="400" style="border-radius: 10px; object-fit: cover;">
</div>

> **Real-time Environmental Monitoring System** - Monitor air quality, water conditions, and weather data with cutting-edge IoT technology.

## 📋 Table of Contents

- [🎯 Overview](#-overview)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📦 Hardware Requirements](#-hardware-requirements)
- [🚀 Installation](#-installation)
- [⚙️ Arduino Setup](#️-arduino-setup)
- [🔧 Backend Configuration](#-backend-configuration)
- [🎨 Frontend Setup](#-frontend-setup)
- [📡 API Reference](#-api-reference)
- [🖼️ Hardware Images](#️-hardware-images)
- [👥 Team](#-team)
- [📄 License](#-license)

## 🎯 Overview

AquaAir Tracker is an advanced environmental monitoring system that combines IoT sensors with modern web technologies to provide real-time data on:

- **Air Quality**: LPG, CO, Smoke detection with MQ-2 sensor
- **Water Quality**: Total Dissolved Solids (TDS) measurement
- **Weather Conditions**: Temperature and humidity monitoring
- **Live Visualization**: Real-time dashboard with 3D animations

## ✨ Features

🌟 **Real-time Monitoring**

- Live sensor data streaming via WebSocket
- Instant alerts for unsafe conditions
- Historical data tracking

🎨 **Modern UI/UX**

- Dark/Light mode toggle
- Responsive design for all devices
- Interactive 3D weather simulations
- Smooth animations with Framer Motion

📊 **Data Visualization**

- Real-time charts and graphs
- Status indicators with color coding
- TDS water quality assessment
- Air quality index calculations

🌐 **Weather Integration**

- Live weather data from OpenWeatherMap API
- Sunrise/sunset times
- Wind speed and atmospheric pressure
- UV index and visibility

## 🛠️ Tech Stack

### **Frontend**

```javascript
React 18+ | TypeScript | Tailwind CSS | Framer Motion | Three.js
```

### **Backend**

```javascript
Node.js | Express.js | Socket.IO | Serial Communication
```

### **Hardware**

```cpp
Arduino Uno | DHT11 | MQ-2 | TDS Sensor | I2C LCD | Gravity Sensors
```

### **APIs & Services**

```http
OpenWeatherMap API | Tomorrow.io | Real-time WebSocket Communication
```

## 📦 Hardware Requirements

| Component           | Description                    | Quantity | Purpose                   |
| ------------------- | ------------------------------ | -------- | ------------------------- |
| **Arduino Uno R3**  | Main microcontroller board     | 1        | Central processing unit   |
| **DHT11 Sensor**    | Temperature & humidity sensor  | 1        | Weather monitoring        |
| **MQ-2 Gas Sensor** | Gas detection (LPG, CO, Smoke) | 1        | Air quality monitoring    |
| **TDS Sensor**      | Total Dissolved Solids meter   | 1        | Water quality assessment  |
| **16x2 I2C LCD**    | Display module                 | 1        | Local data display        |
| **I2C Module**      | LCD interface converter        | 1        | Simplified LCD connection |
| **Breadboard**      | Prototyping board              | 1        | Component connections     |
| **Jumper Wires**    | Male-to-male, male-to-female   | 20+      | Circuit connections       |
| **USB Cable**       | Arduino programming cable      | 1        | Data transfer & power     |

### **Pin Configuration**

```cpp
// DHT11 Sensor
#define DHT_PIN 2

// MQ-2 Gas Sensor
#define MQ2_ANALOG_PIN A0

// TDS Sensor
#define TDS_SENSOR_PIN A1

// I2C LCD (SDA: A4, SCL: A5)
// VCC: 5V, GND: GND
```

## 🚀 Installation

### **Prerequisites**

- Node.js (v16 or higher)
- npm or yarn package manager
- Arduino IDE
- Git

### **1. Clone the Repository**

```bash
git clone https://github.com/Shishir2405/HackSangam-THE-INNOVATORS.git
cd HackSangam-THE-INNOVATORS
```

### **2. Install Dependencies**

**Backend Setup:**

```bash
cd backend
npm install
```

**Frontend Setup:**

```bash
cd frontend
npm install
```

**Required npm packages:**

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "socket.io": "^4.7.2",
    "serialport": "^12.0.0",
    "cors": "^2.8.5",
    "axios": "^1.5.0"
  }
}
```

## 🔧 Backend Configuration

### **1. Environment Variables**

Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Weather API Configuration
WEATHER_API_KEY=your_openweathermap_api_key_here

# Serial Port Configuration (Update based on your system)
SERIAL_PORT=COM5          # Windows: COM3, COM4, etc.
# SERIAL_PORT=/dev/ttyUSB0  # Linux
# SERIAL_PORT=/dev/tty.usbmodem14101  # macOS

# Database Configuration (Optional)
DB_CONNECTION_STRING=your_database_url_here
```

### **2. Start the Backend Server**

```bash
cd backend
npm run dev
# or
nodemon app.js
```

**Server endpoints:**

- `http://localhost:5000` - API root
- `http://localhost:5000/api/sensors` - Live sensor data
- `http://localhost:5000/api/weather` - Weather information
- `http://localhost:5000/api/health` - System health check

## 🎨 Frontend Setup

### **1. Install Frontend Dependencies**

```bash
cd frontend
npm install

# Additional packages for enhanced features
npm install framer-motion three @types/three
```

### **2. Start the Development Server**

```bash
npm start
# or
npm run dev
```

The application will be available at `http://localhost:3000`

### **3. Build for Production**

```bash
npm run build
```

## 📡 API Reference

### **Sensor Data Endpoints**

#### Get Current Sensor Readings

```http
GET /api/sensors
```

**Response:**

```json
{
  "lpg": 45,
  "co": 23,
  "smoke": 12,
  "humidity": 68,
  "temperature": 24,
  "tds": 85,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

#### Get Historical Data

```http
GET /api/sensors/history?hours=24
```

### **Weather API Endpoints**

#### Get Weather Data

```http
GET /api/weather?location=Mumbai
```

**Response:**

```json
{
  "location": "Mumbai",
  "temperature": 32,
  "humidity": 65,
  "windSpeed": 15,
  "pressure": 1013,
  "sunrise": "06:30:00",
  "sunset": "18:45:00",
  "description": "Clear sky"
}
```

### **WebSocket Events**

```javascript
// Client-side Socket.IO connection
const socket = io("http://localhost:5000");

// Listen for real-time sensor data
socket.on("data", (sensorData) => {
  console.log("Live sensor data:", sensorData);
});

// Request latest data
socket.emit("requestData");
```

## 🖼️ Hardware Images

### **Complete Setup**

<div align="center">
  <img src="./assets/hardware-setup.jpeg" alt="Hardware Setup" width="700" height="400" style="border-radius: 8px; object-fit: cover; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
  <p><em>Complete AquaAir Tracker hardware assembly</em></p>
</div>

### **Arduino Board with Sensors**

<div align="center">
  <img src="./assets/arduino.png" alt="Arduino Board" width="600" height="400" style="border-radius: 8px; object-fit: cover; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
  <p><em>Arduino Uno with connected sensors and LCD display</em></p>
</div>

### **Individual Sensor Components**

<div align="center">
  <table style="border: none; margin: 0 auto;">
    <tr>
      <td align="center" style="padding: 20px; border: none;">
        <img src="./assets/dht.png" alt="DHT11 Sensor" width="250" height="200" style="border-radius: 8px; object-fit: cover; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
        <p><strong>DHT11 Sensor</strong><br><em>Temperature & Humidity</em></p>
      </td>
      <td align="center" style="padding: 20px; border: none;">
        <img src="./assets/mq.png" alt="MQ-2 Gas Sensor" width="250" height="200" style="border-radius: 8px; object-fit: cover; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
        <p><strong>MQ-2 Gas Sensor</strong><br><em>Air Quality Detection</em></p>
      </td>
      <td align="center" style="padding: 20px; border: none;">
        <img src="./assets/tds.jpeg" alt="TDS Sensor" width="250" height="200" style="border-radius: 8px; object-fit: cover; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
        <p><strong>TDS Sensor</strong><br><em>Water Quality Monitor</em></p>
      </td>
    </tr>
  </table>
</div>

## 🚀 Deployment

### **Local Development**

```bash
# Start backend server
cd backend && npm run dev

# Start frontend (in new terminal)
cd frontend && npm start
```

### **Production Deployment**

**Using PM2 for Node.js:**

```bash
npm install -g pm2
pm2 start app.js --name "aquaair-backend"
pm2 startup
pm2 save
```

**Docker Deployment:**

```dockerfile
# Dockerfile example
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "app.js"]
```

## 👥 Team - THE INNOVATORS

| Member                  | Role                                  | Expertise                              | Links                                                                                                                                              |
| ----------------------- | ------------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ravi Gautam**         | Hardware Engineer & IoT Specialist    | Arduino, Sensors, Circuit Design       | [GitHub](#) • [LinkedIn](#)                                                                                                                        |
| **Shishir Shrivastava** | Full Stack Developer & UI/UX Designer | React, Node.js, Design Systems         | [GitHub](https://github.com/Shishir2405) • [LinkedIn](https://www.linkedin.com/in/shishirshrivastava2405/) • [Twitter](https://x.com/Shishir_2405) |
| **Tanisha Dhakad**      | Data Analyst & Research Coordinator   | Data Science, Environmental Analysis   | [GitHub](#) • [LinkedIn](#)                                                                                                                        |
| **Palak Pardeshi**      | Quality Assurance & Testing Lead      | Software Testing, Quality Control      | [GitHub](#) • [LinkedIn](#)                                                                                                                        |
| **Yashika Patidar**     | Environmental Scientist & Researcher  | Environmental Science, Sustainability  | [GitHub](#) • [LinkedIn](#)                                                                                                                        |
| **Anuneet Chouhan**     | Project Manager & Strategy Lead       | Project Management, Strategic Planning | [GitHub](#) • [LinkedIn](#)                                                                                                                        |

## 🏆 Hackathon Achievement

<div align="center">
  <img src="./assets/team.jpeg" alt="HackSangam Achievement" width="500" height="600" style="border-radius: 10px; object-fit: cover; box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);">
  <p><em>This project was developed for <strong>HackSangam</strong> - demonstrating innovation in environmental monitoring and IoT integration.</em></p>
</div>

## 🔧 Troubleshooting

### **Common Issues & Solutions**

**Serial Port Connection Issues:**

```bash
# Windows: Check Device Manager for correct COM port
# Linux: Grant permissions
sudo chmod 666 /dev/ttyUSB0

# macOS: List available ports
ls /dev/tty.*
```

**Sensor Reading Errors:**

- Verify all connections are secure
- Check power supply (5V for sensors)
- Ensure proper library installation
- Calibrate sensors before use

**WebSocket Connection Problems:**

- Check if backend server is running
- Verify CORS settings
- Ensure correct port numbers

## 📚 Additional Resources

- [Arduino Official Documentation](https://docs.arduino.cc/)
- [Socket.IO Documentation](https://socket.io/docs/)
- [React Documentation](https://reactjs.org/docs/)
- [Environmental Monitoring Guidelines](https://www.epa.gov/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

We welcome contributions! Please read our [Contributing Guidelines](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 🙏 Acknowledgments

- OpenWeatherMap for weather API services
- Arduino community for sensor libraries
- React and Node.js communities for excellent documentation
- All team members for their dedication and hard work

---

<div align="center">
  <p><strong>Made with ❤️ by THE INNOVATORS Team</strong></p>
  <p>For support or questions, please open an issue or contact us through our social media links above.</p>
</div>

<!-- Image Styling Guidelines for README.md -->
<!--
STYLING GUIDELINES FOR CONSISTENT IMAGES:

1. Main Banner Images:
   - Width: 800px, Height: 400px
   - Use: <img src="path" alt="description" width="800" height="400" style="border-radius: 10px; object-fit: cover;">

2. Hardware Setup Images:
   - Width: 700px, Height: 400px
   - Add box-shadow for depth
   - Use object-fit: cover to maintain aspect ratio

3. Individual Component Images:
   - Width: 250px, Height: 200px
   - Consistent sizing across all components
   - Add border-radius for modern look

4. Team Member Profile Images:
   - Width: 120px, Height: 120px
   - Circular (border-radius: 50%)
   - Colored borders matching theme

5. Achievement/Badge Images:
   - Width: 500px, Height: 200px
   - Add shadow effects for prominence

Key CSS Properties Used:
- object-fit: cover (maintains aspect ratio while filling dimensions)
- border-radius: for rounded corners
- box-shadow: for depth and visual appeal
- width & height: explicit dimensions prevent layout shifts

Note: GitHub README supports HTML img tags with inline styles, ensuring consistent rendering across different platforms.
-->
