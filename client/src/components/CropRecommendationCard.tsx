import { useState } from "react";
import { motion } from "framer-motion";
import { Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CropRecommendation, CropFormData } from "@/types";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export function CropRecommendationCard() {
  const [formData, setFormData] = useState<CropFormData>({
    temperature: 25,
    humidity: 65,
    pH: 6.5,
    rainfall: 800,
    soilType: 'Loamy'
  });
  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await apiRequest('POST', '/api/crop-recommendations', formData);
      const data = await response.json();
      setRecommendations(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get crop recommendations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof CropFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'text-green-700';
    if (match >= 75) return 'text-yellow-700';
    return 'text-orange-700';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-6"
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Crop Recommendations</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="temperature" className="text-xs font-medium text-gray-700">
              Temperature (°C)
            </Label>
            <Input
              id="temperature"
              type="number"
              value={formData.temperature}
              onChange={(e) => handleInputChange('temperature', Number(e.target.value))}
              className="text-sm"
              data-testid="input-temperature"
            />
          </div>
          <div>
            <Label htmlFor="humidity" className="text-xs font-medium text-gray-700">
              Humidity (%)
            </Label>
            <Input
              id="humidity"
              type="number"
              value={formData.humidity}
              onChange={(e) => handleInputChange('humidity', Number(e.target.value))}
              className="text-sm"
              data-testid="input-humidity"
            />
          </div>
          <div>
            <Label htmlFor="pH" className="text-xs font-medium text-gray-700">
              pH Level
            </Label>
            <Input
              id="pH"
              type="number"
              step="0.1"
              value={formData.pH}
              onChange={(e) => handleInputChange('pH', Number(e.target.value))}
              className="text-sm"
              data-testid="input-ph"
            />
          </div>
          <div>
            <Label htmlFor="rainfall" className="text-xs font-medium text-gray-700">
              Rainfall (mm)
            </Label>
            <Input
              id="rainfall"
              type="number"
              value={formData.rainfall}
              onChange={(e) => handleInputChange('rainfall', Number(e.target.value))}
              className="text-sm"
              data-testid="input-rainfall"
            />
          </div>
        </div>
        <div>
          <Label className="text-xs font-medium text-gray-700 mb-1 block">Soil Type</Label>
          <Select
            value={formData.soilType}
            onValueChange={(value) => handleInputChange('soilType', value)}
          >
            <SelectTrigger className="text-sm" data-testid="select-soil-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Clay">Clay</SelectItem>
              <SelectItem value="Sandy">Sandy</SelectItem>
              <SelectItem value="Loamy">Loamy</SelectItem>
              <SelectItem value="Silt">Silt</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="submit"
          className="w-full bg-agri-green text-white hover:bg-agri-dark-green"
          disabled={isLoading}
          data-testid="button-get-recommendations"
        >
          {isLoading ? "Getting Recommendations..." : "Get Recommendations"}
        </Button>
      </form>
      
      <div className="space-y-3" data-testid="crop-recommendations">
        {recommendations.length > 0 ? (
          recommendations.map((crop, index) => (
            <motion.div
              key={crop.crop}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
              data-testid={`recommendation-${index}`}
            >
              <div className="flex items-center space-x-3">
                <Sprout className="text-green-600" />
                <span className="font-medium text-gray-900">{crop.crop}</span>
              </div>
              <span className={`text-sm font-medium ${getMatchColor(crop.match)}`}>
                {crop.match}% Match
              </span>
            </motion.div>
          ))
        ) : (
          <div className="text-center text-gray-500 py-4">
            Submit the form to get crop recommendations
          </div>
        )}
      </div>
    </motion.div>
  );
}
