import { v2 as cloudinary } from "cloudinary";
import { ENV } from "./env";

cloudinary.config({
  cloud_name: ENV.CLOUDINARY_CLOUD_NAME,
  api_key: ENV.CLOUDINARY_API_KEY,
  api_secret: ENV.CLOUDINARY_API_SECRET,
  secure: true,
});

const uploadBuffer = async (buffer: Buffer, folder: string) =>
  new Promise<string>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        quality: "auto",
        fetch_format: "auto",
      },
      (error, result) => {
        if (error || !result) {
          reject(error || new Error("Cloudinary upload failed"));
          return;
        }
        resolve(result.secure_url);
      },
    );

    stream.end(buffer);
  });

export const uploadImageBuffer = async (buffer: Buffer) =>
  uploadBuffer(buffer, "urd-infratech/uploads");

export const uploadImageUrl = async (url: string) => {
  const result = await cloudinary.uploader.upload(url, {
    folder: "urd-infratech/uploads",
    resource_type: "image",
    quality: "auto",
    fetch_format: "auto",
  });

  return result.secure_url;
};

export const optimizeCloudinaryUrl = (url: string) => {
  if (!url.includes("/upload/")) return url;
  return url.replace("/upload/", "/upload/f_auto,q_auto/");
};
