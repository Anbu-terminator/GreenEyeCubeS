import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface CropData {
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
  label: string;
}

interface CropFormData {
  temperature: number;
  humidity: number;
  pH: number;
  rainfall: number;
  soilType: string;
}

interface CropRecommendation {
  crop: string;
  match: number;
  icon: string;
}

let cropDataCache: CropData[] = [];

function loadCropData(): CropData[] {
  if (cropDataCache.length > 0) {
    return cropDataCache;
  }

  try {
    const csvPath = path.join(__dirname, '../data/crop_recommendation.csv');
    const csvData = fs.readFileSync(csvPath, 'utf-8');
    const lines = csvData.split('\n').slice(1); // Skip header
    
    cropDataCache = lines
      .filter(line => line.trim())
      .map(line => {
        const values = line.split(',');
        return {
          N: parseFloat(values[0]),
          P: parseFloat(values[1]),
          K: parseFloat(values[2]),
          temperature: parseFloat(values[3]),
          humidity: parseFloat(values[4]),
          ph: parseFloat(values[5]),
          rainfall: parseFloat(values[6]),
          label: values[7].trim()
        };
      });
    
    return cropDataCache;
  } catch (error) {
    console.error('Error loading crop data:', error);
    return [];
  }
}

function calculateSimilarity(userInput: CropFormData, cropData: CropData): number {
  // Normalize weights for different parameters
  const weights = {
    temperature: 0.25,
    humidity: 0.20,
    ph: 0.25,
    rainfall: 0.20,
    soilType: 0.10
  };

  // Calculate temperature similarity (±5°C tolerance)
  const tempDiff = Math.abs(userInput.temperature - cropData.temperature);
  const tempSimilarity = Math.max(0, 1 - (tempDiff / 10));

  // Calculate humidity similarity (±15% tolerance)
  const humidityDiff = Math.abs(userInput.humidity - cropData.humidity);
  const humiditySimilarity = Math.max(0, 1 - (humidityDiff / 30));

  // Calculate pH similarity (±1.0 tolerance)
  const phDiff = Math.abs(userInput.pH - cropData.ph);
  const phSimilarity = Math.max(0, 1 - (phDiff / 2));

  // Calculate rainfall similarity (±200mm tolerance)
  const rainfallDiff = Math.abs(userInput.rainfall - cropData.rainfall);
  const rainfallSimilarity = Math.max(0, 1 - (rainfallDiff / 400));

  // Soil type bonus (basic matching)
  const soilTypeBonus = userInput.soilType.toLowerCase().includes('loamy') ? 1 : 0.8;

  const totalSimilarity = (
    tempSimilarity * weights.temperature +
    humiditySimilarity * weights.humidity +
    phSimilarity * weights.ph +
    rainfallSimilarity * weights.rainfall +
    soilTypeBonus * weights.soilType
  );

  return totalSimilarity;
}

function getCropIcon(crop: string): string {
  const iconMap: { [key: string]: string } = {
    'rice': '🌾',
    'maize': '🌽',
    'chickpea': '🫘',
    'kidneybeans': '🫘',
    'pigeonpeas': '🫛',
    'mothbeans': '🫘',
    'mungbean': '🫛',
    'blackgram': '🫘',
    'lentil': '🫛',
    'pomegranate': '🍎',
    'banana': '🍌',
    'mango': '🥭',
    'grapes': '🍇',
    'watermelon': '🍉',
    'muskmelon': '🍈',
    'apple': '🍎',
    'orange': '🍊',
    'papaya': '🥭',
    'coconut': '🥥',
    'cotton': '🌱',
    'jute': '🌿',
    'coffee': '☕'
  };

  return iconMap[crop.toLowerCase()] || '🌱';
}

export function getSmartCropRecommendations(userInput: CropFormData): CropRecommendation[] {
  const cropData = loadCropData();
  
  if (cropData.length === 0) {
    // Fallback to simple logic if CSV loading fails
    return getBasicCropRecommendations(userInput);
  }

  // Calculate similarity scores for all crops
  const cropScores = new Map<string, { totalScore: number; count: number }>();
  
  cropData.forEach(crop => {
    const similarity = calculateSimilarity(userInput, crop);
    const current = cropScores.get(crop.label) || { totalScore: 0, count: 0 };
    cropScores.set(crop.label, {
      totalScore: current.totalScore + similarity,
      count: current.count + 1
    });
  });

  // Calculate average scores and create recommendations
  const recommendations: CropRecommendation[] = [];
  cropScores.forEach((value, crop) => {
    const averageScore = value.totalScore / value.count;
    const matchPercentage = Math.round(averageScore * 100);
    
    if (matchPercentage > 40) { // Only include crops with reasonable matches
      recommendations.push({
        crop: crop.charAt(0).toUpperCase() + crop.slice(1),
        match: matchPercentage,
        icon: getCropIcon(crop)
      });
    }
  });

  // Sort by match percentage and return top 5
  return recommendations
    .sort((a, b) => b.match - a.match)
    .slice(0, 5);
}

function getBasicCropRecommendations(userInput: CropFormData): CropRecommendation[] {
  const crops: CropRecommendation[] = [];

  // Rice conditions: temp 20-30°C, humidity 75-85%, pH 5.5-7.0, rainfall 150-300mm
  if (userInput.temperature >= 20 && userInput.temperature <= 30 && 
      userInput.humidity >= 75 && userInput.humidity <= 85 && 
      userInput.pH >= 5.5 && userInput.pH <= 7.0 &&
      userInput.rainfall >= 150) {
    crops.push({ crop: "Rice", match: 95, icon: "🌾" });
  }

  // Maize conditions: temp 18-27°C, humidity 55-75%, pH 5.5-7.0, rainfall 60-110mm
  if (userInput.temperature >= 18 && userInput.temperature <= 27 && 
      userInput.humidity >= 55 && userInput.humidity <= 75 && 
      userInput.pH >= 5.5 && userInput.pH <= 7.0 &&
      userInput.rainfall >= 60 && userInput.rainfall <= 110) {
    crops.push({ crop: "Maize", match: 89, icon: "🌽" });
  }

  // Tomato conditions: temp 20-30°C, humidity 60-80%, pH 6.0-6.8
  if (userInput.temperature >= 20 && userInput.temperature <= 30 && 
      userInput.humidity >= 60 && userInput.humidity <= 80 && 
      userInput.pH >= 6.0 && userInput.pH <= 6.8) {
    crops.push({ crop: "Tomatoes", match: 82, icon: "🍅" });
  }

  // Wheat conditions: temp 15-25°C, humidity 50-70%, pH 6.0-7.5
  if (userInput.temperature >= 15 && userInput.temperature <= 25 && 
      userInput.humidity >= 50 && userInput.humidity <= 70 && 
      userInput.pH >= 6.0 && userInput.pH <= 7.5) {
    crops.push({ crop: "Wheat", match: 78, icon: "🌾" });
  }

  // Banana conditions: temp 26-35°C, humidity 70-90%, pH 5.5-7.0
  if (userInput.temperature >= 26 && userInput.temperature <= 35 && 
      userInput.humidity >= 70 && userInput.humidity <= 90 && 
      userInput.pH >= 5.5 && userInput.pH <= 7.0) {
    crops.push({ crop: "Banana", match: 85, icon: "🍌" });
  }

  return crops.sort((a, b) => b.match - a.match).slice(0, 3);
}