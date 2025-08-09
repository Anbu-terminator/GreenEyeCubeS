import { useQuery } from "@tanstack/react-query";
import { WeatherData } from "@/types";

export function useWeather(lat?: number, lon?: number) {
  return useQuery<WeatherData>({
    queryKey: ["/api/weather", lat, lon],
    enabled: !!lat && !!lon,
    refetchInterval: 300000, // Refresh every 5 minutes
  });
}
