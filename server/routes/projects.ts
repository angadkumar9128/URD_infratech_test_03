import { Router } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import { requireAuth, requireAdmin } from "../middleware/auth";
import {
  createProjectController,
  deleteProjectController,
  getProjectController,
  listProjectsController,
  updateProjectController,
} from "../controllers/projectsController";

const router = Router();

router.get("/projects", asyncHandler(listProjectsController));
router.get("/projects/:id", asyncHandler(getProjectController));
router.post(
  "/projects",
  asyncHandler(requireAuth),
  asyncHandler(requireAdmin),
  asyncHandler(createProjectController),
);
router.put(
  "/projects/:id",
  asyncHandler(requireAuth),
  asyncHandler(requireAdmin),
  asyncHandler(updateProjectController),
);
router.delete(
  "/projects/:id",
  asyncHandler(requireAuth),
  asyncHandler(requireAdmin),
  asyncHandler(deleteProjectController),
);

export default router;
