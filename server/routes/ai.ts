import { Router } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import { aiFallbackController } from "../controllers/aiController";

const router = Router();

router.post("/ai/fallback", asyncHandler(aiFallbackController));

export default router;

