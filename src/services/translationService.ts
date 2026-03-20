const translationCache = new Map<string, string>();
const inflightRequests = new Map<string, Promise<string>>();

const normalizeTarget = (target: string) => {
  const normalized = (target || "en").trim().toLowerCase();
  return normalized.split("-")[0];
};

const translateWithGoogleEndpoint = async (text: string, target: string) => {
  const response = await fetch(
    `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(text)}`,
  );

  if (!response.ok) {
    throw new Error(`Translation service failed with status ${response.status}`);
  }

  const data = await response.json();
  const translated = Array.isArray(data?.[0])
    ? data[0]
        .map((entry: unknown) => (Array.isArray(entry) ? String(entry[0] || "") : ""))
        .join("")
    : text;

  return translated || text;
};

export const translateText = async (text: string, targetLanguage: string) => {
  if (!text || !text.trim()) return text;

  const normalizedTarget = normalizeTarget(targetLanguage);
  if (normalizedTarget === "en") return text;

  const cacheKey = `${normalizedTarget}::${text}`;
  const cached = translationCache.get(cacheKey);
  if (cached) return cached;

  const inflight = inflightRequests.get(cacheKey);
  if (inflight) return inflight;

  const request = translateWithGoogleEndpoint(text, normalizedTarget)
    .catch(() => text)
    .finally(() => {
      inflightRequests.delete(cacheKey);
    });

  inflightRequests.set(cacheKey, request);
  const translated = await request;
  translationCache.set(cacheKey, translated);
  return translated;
};
