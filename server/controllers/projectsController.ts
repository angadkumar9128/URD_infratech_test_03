import type { Request, Response } from "express";
import { ProjectModel } from "../models/Project";
import { serializeProject } from "./serializers";

const parseStatus = (value: unknown): "ongoing" | "completed" =>
  value === "completed" ? "completed" : "ongoing";

export const listProjectsController = async (req: Request, res: Response) => {
  const status = req.query.status as string | undefined;
  const page = Math.max(Number(req.query.page || 1), 1);
  const limit = Math.min(Math.max(Number(req.query.limit || 50), 1), 200);

  const filter: Record<string, unknown> = {};
  if (status === "ongoing" || status === "completed") filter.status = status;

  const [items, total] = await Promise.all([
    ProjectModel.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    ProjectModel.countDocuments(filter),
  ]);

  res.json({ items: items.map(serializeProject), total, page, limit });
};

export const getProjectController = async (req: Request, res: Response) => {
  const item = await ProjectModel.findById(req.params.id).lean();
  if (!item) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  res.json({ item: serializeProject(item) });
};

export const createProjectController = async (req: Request, res: Response) => {
  const body = req.body as {
    title?: string;
    description?: string;
    status?: string;
    images?: string[];
    location?: string;
  };

  const title = String(body.title || "").trim();
  const description = String(body.description || "").trim();
  if (!title || !description) {
    res.status(400).json({ error: "Title and description are required" });
    return;
  }

  const created = await ProjectModel.create({
    title,
    description,
    status: parseStatus(body.status),
    images: Array.isArray(body.images) ? body.images.filter(Boolean) : [],
    location: String(body.location || "").trim(),
    authorId: req.authUser?.uid || "",
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  res.status(201).json({ item: serializeProject(created) });
};

export const updateProjectController = async (req: Request, res: Response) => {
  const body = req.body as {
    title?: string;
    description?: string;
    status?: string;
    images?: string[];
    location?: string;
  };

  const update: Record<string, unknown> = {
    updatedAt: new Date(),
  };

  if (typeof body.title === "string") update.title = body.title.trim();
  if (typeof body.description === "string") update.description = body.description.trim();
  if (body.status === "ongoing" || body.status === "completed") {
    update.status = parseStatus(body.status);
  }
  if (Array.isArray(body.images)) update.images = body.images.filter(Boolean);
  if (typeof body.location === "string") update.location = body.location.trim();

  const updated = await ProjectModel.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  }).lean();

  if (!updated) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  res.json({ item: serializeProject(updated) });
};

export const deleteProjectController = async (req: Request, res: Response) => {
  const removed = await ProjectModel.findByIdAndDelete(req.params.id).lean();
  if (!removed) {
    res.status(404).json({ error: "Project not found" });
    return;
  }

  res.json({ ok: true });
};
