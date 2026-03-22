import { Router } from "express";
import { asyncHandler } from "../middleware/asyncHandler";
import { requireAuth, requireAdmin } from "../middleware/auth";
import {
  createBlogController,
  deleteBlogController,
  getBlogController,
  listBlogsController,
  updateBlogController,
} from "../controllers/blogsController";

const router = Router();

router.get("/blogs", asyncHandler(listBlogsController));
router.get("/blogs/:id", asyncHandler(getBlogController));
router.post(
  "/blogs",
  asyncHandler(requireAuth),
  asyncHandler(requireAdmin),
  asyncHandler(createBlogController),
);
router.put(
  "/blogs/:id",
  asyncHandler(requireAuth),
  asyncHandler(requireAdmin),
  asyncHandler(updateBlogController),
);
router.delete(
  "/blogs/:id",
  asyncHandler(requireAuth),
  asyncHandler(requireAdmin),
  asyncHandler(deleteBlogController),
);

export default router;
