
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const verifyWorkoutWithAI = async (base64Image: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image,
            },
          },
          {
            text: "Analyze this image. Is it proof of a physical workout? (e.g. gym equipment, fitness tracker showing calories, sweaty person in gym gear, running shoes, etc.) If yes, respond with a JSON object { \"verified\": true, \"message\": \"Great job! Get your reward.\" }. If no, explain why. Always return valid JSON.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verified: { type: Type.BOOLEAN },
            message: { type: Type.STRING }
          },
          required: ["verified", "message"]
        }
      }
    });

    return JSON.parse(response.text || '{"verified": false, "message": "Verification failed."}');
  } catch (error) {
    console.error("AI Verification Error:", error);
    return { verified: false, message: "Could not connect to AI service." };
  }
};

export const getHabitAdvice = async (stats: any, habits: any[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `I am level ${stats.level} in my habit RPG. My current habits are: ${habits.map(h => h.name).join(', ')}. Give me a short, motivating one-sentence daily tip to boost my discipline.`,
    });
    return response.text;
  } catch (error) {
    return "Keep pushing forward, hero!";
  }
};
