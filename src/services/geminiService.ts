import { GoogleGenAI } from "@google/genai";
import { COMPANY } from "../config/company";
import { findLocalKnowledgeAnswer } from "../data/chatKnowledgeBase";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const COOLDOWN_KEY = "urd_chat_cooldown_until";

type ResponseMode = "quick" | "detailed";

const DETAIL_INTENT_PATTERN =
  /explain|detail|detailed|step by step|guide|how to|why|difference|compare|full|complete|elaborate|process/i;

const detectResponseMode = (prompt: string): ResponseMode => {
  const trimmed = prompt.trim();
  if (!trimmed) return "quick";

  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  if (DETAIL_INTENT_PATTERN.test(trimmed)) return "detailed";
  if (wordCount >= 18 || trimmed.length >= 120) return "detailed";
  return "quick";
};

const safeLocalStorageGet = (key: string) => {
  try {
    return localStorage.getItem(key) || "";
  } catch {
    return "";
  }
};

const safeLocalStorageSet = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
};

const getCooldownUntil = () => Number(safeLocalStorageGet(COOLDOWN_KEY) || 0);
const setCooldownSeconds = (seconds: number) => {
  const until = Date.now() + Math.max(1, seconds) * 1000;
  safeLocalStorageSet(COOLDOWN_KEY, String(until));
};

const readRetrySeconds = (errorText: string) => {
  const retryIn = errorText.match(/retry in\s+([\d.]+)s/i);
  if (retryIn) return Math.ceil(Number(retryIn[1]));

  const retryDelay = errorText.match(/"retryDelay":"(\d+)s"/i);
  if (retryDelay) return Number(retryDelay[1]);

  return 15;
};

const normalizePrompt = (prompt: string) => prompt.trim().toLowerCase();
const cacheKeyForPrompt = (prompt: string) =>
  `urd_chat_cache_${normalizePrompt(prompt).slice(0, 180)}`;

const getCachedResponse = (prompt: string) => {
  const key = cacheKeyForPrompt(prompt);
  return safeLocalStorageGet(key);
};

const setCachedResponse = (prompt: string, response: string) => {
  const key = cacheKeyForPrompt(prompt);
  safeLocalStorageSet(key, response);
};

const localKnowledgeResponse = (prompt: string) => {
  const direct = findLocalKnowledgeAnswer(prompt);
  if (direct) return direct;

  if (/how are you|how r you|kaise ho/i.test(prompt)) {
    return "### Quick Answer\n- I am doing well and ready to help with your project planning.\n\n### Next Step\n- Ask about cost, services, or timeline.";
  }

  return "";
};

const politeSupportMessage = () =>
  `### We Are Here To Help\n- Thank you for your question. Our team can assist you directly with accurate guidance.\n- Office location: ${COMPANY.address}\n- Phone: ${COMPANY.phoneDisplay}\n- Email: ${COMPANY.email}\n\nNext step: Use WhatsApp chat or contact page for quick project support.`;

export const getGeminiResponse = async (prompt: string) => {
  const responseMode = detectResponseMode(prompt);

  const cached = getCachedResponse(prompt);
  if (cached) return cached;

  const local = localKnowledgeResponse(prompt);
  if (local) {
    setCachedResponse(prompt, local);
    return local;
  }

  if (Date.now() < getCooldownUntil()) {
    const localFallback = findLocalKnowledgeAnswer(prompt, { forceFallback: true });
    setCachedResponse(prompt, localFallback || politeSupportMessage());
    return localFallback || politeSupportMessage();
  }

  if (!API_KEY) {
    return politeSupportMessage();
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = "gemini-2.5-flash-lite";

  const modeInstruction =
    responseMode === "detailed"
      ? `Response mode: DETAILED.
         - Give 140 to 260 words.
         - Use one short heading, 4 to 8 bullets, and a clear next step.
         - If educational, include practical India-oriented examples.`
      : `Response mode: QUICK.
         - Keep response concise: 50 to 110 words.
         - Use one short heading, 2 to 4 bullets, and one next step line.`;

  const systemInstruction = `
    You are URD Assistant, the official chatbot for URD Infratech.

    Company:
    - Name: ${COMPANY.legalName} (${COMPANY.unitName})
    - Location: ${COMPANY.address}
    - Owner: ${COMPANY.ownerName}
    - Email: ${COMPANY.email}
    - WhatsApp: ${COMPANY.phoneDisplay}
    - Map: ${COMPANY.mapUrl}

    Rules:
    - Be professional, practical, and mobile-friendly.
    - Handle normal conversation and construction education.
    - Use clean markdown style with short readable sections.
    - Keep answers scannable and avoid long dense paragraphs.
    - If uncertain, share official contact path.
    - If asked your name, say: I am URD Assistant.
    - If asked origin, say: We are based in Gaya, Bihar, India.
    ${modeInstruction}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { systemInstruction },
    });

    const text = (response.text || "").trim();
    if (!text) return politeSupportMessage();
    if (text) setCachedResponse(prompt, text);
    return text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    const asText =
      (error as Error)?.message || JSON.stringify(error || {}, null, 2);

    if (asText.includes("429") || asText.includes("RESOURCE_EXHAUSTED")) {
      setCooldownSeconds(readRetrySeconds(asText));
      const localFallback = findLocalKnowledgeAnswer(prompt, { forceFallback: true });
      setCachedResponse(prompt, localFallback || politeSupportMessage());
      return localFallback || politeSupportMessage();
    }

    return politeSupportMessage();
  }
};
