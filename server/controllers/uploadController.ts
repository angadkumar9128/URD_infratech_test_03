import type { Request, Response } from "express";
import { optimizeCloudinaryUrl, uploadImageBuffer, uploadImageUrl } from "../config/cloudinary";

const parseUrlInputs = (urls: unknown): string[] => {
  if (!urls) return [];

  if (Array.isArray(urls)) {
    return urls
      .flatMap((value) => String(value || "").split(","))
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return String(urls)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

export const uploadImagesController = async (req: Request, res: Response) => {
  const files = Array.isArray(req.files) ? req.files : [];
  const urlInputs = parseUrlInputs(req.body?.urls);

  const uploaded: string[] = [];

  for (const file of files) {
    if (!file.buffer) continue;
    const cloudUrl = await uploadImageBuffer(file.buffer);
    uploaded.push(optimizeCloudinaryUrl(cloudUrl));
  }

  for (const sourceUrl of urlInputs) {
    const cloudUrl = await uploadImageUrl(sourceUrl);
    uploaded.push(optimizeCloudinaryUrl(cloudUrl));
  }

  res.json({ urls: uploaded });
};
