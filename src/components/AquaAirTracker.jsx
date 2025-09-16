import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Moon,
  Eye,
  Gauge,
  MapPin,
  Sunrise,
  Sunset,
  Github,
  Instagram,
  Linkedin,
  Twitter,
  RefreshCw,
  CloudRain,
  Zap,
  Activity,
  TrendingUp,
  Shield,
  Waves,
} from "lucide-react";
import * as THREE from "three";

const AquaAirTracker = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const [sensorData, setSensorData] = useState({
    lpg: 45,
    co: 23,
    smoke: 12,
    humidity: 68,
    temperature: 24,
    tds: 85,
    tdsCondition: "Safe",
    airQualityIndex: 85,
    pressure: 1013,
    ozone: 45,
  });

  const [weatherData, setWeatherData] = useState({
    temperature: 32,
    minTemp: 28,
    maxTemp: 35,
    solar: 850,
    sunrise: "06:30:00",
    sunset: "18:45:00",
    location: "Mumbai, India",
    description: "Clear skies with moderate humidity levels",
    windSpeed: 15,
    moonPhase: 0.7,
    pressure: 1013,
    humidity: 62,
    uv: 7,
    visibility: 10,
    cloudCover: 25,
  });

  const [locationInput, setLocationInput] = useState("");

  // Three.js Weather Simulation
  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 400 / 300, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(400, 300);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(50, 50, 50);
    scene.add(directionalLight);

    // Weather particles
    const particleCount = 200;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = Math.random() * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      velocities.push({
        x: (Math.random() - 0.5) * 0.02,
        y: -Math.random() * 0.05,
        z: (Math.random() - 0.5) * 0.02,
      });
    }

    particles.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: isDarkMode ? 0x64b5f6 : 0x2196f3,
      size: 0.05,
      transparent: true,
      opacity: 0.8,
    });

    const particleSystem = new THREE.Points(particles, particleMaterial);
    scene.add(particleSystem);

    // Animated clouds
    const cloudGeometry = new THREE.SphereGeometry(0.5, 8, 6);
    const cloudMaterial = new THREE.MeshLambertMaterial({
      color: isDarkMode ? 0x666666 : 0xcccccc,
      transparent: true,
      opacity: 0.7,
    });

    const clouds = [];
    for (let i = 0; i < 5; i++) {
      const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial);
      cloud.position.set(
        (Math.random() - 0.5) * 8,
        Math.random() * 3 + 2,
        (Math.random() - 0.5) * 8
      );
      cloud.scale.set(
        Math.random() * 0.5 + 0.5,
        Math.random() * 0.3 + 0.3,
        Math.random() * 0.5 + 0.5
      );
      clouds.push(cloud);
      scene.add(cloud);
    }

    camera.position.z = 5;
    sceneRef.current = {
      scene,
      camera,
      renderer,
      particles,
      velocities,
      clouds,
      particleSystem,
    };

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Animate particles
      const positions = particleSystem.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += velocities[i].x;
        positions[i * 3 + 1] += velocities[i].y;
        positions[i * 3 + 2] += velocities[i].z;

        // Reset particle position when it goes out of bounds
        if (positions[i * 3 + 1] < -5) {
          positions[i * 3 + 1] = 5;
        }
      }
      particleSystem.geometry.attributes.position.needsUpdate = true;

      // Animate clouds
      clouds.forEach((cloud, index) => {
        cloud.rotation.y += 0.002;
        cloud.position.x += Math.sin(Date.now() * 0.001 + index) * 0.001;
      });

      // Rotate entire particle system
      particleSystem.rotation.y += 0.002;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isDarkMode]);

  // Color palette
  const colors = {
    light: {
      primary: "#2563eb",
      secondary: "#06b6d4",
      accent: "#10b981",
      warning: "#f59e0b",
      danger: "#ef4444",
      surface: "#ffffff",
      surfaceAlt: "#f8fafc",
      text: "#1e293b",
      textMuted: "#64748b",
      border: "#e2e8f0",
    },
    dark: {
      primary: "#3b82f6",
      secondary: "#22d3ee",
      accent: "#34d399",
      warning: "#fbbf24",
      danger: "#f87171",
      surface: "#1e293b",
      surfaceAlt: "#334155",
      text: "#f1f5f9",
      textMuted: "#94a3b8",
      border: "#475569",
    },
  };

  const theme = isDarkMode ? colors.dark : colors.light;

  const fetchWeatherData = async () => {
    if (!locationInput) return;
    // Simulate API call with realistic data
    const mockData = {
      temperature: Math.floor(Math.random() * 20) + 20,
      minTemp: Math.floor(Math.random() * 15) + 15,
      maxTemp: Math.floor(Math.random() * 25) + 30,
      humidity: Math.floor(Math.random() * 40) + 40,
      windSpeed: Math.floor(Math.random() * 20) + 5,
      location: locationInput,
    };
    setWeatherData((prev) => ({ ...prev, ...mockData }));
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        isDarkMode
          ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
          : "bg-gradient-to-br from-blue-50 via-white to-cyan-50"
      }`}
      style={{
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        color: theme.text,
      }}
    >
      {/* Enhanced Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-lg ${
          isDarkMode
            ? "bg-slate-800/80 border-slate-700/50"
            : "bg-white/80 border-white/20"
        } border-b shadow-lg`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mr-3">
                <Waves className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                AquaAir Tracker
              </h1>
            </motion.div>

            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.reload()}
                className={`p-2 rounded-xl transition-colors ${
                  isDarkMode
                    ? "hover:bg-slate-700/70 text-slate-300"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                <RefreshCw className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-xl transition-colors ${
                  isDarkMode
                    ? "hover:bg-slate-700/70 text-yellow-400"
                    : "hover:bg-gray-100 text-gray-600"
                }`}
              >
                <AnimatePresence mode="wait">
                  {isDarkMode ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              <div className="hidden md:flex space-x-2">
                {[
                  { id: "home", label: "Home", icon: Shield },
                  { id: "air", label: "Air", icon: Wind },
                  { id: "water", label: "Water", icon: Droplets },
                  { id: "weather", label: "Weather", icon: Sun },
                  { id: "about", label: "About", icon: Activity },
                ].map((section) => (
                  <motion.button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                      activeSection === section.id
                        ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg"
                        : isDarkMode
                        ? "hover:bg-slate-700/70 text-slate-300"
                        : "hover:bg-gray-100 text-gray-600"
                    }`}
                  >
                    <section.icon className="w-4 h-4" />
                    {section.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Home Section */}
      <section
        id="home"
        className="pt-20 min-h-screen flex items-center relative overflow-hidden"
      >
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={floatingAnimation}
            className={`absolute top-20 left-10 w-32 h-32 rounded-full ${
              isDarkMode ? "bg-blue-500/10" : "bg-blue-200/30"
            } blur-xl`}
          />
          <motion.div
            animate={{
              ...floatingAnimation,
              transition: { ...floatingAnimation.transition, delay: 1 },
            }}
            className={`absolute bottom-20 right-10 w-40 h-40 rounded-full ${
              isDarkMode ? "bg-cyan-500/10" : "bg-cyan-200/30"
            } blur-xl`}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <motion.h1
                className="text-6xl lg:text-7xl font-bold leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 bg-clip-text text-transparent">
                  EXPLORE
                </span>{" "}
                <br />
                <span style={{ color: theme.text }}>YOUR</span>
                <br />
                <span className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  ENVIRONMENT
                </span>
              </motion.h1>

              <motion.p
                className={`text-xl leading-relaxed ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Discover real-time environmental insights with our advanced
                sensor network. Monitor air quality, water conditions, and
                weather patterns with precision and style.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex gap-4"
              >
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)",
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection("air")}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  Start Monitoring
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection("about")}
                  className={`px-8 py-4 border-2 font-semibold rounded-2xl transition-all ${
                    isDarkMode
                      ? "border-slate-600 text-slate-300 hover:bg-slate-700/50"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Learn More
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                {
                  icon: Thermometer,
                  title: "Temperature",
                  subtitle: "DHT22 Sensor",
                  color: "from-red-400 to-orange-500",
                  delay: 0,
                },
                {
                  icon: Wind,
                  title: "Air Quality",
                  subtitle: "MQ-135 Sensor",
                  color: "from-blue-400 to-cyan-500",
                  delay: 0.1,
                },
                {
                  icon: Droplets,
                  title: "Water Quality",
                  subtitle: "TDS Sensor",
                  color: "from-cyan-400 to-blue-500",
                  delay: 0.2,
                },
                {
                  icon: Gauge,
                  title: "Gas Detection",
                  subtitle: "MQ-7 Sensor",
                  color: "from-green-400 to-emerald-500",
                  delay: 0.3,
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 + item.delay }}
                  whileHover={{
                    scale: 1.05,
                    y: -10,
                    transition: { type: "spring", stiffness: 400 },
                  }}
                  className={`relative p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all ${
                    isDarkMode
                      ? "bg-slate-800/50 backdrop-blur-sm"
                      : "bg-white/70 backdrop-blur-sm"
                  } ${index % 2 === 1 ? "mt-8" : ""}`}
                >
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3
                    className={`font-bold text-lg mb-2 ${
                      isDarkMode ? "text-slate-100" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Air Quality Section */}
      <section id="air" className="py-20 min-h-screen relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-200/30 mb-6"
            >
              <Wind className="w-5 h-5 text-blue-500" />
              <span
                className={`font-semibold ${
                  isDarkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Air Quality Monitoring
              </span>
            </motion.div>

            <h2 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                BreatheSmart
              </span>
            </h2>
            <p
              className={`text-xl max-w-2xl mx-auto ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Your Personal Air Guardian - Real-time monitoring of air quality
              parameters
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                title: "LPG",
                subtitle: "Liquefied Petroleum Gas",
                value: sensorData.lpg,
                unit: "ppm",
                icon: Gauge,
                color: "from-orange-400 to-red-500",
                status: sensorData.lpg < 50 ? "Safe" : "Caution",
              },
              {
                title: "Humidity",
                subtitle: "Relative Humidity",
                value: sensorData.humidity,
                unit: "%",
                icon: Droplets,
                color: "from-blue-400 to-cyan-500",
                status:
                  sensorData.humidity > 40 && sensorData.humidity < 70
                    ? "Optimal"
                    : "Monitor",
              },
              {
                title: "Smoke",
                subtitle: "Particulate Matter",
                value: sensorData.smoke,
                unit: "μg/m³",
                icon: Wind,
                color: "from-gray-400 to-slate-500",
                status: sensorData.smoke < 20 ? "Good" : "Poor",
              },
              {
                title: "Temperature",
                subtitle: "Ambient Temperature",
                value: sensorData.temperature,
                unit: "°C",
                icon: Thermometer,
                color: "from-red-400 to-pink-500",
                status: "Normal",
              },
              {
                title: "Carbon Monoxide",
                subtitle: "CO Concentration",
                value: sensorData.co,
                unit: "ppm",
                icon: Activity,
                color: "from-yellow-400 to-orange-500",
                status: sensorData.co < 30 ? "Safe" : "Alert",
              },
              {
                title: "Air Quality Index",
                subtitle: "Overall AQI",
                value: sensorData.airQualityIndex,
                unit: "AQI",
                icon: TrendingUp,
                color: "from-green-400 to-emerald-500",
                status: sensorData.airQualityIndex > 80 ? "Good" : "Moderate",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  transition: { type: "spring", stiffness: 400 },
                }}
                className={`relative p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden ${
                  isDarkMode
                    ? "bg-slate-800/50 backdrop-blur-sm"
                    : "bg-white/70 backdrop-blur-sm"
                }`}
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 opacity-5 bg-gradient-to-br ${item.color}`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`p-4 rounded-xl bg-gradient-to-r ${item.color} shadow-lg`}
                    >
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.status === "Safe" ||
                        item.status === "Good" ||
                        item.status === "Optimal"
                          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                          : item.status === "Normal" ||
                            item.status === "Moderate"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                          : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                      }`}
                    >
                      {item.status}
                    </div>
                  </div>

                  <div
                    className="text-4xl font-bold mb-2"
                    style={{ color: theme.text }}
                  >
                    {item.value}
                    <span className="text-xl ml-1 opacity-70">{item.unit}</span>
                  </div>

                  <h3
                    className={`text-lg font-bold mb-1 ${
                      isDarkMode ? "text-slate-100" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-sm ${
                      isDarkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Water Quality Section */}
      <section id="water" className="py-20 min-h-screen relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-200/30 mb-6"
            >
              <Droplets className="w-5 h-5 text-cyan-500" />
              <span
                className={`font-semibold ${
                  isDarkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Water Quality Analysis
              </span>
            </motion.div>

            <h2 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                WaveWatch
              </span>
            </h2>
            <p
              className={`text-xl max-w-2xl mx-auto ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Your Gateway to Liquid Data - Comprehensive water quality
              monitoring
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div
              className={`p-12 rounded-3xl shadow-2xl backdrop-blur-sm relative overflow-hidden ${
                isDarkMode ? "bg-slate-800/50" : "bg-white/70"
              }`}
            >
              {/* Background elements */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-400 to-blue-600" />
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, delay: 0.2 }}
                    className="text-7xl font-bold text-cyan-500 mb-4"
                  >
                    {sensorData.tds}
                    <span className="text-2xl ml-2 opacity-70">ppm</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className={`inline-block px-6 py-3 rounded-2xl text-lg font-bold mb-6 ${
                      sensorData.tdsCondition === "Safe"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                        : sensorData.tdsCondition === "Normal"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                        : sensorData.tdsCondition === "Caution"
                        ? "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
                        : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                    }`}
                  >
                    Status: {sensorData.tdsCondition}
                  </motion.div>

                  <h3
                    className={`text-3xl font-bold mb-4 ${
                      isDarkMode ? "text-slate-100" : "text-slate-800"
                    }`}
                  >
                    Total Dissolved Solids
                  </h3>

                  <p
                    className={`text-lg leading-relaxed ${
                      isDarkMode ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    TDS measures the concentration of dissolved substances in
                    water, including minerals, salts, and organic compounds. Our
                    advanced sensors provide real-time monitoring to ensure
                    water quality meets safety standards.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      label: "Excellent",
                      range: "0-50 ppm",
                      color: "bg-green-500",
                      width: sensorData.tds <= 50 ? "100%" : "0%",
                    },
                    {
                      label: "Good",
                      range: "50-100 ppm",
                      color: "bg-blue-500",
                      width:
                        sensorData.tds > 50 && sensorData.tds <= 100
                          ? "100%"
                          : "0%",
                    },
                    {
                      label: "Fair",
                      range: "100-300 ppm",
                      color: "bg-yellow-500",
                      width:
                        sensorData.tds > 100 && sensorData.tds <= 300
                          ? "100%"
                          : "0%",
                    },
                    {
                      label: "Poor",
                      range: "300-500 ppm",
                      color: "bg-orange-500",
                      width:
                        sensorData.tds > 300 && sensorData.tds <= 500
                          ? "100%"
                          : "0%",
                    },
                    {
                      label: "Unacceptable",
                      range: "500+ ppm",
                      color: "bg-red-500",
                      width: sensorData.tds > 500 ? "100%" : "0%",
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className={`w-4 h-4 rounded-full ${item.color}`} />
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-2">
                          <span
                            className={`font-semibold ${
                              isDarkMode ? "text-slate-200" : "text-slate-700"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span
                            className={`text-sm ${
                              isDarkMode ? "text-slate-400" : "text-slate-500"
                            }`}
                          >
                            {item.range}
                          </span>
                        </div>
                        <div
                          className={`h-2 rounded-full ${
                            isDarkMode ? "bg-slate-700" : "bg-gray-200"
                          }`}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: item.width }}
                            transition={{
                              delay: 0.8 + index * 0.1,
                              duration: 0.6,
                            }}
                            className={`h-full rounded-full ${item.color}`}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Weather Section with Three.js */}
      <section id="weather" className="py-20 min-h-screen relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-200/30 mb-6"
            >
              <Sun className="w-5 h-5 text-yellow-500" />
              <span
                className={`font-semibold ${
                  isDarkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Weather Analytics
              </span>
            </motion.div>

            <h2 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
                WeatherSphere
              </span>
            </h2>
            <p
              className={`text-xl max-w-2xl mx-auto mb-8 ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Forecasting Beyond Horizons - Advanced weather simulation and
              monitoring
            </p>

            <div className="max-w-md mx-auto mb-12">
              <div className="flex rounded-2xl overflow-hidden shadow-lg">
                <input
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  placeholder="Enter city name..."
                  className={`flex-1 px-6 py-4 focus:outline-none text-lg ${
                    isDarkMode
                      ? "bg-slate-800 text-slate-100 placeholder-slate-400"
                      : "bg-white text-slate-900 placeholder-slate-500"
                  }`}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={fetchWeatherData}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg transition-all"
                >
                  <MapPin className="w-6 h-6" />
                </motion.button>
              </div>
            </div>

            {/* Three.js Weather Simulation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <div
                className={`inline-block p-6 rounded-2xl shadow-xl ${
                  isDarkMode ? "bg-slate-800/50" : "bg-white/70"
                } backdrop-blur-sm`}
              >
                <h3
                  className={`text-xl font-bold mb-4 ${
                    isDarkMode ? "text-slate-100" : "text-slate-800"
                  }`}
                >
                  Live Weather Simulation
                </h3>
                <div
                  ref={mountRef}
                  className="rounded-xl overflow-hidden shadow-inner"
                  style={{ width: 400, height: 300, margin: "0 auto" }}
                />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Temperature",
                value: `${weatherData.temperature}°C`,
                extra: [
                  { label: "Min", value: `${weatherData.minTemp}°C` },
                  { label: "Max", value: `${weatherData.maxTemp}°C` },
                ],
                icon: Thermometer,
                color: "from-red-400 to-orange-500",
              },
              {
                title: "Solar Radiation",
                value: `${weatherData.solar}W/m²`,
                extra: [
                  { label: "Sunrise", value: weatherData.sunrise },
                  { label: "Sunset", value: weatherData.sunset },
                ],
                icon: Sun,
                color: "from-yellow-400 to-orange-500",
              },
              {
                title: weatherData.location,
                value: "Partly Cloudy",
                description: weatherData.description,
                icon: MapPin,
                color: "from-blue-400 to-indigo-500",
              },
              {
                title: "Wind Speed",
                value: `${weatherData.windSpeed} km/h`,
                extra: [
                  { label: "Direction", value: "NE" },
                  {
                    label: "Gusts",
                    value: `${weatherData.windSpeed + 5} km/h`,
                  },
                ],
                icon: Wind,
                color: "from-cyan-400 to-blue-500",
              },
              {
                title: "Humidity",
                value: `${weatherData.humidity}%`,
                extra: [
                  { label: "UV Index", value: weatherData.uv },
                  { label: "Visibility", value: `${weatherData.visibility}km` },
                ],
                icon: Droplets,
                color: "from-blue-400 to-cyan-500",
              },
              {
                title: "Atmospheric Pressure",
                value: `${weatherData.pressure} hPa`,
                extra: [
                  { label: "Cloud Cover", value: `${weatherData.cloudCover}%` },
                  {
                    label: "Moon Phase",
                    value: `${Math.round(weatherData.moonPhase * 100)}%`,
                  },
                ],
                icon: Gauge,
                color: "from-purple-400 to-pink-500",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  transition: { type: "spring", stiffness: 400 },
                }}
                className={`relative p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden ${
                  isDarkMode
                    ? "bg-slate-800/50 backdrop-blur-sm"
                    : "bg-white/70 backdrop-blur-sm"
                }`}
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 opacity-5 bg-gradient-to-br ${item.color}`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`p-4 rounded-xl bg-gradient-to-r ${item.color} shadow-lg`}
                    >
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  <h3
                    className={`text-lg font-bold mb-2 ${
                      isDarkMode ? "text-slate-100" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <div
                    className="text-3xl font-bold mb-4"
                    style={{ color: theme.text }}
                  >
                    {item.value}
                  </div>

                  {item.description && (
                    <p
                      className={`text-sm mb-4 ${
                        isDarkMode ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {item.description}
                    </p>
                  )}

                  {item.extra && (
                    <div className="grid grid-cols-2 gap-4">
                      {item.extra.map((extra, i) => (
                        <div key={i} className="text-center">
                          <p
                            className={`text-xs mb-1 ${
                              isDarkMode ? "text-slate-500" : "text-slate-400"
                            }`}
                          >
                            {extra.label}
                          </p>
                          <p
                            className={`text-sm font-semibold ${
                              isDarkMode ? "text-slate-300" : "text-slate-700"
                            }`}
                          >
                            {extra.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced About Section */}
      <section id="about" className="py-20 min-h-screen relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-200/30 mb-6"
            >
              <Activity className="w-5 h-5 text-purple-500" />
              <span
                className={`font-semibold ${
                  isDarkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Meet Our Team
              </span>
            </motion.div>

            <h2 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                Our Vision
              </span>
            </h2>
            <p
              className={`text-xl max-w-3xl mx-auto ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Crafting Tomorrow's Environment Solutions - A passionate team
              dedicated to environmental monitoring and technological innovation
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                name: "Ravi Gautam",
                role: "Hardware Engineer & IoT Specialist",
                expertise: "Arduino, Sensors, Circuit Design",
                github: "#",
                instagram: "#",
                linkedin: "#",
                twitter: "#",
                gradient: "from-blue-400 to-cyan-500",
              },
              {
                name: "Shishir Shrivastava",
                role: "Full Stack Developer & UI/UX Designer",
                expertise: "React, Node.js, Design Systems",
                github: "https://github.com/Shishir2405",
                instagram:
                  "https://www.instagram.com/_shishir_shrivstav_24?igsh=Zmsza2Y1anNodm40",
                linkedin: "https://www.linkedin.com/in/shishirshrivastava2405/",
                twitter:
                  "https://x.com/Shishir_2405?t=_-st1EIwQG0dx_Nq2JvJXA&s=09",
                gradient: "from-purple-400 to-pink-500",
              },
              {
                name: "Tanisha Dhakad",
                role: "Data Analyst & Research Coordinator",
                expertise: "Data Science, Environmental Analysis",
                github: "#",
                instagram: "#",
                linkedin: "#",
                twitter: "#",
                gradient: "from-green-400 to-emerald-500",
              },
              {
                name: "Palak Pardeshi",
                role: "Quality Assurance & Testing Lead",
                expertise: "Software Testing, Quality Control",
                github: "#",
                instagram: "#",
                linkedin: "#",
                twitter: "#",
                gradient: "from-orange-400 to-red-500",
              },
              {
                name: "Yashika Patidar",
                role: "Environmental Scientist & Researcher",
                expertise: "Environmental Science, Sustainability",
                github: "#",
                instagram: "#",
                linkedin: "#",
                twitter: "#",
                gradient: "from-teal-400 to-blue-500",
              },
              {
                name: "Anuneet Chouhan",
                role: "Project Manager & Strategy Lead",
                expertise: "Project Management, Strategic Planning",
                github: "#",
                instagram: "#",
                linkedin: "#",
                twitter: "#",
                gradient: "from-indigo-400 to-purple-500",
              },
            ].map((member, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  transition: { type: "spring", stiffness: 400 },
                }}
                className={`relative p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden ${
                  isDarkMode
                    ? "bg-slate-800/50 backdrop-blur-sm"
                    : "bg-white/70 backdrop-blur-sm"
                }`}
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 opacity-5 bg-gradient-to-br ${member.gradient}`}
                />

                <div className="relative z-10 text-center">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-24 h-24 rounded-2xl bg-gradient-to-r ${member.gradient} mx-auto mb-6 flex items-center justify-center shadow-xl`}
                  >
                    <span className="text-white font-bold text-2xl">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </motion.div>

                  <h3
                    className={`text-xl font-bold mb-2 ${
                      isDarkMode ? "text-slate-100" : "text-slate-800"
                    }`}
                  >
                    {member.name}
                  </h3>

                  <p
                    className={`text-base font-semibold mb-2 ${
                      isDarkMode ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {member.role}
                  </p>

                  <p
                    className={`text-sm mb-6 ${
                      isDarkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {member.expertise}
                  </p>

                  <div className="flex justify-center space-x-4">
                    {[
                      { icon: Github, url: member.github },
                      { icon: Instagram, url: member.instagram },
                      { icon: Linkedin, url: member.linkedin },
                      { icon: Twitter, url: member.twitter },
                    ].map((social, i) => (
                      <motion.a
                        key={i}
                        href={social.url}
                        whileHover={{ scale: 1.2, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-3 rounded-xl transition-colors ${
                          isDarkMode
                            ? "hover:bg-slate-700/70 text-slate-400 hover:text-slate-200"
                            : "hover:bg-gray-100 text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        <social.icon className="w-5 h-5" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mt-20"
          >
            <div
              className={`inline-block p-12 rounded-3xl shadow-2xl ${
                isDarkMode ? "bg-slate-800/50" : "bg-white/70"
              } backdrop-blur-sm`}
            >
              <h3
                className={`text-3xl font-bold mb-4 ${
                  isDarkMode ? "text-slate-100" : "text-slate-800"
                }`}
              >
                Join Our Mission
              </h3>
              <p
                className={`text-lg mb-8 max-w-2xl ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Help us create a more sustainable future through advanced
                environmental monitoring and data-driven insights. Together, we
                can make a difference.
              </p>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(139, 92, 246, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                Get Involved
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer
        className={`py-12 border-t ${
          isDarkMode
            ? "bg-slate-900/50 border-slate-700"
            : "bg-white/50 border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mr-3">
                <Waves className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                AquaAir Tracker
              </span>
            </div>

            <p
              className={`text-center ${
                isDarkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              © 2024 AquaAir Tracker. Monitoring the environment, protecting the
              future.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AquaAirTracker;
