import mongoose, { Schema, type InferSchemaType } from "mongoose";

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ["completed", "ongoing"],
      required: true,
      index: true,
    },
    images: { type: [String], default: [] },
    location: { type: String, default: "" },
    authorId: { type: String, default: "", index: true },
    createdAt: { type: Date, default: Date.now, index: true },
    updatedAt: { type: Date, default: Date.now },
  },
  { versionKey: false },
);

projectSchema.pre("save", function onSave(next) {
  this.updatedAt = new Date();
  next();
});

export type ProjectDocument = InferSchemaType<typeof projectSchema>;

export const ProjectModel =
  (mongoose.models.Project as mongoose.Model<ProjectDocument>) ||
  mongoose.model<ProjectDocument>("Project", projectSchema);
