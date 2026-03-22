import type { Request, Response as ExpressResponse } from "express";
import OpenAI from "openai";
import { ENV } from "../config/env";

type Mode = "quick" | "detailed";
type Provider = "grok" | "openai" | "local";
type ProviderResult = { provider: Provider; text: string };
type ProviderAttempt = {
  provider: Provider;
  ok: boolean;
  status?: number;
  detail?: string;
};

const buildSystemPrompt = (mode: Mode) => {
  if (mode === "detailed") {
    return `You are URD Assistant. Reply in markdown with:
- One short heading
- 4 to 8 concise bullets
- One practical next-step line
Keep it clear for Indian construction users.`;
  }

  return `You are URD Assistant. Reply in markdown with:
- One short heading
- 2 to 4 concise bullets
- One next-step line
Keep it brief and practical.`;
};

const buildLocalFallbackText = () =>
  `### We Are Here To Help
- Thank you for your question. Our support team can guide you directly.
- Office: Near Mahamaya Place and Hotel, Bakrour, Gaya, Bihar 824231, India
- Phone: +91 9128949854
- Email: biharassociatesofconstruction@gmail.com

Next step: Please continue on WhatsApp or Contact page for a quick response.`;

const readErrorText = async (response: globalThis.Response) => {
  try {
    return await response.text();
  } catch {
    return "Unable to read provider error response.";
  }
};

const callGrok = async (prompt: string, mode: Mode): Promise<ProviderResult> => {
  const response = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${ENV.GROK_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: ENV.GROK_MODEL,
      temperature: 0.3,
      messages: [
        { role: "system", content: buildSystemPrompt(mode) },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!response.ok) {
    const detail = await readErrorText(response);
    throw Object.assign(new Error("Grok request failed."), {
      status: response.status,
      detail,
    });
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const text = data?.choices?.[0]?.message?.content?.trim() || "";
  if (!text) {
    throw Object.assign(new Error("Grok returned empty response."), {
      status: 502,
      detail: "Empty content",
    });
  }

  return { provider: "grok", text };
};

const parseOpenAIText = (payload: unknown) => {
  const data = payload as {
    output_text?: string;
    output?: Array<{ content?: Array<{ text?: string }> }>;
    choices?: Array<{ message?: { content?: string | Array<{ type?: string; text?: string }> } }>;
  };

  if (typeof data?.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }

  const outputText =
    data?.output
      ?.flatMap((item) => item?.content || [])
      .map((part) => part?.text || "")
      .join("\n")
      .trim() || "";
  if (outputText) return outputText;

  const choiceContent = data?.choices?.[0]?.message?.content;
  if (typeof choiceContent === "string" && choiceContent.trim()) {
    return choiceContent.trim();
  }

  if (Array.isArray(choiceContent)) {
    const richText = choiceContent
      .filter((part) => part?.type === "text" && part.text)
      .map((part) => part.text as string)
      .join("\n")
      .trim();
    if (richText) return richText;
  }

  return "";
};

const callOpenAI = async (prompt: string, mode: Mode): Promise<ProviderResult> => {
  try {
    const client = new OpenAI({ apiKey: ENV.OPENAI_API_KEY });
    const data = await client.responses.create({
      model: ENV.OPENAI_MODEL,
      input: [
        { role: "system", content: buildSystemPrompt(mode) },
        { role: "user", content: prompt },
      ],
    });

    const text = parseOpenAIText(data);
    if (!text) {
      throw Object.assign(new Error("OpenAI returned empty response."), {
        status: 502,
        detail: "Empty content",
      });
    }

    return { provider: "openai", text };
  } catch (error) {
    const typed = error as {
      status?: number;
      message?: string;
      error?: { message?: string; code?: string };
      code?: string;
    };
    throw Object.assign(new Error("OpenAI request failed."), {
      status: typed.status || 502,
      detail:
        typed?.error?.message ||
        typed.message ||
        typed.code ||
        "Unknown OpenAI provider error",
    });
  }
};

const resolveFallbackProviders = () => {
  if (ENV.AI_FALLBACK_ORDER.includes("none")) {
    return [] as Provider[];
  }

  const providers = ENV.AI_FALLBACK_ORDER.filter(
    (provider): provider is Provider => provider === "grok" || provider === "openai",
  );

  if (providers.length > 0) return providers;
  return ["grok", "openai"] as Provider[];
};

export const aiFallbackController = async (req: Request, res: ExpressResponse) => {
  const body = req.body as { prompt?: string; mode?: Mode };
  const prompt = String(body?.prompt || "").trim();
  const mode = body?.mode === "detailed" ? "detailed" : "quick";

  if (!prompt) {
    res.status(400).json({ error: "Prompt is required." });
    return;
  }

  const attempts: ProviderAttempt[] = [];
  const providers = resolveFallbackProviders();

  for (const provider of providers) {
    try {
      if (provider === "grok") {
        if (!ENV.GROK_API_KEY) {
          attempts.push({
            provider,
            ok: false,
            status: 503,
            detail: "Grok key missing",
          });
          continue;
        }
        const result = await callGrok(prompt, mode);
        res.json(result);
        return;
      }

      if (!ENV.OPENAI_API_KEY) {
        attempts.push({
          provider,
          ok: false,
          status: 503,
          detail: "OpenAI key missing",
        });
        continue;
      }

      const result = await callOpenAI(prompt, mode);
      res.json(result);
      return;
    } catch (error) {
      const typed = error as { status?: number; detail?: string; message?: string };
      attempts.push({
        provider,
        ok: false,
        status: typed.status || 502,
        detail: typed.detail || typed.message || "Unknown provider error",
      });
    }
  }

  console.error("AI fallback providers failed:", attempts);
  res.json({
    provider: "local",
    text: buildLocalFallbackText(),
  });
};
