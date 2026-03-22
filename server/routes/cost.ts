import { Router } from "express";
import { calculateCostController } from "../controllers/costController";
import { asyncHandler } from "../middleware/asyncHandler";

const router = Router();

router.post("/calculate-cost", asyncHandler(calculateCostController));

export default router;

