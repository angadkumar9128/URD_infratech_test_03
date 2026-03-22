import cors from "cors";
import express from "express";
import { ENV } from "./config/env";
import { connectMongo } from "./config/mongo";
import apiRoutes from "./routes";
import { errorHandler, notFoundHandler } from "./middleware/error";

const app = express();
const allowedOrigins = new Set(
  [
    ENV.CLIENT_ORIGIN,
    "http://localhost:3000",
    "http://127.0.0.1:3000",
  ]
    .map((origin) => origin.trim())
    .filter(Boolean),
);

const privateLanOriginPattern =
  /^https?:\/\/(?:(?:192\.168\.\d{1,3}\.\d{1,3})|(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3})|(?:172\.(?:1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}))(?::\d+)?$/;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }

      if (allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      if (ENV.NODE_ENV !== "production" && privateLanOriginPattern.test(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS blocked origin: ${origin}`));
    },
    credentials: false,
  }),
);
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

app.use("/api", apiRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

const start = async () => {
  await connectMongo();
  app.listen(ENV.PORT, () => {
    console.log(`API server running on http://localhost:${ENV.PORT}`);
  });
};

start().catch((error) => {
  console.error("Failed to start API server:", error);
  process.exit(1);
});
