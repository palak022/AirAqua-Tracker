const express = require("express");
const http = require("http");
const cors = require("cors");
const { SerialPort } = require("serialport");
const { ReadlineParser } = require("@serialport/parser-readline");
const { Server } = require("socket.io");
const axios = require("axios");

const app = express();
const server = http.createServer(app);

// Configure CORS for Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // React app URL
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
    credentials: true,
  },
});

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000", // React app URL
    credentials: true,
  })
);
app.use(express.json());
app.use(express.static("public"));

// Serial Port Configuration
const parser = new ReadlineParser({
  delimiter: "\r\n",
});

// Update COM port as needed for your system
// Windows: COM5, COM6, etc.
// Linux/Mac: /dev/ttyUSB0, /dev/ttyACM0, etc.
const port = new SerialPort({
  path: "COM5", // Change this to your Arduino port
  baudRate: 9600,
  dataBits: 8,
  parity: "none",
  stopBits: 1,
});

port.pipe(parser);

// Store latest sensor data
let latestSensorData = {
  lpg: 0,
  co: 0,
  smoke: 0,
  humidity: 0,
  temperature: 0,
  tds: 0,
  timestamp: new Date(),
};

// Weather API configuration
const WEATHER_API_KEY = process.env.WEATHER_API_KEY || "your_api_key_here";
const WEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "AquaAir Tracker API Server",
    status: "running",
    timestamp: new Date().toISOString(),
  });
});

// Get latest sensor data
app.get("/api/sensors", (req, res) => {
  res.json(latestSensorData);
});

// Weather API endpoint
app.get("/api/weather", async (req, res) => {
  try {
    const { location = "London" } = req.query;

    // Get current weather
    const currentWeatherResponse = await axios.get(
      `${WEATHER_BASE_URL}/weather?q=${location}&appid=${WEATHER_API_KEY}&units=metric`
    );

    // Get forecast for additional data
    const forecastResponse = await axios.get(
      `${WEATHER_BASE_URL}/forecast?q=${location}&appid=${WEATHER_API_KEY}&units=metric`
    );

    const current = currentWeatherResponse.data;
    const forecast = forecastResponse.data;

    // Format sunrise/sunset times
    const formatTime = (timestamp) => {
      return new Date(timestamp * 1000).toLocaleTimeString();
    };

    const weatherData = {
      location: current.name,
      temperature: Math.round(current.main.temp),
      minTemp: Math.round(current.main.temp_min),
      maxTemp: Math.round(current.main.temp_max),
      humidity: current.main.humidity,
      pressure: current.main.pressure,
      windSpeed: Math.round(current.wind.speed * 3.6), // Convert m/s to km/h
      visibility: Math.round(current.visibility / 1000), // Convert m to km
      description: current.weather[0].description,
      sunrise: formatTime(current.sys.sunrise),
      sunset: formatTime(current.sys.sunset),
      uv: 0, // UV data requires different API call
      solar: 0, // Solar radiation data
      moonPhase: 0, // Moon phase data
      icon: current.weather[0].icon,
    };

    res.json(weatherData);
  } catch (error) {
    console.error("Weather API error:", error.message);
    res.status(500).json({
      error: "Failed to fetch weather data",
      message: error.message,
    });
  }
});

// Get historical sensor data (mock endpoint)
app.get("/api/sensors/history", (req, res) => {
  const { hours = 24 } = req.query;

  // Generate mock historical data
  const history = [];
  const now = new Date();

  for (let i = 0; i < hours; i++) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    history.push({
      timestamp,
      lpg: Math.floor(Math.random() * 100),
      co: Math.floor(Math.random() * 50),
      smoke: Math.floor(Math.random() * 30),
      humidity: Math.floor(Math.random() * 40) + 40,
      temperature: Math.floor(Math.random() * 10) + 20,
      tds: Math.floor(Math.random() * 200) + 100,
    });
  }

  res.json(history.reverse());
});

// Socket.IO connection handling
io.on("connection", (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // Send latest data to newly connected client
  socket.emit("data", formatSensorData(latestSensorData));

  socket.on("disconnect", () => {
    console.log(`Client disconnected: ${socket.id}`);
  });

  // Handle client requests for specific data
  socket.on("requestData", () => {
    socket.emit("data", formatSensorData(latestSensorData));
  });
});

// Serial port data parsing
parser.on("data", (data) => {
  console.log("Received data from Arduino:", data);

  try {
    // Parse different types of sensor data
    const lpgMatch = data.match(/LPG:(.*?)ppm/);
    const coMatch = data.match(/CO:(.*?)ppm/);
    const smokeMatch = data.match(/SMOKE:(.*?)ppm/);
    const humidityMatch = data.match(/Humidity:(.*?)%/);
    const temperatureMatch = data.match(/Temperature:(.*?)C/);
    const tdsMatch = data.match(/TDS Value:(.*?)ppm/);

    // Update latest sensor data
    if (lpgMatch) latestSensorData.lpg = parseFloat(lpgMatch[1].trim());
    if (coMatch) latestSensorData.co = parseFloat(coMatch[1].trim());
    if (smokeMatch) latestSensorData.smoke = parseFloat(smokeMatch[1].trim());
    if (humidityMatch)
      latestSensorData.humidity = parseFloat(humidityMatch[1].trim());
    if (temperatureMatch)
      latestSensorData.temperature = parseFloat(temperatureMatch[1].trim());
    if (tdsMatch) latestSensorData.tds = parseFloat(tdsMatch[1].trim());

    latestSensorData.timestamp = new Date();

    // Broadcast data to all connected clients
    io.emit("data", formatSensorData(latestSensorData));
  } catch (error) {
    console.error("Error parsing sensor data:", error);
  }
});

// Format sensor data for transmission
function formatSensorData(data) {
  return `LPG:${data.lpg}ppm CO:${data.co}ppm SMOKE:${data.smoke}ppm Humidity:${data.humidity}% Temperature:${data.temperature}C TDS Value:${data.tds}ppm`;
}

// Serial port error handling
port.on("error", (err) => {
  console.error("Serial port error:", err.message);
});

port.on("open", () => {
  console.log("Serial port opened successfully");
});

port.on("close", () => {
  console.log("Serial port closed");
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    serialPort: {
      isOpen: port.isOpen,
      path: port.path,
    },
    connectedClients: io.engine.clientsCount,
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Express error:", err.stack);
  res.status(500).json({
    error: "Internal server error",
    message: err.message,
  });
});

// Handle 404 routes
app.use("*", (req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Socket.IO server ready for connections`);
  console.log(`Attempting to connect to serial port: ${port.path}`);
});
