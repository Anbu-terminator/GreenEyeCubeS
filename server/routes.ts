import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getThingSpeakData } from "./services/thingspeak";
import { getWeatherData } from "./services/weather";
import { analyzePlantDisease } from "./services/plantid";
import { sendRainAlert } from "./services/emailjs";
import multer from "multer";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  // ThingSpeak sensor data endpoint
  app.get("/api/thingspeak", async (req, res) => {
    try {
      const data = await getThingSpeakData();
      res.json(data);
    } catch (error) {
      console.error("ThingSpeak API error:", error);
      res.status(500).json({ error: "Failed to fetch sensor data" });
    }
  });

  // Weather data endpoint
  app.get("/api/weather/:lat/:lon", async (req, res) => {
    try {
      const { lat, lon } = req.params;
      const data = await getWeatherData(parseFloat(lat), parseFloat(lon));
      res.json(data);
    } catch (error) {
      console.error("Weather API error:", error);
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // Plant disease detection endpoint
  app.post("/api/plantid", upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      const result = await analyzePlantDisease(req.file.buffer);
      res.json(result);
    } catch (error) {
      console.error("Plant.ID API error:", error);
      res.status(500).json({ error: "Failed to analyze plant image" });
    }
  });

  // Crop recommendations endpoint
  app.post("/api/crop-recommendations", async (req, res) => {
    try {
      const { temperature, humidity, pH, rainfall, soilType } = req.body;
      
      const { getSmartCropRecommendations } = await import('./services/cropRecommendation');
      const recommendations = getSmartCropRecommendations({
        temperature,
        humidity,
        pH,
        rainfall,
        soilType
      });
      
      res.json(recommendations);
    } catch (error) {
      console.error("Crop recommendation error:", error);
      res.status(500).json({ error: "Failed to generate crop recommendations" });
    }
  });

  // Send rain alert endpoint
  app.post("/api/send-alert", async (req, res) => {
    try {
      const { email, message } = req.body;
      await sendRainAlert(email, message);
      res.json({ success: true });
    } catch (error) {
      console.error("Email alert error:", error);
      res.status(500).json({ error: "Failed to send alert" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
