import axios from 'axios';

export interface ThingSpeakResponse {
  feeds: Array<{
    created_at: string;
    field1: string; // angle
    field2: string; // vocVal
    field3: string; // soilVal  
    field4: string; // lightVal
  }>;
}

export async function getThingSpeakData() {
  const channelId = '3028530';
  const readApiKey = 'UICHPLR6HJAJ51MG';
  
  try {
    const response = await axios.get<ThingSpeakResponse>(
      `https://api.thingspeak.com/channels/${channelId}/feeds.json?api_key=${readApiKey}&results=1`
    );

    const latestData = response.data.feeds[0];
    
    if (!latestData) {
      throw new Error('No data available from ThingSpeak');
    }

    return {
      angle: parseFloat(latestData.field1) || 0,
      vocVal: parseFloat(latestData.field2) || 0,
      soilVal: parseFloat(latestData.field3) || 0,
      lightVal: parseFloat(latestData.field4) || 0,
      timestamp: latestData.created_at
    };
  } catch (error) {
    console.error('ThingSpeak API Error:', error);
    throw new Error('Failed to fetch ThingSpeak data');
  }
}
