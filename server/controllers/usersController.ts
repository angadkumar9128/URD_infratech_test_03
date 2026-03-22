import type { Request, Response } from "express";
import { ENV } from "../config/env";
import { BlogModel } from "../models/Blog";
import { ProjectModel } from "../models/Project";
import { UserModel } from "../models/User";
import { serializeUser } from "./serializers";

const normalizeAdminBootstrapEmail = (value: string) => {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return "";
  if (normalized.includes(".")) return normalized;
  return normalized === "urd@admin123"
    ? "urd.admin123@urdinfratech.com"
    : normalized;
};

export const upsertUserController = async (req: Request, res: Response) => {
  const authUser = req.authUser;
  if (!authUser) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const body = req.body as { name?: string; email?: string; uid?: string };
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const firebaseUid = authUser.uid;
  const email = authUser.email;

  let user = await UserModel.findOne({ firebase_uid: firebaseUid });
  const bootstrapEmail = normalizeAdminBootstrapEmail(ENV.ADMIN_BOOTSTRAP_EMAIL);

  if (!user) {
    const role =
      bootstrapEmail &&
      email.toLowerCase() === bootstrapEmail
        ? "admin"
        : "user";

    user = await UserModel.create({
      name,
      email,
      firebase_uid: firebaseUid,
      role,
      createdAt: new Date(),
    });

    res.status(201).json({ role: user.role, user: serializeUser(user) });
    return;
  }

  if (name && user.name !== name) {
    user.name = name;
  }

  if (
    bootstrapEmail &&
    email.toLowerCase() === bootstrapEmail &&
    user.role !== "admin"
  ) {
    user.role = "admin";
  }

  if (user.isModified()) {
    await user.save();
  }

  res.json({ role: user.role, user: serializeUser(user) });
};

export const listUsersController = async (_req: Request, res: Response) => {
  const users = await UserModel.find(
    {},
    { name: 1, email: 1, role: 1, firebase_uid: 1, createdAt: 1 },
  )
    .sort({ createdAt: -1 })
    .lean();

  res.json({ users: users.map(serializeUser) });
};

export const meController = async (req: Request, res: Response) => {
  const authUser = req.authUser;
  if (!authUser) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const user = await UserModel.findOne({ firebase_uid: authUser.uid }).lean();
  if (!user) {
    res.json({ role: "user", email: authUser.email });
    return;
  }

  res.json({ role: user.role, email: user.email, name: user.name || "" });
};

export const dashboardController = async (_req: Request, res: Response) => {
  const [totalUsers, totalProjects, totalBlogs] = await Promise.all([
    UserModel.countDocuments(),
    ProjectModel.countDocuments(),
    BlogModel.countDocuments(),
  ]);

  res.json({ totalUsers, totalProjects, totalBlogs });
};
