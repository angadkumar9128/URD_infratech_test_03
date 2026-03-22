import { Router } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import { requireAuth, requireAdmin } from "../middleware/auth";
import {
  dashboardController,
  listUsersController,
  meController,
  upsertUserController,
} from "../controllers/usersController";

const router = Router();

router.post("/users", asyncHandler(requireAuth), asyncHandler(upsertUserController));
router.get(
  "/users",
  asyncHandler(requireAuth),
  asyncHandler(requireAdmin),
  asyncHandler(listUsersController),
);
router.get("/me", asyncHandler(requireAuth), asyncHandler(meController));
router.get(
  "/dashboard",
  asyncHandler(requireAuth),
  asyncHandler(requireAdmin),
  asyncHandler(dashboardController),
);

export default router;
