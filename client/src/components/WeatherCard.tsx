import { motion } from "framer-motion";
import { WeatherData } from "@/types";

interface WeatherCardProps {
  data: WeatherData | undefined;
  isLoading: boolean;
}

export function WeatherCard({ data, isLoading }: WeatherCardProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Weather Forecast</h2>
        <div className="animate-pulse">
          <div className="h-20 bg-gray-200 rounded-lg mb-4"></div>
          <div className="grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Weather Forecast</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center space-x-4">
          <img
            src="https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
            alt="Current weather conditions"
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div>
            <p className="text-2xl font-bold text-gray-900" data-testid="text-temperature">
              {data ? `${data.temperature}°C` : "--"}
            </p>
            <p className="text-gray-600" data-testid="text-weather-description">
              {data?.description || "Loading..."}
            </p>
            <p className="text-sm text-gray-500" data-testid="text-location">
              {data?.location || "Getting location..."}
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-sm text-gray-600">Humidity</p>
            <p className="text-lg font-semibold text-gray-900" data-testid="text-humidity">
              {data ? `${data.humidity}%` : "--"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Wind Speed</p>
            <p className="text-lg font-semibold text-gray-900" data-testid="text-wind-speed">
              {data ? `${data.windSpeed} km/h` : "--"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Pressure</p>
            <p className="text-lg font-semibold text-gray-900" data-testid="text-pressure">
              {data ? `${data.pressure} hPa` : "--"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">Rain Chance</p>
            <p className="text-lg font-semibold text-agri-amber" data-testid="text-rain-chance">
              {data ? `${data.rainChance}%` : "--"}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
