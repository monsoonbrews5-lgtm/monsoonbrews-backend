import express from "express";
import { getMe, updateMe } from "../controllers/index.js";
import { authenticate, validate } from "../middlewares/index.js";
import { updateUserSchema } from "../validators/index.js";
const router = express.Router();

router.get("/me", authenticate(), getMe);
router.patch("/me", authenticate(), validate(updateUserSchema), updateMe);

export default router;
