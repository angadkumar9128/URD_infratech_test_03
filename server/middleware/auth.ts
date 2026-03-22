import type { NextFunction, Request, Response } from "express";
import { getFirebaseAdminAuth } from "../config/firebaseAdmin";
import { UserModel } from "../models/User";

const unauthorized = (res: Response, message = "Unauthorized") =>
  res.status(401).json({ error: message });

const getBearerToken = (req: Request) => {
  const authorization = req.headers.authorization || "";
  if (!authorization.startsWith("Bearer ")) return "";
  return authorization.slice(7).trim();
};

export const optionalAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const token = getBearerToken(req);
    if (!token) {
      next();
      return;
    }

    const decoded = await getFirebaseAdminAuth().verifyIdToken(token);
    req.authUser = {
      uid: decoded.uid,
      email: decoded.email || "",
      token,
    };
    next();
  } catch {
    next();
  }
};

export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = getBearerToken(req);
    if (!token) {
      unauthorized(res);
      return;
    }

    const decoded = await getFirebaseAdminAuth().verifyIdToken(token);
    const email = decoded.email || "";
    if (!decoded.uid || !email) {
      unauthorized(res);
      return;
    }

    req.authUser = {
      uid: decoded.uid,
      email,
      token,
    };
    next();
  } catch (error) {
    console.error("Auth verification failed:", error);
    unauthorized(res);
  }
};

export const requireAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req.authUser?.uid) {
    unauthorized(res);
    return;
  }

  const user = await UserModel.findOne({ firebase_uid: req.authUser.uid }).lean();
  if (!user || user.role !== "admin") {
    res.status(403).json({ error: "Forbidden" });
    return;
  }

  next();
};
