import express from "express";
import { authenticate, validate } from "../../middlewares/index.js";
import * as controller from "../../controllers/product/product.controller.js";
import { productCreateSchema, productUpdateSchema } from "../../validators/product/product.validator.js";

const router = express.Router();

router.get("/", controller.list);
router.post("/", authenticate(), validate(productCreateSchema), controller.create);
router.get("/:id", controller.getById);
router.put("/:id", authenticate(), validate(productUpdateSchema), controller.update);
router.delete("/:id", authenticate(), controller.remove);

export default router;


