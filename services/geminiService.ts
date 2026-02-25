
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using gemini-3-pro-preview for the more complex reasoning task of generating contextual recommendations
export const getAIPotRecommendation = async (apartment: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Generate a delivery 'pot' (group order) recommendation for an apartment complex named ${apartment}. Provide 3 recommendations based on typical peak hours and popular food categories.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { 
                type: Type.STRING, 
                description: 'Food category: Chicken, Pizza, Korean, Chinese, Cafe, or Grocery' 
              },
              successProbability: { type: Type.NUMBER, description: 'Percentage probability 0-100' },
              bestTime: { type: Type.STRING, description: 'Best time to open pot in HH:MM format' },
              reason: { type: Type.STRING, description: 'Brief reasoning for this recommendation' }
            },
            required: ['category', 'successProbability', 'bestTime', 'reason']
          }
        }
      }
    });
    // Extracting text directly from the response property and trimming before parsing
    const jsonStr = response.text?.trim() || "[]";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini API Recommendation Error:", error);
    return null;
  }
};

// Using gemini-3-flash-preview for simple conversational text generation
export const getCarbonInsight = async (personalStats: any, communityStats: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User saved ${personalStats.co2Saved}kg of CO2. Community saved ${communityStats.totalCo2}kg. Provide a short, motivating eco-insight in Korean for the user.`,
      config: {
        systemInstruction: "You are an eco-friendly assistant for an apartment delivery app. Keep it encouraging and under 2 sentences.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Insight Error:", error);
    return "당신의 참여로 우리 단지가 더 깨끗해지고 있습니다!";
  }
};
