import type { Request, Response } from "express";
import { CostEstimateModel } from "../models/CostEstimate";
import {
  estimateConstructionCost,
  type HouseType,
} from "../services/costEstimator";

const isHouseType = (value: string): value is HouseType =>
  value === "basic" || value === "standard" || value === "premium";

export const calculateCostController = async (req: Request, res: Response) => {
  const body = req.body as {
    area?: number | string;
    houseType?: string;
    pincode?: string;
    floors?: number | string;
    interior?: boolean | string;
    userId?: string;
  };

  const area = Number(body.area);
  const houseType = String(body.houseType || "").trim().toLowerCase();
  const pincode = String(body.pincode || "").trim();
  const floors =
    body.floors === undefined || body.floors === null || body.floors === ""
      ? 1
      : Number(body.floors);
  const interior =
    typeof body.interior === "string"
      ? body.interior.toLowerCase() === "yes" || body.interior === "true"
      : Boolean(body.interior);
  const userId = String(body.userId || "").trim();

  if (!isHouseType(houseType)) {
    res.status(400).json({ error: "houseType must be basic, standard, or premium" });
    return;
  }

  if (!Number.isFinite(area) || area <= 0) {
    res.status(400).json({ error: "area must be a positive number" });
    return;
  }

  if (!/^\d{6}$/.test(pincode)) {
    res.status(400).json({ error: "pincode must be a 6 digit number" });
    return;
  }

  if (!Number.isFinite(floors) || floors < 1) {
    res.status(400).json({ error: "floors must be 1 or more" });
    return;
  }

  const result = estimateConstructionCost({
    houseType,
    area,
    pincode,
    floors,
    interior,
  });

  try {
    await CostEstimateModel.create({
      userId,
      houseType,
      area: result.area,
      pincode,
      floors: result.floors,
      interior,
      result,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Cost estimate persistence warning:", error);
  }

  res.json(result);
};

