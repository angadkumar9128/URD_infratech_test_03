import dotenv from "dotenv";

dotenv.config();

const required = (value: string | undefined, key: string) => {
  if (!value || !value.trim()) {
    throw new Error(`${key} is required.`);
  }
  return value;
};

export const ENV = {
  PORT: Number(process.env.PORT || 4000),
  NODE_ENV: process.env.NODE_ENV || "development",
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  MONGODB_URI: required(process.env.MONGODB_URI, "MONGODB_URI"),
  MONGODB_URI_FALLBACK: process.env.MONGODB_URI_FALLBACK || "",
  MONGODB_DB_NAME: process.env.MONGODB_DB_NAME || "urd_infratech",
  CLOUDINARY_CLOUD_NAME: required(process.env.CLOUDINARY_CLOUD_NAME, "CLOUDINARY_CLOUD_NAME"),
  CLOUDINARY_API_KEY: required(process.env.CLOUDINARY_API_KEY, "CLOUDINARY_API_KEY"),
  CLOUDINARY_API_SECRET: required(process.env.CLOUDINARY_API_SECRET, "CLOUDINARY_API_SECRET"),
  ADMIN_BOOTSTRAP_EMAIL: (process.env.ADMIN_BOOTSTRAP_EMAIL || "").toLowerCase(),
  FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || "",
  FIREBASE_SERVICE_ACCOUNT_JSON: process.env.FIREBASE_SERVICE_ACCOUNT_JSON || "",
  GROK_API_KEY: process.env.GROK_API_KEY || "",
  GROK_MODEL: process.env.GROK_MODEL || "grok-4-1-fast",
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",
  OPENAI_MODEL: process.env.OPENAI_MODEL || "gpt-5-nano",
  AI_FALLBACK_ORDER: (process.env.AI_FALLBACK_ORDER || "grok,openai")
    .split(",")
    .map((provider) => provider.trim().toLowerCase())
    .filter(Boolean),
};
