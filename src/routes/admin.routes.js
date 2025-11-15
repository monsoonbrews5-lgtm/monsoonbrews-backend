import express from "express";
import { register, login, refresh, logout } from "../controllers/admin.controller.js";
import { validate } from "../middlewares/index.js";
import { adminRegisterSchema, adminLoginSchema } from "../validators/admin.validator.js";

const router = express.Router();

router.post("/auth/register", validate(adminRegisterSchema), register);
router.post("/auth/login", validate(adminLoginSchema), login);
router.post("/auth/refresh", refresh);
router.post("/auth/logout", logout);

export default router;

