import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY;

export const getGeminiResponse = async (prompt: string) => {
  if (!API_KEY) {
    throw new Error("GEMINI_API_KEY is missing");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-3-flash-preview";

  const systemInstruction = `
    You are the official chatbot for URD Infratech, a construction and architecture company.
    Company Details:
    - Name: URD Infratech India Pvt Ltd (A unit of Bihar Associates of Construction)
    - Location: Near Mahamaya place and hotel, Bakrour, Gaya, Bihar 824231
    - Services: Architecture, Construction with material, Interior design, etc.
    - Owner: URD Infratech Team
    - Email: info@urdinfratech.com (placeholder)
    - WhatsApp: +91 (Use the direct WhatsApp link in the UI)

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
    return "I'm sorry, I'm having trouble connecting. Please contact us directly at +91-XXXX-XXXXXX.";
  }
};
