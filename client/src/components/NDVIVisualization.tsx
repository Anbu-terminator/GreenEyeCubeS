import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { NDVIData } from "@/types";
import { Button } from "@/components/ui/button";

interface NDVIVisualizationProps {
  lightVal: number | undefined;
}

export function NDVIVisualization({ lightVal }: NDVIVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ndviData, setNdviData] = useState<NDVIData>({
    average: 0,
    healthyPercent: 0,
    riskPercent: 0,
    grid: []
  });

  const generateNDVIHeatmap = () => {
    if (!canvasRef.current || !lightVal) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 300;
    const height = 300;
    const gridSize = 100;
    
    canvas.width = width;
    canvas.height = height;

    const imageData = ctx.createImageData(width, height);
    const data = imageData.data;
    
    let totalNDVI = 0;
    let healthyPixels = 0;
    let riskPixels = 0;
    let totalPixels = 0;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const index = (y * width + x) * 4;
        
        // Simulate NDVI calculation with noise based on lightVal
        const noise = (Math.random() - 0.5) * 100;
        const IR = lightVal + noise;
        const R = Math.max(1, 255 - lightVal + noise); // Avoid division by zero
        const ndvi = Math.max(-1, Math.min(1, (IR - R) / (IR + R)));
        
        totalNDVI += ndvi;
        totalPixels++;
        
        // Color mapping based on NDVI value
        let r: number, g: number, b: number;
        if (ndvi < 0.2) {
          r = 255; g = 0; b = 0; // Red
          riskPixels++;
        } else if (ndvi < 0.4) {
          r = 255; g = 255; b = 0; // Yellow
        } else if (ndvi < 0.6) {
          r = 144; g = 238; b = 144; // Light Green
          healthyPixels++;
        } else {
          r = 0; g = 128; b = 0; // Dark Green
          healthyPixels++;
        }
        
        data[index] = r;
        data[index + 1] = g;
        data[index + 2] = b;
        data[index + 3] = 255;
      }
    }
    
    ctx.putImageData(imageData, 0, 0);
    
    setNdviData({
      average: Number((totalNDVI / totalPixels).toFixed(3)),
      healthyPercent: Math.round((healthyPixels / totalPixels) * 100),
      riskPercent: Math.round((riskPixels / totalPixels) * 100),
      grid: [] // Not needed for display
    });
  };

  useEffect(() => {
    generateNDVIHeatmap();
    const interval = setInterval(generateNDVIHeatmap, 15000);
    return () => clearInterval(interval);
  }, [lightVal]);

  const legendItems = [
    { color: "bg-red-500", label: "< 0.2 (Poor)", range: "poor" },
    { color: "bg-yellow-500", label: "0.2-0.4 (Fair)", range: "fair" },
    { color: "bg-green-400", label: "0.4-0.6 (Good)", range: "good" },
    { color: "bg-green-700", label: "> 0.6 (Excellent)", range: "excellent" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">NDVI Analysis</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Based on Light Sensor</span>
          <Button
            onClick={generateNDVIHeatmap}
            size="sm"
            className="bg-agri-green text-white hover:bg-agri-dark-green"
            data-testid="button-refresh-ndvi"
          >
            <RefreshCw className="w-4 h-4 mr-1" />
            Refresh
          </Button>
        </div>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 flex justify-center">
          <canvas
            ref={canvasRef}
            width={300}
            height={300}
            className="border rounded-lg shadow-sm max-w-full"
            data-testid="ndvi-canvas"
          />
        </div>
        
        <div className="lg:w-64 space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-3">NDVI Scale</h3>
            <div className="space-y-2">
              {legendItems.map((item) => (
                <div key={item.range} className="flex items-center">
                  <div className={`w-4 h-4 ${item.color} rounded mr-3`}></div>
                  <span className="text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Current Stats</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Average NDVI:</span>
                <span className="font-semibold text-agri-green" data-testid="text-ndvi-average">
                  {ndviData.average || "--"}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Healthy Area:</span>
                <span className="font-semibold text-agri-green" data-testid="text-healthy-percent">
                  {ndviData.healthyPercent || 0}%
                </span>
              </div>
              <div className="flex justify-between">
                <span>Risk Areas:</span>
                <span className="font-semibold text-agri-amber" data-testid="text-risk-percent">
                  {ndviData.riskPercent || 0}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
