import { Router } from "express";
import usersRouter from "./users";
import projectsRouter from "./projects";
import blogsRouter from "./blogs";
import uploadRouter from "./upload";
import costRouter from "./cost";
import aiRouter from "./ai";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ ok: true });
});

router.use(usersRouter);
router.use(projectsRouter);
router.use(blogsRouter);
router.use(uploadRouter);
router.use(costRouter);
router.use(aiRouter);

export default router;
