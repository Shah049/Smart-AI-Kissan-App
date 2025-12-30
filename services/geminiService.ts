
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const analyzeCropDisease = async (base64Image: string, cropType: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
        { text: `Identify the disease in this ${cropType} crop. Provide: 1. Disease Name, 2. Severity (Healthy/Moderate/Poor), 3. Instant Solutions/Pesticides, 4. Prevention steps. Format as structured text.` }
      ]
    }
  });
  return response.text || "No analysis available.";
};

export const getIrrigationForecast = async (location: string, cropType: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on the current weather in ${location}, provide a detailed irrigation plan for a ${cropType} field. Include if watering is needed today, recommended volume, and weather reasoning.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });
  return response.text || "Forecast data unavailable.";
};

export const getYieldPrediction = async (cropType: string, area: string, soilType: string): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Predict the yield for ${cropType} in Pakistan given ${area} acres of land with ${soilType} soil. Provide insights on how to improve this yield based on current agricultural trends in Pakistan.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });
  return response.text || "Yield data unavailable.";
};
