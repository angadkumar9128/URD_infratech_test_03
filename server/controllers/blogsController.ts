import type { Request, Response } from "express";
import { BlogModel } from "../models/Blog";
import { serializeBlog } from "./serializers";

export const listBlogsController = async (req: Request, res: Response) => {
  const page = Math.max(Number(req.query.page || 1), 1);
  const limit = Math.min(Math.max(Number(req.query.limit || 50), 1), 200);

  const [items, total] = await Promise.all([
    BlogModel.find({})
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    BlogModel.countDocuments(),
  ]);

  res.json({ items: items.map(serializeBlog), total, page, limit });
};

export const getBlogController = async (req: Request, res: Response) => {
  const item = await BlogModel.findById(req.params.id).lean();
  if (!item) {
    res.status(404).json({ error: "Blog not found" });
    return;
  }

  res.json({ item: serializeBlog(item) });
};

export const createBlogController = async (req: Request, res: Response) => {
  const body = req.body as {
    title?: string;
    content?: string;
    images?: string[];
    coverImage?: string;
  };

  const title = String(body.title || "").trim();
  const content = String(body.content || "").trim();
  if (!title || !content) {
    res.status(400).json({ error: "Title and content are required" });
    return;
  }

  const images = Array.isArray(body.images) ? body.images.filter(Boolean) : [];
  const coverImage = String(body.coverImage || "").trim() || images[0] || "";

  const created = await BlogModel.create({
    title,
    content,
    images,
    coverImage,
    authorId: req.authUser?.uid || "",
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  res.status(201).json({ item: serializeBlog(created) });
};

export const updateBlogController = async (req: Request, res: Response) => {
  const body = req.body as {
    title?: string;
    content?: string;
    images?: string[];
    coverImage?: string;
  };

  const update: Record<string, unknown> = {
    updatedAt: new Date(),
  };

  if (typeof body.title === "string") update.title = body.title.trim();
  if (typeof body.content === "string") update.content = body.content;
  if (Array.isArray(body.images)) update.images = body.images.filter(Boolean);
  if (typeof body.coverImage === "string") update.coverImage = body.coverImage.trim();

  const updated = await BlogModel.findByIdAndUpdate(req.params.id, update, {
    new: true,
    runValidators: true,
  }).lean();

  if (!updated) {
    res.status(404).json({ error: "Blog not found" });
    return;
  }

  res.json({ item: serializeBlog(updated) });
};

export const deleteBlogController = async (req: Request, res: Response) => {
  const removed = await BlogModel.findByIdAndDelete(req.params.id).lean();
  if (!removed) {
    res.status(404).json({ error: "Blog not found" });
    return;
  }

  res.json({ ok: true });
};
