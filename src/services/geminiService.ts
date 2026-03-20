import { GoogleGenAI } from "@google/genai";
import { COMPANY } from "../config/company";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const getGeminiResponse = async (prompt: string) => {
  if (!API_KEY) {
    throw new Error("VITE_GEMINI_API_KEY is missing");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    You are the official chatbot for URD Infratech, a construction and architecture company.
    Company Details:
    - Name: ${COMPANY.legalName} (${COMPANY.unitName})
    - Location: ${COMPANY.address}
    - Services: Architecture, Construction with material, Interior design, etc.
    - Owner: ${COMPANY.ownerName}
    - Email: ${COMPANY.email}
    - WhatsApp: ${COMPANY.phoneDisplay} (Use the direct WhatsApp link in the UI)

    Rules:
    - Be polite and professional.
    - If you don't know the answer, provide the contact details (Mobile, Email, WhatsApp).
    - Focus on construction and architecture topics.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `I'm sorry, I'm having trouble connecting. Please contact us directly at ${COMPANY.phoneDisplay} or ${COMPANY.email}.`;
  }
};
