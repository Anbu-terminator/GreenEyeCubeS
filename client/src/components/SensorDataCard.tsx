import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Compass, Cloud, Droplet, Sun, RefreshCw } from "lucide-react";
import { SensorData } from "@/types";

interface SensorDataCardProps {
  data: SensorData | undefined;
  isLoading: boolean;
  chartData: any[];
}

export function SensorDataCard({ data, isLoading, chartData }: SensorDataCardProps) {
  const sensorCards = [
    {
      label: "Angle",
      value: data ? `${data.angle}°` : "--",
      icon: Compass,
      gradient: "from-agri-green to-agri-lime",
      testId: "sensor-angle"
    },
    {
      label: "VOC Level",
      value: data ? `${data.vocVal} ppm` : "--",
      icon: Cloud,
      gradient: "from-blue-500 to-blue-600",
      testId: "sensor-voc"
    },
    {
      label: "Soil Moisture",
      value: data ? `${data.soilVal}%` : "--",
      icon: Droplet,
      gradient: "from-amber-500 to-orange-500",
      testId: "sensor-soil"
    },
    {
      label: "Light Value",
      value: data ? data.lightVal.toString() : "--",
      icon: Sun,
      gradient: "from-yellow-400 to-yellow-500",
      testId: "sensor-light"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Live Sensor Data</h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-agri-green rounded-full animate-pulse-slow"></div>
          <span className="text-sm text-gray-600">ThingSpeak Channel: 3028530</span>
          {isLoading && <RefreshCw className="w-4 h-4 animate-spin text-agri-green" />}
        </div>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {sensorCards.map((sensor, index) => (
          <motion.div
            key={sensor.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-gradient-to-r ${sensor.gradient} p-4 rounded-lg text-white`}
            data-testid={sensor.testId}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">{sensor.label}</p>
                <p className="text-2xl font-bold">{sensor.value}</p>
              </div>
              <sensor.icon className="text-xl opacity-75" />
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="h-64 bg-gray-50 rounded-lg p-4">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="soilVal"
                stroke="hsl(var(--agri-green))"
                strokeWidth={2}
                name="Soil Moisture (%)"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="vocVal"
                stroke="hsl(201 96% 32%)"
                strokeWidth={2}
                name="VOC Level (ppm)"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Loading chart data...
          </div>
        )}
      </div>
    </motion.div>
  );
}
