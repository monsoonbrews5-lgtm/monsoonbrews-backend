import express from "express";
import { authenticate, validate } from "../../middlewares/index.js";
import * as controller from "../../controllers/order/order.controller.js";
import { orderCreateSchema, orderStatusSchema } from "../../validators/order/order.validator.js";

const router = express.Router();

router.get("/", authenticate(), controller.list);
router.post("/", authenticate(), validate(orderCreateSchema), controller.create);
router.get("/:id", authenticate(), controller.getById);
router.put("/:id/status", authenticate(), validate(orderStatusSchema), controller.updateStatus);

export default router;


