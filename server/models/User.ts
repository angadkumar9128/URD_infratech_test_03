import mongoose, { Schema, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, default: "" },
    email: { type: String, required: true, unique: true, index: true },
    firebase_uid: { type: String, required: true, unique: true, index: true },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
      index: true,
    },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false },
);

export type UserRole = "admin" | "user";
export type UserDocument = InferSchemaType<typeof userSchema>;

export const UserModel =
  (mongoose.models.User as mongoose.Model<UserDocument>) ||
  mongoose.model<UserDocument>("User", userSchema);
