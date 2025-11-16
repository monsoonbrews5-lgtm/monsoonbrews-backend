import * as productService from "../../services/product/product.service.js";
import { asyncHandler, sendSuccess, sendCreated } from "../../utils/index.js";
import { NotFoundError } from "../../utils/index.js";

export const list = asyncHandler(async (req, res) => {
  const items = await productService.listProducts();
  return sendSuccess(res, items);
});

export const create = asyncHandler(async (req, res) => {
  const created = await productService.createProduct(req.validated);
  return sendCreated(res, created);
});

export const getById = asyncHandler(async (req, res) => {
  const item = await productService.getProductById(req.params.id);
  if (!item) throw new NotFoundError("Product");
  return sendSuccess(res, item);
});

export const update = asyncHandler(async (req, res) => {
  const updated = await productService.updateProduct(req.params.id, req.validated);
  return sendSuccess(res, updated, "Updated");
});

export const remove = asyncHandler(async (req, res) => {
  await productService.deleteProduct(req.params.id);
  return sendSuccess(res, null, "Deleted");
});


