import mongoose from "mongoose";
import { ENV } from "./env";

let isConnected = false;

export const connectMongo = async () => {
  if (isConnected) return;

  try {
    await mongoose.connect(ENV.MONGODB_URI, {
      dbName: ENV.MONGODB_DB_NAME,
      autoIndex: true,
    });
  } catch (error) {
    const message = (error as Error)?.message || "";
    const looksLikeSrvDnsFailure =
      message.includes("querySrv") || message.includes("ECONNREFUSED");

    if (!looksLikeSrvDnsFailure || !ENV.MONGODB_URI_FALLBACK) {
      throw error;
    }

    await mongoose.connect(ENV.MONGODB_URI_FALLBACK, {
      dbName: ENV.MONGODB_DB_NAME,
      autoIndex: true,
    });
  }

  isConnected = true;
};
