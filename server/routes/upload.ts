import { Router } from "express";
import multer from "multer";
import { asyncHandler } from "../middleware/asyncHandler";
import { requireAuth, requireAdmin } from "../middleware/auth";
import { uploadImagesController } from "../controllers/uploadController";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 20,
  },
});

router.post(
  "/upload",
  asyncHandler(requireAuth),
  asyncHandler(requireAdmin),
  upload.array("files", 20),
  asyncHandler(uploadImagesController),
);

export default router;
