import express from "express";
import { authenticate, validate } from "../../middlewares/index.js";
import * as controller from "../../controllers/product/category.controller.js";
import { categoryCreateSchema, categoryUpdateSchema } from "../../validators/product/product.validator.js";

const router = express.Router();

router.get("/", controller.list);
router.post("/", authenticate(), validate(categoryCreateSchema), controller.create);
router.get("/:id", controller.getById);
router.put("/:id", authenticate(), validate(categoryUpdateSchema), controller.update);
router.delete("/:id", authenticate(), controller.remove);

export default router;


