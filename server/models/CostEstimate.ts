import mongoose, { Schema, type InferSchemaType } from "mongoose";

const costEstimateSchema = new Schema(
  {
    userId: { type: String, default: "" },
    houseType: {
      type: String,
      enum: ["basic", "standard", "premium"],
      required: true,
    },
    area: { type: Number, required: true, min: 1 },
    pincode: { type: String, required: true, trim: true },
    floors: { type: Number, default: 1, min: 1 },
    interior: { type: Boolean, default: false },
    result: { type: Schema.Types.Mixed, required: true },
    createdAt: { type: Date, default: Date.now, index: true },
  },
  { versionKey: false },
);

export type CostEstimateDocument = InferSchemaType<typeof costEstimateSchema>;

export const CostEstimateModel =
  (mongoose.models.CostEstimate as mongoose.Model<CostEstimateDocument>) ||
  mongoose.model<CostEstimateDocument>("CostEstimate", costEstimateSchema);

