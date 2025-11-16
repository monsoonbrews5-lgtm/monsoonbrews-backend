import express from "express";
import { authenticate, validate } from "../../middlewares/index.js";
import * as controller from "../../controllers/product/inventory.controller.js";
import { inventoryUpsertSchema, inventoryAdjustSchema } from "../../validators/product/product.validator.js";

const router = express.Router();

router.get("/", controller.list);
router.post("/", authenticate(), validate(inventoryUpsertSchema), controller.upsert);
router.post("/:variantId/adjust", authenticate(), validate(inventoryAdjustSchema), controller.adjust);

export default router;


