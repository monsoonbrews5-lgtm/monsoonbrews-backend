import * as categoryService from "../../services/product/category.service.js";
import { asyncHandler, sendSuccess, sendCreated } from "../../utils/index.js";

export const list = asyncHandler(async (req, res) => {
  const items = await categoryService.listCategories();
  return sendSuccess(res, items);
});

export const create = asyncHandler(async (req, res) => {
  const created = await categoryService.createCategory(req.validated);
  return sendCreated(res, created);
});

export const getById = asyncHandler(async (req, res) => {
  const item = await categoryService.getCategoryById(req.params.id);
  return sendSuccess(res, item);
});

export const update = asyncHandler(async (req, res) => {
  const updated = await categoryService.updateCategory(req.params.id, req.validated);
  return sendSuccess(res, updated, "Updated");
});

export const remove = asyncHandler(async (req, res) => {
  await categoryService.deleteCategory(req.params.id);
  return sendSuccess(res, null, "Deleted");
});


