export interface SensorData {
  angle: number;
  vocVal: number;
  soilVal: number;
  lightVal: number;
  timestamp: string;
}

export interface WeatherData {
  temperature: number;
  description: string;
  location: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  rainChance: number;
  forecast: {
    time: string;
    rain: boolean;
  }[];
}

export interface NDVIData {
  average: number;
  healthyPercent: number;
  riskPercent: number;
  grid: number[][];
}

export interface PestRisk {
  level: 'LOW' | 'MODERATE' | 'HIGH';
  factors: {
    name: string;
    risk: 'LOW' | 'MODERATE' | 'HIGH';
    value: string;
  }[];
}

export interface DiseaseResult {
  disease: string;
  confidence: number;
  symptoms: string[];
  treatment: string;
}

export interface CropRecommendation {
  crop: string;
  match: number;
  icon: string;
}

export interface CropFormData {
  temperature: number;
  humidity: number;
  pH: number;
  rainfall: number;
  soilType: string;
}
