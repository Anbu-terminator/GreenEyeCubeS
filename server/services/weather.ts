import axios from 'axios';

export interface OpenWeatherResponse {
  main: {
    temp: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    main: string;
    description: string;
  }>;
  wind: {
    speed: number;
  };
  name: string;
  sys: {
    country: string;
  };
}

export interface ForecastResponse {
  list: Array<{
    dt: number;
    weather: Array<{
      main: string;
    }>;
    pop: number;
  }>;
}

export async function getWeatherData(lat: number, lon: number) {
  const apiKey = process.env.OPENWEATHER_API_KEY || 'cd81c0ca27ba43bead299707e76f33a0';
  
  try {
    // Get current weather
    const currentResponse = await axios.get<OpenWeatherResponse>(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    // Get 5-day forecast
    const forecastResponse = await axios.get<ForecastResponse>(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    const current = currentResponse.data;
    const forecast = forecastResponse.data;

    // Calculate rain chance for next 24 hours
    const next24Hours = forecast.list.filter(item => 
      item.dt < (Date.now() / 1000) + 86400 // 24 hours
    );
    
    const rainChance = Math.max(...next24Hours.map(item => item.pop * 100));

    // Check for rain in forecast
    const forecastData = next24Hours.map(item => ({
      time: new Date(item.dt * 1000).toISOString(),
      rain: item.weather[0].main.toLowerCase().includes('rain')
    }));

    return {
      temperature: Math.round(current.main.temp),
      description: current.weather[0].description.split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
      location: `${current.name}, ${current.sys.country}`,
      humidity: current.main.humidity,
      windSpeed: Math.round(current.wind.speed * 3.6), // Convert m/s to km/h
      pressure: current.main.pressure,
      rainChance: Math.round(rainChance),
      forecast: forecastData
    };
  } catch (error) {
    console.error('OpenWeatherMap API Error:', error);
    throw new Error('Failed to fetch weather data');
  }
}
