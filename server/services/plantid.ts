import axios from 'axios';

export interface PlantIdResponse {
  suggestions: Array<{
    plant_name: string;
    probability: number;
    disease_suggestions: Array<{
      name: string;
      probability: number;
      disease_details: {
        description: string;
        treatment: {
          description: string;
        };
      };
    }>;
  }>;
}

export async function analyzePlantDisease(imageBuffer: Buffer) {
  const apiKey = process.env.PLANT_ID_API_KEY || 'r6EhXIBUPFuSAvsZQgrMNbNzTM12YxfbPokXkNEpDOVg3ai5hK';
  
  try {
    const base64Image = imageBuffer.toString('base64');
    
    const response = await axios.post<PlantIdResponse>(
      'https://api.plant.id/v2/identify',
      {
        images: [base64Image],
        modifiers: ['diseases'],
        plant_details: ['common_names'],
        similarity_threshold: 0.1,
        max_results: 1
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Api-Key': apiKey
        }
      }
    );

    // Check if response has valid data structure
    if (!response.data || !response.data.suggestions || response.data.suggestions.length === 0) {
      return {
        disease: 'No disease detected',
        confidence: 0,
        symptoms: ['Plant appears healthy'],
        treatment: 'Continue regular care and monitoring'
      };
    }

    const suggestion = response.data.suggestions[0];
    
    if (!suggestion || !suggestion.disease_suggestions || suggestion.disease_suggestions.length === 0) {
      return {
        disease: 'No disease detected',
        confidence: 0,
        symptoms: ['Plant appears healthy'],
        treatment: 'Continue regular care and monitoring'
      };
    }

    const disease = suggestion.disease_suggestions[0];
    
    return {
      disease: disease.name || 'Unknown Disease',
      confidence: Math.round(disease.probability * 100),
      symptoms: disease.disease_details.description ? 
        disease.disease_details.description.split('.').slice(0, 3) : 
        ['Visible symptoms on leaves'],
      treatment: disease.disease_details.treatment?.description || 
        'Consult with agricultural expert for proper treatment'
    };
  } catch (error) {
    console.error('Plant.ID API Error:', error);
    throw new Error('Failed to analyze plant image');
  }
}
