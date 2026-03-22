import mongoose, { Schema, type InferSchemaType } from "mongoose";

const blogSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    images: { type: [String], default: [] },
    coverImage: { type: String, default: "" },
    authorId: { type: String, default: "", index: true },
    createdAt: { type: Date, default: Date.now, index: true },
    updatedAt: { type: Date, default: Date.now },
  },
  { versionKey: false },
);

blogSchema.pre("save", function onSave(next) {
  this.updatedAt = new Date();
  next();
});

export type BlogDocument = InferSchemaType<typeof blogSchema>;

export const BlogModel =
  (mongoose.models.Blog as mongoose.Model<BlogDocument>) ||
  mongoose.model<BlogDocument>("Blog", blogSchema);
