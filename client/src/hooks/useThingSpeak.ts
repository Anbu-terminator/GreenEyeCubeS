import { useQuery } from "@tanstack/react-query";
import { SensorData } from "@/types";

export function useThingSpeak() {
  return useQuery<SensorData>({
    queryKey: ["/api/thingspeak"],
    refetchInterval: 15000, // Refresh every 15 seconds
  });
}
