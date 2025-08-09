import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Box, RefreshCw, Home } from "lucide-react";
import { useLocation } from "wouter";
import { useThingSpeak } from "@/hooks/useThingSpeak";
import { useWeather } from "@/hooks/useWeather";
import { AlertBanner } from "@/components/AlertBanner";
import { SensorDataCard } from "@/components/SensorDataCard";
import { NDVIVisualization } from "@/components/NDVIVisualization";
import { WeatherCard } from "@/components/WeatherCard";
import { PestRiskCard } from "@/components/PestRiskCard";
import { DiseaseDetectionCard } from "@/components/DiseaseDetectionCard";
import { CropRecommendationCard } from "@/components/CropRecommendationCard";
import { PestRisk } from "@/types";

export default function Dashboard() {
  const [, setLocationRoute] = useLocation();
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(null);
  const [showRainAlert, setShowRainAlert] = useState(false);
  const [chartData, setChartData] = useState<any[]>([]);
  const [pestRisk, setPestRisk] = useState<PestRisk | undefined>();

  const { data: sensorData, isLoading: sensorLoading } = useThingSpeak();
  const { data: weatherData, isLoading: weatherLoading } = useWeather(
    location?.lat,
    location?.lon
  );

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
          // Default to San Francisco coordinates
          setLocation({ lat: 37.7749, lon: -122.4194 });
        }
      );
    } else {
      // Default to San Francisco coordinates
      setLocation({ lat: 37.7749, lon: -122.4194 });
    }
  }, []);

  // Update chart data when sensor data changes
  useEffect(() => {
    if (sensorData) {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
      
      setChartData(prev => {
        const newData = [...prev, {
          time: timeString,
          soilVal: sensorData.soilVal,
          vocVal: sensorData.vocVal,
          lightVal: sensorData.lightVal,
          angle: sensorData.angle
        }];
        
        // Keep only last 10 data points
        return newData.slice(-10);
      });
    }
  }, [sensorData]);

  // Calculate pest risk based on sensor and weather data
  useEffect(() => {
    if (sensorData && weatherData) {
      const factors = [];
      let overallRisk = 'LOW';

      // Humidity check
      if (weatherData.humidity > 80) {
        factors.push({ name: 'High Humidity', risk: 'HIGH', value: `${weatherData.humidity}%` });
        overallRisk = 'HIGH';
      } else if (weatherData.humidity > 60) {
        factors.push({ name: 'Moderate Humidity', risk: 'MODERATE', value: `${weatherData.humidity}%` });
        if (overallRisk !== 'HIGH') overallRisk = 'MODERATE';
      } else {
        factors.push({ name: 'Low Humidity', risk: 'LOW', value: `${weatherData.humidity}%` });
      }

      // VOC levels check
      if (sensorData.vocVal > 300) {
        factors.push({ name: 'VOC Levels', risk: 'MODERATE', value: `${sensorData.vocVal} ppm` });
        if (overallRisk === 'LOW') overallRisk = 'MODERATE';
      } else {
        factors.push({ name: 'VOC Levels', risk: 'LOW', value: `${sensorData.vocVal} ppm` });
      }

      // Soil moisture check
      if (sensorData.soilVal > 60) {
        factors.push({ name: 'Soil Moisture', risk: 'MODERATE', value: `${sensorData.soilVal}%` });
        if (overallRisk === 'LOW') overallRisk = 'MODERATE';
      } else {
        factors.push({ name: 'Soil Moisture', risk: 'LOW', value: `${sensorData.soilVal}%` });
      }

      setPestRisk({
        level: overallRisk as 'LOW' | 'MODERATE' | 'HIGH',
        factors: factors as Array<{
          name: string;
          risk: 'LOW' | 'MODERATE' | 'HIGH';
          value: string;
        }>
      });
    }
  }, [sensorData, weatherData]);

  // Check for rain alerts
  useEffect(() => {
    if (weatherData && weatherData.rainChance > 70) {
      setShowRainAlert(true);
      // TODO: Send email alert via EmailJS
    }
  }, [weatherData]);

  const lastUpdate = sensorData ? new Date().toLocaleString() : "Never";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-agri-green rounded-lg flex items-center justify-center">
                <Box className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Green Eye Cube</h1>
                <p className="text-sm text-gray-600">Smart Agriculture Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setLocationRoute('/')}
                className="flex items-center text-sm text-gray-600 hover:text-agri-green transition-colors"
                data-testid="button-home"
              >
                <Home className="w-4 h-4 mr-1" />
                <span>Home</span>
              </button>
              <div className="text-sm text-gray-600 flex items-center">
                <RefreshCw 
                  className={`w-4 h-4 mr-1 text-agri-green ${sensorLoading ? 'animate-spin' : ''}`} 
                />
                <span data-testid="last-update">Last updated: {lastUpdate}</span>
              </div>
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Rain Alert Banner */}
        <AlertBanner show={showRainAlert} onClose={() => setShowRainAlert(false)} />

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Charts and Sensors */}
          <div className="lg:col-span-2 space-y-6">
            <div id="sensors">
              <SensorDataCard
                data={sensorData}
                isLoading={sensorLoading}
                chartData={chartData}
              />
            </div>
            
            <div id="ndvi">
              <NDVIVisualization lightVal={sensorData?.lightVal} />
            </div>
            
            <div id="weather">
              <WeatherCard data={weatherData} isLoading={weatherLoading} />
            </div>
          </div>

          {/* Right Column - Actions and Predictions */}
          <div className="space-y-6">
            <div id="pest">
              <PestRiskCard risk={pestRisk} />
            </div>
            <div id="disease">
              <DiseaseDetectionCard />
            </div>
            <div id="crops">
              <CropRecommendationCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
